/* ===== x145 · Şehir Dengesi, Asker Kafesçi Devriyesi, NPC Çakışma Engeli & FPS Optimizasyonu =====
   1) Şehir NPC sayısını %20 azaltır (hikâye kadrosu ve tüm meslek türleri korunur).
   2) Kül Kuyusu çevresinde karşılıklı devriye atan iki zırhlı Asker Kafesçi (Torin ve Vard) ekler.
   3) Şehirde NPC'lerin üst üste binmesini önler (statik ayrıştırma + hedef tekilleştirme + 10 Hz dinamik itme).
   4) Kasaba FPS'ini optimize eder (TOWN InstancedMesh parçalama, 20×20 dekor elemesi, uzak NPC rig elemesi, erken bloom kesme). */
const SEH145={
 prune:new Set(['Ari','Ebbe','Dalla','Ketil','Eirik','Ulf','Grima','Frode','Knut','Thora','Orm','Egil','Magni','Tove']),
 guards:[],cells:null,cellT:0,sepT:0,optDone:0,sepDone:0,
 pool:[],v:{spd:0,act:null,hurt:0,T:0},err:0
};

/* ---------- 1) NPC sayısı -%20 (71 → 57 sakin + görünür tavan -%20) ---------- */
if(typeof init29==='function'){
 const _in29=init29;
 init29=function(){
  const had=typeof HK29!=='undefined'&&HK29.list&&HK29.list.length;
  const r=_in29.apply(this,arguments);
  if(!had&&typeof HK29!=='undefined'&&HK29.list&&HK29.list.length){
   const keep=[];const cnt={};
   for(const o of HK29.list){
    if(SEH145.prune.has(o.n)){delete HK29.by[o.n];continue;}
    o.ji=cnt[o.job]=(cnt[o.job]||0);cnt[o.job]++;
    o.k=keep.length;keep.push(o);
   }
   HK29.list.length=0;for(const o of keep)HK29.list.push(o);
  }
  return r;
 };
}
if(typeof tlActorCount10==='function'){
 const _tac10=tlActorCount10;
 tlActorCount10=function(){
  const n=_tac10.apply(this,arguments);
  return Math.max(8,Math.round(n*.8));
 };
}

/* ---------- 2) Kuyu çevresi iki zırhlı Asker Kafesçi (Torin & Vard) ---------- */
const KAFES145=[
 {n:'Torin',title:'Asker Kafesçi',ang:.4,skin:0xb88a68,
  lines:['Kuyunun ağzı gece daha derinden uğuldar. Kafes zinciri soğuduysa inme zamanı gelmiş demektir.',
   'Biz burada yalnızca düzeni değil, aşağıdan yukarı tırmanabilecek gölgeleri de tutuyoruz.',
   'Vard karşı yaydan dönerken iki yüz adımlık çember tamamlanır. Kuyu gözden kaçmaz.']},
 {n:'Vard',title:'Asker Kafesçi',ang:.4+Math.PI,skin:0xc89a78,
  lines:['Demir kafes artık daha ağır. Her inişte zincire bir halka daha eklendiğini söylüyorlar.',
   'Kül rüzgârı kuyudan yukarı estiğinde miğferin içi bile ısınır. Dikkatli in, yolcu.',
   'Silahını kuşanmadan kafese adım atma; ilk kapıdan sonra kimse yardımına yetişemez.']}
];

