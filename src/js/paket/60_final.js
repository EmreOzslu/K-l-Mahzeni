/* ================= v1.4 · ON YÖNERGE ================= */
/* 1) Sağ başparmak: dokun = bir atış; tut = hazır oldukça; sürükle = nişan. */
const AIMO={on:false,i:-1,id:null,fire:false,mesh:null,el:null,stick:null,grab:null,queue:null};
const AIM311=(()=>{
 const thresh=10,neutral=7,ttl=450,holdDelay=115,staffChargeMs=950;
 const staffKeys=new Set(['c_kivilcim','c_atestopu']);
 let staffRelease=null;
 /* 999: Ateş Topu temas anında atılmaz. Dokunuş kibrit çakar, basılı tutuş şarj eder, bırakınca nişana atılır. */
 const isCharge=k=>typeof MES999!=='undefined'&&MES999.AK&&!!CHGSK10[k];
 const isStaffCast=k=>P?.cls==='cadi'&&staffKeys.has(k)&&!isCharge(k)&&['staff','wand','orb'].includes(P.rig?.wm10);
 const directional=new Set(['arc','line','cone','proj','chain','dash','leap','ground','rain','wall','trap','totem','curse','corpse']);
 const placed=new Set(['leap','ground','rain','wall','trap','totem','curse','corpse']);
 const screenRay=new THREE.Raycaster(),ground=new THREE.Plane(new THREE.Vector3(0,1,0),0);
 const aimNdc=new THREE.Vector2(),aWorld=new THREE.Vector3(),bWorld=new THREE.Vector3(),aimScreen311=[0,0,false];
 const clamp01=x=>Math.max(0,Math.min(1,x));
 // 954 · One touch owns one pending intent. A later explicit action or a
 // different character/skill/weapon invalidates it, not the native lockout.
 const locOK=()=>MODE==='play'&&!PANEL&&P&&!P.dead&&Z&&Z.kind!=='town'&&!document.hidden&&
   !(typeof BOON_OPEN!=='undefined'&&BOON_OPEN)&&!(typeof OD127!=='undefined'&&OD127.on)&&
   !(typeof DLG!=='undefined'&&DLG.on&&!(typeof dlgPassive146==='function'&&dlgPassive146()))&&
   !(P.tpCast>0)&&!(P.mountCast>0)&&!(P.tpBack>0);
 const valid=q=>locOK()&&q.p===P&&q.zone===Z&&q.key===P.load[q.i]&&q.weapon===P.eq?.weapon;
 function shape(sk){
  if(!sk||!directional.has(sk.a)||sk.a==='ground'&&sk.p?.self)return null;
  const p=sk.p||{},kind=sk.a,grounded=(placed.has(kind)&&!(kind==='wall'&&p.line))||kind==='dash'&&p.blink;
  const range=kind==='leap'&&p.range||kind==='dash'&&p.dist||ARCH_RANGE[kind]||10;
  const length=kind==='line'&&p.len||kind==='arc'&&p.r||kind==='cone'&&p.r||range;
  const a=typeof ST==='undefined'?1:Math.sqrt(ST.area||1);
  return {kind,grounded,range,length:kind==='arc'||kind==='cone'||kind==='line'?length*a:length,r:(p.r||p.ring||p.nova||.85)*a};
 }
 function point(cx,cy,out){
  aimNdc.set(cx/innerWidth*2-1,1-cy/innerHeight*2);
  screenRay.setFromCamera(aimNdc,camera);
  return screenRay.ray.intersectPlane(ground,out);
 }
 function heading(dx,dy){
  toScreen(P.x,0,P.z,aimScreen311);
  const cx=aimScreen311[0],cy=aimScreen311[1],l=Math.hypot(dx,dy),f=Math.min(l,58)/(l||1);
  if(point(cx,cy,aWorld)&&point(cx+dx*f,cy+dy*f,bWorld)){
   const x=bWorld.x-aWorld.x,z=bWorld.z-aWorld.z,n=Math.hypot(x,z);
   if(n>.0001&&Number.isFinite(n))return [x/n,z/n];
  }
  return [dx/(l||1),dy/(l||1)];
 }
 function mesh311(){
  if(AIMO.mesh)return AIMO.mesh;
  const g=new THREE.Group(),mat=op=>new THREE.MeshBasicMaterial({color:0xbceee8,transparent:true,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,side:THREE.DoubleSide});
  const ring=new THREE.Mesh(new THREE.RingGeometry(.91,1,40),mat(.88));
  const range=new THREE.Mesh(new THREE.RingGeometry(.988,1,72),mat(.36));
  ring.rotation.x=range.rotation.x=Math.PI/2;ring.position.y=.012;
  g.add(range,ring);g.userData={ring,range};AIMO.mesh=g;return g;
 }
 function show(on,q){
  const g=AIMO.mesh;
  if(!on){g?.parent?.remove(g);if(AIMO.el)AIMO.el.style.display='none';if(AIMO.stick)AIMO.stick.hidden=true;return;}
  if(q.model.grounded){const m=mesh311();if(m.parent!==Z.group)Z.group.add(m);}
  if(!AIMO.el){
   AIMO.el=document.createElement('div');AIMO.el.id='aimx';AIMO.el.classList.add('aimCancel312');
   AIMO.el.setAttribute('aria-hidden','true');document.body.appendChild(AIMO.el);
  }
  if(!AIMO.stick){
   const e=document.createElement('div');e.id='skillstick312';e.innerHTML='<i></i>';
   e.setAttribute('aria-hidden','true');document.body.appendChild(e);AIMO.stick=e;
  }
  const cs=AIMO.el.style,ss=AIMO.stick.style;
  cs.left=q.cancelX+'px';cs.top=q.cancelY+'px';cs.display='grid';
  AIMO.el.textContent='×';AIMO.el.title=T16('İptal','Cancel');
  ss.left=q.cx+'px';ss.top=q.cy+'px';ss.width=ss.height=q.padR*2+'px';
  AIMO.stick.hidden=false;
 }
 function clear(){
  const q=AIMO.grab;
  AIMO.grab=null;AIMO.on=false;AIMO.i=-1;AIMO.id=null;INP.skillAim311=false;
  show(false);if(q){clearTimeout(q.timer);q.b.classList.remove('on');}
 }
 function clearQueue(){
  const q=AIMO.queue;if(!q)return;
  q.b?.classList.remove('aimWait954');AIMO.queue=null;
 }
 function cancelAll(){clear();clearQueue();}
 function preview(q){
  if(q.preview||!q.model)return;
  q.preview=true;show(true,q);draw(q);
 }
 function draw(q){
  if(!q.preview)return;
  const a=q.aim,t=q.model,len=a?.distance||0,cancelled=!!q.cancel;
  AIMO.el.classList.toggle('hot',cancelled);
  AIMO.stick.classList.toggle('cancel',cancelled);
  if(t.grounded){
   const g=mesh311(),{ring,range}=g.userData;
   g.position.set(P.x,.102,P.z);g.rotation.y=a?Math.atan2(a.dx,a.dz):0;
   ring.visible=!!a;ring.position.z=len;ring.scale.set(t.r,t.r,1);
   range.scale.set(t.range,t.range,1);
   if(q.shownCancel!==cancelled){
    q.shownCancel=cancelled;
    const col=cancelled?0xff7365:0xbceee8;
    ring.material.color.setHex(col);range.material.color.setHex(col);
   }
  }
  const k=AIMO.stick.firstElementChild;
  if(k&&(q.dx!==q.prevX||q.dy!==q.prevY)){
   q.prevX=q.dx;q.prevY=q.dy;
   k.style.transform='translate('+Math.round(q.dx||0)+'px,'+Math.round(q.dy||0)+'px)';
  }
 }
 function updateDrag(q,e){
  const dx=e.clientX-q.x,dy=e.clientY-q.y,d=Math.hypot(dx,dy);
  if(!q.model||(!q.drag&&d<thresh))return;
  if(!q.drag){q.drag=true;AIMO.on=true;INP.skillAim311=true;preview(q);}
  const cancel=Math.hypot(e.clientX-q.cancelX,e.clientY-q.cancelY)<=27;
  q.cancel=d<neutral||cancel;
  const cap=Math.min(1,q.padR/(d||1));
  q.dx=dx*cap;q.dy=dy*cap;
  if(d>=neutral){
   const [x,z]=heading(dx,dy),m=q.model;
   const scale=clamp01((d-neutral)/(q.padR-neutral));
   q.aim={dx:x,dz:z,distance:m.grounded?m.range*scale:(m.kind==='dash'&&SKILLS[q.key].p.back?-m.length:m.length),kind:m.kind};
  }
  draw(q);
 }
 function ready(q){
  return !(P.busy>0||P.pend||P.roll>0||P.whirl||P.leap||P.dashS||P.ail?.frozen>0||P.ail?.stunned>0||(P.cds[q.key]||0)>0);
 }
 function cast(q,a,f=useSkill){
  const prevPad=INP.padAim,stamp=P.actStamp;
  try{
   if(a){AIMO.fire=a;INP.skillAim311=true;INP.padAim=true;}
   const used=f(q.i);
   if(used&&a&&P.actStamp!==stamp)P.skillAimStamp311=P.actStamp;
   return !!used;
  }finally{AIMO.fire=false;INP.padAim=prevPad;INP.skillAim311=!!AIMO.grab?.drag;}
 }
 function runTap(){
  const q=AIMO.queue;if(!q)return;
  // A newer native cast/dodge supersedes this waiting touch. Expiry is
  // absolute wall time; paused/slow rendering cannot extend its lifetime.
  if(!valid(q)||performance.now()>q.until||q.stamp!==P.actStamp||
    (P.rollCd||0)>q.rollCd+.035||(P.roll||0)>q.roll+.035){clearQueue();return;}
  if(!ready(q))return;
  clearQueue();cast(q,q.aim);
 }
 function staffCast(){
  const q=AIMO.grab;
  if(!q?.staff||!valid(q)||q.cancel||!isStaffCast(q.key)||P.roll>0||P.dashS||P.leap||P.riding||P.ail?.frozen>0)return null;
  return {key:q.key,charge:q.chargeAt==null?0:clamp01((performance.now()-q.chargeAt)/staffChargeMs)};
 }
 function staffShot(q,aim,now){
  const charge=staffCast()?.charge||0;
  const used=cast(q,aim);
  if(used){
   staffRelease={p:P,zone:Z,key:q.key,stamp:P.actStamp,charge};
   if(q.chargeAt==null||charge>=.96)q.chargeAt=now;
  }
  return used;
 }
 function repeat(q,now){
  if(q.sarj){if(!q.basla&&!CHG10.on&&ready(q)){q.basla=true;chgStart10(q.i,q);}return;}
  if(now<q.holdAt)return;
  if(q.cancel||now<(q.retryAt||0)||!ready(q))return;
  // Native useSkill still owns resources, cooldowns and active animations.
  // A refused cast (e.g. insufficient resource) is not retried each frame.
  const aim=q.drag?q.aim:null;q.attempted=true;
  const fired=q.staff?staffShot(q,aim,now):cast(q,aim);
  // Holding long enough to cross the repeat threshold is not itself a cast.
  // Keep a denied, still-unattempted gesture until the player releases it.
  if(fired)q.repeating=true;
  q.retryAt=now+(fired?38:145);
 }
 function press(e,i,b){
  if(e.pointerType!=='touch'&&e.pointerType!=='pen')return;
  if(!locOK())return;
  e.stopImmediatePropagation();e.preventDefault();
  if(AIMO.grab)return;
  const k=P.load[i],sk=SKILLS[k];if(!sk)return;
  auInit();
  clearQueue();
  const r=b.getBoundingClientRect(),cx=r.left+r.width*.5,cy=r.top+r.height*.5;
  const available=Math.min(cx,innerWidth-cx,cy,innerHeight-cy)-8;
  const padR=Math.max(33,Math.min(64,r.width*.55+22,available));
  const staff=isStaffCast(k)&&!P.riding;
  const q={p:P,zone:Z,key:k,weapon:P.eq?.weapon,i,b,staff,sarj:!P.riding&&isCharge(k),t0:performance.now(),model:P.riding?null:shape(sk),x:e.clientX,y:e.clientY,id:e.pointerId,cx,cy,padR,holdAt:performance.now()+holdDelay,
   cancelX:innerWidth-38,cancelY:Math.max(44,Math.min(cy-padR-26,innerHeight*.38))};
  AIMO.grab=q;
  if(q.model)q.timer=setTimeout(()=>{if(AIMO.grab===q&&valid(q))preview(q);},105);
  AIMO.i=i;AIMO.id=e.pointerId;b.classList.add('on');
  try{b.setPointerCapture(e.pointerId);}catch(_){}
  if(q.sarj)repeat(q,q.t0);
  // Witch staff fires on contact when ready; release won't duplicate that cast.
  if(staff&&ready(q)){
   const now=performance.now();q.attempted=true;
   if(staffShot(q,null,now))q.repeating=true;
   else q.retryAt=now+145;
  }
 }
 function move(e){
  const q=AIMO.grab;if(!q||q.id!==e.pointerId)return;
  e.preventDefault();if(!valid(q)){cancelAll();return;}updateDrag(q,e);
 }
 function end(e){
  const q=AIMO.grab;if(!q||q.id!==e.pointerId)return;
  if(e.type!=='pointerup'||!valid(q)){cancelAll();return;}
  e.preventDefault();updateDrag(q,e);
  const cancelled=q.drag&&q.cancel,aim=q.drag?q.aim:null;
  if(q.sarj){
   const mine=CHG10.on&&CHG10.q===q;clear();
   if(cancelled){if(mine)chgEnd10();sfx('ui_close');}
   else if(mine)cast(q,aim,q.drag?chgFire10:chgRelease10);
   else if(!q.basla&&performance.now()-q.t0<MES999.ESIK*1000)MES999.kibrit();
   return;
  }
  clear();if(cancelled){sfx('ui_close');return;}
  // A long touch in recovery may never have been able to attempt its skill.
  // Preserve exactly that one release, but never add a second cast after a
  // successful repeat (or retry a resource-refused native attempt on lift).
  if(!q.repeating&&!q.attempted){
   AIMO.queue={...q,aim,stamp:P.actStamp,rollCd:P.rollCd||0,roll:P.roll||0,until:performance.now()+ttl};
   q.b.classList.add('aimWait954');runTap();
  }
 }
 function targeted(range){
  const a=AIMO.fire;if(!a)return null;
  const d=Math.min(Math.abs(a.distance),range||12);
  // A backstep's actual displacement is behind its facing direction.
  const pos={x:P.x+a.dx*d,z:P.z+a.dz*d};
  if(a.kind==='chain'){
   let n=Infinity,best=null;
   for(const e of Z.enemies){
    if(e.dead||e.ally||e.rig?.root?.visible===false)continue;
    const x=e.x-P.x,z=e.z-P.z,l=Math.hypot(x,z);
    if(l<.02||l>(range||12)||!losClear(P.x,P.z,e.x,e.z))continue;
    const c=(x*a.dx+z*a.dz)/l;
    if(c<.97)continue;
    const score=(1-c)*16+l*.06;if(score<n){n=score;best=e;}
   }
   if(best)pos.e=best;
  }
  return pos;
 }
 for(let i=0;i<5;i++){
  const b=document.getElementById('s'+i);if(!b)continue;
  b.addEventListener('pointerdown',e=>press(e,i,b),true);
  b.addEventListener('lostpointercapture',end);
 }
 // A deliberate dodge/portal supersedes a waiting or dragging skill; the
 // independent joystick is untouched. Keyboard/pad/mouse behavior is intact.
 addEventListener('pointerdown',e=>{
  if((e.pointerType==='touch'||e.pointerType==='pen')&&(e.target?.closest?.('#sR,#sT')||e.target?.id==='sR'||e.target?.id==='sT'))cancelAll();
 },true);
 if(document.head){const style=document.createElement('style');
  style.textContent='html body.hud-mob #hud #slots .aimWait954:is(#s0,#s1,#s2,#s3,#s4):not(#sR,#sT,:focus-visible){outline:2px dotted #e3c992!important;outline-offset:2px!important}';
  document.head.appendChild(style);}
 addEventListener('pointermove',move,{capture:true,passive:false});
 addEventListener('pointerup',end,true);addEventListener('pointercancel',end,true);
 for(const evt of ['blur','pagehide','orientationchange','resize'])addEventListener(evt,cancelAll);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAll();});
 document.addEventListener('fullscreenchange',cancelAll);
 for(const evt of ['touchend','touchcancel'])addEventListener(evt,e=>{
  const q=AIMO.grab;if(!q)return;
  const touches=Array.from(e.touches),still=touches.some(t=>q.b===t.target||q.b.contains(t.target));
  if(!still)setTimeout(()=>{if(AIMO.grab===q)cancelAll();},0);
 },{capture:true,passive:true});
 function tick(){
  if(staffRelease&&(staffRelease.p!==P||staffRelease.zone!==Z||staffRelease.stamp!==P.actStamp))staffRelease=null;
  const q=AIMO.grab;
  if(q){
   if(!valid(q))cancelAll();
   else{if(q.preview)draw(q);repeat(q,performance.now());}
  }
  runTap();
 }
 XTICK.push(tick);
 renderer.domElement.addEventListener('webglcontextlost',cancelAll);
 function staffShotStage(key){
  const r=staffRelease;
  return r&&r.p===P&&r.zone===Z&&r.key===key&&r.stamp===P.actStamp?r.charge:0;
 }
 return {targeted,tick,staffCast,staffShotStage,cancel:cancelAll};
})();
function aimShow(on){if(!on)AIM311.cancel();}
{const _at=aimTarget;aimTarget=function(range){
 if(AIMO.fire)return AIM311.targeted(range);
 const T=TLOCK;if(T&&!T.dead&&dist(T.x,T.z,P.x,P.z)<(range||8)*1.6)return{x:T.x,z:T.z,e:T};
 return _at.apply(this,arguments);
};}
/* 2) Hedef kilidi: sağ yarıda çift dokunuş en yakın düşmana kilitlenir; kilitli hedefin altında parlak halka */
{let lt=0;document.getElementById('touch').addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.clientX<innerWidth*.58||MODE!=='play')return;const now=performance.now();if(now-lt<300){mouseWorld(e.clientX,e.clientY);let best=null,bd=3;for(const en of Z.enemies){if(en.dead)continue;const d=dist(en.x,en.z,INP.mw.x,INP.mw.z);if(d<bd){bd=d;best=en;}}
 TLOCK=best;if(best){sfx('ui_tab');hap(10);}}lt=now;});}
