/* 437 · Düşman tepkisi ve ses tasarımı (Emre, 13 Ara: "düşman reaksiyonu da çok önemli: uzuvları parçalanıp bedenleri
   uçup patlayıp yanıp parça parça olup sarsılmaları, ses dizaynı").
   Var olan ve korunan: 07b killFX (kafa kopması, ateşte kömürleşme, buzda kırılma, yıldırımda titreme),
   62_impact (zıplama, eğilme, ölümde savrulma ve sekme), 393 (yönlü kesik).
   Eklenen:
   • Uzuv kopması: ağır, kritik ya da öfke zinciri vuruşuyla ölen insansı düşmanın kolu (bazen iki kolu ya da bacağı)
     kopar, kan fışkırır; kopan parça düşmanın kendi parçasıdır (kopya, aynı malzeme).
   • Patlama: öfke zinciri bitirişi, çok büyük taşma hasarı ya da barut ateşi düşmanı parçalara ayırır
     (iskelette kemik, golemde taş, hayalette yalnız sis).
   • Yanma: tutuşmuş düşman yaşarken alev saçar ve sarsılır; ateşle ölen beden bir süre yanmaya devam eder.
   • Ağır vuruşta diz çökme: kombo sonu, kritik ya da bitirişle yaşayan düşman bir an çöker.
   • Uçuş: zincir bitirişi savrulmayı büyütür; havada takla atar, kolları savrulur, yere çarpınca gümler.
   • Küle dönüş: ölü beden gömülürken kor ve kül saçarak dağılır.
   • Katmanlı ses (dosyasız): kemik çatırtısı + ıslak kopma, patlama + düşen parçalar, tutuşma + çıtırtı, yere çarpma.
   Bütçe: aynı anda en çok 1/2/4 parçalanma (LOW / mobil-MID / masaüstü), parça kotası 07b'nin 120'lik havuzu,
   kare başı alev/kor sayısı sınırlı; patron ve lord parçalanmaz. Hasar ve ödül değişmez.
   Ayar: Ayarlar → Parçalanma (SET.gore437: 0 kapalı, 1 az, 2 tam). Hareket azaltma tercihinde sarsıntı yok. */