function buildGuards145(z){
 if(!z||z!==TOWN)return;
 for(const g of SEH145.guards){
  if(g.root&&g.root.parent)g.root.parent.remove(g.root);
  if(g.inter){const ix=z.inter.indexOf(g.inter);if(ix>=0)z.inter.splice(ix,1);}
 }
 SEH145.guards.length=0;
 const cx=(typeof K21!=='undefined'&&K21.cx)||30,cz=(typeof K21!=='undefined'&&K21.cz)||26,rad=8.05;
 for(let i=0;i<KAFES145.length;i++){
  const D=KAFES145[i];
  const root=new THREE.Group();root.userData.k145=1;
  const spec={rig:'hum',col:0x2b2e36,skin:D.skin,eye:0x222222,helm:0x585d68,pads:0x7c6546,cloak:0x4a1d19,wpn:'sword'};
  const mk=()=>buildRig(spec);
  const rig=(typeof tnWrap35==='function')?tnWrap35(mk,{n:D.n,kind:'guard',job:'kafes'}):mk();
  try{if(typeof merge29==='function')for(const gp of [rig.chest,rig.head,rig.armL,rig.armR,rig.legL,rig.legR,rig.hips,rig.body])if(gp)merge29(gp);}catch(e){}
  rig.root.scale.setScalar(1.06);
  root.add(rig.root);
  if(typeof TEX!=='undefined'&&TEX&&TEX.dot&&typeof FXG!=='undefined'){
   const shM=(typeof HK29!=='undefined'&&HK29.shM)||new THREE.MeshBasicMaterial({map:TEX.dot,color:0x000000,transparent:true,opacity:.42,depthWrite:false});
   const sh=new THREE.Mesh(FXG.plane,shM);sh.rotation.x=-Math.PI/2;sh.position.y=.03;sh.scale.setScalar(.96);sh.renderOrder=1;root.add(sh);
  }
  const a=D.ang,x=cx+Math.cos(a)*rad,zz=cz+Math.sin(a)*rad;
  const yaw=Math.atan2(-Math.sin(a),Math.cos(a));
  root.position.set(x,0,zz);rig.yaw.rotation.y=yaw;
  z.group.add(root);
  const g={n:D.n,title:D.title,lines:D.lines,li:0,ang:a,rad,cx,cz,x,z:zz,spd:.145,wait:0,nextStop:a+Math.PI*.5,talkT:0,rig,root,yaw};
  g.inter={kind:'npc3',x,z:zz,r:1.55,label:D.n+' · '+D.title,g:root,act(){
   g.talkT=4.5;
   const ln=g.lines[g.li%g.lines.length];g.li++;
   if(typeof say==='function')say(g.n+' · '+g.title,[ln],'#d4ba8a');
  }};
  z.inter.push(g.inter);
  SEH145.guards.push(g);
 }
}

function stepGuards145(dt){
 if(!SEH145.guards.length||Z!==TOWN||!P)return;
 const V=SEH145.v;V.T=T;
 for(const g of SEH145.guards){
  const dxP=P.x-g.x,dzP=P.z-g.z,dP=Math.hypot(dxP,dzP);
  const vis=dP<36;
  if(g.root.visible!==vis)g.root.visible=vis;
  if(g.talkT>0)g.talkT-=dt;
  let moving=false;
  if(g.talkT>0||dP<1.35){
   const ty=Math.atan2(dxP,dzP);
   g.yaw+=angDiff(ty,g.yaw)*Math.min(1,dt*6);
  }else if(g.wait>0){
   g.wait-=dt;
   const ty=Math.atan2(g.cx-g.x,g.cz-g.z);
   g.yaw+=angDiff(ty,g.yaw)*Math.min(1,dt*4.5);
  }else{
   const da=g.spd*dt;
   g.ang+=da;
   if(g.ang>=g.nextStop){g.ang=g.nextStop;g.nextStop+=Math.PI*.5;g.wait=2.1;}
   const nx=g.cx+Math.cos(g.ang)*g.rad,nz=g.cz+Math.sin(g.ang)*g.rad;
   const mx=nx-g.x,mz=nz-g.z;
   g.x=nx;g.z=nz;
   if(Math.hypot(mx,mz)>1e-4){
    const ty=Math.atan2(mx,mz);
    g.yaw+=angDiff(ty,g.yaw)*Math.min(1,dt*10);
   }
   moving=true;
  }
  g.root.position.x=g.x;g.root.position.z=g.z;
  g.rig.yaw.rotation.y=g.yaw;
  g.inter.x=g.x;g.inter.z=g.z;
  if(vis){
   V.spd=moving?1.85:0;
   animRig(g.rig,dt,V);
   if(!moving&&g.rig.head)g.rig.head.rotation.y=Math.sin(T*.9+(g.ang))*0.35;
  }
 }
}

/* ---------- 3) NPC üst üste binme engeli (statik + hedef + 10 Hz dinamik) ---------- */
function spotFree145(z,x,zz){
 if(!z||x<2||zz<2||x>z.W-3||zz>z.H-3)return false;
 if(cellAt(z,Math.floor(x),Math.floor(zz))!==0)return false;
 if(typeof inHole21==='function'&&inHole21(x,zz,1.1))return false;
 return true;
}

