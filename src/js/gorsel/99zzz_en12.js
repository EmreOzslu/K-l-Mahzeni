/* ================= Alfa 1.2 · 20 yeni düşman türü — her biri kendi portresiyle (assets/ic12/en.webp), mevcut iskelet/YZ üstüne
   özgün renk, element, direnç, boy ve bir özellik (zehir bulutu, ayaz yavaşlatma, kan çekme, kalkan, çağırma, yansıma…) ================= */
const EN12=[
 /*  anahtar     ad                      taban        bölge port  renk      göz       element  hp  dmg  özellik */
 ['ghoul12',   'Kapüşonlu Leşçi',     'ghoul',     0, 0, 0x4a4238,0xffb040,'phys', 1.0,1.0,'leech'],
 ['bloat12',   'Şişkin Bataklık',     'bomber',    1, 1, 0x5a7044,0xc8ff6a,'phys', 1.3,1.1,'poison'],
 ['serpent12', 'Kanal Yılanı',          'eel',       3, 2, 0x5a5650,0xffd040,'phys', 1.2,1.1,'quick'],
 ['glass12',   'Cam Hayalet',         'wraith',    4, 3, 0x6adcd8,0x9ffcff,'cold', 1.0,1.2,'mirror'],
 ['helmskel12','Miğferli İskelet',    'archer',    0, 4, 0x8a7a60,0x7fd0ff,'phys', 1.2,1.0,'armored'],
 ['lavahound12','Lav Tazısı',         'hound',     3, 5, 0x3a2620,0xff7a20,'fire', 1.1,1.2,'burn'],
 ['horned12',  'Boynuzlu Tarikatçı',  'cultist',   4, 6, 0x2a1418,0xff3030,'fire', 1.1,1.25,'curse'],
 ['bonebeast12','Kemik Canavarı',     'crawler',   1, 7, 0xb8ac88,0xff8a40,'phys', 1.5,1.1,'armored'],
 ['shadowolf12','Gölge Kurdu',        'wolf',      2, 8, 0x1e1e22,0xffd040,'phys', 1.0,1.15,'quick'],
 ['rustknight12','Paslı Şövalye',     'knight',    0, 9, 0x7a4a30,0xff3020,'phys', 1.7,1.0,'armored'],
 ['plague12',  'Veba Sırtlanı',       'gravedog',  2,10, 0x5a6a38,0x9aff50,'phys', 1.1,1.1,'poison'],
 ['whiteroot12','Ak Kök Dehşeti',     'treant',    2,11, 0xb8b098,0x6aff8a,'phys', 1.4,1.1,'summon'],
 ['vortex12',  'Kor Girdabı',         'forgeghost',3,12, 0xff8a30,0xffe0a0,'fire', 0.9,1.3,'burn'],
 ['chained12', 'Zincirli Cellat',     'brute',     4,13, 0x5a3a2a,0xff6a30,'phys', 1.6,1.3,'stagger'],
 ['wingarg12', 'Kanatlı Gargoyl',     'gargoyle',  1,14, 0x6a645a,0xff3030,'phys', 1.3,1.1,'armored'],
 ['frostlich12','Ayaz Lich',          'shade',     1,15, 0x8ab0d0,0x9fd8ff,'cold', 1.1,1.2,'chill'],
 ['reaper12',  'Orakçı Suikastçı',    'fiend',     2,16, 0x1a1418,0xff3040,'phys', 0.9,1.35,'quick'],
 ['arbalist12','Zırhlı Arbaletçi',    'archer',    0,17, 0x5a5a62,0xffd070,'phys', 1.3,1.15,'armored'],
 ['bellpriest12','Çan Rahibi',        'necro',     4,18, 0x2a2420,0x7fe0ff,'cold', 1.2,1.1,'summon'],
 ['bloodweave12','Kan Dokuyucu',      'siren',     1,19, 0x6a1018,0xff2030,'phys', 1.1,1.2,'leech']];
