/* ================= BOSS MAHZENİ: her lord ve patron ayrı bir odada · giriş kartı · mühürlenen kapı ================= */
/* 1) Kat Lordları artık katın içinde değil: çıkış odasındaki mühürlü kapıdan ayrı mahzene girilir */
{const _ls=lordSpawn;lordSpawn=function(z){if(z&&z.lordArena)return _ls.apply(this,arguments);if(!z||!z.lord)return;z.lord.started=false;if(z.lord.door)return;z.lord.door=1;
 const l=z.lord;const g=makePortal(l.L.c||0xff4020,true);g.position.set(l.x,0,l.z);g.scale.setScalar(1.25);z.group.add(g);
 l.doorIt={kind:'bossdoor',x:l.x,z:l.z,r:2.2,get label(){return T16('Mühürlü Kapı','Sealed Door')+' · '+l.L.n;},g,act(){bossRoomEnter(z);}};
 z.inter.push(l.doorIt);
 z.labels.push({x:l.x,y:3.2,z:l.z,t:T16('MÜHÜRLÜ KAPI','SEALED DOOR'),sub:l.L.n});sfx('door');
 banner(T16('Mühürlü Kapı','Sealed Door'),T16('Kat Lordu '+l.L.n+' içeride bekliyor','Floor Lord '+l.L.n+' awaits inside'));};}
/* XTICK'teki yakınlık tetiği kapıyı bir kez açar; sonra tekrar tetiklenmesin */
function bossRoomEnter(pz){if(!pz||pz!==Z||!pz.lord||pz.lord.dead||pz.lordEnter57||!P||P.dead)return;const l=pz.lord,p=P;
 pz.lordEnter57=true;bossWipe(()=>{
 pz.lordEnter57=false;if(Z!==pz||P!==p||P.dead||l.dead)return;
 const az=newZone('dungeon',{act:pz.act,alvl:pz.alvl,floor:pz.floor,boss:true});az.seed=(pz.seed||1)+77;az.ff=pz.ff;az.depth=pz.depth;seeded(az.seed,()=>genDungeon(az));seeded(az.seed+1,()=>decorate(az));buildTiles(az);
 az.bossOn=1;az.lordArena=1;az.name=ACTS[pz.act].n+' · Lord Mahzeni';az.lord={L:l.L,x:az.arena.x,z:az.arena.z,started:true,dead:false};az.lordWait=1;
 if(DZ&&DZ!==az)disposeZone(DZ);DZ=az;P.ret=null;switchZone(az,az.start);setAmbience('boss');});}
