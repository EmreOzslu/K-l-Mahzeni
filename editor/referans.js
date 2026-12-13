'use strict';
(()=>{
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const KEY='km-editor-referans-v1', MAX=24, SLOT=['current','reference'];
const names={current:'Oyundaki hâli',reference:'İstediğim örnek'};
const configurations={
 'Animasyon':{
  subject:'Örn. Gölge Avcısı · Hızlı Ok',
  fields:[['character','Karakter / sınıf','Örn. Gölge Avcısı'],['phase','Hareket anı',['','Bekleme / duruş','Hazırlık','Çekiş / yüklenme','Salım / darbe','Toparlanma','Yürüme / koşu','Dash / dönüş','Diğer']],['time','Klip / saniye','Örn. 00:12.5'],['device','Kamera / cihaz','Örn. iPhone yatay']],
  example:'Örnek: «Şu an gövde dik. Çekişte kalça alçalsın. 1 numara: ön ayak kaymasın.»',
  tags:['Genel','Baş','Omuz','Dirsek','El','Bel','Kalça','Diz','Ayak','Ekipman']
 },
 'Harita':{
  subject:'Örn. Kül Mahzeni · giriş koridoru',
  fields:[['area','Bölge / kat','Örn. Kül Mahzeni, 1. kat'],['point','Nokta / yön','Örn. Hask’tan sonra sağ kapı'],['device','Kamera / cihaz','Örn. iPad yatay']],
  example:'Örnek: «Şu an kapı taşların arkasında kayboluyor. 1 numarada geçit daha okunur olsun.»',
  tags:['Genel','Kapı','Yol','Engel','Duvar','Zemin','Işık','NPC','Mini harita','Kamera']
 },
 'HUD':{
  subject:'Örn. Beceri butonu yerleşimi',
  fields:[['screen','Ekran / panel','Örn. Dövüş HUD’u'],['device','Cihaz / yön','Örn. iPhone yatay'],['size','Boyut / konum','Örn. %18 büyük, 8 px yukarı']],
  example:'Örnek: «Şu an başparmağıma uzak. 1 numaradan okun ucuna taşı; diğer butonlara dokunma.»',
  tags:['Genel','Buton','Panel','Can barı','Yazı','Bildirim','Mini harita','Konum','Boyut']
 },
 'Diğer':{
  subject:'Örn. Kül efektinin saydamlığı',
  fields:[['area','Nerede?','Örn. Boss arenası'],['device','Cihaz / görünüm','Örn. Android, düşük grafik']],
  example:'Örnek: «1 numaralı zemindeki halkalar çok koyu. Saldırı uyarısına dokunmadan beyaz ve saydam yap.»',
  tags:['Genel','Efekt','Renk','Kamera','Ekipman','Arayüz','Diğer']
 }
};
const emptyBoard=()=>({image:'',label:'',time:'',marks:[]});
const empty=()=>({format:'km-referans',version:1,category:'Animasyon',subject:'',now:'',want:'',source:'',meta:{},boards:{current:emptyBoard(),reference:emptyBoard()}});
const clip=(v,max)=>typeof v==='string'?v.slice(0,max):'';
const unit=n=>typeof n==='number'&&Number.isFinite(n)?Math.max(0,Math.min(n,1)):0;
const coords=p=>[unit(p[0]),unit(p[1])];
const imageValid=x=>typeof x==='string'&&x.length<2_050_000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x);
function decode(x){
 if(x?.format!=='km-referans'||x.version!==1)throw Error('Bu dosya Referans Atölyesi taslağı değil.');
 const y=empty();
 if(Object.prototype.hasOwnProperty.call(configurations,x.category))y.category=x.category;
 for(const [k,v] of Object.entries({subject:110,now:400,want:500,source:300}))y[k]=clip(x[k],v);
 for(const [key,config] of Object.entries(configurations)){
  y.meta[key]={};for(const [id,,options] of config.fields){const v=clip(x.meta?.[key]?.[id],120);y.meta[key][id]=!Array.isArray(options)||options.includes(v)?v:'';}
 }
 for(const k of SLOT){
  const b=x.boards?.[k];if(!b||!imageValid(b.image))continue;
  y.boards[k]={image:b.image,label:clip(b.label,110),time:clip(b.time,40),marks:[]};
  const a=y.boards[k].marks;if(!Array.isArray(b.marks))continue;
  for(const m of b.marks.slice(0,MAX)){
   if(!m||!Array.isArray(m.from)||m.from.length!==2)continue;
   const from=coords(m.from),to=Array.isArray(m.to)&&m.to.length===2?coords(m.to):null;
   a.push({from,to,tag:clip(m.tag,28)||'Genel',note:clip(m.note,140)});
  }
 }
 return y;
}
function storage(){try{const z=localStorage.getItem(KEY);if(z)return decode(JSON.parse(z));}catch{}return empty();}
let D=storage(),slot='current',mode='pin',drag=null,pending=null,videoURL='',videoTarget='',saveTimer=0;
let cachedBoard=null,cachedStamp=-1,serial=0,cursor=[.5,.5];
const board=()=>D.boards[slot],conf=()=>configurations[D.category],stage=$('#stage'),img=$('#photo'),
 overlay=$('#marks'),video=$('#video'),out=$('#status');
function notify(t,err=false){out.textContent=t;out.classList.toggle('error',err);}
function persist(){
 clearTimeout(saveTimer);
 try{localStorage.setItem(KEY,JSON.stringify(D));$('#privacy').textContent='Taslak bu tarayıcıda saklanır.';}
 catch{$('#privacy').textContent='Tarayıcı taslağı saklayamadı. Çalışmanı korumak için «Taslağı indir»e dokun.';}
}
function changed(){serial++;clearTimeout(saveTimer);saveTimer=setTimeout(persist,230);}
addEventListener('pagehide',persist);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')persist();});
function e(tag,props={},text=''){const el=document.createElement(tag);Object.assign(el,props);if(text)el.textContent=text;return el;}
function form(){
 const c=conf();$('#subject').placeholder=c.subject;$('#example').textContent=c.example;
 for(const b of $$('[data-category]'))b.setAttribute('aria-pressed',b.dataset.category===D.category);
 $('#extras').replaceChildren();
 D.meta[D.category]??={};
 for(const [k,title,info] of c.fields){
  const id='meta-'+k,holder=e('div'),lab=e('label',{htmlFor:id},title);
  const field=Array.isArray(info)?e('select',{id}):e('input',{id,placeholder:info,maxLength:120,autocomplete:'off'});
  if(Array.isArray(info))for(const option of info)field.add(e('option',{value:option},option||'Seç (isteğe bağlı)'));
  field.value=D.meta[D.category][k]||'';field.addEventListener('input',()=>{D.meta[D.category][k]=field.value;changed();});
  holder.append(lab,field);$('#extras').append(holder);
 }
 const tag=$('#tag'),prev=tag.value;
 tag.replaceChildren(...c.tags.map(v=>e('option',{value:v},v)));
 if(c.tags.includes(prev))tag.value=prev;
}
for(const k of Object.keys(configurations)){
 const b=e('button',{type:'button'},k);b.dataset.category=k;
 b.addEventListener('click',()=>{if(k!==D.category){D.category=k;form();changed();}});$('#categories').append(b);
}
for(const k of ['subject','now','want','source']){
 const f=$('#'+k);f.addEventListener('input',()=>{D[k]=f.value;changed();});
}
function refreshFields(){for(const k of ['subject','now','want','source'])$('#'+k).value=D[k];form();}
for(const b of $$('[data-board]'))b.addEventListener('click',()=>{
 if(slot===b.dataset.board)return;
 closeVideo();slot=b.dataset.board;drag=pending=null;showBoard(); 
});
for(const b of $$('[data-mode]'))b.addEventListener('click',()=>{
 mode=b.dataset.mode;drag=pending=null;
 for(const x of $$('[data-mode]'))x.setAttribute('aria-pressed',x===b);
 boardHelp();redraw();
});
function boardHelp(){
 $('#board-help').textContent=!board().image?'Ekran görüntüsü seç ya da boş bir duruş şablonuyla başla.':
 (board().time?board().time+' · ':'')+(mode==='pin'?'İşaretlemek istediğin yere bir kez dokun.':'Sürükle veya başlangıca ve hedefe sırayla dokun.');
}
function showBoard(){
 const b=board();for(const t of $$('[data-board]'))t.setAttribute('aria-pressed',t.dataset.board===slot);
 $('#toolbox').hidden=$('#clear-board').hidden=!b.image;
 if(b.image){if(img.getAttribute('src')!==b.image)img.src=b.image;img.alt=names[slot]+(b.label?' · '+b.label:'');}
 else img.removeAttribute('src');
 boardHelp();list();requestAnimationFrame(redraw);
}
function replace(target,src,label,time=''){
 const b=D.boards[target];
 if(b.marks.length&&!confirm('Bu karedeki işaretler silinecek. Kare değiştirilsin mi?'))return false;
 D.boards[target]={image:src,label,time,marks:[]};drag=pending=null;changed();showBoard();return true;
}
$('#clear-board').addEventListener('click',()=>{
 if(!board().marks.length||confirm('Kare ve işaretleri kaldırılsın mı?')){D.boards[slot]=emptyBoard();drag=pending=null;showBoard();changed();}
});
function loadImg(src){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(Error('Görsel açılamadı. PNG, JPEG veya WebP olarak tekrar dene.'));im.src=src;});}
function jpeg(el,w,h){
 if(!w||!h)throw Error('Bu kare henüz hazır değil.');
 const c=e('canvas'),scale=Math.min(1,1280/Math.max(w,h));c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));
 const g=c.getContext('2d');g.fillStyle='#1a1d25';g.fillRect(0,0,c.width,c.height);g.drawImage(el,0,0,c.width,c.height);
 let encoded=c.toDataURL('image/jpeg',.86);
 if(encoded.length>1_500_000)encoded=c.toDataURL('image/jpeg',.68);
 if(!imageValid(encoded))throw Error('Görseli daha küçük bir dosya olarak ekle.');
 return encoded;
}
function closeVideo(){
 $('#video-area').hidden=true;video.pause();video.removeAttribute('src');video.load();
 if(videoURL)URL.revokeObjectURL(videoURL);videoURL=videoTarget='';
}
$('#close-video').addEventListener('click',closeVideo);
function clock(s){
 const cs=Math.max(0,Math.round(s*100));
 return String(Math.floor(cs/6000)).padStart(2,'0')+':'+String(Math.floor(cs/100)%60).padStart(2,'0')+'.'+String(cs%100).padStart(2,'0');
}
$('#media').addEventListener('change',async(ev)=>{
 const f=ev.target.files[0];ev.target.value='';if(!f)return;
 const target=slot;if(f.size>200_000_000)return notify('Daha küçük bir video veya görsel seç.',true);
 closeVideo();
 if(f.type.startsWith('video/')||/\.(mp4|mov|webm)$/i.test(f.name)){
  videoURL=URL.createObjectURL(f);videoTarget=target;video.src=videoURL;$('#video-area').hidden=false;
  $('#capture').disabled=true;video.addEventListener('loadeddata',()=>{$('#capture').disabled=false;},{once:true});
  video.addEventListener('error',function failed(){if(video.src===videoURL)notify('Bu video tarayıcıda açılamadı. MP4 deneyebilir veya ekran görüntüsü yükleyebilirsin.',true);},{once:true});
  return;
 }
 if(f.size>32_000_000)return notify('32 MB altında bir görsel seç.',true);
 const url=URL.createObjectURL(f);
 try{const b=await loadImg(url);if(replace(target,jpeg(b,b.naturalWidth,b.naturalHeight),f.name))notify('Kare hazır.');}
 catch(e){notify(e.message||'Görsel açılamadı.',true);}
 finally{URL.revokeObjectURL(url);}
});
$('#capture').addEventListener('click',()=>{
 if(video.readyState<2||video.seeking)return notify('Önce istediğin karenin yüklenmesini bekle.',true);
 video.pause();
 try{const t=clock(video.currentTime);if(replace(videoTarget,jpeg(video,video.videoWidth,video.videoHeight),'Video karesi',t)){closeVideo();notify('Video karesi alındı: '+t);}}
 catch(e){notify(e.message,true);}
});
function guide(){
 const cn=e('canvas',{width:800,height:490}),g=cn.getContext('2d');
 g.fillStyle='#1c2630';g.fillRect(0,0,800,490);
 g.strokeStyle='#334655';g.lineWidth=1;for(let i=20;i<800;i+=25){g.beginPath();g.moveTo(i,0);g.lineTo(i,490);g.stroke();}
 for(let i=20;i<490;i+=25){g.beginPath();g.moveTo(0,i);g.lineTo(800,i);g.stroke();}
 g.fillStyle='#d6dfde';g.font='600 25px system-ui';g.fillText('DURUŞ ŞABLONU',25,40);
 g.font='16px system-ui';g.fillText('ÖN',95,455);g.fillText('YAN',495,455);
 const shapes=[
  [[265,106],[265,155],[215,173],[205,224],[199,274],[215,173],[265,155],[315,173],[325,224],[331,274],[325,224],[315,173],[265,155],[265,264],[229,280],[220,341],[218,402],[243,405],[218,402],[220,341],[229,280],[265,264],[300,280],[307,341],[309,402],[334,405]],
  [[565,106],[562,155],[554,173],[567,224],[581,265],[567,224],[554,173],[562,155],[568,265],[563,280],[581,339],[553,401],[583,405],[553,401],[581,339],[563,280],[551,287],[541,340],[533,404],[557,408]]
 ];
 for(let i=0;i<shapes.length;i++){
  const path=shapes[i];g.strokeStyle='#548a88';g.lineWidth=7;g.lineCap='round';g.lineJoin='round';g.beginPath();for(const [j,[x,y]] of path.entries())j?g.lineTo(x,y):g.moveTo(x,y);g.stroke();
  g.beginPath();g.arc(i?564:265,107,28,0,Math.PI*2);g.stroke();
  g.fillStyle='#9befdb';for(const j of (i?[2,3,8,10,11]:[2,3,8,9,14,15,16,23,24,25])){const [x,y]=path[j];g.beginPath();g.arc(x,y,5,0,Math.PI*2);g.fill();}
 }
 return cn.toDataURL('image/jpeg',.85);
}
$('#guide').addEventListener('click',()=>{if(replace(slot,guide(),'Duruş şablonu'))notify('Şablon hazır. Not veya ok ekleyebilirsin.');});
function hasDraft(){return !!(D.subject||D.now||D.want||SLOT.some(k=>D.boards[k].image));}
$('#demo').addEventListener('click',()=>{
 if(hasDraft()&&!confirm('Örnek, açık taslağın yerini alsın mı?'))return;
 closeVideo();D=empty();D.subject='Gölge Avcısı · Hızlı Ok';D.now='Çekişte gövde dik kalıyor ve ön ayak kayıyor.';
 D.want='Çekişte ağırlık alçalsın; ayak daha net yerde kalsın. Geçiş animasyonu sertleşmesin.';
 D.meta.Animasyon={character:'Gölge Avcısı',phase:'Çekiş / yüklenme',device:'Telefon · yatay'};
 D.boards.reference={image:guide(),label:'Örnek duruş şablonu',time:'',marks:[
  {from:[.71,.53],to:[.71,.63],tag:'Kalça',note:'Çekişte burası alçalsın.'},
  {from:[.70,.82],to:null,tag:'Ayak',note:'Bu ayak tabana bağlı görünsün.'}
 ]};
 slot='reference';drag=pending=null;refreshFields();showBoard();changed();
 notify('Örnek açıldı. Notları değiştir veya kendi görselini ekle.');
 document.getElementById('brief-title').scrollIntoView({block:'nearest'});
});
function paint(g,w,h,items,preview=null){
 const scale=Math.max(.67,Math.min(1.7,w/620));
 const radius=13*scale,ink='#10171b';
 const xy=p=>[Math.min(w-radius,Math.max(radius,p[0]*w)),Math.min(h-radius,Math.max(radius,p[1]*h))];
 const draw=(m,n)=>{
  const [x,y]=xy(m.from),col=n?'#9ef6dc':'#ffd79b';g.lineCap='round';g.lineJoin='round';
  if(m.to){
   const [x2,y2]=xy(m.to),a=Math.atan2(y2-y,x2-x),len=14*scale;
   g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.lineTo(x2-Math.cos(a-.50)*len,y2-Math.sin(a-.50)*len);g.moveTo(x2,y2);g.lineTo(x2-Math.cos(a+.50)*len,y2-Math.sin(a+.50)*len);
   g.lineWidth=8*scale;g.strokeStyle=ink;g.stroke();g.lineWidth=4*scale;g.strokeStyle=col;g.stroke();
  }
  g.beginPath();g.arc(x,y,radius,0,Math.PI*2);g.fillStyle=ink;g.fill();g.lineWidth=2.4*scale;g.strokeStyle=col;g.stroke();
  g.font='bold '+Math.round(13*scale)+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(n||'·',x,y);
 };
 items.forEach((m,i)=>draw(m,i+1));if(preview)draw(preview,0);
}
function redraw(){
 if($('#toolbox').hidden)return;
 const box=img.getBoundingClientRect(),s=Math.min(2,devicePixelRatio||1),w=Math.round(box.width*s),h=Math.round(box.height*s);
 if(w<1||h<1)return;
 if(overlay.width!==w)overlay.width=w;if(overlay.height!==h)overlay.height=h;
 const g=overlay.getContext('2d');g.clearRect(0,0,w,h);
 paint(g,w,h,board().marks,drag&&mode==='arrow'?{from:drag.from,to:drag.cur}:pending?{from:pending}:null);
 $('#undo').disabled=board().marks.length===0&&!pending;
 if(document.activeElement===overlay){
  const x=cursor[0]*w,y=cursor[1]*h,l=10*s;g.beginPath();g.moveTo(x-l,y);g.lineTo(x+l,y);g.moveTo(x,y-l);g.lineTo(x,y+l);
  g.lineWidth=3*s;g.strokeStyle='#14151b';g.stroke();g.lineWidth=1.5*s;g.strokeStyle='#fff';g.stroke();
 }
}
img.addEventListener('load',redraw);
img.addEventListener('error',()=>notify('Taslağın içindeki görsel açılamadı; başka bir kare yükle.',true));
new ResizeObserver(redraw).observe(stage);
function local(ev){
 const r=overlay.getBoundingClientRect();return [unit((ev.clientX-r.left)/r.width),unit((ev.clientY-r.top)/r.height)];
}
function addMark(from,to=null){
 const stack=board().marks;if(stack.length>=MAX)return notify('Bir kareye en çok '+MAX+' işaret koyabilirsin.',true);
 stack.push({from,to,tag:$('#tag').value,note:''});list();redraw();changed();
}
const closeEnough=(a,b)=>Math.hypot((a[0]-b[0])*overlay.clientWidth,(a[1]-b[1])*overlay.clientHeight)<8;
overlay.addEventListener('pointerdown',ev=>{
 if(drag||ev.button!==0)return;const p=local(ev);drag={id:ev.pointerId,from:pending||p,down:p,cur:p};
 overlay.setPointerCapture(ev.pointerId);redraw();
});
overlay.addEventListener('pointermove',ev=>{if(drag?.id===ev.pointerId){drag.cur=local(ev);redraw();}});
overlay.addEventListener('pointerup',ev=>{
 if(drag?.id!==ev.pointerId)return;const p=local(ev),start=drag.from;const moving=!closeEnough(p,drag.down);drag=null;
 if(mode==='pin'){pending=null;addMark(p);}
 else if(pending||moving){pending=null;if(!closeEnough(start,p))addMark(start,p);}
 else pending=p;
 redraw();
});
overlay.addEventListener('pointercancel',()=>{drag=null;redraw();});
overlay.addEventListener('focus',redraw);overlay.addEventListener('blur',redraw);
overlay.addEventListener('keydown',ev=>{
 const n=ev.shiftKey ? .09 : .025;
 const axis={ArrowLeft:[-n,0],ArrowRight:[n,0],ArrowUp:[0,-n],ArrowDown:[0,n]}[ev.key];
 if(axis){ev.preventDefault();cursor=coords([cursor[0]+axis[0],cursor[1]+axis[1]]);}
 else if(ev.key==='Enter'||ev.key===' '){
  ev.preventDefault();
  if(mode==='pin')addMark([...cursor]);
  else if(!pending)pending=[...cursor];
  else{const p=pending;pending=null;if(!closeEnough(cursor,p))addMark(p,[...cursor]);}
 }else if(ev.key==='Escape'){pending=null;}else return;
 redraw();
});
$('#undo').addEventListener('click',()=>{if(pending){pending=null;redraw();return;}if(board().marks.pop()){list();redraw();changed();}});
function list(){
 const marks=board().marks;
 $('#undo').disabled=marks.length===0&&!pending;
 $('#mark-list').replaceChildren(...marks.map((m,i)=>{
  const li=e('li',{className:'mark'}),cap=e('span'),num=e('strong',{},String(i+1));cap.append(num,document.createTextNode(m.tag));
  const field=e('input',{value:m.note,maxLength:140,placeholder:'Bu işaret neyi gösteriyor?'});
  field.setAttribute('aria-label',(i+1)+'. işaretin notu');field.addEventListener('input',()=>{m.note=field.value;changed();});
  const x=e('button',{className:'minor',type:'button'},'×');x.setAttribute('aria-label',(i+1)+'. işareti kaldır');
  x.addEventListener('click',()=>{marks.splice(i,1);list();redraw();changed();});li.append(cap,field,x);return li;
 }));
}
function detailLines(){
 return conf().fields.map(([k,l])=>({l,v:D.meta[D.category]?.[k]?.trim()})).filter(x=>x.v).map(x=>x.l+': '+x.v);
}
function brief(){
 const out=['Kül Mahzeni · '+D.category+(D.subject.trim()?' · '+D.subject.trim():''),...detailLines()];
 for(const [k,title] of [['now','Şu an'],['want','İstenen'],['source','Kaynak']])if(D[k].trim())out.push(title+': '+D[k].trim());
 for(const k of SLOT){const b=D.boards[k];if(!b.image)continue;
  out.push(names[k]+(b.time?' · '+b.time:'')+':');
  b.marks.forEach((m,i)=>out.push((i+1)+'. '+m.tag+(m.to?' (ok)':'')+(m.note.trim()?': '+m.note.trim():'')));
 }
 return out.join('\n');
}
function download(blob,filename){
 const url=URL.createObjectURL(blob),a=e('a',{href:url,download:filename});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60_000);
}
$('#copy').addEventListener('click',async()=>{
 const a=$('#copy-fallback'),txt=brief();
 try{await navigator.clipboard.writeText(txt);a.hidden=true;notify('İstek metni kopyalandı.');}
 catch{a.value=txt;a.hidden=false;a.focus();a.select();notify('Metni seçili bıraktım; kopyalayabilirsin.');}
});
$('#save-json').addEventListener('click',()=>{
 persist();download(new Blob([JSON.stringify(D)],{type:'application/json'}),'kul-mahzeni-referans.json');notify('Düzenlenebilir taslak indiriliyor.');
});
$('#load-json').addEventListener('change',async(ev)=>{
 const f=ev.target.files[0];ev.target.value='';if(!f)return;
 if(f.size>4_850_000)return notify('Taslak 4,85 MB sınırını aşıyor.',true);
 try{
  const draft=decode(JSON.parse(await f.text()));
  if(hasDraft()&&!confirm('Bu tarayıcıdaki taslağın üzerine açılsın mı?'))return;
  closeVideo();D=draft;slot='current';drag=pending=null;refreshFields();showBoard();changed();persist();notify('Taslak açıldı.');
 }catch(e){notify(e instanceof SyntaxError?'Dosya geçerli JSON değil.':e.message,true);}
});
function wrapText(g,s,max){
 const res=[];
 for(const p of s.split(/\n/)){
  let line='';
  for(const word of p.split(/\s+/).filter(Boolean)){
   if(g.measureText(word).width>max){
    if(line)res.push(line);line='';
    for(const ch of word){
     if(line&&g.measureText(line+ch).width>max){res.push(line);line=ch;}else line+=ch;
    }
    continue;
   }
   const next=line?line+' '+word:word;
   if(line&&g.measureText(next).width>max){res.push(line);line=word;}else line=next;
  }
  res.push(line);
 }
 return res;
}
async function exportVisual(){
 const k=serial;if(cachedBoard&&cachedStamp===k)return cachedBoard;
 const text=brief(),images=await Promise.all(SLOT.map(async slot=>{
  const b=D.boards[slot];if(!b.image)return null;return {b,slot,im:await loadImg(b.image)};
 }));
 const c=e('canvas',{width:1050,height:100}),g=c.getContext('2d'),W=1050,P=40,I=W-P*2;
 const font='25px system-ui',line=35;g.font=font;
 const lines=wrapText(g,text,I);
 const pics=images.filter(Boolean).map(o=>{
  const scale=Math.min(I/o.im.naturalWidth,720/o.im.naturalHeight);
  return {...o,w:Math.round(o.im.naturalWidth*scale),h:Math.round(o.im.naturalHeight*scale)};
 });
 c.height=116+line*lines.length+pics.reduce((t,x)=>t+x.h+85,0)+32;
 g.fillStyle='#171920';g.fillRect(0,0,W,c.height);g.textBaseline='top';
 g.fillStyle='#efc682';g.font='bold 36px system-ui';g.fillText('KÜL MAHZENİ · REFERANS NOTU',P,31);
 g.fillStyle='#f1efea';g.font=font;let y=109;
 for(const l of lines){g.fillText(l,P,y);y+=line;}
 for(const {slot,b,im,w,h} of pics){
  y+=23;g.fillStyle='#93e4d4';g.font='bold 28px system-ui';g.fillText(names[slot],P,y);y+=43;
  const x=Math.round((W-w)/2);g.drawImage(im,x,y,w,h);g.save();g.translate(x,y);paint(g,w,h,b.marks);g.restore();g.textAlign='start';g.textBaseline='top';y+=h+19;
 }
 const blob=await new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('Görsel oluşturulamadı.')),'image/jpeg',.88));
 if(k===serial){cachedBoard=blob;cachedStamp=k;}
 return blob;
}
function shareOrSave(blob){
 const name='kul-mahzeni-referans.jpg';
 try{
  const f=new File([blob],name,{type:blob.type});
  if(navigator.canShare?.({files:[f]})){
   navigator.share({files:[f]}).then(()=>notify('Paylaşım tamamlandı.')).catch(err=>{if(err.name!=='AbortError'){download(blob,name);notify('Görsel indiriliyor.');}});return;
  }
 }catch{}
 download(blob,name);notify('Görsel indiriliyor. Konuşmaya fotoğraf olarak ekle.');
}
$('#share').addEventListener('click',async()=>{
 if(!D.subject.trim()&&!D.want.trim()&&!D.now.trim()&&!SLOT.some(k=>D.boards[k].image))return notify('Önce bir istek yaz veya bir kare ekle.',true);
 if(cachedBlobReady())return shareOrSave(cachedBoard);
 const button=$('#share');button.disabled=true;notify('Paylaşım görseli hazırlanıyor…');
 try{
  const current=serial,blob=await exportVisual();if(current!==serial){notify('Taslak değişti. Son hâli için düğmeye bir daha dokun.');return;}
  shareOrSave(blob);
 }catch(e){notify(e.message||'Görsel oluşturulamadı.',true);}finally{button.disabled=false;}
});
function cachedBlobReady(){return cachedBoard&&cachedStamp===serial;}
function readPoseHandoff(){
 if(new URLSearchParams(location.search).get('poz')!=='1')return;
 const key='km-pose-handoff-v1';
 try{
  const job=JSON.parse(sessionStorage.getItem(key)||'null');
  if(!job||!imageValid(job.current)||!imageValid(job.reference)){notify('3B poz bulunamadı; atölyeden tekrar aktarabilirsin.',true);return;}
  const hasDraft=D.subject||D.now||D.want||SLOT.some(k=>D.boards[k].image);
  if(hasDraft&&!confirm('3B poz mevcut taslağın yerini alacak. Eski taslağını saklamak istiyorsan İptal deyip önce «Taslağı indir»e dokun. Aktarılsın mı?')){notify('Eski taslak korunuyor. 3B pozu tekrar açmak için sayfayı yenileyebilirsin.');return;}
  D=empty();D.subject=clip(job.subject,110);D.now='3B modelin orijinal pozu.';D.want=clip(job.note,500);
  D.meta.Animasyon={character:clip(job.cls,120),time:clip(job.time,120)};
  D.boards.current={...emptyBoard(),image:job.current,label:'Orijinal 3B poz',time:clip(job.time,40)};
  D.boards.reference={...emptyBoard(),image:job.reference,label:'Önerilen 3B poz',time:clip(job.time,40)};
  sessionStorage.removeItem(key);history.replaceState(null,'',location.pathname);
  changed();persist();notify('İki 3B poz aktarıldı. Kareleri işaretleyip paylaşabilirsin.');
 }catch{notify('3B poz aktarılamadı. Atölyeden görsel olarak alabilirsin.',true);}
}
readPoseHandoff();refreshFields();showBoard();
})();
