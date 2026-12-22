/* 750 · Cümbüş 21 · çekirdek ve vuruş (Emre, 22 Ara: 21 öneri, "en güzel halde yap")
   Bu dosya: 1 duraklama kademeleri · 2 hazırlık ve takip · 3 silah izinin nadirlik rengi (258 okur) · 8 kamera · 9 seçkinde diz çökme
             · 10 denge kırılması gösterisi · 16 kıl payı kaçış · ortak dalga (17) · ayarlar.
   Kardeşleri: 751 ölüm, kül, katliam, element birleşimi · 752 patron, ganimet, uyarı rünü, çevre, seviye · 753 ses ve müzik.
   Var olan katmanlar korunur (428, 435, 437, 599, 604); burada eksik kalan yarıları tamamlanır. Yeni ışık yok, sıcak fonksiyona sarmalayıcı yok.
   Ayar: SET.cumbus750 2 tam · 1 sakin · 0 kapalı; SET.agir750=false ağır çekim ve yakınlaşma yok. Kapatma: ?c750=0 */
const CMB750=(()=>{
 const AK=acik710(750);
 if(SET.cumbus750==null)SET.cumbus750=2;if(SET.agir750==null)SET.agir750=true;
 const lv=()=>AK?(+SET.cumbus750>=2?2:+SET.cumbus750>=1?1:0):0;
 const calm=()=>!!(SET.nf12||KOR182.reduce.matches||SET.shake===false);
 const fxOk=()=>lv()>0&&FX13.on&&!SET.nf12&&fxLv110()>0;
 const mob=()=>!!(MOBILE||MID);
 const zindan=()=>MODE==='play'&&!!P&&!!Z&&Z.kind==='dungeon';
 /* kozmetik rastgelelik: oyunun tohumlu dizisine dokunmaz */
 let sd=0x750a11;const rnd=()=>((sd=Math.imul(1664525,sd)+1013904223>>>0)/4294967296),rr=(a,b)=>a+(b-a)*rnd();
 const vb=fn=>{const g=Math.random;Math.random=rnd;try{return fn();}finally{Math.random=g;}};
 /* ağır çekim ve yakınlaşma: çok oyunculuda zaman bükülmez */
 const agir=t=>{if(lv()&&SET.agir750!==false&&!NET.on&&!calm())slowmo(t);};
 const yakin=(k,t)=>{if(lv()&&SET.agir750!==false&&!calm())zpulse34(k,t);};
 const sars=a=>{if(lv())shake(lv()<2?a*.6:a);};
 const S={hs0:0,hsT:0,crT:0,pdc:0,kp:0,kpN:0,brk:0,ult:0,row:null,rowW:0,dalga:[],diz:0,st:{norm:0,crit:0,boss:0}};

 /* ---- 1 · duraklama kademeleri: vuruş 30, kritik 70, seçkin ölümü 95, patron ölümü 150 ms ----
    Eski katmanlar (62, 85, 428) aynı vuruşta kendi payını yazıyordu; son söz burada, tek kademe. */
 ON.add('preHit',(e)=>{S.hs0=HS;e.h750=e.hp;},-999,'cmb750a');
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!lv()||!s||s.cosm||s.call||!s.sk||!e||NET.cosm)return;
  const im=SET.impact==null?1:+SET.impact;if(!(im>0)){HS=S.hs0;return;}
  const now=performance.now(),k=im<1?.6:1,melee=s.sk.tags&&s.sk.tags.includes('melee'),big=e.boss||e.lord;let t=0;
  if(e.dead&&big){t=NET.on?.07:.15;S.st.boss++;}
  else if(e.dead&&e.rar>=2)t=.095;
  else if(crit&&now-S.crT>200){S.crT=now;t=.07;S.st.crit++;}
  else if(now-S.hsT>(melee?70:130)){S.hsT=now;t=melee?(e.dead?.045:s.sk.cost>0?.045:.03):.02;S.st.norm++;}
  HS=Math.max(S.hs0,t*k);
  if(e.dead&&big){agir(.5);yakin(.84,.7);}
 },-999,'cmb750b');

 /* ---- 2 · hazırlık ve takip: geri yaylanma, sert savuruş, silah havada kalır ----
    434'ün kemik ölçekleri; yalnız gövde ve kol bükülür, isabet anı ve süreler değişmez. */
 const ROW={
  sovalye:{gir:[-9,-13,-2],kolR:[-30,-10,-10,20],kolL:[-14,6,-10,14],bas:[8,9,0],vur:[14,13,3],vurR:[27,10,8,-6],vurL:[-12,-8,-14,18],vurB:[-13,-8,0]},
  cadi:{gir:[-8,11,2],kolR:[-22,8,14,26],kolL:[-20,-8,-16,26],bas:[8,-7,0],vur:[11,-9,-2],vurR:[30,-4,8,-8],vurL:[24,4,-10,-6],vurB:[-9,6,0]}
 };
 /* AshEngine 740 aynı beceriye kendi gövde pozunu yazıyorsa bu katman yarıya iner, iki abartı üst üste binmez */
 const ash=()=>{const m=typeof COMBAT740!=='undefined'?P.rig.kg170?.combat740:null;return !!m&&m.ok&&T-m.time<.06&&COMBAT740.profiles.has(P.actSk);};
 const Q=[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]];
 function poz(p){
  const R=ROW[p.cls],T0=p.actDur,c=clamp((p.actContactStamp07===p.actStamp&&p.actContact07>0?p.actContact07:T0*.45)/T0,.18,.72);
  /* u: 0 → geri yay → temas → silah asılı → bırak */
  Q[0][0]=c*.55;Q[0][1]=R.gir;Q[0][2]=R.kolR;Q[0][3]=R.kolL;Q[0][4]=R.bas;
  for(let i=1;i<3;i++){const q=Q[i];q[0]=i===1?c+.03:Math.min(.93,c+.03+.13/T0);q[1]=R.vur;q[2]=R.vurR;q[3]=R.vurL;q[4]=R.vurB;}return Q;
 }
 ON.add('skill',i=>{
  S.row=null;if(!zindan())return;const k=P.load&&P.load[i],s=k&&SKILLS[k];if(!s)return;
  const w=VURUS428.weight(s),fin=!(s.cost>0)&&(P.combo||0)===0&&s.a==='arc';
  if(lv()&&!calm()&&!LOW&&ROW[P.cls]&&(s.cost>0&&w>.5||fin)&&!s.tags?.includes('dot')&&s.a!=='orbit'&&s.a!=='whirl')S.row={st:P.actStamp,w:s.cost>0?Math.min(1,w):.55};
  if(s.cost>0)dalga(P.x,P.z,4+4*w,.45+.5*w);
  /* ---- 8 · nihai beceri: yakınlaşma, 0,3 sn ağır çekim ---- */
  if(s.a==='cap10'||s.cost>=45){S.ult++;yakin(.86,.42);agir(.3);sars(.3);if(typeof SES753!=='undefined')SES753.ult();}
 },-5,'cmb750s');
 {const _a=applyStance180;applyStance180=function(r,K,p=P){
  const out=_a.apply(this,arguments);
  try{const q=S.row;if(q&&r&&K?.s&&p===P&&r===P.rig){
   if(!P.act||P.actStamp!==q.st||P.roll>0||P.dashS||P.leap||!(P.actDur>.12))S.row=null;
   else if(ACRO434.sample(poz(P),TEMAS272.phase(P)/P.actDur,q.w*(ash()?.45:.8)))ACRO434.draw(K);}}catch(e){S.row=null;}
  return out;};}
 /* tanrı çağrısı da nihai sayılır */
 {const _g=godCall;godCall=function(){const c=CALL;const r=_g.apply(this,arguments);if(c>=100&&CALL<100){S.ult++;yakin(.82,.55);agir(.35);dalga(P.x,P.z,12,1.2);}return r;};}

 /* ---- 3 · silah izinin rengi nadirlikten: sıradan ve büyülüde sınıf rengi kalır ---- */
 const IZ={2:0xffd94a,3:0xff7a1a,4:0xffc27a,5:0x3dffd0,6:0xffffff};
 const izRengi=v=>{if(!lv())return v;const r=P?.eq?.weapon?.rar|0;return IZ[r]||(r===1?0x9a9aff:v);};

 /* ---- 9, 10 · seçkin ağır vuruşta diz çöker; dengesi kırılan sersemken dizinin üstünde kalır ---- */
 ON.add('hit',(e,s,dmg,crit)=>{
  if(!lv()||!e||e.dead||!s||s.cosm||!e.rig)return;
  if(e.rar>=2&&!e.boss&&!e.lord&&!(e.kn437>0)&&(s.combo>=2||s.fin436||crit&&dmg>e.max*.05)&&T-(e.kd750||-9)>2.4&&!e.act&&e.rig.kind!=='beast'){
   const dx=e.x-P.x,dz=e.z-P.z,l=Math.hypot(dx,dz)||1;e.kd750=T;e.kn437=.42;e.knx437=dx/l;e.knz437=dz/l;S.diz++;}
 },-20,'cmb750k');
 function kirildi(e){
  const sc=e.d?.sc||1;agir(.3);yakin(.88,.35);sars(.35);dalga(e.x,e.z,8,1);
  if(typeof SES753!=='undefined')SES753.kirik();
  if(!fxOk())return;
  for(let i=0;i<(LOW?6:mob()?10:16);i++){const a=i*2.4;kirik(e.x+Math.cos(a)*.4,1.1*sc,e.z+Math.sin(a)*.4,Math.cos(a)*rr(3,6),rr(3,6),Math.sin(a)*rr(3,6),i%2?0xd9a040:0x6a5a40);}
  sparks(e.x,1.4*sc,e.z,[[1,.85,.4],[1,.6,.2]],22,7,.6,.11,3);flashFx(e.x,1.3*sc,e.z,0xffd070,1.7,.25);
 }
 ON.add('enemies',dt=>{
  if(!Z?.enemies||!lv())return;
  for(const e of Z.enemies){if(!(e.k750>0)){if(e.stun>2.6&&!e.dead){e.k750=e.stun;S.brk++;kirildi(e);}else continue;}const R0=e.rig?.root;if(!R0)continue;
   if(e.dead||!(e.stun>0)){e.k750=0;if(!e.dead){R0.rotation.x=R0.rotation.z=0;R0.position.y=0;}continue;}
   e.k750=e.stun;const sc=e.rig.sc||e.d?.sc||1,k=Math.min(1,(3-e.stun)*5)*Math.min(1,e.stun*3),a=e.face||0,sw=Math.sin(T*3.1)*.05;
   if(R0.rotation.order!=='XZY')R0.rotation.order='XZY';
   R0.position.y=-.17*sc*k;R0.rotation.x=(.24*Math.cos(a)+sw)*k;R0.rotation.z=(-.24*Math.sin(a)+sw)*k;
   if(fxOk()&&rnd()<dt*14){const q=T*5+rnd();PA.emit(e.x+Math.cos(q)*.55*sc,2.15*sc,e.z+Math.sin(q)*.55*sc,0,.1,0,.35,.13,[1,.86,.4],0,1,0);}
  }
 },-5,'cmb750e');

 /* denge çubuğu: üst barın sersemletme şeridinin zemini; dolarken turuncu, savunmasızken sönen altın. Yalnız yüzde değişince yazılır. */
 let sb=null,sbV=-1,sbA=-1;
 XTICK.push(()=>{const e=lv()&&zindan()&&typeof HC!=='undefined'?HC.bbt:null,a=e&&!e.dead&&e.stun>0?1:0,v=e&&!e.dead?Math.round(Math.min(1,a?e.stun/3:(e.stag||0)/100)*100):0;
  if(v===sbV&&a===sbA)return;if(!sb){sb=document.querySelector('#bb .sb');if(!sb)return;}sbV=v;if(a!==sbA){sbA=a;sb.classList.toggle('k750',!!a);}sb.style.setProperty('--d750',v+'%');});

 /* ---- 16 · kıl payı kaçış: 0,3 sn ağır çekim, ses, 3 sn %20 hasar ----  17_gfx'in kusursuz kaçışı PDC'yi 1,2'ye kurar */
 ON.add('preHit',(e,s,C)=>{if(S.kp>0&&lv()&&!s.call)C.m*=1.2;},-30,'cmb750p');
 XTICK.push(dt=>{
  if(!P)return;
  if(lv()&&PDC>S.pdc+.5&&zindan()){S.kp=3;S.kpN++;agir(.3);yakin(.9,.3);dalga(P.x,P.z,5,.7);
   if(typeof SES753!=='undefined')SES753.kacis();
   if(fxOk()){const n=LOW?8:mob()?14:24;for(let i=0;i<n;i++){const a=i/n*6.283;PA.emit(P.x+Math.cos(a)*1.5,rr(.3,1.5),P.z+Math.sin(a)*1.5,-Math.cos(a)*2.6,.4,-Math.sin(a)*2.6,.5,.1,[.75,.95,1],0,1.6,-1);}}}
  S.pdc=PDC;if(S.kp>0){S.kp-=dt;if(fxOk()&&rnd()<dt*16)PA.emit(P.x+rr(-.3,.3),rr(.2,1.5),P.z+rr(-.3,.3),0,.9,0,.4,.08,[.7,.95,1],0,1,0);}
 });

 /* ---- ortak kırık havuzu: taş ve buz parçaları iki InstancedMesh'te (en çok 2 çizim); spawnDebris her parçaya ayrı çizim açardı ---- */
 const KN=LOW?18:mob()?40:72,KM=[null,null],KD=[[],[]],kq=new THREE.Quaternion(),ke=new THREE.Euler(),kp=new THREE.Vector3(),ks=new THREE.Vector3(),km=new THREE.Matrix4(),kc=new THREE.Color();
 function kirikKur(){if(KM[0])return;[new THREE.DodecahedronGeometry(.62,0),new THREE.OctahedronGeometry(.7,0)].forEach((g,b)=>{
   const m=KM[b]=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial(b?{color:0xffffff,emissive:0x2c5a78}:{color:0xffffff,flatShading:true}),KN);
   m.name='kirik750';m.count=0;m.visible=false;m.frustumCulled=false;m.userData.keep12=1;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);for(let i=0;i<KN;i++)m.setColorAt(i,kc.setHex(0xffffff));scene.add(m);});}
 function kirik(x,y,z,vx,vy,vz,col){kirikKur();const b=col==null?1:0,L=KD[b],d=L.length<KN?{}:L.shift(),s=rr(.08,.17);
  d.x=x;d.y=y;d.z=z;d.vx=vx;d.vy=vy;d.vz=vz;d.a=rnd()*6;d.c=rnd()*6;d.ra=rr(-12,12);d.rc=rr(-12,12);d.t=0;d.o=rr(2.6,4.2);d.s=s;d.h=s*rr(.6,1.4);d.k=b?0xcfeaff:col;d.zz=Z;L.push(d);}
 XTICK.push(dt=>{for(let b=0;b<2;b++){const L=KD[b],m=KM[b];if(!m)continue;if(!L.length){if(m.visible)m.visible=false;continue;}
   for(let i=L.length-1;i>=0;i--){const d=L[i];d.t+=dt;if(d.t>d.o+.6||d.zz!==Z){L.splice(i,1);continue;}
    if(d.vy||d.y>.05){d.vy-=20*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;d.a+=d.ra*dt;d.c+=d.rc*dt;
     if(d.y<.05){d.y=.05;if(d.vy<-2.5){d.vy*=-.32;d.vx*=.55;d.vz*=.55;d.ra*=.5;d.rc*=.5;}else d.vx=d.vy=d.vz=0;}
     if(Z&&projWall(d.x,d.z)){d.vx*=-.4;d.vz*=-.4;}}}
   for(let i=0;i<L.length;i++){const d=L[i],k=d.t>d.o?Math.max(0,1-(d.t-d.o)/.6):1;m.setMatrixAt(i,km.compose(kp.set(d.x,d.y,d.z),kq.setFromEuler(ke.set(d.a,0,d.c)),ks.set(d.s*k,d.h*k,d.s*k)));m.setColorAt(i,kc.setHex(d.k));}
   m.count=L.length;m.visible=L.length>0;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;}});

 /* ---- ortak dalga: 752 mum, zincir ve avizeyi bununla sallar ---- */
 function dalga(x,z,r,g){if(!lv())return;const L=S.dalga;if(L.length>=4)L.shift();L.push({x,z,r,g,t:performance.now()/1000,yeni:1});}
 {const _f=fireBurst;fireBurst=function(x,y,z,r){if(r>=1.2)dalga(x,z,5+r*2,Math.min(1.2,.5*r));return _f.apply(this,arguments);};}

 /* ---- ayar satırları ---- */
 {const _sh=setHTML;setHTML=function(){
  const v=+SET.cumbus750,a=SET.agir750!==false,b=(k,x,t,o)=>`<button class="btn sm${o?' pri':''}" data-${k}="${x}">${t}</button>`;
  return _sh.apply(this,arguments)+`<div class="clw"><div class="row">${T16('Epik dövüş gösterisi','Epic combat show')} ${b('cmb750',0,T16('kapalı','off'),v<=0)}${b('cmb750',1,T16('sakin','calm'),v===1)}${b('cmb750',2,T16('tam','full'),v>=2)}</div>
 <div class="row">${T16('Ağır çekim ve yakınlaşma','Slow motion and zoom')} ${b('agr750',1,T16('açık','on'),a)}${b('agr750',0,T16('kapalı','off'),!a)}</div></div>`;};}
 document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-cmb750],[data-agr750]');if(!t)return;
  if(t.dataset.cmb750!=null)SET.cumbus750=+t.dataset.cmb750;else SET.agir750=t.dataset.agr750==='1';saveSet();renderPanel();});
 return{S,lv,calm,fxOk,mob,zindan,rnd,rr,vb,agir,yakin,sars,dalga,izRengi,kirildi,kirik,kirikKur,KD};
})();
