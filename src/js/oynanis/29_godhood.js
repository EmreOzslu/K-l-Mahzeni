/* ================= TANRISALLIK: mitik = yarı tanrı, ilahi = tanrı =================
   mitik: her parça güç + yörüngede saldıran ruh küreleri. ilahi: hale, alev kanatlar, yükselme, kutsal şimşek, tanrı gazabı. */
function gCount(r){let n=0;if(P&&P.eq)for(const s in P.eq)if(P.eq[s]&&P.eq[s].rar===r)n++;return n;}
const GOD={my:0,dv:0,orbs:[],halo:null,wings:null,light:null,sig:'',gz:8,sm:0,imm:0,fp:0,orbT:0};
/* güç: mitik parça başı +%45 tüm hasar; ilahi parça başı +%150 ve dayanıklılık */
XSTAT.push(add=>{const m=gCount(5),d=gCount(6);if(m){add('allMore',45*m);add('lifeP',20*m);add('crit',2*m);add('critM',25*m);}
 if(d){add('allMore',150*d);add('lifeP',45*d);add('allRes',12*d);add('move',8*d);add('cdr',6*d);add('crit',4*d);add('critM',60*d);add('leech',1*d);}
 if(d>=3){add('allMore',200);add('aspd',30);add('cspd',30);}});
/* kanat dokusu */
let WTX=null;function wingTex(){if(WTX)return WTX;const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d');const g=x.createLinearGradient(0,256,0,0);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,200,120,.95)');g.addColorStop(.6,'rgba(255,60,20,.75)');g.addColorStop(1,'rgba(120,0,0,0)');
 x.fillStyle=g;x.beginPath();x.moveTo(32,256);x.quadraticCurveTo(64,140,40,0);x.quadraticCurveTo(30,90,24,0);x.quadraticCurveTo(0,140,32,256);x.fill();WTX=new THREE.CanvasTexture(c);return WTX;}
