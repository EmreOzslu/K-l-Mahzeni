/* 416 · Kül Şövalyesi Varlık Atölyesi hareketleri, kasabada gerçek oyun
   iskeleti ve kamerayla talim. Açılmadan veri indirmez; oynanış yolu değişmez. */
const TALIM416=(()=>{
 const base='assets/hareket/talim416/';
 const q=new THREE.Quaternion(),q2=new THREE.Quaternion(),v=new THREE.Vector3();
 const stores=new Map();
 let catalog=null,pending=null,run=null,dock=null,revision=0;
 const tr=(a,b)=>text173(a,b);
 function ready(){
  return MODE==='play'&&Z?.kind==='town'&&P?.cls==='sovalye'&&P.rig?.kg170?.s?.visible&&
    !P.act&&!(P.busy>0)&&!P.dead&&!(P.hurt>0)&&!P.riding&&!P.roll&&!P.jump&&!P.leap&&!P.dashS&&!P.whirl&&
    !P.ail?.frozen&&!KOR182.reduce.matches&&SET.motion180!==false&&!LOW&&enabled173()&&
    !(P.moving>.18)&&!(Math.hypot(INP.mv.x,INP.mv.z)>.14)&&!guestNet();
 }
 function file(path){
  return fetch(base+path+'?v=419').then(r=>{if(!r.ok)throw Error('Talim '+r.status);return r.json();});
 }
 function getCatalog(){
  if(catalog)return Promise.resolve(catalog);
  return pending??=(file('index.json').then(m=>{
   if(m?.v!==1||m.id!=='sovalye'||!Array.isArray(m.items)||m.items.length<1||m.items.length>120)throw Error('Talim listesi');
   const ids=new Set();
   for(const x of m.items){
    if(!/^[a-z_0-9]{1,82}$/i.test(x.id)||ids.has(x.id)||typeof x.title!=='string'||x.title.length>180||
      !['temel','dovus','akrobatik','mocap'].includes(x.group)||!/^p\d{2}\.json$/.test(x.pack))throw Error('Talim kaydı');
    ids.add(x.id);
   }
   return (catalog=m.items);
  }).finally(()=>pending=null));
 }
 function getPack(name){
  if(stores.has(name)){const e=stores.get(name);stores.delete(name);stores.set(name,e);return e;}
  const r=file(name).then(m=>{
   if(m?.v!==1||m.id!=='sovalye'||!Array.isArray(m.items)||m.items.length>14)throw Error('Talim paketi');
   const out=new Map();
   for(const item of m.items){
    const c=item.clip,K=item.kemik;
    if(!Array.isArray(K)||K.length>64||!c||!Number.isFinite(c.sn)||c.sn<=0||c.sn>10||
      !Number.isInteger(c.n)||c.n<2||c.n>256||!Array.isArray(c.t)||c.t.length>64)throw Error('Talim klibi');
    out.set(item.id,{...c,t:c.t.map(row=>{
     const [id,w,b64]=row, name=K[id];
     if(typeof name!=='string'||!name||![3,4].includes(w)||typeof b64!=='string'||b64.length!==4*Math.ceil(c.n*w*2/3))throw Error('Talim izi');
     const bits=atob(b64),a=new Int16Array(c.n*w);
     if(bits.length!==a.length*2)throw Error('Talim verisi');
     for(let i=0;i<a.length;i++)a[i]=bits.charCodeAt(i*2)|(bits.charCodeAt(i*2+1)<<8);
     return {name,w,a};
    })});
   }
   return out;
  }).catch(err=>{stores.delete(name);throw err;});
  stores.set(name,r);if(stores.size>2)stores.delete(stores.keys().next().value);return r;
 }
 function restore(K){
  const s=K?.talimRestore416;
  if(!s)return;
  for(const o of s)o.b.position.copy(o.from);
  K.talimRestore416=null;
 }
 function halt(){
  revision++;
  if(run){restore(run.K);run=null;}
  if(dock){dock.remove();dock=null;}
 }
 function play(r,K){
  if(!run||run.K!==K||run.r!==r)return;
  if(!ready()||PANEL||Z!==run.zone||Math.hypot(P.x-run.x,P.z-run.z)>.20||P.actStamp!==run.stamp){halt();return;}
  const c=run.c,t=Math.max(0,T-run.start);
  if(t>c.sn+.21){halt();return;}
  const u=Math.min(1,t/c.sn),f=u*(c.n-1),i=Math.min(c.n-2,Math.floor(f)),z=f-i;
  const blend=ease180(t/.12)*(1-ease180((t-c.sn-.035)/.175));
  if(blend<=0)return;
  K.talimRestore416=run.pos;
  for(const {b,w,a,from} of run.tracks){
   const j=i*w,l=j+w;
   if(w===4)b.quaternion.slerp(q.slerpQuaternions(quat173(q,a,j),quat173(q2,a,l),z),blend);
   else{
    from.copy(b.position);
    v.set(lerp(a[j],a[l],z),lerp(a[j+1],a[l+1],z),lerp(a[j+2],a[l+2],z)).multiplyScalar(1/12000);
    b.position.lerp(v,blend);
   }
  }
  K.s.updateWorldMatrix(false,true);
 }
 function showDock(label){
  dock?.remove();
  const d=document.createElement('div'),name=document.createElement('span'),stop=document.createElement('button');
  d.id='talimDock416';d.setAttribute('role','status');name.textContent=label;stop.type='button';
  stop.textContent=tr('Durdur','Stop');stop.onclick=halt;d.append(name,stop);document.body.append(d);dock=d;
 }
 async function begin(entry,info){
  if(!ready()){info.textContent=tr('Kasabada durup yeniden dene.','Stop in town and try again.');return;}
  const rev=++revision, r=P.rig,K=r.kg170, zone=Z;
  info.textContent=tr('Hareket yükleniyor…','Loading motion…');
  try{
   const pack=await getPack(entry.pack),c=pack.get(entry.id);
   if(rev!==revision||!info.isConnected||info.closest('.hide'))return;
   if(!ready()||r!==P.rig||zone!==Z||!c){info.textContent=tr('Hareket başlatılamadı.','Motion could not start.');return;}
   const bones=new Map();K.s.traverse(b=>{if(b.isBone)bones.set(b.name,b);});
   const tracks=c.t.map(t=>({...t,b:bones.get(t.name),from:t.w===3?new THREE.Vector3():null}));
   if(!tracks.length||tracks.some(t=>!t.b))throw Error('Talim iskeleti uyuşmuyor');
   halt();modalClose();closePanel();
   run={c,K,r,zone,tracks,pos:tracks.filter(t=>t.w===3),start:T,x:P.x,z:P.z,stamp:P.actStamp};
   showDock(entry.title);
  }catch(err){if(rev===revision&&info.isConnected)info.textContent=tr('Klip yüklenemedi; oyun etkilenmedi.','Clip unavailable; the game was not changed.');}
 }
 async function open(){
  if(!ready()){msg(tr('Kasabada durarak aç. Orta/yüksek grafik ve normal hareket gerekir.','Open while standing in town. Medium/high quality and normal motion are required.'));return;}
  modal('<div class="rcCard talim416"><h2>'+tr('Şövalye Talimi','Knight Drills')+'</h2><p>'+tr('Kendi karakterinle kasabada dene. Hareket edince prova kapanır.','Try with your own character in town. Moving stops the drill.')+'</p><label for="talimGroup416">'+tr('Grup','Group')+'</label><select id="talimGroup416"></select><label for="talimClip416">'+tr('Hareket','Motion')+'</label><select id="talimClip416"></select><p id="talimInfo416" role="status"></p><button type="button" id="talimPlay416">'+tr('Kasabada oyna','Play in town')+'</button> <button type="button" id="talimClose416">'+tr('Kapat','Close')+'</button></div>',()=>{});
  const g=$('#talimGroup416'),c=$('#talimClip416'),b=$('#talimPlay416'),info=$('#talimInfo416');
  if(!g||!c||!b||!info)return;
  $('#talimClose416').onclick=modalClose;b.disabled=true;
  info.textContent=tr('Hareket listesi yükleniyor…','Loading motion list…');
  try{
   const list=await getCatalog();
   if(!g.isConnected||g.closest('.hide'))return;
   g.replaceChildren(...[['temel',tr('Temel ve gündelik','Core and everyday')],['dovus',tr('Dövüş','Combat')],['akrobatik',tr('Akrobatik','Acrobatic')],['mocap',tr('Gerçek mocap (ACCAD)','Motion capture (ACCAD)')]].map(x=>new Option(x[1],x[0])));
   const update=()=>{
    const pool=list.filter(x=>x.group===g.value);
    c.replaceChildren(...pool.map(x=>new Option(x.title,x.id)));
    b.disabled=!pool.length;
    const note=()=>{
     const x=pool.find(row=>row.id===c.value);
     const hint=x?.group==='mocap'&&x.reference?' · ACCAD: '+x.reference:'';
     info.textContent=pool.length+' / '+list.length+' '+tr('hareket · görsel talim, gerçek vuruş değil.','motions · visual drill, not a real attack.')+hint;
    };
    c.onchange=note;note();
   };
   g.onchange=update;b.onclick=()=>{const entry=list.find(x=>x.id===c.value);if(entry)begin(entry,info);};update();
  }catch{info.textContent=tr('Hareket listesi yüklenemedi.','Motion list unavailable.');}
 }
 return {play,halt,restore,open,check:()=>{if(run&&!ready())halt();}};
})();
{const oldPose416=applyStance180;applyStance180=function(r,K){const o=oldPose416.apply(this,arguments);if(r&&K)TALIM416.play(r,K);return o;};}
{const oldRig416=u170;u170=function(r){TALIM416.restore(r?.kg170);return oldRig416.apply(this,arguments);};}
{const oldPanel416=renderPanel;renderPanel=function(){
 const out=oldPanel416.apply(this,arguments);
 const row=PANEL==='set'&&P?.cls==='sovalye'&&Z?.kind==='town'&&document.querySelector('[data-kafes173-entry]');
 if(row&&!row.querySelector('#talimEntry416')){
  const btn=document.createElement('button');btn.type='button';btn.id='talimEntry416';
  btn.textContent=text173('Şövalye Talimi','Knight Drills');btn.onclick=TALIM416.open;row.append(btn);
 }
 return out;
};}
XTICK.push(TALIM416.check);