let LKR=null,TLOCK=null;XTICK.push(()=>{const e=TLOCK;if(!e||e.dead||!Z.enemies.includes(e)){if(LKR&&LKR.parent)LKR.parent.remove(LKR);TLOCK=null;return;}
 if(!LKR){LKR=new THREE.Mesh(new THREE.RingGeometry(.85,1.05,32),new THREE.MeshBasicMaterial({color:0xff5a30,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide}));LKR.rotation.x=-Math.PI/2;}
 if(LKR.parent!==Z.group)Z.group.add(LKR);const s=(e.r||.5)*1.6*(1+.08*Math.sin(performance.now()/120));LKR.scale.setScalar(s);LKR.position.set(e.x,.07,e.z);});
/* 3) Gecikmeli hasar izi: can küresinde 300 ms sonra eriyen turuncu şerit */
{const T={f:1,ft:1,hold:0};const o=document.getElementById('oH');if(o){const d=document.createElement('i');d.className='trail';o.appendChild(d);
 XTICK.push(dt=>{if(!P||!ST.maxHp)return;const f=Math.max(0,Math.min(1,P.hp/ST.maxHp));if(f<T.f-.001){T.hold=.3;}T.f=f;if(T.ft<f)T.ft=f;else if(T.hold>0)T.hold-=dt;else T.ft=Math.max(f,T.ft-dt*.9);
  d.style.bottom=(f*100)+'%';d.style.height=Math.max(0,(T.ft-f)*100)+'%';});}}