function sepStatic145(z){
 if(!z||z!==TOWN)return;
 const items=[];
 for(const a of (z.anim||[])){
  if(a.t!=='npc'||!a.r||!a.r.root)continue;
  const o=a.r.root;
  const it=z.inter.find(u=>u.g===o||(Math.hypot(u.x-o.position.x,u.z-o.position.z)<.35&&(u.kind==='npc'||u.kind==='npc3'||u.kind==='selvi')));
  const lb=z.labels.find(l=>Math.hypot(l.x-o.position.x,l.z-o.position.z)<.45);
  items.push({o,it,lb});
 }
 for(let pass=0;pass<4;pass++){
  let moved=false;
  for(let i=0;i<items.length;i++){
   for(let j=i+1;j<items.length;j++){
    const A=items[i],B=items[j];
    const dx=B.o.position.x-A.o.position.x,dz=B.o.position.z-A.o.position.z;
    const d=Math.hypot(dx,dz);
    if(d>=1.55)continue;
    const ang=d>1e-3?Math.atan2(dz,dx):(i*2.39996);
    const push=(1.6-d)*.52;
    const bx=B.o.position.x+Math.cos(ang)*push,bz=B.o.position.z+Math.sin(ang)*push;
    if(spotFree145(z,bx,bz)){
     B.o.position.x=bx;B.o.position.z=bz;
     if(B.it){B.it.x=bx;B.it.z=bz;}
     if(B.lb){B.lb.x=bx;B.lb.z=bz;}
     moved=true;
    }else{
     const ax=A.o.position.x-Math.cos(ang)*push,az=A.o.position.z-Math.sin(ang)*push;
     if(spotFree145(z,ax,az)){
      A.o.position.x=ax;A.o.position.z=az;
      if(A.it){A.it.x=ax;A.it.z=az;}
      if(A.lb){A.lb.x=ax;A.lb.z=az;}
      moved=true;
     }
    }
   }
  }
  if(!moved)break;
 }
}

if(typeof begin29==='function'){
 const _bg29=begin29;
 begin29=function(o,spec,snap){
  const r=_bg29.apply(this,arguments);
  try{
   if(!o||o.hid||!TOWN||spec&&spec.t==='han'||spec&&spec.t==='chat')return r;
   /* 'wait': yol hesabı sırada; hedefi gx/gz'dir. Durduğu yer sayılırsa hedefi kendi yanına çekilip hiç gitmiyordu */
   const yolda=q=>q.m==='walk'||q.m==='wait',tx=yolda(o)?o.gx:o.x,tz=yolda(o)?o.gz:o.z;
   let clash=false;
   for(const q of HK29.list){
    if(q===o||q.hid)continue;
    const qx=yolda(q)?q.gx:q.x,qz=yolda(q)?q.gz:q.z;
    if(Math.hypot(qx-tx,qz-tz)<1.15){clash=true;break;}
   }
   if(clash){
    for(let k=1;k<=8;k++){
     const a=(o.k*2.39996)+k*1.1,rad=1.25+k*.14;
     const nx=tx+Math.cos(a)*rad,nz=tz+Math.sin(a)*rad;
     if(!spotFree145(TOWN,nx,nz))continue;
     let ok=true;
     for(const q of HK29.list){
      if(q===o||q.hid)continue;
      const qx=yolda(q)?q.gx:q.x,qz=yolda(q)?q.gz:q.z;
      if(Math.hypot(qx-nx,qz-nz)<1.1){ok=false;break;}
     }
     if(ok){
      if(snap){o.x=nx;o.z=nz;if(o.root)o.root.position.set(nx,0,nz);}
      else{o.gx=nx;o.gz=nz;if(o.m==='wait')o.pk=Math.floor(o.x)+','+Math.floor(o.z)+'>'+Math.floor(nx)+','+Math.floor(nz);else if(o.path&&o.path.length){o.path=o.path.slice();/* dizi ortak önbellekte */o.path[o.path.length-1]={x:nx,z:nz};}}
      break;
     }
    }
   }
  }catch(e){}
  return r;
 };
}