/* 2) Ortak boss odası akışı: arenaya adım atınca kapı mühürlenir, kart gelir, boss doğar */
let _sealDom57=null;
function syncSealDom57(on){if(on!==_sealDom57){_sealDom57=on;document.body.classList.toggle('bossroom',on);}}
XTICK.push(()=>{
 const z=Z,p=P;syncSealDom57(!!z?.sealed);
 if(!z?.arena||!p||MODE!=='play')return;
 if(p.dead){if(z.sealed){clearBossSeal57(z);z.sealRecover57=1;}return;}
 const now=performance.now(),a=z.arena,inA=dist(p.x,p.z,a.x,a.z)<a.r-2.2;
 if(z.lordArena&&z.lordWait&&inA){
  z.lordWait=0;const L=z.lord.L;
  bossCard(L.n,'Kat Lordu · '+(LD_ARCH[L.k]?LD_ARCH[L.k].n:''),L.c);z.lordAt57=now+1600;
 }
 if(z.boss&&!z.lordArena&&z.bossOn&&z.bossE&&!z.bossE.dead&&inA){
  if(!z.sealed)bossSeal(z);
  if(!z.bossCard57){z.bossCard57=1;const b=BOSS[ACTS[z.act].boss];
   bossCard(b?b.n:T16('Patron','Boss'),T16('Bölge Patronu','Region boss')+' · '+ACTS[z.act].n,0xff4020,z.bossE);}
 }
 if(z.lordArena){
  const l=z.lord;
  if(z.lordAt57&&now>=z.lordAt57&&inA){z.lordAt57=0;if(l&&!l.e&&!l.dead){lordSpawn(z);if(!l.e)z.lordAt57=now+500;}}
  if(inA&&l?.e&&!l.dead&&!z.sealed)bossSeal(z);
  if(l?.dead&&!z.sealed&&!z.exitDone&&!z.lordExitAt57)z.lordExitAt57=now+2500;
  if(z.lordExitAt57&&now>=z.lordExitAt57&&l?.dead&&!z.sealed&&!z.exitDone){
   const kind=z.floor<MAXFLOOR?'bossexit':'town',it=addExit(z,a.x,a.z,kind);
   it.label=kind==='town'?T16('Kasabaya dön','Return to town'):T16('Alt kata in','Descend');
   z.exitDone=1;z.lordExitAt57=0;
   msg(T16('<b>Portal açıldı</b> · '+(kind==='town'?'kasabaya dön':'bir sonraki kata'),'<b>Portal opened</b> · '+(kind==='town'?'return to town':'next floor')));
  }
 }
 if(z.sealed){
  const e=z.lordArena?z.lord?.e:z.bossE;
  if((z.lordArena&&z.lord?.dead)||(!z.lordArena&&e?.dead)){bossUnseal(z);return;}
  if(sealParty57()||now>=(z.sealWatch57||0)){
   z.sealWatch57=now+300;
   if(!sealSafe57(z,null)){
    clearBossSeal57(z);z.sealRecover57=1;
    msg(T16('Arena geçidi açık kaldı. Karşılaşma sürüyor.','The arena passage stays open. The encounter continues.'));
   }
  }
 }
});
/* Boss seals are temporary geometry, never a substitute for a valid arena. */
const sealStep57=.25;
function sealParty57(){return !!(NET.on&&(NET.peers?.length||!NET.host));}
function sealCell57(z,b,cx,cy){
 return cx>=0&&cy>=0&&cx<z.W&&cy<z.H&&z.grid[cy*z.W+cx]===0&&!b?.has(cy*z.W+cx);
}
function sealFits57(z,b,x,y,r){
 if(!Number.isFinite(x)||!Number.isFinite(y))return false;
 const x0=Math.floor(x-r),x1=Math.floor(x+r),y0=Math.floor(y-r),y1=Math.floor(y+r);
 return sealCell57(z,b,x0,y0)&&sealCell57(z,b,x1,y0)&&sealCell57(z,b,x0,y1)&&sealCell57(z,b,x1,y1);
}
function sealLine57(z,b,x,y,xx,yy,r){
 const n=Math.max(1,Math.ceil(Math.max(Math.abs(xx-x),Math.abs(yy-y))/sealStep57));
 for(let i=0;i<=n;i++){
  const t=i/n;if(!sealFits57(z,b,x+(xx-x)*t,y+(yy-y)*t,r))return false;
 }
 return true;
}
function sealRoute57(z,b,x,y,tx,ty,r){
 if(!sealFits57(z,b,x,y,r)||!sealFits57(z,b,tx,ty,r))return false;
 const W=z.W,H=z.H,i0=Math.floor(y)*W+Math.floor(x),i1=Math.floor(ty)*W+Math.floor(tx);
 if(i0===i1)return sealLine57(z,b,x,y,tx,ty,r);
 const cx=Math.floor(x)+.5,cy=Math.floor(y)+.5,ex=Math.floor(tx)+.5,ey=Math.floor(ty)+.5;
 if(!sealLine57(z,b,x,y,cx,cy,r)||!sealLine57(z,b,ex,ey,tx,ty,r))return false;
 let mem=z.sealRoute57;
 if(!mem||mem.seen.length!==W*H)mem=z.sealRoute57={seen:new Uint8Array(W*H),q:new Int32Array(W*H)};
 const seen=mem.seen,q=mem.q;seen.fill(0);let read=0,write=0;seen[i0]=1;q[write++]=i0;
 while(read<write){
  const i=q[read++],a=i%W,c=(i/W)|0;
  for(let dir=0;dir<4;dir++){
   const nx=a+(dir===0?1:dir===1?-1:0),ny=c+(dir===2?1:dir===3?-1:0),k=ny*W+nx;
   if(nx<0||ny<0||nx>=W||ny>=H||seen[k]||!sealLine57(z,b,a+.5,c+.5,nx+.5,ny+.5,r))continue;
   if(k===i1)return true;
   seen[k]=1;q[write++]=k;
  }
 }
 return false;
}
function ashInsideSeal018(a,x,z,margin){
 if(!Number.isFinite(x)||!Number.isFinite(z)||!(a.r>margin))return false;
 const dx=x-a.x,dz=z-a.z,r=a.r-margin;
 return dx*dx+dz*dz<r*r;
}
function sealSafe57(z,b){
 const A=z.arena,e=z.lordArena?z.lord?.e:(z.bossE||z.g557?.e);
 if(!A||!P||P.dead||sealParty57()||!e||e.dead||e.gone||e.hidden)return false;
 // A planned spawn coordinate is not an actual required enemy. Both
 // participants (and phase objectives) must remain inside the active arena.
 if(!ashInsideSeal018(A,P.x,P.z,.65)||!ashInsideSeal018(A,e.x,e.z,Math.max(.32,Math.min(.9,e.r||.32))))return false;
 if(!sealRoute57(z,b,P.x,P.z,e.x,e.z,.32))return false;
 for(const t of e.ltot||[])if(!t.dead&&(!ashInsideSeal018(A,t.x,t.z,.2)||!sealRoute57(z,b,P.x,P.z,t.x,t.z,.32)))return false;
 return true;
}
function bossSeal(z){
 if(z!==Z||!P||!z?.arena||!z.grid||z.sealed||z.sealRecover57||sealParty57())return false;
 const now=performance.now();if(now<(z.sealRetry57||0))return false;
 z.sealRetry57=now+250;
 const {W,H,arena:A}=z,cx=Math.floor(A.x),cy=Math.floor(A.z),RR=Math.ceil(A.r+3),cells=[];
 for(let y=Math.max(0,cy-RR);y<=Math.min(H-1,cy+RR);y++)for(let x=Math.max(0,cx-RR);x<=Math.min(W-1,cx+RR);x++){
  const d=Math.hypot(x+.5-A.x,y+.5-A.z),i=y*W+x;
  if(d>A.r-.2&&d<A.r+2.2&&z.grid[i]===0)cells.push(i);
 }
 if(!cells.length||!sealSafe57(z,new Set(cells)))return false;
 z.sealed=cells;z.sealM=[];z.sealWatch57=now+250;
 const mat=new THREE.MeshStandardMaterial({color:0x200806,emissive:0xff3010,emissiveIntensity:.9,transparent:true,opacity:.85});
 for(const i of cells){
  z.grid[i]=1;const m=new THREE.Mesh(RG.box,mat);
  m.position.set(i%W+.5,1.2,Math.floor(i/W)+.5);m.scale.set(.95,2.4,.95);z.group.add(m);z.sealM.push(m);
 }
 z.sealMat57=mat;
 sfx('b_seal');sfx('boom');shake(.7);hitstop(.12);flashFx(P.x,2,P.z,0xff3010,2.5,.4);
 try{ringFx(A.x,A.z,0xff3010,.4,A.r,1);}catch(e){}
 syncSealDom57(true);return true;
}
function clearBossSeal57(z){
 if(!z.sealed)return false;
 for(const i of z.sealed)if(z.grid[i]===1)z.grid[i]=0;
 for(const m of z.sealM||[])z.group.remove(m);
 z.sealMat57?.dispose();z.sealMat57=null;z.sealed=null;z.sealM=null;
 if(z===Z)syncSealDom57(false);return true;
}
function bossUnseal(z){
 if(!clearBossSeal57(z))return;
 sfx('door');banner('Mühür kırıldı','Mahzen açıldı');
 if(z.lordArena&&z.lord?.dead&&!z.exitDone&&!z.lordExitAt57)z.lordExitAt57=performance.now()+2500;
}
/* 3) Giriş kartı: sinematik şerit, isim, unvan, “BOSS ODASI” */
function bossCard(n,sub,col){const c='#'+(col||0xff4020).toString(16).padStart(6,'0');let d=document.getElementById('bossin');if(d)d.remove();d=document.createElement('div');d.id='bossin';d.style.setProperty('--bc',c);
 d.innerHTML=`<div class="bar t"></div><div class="bar b"></div><div class="mid"><small>${Z?.sealed?T16('BOSS ODASI · KAPILAR MÜHÜRLENDİ','BOSS ROOM · DOORS SEALED'):T16('BOSS ODASI','BOSS ROOM')}</small><h1>${esc(n)}</h1><p>${esc(sub)}</p></div>`;document.body.appendChild(d);
 try{cine(2.6);}catch(e){}sfx('b_in');sfx('roar');setTimeout(()=>d.classList.add('out'),2600);setTimeout(()=>d.remove(),3400);}
function bossWipe(fn){const w=document.createElement('div');w.id='bwipe';document.body.appendChild(w);sfx('b_wipe');setTimeout(()=>{try{fn();}catch(e){console.error(e);}w.classList.add('out');},260);setTimeout(()=>w.remove(),700);}
/* ölünce mühür kalkar */
{const _rs=respawn;respawn=function(){syncSealDom57(false);return _rs.apply(this,arguments);};}