const GORE437=(()=>{
 let seed=0x437b23;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),rr=(a,b)=>a+(b-a)*rnd();
 const V=new THREE.Vector3(),W=new THREE.Vector3(),Q=new THREE.Quaternion();
 const st={win:0,n:0,snd:{},emit:0,frame:0,burn:[]};
 if(SET.gore437==null)SET.gore437=2;
 const lv=()=>{const v=+SET.gore437;return v>=2?2:v>=1?1:0;};
 const cap=()=>LOW?1:MOBILE||MID?2:4;
 const calm=()=>SET.shake===false||!!KOR182?.reduce?.matches;
 const fxOk=()=>FX13.on&&!SET.nf12&&fxLv110()>0;
 const rgb=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255];
 /* Three.js nesne kimliği Math.random okur; kopyaları oyunun dizisine dokunmadan üret (393 ile aynı yol). */
 function vb(fn){const g=Math.random;Math.random=rnd;try{return fn();}finally{Math.random=g;}}
 function budget(){const now=performance.now();if(now-st.win>400){st.win=now;st.n=0;}if(st.n>=cap())return false;st.n++;return true;}
 const kindOf=e=>{const r=e.d?.rig||e.rig?.kind||'';return r==='skel'?'bone':r==='golem'?'stone':r==='wraith'||r==='robe'&&e.d?.el==='cold'?'mist':'flesh';};
 const human=e=>!!(e.rig&&!e.rig.gm&&e.rig.kind!=='beast'&&e.rig.armL&&e.rig.armR);

 /* ---- ses ---- */
 function vol(x,z){if(!AU.ctx||!SET.sound||AU.ctx.state!=='running'||!P)return 0;const d=Math.hypot(x-P.x,z-P.z);return d>28?0:1-d/32;}
 function gate(k,ms){const now=performance.now();if(now-(st.snd[k]||0)<ms)return false;st.snd[k]=now;return true;}
 const SND={
  limb(v,k){if(!gate('limb',70))return;
   if(k==='bone'){nz(.07,2600,.16*v,3,900);tone(300,.06,'square',.05*v,140);nz(.05,4200,.08*v,4,null,null,.04);return;}
   nz(.08,2300,.17*v,2.5,700);tone(170,.07,'square',.05*v,85);nz(.24,520,.22*v,.9,140,'lowpass');nz(.12,900,.1*v,1,280,'lowpass',.13);},
  boom(v,k){if(!gate('boom',90))return;
   tone(50,.5,'sine',.45*v,26,0,true);nz(.42,700,.36*v,.7,90,'lowpass');
   if(k==='flesh')nz(.3,1400,.2*v,1.2,380,null,.02);
   else if(k==='bone'){for(let i=0;i<5;i++)nz(.04,3000+i*500,.09*v,5,null,null,i*.03);}
   else if(k==='stone')nz(.5,260,.3*v,.6,60,'lowpass',.02);
   else nz(.6,1800,.08*v,.8,5200,'highpass');
   for(let i=0;i<4;i++)nz(.05,k==='bone'?3200:1500+i*300,.06*v,5,null,null,.22+i*.1);},
  ignite(v){if(!gate('ign',200))return;nz(.5,1200,.14*v,.6,300,'lowpass');nz(.6,6200,.05*v,1,3200,'highpass');},
  crackle(v){if(!gate('crk',60))return;nz(.025,rr(2200,4200),.05*v,6);},
  thud(v,big){if(!gate('thud',70))return;tone(big?58:74,.2,'sine',.24*v,36);nz(.13,320,.16*v,.8,80,'lowpass');},
  kneel(v){if(!gate('kn',120))return;nz(.14,380,.14*v,.8,120,'lowpass');tone(88,.12,'sine',.12*v,52);}
 };

 /* ---- uzuv kopması ---- */
 function sever(e,part,nx,nz2,F,col){
  if(!part||!part.visible||!part.parent)return false;
  part.updateWorldMatrix(true,false);part.getWorldPosition(V);part.getWorldQuaternion(Q);part.getWorldScale(W);
  const c=vb(()=>part.clone(true));part.visible=false;
  c.quaternion.copy(Q);c.scale.copy(W);
  spawnDebris(V.x,V.y,V.z,nx*rr(2,6)*F+rr(-1.6,1.6),rr(4,8.5),nz2*rr(2,6)*F+rr(-1.6,1.6),kindOf(e)==='flesh'?'gore':'chunk',col,c);
  if(kindOf(e)==='flesh'){
   for(let i=0;i<qn(10);i++){const a=rnd()*6.283,s=rr(1,3.5);PN.emit(V.x,V.y,V.z,Math.cos(a)*s,rr(2,5),Math.sin(a)*s,rr(.4,.7),rr(.07,.14),[rr(.4,.6),.02,.02],12,1,0);}
   const x=V.x,y=V.y,z=V.z;
   after(.12,()=>{for(let i=0;i<qn(6);i++)PN.emit(x,y-.15,z,rr(-1,1),rr(1.5,3.5),rr(-1,1),.5,.09,[.5,.02,.02],12,1,0);});
  }else sparks(V.x,V.y,V.z,[[.85,.8,.7]],6,3,.35,.06,4);
  return true;
 }
 function limbs(e,info,all){
  const r=e.rig,dx=info.dx||0,dz=info.dz||0,l=Math.hypot(dx,dz)||1,nx=dx/l,nz2=dz/l,F=info.force||1.2;
  const col=e.d?.col||0x6a1010,L=lv(),fin=!!info.fin437;
  /* darbe yönüne göre önce yakın kol */
  const side=(Math.sin(e.face||0)*nz2-Math.cos(e.face||0)*nx)>0;
  let n=0;
  if(sever(e,side?r.armL:r.armR,nx,nz2,F,col))n++;
  if((all||fin&&L>=2&&rnd()<.6||L>=2&&rnd()<.25)&&sever(e,side?r.armR:r.armL,nx,nz2,F,col))n++;
  if((all||fin&&L>=2&&rnd()<.35)&&r.legL&&r.legR){if(sever(e,rnd()<.5?r.legL:r.legR,nx,nz2,F*.7,col))n++;}
  if(all&&r.head&&r.head.parent&&r.head.visible){if(sever(e,r.head,nx,nz2,F*1.2,col))n++;}
  if(n){const v=vol(e.x,e.z);if(v)SND.limb(v,kindOf(e));
   if(kindOf(e)==='flesh'){try{decal(pick(TEX.blood),e.x+nx*.6,e.z+nz2*.6,rr(1.2,2.2),0xffffff,.85,30);}catch(_){}}}
  return n;
 }
 /* ---- patlama ---- */
 function explode(e,info){
  const r=e.rig;if(!r?.root?.visible||e.gone||!budget())return false;
  const k=kindOf(e),sc=e.d?.sc||1,col=e.d?.col||0x6a1010,L=lv();
  const dx=info.dx||0,dz=info.dz||0,l=Math.hypot(dx,dz)||1,nx=dx/l,nz2=dz/l,F=(info.force||1.4)*(info.fin437?1.4:1);
  if(human(e)&&L>=2)limbs(e,Object.assign({},info,{fin437:1}),true);
  r.root.visible=false;e.gone=1;
  const N=Math.round((LOW?5:MOBILE||MID?8:12)*(L>=2?1:.6));
  for(let i=0;i<N;i++){
   const kd=k==='flesh'?(i%3===2?'bone':'gore'):k==='bone'?'bone':'chunk';
   const c=k==='flesh'?(i%3===0?0x5a0808:col):k==='stone'?(i%2?col:0x4a4440):col;
   if(k!=='mist')spawnDebris(e.x+rr(-.3,.3)*sc,rr(.4,1.5)*sc,e.z+rr(-.3,.3)*sc,nx*rr(2,8)*F+rr(-4,4),rr(4,11),nz2*rr(2,8)*F+rr(-4,4),kd,c);
  }
  if(k==='flesh'){blood(e.x,1*sc,e.z,30,Math.atan2(nz2,nx));try{decal(pick(TEX.blood),e.x+nx,e.z+nz2,rr(2,3.2)*sc,0xffffff,.9,30);}catch(_){}}
  if(fxOk()){
   const cc=k==='mist'?[[.7,.8,1],[.9,.95,1]]:k==='stone'?[[.6,.55,.5],[.9,.8,.6]]:[[1,.8,.55],[1,.95,.85]];
   sparks(e.x,1*sc,e.z,cc,LOW?6:14,7,.45,.09,5);
   smoke(e.x,.5*sc,e.z,k==='mist'?10:6,k==='mist'?[.5,.55,.65]:[.14,.1,.09],.9*sc,.9,.6);
   flashFx(e.x,1*sc,e.z,k==='mist'?0xbfd8ff:0xffc890,.9*sc,.14);
  }
  if(info.el==='fire'||info.fin437&&ZINCIR436.CL[P?.cls]?.fire)try{impactDecal(TEX.scorch,e.x,e.z,2.4*sc,0xffffff,.7,14);}catch(_){}
  if(!calm())shake(.22*(SET.impact==null?1:Math.min(1,+SET.impact)));
  rumble(.6,.8,140);
  const v=vol(e.x,e.z);if(v)SND.boom(v,k);
  if(k==='flesh')sfx('gib');
  return true;
 }
 function choose(e,info){
  if(e.boss||e.lord||e.gone||!e.rig||e.pvp!=null)return null;
  if(e.ail?.frozen>0||info.el==='cold')return null;/* buz kırılması 07b'de */
  const L=lv(),fin=!!info.fin437,over=+info.over||0;
  if(fin||over>1.15||info.big&&over>.7&&L>=2||info.el==='fire'&&P?.cls==='arbalet'&&over>.5&&L>=2)return'boom';
  if(info.el==='fire'||info.el==='light')return null;
  if(!human(e))return null;
  const heavy=info.crit||info.big||over>.3||info.combo437>=2;
  if(heavy&&rnd()<(L>=2?.7:.3))return'limb';
  return null;
 }
 {const _kf=killFX;killFX=function(e,info){
  info=info||{};
  if(!e||SET.gore437===false||!lv()){
   if(e&&(!info.el||info.el==='phys')&&(info.over>.35||info.crit||info.big||info.part393)){
    const i2=Object.assign({},info,{over:0,crit:false,big:false,part393:null});return _kf.call(this,e,i2);}
   return _kf.apply(this,arguments);
  }
  let mode=null;
  try{
   if(typeof ZINCIR436!=='undefined'&&ZINCIR436.near(e))info.fin437=1;
   if(st.lastS&&st.lastS.e===e&&performance.now()-st.lastS.t<80)info.combo437=st.lastS.c;
   mode=choose(e,info);
   if(mode==='boom'&&explode(e,info))return;
  }catch(x){}
  const res=_kf.apply(this,arguments);
  try{
   if(mode==='limb'&&!e.gone&&budget())limbs(e,info,false);
   if(e.ash&&!e.gone){st.burn.push({e,t:2.2});const v=vol(e.x,e.z);if(v)SND.ignite(v);}
   if(info.fin437&&!e.gone)after(.001,()=>{if(e.fling&&e.fvy!=null){e.dvx*=1.7;e.dvz*=1.7;e.fvy*=1.55;e.fspin*=1.8;e.tb437=rr(3,6)*(rnd()<.5?-1:1);}});
   else if(!e.gone)after(.001,()=>{if(e.fling&&e.fvy!=null&&!e.tb437)e.tb437=rr(1.2,3)*(rnd()<.5?-1:1);});
  }catch(x){}
  return res;
 };}

 /* ---- yaşayan düşman: diz çökme ---- */
 ON.add('preHit',(e,s)=>{if(e&&s&&!s.cosm)st.lastS={e,t:performance.now(),c:s.fin436?3:(s.combo||0)};},0,'gore437');
 ON.add('hit',(e,s,dmg,crit)=>{
  if(!e||e.dead||e.boss||e.lord||e.rar>=2||!s||s.cosm||!human(e)||e.rise||!lv())return;
  const big=s.fin436||s.combo>=2||crit&&dmg>(e.max||1)*.15;
  if(!big||e.kn437>0)return;
  const dx=e.x-P.x,dz=e.z-P.z,l=Math.hypot(dx,dz)||1;
  e.kn437=.42;e.knx437=dx/l;e.knz437=dz/l;
  const v=vol(e.x,e.z);if(v)SND.kneel(v);
 },0,'gore437');

 /* Sıradan okçunun yayı, hazırlıkta oyuncuyu izler. Ok gerçekten çıkınca
    mevcut okun görsel yönüne oturur. YZ yönü (e.face), hedef, mermi ve
    süreler dokunulmaz; fıçı atışı ve çevrimiçi yönlendirme kendi yolunda. */
 const bowCue=new WeakMap();
 function bowCast(e){
  return e?.t==='archer'&&e.act==='shoot'&&e.rar===0&&!e.guard&&!e.boss&&!e.lord&&
   !e.summon&&!e.breach&&e.rig?.yaw&&Z?.kind==='dungeon'&&!NET.on;
 }
 function bowState(e){
  let s=bowCue.get(e);
  if(!s){s={stamp:-1,draw:0,arc:null};bowCue.set(e,s);}
  if(s.stamp!==e.actStamp){s.stamp=e.actStamp;s.draw=e.rig.yaw.rotation.y;s.arc=null;}
  return s;
 }
 {const base=spawnProj;spawnProj=function(o){
  const out=base.apply(this,arguments);
  if(o?.own==='e'&&o.kind==='arrow'&&o.m&&Number.isFinite(o.ang)&&bowCast(o.src))bowState(o.src).arc=o.ang;
  return out;
 };}
 function bowPose(e,dt){
  if(!(dt>0)||e.rise||e.rise35>0||e.ail?.frozen>0||e.ail?.stunned>0||!e.rig.root.visible||P.dead)return;
  const s=bowState(e);
  // The barrel shot sets hitDone without spawning an arrow. Leave its fixed target as-is.
  const aim=e.hitDone?s.arc:Math.atan2(P.x-e.x,P.z-e.z);
  if(aim===null)return;
  s.draw+=angDiff(aim,s.draw)*(1-Math.exp(-dt*(e.hitDone?36:22)));
  e.rig.yaw.rotation.y=s.draw;
 }


 /* ---- kare: yanma, diz, uçuş taklası, yere çarpma, küle dönüş ---- */
 ON.add('enemies',dt=>{
  if(!Z?.enemies||!P)return;
  const ok=fxOk(),lim=LOW?3:MOBILE||MID?6:12;let em=0;
  st.frame++;
  for(const e of Z.enemies){
   const r=e.rig;if(!r||!r.root)continue;
   const R0=r.root;
   if(!e.dead){
    if(bowCast(e))bowPose(e,dt);
    /* diz çökme */
    if(e.kn437>0){
     e.kn437-=dt;const u=1-Math.max(0,e.kn437)/.42,w=Math.sin(Math.min(1,u)*Math.PI),sc=r.sc||e.d?.sc||1;
     if(R0.rotation.order!=='XZY')R0.rotation.order='XZY';
     if(e.kn437>0){if(!(e.hop>0))R0.position.y=-.2*sc*w;R0.rotation.x=.32*w*e.knz437;R0.rotation.z=-.32*w*e.knx437;}
     else{e.kn437=0;R0.rotation.x=0;R0.rotation.z=0;if(!(e.hop>0))R0.position.y=0;}
    }
    /* canlı yanma */
    if(e.ail?.ign>0&&R0.visible&&ok&&em<lim&&(st.frame+(e.nid||0))%3===0){
     const sc=e.d?.sc||1;em++;
     for(let i=0;i<(LOW?1:2);i++)PA.emit(e.x+rr(-.3,.3)*sc,rr(.3,1.6)*sc,e.z+rr(-.3,.3)*sc,rr(-.3,.3),rr(1.2,2.8),rr(-.3,.3),rr(.35,.6),rr(.07,.13),pick(C_FIRE),-.6,.6,0);
     if(!LOW&&rnd()<.25)PN.emit(e.x,1.5*sc,e.z,0,rr(1,2),0,.9,.18,[.08,.07,.06],-.2,.6,1.6,.5);
     if(rnd()<.08&&!(e.jit>0))e.jit=.08;
     const v=vol(e.x,e.z);if(v&&rnd()<.3)SND.crackle(v*.7);
    }
    continue;
   }
   /* uçuşta takla ve savrulan kollar; yere iniş gümlemesi */
   if(e.fling&&e.fvy!=null&&e.tb437){
    e.tx437=(e.tx437||0)+e.tb437*dt*(e.fy>0?1:.1);
    if(r.body)r.body.rotation.x=-e.tx437;
    if(r.armL&&r.armL.visible)r.armL.rotation.z=Math.sin(e.dead*21)*1.1;
    if(r.armR&&r.armR.visible)r.armR.rotation.z=-Math.sin(e.dead*19+1)*1.1;
   }
   if(e.fling){const y=R0.position.y;if(e.fy437>.25&&e.fy===0&&!e.land437){e.land437=1;const v=vol(e.x,e.z);if(v)SND.thud(v,(e.d?.sc||1)>1.3);
     if(ok)smoke(e.x,.15,e.z,4,null,.45,.7,SURFACE_HAZE276);}e.fy437=y;}
   /* küle dönüş: gömülürken kor ve kül */
   if(e.dead>2&&e.dead<4&&R0.visible&&ok&&em<lim&&!e.gone){
    if(!e.ashP437){e.ashP437=1;smoke(e.x,.3,e.z,LOW?3:6,[.12,.1,.09],.7,1.1,.55);}
    if(!LOW&&(st.frame+(e.nid||0))%4===0){em++;const sc=e.d?.sc||1;
     PA.emit(e.x+rr(-.4,.4)*sc,rr(.1,.6),e.z+rr(-.4,.4)*sc,rr(-.2,.2),rr(.6,1.4),rr(-.2,.2),rr(.6,1.1),rr(.04,.08),pick(C_FIRE),-.5,.3,0);
     PN.emit(e.x+rr(-.4,.4)*sc,rr(.1,.5),e.z+rr(-.4,.4)*sc,rr(-.3,.3),rr(.4,1),rr(-.3,.3),1.1,rr(.05,.1),[.1,.09,.08],-.3,.6,0,.7);}
   }
  }
  /* ateşle ölen beden bir süre daha yanar */
  for(let i=st.burn.length-1;i>=0;i--){
   const b=st.burn[i];b.t-=dt;const e=b.e;
   if(b.t<=0||e.gone||!e.rig?.root?.parent){st.burn.splice(i,1);continue;}
   if(ok&&em<lim){em++;const sc=e.d?.sc||1,y=Math.max(.15,(e.rig.body?.scale?.y||1)*.9)*sc;
    PA.emit(e.x+rr(-.35,.35)*sc,rr(.1,y),e.z+rr(-.35,.35)*sc,rr(-.3,.3),rr(1.4,3),rr(-.3,.3),rr(.3,.55),rr(.08,.14)*(b.t/2.2+.4),pick(C_FIRE),-.6,.6,0);
    const v=vol(e.x,e.z);if(v&&rnd()<.2)SND.crackle(v*.6);}
  }
 },0,'gore437');

 /* ---- ayar satırları ---- */
 {const _sh=setHTML;setHTML=function(){
  const g=lv(),z=SET.zincir436!==false;
  const b=(k,v,t,on)=>`<button class="btn sm${on?' pri':''}" data-${k}="${v}">${t}</button>`;
  return _sh.apply(this,arguments)+`<div class="clw"><div class="row">${T16('Parçalanma','Gore')} ${b('gore437',0,T16('kapalı','off'),g===0)}${b('gore437',1,T16('az','low'),g===1)}${b('gore437',2,T16('tam','full'),g===2)}</div>
 <div class="row">${T16('Öfke zinciri','Rage chain')} ${b('oz436',1,T16('açık','on'),z)}${b('oz436',0,T16('kapalı','off'),!z)}</div></div>`;};}
 document.addEventListener('click',ev=>{
  const t=ev.target.closest&&ev.target.closest('[data-gore437],[data-oz436]');if(!t)return;
  if(t.dataset.gore437!=null)SET.gore437=+t.dataset.gore437;
  else{SET.zincir436=t.dataset.oz436==='1';if(!SET.zincir436)try{ZINCIR436.brk();}catch(_){}}
  saveSet();renderPanel();
 });
 return {st,lv,limbs,explode,choose,SND,budget};
})();