function sepTick145(dt){
 SEH145.sepT-=dt;if(SEH145.sepT>0||Z!==TOWN||!P)return;
 SEH145.sepT=.1;
 const L=SEH145.pool;L.length=0;
 if(typeof HK29!=='undefined'&&HK29.list){
  for(const o of HK29.list){
   if(!o.vis||o.hid||o.seat>=0||o.sz28)continue;
   if(Math.abs(o.x-P.x)+Math.abs(o.z-P.z)>32)continue;
   L.push(o);
  }
 }
 if(typeof TL10!=='undefined'&&TL10.act){
  for(const o of TL10.act){
   if(!o||o.h29||!o.root||!o.root.visible)continue;
   if(Math.abs(o.x-P.x)+Math.abs(o.z-P.z)>32)continue;
   L.push(o);
  }
 }
 const nMov=L.length;
 for(let i=0;i<nMov;i++){
  const A=L[i];
  for(let j=i+1;j<nMov;j++){
   const B=L[j];
   const dx=B.x-A.x,dz=B.z-A.z,d2=dx*dx+dz*dz;
   if(d2>=1.3225)continue;
   const d=Math.sqrt(d2)||.001,push=Math.min(.22,(1.18-d)*.5);
   const ux=d>.01?dx/d:Math.cos(i*2.39),uz=d>.01?dz/d:Math.sin(i*2.39);
   const ax=A.x-ux*push,az=A.z-uz*push,bx=B.x+ux*push,bz=B.z+uz*push;
   if(spotFree145(TOWN,ax,az)){A.x=ax;A.z=az;if(A.root){A.root.position.x=ax;A.root.position.z=az;}if(A.inter){A.inter.x=ax;A.inter.z=az;}}
   if(spotFree145(TOWN,bx,bz)){B.x=bx;B.z=bz;if(B.root){B.root.position.x=bx;B.root.position.z=bz;}if(B.inter){B.inter.x=bx;B.inter.z=bz;}}
  }
  for(const g of SEH145.guards){
   const dx=A.x-g.x,dz=A.z-g.z,d2=dx*dx+dz*dz;
   if(d2>=1.44)continue;
   const d=Math.sqrt(d2)||.001,push=Math.min(.28,1.25-d);
   const ax=A.x+(dx/d)*push,az=A.z+(dz/d)*push;
   if(spotFree145(TOWN,ax,az)){A.x=ax;A.z=az;if(A.root){A.root.position.x=ax;A.root.position.z=az;}if(A.inter){A.inter.x=ax;A.inter.z=az;}}
  }
 }
}

/* ---------- 4) Kasaba FPS Optimizasyonu ---------- */
const WP145=new THREE.Vector3();
function optTown145(z){
 if(!z||z!==TOWN||SEH145.optDone)return;
 SEH145.optDone=1;
 try{
  /* A) TOWN zemin & duvar InstancedMesh'lerini 20×20 frustum parçalarına böl (perf12 TOWN'u atlıyordu) */
  if(typeof chunkInst12==='function'&&typeof PF12!=='undefined'){
   const prev=PF12.chunk;PF12.chunk=20;
   chunkInst12(z);
   PF12.chunk=prev;
  }
  /* B) Statik dekoratif kasaba objelerini 20×20 mesafe elemesi hücrelerine ayır */
  const ref=typeof refSet12==='function'?refSet12(z):new Set();
  const cells=new Map();const CS=20;
  for(const ch of z.group.children.slice()){
   if(!ch||ch.isInstancedMesh||ch.isLight||ref.has(ch))continue;
   if(ch.userData&&(ch.userData.k21||ch.userData.k145||ch.userData.ch12||ch.userData.keep12||ch.userData.dyn||ch.userData.n3h))continue;
   ch.updateMatrixWorld(true);ch.getWorldPosition(WP145);
   if(!isFinite(WP145.x)||!isFinite(WP145.z))continue;
   if(WP145.x===0&&WP145.z===0&&ch.children&&ch.children.length>8)continue;
   const cx=Math.floor(WP145.x/CS),cz=Math.floor(WP145.z/CS);
   const k=cx+','+cz;
   let cell=cells.get(k);
   if(!cell){cell={cx:(cx+.5)*CS,cz:(cz+.5)*CS,list:[],vis:true};cells.set(k,cell);}
   cell.list.push(ch);
  }
  SEH145.cells=Array.from(cells.values());
  /* C) Aşırı yoğun noktasal ışık listesini tavanla (meydan/bina ana ışıkları korunur) */
  if(z.lights&&z.lights.length>34)z.lights.length=34;
 }catch(e){console.warn('optTown145',e);}
}