function godVisuals(){const r=P.rig;if(!r)return;const d=GOD.dv;
 if(GOD.halo&&GOD.halo.parent!==r.head){GOD.halo=null;GOD.wings=null;}
 if(d>=1&&!GOD.halo){const h=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false});
  const t=new THREE.Mesh(new THREE.TorusGeometry(.2,.022,6,32),m);t.rotation.x=Math.PI/2;h.add(t);const t2=new THREE.Mesh(new THREE.TorusGeometry(.26,.008,4,32),m.clone());t2.material.color.setHex(0xff5a2a);t2.rotation.x=Math.PI/2;h.add(t2);h.position.set(0,.36,-.03);r.head.add(h);GOD.halo=h;}
 if(d<1&&GOD.halo){GOD.halo.parent&&GOD.halo.parent.remove(GOD.halo);GOD.halo=null;}
 const wantW=d>=2;if(wantW&&!GOD.wings){const W=new THREE.Group();W.position.set(0,.5,-.24);const m=new THREE.MeshBasicMaterial({map:wingTex(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  W.userData.sides=[-1,1].map(sd=>{const s=new THREE.Group();W.add(s);for(let i=0;i<6;i++){const f=new THREE.Mesh(new THREE.PlaneGeometry(.22,1.1+i*.12),m);f.geometry.translate(0,(1.1+i*.12)/2,0);f.rotation.z=sd*(-.35-i*.26);f.position.x=sd*.05;s.add(f);}return s;});r.chest.add(W);GOD.wings=W;}
 if(!wantW&&GOD.wings){GOD.wings.parent&&GOD.wings.parent.remove(GOD.wings);GOD.wings=null;}
 if(d>=1)godIsik();
 /* mitik ruh küreleri */const want=Math.min(4,GOD.my+GOD.dv);while(GOD.orbs.length<want){const o=new THREE.Mesh(new THREE.SphereGeometry(.12,10,8),new THREE.MeshBasicMaterial({color:GOD.dv?0xfff0d0:MYCOL}));scene.add(o);GOD.orbs.push({m:o,a:GOD.orbs.length/4*6.283,cd:R(0,1)});}
 while(GOD.orbs.length>want){const o=GOD.orbs.pop();scene.remove(o.m);}
 GOD.orbs.forEach(o=>o.m.material.color.setHex(GOD.dv?0xfff0d0:MYCOL));}
/* Işık sayısı değişince three.js sahnedeki bütün ışıklı malzemeleri yeniden derletir: ilahi parça oyunun ortasında giyilince oyun donuyordu.
   Işık yükleme kartının altında eklenir (kuşanılı, çantada ya da sandıkta ilahi eşya varsa) ve sönük bekler; oyun sırasında düşen ilk ilahi eşyada
   bir sonraki kartı bekler. Kart yoksa (?c754=0) eskisi gibi hemen eklenir. */
function godIsik(){if(GOD.light)return;const kartli=typeof AKICI754!=='undefined'&&AKICI754.AK;if(kartli&&!AKICI754.S.on&&MODE==='play'&&Z&&AKICI754.S.sicak.get(Z))return;
 GOD.light=new THREE.PointLight(0xffc890,0,7,1.5);scene.add(GOD.light);}
function godVar(){const q=it=>!!it&&it.rar===6;return !!P&&(gCount(6)>0||(P.inv||[]).some(q)||(P.stash||[]).some(q));}
function godAscend(){hitstop(.8);shake(1.3);sfx('myth');sfx('vo_boss');const f=document.createElement('div');f.className='godflash';document.body.appendChild(f);setTimeout(()=>f.remove(),1600);
 bigMsg(GOD.dv>=3?'TANRI FORMU':GOD.dv>=2?'YARI TANRI':'TANRISAL KIVILCIM','#fff4d0');for(let i=0;i<10;i++)after(i*.08,()=>{ringFx(P.x,P.z,i%2?0xffffff:0xff3a1a,.3,2+i*1.2,.6);sparks(P.x,1.2,P.z,[[1,.95,.8],[1,.4,.1]],18,8,.7,.2,0);});
 after(.3,()=>{const s=uS();if(s&&Z&&Z.kind!=='town')hitArea(P.x,P.z,9,s,8,{kb:12});});}
XTICK.push(dt=>{if(!P||!P.rig)return;if(!GOD.light&&typeof AKICI754!=='undefined'&&AKICI754.S.on&&godVar())godIsik();/* fps25: imza denetimi 4/sn (her karede dize üretmez) */GOD._t=(GOD._t||0)-dt;if(GOD._t<=0||GOD._rig!==P.rig){GOD._t=.25;GOD._rig=P.rig;const m=gCount(5),d=gCount(6);const sig=m+'|'+d+'|'+(P.rig&&P.rig.root.uuid);if(sig!==GOD.sig){const up=d>GOD.dv;GOD.my=m;GOD.dv=d;GOD.sig=sig;godVisuals();if(up&&GOD.inited)godAscend();GOD.inited=1;}}
 const T=performance.now()/1000,d2=GOD.dv;
 /* yükselme + kanat çırpışı + hale dönüşü */
 if(d2>=3&&!P.riding&&P.rig){P.rig.root.position.y=.28+Math.sin(T*2)*.08;}
 if(GOD.halo){GOD.halo.rotation.y+=dt*1.5;GOD.halo.children[1].rotation.z+=dt*2;}
 if(GOD.wings){const fl=Math.sin(T*((INP.mv.x||INP.mv.z)?7:2.4));GOD.wings.userData.sides.forEach((s,i)=>{s.rotation.y=(i?-1:1)*(.45+fl*.22);s.rotation.x=-.15;});GOD.wings.scale.setScalar(d2>=3?1.35:1);}
 if(GOD.light){GOD.light.position.set(P.x,1.8,P.z);GOD.light.intensity=d2?(1.4+d2*.5+Math.sin(T*5)*.2):0;}
 /* küreler: yörünge + saldırı */const fight=Z&&Z.kind!=='town'&&!P.dead;
 GOD.orbs.forEach((o,i)=>{o.a+=dt*(1.6+d2*.4);const rr=1.1+Math.sin(T*2+i)*.15;o.m.position.set(P.x+Math.cos(o.a)*rr,1.3+Math.sin(T*3+i*2)*.2+(d2>=3?.3:0),P.z+Math.sin(o.a)*rr);if(chance(dt*12))PA.emit(o.m.position.x,o.m.position.y,o.m.position.z,0,R(.2,.6),0,.5,.12,d2?[[1,.95,.8],[1,.5,.2]]:C_MY,0,1,0);
  if(!fight)return;o.cd-=dt;if(o.cd>0)return;o.cd=d2?.7:1.2;let b=null,bd=9;for(const e of Z.enemies){if(e.dead)continue;const dd=dist(e.x,e.z,P.x,P.z);if(dd<bd){bd=dd;b=e;}}const s=uS();if(!b||!s)return;
  boltFx([new THREE.Vector3(o.m.position.x,o.m.position.y,o.m.position.z),new THREE.Vector3(b.x,1,b.z)],d2?0xfff0c0:MYCOL,2);dealHit(b,s,d2?2.2:1.4,{kb:1.5});});
 if(!fight||!d2)return;
 /* yakın düşmanlara kutsal yanma aurası */GOD.au=(GOD.au||0)-dt;if(GOD.au<=0){GOD.au=.35;const s=uS();if(s){const r=3+d2;for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,P.x,P.z)<r+e.r){dealHit(e,s,.25*d2,{kb:.3,noLuck:1});if(chance(.3))sparks(e.x,1,e.z,[[1,.9,.6],[1,.3,.1]],3,2,.3,.12,0);}if(chance(.5))ringFx(P.x,P.z,0xff7a3a,r*.8,r,.35,.05,.25);}}
 /* yanan ayak izleri */GOD.fp-=dt;if(GOD.fp<=0&&(INP.mv.x||INP.mv.z)){GOD.fp=.18;decal(TEX.scorch,P.x+R(-.2,.2),P.z+R(-.2,.2),.8,0xffaa66,.7,3);}
 /* 2+: ölümcül darbede 2 sn tanrısal dokunulmazlık, 25 sn'de bir */if(GOD.imm>0)GOD.imm-=dt;
 /* 3+: tanrı gazabı her 8 sn */if(d2>=3){GOD.gz-=dt;if(GOD.gz<=0){const L=Z.enemies.filter(e=>!e.dead&&dist(e.x,e.z,P.x,P.z)<14);if(L.length){GOD.gz=8;const s=uS();bigMsg('TANRI GAZABI','#fff4d0');shake(.9);hitstop(.25);sfx('boom');
   L.slice(0,16).forEach((e,i)=>after(i*.05,()=>{boltFx([new THREE.Vector3(e.x,14,e.z),new THREE.Vector3(e.x+R(-.3,.3),7,e.z),new THREE.Vector3(e.x,0,e.z)],0xfff4d0,3);ringFx(e.x,e.z,0xffffff,.2,2.4,.4);fireBurst(e.x,.4,e.z,1);if(s)dealHit(e,s,12,{kb:8,crit:1});}));}else GOD.gz=1;}}});