/* 4) Dinamik parçacık bütçesi: kare hızı düşerse yeni parçacıklar kısılır, vuruşlar aynı kalır */
let PBUD=1;setInterval(()=>{const f=(typeof FPS!=='undefined'?FPS:60)*60/Math.min(60,typeof FGOV!=='undefined'&&FGOV.hz||60)/* 30 hedefinde 30 tam puandır */;PBUD=f<28?.35:f<40?.6:f<50?.8:1;},500);
{const _sp=sparks;sparks=function(x,y,z,cols,n,...r){return _sp.call(this,x,y,z,cols,Math.max(1,Math.round(n*PBUD)),...r);};}
{const _sm=smoke;smoke=function(x,y,z,n,...r){return _sm.call(this,x,y,z,Math.max(1,Math.round(n*PBUD*(PBUD<1?.8:1))),...r);};}
/* 5) Vuruş tepkisi: düşman gövdesi 90 ms sıkışıp uzar (ağır düşmanlarda yarısı) */
{const _dh=dealHit;dealHit=function(e,s,m,o){const h0=e&&e.hp;const r=_dh.apply(this,arguments);try{if(e&&!e.dead&&e.hp<h0)e.sq=1;}catch(x){}return r;};}
XTICK.push(dt=>{if(!Z||!Z.enemies)return;for(const e of Z.enemies){if(!e.sq||e.dead||!e.rig)continue;e.sq=Math.max(0,e.sq-dt/.09);const k=e.sq*(e.boss||e.rar>=2?.5:1);const B=e.rig.body;B.scale.set(1+.1*k,1-.12*k,1+.1*k);if(!e.sq)B.scale.set(1,1,1);}});
/* 6) Ganimet ışık sütunları: nadir ve üstü eşyalarda nadirlik renginde sütun */
{const COL=[0,0,0xffd84a,0xff8a2a,0xc87a2a,0xff60e0];const _di=dropItem;dropItem=function(it){const r=_di.apply(this,arguments);try{if(it&&it.kind==='gear'&&it.rar>=2&&Z&&Z.ground&&Z.ground.length){const o=Z.ground[Z.ground.length-1];if(o&&o.it===it&&o.g&&!o.beam){
 const big=it.rar>=3||it.chase,h=big?7:3.2;const m=new THREE.Mesh(new THREE.CylinderGeometry(.09,.22,h,8,1,true).translate(0,h/2,0),new THREE.MeshBasicMaterial({color:it.chase?0xff60e0:COL[Math.min(5,it.rar)]||0xffd84a,transparent:true,opacity:big?.55:.35,blending:THREE.AdditiveBlending,depthWrite:false}));o.g.add(m);o.beam=m;}}}catch(e){}return r;};}
