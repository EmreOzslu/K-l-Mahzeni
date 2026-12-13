'use strict';
(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const select=$('#moc-id'), search=$('#moc-search'), category=$('#moc-group'), source=$('#moc-set'), stage=$('#moc-stage'), canvas=$('#moc-view'), context=canvas.getContext('2d'), info=$('#moc-info'), status=$('#moc-status'), slider=$('#moc-seek'), speed=$('#moc-speed'), play=$('#moc-play'), shareStatus=$('#moc-share-status');
const groups={A:'Duruş / gündelik',B:'Yürüyüş',C:'Koşu'};
let book=null, filtered=[], record=null, path=null, current=0, playing=false, previous=0, dirty=true, version=0, follow=true, yaw=.90, pitch=.12, dims=[0,0,0], drag=null;
const partCache=new Map();
const query=new URLSearchParams(location.search);
const initial=query.get('klip')||'Female1_A07_Crouch';
const key=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
const fmt=t=>t.toFixed(2).replace('.',',')+' sn';
const clamp=(v,min,max)=>Math.max(min,Math.min(v,max));
const flags=v=>{for(const el of [play,slider,$('#moc-export'),$('#moc-link')])el.disabled=!v;};
const mark=()=>{dirty=true;};
const stop=()=>{playing=false;play.textContent='Oynat';};
function filter(wanted){
 const tokens=key(search.value.trim()).split(/\s+/).filter(Boolean);
 filtered=book.motions.filter(r=>{
  const full=key([r.name,r.id,r.set,groups[r.group]].join(' '));
  return (!category.value||r.group===category.value)&&(!source.value||r.set===source.value)&&tokens.every(t=>full.includes(t));
 });
 $('#moc-count').textContent=filtered.length+' / '+book.motions.length;
 select.replaceChildren(...filtered.map(r=>new Option(r.name+' · '+r.set+' / '+r.id.split('_')[1],r.id)));
 select.disabled=!filtered.length;
 if(!filtered.length){$('#moc-prev').disabled=$('#moc-next').disabled=true;stop();flags(false);record=null;path=null;info.textContent='Bu aramayla eşleşen kayıt yok.';status.textContent='Başka bir ad veya kategori dene.';$('#moc-hero').hidden=true;mark();return;}
 const r=filtered.find(a=>a.id===wanted)||filtered[0];select.value=r.id;
 if(r.id!==record?.id)open(r);else sides();
}
function sides(){const i=filtered.indexOf(record);$('#moc-prev').disabled=i<=0;$('#moc-next').disabled=i<0||i>=filtered.length-1;}
async function part(i){
 let job=partCache.get(i);
 if(job){partCache.delete(i);partCache.set(i,job);return job;}
 job=fetch('mocap/part-'+String(i).padStart(2,'0')+'.bin?v=347').then(async r=>{
  if(!r.ok||!r.body)throw Error('Bu kayıt dosyasına ulaşılamadı.');
  if(!window.DecompressionStream)throw Error('Kare paketini açmak için daha güncel Safari veya Chrome gerekiyor.');
  return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
 }).catch(e=>{partCache.delete(i);throw e;});
 partCache.set(i,job);if(partCache.size>5)partCache.delete(partCache.keys().next().value);
 return job;
}
function decode(bytes,r){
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
 info.textContent=r.original+' · '+r.fps+' Hz özgün kayıt · '+fmt(r.duration);
 status.textContent='Kaynak kareleri yükleniyor…';$('#moc-hero').hidden=true;
 try{
  const data=decode(await part(r.part),r);if(request!==version||record!==r)return;
  path=data;flags(true);mark();
  if(r.id==='Female1_A07_Crouch'){const h=$('#moc-hero');h.hidden=false;h.href='poz.html?sinif=avci&klip=accad_female1_a07_avci';}
  const here=new URL(location.href);here.searchParams.set('klip',r.id);history.replaceState(null,'',here);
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
select.onchange=()=>{const r=filtered.find(q=>q.id===select.value);if(r)open(r);};
function move(k){const i=filtered.indexOf(record),m=filtered[i+k];if(m){select.value=m.id;open(m);}}
$('#moc-prev').onclick=()=>move(-1);$('#moc-next').onclick=()=>move(1);
for(const item of [search,category,source])item.oninput=()=>{if(book)filter(record?.id);};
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
 stop();const c=document.createElement('canvas');c.width=1050;c.height=760;
 const g=c.getContext('2d');draw(g,1050,650);g.fillStyle='#182031';g.fillRect(0,650,1050,110);
 g.font='bold 28px system-ui';g.fillStyle='#f0d8a4';g.fillText(record.name+' · '+fmt(current),30,688,980);
 g.font='21px system-ui';g.fillStyle='#e4e9ec';g.fillText(record.original+' · ACCAD / The Ohio State University · CC BY 3.0',30,730,980);
 try{
  const raw=atob(c.toDataURL('image/jpeg',.91).split(',')[1]),file=new File([Uint8Array.from(raw,c=>c.charCodeAt(0))],record.id+'-referans.jpg',{type:'image/jpeg'});
  const pack={files:[file]};
  if(navigator.share&&navigator.canShare?.(pack)){navigator.share(pack).catch(e=>{if(e.name!=='AbortError')save(file);});}
  else{save(file);shareStatus.textContent='Kare hazırlanıyor. ChatGPT’ye görsel olarak ekleyebilirsin.';}
 }catch{shareStatus.textContent='Görsel alınamadı. Bir kare seçip tekrar dene.';}
};
fetch('mocap/index.json?v=347').then(r=>{if(!r.ok)throw Error('Katalog açılamadı.');return r.json();}).then(d=>{
 if(d.v!==1||d.joints.length!==22||d.motions.length!==213)throw Error('Hareket kataloğu eksik.');
 book=d;filter(initial);
}).catch(e=>{status.textContent=e.message;});
resize();requestAnimationFrame(frame);
})();
