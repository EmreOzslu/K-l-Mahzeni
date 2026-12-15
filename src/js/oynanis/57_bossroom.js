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
XTICK.push(()=>{syncSealDom57(!!(Z&&Z.sealed));if(!Z||!Z.arena||!P||P.dead||MODE!=='play')return;const inA=dist(P.x,P.z,Z.arena.x,Z.arena.z)<Z.arena.r-2.2;
 if(Z.lordArena&&Z.lordWait&&inA){Z.lordWait=0;bossSeal(Z);const L=Z.lord.L;bossCard(L.n,'Kat Lordu · '+(LD_ARCH[L.k]?LD_ARCH[L.k].n:''),L.c);Z.lordAt57=performance.now()+1600;}
 if(Z.boss&&!Z.lordArena&&Z.bossOn&&!Z.sealed&&Z.bossE&&!Z.bossE.dead){bossSeal(Z);const b=BOSS[ACTS[Z.act].boss];bossCard(b?b.n:T16('Patron','Boss'),T16('Bölge Patronu','Region boss')+' · '+ACTS[Z.act].n,0xff4020,Z.bossE);}
 if(Z.lordArena){
  // Keep both deadlines on the arena. A town visit must not discard a pending spawn or exit.
  const now=performance.now(),l=Z.lord;
  if(Z.lordAt57&&now>=Z.lordAt57&&inA){Z.lordAt57=0;if(l&&!l.e&&!l.dead)lordSpawn(Z);}
  if(Z.lordExitAt57&&now>=Z.lordExitAt57&&l?.dead&&!Z.sealed&&!Z.exitDone){
   const kind=Z.floor<MAXFLOOR?'bossexit':'town';
   const it=addExit(Z,Z.arena.x,Z.arena.z,kind);
   it.label=kind==='town'?T16('Kasabaya dön','Return to town'):T16('Alt kata in','Descend');
   Z.exitDone=1;Z.lordExitAt57=0;
   msg(T16('<b>Portal açıldı</b> · '+(kind==='town'?'kasabaya dön':'bir sonraki kata'),'<b>Portal opened</b> · '+(kind==='town'?'return to town':'next floor')));
  }
 }
 if(Z.sealed){const e=Z.lordArena?Z.lord&&Z.lord.e:Z.bossE;if((Z.lordArena&&Z.lord&&Z.lord.dead)||(e&&e.dead&&!Z.lordArena)){bossUnseal(Z);}
  /* mühür içinde kal: dışarı çıkış yok */if(!inA&&dist(P.x,P.z,Z.arena.x,Z.arena.z)>Z.arena.r+.5){const a=Math.atan2(P.z-Z.arena.z,P.x-Z.arena.x);P.x=Z.arena.x+Math.cos(a)*(Z.arena.r-1);P.z=Z.arena.z+Math.sin(a)*(Z.arena.r-1);}}});
function bossSeal(z){if(z.sealed)return;z.sealed=[];const W=z.W,A=z.arena,cx=Math.floor(A.x),cy=Math.floor(A.z);
 const RR=Math.ceil(A.r+3);for(let y=cy-RR;y<=cy+RR;y++)for(let x=cx-RR;x<=cx+RR;x++){if(x<0||y<0||x>=W||y>=z.H)continue;const d=Math.hypot(x+.5-A.x,y+.5-A.z);if(d>A.r-.2&&d<A.r+2.2&&z.grid[y*W+x]===0){z.grid[y*W+x]=1;z.sealed.push(y*W+x);
  const m=new THREE.Mesh(RG.box,new THREE.MeshStandardMaterial({color:0x200806,emissive:0xff3010,emissiveIntensity:.9,transparent:true,opacity:.85}));m.position.set(x+.5,1.2,y+.5);m.scale.set(.95,2.4,.95);z.group.add(m);(z.sealM=z.sealM||[]).push(m);}}
 sfx('b_seal');sfx('boom');shake(.7);hitstop(.12);flashFx(P.x,2,P.z,0xff3010,2.5,.4);try{ringFx(A.x,A.z,0xff3010,.4,A.r,1);}catch(e){}syncSealDom57(true);}
function bossUnseal(z){if(!z.sealed)return;for(const i of z.sealed)z.grid[i]=0;for(const m of z.sealM||[])z.group.remove(m);z.sealed=null;z.sealM=null;syncSealDom57(false);
 sfx('door');banner('Mühür kırıldı','Mahzen açıldı');if(z.lordArena&&!z.exitDone&&!z.lordExitAt57)z.lordExitAt57=performance.now()+2500;}
/* 3) Giriş kartı: sinematik şerit, isim, unvan, “BOSS ODASI” */
function bossCard(n,sub,col){const c='#'+(col||0xff4020).toString(16).padStart(6,'0');let d=document.getElementById('bossin');if(d)d.remove();d=document.createElement('div');d.id='bossin';d.style.setProperty('--bc',c);
 d.innerHTML=`<div class="bar t"></div><div class="bar b"></div><div class="mid"><small>${T16('BOSS ODASI · KAPILAR MÜHÜRLENDİ','BOSS ROOM · DOORS SEALED')}</small><h1>${esc(n)}</h1><p>${esc(sub)}</p></div>`;document.body.appendChild(d);
 try{cine(2.6);}catch(e){}sfx('b_in');sfx('roar');setTimeout(()=>d.classList.add('out'),2600);setTimeout(()=>d.remove(),3400);}
function bossWipe(fn){const w=document.createElement('div');w.id='bwipe';document.body.appendChild(w);sfx('b_wipe');setTimeout(()=>{try{fn();}catch(e){console.error(e);}w.classList.add('out');},260);setTimeout(()=>w.remove(),700);}
/* ölünce mühür kalkar */
{const _rs=respawn;respawn=function(){syncSealDom57(false);return _rs.apply(this,arguments);};}
