/* 1135d · On sekiz yaratık. Her diyarın havuzuna üçer tane girer, son altısı Katedral'dedir. Yapay zekâ ve denge oyunun kendi alanlarıdır (ENEMY); gövde gelene kadar temel türün gövdesi durur. */
(()=>{const K=KEM1135,T=(a,b)=>T16(a,b),
 /* tür: [dosya, diyar, temel, ad tr, ad en, gerçek boy (m), alanlar, canlandırma] */
 Y={
  mumana1135:['c01',0,'zombie','Mum Anası','Mother Tallow',1.79,{rig:'golem',col:0xc09a68,skin:0xc8a878,eye:0xffb050,hp:44,dmg:9,el:'fire',spd:1.25,xp:15,ai:'ranged',proj:'fire',res:{fire:35,cold:-15}},{yk:.75,kan:[.8,.62,.36],salin:{etek:[.03,.02,.03,1.1,.14,.2,.08,.7]}}],
  urna1135:['c02',0,'hound','Urna Yengeci','Urn Crab',1.15,{rig:'skel',col:0xb8a888,eye:0xffa040,hp:30,dmg:7,el:'phys',spd:3.1,xp:11,ai:'flank',reach:1.15,sc:.9,res:{phys:15}},{yuru:'yengec',govdeSal:.16,yk:1,sk:.8,kan:[.62,.56,.46]}],
  tabut1135:['c03',0,'brute','Tabut Taşıyan','The Coffin Bearer',2.74,{col:0x8a7a68,skin:0xa89a88,eye:0xffb060,hp:120,dmg:16,el:'phys',spd:1.35,xp:30,ai:'slammer',reach:1.35,res:{phys:10}},{yk:.7,ad:.42}],
  fenerci1135:['c04',1,'ghoul','Kuyu Fenercisi','Well Angler',2.02,{col:0x3a6a66,skin:0x4a7a74,eye:0x9ff0e0,hp:52,dmg:11,el:'cold',spd:2.7,xp:16,ai:'leaper',reach:1.25,res:{cold:30}},{kolBacak:1,govdeSal:.22,zipla:1,yk:1,sk:.8}],
  kabuklu1135:['c05',1,'knight','Kabuklu Nöbetçi','The Shell Warden',2.6,{rig:'hum',col:0x4a7068,skin:0x5a8078,eye:0xa0ffe8,hp:118,dmg:15,el:'phys',spd:1.55,xp:28,ai:'melee',reach:1.4,res:{phys:25,cold:20}},{yk:.7}],
  dua1135:['c06',1,'caster','Islak Dua','The Drowned Prayer',2.21,{rig:'skel',col:0x6ab8b0,eye:0x9ffff0,hp:38,dmg:10,el:'cold',spd:1.9,xp:16,ai:'ranged',proj:'cold',res:{cold:40,phys:15}},{ucar:1,yk:.85}],
  puhu1135:['c07',2,'ghoul','Puhu','The Owl Keeper',2.72,{col:0x5a4e40,skin:0x6a5c4a,eye:0xffe070,hp:70,dmg:13,el:'phys',spd:2.6,xp:20,ai:'blink',reach:1.25,res:{}},{yk:.7,ad:.5}],
  mantar1135:['c08',2,'necro','Mantar Ebe','The Spore Midwife',1.9,{rig:'hum',col:0xb0563e,skin:0xc8b89c,eye:0xe0ff90,hp:46,dmg:8,el:'phys',spd:1.5,xp:20,ai:'ranged',proj:'cold',res:{phys:10}},{yk:.8,kan:[.78,.68,.5]}],
  kutuk1135:['c09',2,'treant','Kütük Ağzı','The Stump Maw',1.75,{rig:'golem',col:0x5a4430,eye:0xffc040,hp:130,dmg:17,el:'phys',spd:.95,xp:26,ai:'slammer',reach:1.7,sc:1.05,res:{phys:20,fire:-25}},{govdeSal:.18,yk:1,sk:1,kan:[.5,.36,.22]}],
  koruk1135:['c10',3,'smelter','Körük Karın','The Bellows Gut',2.29,{rig:'hum',col:0x8a4a38,skin:0xa05a48,eye:0xffa030,hp:150,dmg:19,el:'fire',spd:1.3,xp:32,ai:'slammer',reach:1.45,res:{fire:45,cold:-15}},{yk:.7,ad:.42,kan:[1,.42,.1]}],
  pota1135:['c11',3,'forgeghost','Pota Başlı','The Crucible Head',2.44,{rig:'hum',col:0x5a3a30,skin:0x7a4a3a,eye:0xffc060,hp:62,dmg:13,el:'fire',spd:1.8,xp:21,ai:'ranged',proj:'fire',res:{fire:60,cold:-20}},{yk:.8,kan:[1,.5,.12]}],
  zincir1135:['c12',3,'charger','Zincir Kırkayak','The Chain Centipede',1.95,{rig:'golem',col:0x6a6460,eye:0xff6a30,hp:74,dmg:14,el:'phys',spd:3.0,xp:21,ai:'charger',reach:1.3,res:{phys:20,fire:20}},{govdeSal:.3,yk:1,sk:1,kan:[1,.5,.15],salin:{kuyruk:[.03,.24,.02,5.5,.02,.3,.1,1.1]}}],
  org1135:['c13',4,'brute','Org Göğüs','The Organ Chest',3.13,{col:0x9a8c7c,skin:0xb4a690,eye:0xffd890,hp:170,dmg:20,el:'phys',spd:1.2,xp:38,ai:'slammer',reach:1.5,sc:1.65,res:{phys:15,light:20}},{yk:.8,ad:.38}],
  vitray1135:['c14',4,'wraith','Vitray Güve','The Stained Moth',2.2,{rig:'skel',col:0x6a4a9a,eye:0xffc0ff,hp:44,dmg:13,el:'light',spd:3.0,xp:21,ai:'blink',reach:1.2,res:{light:45,phys:-10}},{ucar:1,yuru:'asili',yk:.9,kanat:[8.5,.5],kan:[.6,.75,.95]}],
  yuz1135:['c15',4,'ghoul','Yüz Toplayan','The Face Collector',2.66,{col:0x6a5a78,skin:0xc0b2a0,eye:0xe0b0ff,hp:92,dmg:16,el:'phys',spd:2.3,xp:27,ai:'melee',reach:1.45,res:{light:15}},{yk:.8,sk:.25}],
  terazi1135:['c16',4,'inquis','Terazi Yargıcı','The Judge of Scales',2.39,{rig:'hum',col:0x3f6a68,skin:0xc8bca8,eye:0xff5a4a,hp:78,dmg:16,el:'light',spd:1.7,xp:29,ai:'ranged',proj:'light',res:{light:40}},{yk:.9}],
  kuyugoz1135:['c17',4,'shade','Kuyu Gözü','The Well Eye',2.75,{rig:'golem',col:0x7c7a76,eye:0xfff0b0,hp:96,dmg:15,el:'cold',spd:1.5,xp:31,ai:'ranged',proj:'cold',sc:1.4,res:{phys:25,cold:30}},{ucar:1,yk:1,sk:1,govdeSal:.12,kan:[.5,.48,.46]}],
  suvari1135:['c18',4,'charger','Derisiz Süvari','The Skinless Rider',2.55,{rig:'hum',col:0x8a2a24,skin:0x9a3a30,eye:0xfff0d0,hp:128,dmg:21,el:'phys',spd:3.0,xp:36,ai:'charger',reach:1.5,sc:1.4,res:{}},{yk:.7,ad:.75,adim:1.25,kan:[.5,.03,.03]}]};
 K.YAR=Y;
 /* ekoloji (1078): avcılar ve leşçiller; kalanlar sürü sayılır */
 if(K.AK&&typeof EKO1078!=='undefined'){const e=EKO1078.TK;for(const k of ['tabut','kabuklu','kutuk','koruk','zincir','org','suvari','puhu'])e[k+'1135']=1;for(const k of ['fenerci','mantar','yuz','urna'])e[k+'1135']=2;}
 if(K.AK){for(const k in Y){const[kod,a,b,tr,en,boy,o,c]=Y[k],sc=o.sc||Math.round(boy/1.8*20)/20;ENEMY[k]=Object.assign({},ENEMY[b],{wpn:null,horns:0,antlers:0,tusks:0,pose:null,bow:0,crown:0,bloat:0},o,{n:T(tr,en),sc,kem:kod});ACTS[a].mobs.push(k);K.tarif(k,Object.assign({kod,k:1/sc},c));}
  /* gövdeler bölgeye girerken iner: önce bulunulan diyar, sonra sıradaki */
  const diyar=a=>{for(const k in Y)if(Y[k][1]===a)K.yukle(Y[k][0]);};let z0=null;
  XTICK.push(()=>{if(Z===z0||!Z)return;z0=Z;const a=Z.act;if(Z.kind==='dungeon'&&a!=null){diyar(a);if(floorFF(Z.ff||1)>42&&a<4)setTimeout(()=>diyar(a+1),9000);}else setTimeout(()=>{if(P&&Z&&Z.kind==='town')diyar(Math.min(4,floorAct(Math.max(1,P.maxFloor||1))));},900);});
  /* Konuklar: 485 bir bölgeyi "Çok yakında" tutuyorsa o bölgenin yaratıkları açık katlara konuk gelir (4. kattan sonra kat başına tek tür, on iki katta bir hepsi).
     Güçleri bulundukları bölgeye çekilir. Bölge açılınca kendiliğinden evlerine dönerler. */
  const kapali=a=>typeof BOL485!=='undefined'&&BOL485.on&&a>=BOL485.n,CAN=[65,69,82,95,101],DMG=[11,12,13,15.5,17.5];K.kapali=kapali;
  K.konuk=f=>{if(!(f>=4))return null;const L=Object.keys(Y).filter(k=>kapali(Y[k][1]));return L.length?L[f*5%L.length]:null;};
  ON.add('havuz',(z,L)=>{const t=L&&z.kind==='dungeon'&&!kapali(z.act)&&K.konuk(z.floor);if(!t)return undefined;const n=K.konuk(z.floor+1);if(n)setTimeout(()=>K.yukle(Y[n][0]),12000);
   const M=L.concat(t);return typeof EKO1078!=='undefined'&&EKO1078.havuz(z,M)||M.concat(t);},10,'konuk1135');
  {const _s=spawnEnemy;spawnEnemy=function(z,t){const q=K.TARIF.get(t);if(q&&!K.hazir(q.kod))K.yukle(q.kod);const e=_s.apply(this,arguments),y=q&&Y[t];
   if(e&&y&&z&&z.kind==='dungeon'&&y[1]>z.act){const a=z.act|0;e.max=Math.max(1,Math.round(e.max*CAN[a]/CAN[y[1]]));e.hp=e.max;e.dmg*=DMG[a]/DMG[y[1]];}return e;};}}
})();
