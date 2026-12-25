/* 1141c · Sokak: aynı kişi iki bedenle durur. Silah eldeyken yaratık (gerçek düşman, vurulur ve ölür), inince insan (konuşulur).
   Görünce donar, sonra evine kaçar; kaçtığı evin ışığı söner. Korku dolarsa çan çalar, dört nöbetçi gelir: o an patron sensin, can çubuğu senin adınla üstte durur. */
const SOKAK1141=(()=>{
 const K=ASAGI1141,C=SEHIR1141,T2=K.T2,PI=Math.PI,S={z:null,el:null,wip:0,err:null,bt:null},uz=(a,x,y)=>Math.hypot(a.x-x,a.z-y),t2=q=>T2(q[0],q[1]);
 const burda=()=>!!(Z&&Z.as1141&&S.z===Z);
 /* ---------- elde taşınan: iki bedende de aynı eşya görünür ---------- */
 const EG={},b=RG.box,c=RG.cyl,s=RG.sph,E={anahtar:[[c,0,0,0,.1,.02,.1,0x6a645c,PI/2],[b,0,-.18,0,.03,.24,.02,0x7a7468],[b,.05,-.26,0,.08,.03,.02,0x7a7468]],
  ekmek:[[c,0,0,0,.27,.16,.27,0x6b5030],[c,0,.08,0,.3,.04,.3,0x8a6a42],[s,-.1,.13,.04,.13,.09,.1,0xa9743c],[s,.11,.13,-.03,.13,.09,.1,0x96622f],[s,0,.17,.1,.12,.08,.1,0xb27f45]],
  cuval:[[s,0,.05,0,.3,.24,.24,0x7d705a],[s,.04,.24,0,.17,.12,.15,0x716550],[c,.04,.33,0,.06,.1,.06,0x4a3a28]],
  kova:[[c,0,0,0,.18,.3,.18,0x5c462e],[c,0,-.09,0,.19,.04,.19,0x57534e],[c,0,.14,0,.16,.03,.16,0x7a9498],[b,.02,.17,.02,.2,.06,.14,0x8c8474]],
  supurge:[[c,0,-.1,.05,.022,1.5,.022,0x5a4630,.28],[b,0,-.8,-.16,.3,.3,.1,0x8a7648,.28]],
  keman:[[s,0,0,0,.13,.05,.1,0x7a4422],[s,0,0,.17,.1,.05,.09,0x7a4422],[b,0,.01,-.26,.03,.03,.34,0x2a1a10],[b,.14,.07,.05,.5,.012,.012,0xb8a888,0,.2]],
  fener:[[c,0,.2,0,.022,2,.022,0x4a3826],[b,0,1.24,0,.22,.04,.22,0x2b2826],[b,0,1.02,0,.14,.3,.14,0x9adccb]],baston:[[c,.06,-.42,0,.022,1,.022,0x5a4630],[b,.03,.08,0,.14,.04,.04,0x5a4630]],
  kitap:[[b,0,0,0,.26,.05,.34,0x4a2a22],[b,0,.035,0,.23,.03,.31,0xb8aa88]],mum:[[c,0,0,0,.05,.22,.05,0xb5a884],[b,0,.15,0,.03,.09,.03,0xffb650]]},esG=k=>EG[k]||(EG[k]=KIR718.paint(E[k]));
 /* ---------- söz satırı ---------- */
 const soyle=(kim,q,sn)=>{const a=S.z&&S.z.an;if(!a)return;const t=t2(q);if(a.L.length<8)a.L.push([t,sn||Math.max(2.4,t.length*.058),kim||'']);},sus=a=>!a.L.length&&a.so<=0;
 function sozTik(a,dt){if(a.so>0){a.so-=dt;if(a.so<=0&&S.el)S.el.classList.remove('on');return;}if(!a.L.length)return;const[t,sn,k]=a.L.shift();if(!S.el){S.el=document.createElement('div');S.el.id='as1141';S.el.setAttribute('role','status');S.el.innerHTML='<b></b><p></p>';document.body.appendChild(S.el);}S.el.children[0].textContent=k;S.el.children[1].textContent=t;S.el.classList.toggle('ic',!k);S.el.classList.add('on');a.so=sn;}
 /* ---------- kişiler ---------- */
 const EH={anahtar:[.92,.3],ekmek:[.98,.4],cuval:[1.5,-.1],kova:[.72,.42],supurge:[.95,.34],keman:[1.32,.28],fener:[1.05,.42],baston:[.95,.34],kitap:[1.1,.36],mum:[1.1,.36]};
 const yasak=e=>{e.aggro=false;e.act=null;e.onAct=null;e.tm.al=9;e.tm.wa=null;e.tm.w=1;e.sr623=null;e.ch622=null;e.k33=null;};
 function insan(z,q){const d=q.d;q.h=GECE1103.kisi(z,q.x,q.z,{ad:q.nb?'1141 nöbet '+q.i:'1141 '+d.n,is:d.is,tur:q.nb?'guard':'work',g:d.g,k:5+q.i*3,yon:0});z.an.K.length=0;q.h.g.visible=false;return q.h;}
 function canavar(z,q,o){const e=spawnEnemy(z,q.d.t,q.x,q.z,o&&o.rar||0,Object.assign({xpm:0,hpMul:.55},o||{}));if(!e)return null;e.noDrop12=1;e.as1141=q;q.e=e;if(!q.nb)yasak(e);return e;}
 function kisi(z,d,i){const q={d,i,x:d.yl[0][0],z:d.yl[0][1],u:0,t:1+i*.7,dur:'gez',si:0,don:0,y:0};insan(z,q);canavar(z,q);const m=q.es=new THREE.Mesh(esG(d.e),KIR718.mt());m.userData.keep12=1;z.group.add(m);
  q.it=ARA940.is(z,q.x,q.z,`${d.n}, ${t2(d.m)}`,()=>konus(q),1.9);q.it.used=true;return q;}
 function konus(q){const L=q.d.s,l=L[Math.min(q.si,L.length-1)];q.y=1;q.bakT=5;if(q.d.ek&&!q.vr){q.vr=1;P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.25);sfx('heal');K.rec().et++;}else sfx('ui_tick');soyle(q.d.n,l);q.si++;}
 /* ---------- silah ---------- */
 function indir(v){const a=S.z&&S.z.an;if(!a||a.indi===!!v||a.cik)return false;a.indi=!!v;const z=S.z,r=K.rec();
  for(const q of a.H.concat(a.N,a.S)){if(q.ol||q.ic)continue;if(v){if(!q.h)insan(z,q);const e=q.e;if(e){q.x=e.x;q.z=e.z;const i=z.enemies.indexOf(e);if(i>=0)z.enemies.splice(i,1);e.rig.root.visible=false;if(e.bar)e.bar.visible=false;yasak(e);}q.h.x=q.x;q.h.z=q.z;q.h.yol=null;q.h.r.yaw.rotation.y=e?e.face:0;q.h.g.visible=true;q.don=0;if(q.dur==='kac'){q.dur='gez';q.t=2.5;q.bakT=2.5;}}
   else if(q.e){const e=q.e;if(q.h){q.h.g.visible=false;q.x=q.h.x;q.z=q.h.z;e.face=q.h.r.yaw.rotation.y;}e.x=q.x;e.z=q.z;e.rig.root.visible=true;e.rig.root.position.set(q.x,0,q.z);if(!z.enemies.includes(e))z.enemies.push(e);if(q.nb){e.tm.al=0;aggro(e);}}
   if(Math.hypot(q.x-P.x,q.z-P.z)<15)smoke(q.x,.5,q.z,LOW?2:4,[.13,.12,.11],.8,.9);}
  sfx(v?'equip':'swing');ortu(.5);a.of=.5;if(v&&!r.gor){r.gor=1;soyle('',['Aynı sokak. Aynı sepet. Taşıyan bir kadın.','The same street. The same basket. The one carrying it is a woman.'],3.4);try{save();}catch(e){}}dugme();return true;}
 let OR=null;function ortu(v){if(!OR){if(!v)return;OR=document.createElement('div');OR.id='or1141';document.body.appendChild(OR);}OR.style.opacity=v;}
 function dugme(){const a=burda()?S.z.an:null;if(!S.bt){if(!a)return;S.bt=document.createElement('button');S.bt.id='in1141';S.bt.type='button';S.bt.className='btn';S.bt.addEventListener('click',e=>{e.preventDefault();const q=S.z&&S.z.an;if(q)indir(!q.indi);S.bt.blur();});document.body.appendChild(S.bt);}
  const g=!!a&&!a.cik&&!P.dead&&!PANEL&&MODE==='play';if(S.bt.hidden===g)S.bt.hidden=!g;if(g){const t=a.indi?T2('Silahını kaldır','Raise your weapon'):T2('Silahını indir','Lower your weapon');if(S.bt._t!==t){S.bt._t=t;S.bt.innerHTML=`${t}${MOBILE?'':'<kbd>H</kbd>'}`;}S.bt.classList.toggle('pri',!a.indi);}}
 /* ---------- korku, çan, nöbet ---------- */
 const ev=(a,x,y)=>{let r=null,m=9;for(const q of a.G.R)if(!q.f&&!q.kt){const d=Math.hypot(q.x-x,q.z-y);if(d<m){m=d;r=q;}}return r;};
 const NAD=['Bodvar','Steinar','Hjordis','Kolbein'],NT=['knight','archer','caster','golem'];
 function can(){const a=S.z.an,z=S.z;if(a.can||a.cik)return;a.can=1;a.cn++;a.kr=1;a.cs=4;sfx('bell');shake(.2);const g=P.z<24?[30,40]:[30,15];
  for(let i=0;i<4;i++){const x=g[0]+(i%2?1.4:-1.4),y=g[1]+(i>1?1.6:0),q={nb:1,i,d:{n:NAD[(i+a.cn-1)%4],m:['nöbetçi','watchman'],is:'nobet',g:i===2?'f':'m',t:NT[i]},x,z:y,ol:0,dur:'nob'};canavar(z,q,{rar:1,hpMul:.9});a.N.push(q);if(a.indi){const e=q.e,j=z.enemies.indexOf(e);if(j>=0)z.enemies.splice(j,1);e.rig.root.visible=false;yasak(e);insan(z,q).g.visible=true;}else if(q.e){q.e.tm.al=0;aggro(q.e);}}
  soyle('',a.indi?['Çan çalıyor. Dört kişi geliyor.','A bell. Four people are coming.']:['Çan çalıyor. Senin için.','A bell. It is for you.'],2.6);}
 function dagil(){const a=S.z.an;a.can=0;for(const q of a.N)if(!q.ol){q.dur='git';q.t=0;}}
 function sil1(z,q){if(q.e){const i=z.enemies.indexOf(q.e);if(i>=0)z.enemies.splice(i,1);z.group.remove(q.e.rig.root);try{disposeRig(q.e.rig);}catch(e){}q.e=null;}if(q.h){z.group.remove(q.h.g);try{disposeRig(q.h.r);}catch(e){}q.h=null;}}
 function nobetTik(z,a,dt){for(let i=a.N.length-1;i>=0;i--){const q=a.N[i];if(q.ol)continue;const e=q.e;if(!a.indi){if(q.dur==='git'){q.dur='nob';}if(e){q.x=e.x;q.z=e.z;}continue;}const h=q.h;if(!h)continue;
   if(q.dur==='git'){if(!h.yol){if(q.t++){sil1(z,q);a.N.splice(i,1);continue;}GECE1103.git(h,30+(q.i-1.5)*1.6,P.z<24?44:13,2.2);}if(uz(P,h.x,h.z)>13){sil1(z,q);a.N.splice(i,1);continue;}}
   else{let w=q.i*PI/2+.8,R=2.7,x=0,y=0;for(let k=0;k<6;k++){x=P.x+Math.sin(w)*R;y=P.z+Math.cos(w)*R;if(!blocked(x,y,.25))break;w+=.55;}/* yeri doluysa yanına geç */const d=Math.hypot(x-h.x,y-h.z);if(d>.7&&!blocked(x,y,.25)){h.bak=null;GECE1103.git(h,x,y,Math.min(3.6,1.4+d*.5));}else if(d<.3||blocked(x,y,.25)){h.yol=null;h.bak=P;}if(!q.sz&&d<1.5&&q.i===0){q.sz=1;soyle(q.d.n,['İndir, öyle kalsın. Yürü. Sayman seni görecek.','Keep it down. Now walk. The clerk will see you.']);}}
   GECE1103.yuru(h,dt);h.g.position.set(h.x,0,h.z);q.x=h.x;q.z=h.z;}
  if(a.can&&!a.N.some(q=>!q.ol)){a.can=0;a.kr=.35;a.sk=30;}}
 /* ---------- bir kişinin karesi ---------- */
 function adim(q,z,a,dt){const d=q.d;if(q.ol)return;const r=Math.hypot(q.x-P.x,q.z-P.z);
  if(q.ic){q.gt-=dt;if(q.gt<0&&!a.can&&(a.indi?r>3:r>15)){q.ic=0;q.x=d.kp[0];q.z=d.kp[1];q.dur='gez';q.t=1;q.u=0;const e=q.e;q.es.visible=true;if(a.indi){q.h.x=q.x;q.h.z=q.z;q.h.g.visible=true;}else if(e){e.x=q.x;e.z=q.z;e.rig.root.visible=true;e.rig.root.position.set(q.x,0,q.z);z.enemies.push(e);}}else return;}
  let hx=0,hz=0,v=0,yon=null;const e=q.e;
  if(!a.indi){if(q.dur!=='kac'){if(q.don>0){q.don-=dt;yon=Math.atan2(P.x-q.x,P.z-q.z);if(q.don<=0){q.dur='kac';a.kr+=.06;const k=ev(a,...d.kp);if(k)k.h=.03;}}else if(r<7.2&&losClear(q.x,q.z,P.x,P.z)){q.don=.5+.5*((q.i*37)%10)/10;if(!a.g1){a.g1=1;soyle('',['Seni gördü. Saldırmadı.','It saw you. It did not attack.'],2.6);}}}else if(r>18){q.dur='gez';q.t=2;}}
  if(a.can&&q.dur==='gez')q.dur='kac';
  if(q.dur==='kac'){hx=d.kp[0];hz=d.kp[1];v=a.indi?1.9:2.3;if(Math.hypot(hx-q.x,hz-q.z)<.7||(q.kt=(q.kt||0)+dt)>9){q.ic=1;q.kt=0;q.gt=a.can?20:9+q.i;q.es.visible=false;if(q.h)q.h.g.visible=false;if(e){const i=z.enemies.indexOf(e);if(i>=0)z.enemies.splice(i,1);e.rig.root.visible=false;}q.it.used=true;sfx('door');return;}}
  else if(!q.don||q.don<=0){if(q.bakT>0){q.bakT-=dt;yon=Math.atan2(P.x-q.x,P.z-q.z);}else if(q.t>0){q.t-=dt;if(d.bk)yon=Math.atan2(d.bk[0]-q.x,d.bk[1]-q.z);}else{const y=d.yl[q.u%d.yl.length];hx=y[0];hz=y[1];v=1.05;if(Math.hypot(hx-q.x,hz-q.z)<.35){v=0;q.t=3+((q.i*13+q.u*7)%6);q.u++;}}}
  if(v>0){const l=Math.hypot(hx-q.x,hz-q.z)||1;yon=Math.atan2(hx-q.x,hz-q.z);if(a.indi){q.h.x+=(hx-q.x)/l*Math.min(l,v*dt);q.h.z+=(hz-q.z)/l*Math.min(l,v*dt);}else if(e){e.tm.wa=yon;e.tm.w=1;const k=Math.max(0,v-.6)*dt;moveEnt(e,(hx-q.x)/l*k,(hz-q.z)/l*k,.2);}}else if(e&&!a.indi)e.tm.wa=null;
  if(a.indi){const h=q.h,rr=h.r.yaw.rotation;if(yon!=null)rr.y+=angDiff(yon,rr.y)*Math.min(1,dt*7);const o=h.h;o.x=h.x;o.z=h.z;o.m=v>.05?'walk':'act';o.mv=v/1.6;o.a='idle';if(r<24)pose29(o,dt);h.g.position.set(h.x,0,h.z);h.g.visible=r<34;q.x=h.x;q.z=h.z;}
  else if(e){if(e.aggro)yasak(e);e.tm.al=9;e.tm.w=1;if(yon!=null)e.face+=angDiff(yon,e.face)*Math.min(1,dt*7);q.x=e.x;q.z=e.z;}
  const f=a.indi?q.h.r.yaw.rotation.y:e?e.rig.yaw.rotation.y:0,[eh,on]=EH[d.e],bu=!a.indi&&e?(e.d.sc||1):1;q.es.position.set(q.x+Math.sin(f)*on*bu,eh*bu,q.z+Math.cos(f)*on*bu);q.es.rotation.y=f;q.es.visible=r<34;
  q.it.x=q.x;q.it.z=q.z;q.it.g.position.set(q.x,0,q.z);q.it.used=!a.indi||q.dur==='kac'||!!a.can;}
 /* ---------- sayman ---------- */
 function sayTik(z,a,dt){const q=a.S;if(!q||q.ol)return;const e=q.e,d=Math.hypot(P.x-30,P.z-10.4);if(a.indi){const h=q.h;h.bak=d<9?P:{x:30,z:20};GECE1103.yuru(h,dt);h.g.position.set(h.x,0,h.z);}else if(e){if(e.aggro)yasak(e);e.tm.al=9;e.tm.w=1;e.tm.wa=null;e.x=30;e.z=7.8;e.face=d<9?Math.atan2(P.x-30,P.z-7.8):0;}
  q.it.used=!a.indi;if(a.indi&&d<4.6&&!a.sy){a.sy=1;const r=K.rec(),L=S.kan(a)?K.SOZ.kan:r.g>1?(r.sm&&!r.ys?K.SOZ.yeni:K.SOZ.yine):K.SOZ.ilk;r.ys=r.sm;for(const l of L)soyle(q.d.n,l);if(a.can)dagil();}}
 S.kan=a=>a.bug.length;
 /* ---------- bölge ---------- */
 function kur(){const oz=DZ,z=newZone('dungeon',{act:0,alvl:Math.max(1,P.lvl),floor:0}),r=K.rec();z.ara940='asagi1141';z.as1141=1;z.act940=0;z.seed=1141;z.ff=1;z.depth=1;z.git940=()=>{};z.don940={z:oz,x:P.ret?P.ret.x:0,z0:P.ret?P.ret.z:0};z.t940=0;z.don1141={x:P.x,z:P.z};
  Object.assign(z,{w1:1,ev7:1,k499:{on:0},noVar:1,noScale9:1,noW46:1,p2:1,w5:1,dc152:1,lt154:1,w2p:1,pop25:1,p268:1,p623:1,clrDone:1,layout:'rooms',reg9:null,dip767:1});
  const g=ARA940.izgara(z,C.W,C.H);g.kutu(12,48,36,19,2);for(const q of C.ALAN)g.kutu(q[0],q[1],q[2],q[3],0);g.kutu(29,41,2,3,1);g.kutu(18,42,3,2,1);g.kutu(29,8,2,1,1);
  z.rooms=[ARA940.oda(17,35,26,13)];z.exitRoom=z.rooms[0];z.start={x:30,z:59.6};z.dipsiz940=1;z.seen=new Uint8Array(z.W*z.H).fill(1);z.netReady=1;z.name=T2('Aşağı Şehir','The City Below');
  const a=z.an={t:0,L:[],so:0,K:[],H:[],N:[],bug:[],indi:false,kr:0,can:0,cn:0,cs:0,sk:0,tk:6,of:0};S.z=z;a.top=K.liste().top;a.G=C.yerles(z,a.top);
  K.H.forEach((d,i)=>{if(r.ol.includes(d.n)){const k=ev(a,...d.kp);if(k){k.ol=1;k.h=0;}return;}a.H.push(kisi(z,d,i));});
  {const d=K.sayman(),q=a.S={d:{n:d.n,m:['sayman','clerk'],is:'katip',g:d.g,t:'necro'},i:12,x:30,z:7.8,ol:0,sy:1};insan(z,q);canavar(z,q);q.h.x=30;q.h.z=7.8;q.it=ARA940.is(z,30,9.2,`${d.n}, ${T2('sayman','the clerk')}`,()=>{sfx('ui_open');openX('asagi1141');},2.4);q.it.used=true;}
  ARA940.is(z,30,61.4,T2('İpe tutun','Take the rope'),()=>cik(z,''),2);
  if(P.petUnl&&P.pet!==false){r.pt=1;P.pet=false;}/* evcil ruh inmez; kayıt burada kapansa bile kalede geri gelir */
  P.ret=null;r.g++;switchZone(z,z.start);if(P.cam)P.cam=0;S.z=z;banner(z.name,T2('Mahzenin altı','Beneath the dungeon'));if(r.g<2){soyle('',['İp sahanlığa kadar iniyor. Aşağıda pencereler yanıyor.','The rope ends on a landing. There are lit windows below.'],3.6);}dugme();return z;}
 function sil(){ortu(0);if(S.el)S.el.classList.remove('on');S.z=null;if(S.bt)S.bt.hidden=true;ARA940.hud('');}
 const SON={'':['İp seni kuyunun ağzında bıraktı.','The rope left you at the mouth of the well.'],ol:['Çan bir kez daha çaldı. Bu sefer sevinçten.','The bell rang once more. This time for joy.'],liste:['İp arkandan düştü. Yukarıdan kesmemişlerdi.','The rope fell away behind you. It was not cut from above.']};
 function cik(z,ne){const a=z.an;if(a.cik)return;a.cik=1;dugme();const d=z.don1141;bossWipe(()=>{if(Z!==z)return;sil();P.ret=z.don940.z?{x:z.don940.x,z:z.don940.z0}:null;switchZone(TOWN,{x:d.x,z:d.z});try{save();}catch(e){}after(.7,()=>msg(t2(SON[ne]||SON[''])));});}
 function tik(z,dt){const a=z.an;if(!a||a.cik)return;a.t+=dt;sozTik(a,dt);if(a.of>0){a.of=Math.max(0,a.of-dt*1.1);ortu(Math.round(a.of*20)/20);}
  if(a.sk>0)a.sk-=dt;if(a.indi)a.kr=Math.max(0,a.kr-dt*.05);if(!a.can&&a.kr>=1&&a.cn<4&&a.sk<=0)can();if(a.can&&a.cs>0&&(a.cb=(a.cb||0)-dt)<=0){a.cb=1.5;a.cs--;sfx('bell');}
  for(const q of a.H)adim(q,z,a,dt);nobetTik(z,a,dt);sayTik(z,a,dt);
  /* ışıklar */if((a.it=(a.it||0)-dt)<=0){a.it=.2;for(const r of a.G.R){if(r.ol||r.kt)continue;const d=Math.hypot(r.x-P.x,r.z-P.z);r.h=a.can?(r.f?.5:.03):a.indi?1:d<(r.f?5.5:10.5)?(r.f?.12:.03):1;}for(const q of a.H)if(q.ol){const k=ev(a,...q.d.kp);if(k){k.ol=1;k.h=0;}}}C.isikTik(a.G,dt);
  /* tavandan dökülen */if((a.tk-=dt)<=0){a.tk=7+Math.random()*9;const w=Math.random()*6.28,R=2.5+Math.random()*6,x=P.x+Math.sin(w)*R,y=P.z+Math.cos(w)*R;if(cellAt(z,Math.floor(x),Math.floor(y))===0){for(let i=0;i<(LOW?5:12);i++)PA.emit(x+(Math.random()-.5)*.5,5+Math.random()*2,y+(Math.random()-.5)*.5,0,-1.5,0,.9,.06,[.42,.38,.33],9,0,0);after(.75,()=>{if(Z!==z)return;sfx('thud');smoke(x,.15,y,LOW?3:7,[.36,.33,.3],1.1,1);shake(.05);});}}
  if((a.hd=(a.hd||0)-dt)<=0){a.hd=.12;ARA940.hud(a.can&&!a.indi?T2(`Yukarıdan inen · ${P.name}`,`The one from above · ${P.name}`):'',a.can&&!a.indi?P.hp/ST.maxHp:null);dugme();}}
 /* ---------- olaylar ---------- */
 if(K.AK){ARA940.ekle('asagi1141',{ad:['Aşağı Şehir','The City Below'],alt:['Mahzenin altı','Beneath the dungeon'],kur(){},tik(z,dt){try{tik(z,dt);}catch(e){S.err=String(e&&e.stack||e);throw e;}},sil},1141);
  ON.add('bolge',(z,o)=>{if(o&&o.as1141&&z!==o)sil();},1,'asagi1141');
  /* halka yalnız oyuncunun kendi tuşu işler: evcil ruh, yankı ve benzeri kendiliğinden vuruşlar sayılmaz */
  const elin=()=>S.z.an.vz!=null&&S.z.an.t-S.z.an.vz<3.5,ot=e=>e&&e.as1141&&!e.as1141.nb&&burda()&&!elin();
  ON.add('preHit',(e,s,C)=>{if(ot(e)){C.m=1e-9;C.add=0;C.crit=0;C.nocrit=1;}},-999,'asagi1141');ON.add('hit',(e,s,d)=>{if(ot(e)&&!e.dead)e.hp=Math.min(e.max,e.hp+d);},999,'asagi1141');
  /* inik silahla tuşa basmak önce silahı kaldırır: vuruş gitmez, sokak değişir */
  ON.add('skillYerine',()=>{if(!burda()||P.dead)return;const a=S.z.an;if(!a.indi){a.vz=a.t;return;}indir(false);return false;},-5,'asagi1141');
  ON.add('kill',e=>{const q=e&&e.as1141;if(!q||!burda())return;const a=S.z.an,r=K.rec();q.ol=1;q.e=null;a.kr+=q.nb?0:.45;const tam=`${q.d.n}, ${t2(q.d.m)}`;a.bug.push(tam);if(q.it)q.it.used=true;if(q.h){S.z.group.remove(q.h.g);try{disposeRig(q.h.r);}catch(x){}q.h=null;}
   if(q.es){q.es.position.y=.16;q.es.rotation.set(1.3,q.i,.4);}if(q.sy){r.sm++;a.L.length=0;soyle('',['Kalem masada kaldı. Mürekkep hâlâ ıslak.','The pen is still on the desk. The ink is still wet.']);q.it2=ARA940.is(S.z,30,9.2,T2('Defter','The book'),()=>{sfx('ui_open');openX('asagi1141');},2.4);}else if(!q.nb)r.ol.push(q.d.n);try{save();}catch(x){}},4,'asagi1141');
  ON.add('die',()=>{if(!burda())return;P.hp=Math.max(1,ST.maxHp*.35);P.ifr=4;cik(S.z,'ol');return true;},50,'asagi1141');
  addEventListener('keydown',e=>{if(e.code!=='KeyH'||e.repeat||!burda()||MODE!=='play'||PANEL||P.dead)return;const t=e.target;if(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName))return;e.preventDefault();e.stopImmediatePropagation();indir(!S.z.an.indi);},true);
  HAMLE980.gorsel.push(()=>{const g=P&&P.rig;if(!g)return;if(burda()&&S.z.an.indi){for(const k of['weapon','weaponL10','book2'])if(g[k])g[k].visible=false;S.gz=g;}else if(S.gz){if(S.gz===g)for(const k of['weapon','weaponL10','book2'])if(g[k])g[k].visible=true;S.gz=null;}});}
 function gir(){if(!K.hak()||S.wip||Z!==TOWN||P.dead)return false;if(K.rec().k==='liste'){msg(T2('İp kesik. Aşağıdan.','The rope is cut. From below.'));return false;}S.wip=1;const p=P;bossWipe(()=>{S.wip=0;if(Z!==TOWN||P!==p||P.dead)return;try{kur();}catch(e){S.err=String(e&&e.stack||e);console.warn('1141',e);sil();if(Z!==TOWN)switchZone(TOWN,{x:30,z:32.8});}});return true;}
 return{S,burda,gir,kur,cik,tik,indir,can,dagil,soyle,konus,sus,uz};
})();
