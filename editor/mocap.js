'use strict';
(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const select=$('#moc-id'), search=$('#moc-search'), category=$('#moc-group'), source=$('#moc-set'), style=$('#moc-style'), stage=$('#moc-stage'), canvas=$('#moc-view'), context=canvas.getContext('2d'), info=$('#moc-info'), status=$('#moc-status'), slider=$('#moc-seek'), speed=$('#moc-speed'), play=$('#moc-play'), shareStatus=$('#moc-share-status');
// Audit of exact source IDs tied to gameplay, not a count of preview recipes.
const inGame=new Map(Object.entries({
 "Male1_A2_Sway": [
  1,
  "Kül Şövalyesi · kasabada duruş"
 ],
 "accad361_swagger": [
  1,
  "Kül Şövalyesi · kasabada Omuzlu yürüyüş"
 ],
 "style_Heavyset_FR": [
  1,
  "Kül Şövalyesi · kasabada ağır ileri koşu"
 ],
 "Male1_A5_PickUpBox": [
  1,
  "Kül Şövalyesi · güvenliyken elden ganimet alma"
 ],
 "Male1_B1_StandToWalk": [
  1,
  "Kül Şövalyesi · kasabada ilk adım"
 ],
 "Male1_B2_WalkToStand": [
  1,
  "Kül Şövalyesi · kasabada yürüyüşten duruşa"
 ],
 "Male1_A4_LookAround": [
  1,
  "Kül Şövalyesi · beklerken çevreye bakış; gemide ve Vardek’te ayrıca kısmi"
 ],
 "Male1_B10_WalkTurnLeft45": [
  1,
  "Kül Şövalyesi · yürürken sola dönüş"
 ],
 "Male1_B13_WalkTurnRight45": [
  1,
  "Kül Şövalyesi · yürürken sağa dönüş"
 ],
 "Male1_C05_WalkToRun": [
  1,
  "Kül Şövalyesi · yürüyüşten koşuya geçiş"
 ],
 "Female1_A02_Sway": [
  1,
  "Fırtına Cadısı · duruş; Myrwen’de ayrıca üst gövde"
 ],
 "Female1_B03_Walk1": [
  1,
  "Fırtına Cadısı · yürüyüş"
 ],
 "Female1_C03_Run": [
  1,
  "Fırtına Cadısı · koşu"
 ],
 "Male1_B3_Walk": [
  2,
  "Haldor · devriyede üst gövde ritmi"
 ],
 "Male1_C02_RunToStand": [
  2,
  "Kül Şövalyesi · koşu freninin üst gövdesi"
 ],
 "Male1_C04_RunToWalk": [
  2,
  "Kül Şövalyesi · koşudan yürüyüşe üst gövde"
 ],
 "Male1_C01_StandToRun": [
  2,
  "Kül Şövalyesi · duruştan koşuya üst gövde"
 ],
 "Male1_B9_WalkToTurnLeft90": [
  2,
  "Kül Şövalyesi · yürüyüşte sola 90° üst gövde"
 ],
 "Male1_B12_WalkTurnRight90": [
  2,
  "Kül Şövalyesi · yürüyüşte sağa 90° üst gövde"
 ],
 "Male1_C11_RunTurnLeft90": [
  2,
  "Kül Şövalyesi · koşuda sola 90° üst gövde"
 ],
 "Male1_C12_RunTurnLeft45": [
  2,
  "Kül Şövalyesi · koşuda sola 45° üst gövde"
 ],
 "Male1_C14_RunTurnRight90": [
  2,
  "Kül Şövalyesi · koşuda sağa 90° üst gövde"
 ],
 "Male1_C15_RunTurnRight45": [
  2,
  "Kül Şövalyesi · koşuda sağa 45° üst gövde"
 ],
 "Female1_A07_Crouch": [
  3,
  "Gölge Avcısı · yerdeki eşyayı alma; çıkışta sınıf seçime kapalı"
 ],
 "Male2_A4_LookAround": [
  2,
  "Kül Şövalyesi · güvenli mahzen bekleyişinde çevreyi kolaçan etme"
 ],
 "Male2_A2_Sway": [
  2,
  "Kül Şövalyesi · güvenli mahzen bekleyişinde ağırlık aktarımı"
 ],
 "Male1_A1_Stand": [
  2,
  "Kül Şövalyesi · güvenli mahzen bekleyişinde düşük canlı yorgunluk"
 ],
 "Female1_A04_Look": [
  2,
  "Fırtına Cadısı · güvenli kasaba bekleyişinde çevreye bakış"
 ],
 "Female1_A05_PickUpBox": [
  2,
  "Fırtına Cadısı · yakındaki eşyayı elle alırken eğilme"
 ],
 "Female1_A03_Swing": [
  2,
  "Bodil · tezgâhta karıştırırken"
 ],
 "Female1_A06_LiftBox": [
  2,
  "Hrefna · tezgâhta yük kaldırırken"
 ],
 "Female1_A02_SwayT2": [
  2,
  "Isolf · okuma sırasında ağırlık değiştirirken"
 ],
 "Male1_B20_WalkWithBox": [
  2,
  "Bram · yük taşırken"
 ],
 "Male2_B1_StandToWalk": [
  2,
  "Corvin · yürüyüşe başlarken"
 ],
 "Female1_B02_WalkToStand": [
  2,
  "Bryn · varışta adımı toplarken"
 ],
 "Female1_B01_StandToWalk": [
  2,
  "Fırtına Cadısı · ilk adımın üst gövde geçişi"
 ],
 "Female1_C02_RunToStand": [
  2,
  "Fırtına Cadısı · koşu freninin üst gövdesi"
 ],
 "Female1_C11_RunTurnLeft90": [
  2,
  "Fırtına Cadısı · koşuda sola dönüş"
 ],
 "Female1_C14_RunTurnRight90": [
  2,
  "Fırtına Cadısı · koşuda sağa dönüş"
 ],
 "Female1_C17_RunTurnAround": [
  2,
  "Fırtına Cadısı · koşuda geri dönüş"
 ],
 "Male2_A5_PickUpBox": [
  2,
  "Kül Şövalyesi · sandığı açarken üst gövde"
 ],
 "Male2_A6_BoxLift": [
  2,
  "Kül Şövalyesi · mabette kutsama sırasında üst gövde"
 ],
 "Male2_A3_SwingArms": [
  2,
  "Kül Şövalyesi · kasabadan geri dönüş geçidi açılırken üst gövde"
 ],
 "Male1_A7_Crouch": [
  2,
  "Kül Şövalyesi · mahzenden yukarı geçit açılırken üst gövde"
 ]
}));
const usageKind={1:'Ana hareket',2:'Hareket katkısı',3:'Kilitli sınıf'};
const usage=$('#moc-usage'),linked=$('#moc-linked');
function showUsage(r){
 const entry=r&&inGame.get(r.id);
 linked.textContent=!r?'':entry?usageKind[entry[0]]+' · '+entry[1]:'Kaynak önizlemesi · Bu kayıt için doğrulanmış oyun bağlantısı listelenmiyor.';
}
const groups={A:'Duruş / gündelik',B:'Yürüyüş',C:'Koşu'};
const packs={original:{dir:'mocap',v:347},extra:{dir:'mocap-style',v:351},acro:{dir:'akrobatik361',v:361}};
const credits={
 accad:{name:'ACCAD · The Ohio State University',url:'https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data',printUrl:'accad.ohio-state.edu',license:'CC BY 3.0',terms:'https://creativecommons.org/licenses/by/3.0/'},
 '100style':{name:'100STYLE · Ian Mason, Sebastian Starke, Taku Komura',url:'https://www.ianxmason.com/100style/',printUrl:'ianxmason.com/100style',license:'CC BY 4.0',terms:'https://creativecommons.org/licenses/by/4.0/'}
};
let book=null, filtered=[], record=null, path=null, current=0, playing=false, previous=0, dirty=true, version=0, follow=true, yaw=.90, pitch=.12, dims=[0,0,0], drag=null;
const partCache=new Map();
const query=new URLSearchParams(location.search);
const initial=query.get('klip')||'Female1_A07_Crouch';
let waitingInitial=false,touched=false;
const styleNames={Neutral:'Nötr',Crouched:'Çömelme',Crouching:'Çömelme',Strutting:'Gösterişli adım',Old:'Yaşlı',Zombie:'Zombi',Heavyset:'Ağır yapılı',Limping:'Aksayarak',Sneaky:'Sinsice',Drunk:'Dengesiz'};
const styleName=x=>Object.prototype.hasOwnProperty.call(styleNames,x)?styleNames[x]+' ('+x+')':x;
function anchor(text,href){const a=document.createElement('a');a.href=href;a.textContent=text;return a;}
function credit(r){
 const box=$('#moc-credit'),c=r&&credits[r.provider];
 if(!c){box.textContent='Bir kayıt seçince kaynak ve lisansı burada görünür.';return;}
 box.replaceChildren(document.createTextNode('Kaynak: '),anchor(c.name,c.url),document.createTextNode(' · '),anchor(c.license,c.terms),document.createTextNode(' · Animasyon önizleme için yeniden örneklendi.'));
}
function remember(r){
 if(waitingInitial&&!touched)return;
 const here=new URL(location.href);here.searchParams.set('klip',r.id);history.replaceState(null,'',here);
}
const key=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
const fmt=t=>t.toFixed(2).replace('.',',')+' sn';
const clamp=(v,min,max)=>Math.max(min,Math.min(v,max));
const flags=v=>{for(const el of [play,slider,$('#moc-export'),$('#moc-link')])el.disabled=!v;};
const mark=()=>{dirty=true;};
const stop=()=>{playing=false;play.textContent='Oynat';};
function filter(wanted){
 const tokens=key(search.value.trim()).split(/\s+/).filter(Boolean);
 filtered=book.motions.filter(r=>{
  const full=key([r.name,r.id,r.set,r.style,styleName(r.style),r.note,r.original,groups[r.group],credits[r.provider].name,inGame.get(r.id)?.[1]].join(' '));
  return (!usage.value||String(inGame.get(r.id)?.[0]||0)===usage.value)&&(!category.value||r.group===category.value)&&(!source.value||(source.value==='accad-all'?r.provider==='accad':r.set===source.value))&&(!style.value||r.style===style.value)&&tokens.every(t=>full.includes(t));
 });
 $('#moc-count').textContent=filtered.length+' / '+book.motions.length;
 select.replaceChildren(...filtered.map(r=>new Option(r.name+' · '+r.set+(r.style?' / '+styleName(r.style):' / '+(r.id.split('_')[1]||r.id)),r.id)));
 select.disabled=!filtered.length;
 if(!filtered.length){$('#moc-prev').disabled=$('#moc-next').disabled=true;stop();flags(false);version++;record=null;path=null;credit(null);showUsage(null);info.textContent='Bu aramayla eşleşen kayıt yok.';status.textContent='Başka bir ad veya kategori dene.';$('#moc-hero').hidden=true;mark();return;}
 const r=filtered.find(a=>a.id===wanted)||filtered[0];select.value=r.id;
 if(r.id!==record?.id)open(r);else sides();
}
function sides(){const i=filtered.indexOf(record);$('#moc-prev').disabled=i<=0;$('#moc-next').disabled=i<0||i>=filtered.length-1;}
const packUrl=(pack,file)=>pack.dir+'/'+file+'?v='+pack.v;
async function part(item){
 const i=item.part,cacheKey=item.pack.dir+':'+i;
 let job=partCache.get(cacheKey);
 if(job){partCache.delete(cacheKey);partCache.set(cacheKey,job);return job;}
 job=fetch(packUrl(item.pack,'part-'+String(i).padStart(2,'0')+'.bin')).then(async r=>{
  if(!r.ok||!r.body)throw Error('Bu kayıt dosyasına ulaşılamadı.');
  if(!window.DecompressionStream)throw Error('Kare paketini açmak için daha güncel Safari veya Chrome gerekiyor.');
  return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
 }).catch(e=>{if(partCache.get(cacheKey)===job)partCache.delete(cacheKey);throw e;});
 partCache.set(cacheKey,job);if(partCache.size>5)partCache.delete(partCache.keys().next().value);
 return job;
}
function decode(bytes,r){
 if(r.a+r.l>bytes.length)throw Error('Kayıt kareleri eksik.');
 const n=book.joints.length*3,v=new Float32Array(n*r.n),y=new Int32Array(n);
 let pos=r.a;
 for(let i=0;i<v.length;i++){
  let u=0,k=0,b;
  do{if(pos>=r.a+r.l||k>21)throw Error('Kayıt kareleri eksik.');b=bytes[pos++];u+=(b&127)<<k;k+=7;}while(b&128);
  const j=i%n;y[j]+=(u>>>1)^-(u&1);v[i]=y[j]*.5;
 }
 if(pos!==r.a+r.l)throw Error('Kayıt boyutu uyuşmadı.');
 return v;
}
async function open(r){
 const request=++version;record=r;path=null;current=0;slider.value=0;flags(false);stop();sides();mark();
 showUsage(r);info.textContent=[r.original,r.fps+' Hz özgün kayıt',fmt(r.duration)+' önizleme',r.previewStart>0&&'Kaynak: '+fmt(r.previewStart)+' → '+fmt(r.previewStart+r.duration),r.style&&styleName(r.style),r.note].filter(Boolean).join(' · ');credit(r);
 status.textContent='Kaynak kareleri yükleniyor…';$('#moc-hero').hidden=true;
 try{
  const data=decode(await part(r),r);if(request!==version||record!==r)return;
  path=data;flags(true);mark();
  if(r.pack===packs.original&&r.id==='Female1_A07_Crouch'){const h=$('#moc-hero');h.hidden=false;h.href='poz.html?sinif=avci&klip=accad_female1_a07_avci';}
  remember(r);
 }catch(e){if(request===version)status.textContent=e.message;}
}
function resize(){
 const d=Math.min(1.65,devicePixelRatio||1),w=Math.round(stage.clientWidth*d),h=Math.round(stage.clientHeight*d);
 if(w>5&&h>5&&(w!==canvas.width||h!==canvas.height)){canvas.width=w;canvas.height=h;dims=[w,h,d];}
 mark();
}
const xyz=new Float32Array(66), pp=Array.from({length:22},()=>[0,0,0]);
function sample(){
 const m=record.n-1,z=clamp(current/Math.max(.001,record.duration),0,1)*m,j=Math.floor(z),k=Math.min(j+1,m),f=z-j;
 for(let i=0;i<xyz.length;i++)xyz[i]=path[j*xyz.length+i]+(path[k*xyz.length+i]-path[j*xyz.length+i])*f;
}
function draw(g,w,h){
 g.fillStyle='#212a3a';g.fillRect(0,0,w,h);
 if(!record||!path)return;
 sample();
 const centerX=follow?xyz[0]:(record.box[0]+record.box[3])/2,centerZ=follow?xyz[2]:(record.box[2]+record.box[5])/2;
 const height=Math.max(160,record.box[4]-Math.min(0,record.box[1]));
 const span=Math.max(record.box[3]-record.box[0],record.box[5]-record.box[2]),scale=Math.min(h/(height*1.28),w/(follow?245:Math.max(235,span*1.38)));
 const sy=Math.sin(yaw),cy=Math.cos(yaw),sx=Math.sin(pitch),cx=Math.cos(pitch);
 function project(x,y,z,out){
  x-=centerX;z-=centerZ;const x2=x*cy-z*sy,z2=x*sy+z*cy;
  out[0]=w*.5+x2*scale;out[1]=h*.84-(y*cx-z2*sx)*scale;out[2]=z2;
  return out;
 }
 const A=[0,0,0],B=[0,0,0];const extent=follow?125:Math.max(135,span*.58);
 g.lineWidth=Math.max(1,w/500);g.strokeStyle='#495975';g.beginPath();
 for(let t=-extent;t<=extent;t+=25){
  project(centerX+t,0,centerZ-extent,A);project(centerX+t,0,centerZ+extent,B);g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);
  project(centerX-extent,0,centerZ+t,A);project(centerX+extent,0,centerZ+t,B);g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);
 }g.stroke();
 for(let j=0;j<pp.length;j++)project(xyz[j*3],xyz[j*3+1],xyz[j*3+2],pp[j]);
 const order=pp.map((p,i)=>[i,p[2]]).sort((a,b)=>a[1]-b[1]);
 g.lineCap='round';g.lineWidth=Math.max(4,w/100);
 for(const [j]of order){
  const parent=book.parents[j];if(parent<0)continue;const n=book.joints[j],p=pp[parent],q=pp[j];
  const color=n.startsWith('Left')?'#7de3cf':n.startsWith('Right')?'#ffbd85':'#f4e9d6';
  g.strokeStyle=color;g.fillStyle=color;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke();
  g.beginPath();g.arc(q[0],q[1],Math.max(2,w/180),0,2*Math.PI);g.fill();
 }
}
const scrub=n=>{if(record&&path){stop();current=clamp(n,0,record.duration);slider.value=Math.round(current/record.duration*1000);mark();}};
play.onclick=()=>{if(!path)return;if(playing)stop();else{if(current>=record.duration)current=0;playing=true;previous=performance.now();play.textContent='Duraklat';mark();}};
slider.oninput=()=>{if(record)scrub(Number(slider.value)*record.duration/1000);};
select.onchange=()=>{touched=true;const r=filtered.find(q=>q.id===select.value);if(r)open(r);};
function move(k){touched=true;const i=filtered.indexOf(record),m=filtered[i+k];if(m){select.value=m.id;open(m);}}
$('#moc-prev').onclick=()=>move(-1);$('#moc-next').onclick=()=>move(1);
for(const item of [search,category,source,style])item.oninput=()=>{
 touched=true;
 if(item===source&&source.value&&source.value!=='100STYLE')style.value='';
 if(item===style&&style.value&&source.value!=='100STYLE')source.value='100STYLE';
 if(book)filter(record?.id);
};
for(const b of $$('[data-cam]'))b.onclick=()=>{yaw={front:0,side:Math.PI/2,quarter:.90}[b.dataset.cam];pitch=.12;mark();};
$('#moc-follow').onclick=()=>{follow=!follow;$('#moc-follow').setAttribute('aria-pressed',String(follow));mark();};
canvas.onpointerdown=e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);};
canvas.onpointermove=e=>{if(drag?.id!==e.pointerId)return;yaw-=(e.clientX-drag.x)*.010;pitch=clamp(pitch+(e.clientY-drag.y)*.008,-.48,.85);drag.x=e.clientX;drag.y=e.clientY;mark();};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null;};
new ResizeObserver(resize).observe(stage);
function frame(t){
 if(document.visibilityState!=='hidden'){
  if(playing&&record){
   current+=clamp((t-previous)/1000,0,.10)*Number(speed.value);previous=t;
   if(current>=record.duration){current=record.duration;stop();}
   slider.value=Math.round(current/record.duration*1000);mark();
  }
  if(dirty&&dims[0]){
   dirty=false;draw(context,dims[0],dims[1]);if(path)status.textContent=fmt(current)+' / '+fmt(record.duration)+' · '+groups[record.group];
  }
 }
 requestAnimationFrame(frame);
}
$('#moc-link').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);$('#moc-copy').hidden=true;shareStatus.textContent='Klip bağlantısı kopyalandı.';}
 catch{const el=$('#moc-copy');el.value=location.href;el.hidden=false;el.focus();el.select();shareStatus.textContent='Bağlantı seçildi; kopyalayabilirsin.';}
};
function save(file){const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),45000);}
$('#moc-export').onclick=()=>{
 if(!path||!record)return;
 stop();const c=document.createElement('canvas');c.width=1050;c.height=834;
 const g=c.getContext('2d');draw(g,1050,650);g.fillStyle='#182031';g.fillRect(0,650,1050,184);
 g.font='bold 28px system-ui';g.fillStyle='#f0d8a4';g.fillText(record.name+' · '+fmt(current),30,688,980);
 const lc=credits[record.provider];
 g.font='22px system-ui';g.fillStyle='#e4e9ec';g.fillText(record.original+' · '+lc.name,30,728,985);
 g.font='19px system-ui';g.fillText(lc.license+' · '+lc.printUrl+' · Yeniden örneklenmiş iskelet önizlemesi',30,763,985);
 const srcTime=record.previewStart+current;
 g.fillText('Özgün kayıttaki konum: '+fmt(srcTime)+' · '+lc.terms,30,797,985);
 try{
  const raw=atob(c.toDataURL('image/jpeg',.91).split(',')[1]),file=new File([Uint8Array.from(raw,c=>c.charCodeAt(0))],record.id+'-referans.jpg',{type:'image/jpeg'});
  const pack={files:[file]};
  if(navigator.share&&navigator.canShare?.(pack)){navigator.share(pack).catch(e=>{if(e.name!=='AbortError')save(file);});}
  else{save(file);shareStatus.textContent='Kare hazırlanıyor. ChatGPT’ye görsel olarak ekleyebilirsin.';}
 }catch{shareStatus.textContent='Görsel alınamadı. Bir kare seçip tekrar dene.';}
};
const positive=(v,max)=>Number.isFinite(v)&&v>0&&v<=max;
const nonnegative=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max;
function tidy(m,pack){
 if(!m||typeof m.id!=='string'||!/^[a-z0-9_-]{1,140}$/i.test(m.id)||typeof m.set!=='string'||m.set.length>48||!groups[m.group]||
    !nonnegative(m.part,999)||!nonnegative(m.a,60_000_000)||!positive(m.l,60_000_000)||!Number.isInteger(m.l)||
    !positive(m.fps,1000)||!positive(m.duration,1200)||!Number.isInteger(m.n)||!positive(m.n,15_000)||
    !Array.isArray(m.box)||m.box.length!==6||!m.box.every(Number.isFinite))return null;
 const provider=m.provider||(pack===packs.original?'accad':'');
 if(!Object.prototype.hasOwnProperty.call(credits,provider))return null;
 const field=(v,max)=>typeof v==='string'?v.slice(0,max):'';
 return {...m,provider,pack,previewStart:positive(m.previewStart,86400)?m.previewStart:0,name:field(m.name,120)||m.id,original:field(m.original,180)||m.id,style:field(m.style,75),note:field(m.note,240)};
}
async function catalog(pack){
 const control=new AbortController(),timer=setTimeout(()=>control.abort(),15000);
 let d;
 try{
  const r=await fetch(packUrl(pack,'index.json'),{signal:control.signal});if(!r.ok)throw Error('Katalog açılamadı.');
  d=await r.json();
 }finally{clearTimeout(timer);}
 if(d?.v!==1||!Array.isArray(d.joints)||d.joints.length!==22||!d.joints.every(n=>typeof n==='string')||
    !Array.isArray(d.parents)||d.parents.length!==22||!d.parents.every((n,i)=>Number.isInteger(n)&&(i===0?n===-1:n>=0&&n<i))||
    !Array.isArray(d.motions)||!d.motions.length||d.motions.length>5000)throw Error('Hareket kataloğu eksik.');
 const seen=new Set(),motions=[];
 for(const m of d.motions){const n=tidy(m,pack);if(n&&!seen.has(n.id)){seen.add(n.id);motions.push(n);}}
 if(!motions.length)throw Error('Hareket kataloğu eksik.');
 return {...d,motions};
}
usage.addEventListener('change',()=>{touched=true;if(book)filter(record?.id);});
function updateLibrary(){
 const setPrev=source.value,stylePrev=style.value,motions=book.motions;
 const sets=Array.from(new Set(motions.map(r=>r.set))),styles=Array.from(new Set(motions.map(r=>r.style).filter(Boolean))).sort((a,b)=>a.localeCompare(b,'tr'));
 source.replaceChildren(new Option('Tümü',''),new Option('ACCAD (tüm setler)','accad-all'),...sets.map(x=>new Option(x,x)));source.value=setPrev==='accad-all'||sets.includes(setPrev)?setPrev:'';
 style.replaceChildren(new Option('Tümü',''),...styles.map(x=>new Option(styleName(x),x)));style.value=styles.includes(stylePrev)?stylePrev:'';
 $('#moc-style-row').hidden=!styles.length;
 const known=motions.reduce((a,r)=>{const v=inGame.get(r.id)?.[0];if(v)a[v]++;return a;},[0,0,0,0]);
 $('#moc-summary').textContent=motions.length+' kaynak önizlemesi · '+known[1]+' ana hareket · '+known[2]+' hareket katkısı · '+known[3]+' kilitli sınıf bağlantısı. Bu sayım yalnız listelenen eşleşmeleri kapsar.';
}
const extraSources=query.get('ek')==='361'||initial.startsWith('accad361_');
const acroJob=extraSources?catalog(packs.acro).catch(()=>null):Promise.resolve(null);
const extension=catalog(packs.extra).then(value=>({value}),error=>({error}));
catalog(packs.original).then(async d=>{
 book=d;waitingInitial=!d.motions.some(r=>r.id===initial);
 updateLibrary();filter(initial);
 $('#moc-catalog-status').textContent='ACCAD açık. Ek hareketler kontrol ediliyor…';
 const other=await extension;
 if(!other.value||!d.joints.every((n,i)=>n===other.value.joints[i]&&d.parents[i]===other.value.parents[i])){
  waitingInitial=false;if(!touched&&record&&path)remember(record);
  $('#moc-catalog-status').textContent='Ek katalog şu an açılamadı. ACCAD kayıtları çalışmaya devam ediyor.';return;
 }
 const acro=await acroJob;
 const matchingAcro=acro&&d.joints.every((n,i)=>n===acro.joints[i]&&d.parents[i]===acro.parents[i])?acro.motions:[];
 const ids=new Set(d.motions.map(r=>r.id)),additions=[...other.value.motions,...matchingAcro];
 const newMotions=additions.filter(x=>{if(ids.has(x.id))return false;ids.add(x.id);return true;});
 if(newMotions.length){book={...d,motions:d.motions.concat(newMotions)};updateLibrary();}
 const requested=book.motions.find(m=>m.id===initial);
 if(!touched&&requested?.id.startsWith('accad361_'))source.value=requested.set;
 const target=waitingInitial&&!touched?initial:record?.id;waitingInitial=false;
 filter(target);if(!touched&&record&&path)remember(record);
 const accad=book.motions.filter(r=>r.provider==='accad').length,style=book.motions.length-accad;
 $('#moc-catalog-status').textContent=accad+' ACCAD'+(style?' · '+style+' 100STYLE':'')+' klibi hazır.';
}).catch(()=>{status.textContent='Hareket kataloğu yüklenemedi.';$('#moc-catalog-status').textContent='Ana kataloğu yeniden denemek için sayfayı yenile.';});
resize();requestAnimationFrame(frame);
})();
