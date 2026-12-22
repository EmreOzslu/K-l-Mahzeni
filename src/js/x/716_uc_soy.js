/* 716 · V9-B07 · Üç yeni düşman soyu, her biri üç üye.
     Kuluçka   Ana yumurta bırakır, Yumurta beş saniyede çatlar, Yavru sürüyle koşar.       Önce yumurta.
     Ayna      Taşıyıcının önü vurulmaz, Cilacı kırık aynayı onarır, Kırık ölünce saçılır.  Arkaya geç.
     Dikiş     Dikici yerdeki ölüleri birleştirir, Yamalı kaç ölüden dikildiyse o kadar iri, Kol tutup yavaşlatır.  Dikiciyi cesetten uzakta öldür.
   Katta en çok bir soy, bir oda. Bestiyer kaydı ortak sayfadan (tür adı ENEMY'de). Kapatma: ?c716=0 */
const SOY716=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(716);
 const N={
  kulucka716:['brute',T('Kuluçka Ana','Brood Mother'),{col:0x4a2e3a,skin:0x7a5060,eye:0xffb0c0,hp:150,dmg:11,spd:1.25,sc:1.4,xp:34,bloat:1,ai:'melee',reach:1.4,pose:'hunch'}],
  yumurta716:['zombie',T('Yumurta','Brood Egg'),{col:0x7a5a60,skin:0xb09090,eye:0xffb0c0,hp:26,dmg:0,spd:0,sc:.7,xp:3,ai:'melee',reach:.01}],
  yavru716:['crawler',T('Yavru','Broodling'),{col:0x8a5a68,eye:0xffb0c0,hp:12,dmg:4,spd:4.4,sc:.55,xp:3,el:'phys',ai:'flank',res:{}}],
  ayna716:['knight',T('Ayna Taşıyan','Mirror Bearer'),{col:0x5a626c,eye:0xc0f0ff,hp:92,dmg:13,spd:1.8,sc:1.15,xp:28,ai:'melee',reach:1.3,res:{}}],
  cilaci716:['caster',T('Cilacı','Polisher'),{col:0x46586a,skin:0xc8d0d8,eye:0xc0f0ff,hp:34,dmg:8,el:'cold',xp:20}],
  kirik716:['archer',T('Kırık','The Cracked'),{col:0x8a98a8,eye:0xc0f0ff,hp:30,dmg:9,el:'cold',proj:'cold',xp:14}],
  dikici716:['necro',T('Dikici','Corpse Stitcher'),{col:0x3a2020,skin:0xb09a80,eye:0xff8a50,hp:48,dmg:9,el:'phys',xp:30,ai:'ranged',proj:'cold'}],
  yamali716:['brute',T('Yamalı','The Patchwork'),{col:0x6a4a3a,skin:0x9a7a60,eye:0xff8a50,hp:70,dmg:13,spd:1.7,sc:1.25,xp:20}],
  kol716:['crawler',T('Kesik Kol','Severed Arm'),{col:0xa08068,eye:0xff8a50,hp:16,dmg:5,spd:3.4,sc:.5,xp:4,el:'phys',ai:'leaper',res:{}}]};
 for(const k in N){const[b,n,o]=N[k];ENEMY[k]=Object.assign({},ENEMY[b],o,{n,soy716:k});}
 const FAM=[{id:'kulucka',from:8,uye:['kulucka716','yumurta716','yavru716'],pack:[['kulucka716',1],['yavru716',4]],tip:T('Kuluçka: önce yumurtalar.','The brood: eggs first.')},
  {id:'ayna',from:14,uye:['ayna716','cilaci716','kirik716'],pack:[['ayna716',2],['cilaci716',1],['kirik716',2]],tip:T('Aynanın önü vurulmaz. Arkasına geç.','The mirror cannot be struck. Get behind it.')},
  {id:'dikis',from:20,uye:['dikici716','yamali716','kol716'],pack:[['dikici716',1],['kol716',3]],tip:T('Dikici ölüleri birleştiriyor.','The stitcher joins the dead.')}];
 let MT=null;const mt=()=>MT||(MT={egg:new THREE.MeshStandardMaterial({color:0x8a5c66,roughness:.45,emissive:0x2a0c12}),mir:new THREE.MeshStandardMaterial({color:0xa8c4d4,roughness:.08,metalness:.9,emissive:0x14242c}),rim:new THREE.MeshStandardMaterial({color:0x4a3a24,roughness:.6,metalness:.6}),eg:new THREE.SphereGeometry(.42,12,9),md:new THREE.CylinderGeometry(.56,.56,.05,18),mr:new THREE.TorusGeometry(.57,.05,6,20),th:new THREE.CylinderGeometry(.02,.02,1,4)});
 const add=(e,k)=>{const m=mt(),z=Z;(z.soy716L||(z.soy716L=[])).push(e);e.k716=k;
  if(k==='yumurta716'){e.rig.body.visible=false;const g=new THREE.Mesh(m.eg,m.egg);g.scale.set(1,1.3,1);g.position.y=.48;e.rig.root.add(g);e.egg716=g;e.tm.hat=5;}
  if(k==='kulucka716'){for(let i=0;i<4;i++){const g=new THREE.Mesh(m.eg,m.egg);g.scale.setScalar(.42);g.position.set((i%2?.22:-.22),1.35+(i>1?.3:0),-.42);e.rig.yaw.add(g);}e.tm.lay=2;}
  if(k==='ayna716'){const g=new THREE.Group(),a=new THREE.Mesh(m.md,m.mir),b=new THREE.Mesh(m.mr,m.rim);a.rotation.x=Math.PI/2;g.add(a,b);g.position.set(0,1.05,.62);e.rig.yaw.add(g);e.mir716=g;e.mh716=1;}
  return e;};
 const mk=(k,x,z,o)=>{const p=freeSpot(Z,x,z),e=spawnEnemy(Z,k,p.x,p.z,0,o||{});return e?add(e,k):null;};
 function pack(z,F,x,q,ag){for(const[k,n]of F.pack)for(let i=0;i<n;i++)mk(k,x+R(-2.4,2.4),q+R(-2.4,2.4),{aggro:ag});z.soyF716=F.id;}
 const pickF=(ff,s)=>{const L=FAM.filter(f=>ff>=f.from);if(!L.length)return null;const h=Math.imul((s||1)^(ff*7919),2654435761)>>>0;if(h%100>=46)return null;return L[(h>>>9)%L.length];};
 ON.add('floor',()=>{const z=Z;if(!AK||!z||z.kind!=='dungeon'||!realFloor(z)||z.boss||z.train||z.pvp||z.hand557||z.prolog10||guestNet())return;const F=pickF(z.ff||z.floor,z.seed);if(!F)return;
  const L=z.rooms.filter(r=>r!==z.rooms[0]&&r!==z.exitRoom&&r.w>=7&&r.h>=7&&r.k713!=='v');const r=L[((z.seed||1)>>>3)%Math.max(1,L.length)];if(r)pack(z,F,r.x+r.w/2,r.y+r.h/2);},-60,'soy716');
 /* ayna: önden gelen vuruş işlemez, sersemletme ve büyük darbe aynayı çatlatır */
 ON.add('preHit',(e,s,C)=>{if(!e||e.k716!=='ayna716'||!(e.mh716>0)||e.ail.stunned>0||e.ail.frozen>0)return;const a=Math.atan2(P.x-e.x,P.z-e.z);if(Math.abs(angDiff(a,e.face))>1.05)return;C.m*=.06;C.nocrit=true;
  const t=T_();if(t-(e.mt716||0)>.35){e.mt716=t;sfx('clang');sparks(e.x+Math.sin(e.face)*.6,1.1,e.z+Math.cos(e.face)*.6,[[.7,.9,1]],LOW?4:9,3,.3,.08);e.mh716-=.09;
   if(!guestNet()&&(s&&s.a!=='melee')&&chance(.5))spawnProj({kind:'orbcold',x:e.x+Math.sin(a)*.8,z:e.z+Math.cos(a)*.8,y:1.1,ang:a,spd:7,life:1.8,own:'e',dmg:e.dmg*.6,el:'cold',src:e,r:.25});
   if(e.mh716<=0)crack(e);}},-50,'soy716');
 const T_=()=>performance.now()/1000;
 function crack(e){e.mh716=0;e.mir716.visible=false;sfx('ice');ringFx(e.x,e.z,0xc0f0ff,.3,1.6,.3);e.ail.stunned=Math.max(e.ail.stunned||0,1.2);if(!SOY716.g1){SOY716.g1=1;msg(`<b style="color:#c0f0ff">${T('Ayna kırıldı.','The mirror broke.')}</b>`);}}
 /* ölüler: dikicinin iplik atacağı yerler */
 ON.add('kill',e=>{const z=Z;if(!z||guestNet())return;const k=e.k716;if(k!=='yumurta716'&&k!=='kol716'&&!e.boss){const D=z.dead716||(z.dead716=[]);D.push([e.x,e.z]);if(D.length>14)D.shift();}
  if(k==='kulucka716')for(let i=0;i<3;i++)mk('yavru716',e.x+R(-1,1),e.z+R(-1,1),{aggro:1,summon:1});
  else if(k==='yumurta716'){gibSplat(e.x,e.z);}
  else if(k==='kirik716'){for(let i=0;i<4;i++)tele({shape:'line',x:e.x,z:e.z,ang:i*1.5708+e.face,len:3.4,w:.7,delay:.8,dmg:e.dmg*1.2,el:'cold',own:'e',col:0xc0f0ff});sfx('ice');}
  else if(k==='yamali716')for(let i=0;i<Math.min(3,e.n716||1);i++)mk('kol716',e.x+R(-1,1),e.z+R(-1,1),{aggro:1,summon:1});},0,'soy716');
 const gibSplat=(x,z)=>{sfx('gib');smoke(x,.4,z,LOW?2:5,[.35,.18,.2],.5,.7);};
 ON.add('hurt',(d,src)=>{if(src&&src.k716==='kol716')P.ail.chill=Math.max(P.ail.chill||0,1.1);},0,'soy716');
 let th=0;
 XTICK.push(dt=>{const z=Z;if(!AK||!z||!z.soy716L||!z.soy716L.length||!(dt>0)||guestNet())return;const L=z.soy716L;
  for(let i=L.length-1;i>=0;i--){const e=L[i];if(e.dead){L.splice(i,1);continue;}const d=dist(e.x,e.z,P.x,P.z);if(d>24)continue;const k=e.k716;
   if(e.aggro&&!z.tip716&&d<11){z.tip716=1;const F=FAM.find(f=>f.uye.includes(k));msg(`<b style="color:#e0c0a0">${F.tip}</b>`);}
   if(k==='yumurta716'){e.act=null;e.kb[0]=e.kb[1]=0;const h=e.tm.hat;if(d<13||h<5)e.tm.hat-=dt;const s=1+Math.sin((5-h)*(h<1.6?26:9))*(h<1.6?.09:.03);e.egg716.scale.set(s,1.3/s,s);if(e.tm.hat<=0){e.hp=0;e.dead=.01;e.rig.root.visible=false;gibSplat(e.x,e.z);for(let j=0;j<2;j++)mk('yavru716',e.x+R(-.6,.6),e.z+R(-.6,.6),{aggro:1,summon:1});L.splice(L.indexOf(e),1);const q=z.enemies.indexOf(e);if(q>=0)z.enemies.splice(q,1);z.group.remove(e.rig.root);}}
   else if(k==='kulucka716'&&e.aggro){if((e.tm.lay-=dt)<=0){e.tm.lay=7;let n=0;for(const o of L)if(o.k716==='yumurta716'&&!o.dead)n++;if(n<3){enemyAct(e,'cast',.8);mk('yumurta716',e.x-Math.sin(e.face)*1.4,e.z-Math.cos(e.face)*1.4,{aggro:1,summon:1});sfx('gib');}}}
   else if(k==='cilaci716'&&e.aggro){e.tm.cl=(e.tm.cl==null?3:e.tm.cl)-dt;if(e.tm.cl<=0){e.tm.cl=5.5;const o=L.find(a=>a.k716==='ayna716'&&!a.dead&&a.mh716<=.4&&dist(a.x,a.z,e.x,e.z)<11);if(o){enemyAct(e,'cast',.9);ringFx(o.x,o.z,0xc0f0ff,1.6,.4,.8);boltFx(e.x,1.3,e.z,o.x,1.1,o.z,0xc0f0ff);after(.8,()=>{if(e.dead||o.dead)return;o.mh716=1;o.mir716.visible=true;sfx('shield');});}}}
   else if(k==='dikici716'&&e.aggro){e.tm.st=(e.tm.st==null?3:e.tm.st)-dt;const D=z.dead716;if(e.tm.st<=0&&D){e.tm.st=1;let n=0,cx=0,cz=0;for(const c of D)if(dist(c[0],c[1],e.x,e.z)<9){n++;cx+=c[0];cz+=c[1];}
     if(n>=2){n=Math.min(5,n);e.tm.st=9;cx/=n;cz/=n;for(let j=D.length-1,m=n;j>=0&&m>0;j--)if(dist(D[j][0],D[j][1],e.x,e.z)<9){boltFx(D[j][0],.2,D[j][1],e.x,1.3,e.z,0xff8a50);D.splice(j,1);m--;}
      enemyAct(e,'cast',1.6);sfx('summon');const p=freeSpot(z,(e.x+P.x)/2,(e.z+P.z)/2);ringFx(p.x,p.z,0xff8a50,2.2,.3,1.6);
      after(1.6,()=>{if(e.dead){msg(`<b style="color:#ffc090">${T('Dikiş yarım kaldı.','The stitching came undone.')}</b>`);return;}const y=mk('yamali716',p.x,p.z,{aggro:1,summon:1,hpMul:.7+n*.35});if(y){y.n716=n;y.dmg*=.85+n*.08;y.rig.root.scale.multiplyScalar(.8+n*.09);y.rise=1;y.rig.root.position.y=-1;sfx('dc_bone');}});}}}
  }});
 return{FAM,pack,mk,pickF,crack};
})();
