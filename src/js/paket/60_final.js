/* ================= v1.4 · ON YÖNERGE ================= */
/* 1) Sürükle-nişan + iptal bölgesi (dokunmatik beceri tuşları 1–4) */
const AIMO={on:false,i:-1,dx:0,dz:0,cancel:false,mesh:null,el:null,t:null,sx:0,sy:0,id:null};
function aimMesh(){if(AIMO.mesh)return AIMO.mesh;const g=new THREE.Group();const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,1).translate(0,.5,0),new THREE.MeshBasicMaterial({color:0xffd070,transparent:true,opacity:.55,depthWrite:false}));m.rotation.x=-Math.PI/2;g.add(m);
 const h=new THREE.Mesh(new THREE.RingGeometry(.7,.95,28),new THREE.MeshBasicMaterial({color:0xffd070,transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide}));h.rotation.x=-Math.PI/2;h.position.z=6;g.add(h);g.userData={m,h};AIMO.mesh=g;return g;}
function aimShow(on){const g=aimMesh();if(on){if(g.parent!==Z.group)Z.group.add(g);g.visible=true;}else if(g.parent)g.parent.remove(g);
 if(!AIMO.el){AIMO.el=document.createElement('div');AIMO.el.id='aimx';AIMO.el.textContent='✕ İptal';document.body.appendChild(AIMO.el);}AIMO.el.style.display=on?'grid':'none';}
for(let i=1;i<5;i++){const b=document.getElementById('s'+i);if(!b)continue;
 b.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;e.stopImmediatePropagation();e.preventDefault();auInit&&auInit();Object.assign(AIMO,{i,sx:e.clientX,sy:e.clientY,id:e.pointerId,on:false,cancel:false});
  clearTimeout(AIMO.t);AIMO.t=setTimeout(()=>{if(!AIMO.on&&AIMO.i===i){INP.hold[i]=true;b.classList.add('on');}},110);},true);}
addEventListener('pointermove',e=>{if(AIMO.i<0||e.pointerId!==AIMO.id)return;const dx=e.clientX-AIMO.sx,dy=e.clientY-AIMO.sy;if(!AIMO.on&&Math.hypot(dx,dy)>18&&!INP.hold[AIMO.i]){AIMO.on=true;clearTimeout(AIMO.t);aimShow(true);}
 if(AIMO.on){const l=Math.hypot(dx,dy)||1;AIMO.dx=dx/l;AIMO.dz=dy/l;const g=aimMesh();g.position.set(P.x,.06,P.z);g.rotation.y=Math.atan2(AIMO.dx,AIMO.dz);const r=AIMO.el.getBoundingClientRect();
  AIMO.cancel=e.clientX>r.left-20&&e.clientY<r.bottom+20;AIMO.el.classList.toggle('hot',AIMO.cancel);g.userData.m.material.color.setHex(AIMO.cancel?0xff4030:0xffd070);g.userData.h.material.color.setHex(AIMO.cancel?0xff4030:0xffd070);}},true);
const aimEnd=e=>{if(AIMO.i<0||e.pointerId!==AIMO.id)return;const i=AIMO.i;clearTimeout(AIMO.t);const b=document.getElementById('s'+i);
 if(e.type==='pointercancel'){if(AIMO.on)aimShow(false);AIMO.on=false;AIMO.fire=false;AIMO.i=-1;INP.hold[i]=false;b?.classList.remove('on');return;}
 if(AIMO.on){aimShow(false);if(!AIMO.cancel){AIMO.fire=true;setTimeout(()=>{INP.hold[i]=true;setTimeout(()=>{INP.hold[i]=false;AIMO.fire=false;},90);},0);}else{sfx('ui_close');}}
 else if(!INP.hold[i]){setTimeout(()=>{INP.hold[i]=true;setTimeout(()=>{INP.hold[i]=false;},90);},0);}else{INP.hold[i]=false;}
 if(b)b.classList.remove('on');AIMO.on=false;AIMO.i=-1;};
addEventListener('pointerup',aimEnd,true);addEventListener('pointercancel',aimEnd,true);
{const _at=aimTarget;aimTarget=function(range){if(AIMO.fire){const R0=range||8;let best=null,bs=1e9;for(const e of Z.enemies){if(e.dead)continue;const vx=e.x-P.x,vz=e.z-P.z,d=Math.hypot(vx,vz);if(d>R0||d<.01)continue;const c=(vx*AIMO.dx+vz*AIMO.dz)/d;if(c<.86)continue;const s=d*(2-c);if(s<bs){bs=s;best=e;}}
 return best?{x:best.x,z:best.z,e:best}:{x:P.x+AIMO.dx*R0*.8,z:P.z+AIMO.dz*R0*.8};}const T=TLOCK;if(T&&!T.dead&&dist(T.x,T.z,P.x,P.z)<(range||8)*1.6)return{x:T.x,z:T.z,e:T};return _at.apply(this,arguments);};}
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
let PBUD=1;setInterval(()=>{const f=typeof FPS!=='undefined'?FPS:60;PBUD=f<28?.35:f<40?.6:f<50?.8:1;},500);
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
 const alive=Z.enemies.filter(e=>!e.dead&&!e.summon).length;const clr=EDG.tot?1-alive/EDG.tot:0;const W2=innerWidth/2,H2=innerHeight/2;
 const put=(x,z,cls,txt)=>{const vx=x-P.x,vz=z-P.z;if(Math.abs(vx)<11&&Math.abs(vz)<6.5)return;const a=Math.atan2(vz,vx);const r=Math.min(W2,H2)-34;const el=edgeEl(n++);el.className='edg '+cls;el.style.display='block';
  el.style.left=(W2+Math.cos(a)*(W2-40))+'px';el.style.top=(H2+Math.sin(a)*(H2-40))+'px';el.style.transform=`translate(-50%,-50%) rotate(${a}rad)`;el.dataset.t=txt||'';};
 if(clr>=.7){const ex=Z.inter.find(i=>(i.kind==='portal'&&(i.pk==='exit'||i.pk==='bossexit'))||i.kind==='bossdoor');if(ex)put(ex.x,ex.z,'ex','');}
 let k=0;for(const e of Z.enemies){if(k>=4)break;if(e.dead||!(e.boss||e.lord||e.rar>=2)||!e.aggro)continue;const d=dist(e.x,e.z,P.x,P.z);if(d>26)continue;put(e.x,e.z,'th','');k++;}}}catch(e){}
 for(let i=n;i<EDG.pool.length;i++)EDG.pool[i].style.display='none';},120);
