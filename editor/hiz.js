'use strict';
const $=id=>document.getElementById(id), schema='km.uretim.v1';
const rows=[
 ['Yürüyüş ve yön',/yürü|koş|paytak|adım|ayak|duruş|bel|kalça|savrulma|dönüş/u,['src/js/x/377_sovalye_yuruyus_klip.js','src/js/x/389_sovalye_uzun_kosu.js','src/js/x/402_sovalye_dikdonus.js'],'Taban temasını ve merkez ağırlığını aynı hızda önce/sonra izle.'],
 ['Şövalye kombatı',/vuruş|darbe|ezici|yarma|kombo|kılıç|hamle|combat|kombat/u,['src/js/x/396_sovalye_yarma.js','src/js/x/405_sovalye_yarma_acilis.js','editor/dovus-prova355.js'],'Temas karesi, silah ucu, hedef isabeti ve hasarı karşılaştır.'],
 ['Ekipman',/pelerin|kumaş|kalkan|zırh|miğfer/u,['src/js/x/407_sovalye_pelerin.js','src/js/x/388_sovalye_sirt_kalkani.js'],'Şehirde sırt bağlantısını, dönüşte kol ve kumaş açıklığını izle.'],
 ['Arayüz',/hud|sağlık|can bar|mana|pot|envanter|ipucu|xp|exp/u,['src/js/x/141_hudtek.js','src/js/x/335_hud_sure.js'],'Mobil yatayda görünür alanı ve dokunma hedefini kontrol et.'],
 ['Referans ve klipler',/mockup|mocap|retarget|poz atölyesi|referans|animasyon aktar/u,['editor/poz.html','editor/mocap/index.json','editor/mocap-retarget347.js'],'Klip, kaynak FPS, temas karesi ve kullanma hakkını ayrı doğrula.']
];
const checkDefs=[
 ['source','Kaynak ve hedef doğrulandı'],
 ['visual','Aynı kamera / kareyle önce-sonra görüldü'],
 ['mechanics','Değişmemesi gereken davranış karşılaştırıldı'],
 ['mobile','Hedef mobil görünümü / cihazı denendi']
];
const fieldIds=['request','scope','kind','source','target','preserve','fps','frame','evidence'];
const limits={request:3200,source:180,target:180,preserve:640,evidence:280,fps:16,frame:16,kind:24,scope:32};
const marks=Object.create(null);
for(const [key,label] of checkDefs){
 const wrap=document.createElement('label'), input=document.createElement('input');
 wrap.className='check';input.type='checkbox';wrap.append(input,document.createTextNode(label));$('checks').append(wrap);
 marks[key]=input;input.addEventListener('change',gate);
}
function gate(){
 const n=Object.values(marks).filter(x=>x.checked).length;
 $('gate').textContent=n+' / 4 el ile işaretlendi'+(n===4?' · Yayın doğrulanmış sayılmaz.':' · Eksik kontroller var.');
}
function routes(){
 const txt=$('request').value.toLocaleLowerCase('tr-TR');
 return rows.filter(e=>e[1].test(txt));
}
function showRoutes(){
 const matched=routes();
 $('routes').textContent=matched.length ? matched.map(([name,,files,test])=>name+'\n'+files.join(' · ')+'\nKontrol: '+test).join('\n\n') : 'Otomatik eşleşme yok. Kaynak ve hedefi elle gir.';
}
$('classify').onclick=showRoutes;
$('example').onclick=()=>{
 $('request').value='Kül Şövalyesi yürürken ayağı kayıyor. Kalkan şehirde sırtında kalsın.';
 $('target').value='Şehir yürüyüşü';$('preserve').value='Yürüme hızı ve kamera değişmesin.';
 showRoutes();
};
const num=id=>$(id).value.trim()===''?NaN:Number($(id).value);
const good=(n,min,max)=>Number.isFinite(n)&&n>=min&&n<=max;
let timeMode='frame';
function timing(mode=timeMode){
 timeMode=mode;
 const f=num('fps');let frame=num('frame'), ms=num('ms');
 if(!good(f,1,240)){ $('timeStatus').textContent='FPS 1–240 arasında olmalı.'; return null; }
 if(mode==='ms'){
  if(!good(ms,0,864000000)){ $('frame').value=''; $('timeStatus').textContent='Geçerli bir zaman gir.'; return null; }
  frame=Math.round(ms*f/1000);
  if(!good(frame,0,864000)){ $('frame').value=''; $('timeStatus').textContent='Bu zaman kare sınırını aşıyor.'; return null; }
  $('frame').value=frame;
 }else{
  if(!Number.isInteger(frame)||!good(frame,0,864000)){ $('ms').value=''; $('timeStatus').textContent='0–864.000 arası tam kare gir.'; return null; }
  ms=Math.round(frame*1000000/f)/1000;$('ms').value=ms;
 }
 const exact=frame*1000/f;
 $('timeStatus').textContent=frame+' kare ≈ '+exact.toLocaleString('tr-TR',{maximumFractionDigits:3})+' ms'+(mode==='ms'?' (en yakın kare)':'');
 return {fps:f,frame,ms:Math.round(exact*1000)/1000};
}
for(const id of ['frame','fps','ms']) $(id).oninput=()=>timing(id==='fps'?timeMode:id);
const objectURLs=Object.create(null);
const rasterTypes=['image/png','image/jpeg','image/webp'];
function imageFile(file){
 if(!file||!rasterTypes.includes(file.type)||file.size>15*1024*1024) throw Error('15 MB altı bir PNG, JPEG veya WebP seç.');
 return file;
}
for(const id of ['before','after']){
 $(id).onchange=async()=>{
  const img=$(id+'Image');const previous=objectURLs[id];let url;
  if(previous){URL.revokeObjectURL(previous);delete objectURLs[id];}
  img.removeAttribute('src');
  try{
   url=URL.createObjectURL(imageFile($(id).files[0])); objectURLs[id]=url;img.src=url;
   await img.decode();
   if(objectURLs[id]!==url)return;
   $('imageStatus').textContent='';
  }catch(e){
   if(url&&objectURLs[id]!==url)return;
   if(url) URL.revokeObjectURL(url);
   delete objectURLs[id];img.removeAttribute('src');$('imageStatus').textContent=e.message||'Görsel açılamadı.';
  }
  const loaded=['before','after'].every(k=>objectURLs[k]&&$(k+'Image').naturalWidth);
  $('wipe').hidden=$('splitLabel').hidden=!loaded;
  if(loaded){
   const a=$('beforeImage'),b=$('afterImage');
   $('imageStatus').textContent=a.naturalWidth*b.naturalHeight===b.naturalWidth*a.naturalHeight?'Sürgüyü kaydırarak karşılaştır.':'Görsel oranları farklı. Kesin kıyas için aynı oranla yeniden al.';
  }
 };
}
$('split').oninput=()=>$('wipe').style.setProperty('--split',$('split').value+'%');
function download(blob,name){
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
}
$('convert').onclick=async()=>{
 const status=$('convertStatus');$('convert').disabled=true;let url;
 try{
  const f=imageFile($('raster').files[0]), edge=num('size'), format=$('format').value;
  if(!Number.isInteger(edge)||!good(edge,32,2048))throw Error('32–2048 arası tam sayı gir.');
  const img=new Image();url=URL.createObjectURL(f);img.src=url;await img.decode();
  if(img.naturalWidth*img.naturalHeight>36000000)throw Error('Kaynak en çok 36 megapiksel olabilir.');
  const sc=Math.min(1,edge/Math.max(img.naturalWidth,img.naturalHeight)), c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(img.naturalWidth*sc));c.height=Math.max(1,Math.round(img.naturalHeight*sc));
  const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,c.width,c.height);
  const blob=await new Promise(r=>c.toBlob(r,'image/'+format,.88));
  if(!blob||blob.type!=='image/'+format)throw Error('Bu tarayıcı seçilen formatı veremedi. PNG ile dene.');
  download(blob,'atolye-'+c.width+'x'+c.height+'.'+format);
  status.textContent=c.width+' × '+c.height+' · '+(blob.size/1024).toLocaleString('tr-TR',{maximumFractionDigits:1})+' KB';
 }catch(e){status.textContent=e.message||'Dönüştürme tamamlanmadı.';}
 finally{if(url)URL.revokeObjectURL(url);$('convert').disabled=false;}
};
function card(){
 const fields=Object.fromEntries(fieldIds.map(k=>[k,$(k).value.trim()]));
 const marked=Object.fromEntries(checkDefs.map(([k])=>[k,marks[k].checked]));
 return {schema,fields,marked,timing:fields.frame?timing():null, suggestions:routes().map(([name,,files,test])=>({name,files,test}))};
}
function brief(data){
 const {fields:f,marked,timing:t,suggestions:s}=data;
 return ['KÜL MAHZENİ / ÜRETİM KARTI',
  'Kapsam: '+f.scope,'İstek: '+f.request,
  'Kaynak: '+f.kind+' / '+(f.source||'belirtilmedi'),
  'Hedef: '+(f.target||'belirtilmedi'),
  'Temas / referans karesi: '+(t?t.frame+' @ '+t.fps+' FPS ('+t.ms+' ms)':'belirtilmedi'),
  'Korunacak: '+(f.preserve||'belirtilmedi'),
  'Otomatik önerilen dosyalar (önce doğrula): '+(s.flatMap(x=>x.files).join(', ')||'eşleşme yok'),
  'Önerilen kontrol: '+(s.map(x=>x.test).join(' ')||'elle belirle'),
  ...checkDefs.map(([k,v])=> (marked[k]?'[x] ':'[ ] ')+v),
  'Kanıt notu: '+(f.evidence||'yok')].join('\n');
}
function prepared(){
 const data=card();
 if(!data.fields.request)throw Error('Önce isteğini gir.');
 if(!good(num('fps'),1,240))throw Error('FPS 1–240 arasında olmalı.');
 if(data.fields.frame&&!data.timing)throw Error('Zaman kodunu düzelt.');
 const box=$('brief');box.hidden=false;box.value=brief(data);return data;
}
$('copy').onclick=async()=>{
 const status=$('exportStatus');
 try{
  prepared();
  try{await navigator.clipboard.writeText($('brief').value);status.textContent='İş kartı panoya kopyalandı.';}
  catch{$('brief').focus();$('brief').select();status.textContent='Otomatik kopyalanamadı. Seçili metni kopyala.';}
 }catch(e){status.textContent=e.message;}
};
$('save').onclick=()=>{
 try{download(new Blob([JSON.stringify(prepared(),null,2)+'\n'],{type:'application/json'}),'kul-mahzeni-is-karti.json');$('exportStatus').textContent='İş kartı indirildi.';}
 catch(e){$('exportStatus').textContent=e.message;}
};
$('load').onchange=async()=>{
 const input=$('load'),status=$('exportStatus'),file=input.files[0];
 if(!file)return;
 try{
  if(file.size>64*1024)throw Error('Kart dosyası 64 KB üzerinde.');
  const doc=JSON.parse(await file.text());
  if(!doc||doc.schema!==schema||!doc.fields||!doc.marked)throw Error('Üretim Masası v1 kartı değil.');
  const f=doc.fields;
  if(fieldIds.some(k=>typeof f[k]!=='string'||f[k].length>limits[k]))throw Error('Kartta eksik veya geçersiz alan var.');
  for(const k of ['scope','kind'])if(!Array.from($(k).options).some(x=>x.value===f[k]))throw Error('Kapsam veya kaynak türü geçersiz.');
  const validFps=f.fps.trim()&&good(Number(f.fps),1,240);
  const validFrame=!f.frame||(/^\d+$/.test(f.frame)&&good(Number(f.frame),0,864000));
  if(!validFps||!validFrame)throw Error('Kartta geçersiz zaman kodu var.');
  for(const k of fieldIds)$(k).value=f[k];
  for(const [k] of checkDefs)marks[k].checked=false;
  showRoutes();gate();timing('frame');$('brief').hidden=true;
  status.textContent='Kart açıldı. Kontroller bu oturumda yeniden işaretlenmeli.';
 }catch(e){status.textContent=e.message||'Kart açılamadı.';}
 finally{input.value='';}
};
gate();