/* ilahi: vuruşta %12 gökten kutsal sütun */
{const _dh9=dealHit;dealHit=function(e,s,m,o){const r=_dh9(e,s,m,o);if(GOD.dv&&e&&!e.dead&&s&&!s._god&&Z&&Z.kind!=='town'&&chance(.12)&&!(GOD.sm>performance.now())){GOD.sm=performance.now()+180;const s2=Object.assign({},s,{_god:1});after(.12,()=>{if(!Z)return;boltFx([new THREE.Vector3(e.x,10,e.z),new THREE.Vector3(e.x,0,e.z)],0xfff0c0,3);ringFx(e.x,e.z,0xffd890,.2,2,.35);hitArea(e.x,e.z,2,s2,3+GOD.dv*2,{kb:4});});}return r;};}
/* ilahi öldürme: kutsal patlama */
{const _kg=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kg(e,s,i);if(!e||w||!GOD.dv||!Z||Z.kind==='town')return;if(chance(.35)){const s2=uS();if(s2){const x=e.x,z=e.z;after(.08,()=>{fireBurst(x,.5,z,.9);ringFx(x,z,0xfff0c0,.2,2.6,.3);hitArea(x,z,2.6,Object.assign({},s2,{_god:1}),1.5*GOD.dv,{kb:5});});}}};}
/* 2+ ilahi: ölümcül darbede tanrısal dokunulmazlık */
{const _ehp=enemyHitPlayer;enemyHitPlayer=function(e,dmg,a,b,c){if(GOD.dv>=2&&P.hp-dmg<=ST.maxHp*.15&&!(GOD.imm>0)){GOD.imm=25;P.ifr=Math.max(P.ifr||0,2.2);P.hp=Math.max(P.hp,ST.maxHp*.6);bigMsg('TANRILAR ÖLMEZ','#fff4d0');ringFx(P.x,P.z,0xffffff,.3,7,.6);sfx('myth');const s=uS();if(s)hitArea(P.x,P.z,6,s,6,{kb:10});return 0;}if(P.ifr>0&&GOD.imm>22)return 0;return _ehp(e,dmg,a,b,c);};}
SYSL.push(['✦','Tanrısallık','Mitik parçalar yarı tanrılaştırır: güç ve saldıran ruh küreleri. İlahi: hale, 2 parçada alev kanatları ve ölümsüzlük anı, 3 parçada yükselme ve Tanrı Gazabı.',null]);
window.__god=GOD;