/* 7) Akıllı etiket: T1 özellik taşıyan eşya adının başında ★ */
function hasT1(it){if(!it||it.kind!=='gear'||it.unid||!it.mods)return false;for(const m of it.mods){const a=AFFK[m.k];if(!a||typeof m.v!=='number')continue;const lo=a.a*tierM(it.il,a.p),hi=a.b*tierM(it.il,a.p);if(hi>lo&&(m.v-lo)/(hi-lo)>=.8)return true;}return false;}
{const _lt=labelText;labelText=function(it){const s=_lt.apply(this,arguments);try{if(hasT1(it)&&it.rar>=1)return'★ '+s;}catch(e){}return s;};}
/* 8) Kopya eşsizler → Kehanet Parçası (deterministik ilerleme) */
function dupMelt(){const seen=new Set();for(const s of EQS){const it=P.eq[s];if(it&&it.rar===4)seen.add(it.uid||it.chase||it.name);}for(const it of (P.stash||[]))if(it&&it.rar===4)seen.add(it.uid||it.chase||it.name);
 let n=0;P.inv=P.inv.filter(it=>{if(!it||it.kind!=='gear'||it.rar!==4||it.lock)return true;const k=it.uid||it.chase||it.name;if(seen.has(k)){n++;return false;}seen.add(k);return true;});
 if(n){P.mats.keh=(P.mats.keh||0)+n*3;sfx('craft_ok');llPush(`<b style="color:#d0a0ff">${n} kopya eşsiz eritildi · +${n*3} Kehanet Parçası</b>`);save();}else msg('Eritilecek kopya eşsiz yok');if(PANEL)renderPanel();}
{const _h=XP.tezgah.html;XP.tezgah.html=function(){return _h.apply(this,arguments).replace('<div class="sub">Kovalamaca','<div class="row" style="justify-content:flex-end"><button class="btn sm" data-dupm="1">Kopya eşsizleri erit (+3 Kehanet)</button></div><div class="sub">Kovalamaca');};const _b=XP.tezgah.bind;XP.tezgah.bind=function(B){_b.apply(this,arguments);const d=B.querySelector('[data-dupm]');if(d)d.onclick=dupMelt;};}
/* 9+10) Ekran kenarı işaretçileri: %70 temizlikte çıkış pusulası · ekran dışındaki tehlikeli düşmanlar */
const EDG={pool:[],tot:0,zid:null};
function edgeEl(i){while(EDG.pool.length<=i){const d=document.createElement('div');d.className='edg';document.body.appendChild(d);EDG.pool.push(d);}return EDG.pool[i];}
setInterval(()=>{let n=0;try{if(MODE==='play'&&Z&&Z.kind!=='town'&&P&&!P.dead&&!PANEL){if(EDG.zid!==Z.id){EDG.zid=Z.id;EDG.tot=Z.enemies.filter(e=>!e.dead&&!e.summon).length;}
 const alive=Z.enemies.filter(e=>!e.dead&&!e.summon).length;const clr=EDG.tot?1-alive/EDG.tot:0;const W2=VP03.w/2,H2=VP03.h/2;
 const put=(x,z,cls,txt)=>{const vx=x-P.x,vz=z-P.z;if(Math.abs(vx)<11&&Math.abs(vz)<6.5)return;const a=Math.atan2(vz,vx);const r=Math.min(W2,H2)-34;const el=edgeEl(n++);el.className='edg '+cls;el.style.display='block';
  el.style.left=(W2+Math.cos(a)*(W2-40))+'px';el.style.top=(H2+Math.sin(a)*(H2-40))+'px';el.style.transform=`translate(-50%,-50%) rotate(${a}rad)`;el.dataset.t=txt||'';};
 if(clr>=.7&&!lordStopsDescent46(Z)){const ex=Z.inter.find(i=>(i.kind==='portal'&&(i.pk==='exit'||i.pk==='bossexit'))||i.kind==='bossdoor');if(ex)put(ex.x,ex.z,'ex','');}
 let k=0;for(const e of Z.enemies){if(k>=4)break;if(e.dead||!(e.boss||e.lord||e.rar>=2)||!e.aggro)continue;const d=dist(e.x,e.z,P.x,P.z);if(d>26)continue;put(e.x,e.z,'th','');k++;}}}catch(e){}
 for(let i=n;i<EDG.pool.length;i++)EDG.pool[i].style.display='none';},120);