function cullCells145(dt){
 if(!SEH145.cells||Z!==TOWN||!P)return;
 SEH145.cellT-=dt;if(SEH145.cellT>0)return;
 SEH145.cellT=.2;
 const px=P.x,pz=P.z;
 for(const c of SEH145.cells){
  const v=Math.abs(c.cx-px)<36&&Math.abs(c.cz-pz)<36;
  if(c.vis!==v){c.vis=v;for(const o of c.list)o.visible=v;}
 }
}

/* Uzak kasaba statik NPC rig'lerini animasyondan ve çizimden ele (MODE==='play', sıfır ayırma) */
if(typeof updateZoneAnim==='function'){
 const _uza=updateZoneAnim;
 updateZoneAnim=function(dt){
  const cull=!!(Z&&Z===TOWN&&P&&typeof MODE!=='undefined'&&MODE==='play');
  if(cull){
   const px=P.x,pz=P.z,A=Z.anim;
   for(let i=0;i<A.length;i++){
    const a=A[i];
    if(a.t!=='npc'||!a.r||!a.r.root)continue;
    const o=a.r.root;
    const near=(Math.abs(o.position.x-px)+Math.abs(o.position.z-pz))<42;
    if(o.visible!==near)o.visible=near;
    if(!near)a.t='_npc145';
   }
  }
  const r=_uza.apply(this,arguments);
  if(cull){
   const A=Z.anim;
   for(let i=0;i<A.length;i++)if(A[i].t==='_npc145')A[i].t='npc';
  }
  return r;
 };
}

/* FGOV: bloom'u 1. kademede kes (çözünürlük düşmeden akıcılık kazanır) */
if(typeof fgApply==='function'){
 const _fg145=fgApply;
 fgApply=function(){
  const r=_fg145.apply(this,arguments);
  try{
   if(typeof FGOV!=='undefined'&&FGOV.lv>=1&&typeof composer!=='undefined'&&composer){
    FGOV.comp=composer;composer=null;
   }
  }catch(e){}
  return r;
 };
}

/* tlBuild10 ve switchZone bağlantıları */
if(typeof tlBuild10==='function'){
 const _tb145=tlBuild10;
 tlBuild10=function(z){
  const r=_tb145.apply(this,arguments);
  try{
   if(z===TOWN){
    if(typeof HK29!=='undefined')HK29.cap=(LOW||SET.bat||SET.q==='low')?8:(typeof HIGH!=='undefined'&&HIGH?17:12);
    buildGuards145(z);
    if(!SEH145.sepDone){SEH145.sepDone=1;sepStatic145(z);}
    setTimeout(()=>{optTown145(TOWN);},180);
   }
  }catch(e){console.warn('sehir145 build',e);}
  return r;
 };
}

if(typeof switchZone==='function'){
 const _sz145=switchZone;
 switchZone=function(z){
  const r=_sz145.apply(this,arguments);
  try{
   if(z===TOWN){
    if(!SEH145.guards.length)buildGuards145(z);
    if(!SEH145.sepDone){SEH145.sepDone=1;setTimeout(()=>sepStatic145(TOWN),120);}
    if(!SEH145.optDone)setTimeout(()=>optTown145(TOWN),220);
   }
  }catch(e){}
  return r;
 };
}

XTICK.push(dt=>{
 try{
  if(!Z||Z!==TOWN||!P)return;
  if(!SEH145.guards.length)buildGuards145(TOWN);
  if(!SEH145.optDone)optTown145(TOWN);
  stepGuards145(dt);
  sepTick145(dt);
  cullCells145(dt);
 }catch(e){if(!SEH145.err){SEH145.err=1;console.warn('sehir145 tick',e);}}
});
setTimeout(()=>{try{if(typeof TOWN!=='undefined'&&TOWN&&!SEH145.optDone)optTown145(TOWN);}catch(e){}},500);