const TR12={leech:'Can çeker',poison:'Ölünce zehir bulutu',quick:'Çok hızlı',mirror:'Vurulunca yansıma bırakır',armored:'Zırhlı (%25 fiziksel direnç)',burn:'Vuruşu yakar',curse:'Vuruşu lanetler (zırh −)',
 summon:'Yardımcı çağırır',stagger:'Ağır vuruşu sendeletir',chill:'Vuruşu yavaşlatır'};
for(const[k,n,base,act,port,col,eye,el,hpm,dmm,tr]of EN12){const B=ENEMY[base];if(!B)continue;const res=Object.assign({},B.res||{});if(tr==='armored')res.phys=(res.phys||0)+25;if(el!=='phys')res[el]=(res[el]||0)+25;
 ENEMY[k]=Object.assign({},B,{n,col,skin:col,eye,el,hp:Math.round(B.hp*hpm),dmg:Math.round(B.dmg*dmm*10)/10,xp:Math.round(B.xp*(hpm+dmm)/2*1.1),spd:B.spd*(tr==='quick'?1.3:1),res,p12:port,tr12:tr,proj:B.proj&&el!=='phys'?el:B.proj});
 try{const A=ACTS[act];if(A&&A.mobs&&!A.mobs.includes(k))A.mobs.push(k);}catch(e){}}
/* özellikler */
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){const r=_eh.apply(this,arguments);try{const t=src&&src.d&&src.d.tr12;if(!t||P.dead)return r;
  if(t==='leech'&&src.hp<src.max)src.hp=Math.min(src.max,src.hp+dmg*.5);
  else if(t==='burn'){P.ail.ign=Math.max(P.ail.ign||0,2.5);P.ail.ignD=Math.max(P.ail.ignD||0,dmg*.15);}
  else if(t==='chill'){P.ail.chill=Math.max(P.ail.chill||0,2);}
  else if(t==='curse'){P.cur12=3;}
  else if(t==='stagger'&&!(P.ifr>0)){P.busy=Math.max(P.busy||0,.35);try{shake(.2);}catch(e){}}}catch(e){}return r;};}
{const _ke=killEnemy;killEnemy=function(e){const t=e&&!e.dead&&e.d&&e.d.tr12;const r=_ke.apply(this,arguments);try{if(t==='poison'&&Z){tele({shape:'circle',x:e.x,z:e.z,r:2.2,t:.8,dmg:(e.dmg||5)*1.2,el:'phys', col:0x8aff50});}}catch(x){}return r;};}
{const _dh=dealHit;dealHit=function(e,s,m,o){const r=_dh.apply(this,arguments);try{if(e&&e.d&&e.d.tr12==='mirror'&&!e.dead&&!e.mir12&&e.hp<e.max*.5&&Z){e.mir12=1;const fp=freeSpot(Z,e.x+R(-1.5,1.5),e.z+R(-1.5,1.5));const c=spawnEnemy(Z,'wraith',fp.x,fp.z,0,{aggro:1,summon:1});if(c){c.max*=.4;c.xpm=0;c.noDrop12=1;c.hp=c.max;c.name='Yansıma';}}}catch(x){}return r;};}
XTICK.push(dt=>{if(!Z||!Z.enemies||(NET.on&&!NET.host))return;for(const e of Z.enemies){if(e.dead||!e.aggro||!e.d||e.d.tr12!=='summon')continue;e.sm12=(e.sm12||6)-dt;if(e.sm12>0)continue;e.sm12=9;
 let n=0;for(const a of Z.enemies)if(a.summon&&!a.dead)n++;if(n>=8)continue;for(let i=0;i<2;i++){const fp=freeSpot(Z,e.x+R(-2,2),e.z+R(-2,2));const c=spawnEnemy(Z,pick(['zombie','crawler','archer']),fp.x,fp.z,0,{aggro:1,summon:1});if(c){c.max*=.5;c.hp=c.max;}}}});
/* lanet: oyuncu zırhı 3 sn %30 düşük */
{const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{if(P&&P.cur12>0&&ST.armor)ST.armor*=.7;}catch(e){}return r;};}
XTICK.push(dt=>{if(P&&P.cur12>0){P.cur12-=dt;if(P.cur12<=0){P.cur12=0;try{calcStats();}catch(e){}}}});
