/* ================= VERİ 2: bölümler (ACTS, kat→bölüm), düşman ve patron tanımları, beceriler (SKILLS), sınıflar (CLASSES), pelerinler, binekler, pasif ağaç ================= */
const ACTS=[
 {n:'Kül Mahzeni',floor:{b:[96,86,76],m:[34,30,26]},floor2:{b:[84,80,74],m:[36,42,28]},wall:{b:[100,86,72],m:[38,32,26]},fog:0x0b0806,hemi:[0x4a546e,0x180c06,.6],dir:[0x98a2aa,.28],flame:0xff8a2a,liquid:null,
  mobs:['zombie','fiend','caster','archer','brute','bomber','cultist','gravedog','knight','crawler'],props:['urn','coffin','bones','candles','banner','statue','web'],ban:'#6a1a14',boss:'king',amb:'crypt'},
 {n:'Boğuk Katakomblar',floor:{b:[74,88,86],m:[22,40,38]},floor2:{b:[64,78,80],m:[30,52,40]},wall:{b:[72,86,88],m:[22,34,34]},fog:0x040e0e,hemi:[0x3a6a72,0x061010,.6],dir:[0x60e0d0,.32],flame:0x40e0d0,liquid:'water',
  mobs:['drowned','wraith','caster','archer','ghoul','necro','siren','leech','eel','crawler'],props:['urn','bones','candles','web','statue','coffin'],ban:'#14484a',boss:'nun',amb:'water'},
 {n:'Solgun Orman',outdoor:1,floor:{b:[70,84,50],m:[46,52,30]},floor2:{b:[86,76,54],m:[50,44,30]},wall:{b:[96,98,92],m:[40,42,38]},fog:0x0a120c,hemi:[0x5a7a6a,0x10160a,.75],dir:[0xb0d8ff,.45],flame:0xffc070,liquid:'water',
  mobs:['wolf','charger','treant','ghoul','archer','dryad','stag','spore','huntress'],props:['bones','statue','candles','crate'],ban:'#2a3a1a',boss:'kok',amb:'forest'},
 {n:'Kızıl Dökümhane',floor:{b:[70,58,52],m:[20,12,10],glow:[255,90,20]},floor2:{b:[62,54,50],m:[22,14,10],glow:[255,70,10]},wall:{b:[80,62,52],m:[22,14,10]},fog:0x0f0503,hemi:[0x6a4030,0x200804,.55],dir:[0xff9060,.22],flame:0xff6010,liquid:'lava',
  mobs:['imp','hound','golem','fiend','bomber','charger','smelter','slag','forgeghost','magmaw'],props:['barrel','crate','anvil','bones','candles','banner'],ban:'#3a2a20',boss:'smith',amb:'forge'},
 {n:'Kemik Katedrali',floor:{b:[104,96,104],m:[40,30,46]},floor2:{b:[112,104,96],m:[52,40,52]},wall:{b:[116,106,112],m:[44,36,50]},fog:0x0a060e,hemi:[0x5a4a7a,0x100818,.6],dir:[0xc0a0ff,.28],flame:0xc070ff,liquid:null,
  mobs:['archer','wraith','shade','brute','necro','ghoul','inquis','gargoyle','flagell','choir','angel'],props:['statue','bones','candles','banner','crystal','coffin'],ban:'#3a1650',boss:'bishop',amb:'cathedral'}
];
const FLOORS_PER_ACT=50,MAXFLOOR=ACTS.length*FLOORS_PER_ACT;
const floorAct=f=>Math.floor((f-1)/FLOORS_PER_ACT),floorFF=f=>f-floorAct(f)*FLOORS_PER_ACT;
const floorAlvl=f=>1+floorAct(f)*11+Math.round(floorFF(f)*.22);
const isCkpt=f=>{const ff=floorFF(f);return ff===1||ff%5===0;};
const ckptOf=f=>{const a=floorAct(f),ff=floorFF(f);return a*FLOORS_PER_ACT+(ff<5?1:Math.floor(ff/5)*5);};
const TOWNPAL={n:'Kül Kalesi',floor:{b:[98,90,78],m:[44,40,30]},floor2:{b:[90,86,72],m:[48,52,34]},wall:{b:[110,100,84],m:[44,38,30]},fog:0x0c0c10,hemi:[0x6a74a0,0x1a100a,.75],dir:[0x9fb8ff,.4],flame:0xff9a40};

const ENEMY={
 zombie:{n:'Çürümüş',rig:'hum',col:0x5a6648,skin:0x7f8c62,eye:0xc8ff6a,hp:34,dmg:7,el:'phys',spd:1.7,xp:9,sc:1,ai:'melee',reach:1.05,pose:'zombie',res:{}},
 fiend:{n:'Baca İblisi',rig:'hum',col:0x7a2a1c,skin:0x8a3020,eye:0xffb030,hp:22,dmg:5,el:'fire',spd:3.6,xp:8,sc:.82,ai:'flank',reach:.95,pose:'hunch',horns:1,res:{fire:30}},
 caster:{n:'Kemik Rahip',rig:'robe',col:0x3c2f52,skin:0xcfc3a8,eye:0x7cf2e6,hp:26,dmg:9,el:'cold',spd:2.1,xp:13,ai:'ranged',proj:'cold',res:{cold:20}},
 brute:{n:'Mezar Devi',rig:'hum',col:0x4a4440,skin:0x6a6058,eye:0xff4030,hp:110,dmg:16,el:'phys',spd:1.35,xp:28,sc:1.5,ai:'slammer',reach:1.5,res:{phys:15}},
 archer:{n:'İskelet Okçu',rig:'skel',col:0xcfc3a8,eye:0xff5030,hp:22,dmg:8,el:'phys',spd:2.4,xp:11,ai:'ranged',proj:'arrow',res:{cold:20},bow:1},
 drowned:{n:'Boğulmuş',rig:'hum',col:0x2f5a5a,skin:0x5a8a80,eye:0x7cf2e6,hp:42,dmg:8,el:'cold',spd:1.6,xp:11,ai:'melee',reach:1.05,pose:'zombie',res:{cold:30}},
 wraith:{n:'Hayalet',rig:'wraith',col:0x8fc8d8,eye:0xe0ffff,hp:28,dmg:9,el:'cold',spd:2.8,xp:14,ai:'blink',reach:1,res:{phys:30,cold:30}},
 golem:{n:'Cüruf Golemi',rig:'golem',col:0x3a302a,eye:0xff7a20,hp:150,dmg:20,el:'fire',spd:1.2,xp:35,sc:1.15,ai:'slammer',reach:1.7,res:{fire:40,phys:20}},
 hound:{n:'Kazan Tazısı',rig:'beast',col:0x3a2420,eye:0xff9a30,hp:24,dmg:6,el:'fire',spd:4.2,xp:9,ai:'flank',reach:1.1,res:{fire:20}},
 imp:{n:'Kıvılcım İmpi',rig:'hum',col:0xb04018,skin:0xc05020,eye:0xffe060,hp:16,dmg:7,el:'fire',spd:3,xp:9,sc:.62,ai:'ranged',proj:'fire',horns:1,res:{fire:40}},
 shade:{n:'Gölge Rahip',rig:'robe',col:0x22182e,skin:0x40304a,eye:0xd070ff,hp:30,dmg:10,el:'light',spd:2,xp:15,ai:'ranged',proj:'light',res:{light:30}},
 ghoul:{n:'Leş Yiyen',rig:'hum',col:0x4a3a3a,skin:0x6a5050,eye:0xff3030,hp:30,dmg:9,el:'phys',spd:3,xp:12,sc:.9,ai:'leaper',reach:1,pose:'hunch',res:{}},
 bomber:{n:'Şişkin Ceset',rig:'hum',col:0x6a7a3a,skin:0x8a9a4a,eye:0xffff60,hp:26,dmg:24,el:'fire',spd:2.7,xp:10,sc:1.15,ai:'exploder',reach:1.1,pose:'zombie',bloat:1,res:{}},
 charger:{n:'Yaban Canavarı',rig:'beast',col:0x4a3020,eye:0xff6020,hp:70,dmg:14,el:'phys',spd:2.2,xp:20,sc:1.35,ai:'charger',reach:1.3,tusks:1,res:{phys:10}},
 wolf:{n:'Solgun Kurt',rig:'beast',col:0x6a6a66,eye:0xd0ff80,hp:26,dmg:7,el:'phys',spd:4.6,xp:9,ai:'flank',reach:1.1,res:{cold:20}},
 treant:{n:'Kök Bekçisi',rig:'golem',col:0x3a2a1a,eye:0x9fe07a,hp:140,dmg:18,el:'phys',spd:1.15,xp:32,sc:1.15,ai:'slammer',reach:1.7,antlers:1,res:{cold:30,fire:-30}},
 necro:{n:'Mezar Çağırıcı',rig:'robe',col:0x2a2a20,skin:0x9a9a80,eye:0x9fe07a,hp:34,dmg:8,el:'cold',spd:1.9,xp:18,ai:'summoner',proj:'cold',res:{cold:20}},
 /* --- 20 new enemy types --- */
 cultist:{n:'Mum Tarikatçısı',rig:'robe',col:0x5a1a10,skin:0xb08060,eye:0xff6a20,hp:30,dmg:10,el:'fire',spd:2.2,xp:14,ai:'ranged',proj:'fire',res:{fire:25}},
 gravedog:{n:'Mezar Köpeği',rig:'beast',col:0xbcb098,eye:0xff3020,hp:20,dmg:6,el:'phys',spd:4.8,xp:8,sc:.85,ai:'flank',reach:1,res:{cold:10}},
 knight:{n:'Düşmüş Şövalye',rig:'skel',col:0x8a8a92,eye:0xff4020,hp:80,dmg:14,el:'phys',spd:2,xp:24,sc:1.2,ai:'charger',reach:1.3,wpn:'sword',crown:0,res:{phys:25}},
 crawler:{n:'Kemik Sürüngen',rig:'beast',col:0xd8ccb0,eye:0x7cf2e6,hp:18,dmg:6,el:'cold',spd:3.8,xp:7,sc:.75,ai:'leaper',reach:1,long:1,res:{cold:20}},
 siren:{n:'Sis Sireni',rig:'wraith',col:0x3a8a9a,eye:0xa0fff0,hp:32,dmg:11,el:'cold',spd:2.4,xp:16,ai:'ranged',proj:'cold',res:{cold:40}},
 leech:{n:'Batak Sülüğü',rig:'hum',col:0x2a3a2a,skin:0x4a6a4a,eye:0xff2020,hp:46,dmg:9,el:'phys',spd:2.3,xp:13,sc:1.05,ai:'leaper',reach:1.1,pose:'hunch',bloat:1,res:{cold:20}},
 eel:{n:'Kemik Yılanı',rig:'beast',col:0x1a3a3a,eye:0x60ffe0,hp:36,dmg:10,el:'light',spd:3.4,xp:13,ai:'blink',reach:1.2,long:1,res:{light:30}},
 dryad:{n:'Kurumuş Peri',rig:'wraith',col:0x6a8a4a,eye:0xd0ff60,hp:28,dmg:9,el:'cold',spd:3,xp:13,ai:'blink',reach:1,res:{cold:30,fire:-20}},
 stag:{n:'Çürük Geyik',rig:'beast',col:0x5a4a30,eye:0x9fe07a,hp:85,dmg:15,el:'phys',spd:2.4,xp:22,sc:1.45,ai:'charger',reach:1.3,antlers:1,res:{phys:10}},
 spore:{n:'Spor Kesesi',rig:'hum',col:0x7a6a2a,skin:0xa09a40,eye:0xffff80,hp:24,dmg:20,el:'cold',spd:2.4,xp:10,sc:1,ai:'exploder',reach:1.1,pose:'zombie',bloat:1,res:{cold:30}},
 huntress:{n:'Orman Avcısı',rig:'skel',col:0x6a5a3a,eye:0xc0ff60,hp:24,dmg:9,el:'phys',spd:2.8,xp:12,ai:'ranged',proj:'arrow',bow:1,res:{}},
 smelter:{n:'Dökümcü',rig:'hum',col:0x5a3a2a,skin:0x9a5a3a,eye:0xff8020,hp:95,dmg:17,el:'fire',spd:1.5,xp:26,sc:1.35,ai:'slammer',reach:1.5,wpn:'hammer',res:{fire:40}},
 slag:{n:'Cüruf Böceği',rig:'beast',col:0x2a1a14,eye:0xff6a10,hp:22,dmg:7,el:'fire',spd:4,xp:8,sc:.7,ai:'flank',reach:.95,res:{fire:50}},
 forgeghost:{n:'Örs Hayaleti',rig:'wraith',col:0xff7a30,eye:0xffe0a0,hp:30,dmg:11,el:'fire',spd:2.6,xp:15,ai:'blink',reach:1,res:{fire:50,phys:30}},
 magmaw:{n:'Lav Ağzı',rig:'golem',col:0x4a1a0a,eye:0xffa020,hp:120,dmg:12,el:'fire',spd:1,xp:30,sc:1,ai:'summoner',proj:'fire',res:{fire:60,phys:20}},
 inquis:{n:'Engizitör',rig:'robe',col:0x6a5a3a,skin:0xd8c8a8,eye:0xfff0a0,hp:40,dmg:12,el:'light',spd:2.1,xp:18,ai:'ranged',proj:'light',crown:1,res:{light:30}},
 gargoyle:{n:'Taş Gargoyl',rig:'golem',col:0x5a5a60,eye:0xd070ff,hp:110,dmg:16,el:'phys',spd:2.4,xp:28,sc:.95,ai:'leaper',reach:1.4,horns:1,res:{phys:35}},
 flagell:{n:'Kırbaçlı Mürit',rig:'hum',col:0x3a1e3e,skin:0xb09090,eye:0xff60d0,hp:44,dmg:12,el:'light',spd:3,xp:15,ai:'flank',reach:1.25,pose:'hunch',res:{light:20}},
 choir:{n:'Boğulanlar Korosu',rig:'wraith',col:0xd0c0e0,eye:0xff60d0,hp:34,dmg:10,el:'light',spd:2.2,xp:17,ai:'summoner',proj:'light',res:{light:40,phys:20}},
 angel:{n:'Kararmış Melek',rig:'hum',col:0x2a2030,skin:0xe0d8d0,eye:0xffffff,hp:120,dmg:20,el:'light',spd:2.6,xp:34,sc:1.4,ai:'charger',reach:1.4,wpn:'sword',crown:1,res:{light:40,phys:15}}
};
const BOSS={
 king:{n:'Mezar Kralı Vorh',rig:'skel',sc:2.3,col:0xd8ccb0,eye:0x7cf2e6,hp:1300,dmg:20,el:'phys',spd:2.1,crown:1,wpn:'sword',pat:['cleave','slam','summon','rain','leap','cleave','wave'],summon:'archer',res:{cold:20}},
 nun:{n:'Boğulmuş Rahibe Ilse',rig:'wraith',sc:2.1,col:0x6fb8c8,eye:0xe0ffff,hp:1700,dmg:19,el:'cold',spd:2.6,pat:['spiral','ring','blink','nova','summon','pools'],summon:'drowned',res:{cold:40,phys:20}},
 kok:{n:'Kök Ana Verdra',rig:'golem',sc:2,col:0x3a2a1a,eye:0x9fe07a,hp:2000,dmg:23,el:'phys',spd:2,antlers:1,pat:['slam','line','summon','leap','rain','charge'],summon:'wolf',res:{cold:30}},
 smith:{n:'Demirci Ana Kethra',rig:'golem',sc:1.9,col:0x4a3a30,eye:0xff7a20,hp:2400,dmg:28,el:'fire',spd:1.9,wpn:'hammer',pat:['slam','line','charge','rain','wave','leap','pools'],summon:'imp',res:{fire:40,phys:20}},
 bishop:{n:'Kül Piskoposu Aurel',rig:'robe',sc:2.3,col:0x3a1e3e,eye:0xff60d0,hp:3100,dmg:26,el:'light',spd:2.2,wpn:'staff',crown:1,pat:['rain','ring','spiral','summon','blink','nova','wave','pools'],summon:'wraith',res:{light:40}}
};

/* ---------- icons ---------- */
const ICON={
 arc:'<path d="M4 20l3-3M5.5 14.5l4 4M8 16L19 5V3h-2L6 14" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
 fire:'<path d="M12 2c1 4 6 6 6 11a6 6 0 01-12 0c0-3 2-5 2-7 2 1 2.5 3 3.5 4 .5-3-.5-5.5.5-8z" fill="currentColor"/>',
 circle:'<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19M19 5l-3.5 3.5M8.5 15.5L5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 bolt:'<path d="M13 2L5 13h6l-2 9 9-12h-6l1-8z" fill="currentColor"/>',
 line:'<path d="M3 20h18M7 20l2-5 3 3 2-6 2 4 2-2 1 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><rect x="9" y="3" width="6" height="7" rx="1" fill="currentColor"/>',
 spear:'<path d="M3 21L17 7M14 4l6-1-1 6-4-1z" stroke="currentColor" stroke-width="2.2" fill="currentColor" stroke-linecap="round" stroke-linejoin="round"/>',
 wall:'<path d="M3 20h18M5 20c0-4 2-5 2-8 2 2 2 4 2 8M10 20c0-5 2-6 2-10 2 3 2 6 2 10M15 20c0-4 2-5 2-8 2 2 2 4 2 8" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
 ground:'<circle cx="15" cy="15" r="5" fill="currentColor"/><path d="M3 3l8 8M7 3l6 6M3 7l6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 dash:'<path d="M5 6l6 6-6 6M12 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 ice:'<path d="M12 2v20M4 7l16 10M20 7L4 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 4l3 2 3-2M9 20l3-2 3 2" stroke="currentColor" stroke-width="1.6" fill="none"/>',
 arrow:'<path d="M4 20L18 6M13 5h6v6M4 20l1-5M4 20l5-1" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 leap:'<path d="M4 20c2-10 14-10 16 0" stroke="currentColor" stroke-width="2" fill="none" stroke-dasharray="3 2"/><path d="M15 17l5 3 0-5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="7" r="2.5" fill="currentColor"/>',
 whirl:'<path d="M12 4a8 8 0 1 1-7.5 5.2M12 8a4 4 0 1 1-3.7 2.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M3 5l1.5 4.5L9 8" stroke="currentColor" stroke-width="2" fill="none"/>',
 rain:'<path d="M6 3v8M12 3v12M18 3v8M4 9l2 3 2-3M10 13l2 3 2-3M16 9l2 3 2-3M4 21h16" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
 orbit:'<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5" fill="none" stroke-dasharray="2 3"/><circle cx="12" cy="4" r="2.5" fill="currentColor"/><circle cx="5" cy="16" r="2.5" fill="currentColor"/><circle cx="19" cy="16" r="2.5" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
 summon:'<path d="M12 3a7 7 0 0 0-7 7v3l2 2v3h10v-3l2-2v-3a7 7 0 0 0-7-7z" fill="currentColor"/><circle cx="9" cy="11" r="1.8" fill="#120b06"/><circle cx="15" cy="11" r="1.8" fill="#120b06"/><path d="M10 18v2M14 18v2" stroke="#120b06" stroke-width="1.5"/>',
 buff:'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="currentColor"/><path d="M12 7v9M8 11h8" stroke="#120b06" stroke-width="2"/>',
 totem:'<rect x="9" y="6" width="6" height="15" fill="currentColor"/><path d="M7 6h10l-5-4z" fill="currentColor"/><circle cx="12" cy="10" r="1.5" fill="#120b06"/><path d="M4 21h16" stroke="currentColor" stroke-width="2"/>',
 trap:'<path d="M3 20h18M5 20l3-8 2 8M10 20l2-11 2 11M14 20l2-8 3 8" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round"/>',
 cone:'<path d="M3 12L20 4v16z" fill="currentColor" opacity=".85"/><circle cx="3" cy="12" r="2" fill="currentColor"/>',
 curse:'<path d="M2 12c4-6 16-6 20 0-4 6-16 6-20 0z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/><path d="M12 2v3M5 4l2 2M19 4l-2 2" stroke="currentColor" stroke-width="1.8"/>',
 corpse:'<circle cx="12" cy="13" r="4" fill="currentColor"/><path d="M12 2v5M12 19v3M3 13h4M17 13h4M5 6l3 3M19 6l-3 3M5 20l3-3M19 20l-3-3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 mount:'<path d="M5 21l2-8 3-6 1-4 2 3 4 2 3 5-3 1-3-2-2 3 1 6z" fill="currentColor"/>',
 roll:'<path d="M5 6l6 6-6 6M12 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 empty:'<path d="M12 6v12M6 12h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
};

/* ---------- 4 classes x 16 skills ---------- */
const A_=['attack'],M_=['melee'],AR=['area'],PR=['projectile'],SP=['spell'];
const SKILLS={
 // Kül Şövalyesi
 s_yarma:{n:'Yarma',lvl:1,el:'phys',a:'arc',ic:'arc',cost:0,gen:9,mult:1.05,tags:['attack','melee','area'],p:{r:2.4,arc:2.4},anim:'swing',d:'Önündeki yaydaki düşmanları yarar. Öfke üretir.'},
 s_ezici:{n:'Ezici Darbe',lvl:1,el:'phys',a:'line',ic:'line',cost:16,mult:2.0,tags:['attack','melee','area'],p:{len:4.6,w:2.2},stun:2.5,vuln:1,anim:'slam',d:'Yeri döverek önündeki hattı yarar, savunmasız bırakır.'},
 s_nara:{n:'Savaş Narası',lvl:2,el:'phys',a:'buff',ic:'buff',cost:10,cd:30,tags:['warcry'],p:{key:'nara',dur:12,r:4,kat:1.8,isik:30}/* 1078: önce 30 sn ×3, bekleme 48 (zamanın %62'si açık); güç 12 sn, ışık 30 sn */,anim:'cast',d:'Köz Öfkesi · 12 sn boyunca saldırıların ateşle %80, diğer hasarın %30, zırhın %25 artar. Yakındakileri sersemletir. Yanan kılıç mahzeni 30 sn aydınlatır.'},
 s_hamle:{n:'Çöküş Hamlesi',lvl:3,el:'fire',a:'leap',ic:'leap',cost:18,cd:5,mult:1.7,tags:['attack','melee','area'],p:{range:8,r:2.7},ign:.3,anim:'slam',d:'Havaya sıçrar ve alevle yere çakılır.'},
 s_kasirga:{n:'Kasırga',lvl:4,el:'phys',a:'whirl',ic:'whirl',cost:22,cd:6,mult:.5,tags:['attack','melee','area'],p:{dur:2.4,r:2.5},anim:'swing',d:'Kılıcıyla dönerek ilerler, değdiği her şeyi doğrar.'},
 s_alev:{n:'Alev Yarığı',lvl:6,el:'fire',a:'cone',ic:'cone',cost:16,mult:1.5,tags:['attack','area'],p:{r:4.8,arc:1.3},ign:.35,anim:'swing',d:'Kılıcından önüne yayılan bir alev dalgası savurur.'},
 s_kalkan:{n:'Kalkan Hücumu',lvl:8,el:'phys',a:'dash',ic:'dash',cost:14,cd:4,mult:1.4,tags:['attack','melee'],p:{dist:6,w:1.6},stun:4,anim:'swing',d:'İleri atılır, yolundakileri ezip sersemletir.'},
 s_deprem:{n:'Deprem',lvl:10,el:'phys',a:'ground',ic:'line',cost:28,cd:7,mult:3.2,tags:['attack','area'],p:{r:3.4,delay:.55,self:1,after:1},stun:3,anim:'slam',d:'Toprağı yarar; kısa süre sonra artçı sarsıntı gelir.'},
 s_kanli:{n:'Kanlı Yarık',lvl:12,el:'phys',a:'arc',ic:'arc',cost:12,mult:1.6,tags:['attack','melee','area'],p:{r:3.1,arc:3.3},leech:.03,anim:'swing',d:'Geniş bir yarık; verdiği hasarın bir kısmını can olarak emer.'},
 s_demir:{n:'Demir Deri',lvl:14,el:'phys',a:'buff',ic:'buff',cost:20,cd:18,tags:['warcry'],p:{key:'demir',dur:6},anim:'cast',d:'6 sn %40 fiziksel hasar azaltma ve anında %15 can.'},
 s_kilic:{n:'Kılıç Fırlatma',lvl:16,el:'fire',a:'proj',ic:'arc',cost:15,mult:1.7,tags:['attack','projectile'],p:{kind:'sword',spd:15,n:1,pierce:99,life:.8},ign:.25,anim:'swing',d:'Alevli, dönen bir kılıç fırlatır; her şeyi deler.'},
 s_yeryarigi:{n:'Yer Yarığı',lvl:18,el:'fire',a:'wall',ic:'wall',cost:20,cd:4,mult:.8,tags:['attack','area','dot'],p:{n:7,t:4,line:1},ign:.4,anim:'slam',d:'Önündeki toprağı yarar, yarıktan lav fışkırır.'},
 s_totem:{n:'Savaş Totemi',lvl:20,el:'phys',a:'totem',ic:'totem',cost:25,cd:10,mult:1.2,tags:['attack','totem','area'],p:{kind:'slam',dur:8,rate:1.1,r:2.6},anim:'slam',d:'Etrafını döven bir totem diker.'},
 s_gok:{n:'Gök Gürültüsü',lvl:23,el:'light',a:'circle',ic:'circle',cost:22,cd:4,mult:2.2,tags:['attack','area'],p:{r:3.6},shk:.5,anim:'slam',d:'Kılıcını yere saplar; şimşek halkası patlar.'},
 s_zincir:{n:'Cehennem Zinciri',lvl:26,el:'fire',a:'chain',ic:'bolt',cost:18,mult:1.5,tags:['attack','chain'],p:{chains:5},ign:.4,anim:'cast',d:'Düşmandan düşmana sıçrayan alev zinciri.'},
 s_kiyamet:{n:'Ocak Kıyameti',lvl:30,el:'fire',a:'ground',ic:'ground',cost:40,cd:12,mult:7,tags:['attack','area'],p:{r:4.2,delay:1.1,meteor:1,haz:1},ign:.6,anim:'cast',d:'Gökten dev bir kor kütlesi indirir.'},
 // Fırtına Cadısı
 c_kivilcim:{n:'Kıvılcım Oku',lvl:1,el:'light',a:'proj',ic:'bolt',cost:0,gen:3,mult:.95,tags:['spell','projectile'],p:{kind:'bolt',spd:18,n:1,life:.9},shk:.25,anim:'cast',d:'Hızlı bir şimşek oku. Mana üretir.'},
 c_atestopu:{n:'Ateş Topu',lvl:1,el:'fire',a:'proj',ic:'fire',cost:9,mult:1.5,tags:['spell','projectile','area'],p:{kind:'fireball',spd:14,expl:1.6},ign:.25,anim:'cast',d:'Basılı tut, bırakınca fırlat: şarj arttıkça sert vurur. Tek dokunuş kibrit çakar, asan 25 sn meşale olur.'},
 c_buzhalka:{n:'Buz Halkası',lvl:2,el:'cold',a:'circle',ic:'circle',cost:14,cd:3,mult:1.1,tags:['spell','area'],p:{r:3.7},frz:2,anim:'cast',d:'Etrafında donduran bir buz dalgası.'},
 c_zincir:{n:'Zincir Şimşek',lvl:3,el:'light',a:'chain',ic:'bolt',cost:11,mult:1.15,tags:['spell','chain'],p:{chains:4},shk:.3,anim:'cast',d:'Düşmandan düşmana sıçrayan şimşek.'},
 c_buzmizrak:{n:'Buz Mızrağı',lvl:4,el:'cold',a:'proj',ic:'ice',cost:12,mult:1.8,tags:['spell','projectile'],p:{kind:'ice',spd:20,pierce:3},frz:1.6,anim:'cast',d:'Düşmanları delip donduran buz mızrağı.'},
 c_alevduvar:{n:'Alev Duvarı',lvl:6,el:'fire',a:'wall',ic:'wall',cost:18,cd:4,mult:.7,tags:['spell','area','dot'],p:{n:5,t:4},ign:.4,anim:'cast',d:'Hedefin önüne yanan bir duvar diker.'},
 c_isin:{n:'Işınlanma',lvl:8,el:'cold',a:'dash',ic:'dash',cost:12,cd:3.5,mult:.9,tags:['spell','area'],p:{dist:7,blink:1,nova:2.4},frz:1.5,anim:'cast',d:'Işınlanır; geldiği yerde buz patlar.'},
 c_kar:{n:'Kar Fırtınası',lvl:10,el:'cold',a:'rain',ic:'rain',cost:26,cd:6,mult:.55,tags:['spell','area'],p:{n:14,r:3.5,sr:1.3,dur:3,vis:'ice'},frz:1.4,anim:'cast',d:'Hedef bölgeye buz parçaları yağdırır.'},
 c_yorunge:{n:'Yörünge Küreleri',lvl:12,el:'light',a:'orbit',ic:'orbit',cost:20,cd:8,mult:.8,tags:['spell'],p:{n:3,dur:7,r:1.8,kind:'bolt'},shk:.3,anim:'cast',d:'Etrafında dönen şimşek küreleri çağırır.'},
 c_goktasi:{n:'Göktaşı',lvl:14,el:'fire',a:'ground',ic:'ground',cost:26,cd:6,mult:4.4,tags:['spell','area'],p:{r:2.4,delay:.9,meteor:1,haz:1},ign:.5,anim:'cast',d:'Gecikmeli, yıkıcı bir göktaşı.'},
 c_ejder:{n:'Ejder Nefesi',lvl:16,el:'fire',a:'cone',ic:'cone',cost:18,mult:1.7,tags:['spell','area'],p:{r:5,arc:1.1},ign:.5,anim:'cast',d:'Önüne yakıcı bir alev konisi püskürtür.'},
 c_buzkalkan:{n:'Buz Kalkanı',lvl:18,el:'cold',a:'buff',ic:'buff',cost:25,cd:16,tags:['spell'],p:{key:'buzk',dur:8,r:3},anim:'cast',d:'Maks. canının %30\'u kadar buz kalkanı; yakındakileri dondurur.'},
 c_tesla:{n:'Fırtına Kulesi',lvl:20,el:'light',a:'totem',ic:'totem',cost:24,cd:10,mult:.9,tags:['spell','totem','chain'],p:{kind:'chain',dur:9,rate:.8},shk:.3,anim:'cast',d:'Yakındakilere şimşek atan bir kule diker.'},
 c_yildirim:{n:'Yıldırım Fırtınası',lvl:23,el:'light',a:'rain',ic:'rain',cost:30,cd:7,mult:1.1,tags:['spell','area'],p:{n:10,r:4,sr:1.2,dur:2.5,vis:'bolt'},shk:.4,anim:'cast',d:'Gökten şimşekler indirir.'},
 c_atesyag:{n:'Ateş Yağmuru',lvl:26,el:'fire',a:'rain',ic:'rain',cost:32,cd:8,mult:1.2,tags:['spell','area'],p:{n:12,r:4,sr:1.5,dur:3,vis:'fire'},ign:.4,anim:'cast',d:'Bölgeyi alev yağmuruna boğar.'},
 c_sifir:{n:'Mutlak Sıfır',lvl:30,el:'cold',a:'circle',ic:'circle',cost:45,cd:12,mult:4.5,tags:['spell','area'],p:{r:6},frz:5,anim:'cast',d:'Etraftaki her şeyi anında donduran dev patlama.'},
 // Gölge Avcısı
 a_hizli:{n:'Hızlı Ok',lvl:1,el:'phys',a:'proj',ic:'arrow',cost:0,gen:4,mult:1.0,tags:['attack','projectile'],p:{kind:'arrow',spd:24,n:1,life:.8},anim:'shoot',d:'Seri bir ok. Odak üretir.'},
 a_coklu:{n:'Çoklu Atış',lvl:1,el:'phys',a:'proj',ic:'arrow',cost:12,mult:.85,tags:['attack','projectile'],p:{kind:'arrow',spd:22,n:5,spread:.16},anim:'shoot',d:'Yelpaze şeklinde beş ok.'},
 a_bicak:{n:'Bıçak Savurma',lvl:2,el:'phys',a:'arc',ic:'arc',cost:0,gen:5,mult:.75,tags:['attack','melee','area'],p:{r:1.9,arc:2.2,hits:2},anim:'swing',d:'Hançerle iki hızlı kesik.'},
 a_geri:{n:'Geri Takla Atışı',lvl:3,el:'phys',a:'dash',ic:'dash',cost:10,cd:3,mult:.9,tags:['attack','projectile'],p:{dist:5,back:1,volley:4},anim:'shoot',d:'Geriye takla atar, havadayken ok yağdırır.'},
 a_yagmur:{n:'Ok Yağmuru',lvl:4,el:'phys',a:'rain',ic:'rain',cost:20,cd:5,mult:.6,tags:['attack','area'],p:{n:16,r:3.2,sr:1,dur:1.6,vis:'arrow'},anim:'shoot',d:'Hedef bölgeye ok yağdırır.'},
 a_patlayici:{n:'Patlayıcı Ok',lvl:6,el:'fire',a:'proj',ic:'fire',cost:13,mult:1.5,tags:['attack','projectile','area'],p:{kind:'arrowf',spd:20,expl:1.9},ign:.3,anim:'shoot',d:'Çarpınca patlayan bir ok.'},
 a_tuzak:{n:'Diken Tuzağı',lvl:8,el:'phys',a:'trap',ic:'trap',cost:14,cd:2,mult:2.4,tags:['trap','area'],p:{r:2.2},anim:'cast',d:'Biri yaklaşınca patlayan tuzak kurar.'},
 a_golge:{n:'Gölge Adımı',lvl:10,el:'phys',a:'dash',ic:'dash',cost:14,cd:4,mult:1.6,tags:['attack','melee'],p:{dist:7,w:1.4},crit:15,anim:'swing',d:'Gölgeye karışıp düşmanların arasından keserek geçer.'},
 a_buzoku:{n:'Buz Oku',lvl:12,el:'cold',a:'proj',ic:'ice',cost:12,mult:1.7,tags:['attack','projectile'],p:{kind:'arrowi',spd:24,pierce:4},frz:1.8,anim:'shoot',d:'Delip geçen, donduran ok.'},
 a_dans:{n:'Bıçak Dansı',lvl:14,el:'phys',a:'orbit',ic:'orbit',cost:22,cd:8,mult:.7,tags:['attack'],p:{n:4,dur:7,r:1.7,kind:'blade'},anim:'cast',d:'Etrafında dönen bıçaklar.'},
 a_duman:{n:'Duman Bombası',lvl:16,el:'phys',a:'ground',ic:'ground',cost:18,cd:7,mult:.35,tags:['attack','area','dot'],p:{r:3,delay:.15,cloud:1,haz:1},vuln:1,anim:'cast',d:'Zehirli duman; içindekiler savunmasız kalır.'},
 a_isaret:{n:'Avcı İşareti',lvl:18,el:'phys',a:'curse',ic:'curse',cost:15,cd:6,tags:['curse','area'],p:{r:3.2,dur:8},anim:'cast',d:'İşaretli düşmanlar %25 daha fazla hasar alır.'},
 a_balista:{n:'Balista Tareti',lvl:20,el:'phys',a:'totem',ic:'totem',cost:24,cd:10,mult:.9,tags:['attack','totem','projectile'],p:{kind:'arrow',dur:9,rate:.45},anim:'cast',d:'Yakındakileri oka tutan bir taret.'},
 a_yildirim:{n:'Yıldırım Oku',lvl:23,el:'light',a:'chain',ic:'bolt',cost:15,mult:1.3,tags:['attack','projectile','chain'],p:{chains:5},shk:.35,anim:'shoot',d:'Düşmandan düşmana sıçrayan şimşekli ok.'},
 a_delici:{n:'Delici Atış',lvl:26,el:'phys',a:'proj',ic:'spear',cost:20,cd:2,mult:3.6,tags:['attack','projectile'],p:{kind:'arrowbig',spd:30,pierce:99,life:.7},crit:10,anim:'shoot',d:'Her şeyi delen ağır bir atış.'},
 a_olum:{n:'Ölüm Yağmuru',lvl:30,el:'phys',a:'rain',ic:'rain',cost:38,cd:10,mult:1.1,tags:['attack','area'],p:{n:30,r:5,sr:1.2,dur:2.5,vis:'arrow'},anim:'shoot',d:'Gökyüzünü kararttan bir ok seli.'},
 // Kan Rahibi
 r_kesik:{n:'Kemik Kesik',lvl:1,el:'phys',a:'arc',ic:'arc',cost:0,gen:5,mult:1.0,tags:['attack','melee','area'],p:{r:2.7,arc:2.6},anim:'swing',d:'Tırpanla geniş bir kesik. Ruh üretir.'},
 r_mizrak:{n:'Kemik Mızrağı',lvl:1,el:'phys',a:'proj',ic:'spear',cost:11,mult:1.85,tags:['spell','projectile'],p:{kind:'spear',spd:22,pierce:99,life:.85},crit:10,anim:'cast',d:'Her şeyi delip geçen kemik.'},
 r_iskelet:{n:'İskelet Çağır',lvl:2,el:'phys',a:'summon',ic:'summon',cost:16,cd:1,tags:['minion','spell'],p:{kind:'skelW',n:2,max:4},anim:'cast',d:'İki iskelet savaşçı uyandırır (en fazla 4).'},
 r_ceset:{n:'Ceset Patlatma',lvl:3,el:'phys',a:'corpse',ic:'corpse',cost:12,mult:1,tags:['spell','area'],p:{r:2.6,n:3},anim:'cast',d:'Yakındaki cesetleri patlatır.'},
 r_kangolu:{n:'Kan Gölü',lvl:4,el:'phys',a:'ground',ic:'ground',cost:18,cd:5,mult:.5,tags:['spell','area','dot'],p:{r:2.6,delay:.2,blood:1,haz:1},leech:.02,anim:'cast',d:'İçindekileri eriten bir kan gölü.'},
 r_kemikzirh:{n:'Kemik Zırhı',lvl:6,el:'phys',a:'buff',ic:'buff',cost:20,cd:14,tags:['spell'],p:{key:'kemikz',dur:8},anim:'cast',d:'Maks. canının %25\'i kadar kemik kalkanı.'},
 r_curume:{n:'Çürüme Laneti',lvl:8,el:'cold',a:'curse',ic:'curse',cost:14,cd:6,tags:['curse','area'],p:{r:3.4,dur:8,slow:1},anim:'cast',d:'Lanetliler yavaşlar ve %25 daha fazla hasar alır.'},
 r_dalga:{n:'Kan Dalgası',lvl:10,el:'phys',a:'circle',ic:'circle',cost:20,cd:4,mult:1.8,tags:['spell','area'],p:{r:3.8},leech:.03,anim:'cast',d:'Can emen bir kan halkası patlatır.'},
 r_buyucu:{n:'İskelet Büyücü',lvl:12,el:'cold',a:'summon',ic:'summon',cost:20,cd:1,tags:['minion','spell'],p:{kind:'skelM',n:2,max:4},anim:'cast',d:'Buz atan iki iskelet büyücü.'},
 r_hapis:{n:'Kemik Hapishanesi',lvl:14,el:'phys',a:'wall',ic:'wall',cost:20,cd:6,mult:1.2,tags:['spell','area'],p:{n:10,t:3,ring:3},anim:'cast',d:'Hedefin etrafında kemik dikenlerden halka.'},
 r_kanmizrak:{n:'Kan Mızrakları',lvl:16,el:'phys',a:'proj',ic:'spear',cost:18,mult:1.4,tags:['spell','projectile'],p:{kind:'spear',spd:20,n:3,spread:.2,pierce:2},leech:.02,anim:'cast',d:'Üç kanlı mızrak fırlatır.'},
 r_firtina:{n:'Kemik Fırtınası',lvl:18,el:'phys',a:'orbit',ic:'orbit',cost:22,cd:8,mult:.8,tags:['spell'],p:{n:6,dur:6,r:2,kind:'bone'},anim:'cast',d:'Etrafında kemik parçaları döner.'},
 r_golem:{n:'Kan Golemi',lvl:20,el:'phys',a:'summon',ic:'summon',cost:30,cd:10,tags:['minion','spell'],p:{kind:'golem',n:1,max:1},anim:'cast',d:'Dev bir kan golemi çağırır.'},
 r_hasat:{n:'Ruh Hasadı',lvl:23,el:'cold',a:'cone',ic:'cone',cost:18,mult:2,tags:['spell','area'],p:{r:4.2,arc:2.2},frz:1.5,anim:'swing',d:'Tırpanla ruhları biçen soğuk bir savuruş.'},
 r_hale:{n:'Ölüm Halesi',lvl:26,el:'cold',a:'circle',ic:'circle',cost:30,cd:6,mult:3,tags:['spell','area'],p:{r:5},anim:'cast',d:'Ölümün soğuk halesini salar.'},
 r_can:{n:'Kıyamet Çanı',lvl:30,el:'cold',a:'ground',ic:'ground',cost:40,cd:12,mult:6,tags:['spell','area'],p:{r:4.5,delay:1,bell:1},frz:3,anim:'cast',d:'Gökten bir çan iner; çaldığında her şey donar.'},
 // Demir Arbaletçi
 b_atis:{n:'Cıvata Atışı',lvl:1,el:'phys',a:'proj',ic:'arrow',cost:0,gen:5,mult:1.15,tags:['attack','projectile'],p:{kind:'arrowbig',spd:28,n:1,life:.75,pierce:1},anim:'xfire',d:'Ağır bir arbalet cıvatası; ilk hedefi deler. Barut üretir.'},
 b_sacma:{n:'Saçma Atış',lvl:1,el:'phys',a:'cone',ic:'cone',cost:12,mult:1.6,tags:['attack','area'],p:{r:4.6,arc:1.05},stun:2,anim:'xblast',d:'Yakın mesafeye demir saçma püskürtür, geri teper.'},
 b_bomba:{n:'Barut Bombası',lvl:2,el:'fire',a:'ground',ic:'ground',cost:16,cd:3,mult:2.6,tags:['attack','area'],p:{r:2.8,delay:.55},ign:.4,anim:'lob',d:'Fitilli bir bomba fırlatır; patlayınca alevler saçar.'},
 b_takla:{n:'Geri Sıçrama',lvl:3,el:'phys',a:'dash',ic:'dash',cost:10,cd:3,mult:1,tags:['attack','projectile'],p:{dist:5.5,back:1,volley:3},anim:'kickflip',d:'Tekmeyle iter, geriye sıçrar ve havada üç cıvata atar.'},
 b_harpun:{n:'Zıpkın',lvl:4,el:'phys',a:'proj',ic:'spear',cost:14,cd:2,mult:2.8,tags:['attack','projectile'],p:{kind:'arrowbig',spd:26,pierce:99,life:.8},stun:4,anim:'xheavy',d:'Zincirli zıpkın; yolundaki her şeyi deler ve sarsar.'},
 b_tuzak:{n:'Kıskaç Tuzağı',lvl:6,el:'phys',a:'trap',ic:'trap',cost:14,cd:2,mult:2.6,tags:['trap','area'],p:{r:2.3},stun:3,anim:'toss',d:'Üzerine basanı ezen demir kıskaç.'},
 b_taret:{n:'Arbalet Tareti',lvl:8,el:'phys',a:'totem',ic:'totem',cost:24,cd:10,mult:1,tags:['attack','totem','projectile'],p:{kind:'arrow',dur:10,rate:.4},anim:'deploy',d:'Yere çakılan, otomatik ateş eden bir arbalet.'},
 b_yagmur:{n:'Cıvata Yağmuru',lvl:10,el:'phys',a:'rain',ic:'rain',cost:20,cd:5,mult:.7,tags:['attack','area'],p:{n:14,r:3.2,sr:1,dur:1.4,vis:'arrow'},anim:'xup',d:'Havaya ateşlenen cıvatalar hedefe çivi gibi yağar.'},
 b_zincir:{n:'Zincirli Gülle',lvl:12,el:'phys',a:'chain',ic:'bolt',cost:15,mult:1.35,tags:['attack','projectile','chain'],p:{chains:4},stun:2,anim:'xswing',d:'Düşmandan düşmana sekip kemik kıran zincirli gülle.'},
 b_isaret:{n:'Sökücü İşaret',lvl:14,el:'phys',a:'curse',ic:'curse',cost:14,cd:6,tags:['curse','area'],p:{r:3.4,dur:8},anim:'point',d:'İşaretli düşmanların zırhı sökülür; %25 daha fazla hasar alırlar.'},
 b_havan:{n:'Havan Atışı',lvl:16,el:'fire',a:'ground',ic:'ground',cost:26,cd:7,mult:4.4,tags:['attack','area'],p:{r:3.8,delay:1,meteor:1,haz:1},ign:.5,anim:'mortar',d:'Gökyüzüne bir gülle atar; düştüğü yer kraterleşir.'},
 b_barut:{n:'Barut Ateşi',lvl:18,el:'fire',a:'buff',ic:'buff',cost:15,cd:14,tags:['warcry'],p:{key:'barut',dur:7,r:4},anim:'reload',d:'7 sn %35 saldırı hızı ve %20 daha fazla ateş hasarı.'},
 b_alev:{n:'Alev Püskürtücü',lvl:20,el:'fire',a:'cone',ic:'fire',cost:14,mult:1.7,tags:['attack','area'],p:{r:4.4,arc:.9},ign:.6,anim:'xsweep',d:'Arbaletin altındaki hazneden alev püskürtür.'},
 b_yildirim:{n:'Şimşek Cıvatası',lvl:23,el:'light',a:'chain',ic:'bolt',cost:16,mult:1.5,tags:['attack','projectile','chain'],p:{chains:6},shk:.45,anim:'xcharge',d:'Bakır uçlu cıvata; şimşeği düşmandan düşmana taşır.'},
 b_kiyamet:{n:'Demir Fırtına',lvl:30,el:'fire',a:'rain',ic:'rain',cost:40,cd:10,mult:1.3,tags:['attack','area'],p:{n:34,r:5,sr:1.3,dur:2.6,vis:'arrow'},ign:.3,anim:'barrage',d:'Durmaksızın ateş eden arbalet bir alanı demir ve aleve boğar.'}
};
const CLASSES={
 sovalye:{n:'Pas Şövalyesi',res:'Öfke',rc:'#ff6a2a',d:'Ağır zırhlı yakın dövüşçü. Öfkeyle beslenir; ezer, yakar, sarsar.',look:{col:0x4a4a52,skin:0xc89a78,cloak:0x6a1a10,pads:0x8a8a92,helm:0x6a6a72},wpn:['sword','axe','mace','great'],start:'Kül Kılıcı',base:{life:30,armor:25},rage:1,tree:0,
  sk:Object.keys(SKILLS).filter(k=>k.startsWith('s_')&&k!=='s_kanli'),load:['s_yarma','s_ezici',null,null,null],stars:{dmg:3,def:5,spd:2,diff:1}},
 cadi:{n:'Fırtına Cadısı',res:'Mana',rc:'#4a8aff',d:'Kırılgan ama yıkıcı. Buz, ateş ve şimşekle alanları siler.',look:{col:0x24305a,skin:0xd8b090,cloak:0x18264a,hood:0x24305a},wpn:['staff','wand','orb'],start:'Fırtına Değneği',base:{mana:25,es:15},tree:1,
  sk:Object.keys(SKILLS).filter(k=>k.startsWith('c_')&&k!=='c_atesyag'),load:['c_kivilcim','c_atestopu',null,null,null],stars:{dmg:5,def:1,spd:3,diff:3}},
 avci:{n:'Gölge Avcısı',res:'Odak',rc:'#9fe07a',d:'Hızlı ve ölümcül nişancı. Ok yağdırır, tuzak kurar, gölgede kaybolur.',look:{col:0x3a3424,skin:0xc89a78,cloak:0x26301e,hood:0x2e2a1e},wpn:['bow','dagger'],start:'Kuzgun Yayı',base:{eva:30,move:5},tree:2,
  sk:Object.keys(SKILLS).filter(k=>k.startsWith('a_')&&k!=='a_golge'),load:['a_hizli','a_coklu',null,null,null],stars:{dmg:4,def:2,spd:5,diff:2}},
 rahip:{n:'Kan Rahibi',res:'Ruh',rc:'#d04a7a',d:'Ölüleri uyandırır, kanla büyü yapar. Ordusunun arkasından savaşır.',look:{col:0x3a1018,skin:0xb8a8a0,cloak:0x4a0a12,hood:0x2a0a10,pads:0xd8ccb0},wpn:['scythe','wand','staff'],start:'Ölüm Tırpanı',base:{life:15,mana:10},tree:3,
  sk:Object.keys(SKILLS).filter(k=>k.startsWith('r_')&&k!=='r_hale'),load:['r_kesik','r_iskelet',null,null,null],stars:{dmg:3,def:3,spd:2,diff:2}},
 arbalet:{n:'Demir Arbaletçi',res:'Barut',rc:'#e0b050',d:'Ağır arbaletli, barut kokan bir kuşatma askeri. Deler, patlatır, geri teper.',look:{col:0x4a3a2a,skin:0xc89a78,cloak:0x3a2a14,pads:0x6a5a4a,helm:0x5a4a3a},wpn:['xbow'],start:'Ağır Arbalet',base:{armor:15,eva:15,life:10},rage:0,tree:4,
  sk:Object.keys(SKILLS).filter(k=>k.startsWith('b_')),load:['b_atis','b_sacma',null,null,null],stars:{dmg:4,def:3,spd:3,diff:2}}
};
const CLOAKS=[null,0x1a1a1e,0x5a4a1a,0x1a4a4a,0x5a1a4a];
BASES.weapon=[
 {n:'Kül Kılıcı',m:'sword',cls:'sovalye',imp:{physFlat:[4,7]}},{n:'Savaş Baltası',m:'axe',cls:'sovalye',imp:{physFlat:[5,9],aspd:[-5,-5]}},
 {n:'Mezar Gürzü',m:'mace',cls:'sovalye',imp:{physFlat:[5,9],stunP:[25,25]}},{n:'İki Elli Kılıç',m:'great',cls:'sovalye',imp:{physFlat:[7,12],aspd:[-8,-8]}},
 {n:'Kül Asası',m:'staff',cls:'cadi',imp:{physFlat:[2,4],spellP:[18,28]}},{n:'Fırtına Değneği',m:'wand',cls:'cadi',imp:{spellP:[20,30],cspd:[6,6]}},{n:'Kristal Küre',m:'orb',cls:'cadi',imp:{spellP:[12,18],mana:[15,25]}},
 {n:'Kuzgun Yayı',m:'bow',cls:'avci',imp:{physFlat:[4,8]}},{n:'Uzun Yay',m:'bow',cls:'avci',imp:{physFlat:[5,10],crit:[2,2]}},{n:'Kıvrık Hançer',m:'dagger',cls:'avci',imp:{physFlat:[3,6],crit:[4,4]}},
 {n:'Ağır Arbalet',m:'xbow',cls:'arbalet',imp:{physFlat:[6,10],aspd:[-5,-5]}},{n:'Çifte Arbalet',m:'xbow',cls:'arbalet',imp:{physFlat:[4,8],aspd:[6,6]}},{n:'Kuşatma Arbaleti',m:'xbow',cls:'arbalet',imp:{physFlat:[8,13],stunP:[30,30],aspd:[-10,-10]}},
 {n:'Ölüm Tırpanı',m:'scythe',cls:'rahip',imp:{physFlat:[4,8],spellP:[10,15]}},{n:'Kemik Değnek',m:'wand',cls:'rahip',imp:{spellP:[20,30],minionP:[15,25]}},{n:'Kurukafa Asası',m:'staff',cls:'rahip',imp:{spellP:[15,22],minionP:[20,30]}}
];
AFF.push({k:'minionP',t:'Minyonlar %{v} artırılmış hasar verir',a:10,b:25,p:1,w:4,sl:['weapon','amulet','helm','ring'],adj:'Efendi'});AFFK.minionP=AFF[AFF.length-1];
Object.assign(SPT,{minionLife:'Minyonlar %{v} artırılmış cana sahip',minionMax:'+{v} maksimum minyon',selfLess:'Kendi hasarın %{v} azalır',vsVuln:'Savunmasız düşmanlara %{v} daha fazla hasar',manaP:'%{v} artırılmış maksimum mana'});
for(const u of UNI){if(u.id==='hasat')u.base='Savaş Baltası';if(u.id==='agiz')u.base='Kurukafa Asası';}
UNI.push({id:'kartal',slot:'weapon',base:'Uzun Yay',name:'Kartalın Son Sözü',mods:{physFlat:9,physP:45,crit:4,extraProj:1},fl:'Düştüğü yerde rüzgâr da durdu.'},
 {id:'kuyu',slot:'weapon',base:'Kristal Küre',name:'Dipsiz Kuyu',mods:{spellP:55,mana:40,coldP:30,cdr:10},fl:'Bakarsan, o da sana bakar.'});
const SUPP={
 multi:{n:'Çoklu Mermi',req:['projectile'],d:'+2 mermi, %20 daha az hasar',f:s=>{s.proj+=2;s.more*=.8;}},
 pierce:{n:'Delme',req:['projectile'],d:'Mermiler +3 düşmanı deler',f:s=>{s.pierce+=3;}},
 bounce:{n:'Sekme',req:['projectile','chain'],d:'Mermiler 1 kez seker; zincir +2',f:s=>{s.bounce+=1;s.chains+=2;}},
 area:{n:'Geniş Alan',req:['area','totem'],d:'%40 daha geniş alan, %10 daha fazla bedel',f:s=>{s.area*=1.4;s.cost*=1.1;}},
 addfire:{n:'Ateş Eki',req:[],d:'Hasarın %30\'u kadar ek ateş, +%20 tutuşturma',f:s=>{s.extra.fire+=.3;s.ign+=.2;}},
 addcold:{n:'Buz Eki',req:[],d:'Hasarın %30\'u kadar ek soğuk, %50 donma birikimi',f:s=>{s.extra.cold+=.3;s.frz*=1.5;}},
 addlight:{n:'Şimşek Eki',req:[],d:'Hasarın %30\'u kadar ek yıldırım, +%25 şok',f:s=>{s.extra.light+=.3;s.shk+=.25;}},
 crush:{n:'Ezici',req:[],d:'%80 sersemletme birikimi; vuruşlar savunmasız bırakır',f:s=>{s.stun*=1.8;s.vuln=1;}},
 fast:{n:'Hızlı Kullanım',req:[],d:'%25 daha hızlı kullanım, %10 daha fazla bedel',f:s=>{s.speed*=1.25;s.cost*=1.1;}},
 leech:{n:'Can Emme',req:[],d:'Hasarın %2\'si can olarak emilir',f:s=>{s.leech+=.02;}},
 brutal:{n:'Kontrollü Yıkım',req:[],d:'%30 daha fazla hasar, kritik şansı yarıya iner',f:s=>{s.more*=1.3;s.critHalf=1;}},
 echo:{n:'Yankı',req:['spell'],d:'Büyü kısa süre sonra %30 daha az hasarla tekrarlanır, %30 daha fazla bedel',f:s=>{s.echo=1;s.cost*=1.3;}},
 horde:{n:'Sürü',req:['minion'],d:'+2 maksimum minyon, minyonlar %15 daha az hasar',f:s=>{s.minMax+=2;s.more*=.85;}},
 duration:{n:'Uzun Ömür',req:['totem','orbit','dot','curse'],d:'%50 daha uzun süre',f:s=>{s.dur*=1.5;}}
};

/* ---------- materials / mounts ---------- */
const MATS={demir:{n:'Demir Parçası',c:'#c0c0c8'},ruh:{n:'Ruh Tozu',c:'#8fb0ff'},kor:{n:'Kor Özü',c:'#ff8a24'},sir:{n:'Kadim Sır',c:'#d4a35a'}};
const MOUNTS={at:{n:'Kömürcü Atı',spd:40,col:0x4a3426,eye:0xff9a40,cost:{gold:1800,demir:30},d:'Sağlam, sadık, sıradan.'},
 kurt:{n:'Kemik Kurdu',spd:55,col:0xcfc3a8,eye:0x7cf2e6,cost:{gold:4500,demir:40,ruh:15},d:'Ölü ama hızlı.'},
 aygir:{n:'Gölge Aygırı',spd:70,col:0x1a1420,eye:0xff4060,cost:{gold:9000,ruh:25,kor:6},d:'Ardında kor izi bırakır.'}};

/* ---------- passive tree: 5 class starts ---------- */
const ARMS=[
 {ang:-Math.PI*3/4,col:'#e05a3a',small:[{life:10},{physP:6},{armor:20},{stunP:12},{lifeP:3},{fireP:6}],
  no:[{n:'Ayı Gücü',st:{lifeP:10,physP:15}},{n:'Ezici Darbe',st:{stunP:40,physP:12}},{n:'Taş Deri',st:{armP:30,regen:2}},{n:'Savaş Narası',st:{aspd:8,physFlat:4}},{n:'Kor Yürek',st:{fireP:25,ignite:10}},{n:'Demir Bilek',st:{physP:20,critM:15}}],
  key:{n:'Kan Büyüsü',st:{bloodMagic:1,lifeP:20},d:'Beceriler mana yerine can harcar. %20 artırılmış maksimum can.'}},
 {ang:-Math.PI/4,col:'#5a8ae0',small:[{es:10},{spellP:6},{mana:10},{cspd:3},{coldP:6},{lightP:6}],
  no:[{n:'Ocak Bilgeliği',st:{fireP:25,ignite:10}},{n:'Fırtına Gözü',st:{lightP:25,shock:10}},{n:'Kış Kalbi',st:{coldP:25,freezeP:30}},{n:'Işık Örtüsü',st:{esP:25,cspd:6}},{n:'Derin Kuyu',st:{manaP:25,manaRegen:30}},{n:'Büyü Ustası',st:{spellP:25,areaP:10}}],
  key:{n:'Ruh Kalkanı',st:{soulShield:1},d:'Maksimum canının %40\'ı kadar enerji kalkanı kazanırsın. Can yenilenmesi durur.'}},
 {ang:Math.PI/4,col:'#5ad06a',small:[{eva:20},{aspd:3},{crit:.6},{move:2},{critM:8},{physP:5}],
  no:[{n:'Akrep Kuyruğu',st:{crit:3,critM:30}},{n:'Rüzgâr Dansı',st:{move:6,evaP:30}},{n:'Avcı Gözü',st:{luck:25,aspd:6}},{n:'Zehirli Bıçak',st:{leech:1,physP:12}},{n:'Keskin Nişan',st:{physP:20,crit:2}},{n:'Gölge Ruhu',st:{evaP:25,cdr:6}}],
  key:{n:'Cam Top',st:{glass:1},d:'%40 daha fazla hasar verirsin. Maksimum canın %30 azalır.'}},
 {ang:Math.PI*3/4,col:'#c04a8a',small:[{minionP:8},{life:8},{spellP:5},{leech:.3},{mana:8},{minionLife:8}],
  no:[{n:'Mezar Lordu',st:{minionP:30,minionLife:20}},{n:'Kan Bağı',st:{leech:1.5,lifeP:8}},{n:'Kemik Kalesi',st:{armor:60,es:30}},{n:'Ruh Pazarı',st:{spellP:20,mana:20}},{n:'Çürüme',st:{vsVuln:15,areaP:10}},{n:'Ölüm Dokunuşu',st:{critM:25,coldP:20}}],
  key:{n:'Ölüler Ordusu',st:{minionP:40,minionMax:2,selfLess:20},d:'Minyonlar %40 daha fazla hasar verir, +2 maksimum minyon. Kendi hasarın %20 azalır.'}},
 {ang:0,col:'#e0b050',small:[{physFlat:2},{fireP:6},{armor:15},{aspd:3},{physP:5},{stunP:10}],
  no:[{n:'Barut Kokusu',st:{fireP:25,areaP:10}},{n:'Ağır Mekanizma',st:{physP:22,stunP:30}},{n:'Kuşatma Zırhı',st:{armP:30,lifeP:6}},{n:'Hızlı Kurgu',st:{aspd:10,cdr:4}},{n:'Delici Uç',st:{critM:25,physFlat:4}},{n:'Kıvılcım Çakmağı',st:{ignite:15,fireP:15}}],
  key:{n:'Patlayıcı Cephane',st:{explAll:1,physP:10},d:'Mermi vuruşların küçük bir patlama yaratır. %10 artırılmış fiziksel hasar.'}}
];
{const n=ARMS.length;ARMS.forEach((A,i)=>{A.ang=-Math.PI*3/4+i*2*Math.PI/n;});}
function genTree(){
 const N=[];const add=(x,y,t,st,name,arm)=>{N.push({id:N.length,x,y,t,st:st||{},name,ln:[],arm});return N.length-1;};
 const link=(a,b)=>{if(a!==b&&!N[a].ln.includes(b)){N[a].ln.push(b);N[b].ln.push(a);}};
 const starts=[],ringA=[],ringB=[];
 ARMS.forEach((A,ai)=>{const dx=Math.cos(A.ang),dy=Math.sin(A.ang),px=-dy,py=dx;const S=add(dx*90,dy*90,'c',{},CLASSES[Object.keys(CLASSES)[ai]].n,ai);starts.push(S);let prev=S,ni=0;
  for(let i=1;i<=11;i++){const rr=90+i*52;const id=add(dx*rr,dy*rr,'s',A.small[(i-1)%6],null,ai);link(prev,id);prev=id;if(i===3)ringA[ai]=id;if(i===8)ringB[ai]=id;
   if(i===2||i===5||i===9){[-1,1].forEach(sd=>{let p2=id;for(let j=1;j<=3;j++){const isN=j===3,o=A.no[ni%6];const id2=add(dx*(rr+j*10)+px*sd*j*42,dy*(rr+j*10)+py*sd*j*42,isN?'n':'s',isN?o.st:A.small[(i+j)%6],isN?o.n:null,ai);link(p2,id2);p2=id2;}ni++;});}}
  const k=add(dx*(90+12.3*52),dy*(90+12.3*52),'k',A.key.st,A.key.n,ai);N[k].d=A.key.d;link(prev,k);});
 const bridge=(arr,n,st,scale)=>{const L=arr.length;for(let a=0;a<L;a++){const A=N[arr[a]],B=N[arr[(a+1)%L]];let p=arr[a];for(let j=1;j<=n;j++){const t=j/(n+1);const x=lerp(A.x,B.x,t),y=lerp(A.y,B.y,t),l=Math.hypot(x,y),tl=lerp(Math.hypot(A.x,A.y),Math.hypot(B.x,B.y),t)*scale;
   const id=add(x/l*tl,y/l*tl,'s',st[j%st.length],null,-1);link(p,id);p=id;}link(p,arr[(a+1)%L]);}};
 bridge(starts,2,[{life:6,mana:6},{allRes:4}],1);bridge(ringA,3,[{allRes:4},{life:8},{lifeP:3}],1);bridge(ringB,3,[{allRes:5},{critM:8},{spellP:5,physP:5}],1);
 return N;}
const TREE=genTree();
/* ---------- item variety ×5: tiered bases (t0–t4, unlocked by item level), extra affixes & uniques ---------- */
(function(){const T=(slot,list)=>list.forEach(([n,d,t,imp])=>BASES[slot].push(Object.assign({n,t},d?{d}:{},imp?{imp}:{})));
 BASES.helm.forEach(b=>b.t=0);BASES.armor.forEach(b=>b.t=0);BASES.gloves.forEach(b=>b.t=0);BASES.boots.forEach(b=>b.t=0);BASES.belt.forEach(b=>b.t=0);BASES.amulet.forEach(b=>b.t=0);BASES.ring.forEach(b=>b.t=0);BASES.weapon.forEach(b=>b.t=0);
 T('helm',[['Gezgin Başlığı','eva',1],['Çelik Tolga','arm',1],['Ayin Taçlığı','es',1],['Kurt Postu Başlık','eva',2],['Kül Dökme Miğfer','arm',2],['Mühürlü Başlık','es',2],['Gece Kapüşonu','eva',3],['Ejder Kemiği Miğfer','arm',3],['Yıldız Hâlesi','es',3],['Gölge Maskesi','eva',4],['Kıyamet Miğferi','arm',4],['Kül Tacı','es',4]]);
 T('armor',[['Avcı Yeleği','eva',1],['Pul Zırh','arm',1],['Ayin Cübbesi','es',1],['Kuzgun Zırhı','eva',2],['Kül Levha','arm',2],['Ruh Cübbesi','es',2],['Kılıç Dansçısı Yeleği','eva',3],['Ejder Pulu Zırh','arm',3],['Yıldız Örtüsü','es',3],['Mühür Zırhı','armes',3],['Gölge Derisi','eva',4],['Kıyamet Plakası','arm',4],['Kül Rahibi Cübbesi','es',4],['Kral Muhafız Zırhı','armes',4]]);
 T('gloves',[['Avcı Eldiveni','eva',1],['Zincir Eldiven','arm',1],['Ayin Eldiveni','es',1],['Kuzgun Pençesi','eva',2],['Kül Eldiven','arm',2],['Ruh Eldiveni','es',2],['Gece Eldiveni','eva',3],['Ejder Pençesi','arm',3],['Yıldız Eldiveni','es',3],['Gölge Parmakları','eva',4],['Örs Elleri','arm',4],['Kül Dokunuşu','es',4]]);
 T('boots',[['Avcı Çizmesi','eva',1],['Zincir Çizme','arm',1],['Ayin Pabucu','es',1],['Kuzgun Çizmesi','eva',2],['Kül Çizme','arm',2],['Ruh Pabucu','es',2],['Rüzgâr Çizmesi','eva',3],['Ejder Çizmesi','arm',3],['Yıldız Pabucu','es',3],['Gölge Adımı','eva',4],['Kıyamet Çizmesi','arm',4],['Kül Yürüyüşü','es',4]]);
 T('belt',[['Zincir Kemer','',1,{charm:[1,1],armor:[20,40]}],['Kuşak','',1,{charm:[1,1],mana:[12,22]}],['Kurt Derisi Kemer','',2,{charm:[2,2],life:[18,30]}],['Kemik Kuşak','',2,{charm:[1,1],stunP:[20,30]}],['Ejder Kemeri','',3,{charm:[2,2],life:[25,40]}],['Yıldız Kuşağı','',3,{charm:[2,2],es:[20,35]}],['Kül Kuşağı','',4,{charm:[3,3],life:[30,45]}],['Kıyamet Kemeri','',4,{charm:[2,2],allRes:[8,12]}],['Avcı Kayışı','',2,{charm:[1,1],flaskP:[15,25]}]]);
 T('amulet',[['Akik Kolye','',1,{lifeP:[4,6]}],['Kurt Dişi Kolye','',1,{critM:[10,16]}],['Lal Kolye','',1,{fireP:[10,16]}],['Buz Kristali Kolye','',2,{coldP:[12,18]}],['Şimşek Taşı Kolye','',2,{lightP:[12,18]}],['Kemik Muska','',2,{minionP:[12,20]}],['Ruh Kolyesi','',2,{spirit:[8,12]}],['Yıldız Kolye','',3,{spellP:[14,22]}],['Ejder Gözü','',3,{physP:[14,22]}],['Kül Muskası','',3,{allRes:[8,12]}],['Gölge Kolyesi','',4,{evaP:[18,26]}],['Kıyamet Muskası','',4,{lifeP:[7,10]}]]);
 T('ring',[['Gümüş Yüzük','',1,{mana:[12,20]}],['Akik Yüzük','',1,{allRes:[6,10]}],['Kurt Yüzüğü','',1,{aspd:[4,6]}],['Kuzgun Yüzüğü','',2,{crit:[1.5,2.5]}],['Lal Yüzük','',2,{fireFlat:[3,6]}],['Buz Yüzüğü','',2,{coldFlat:[3,6]}],['Fırtına Yüzüğü','',2,{lightFlat:[2,8]}],['Ruh Yüzüğü','',3,{es:[18,30]}],['Ejder Yüzüğü','',3,{physP:[10,15]}],['Yıldız Yüzüğü','',3,{cspd:[5,8]}],['Kül Mührü','',4,{life:[30,45]}],['Kıyamet Yüzüğü','',4,{critM:[18,26]}]]);
 const W=(cls,m,list)=>list.forEach(([n,t,imp])=>BASES.weapon.push({n,m,cls,t,imp}));
 W('sovalye','sword',[['Çelik Kılıç',1,{physFlat:[6,10]}],['Kül Palası',2,{physFlat:[8,13],fireP:[8,12]}],['Ejder Kılıcı',3,{physFlat:[11,17],crit:[2,2]}],['Kıyamet Kılıcı',4,{physFlat:[14,22],physP:[10,15]}]]);
 W('sovalye','axe',[['Cellat Baltası',2,{physFlat:[9,15],critM:[15,15]}],['Ejder Baltası',3,{physFlat:[12,19]}],['Kıyamet Baltası',4,{physFlat:[16,25],aspd:[-5,-5]}]]);
 W('sovalye','great',[['Kül Kıran',3,{physFlat:[14,22],stunP:[30,30]}],['Dev Kesen',4,{physFlat:[18,30],aspd:[-8,-8]}]]);
 W('cadi','staff',[['Fırtına Asası',1,{spellP:[24,34]}],['Ejder Asası',3,{spellP:[34,46],fireP:[10,15]}],['Kıyamet Asası',4,{spellP:[44,58]}]]);
 W('cadi','wand',[['Buz Değneği',2,{spellP:[26,36],coldP:[10,15]}],['Şimşek Çubuğu',3,{spellP:[30,40],lightP:[12,18]}],['Yıldız Değneği',4,{spellP:[38,50],cspd:[8,8]}]]);
 W('cadi','orb',[['Ruh Küresi',2,{spellP:[18,26],es:[20,30]}],['Kıyamet Küresi',4,{spellP:[30,40],mana:[30,45]}]]);
 W('avci','bow',[['Kemik Yay',1,{physFlat:[6,11]}],['Kuzgun Kanadı',2,{physFlat:[8,14],crit:[2,2]}],['Fırtına Yayı',3,{physFlat:[10,18],lightFlat:[2,10]}],['Gölge Yayı',4,{physFlat:[14,24],critM:[20,20]}]]);
 W('avci','dagger',[['Zehir Dişi',2,{physFlat:[6,11],crit:[5,5]}],['Gölge Hançeri',3,{physFlat:[9,15],crit:[6,6]}],['Kıyamet Dişi',4,{physFlat:[12,19],critM:[25,25]}]]);
 W('rahip','scythe',[['Ruh Tırpanı',2,{physFlat:[7,12],spellP:[14,20]}],['Kıyamet Tırpanı',4,{physFlat:[12,20],spellP:[20,28]}]]);
 W('rahip','staff',[['Kemik Asa',2,{spellP:[20,28],minionP:[24,34]}],['Mezar Lordu Asası',3,{spellP:[26,36],minionP:[30,42]}],['Kül Ölüm Asası',4,{spellP:[32,44],minionP:[36,50]}]]);
 W('rahip','wand',[['Kan Değneği',3,{spellP:[30,42],leech:[1,1]}]]);
 W('arbalet','xbow',[['Demir Arbalet',1,{physFlat:[8,13]}],['Kül Arbaleti',2,{physFlat:[10,16],fireP:[10,15]}],['Tekrarlı Arbalet',3,{physFlat:[10,17],aspd:[10,10]}],['Ejder Arbaleti',3,{physFlat:[13,21],stunP:[30,30]}],['Kıyamet Arbaleti',4,{physFlat:[17,28],critM:[20,20]}]]);
 AFF.push(
  {k:'rollDist',t:'Takla %{v} daha uzağa gider',a:10,b:25,w:3,sl:['boots'],adj:'Çevik'},
  {k:'rollDmg',t:'Takladan sonra %{v} daha fazla hasar',a:15,b:35,w:3,sl:['boots','gloves'],adj:'Pusu'},
  {k:'extraProj',t:'+{v} mermi',a:1,b:1,w:1,sl:['weapon','helm'],adj:'Çatallı'},
  {k:'chainsPlus',t:'Zincirler +{v} kez sıçrar',a:1,b:2,w:2,sl:['weapon','gloves','ring'],adj:'Sıçrayan'},
  {k:'vsVuln',t:'Savunmasız düşmanlara %{v} daha fazla hasar',a:10,b:25,w:3,adj:'Acımasız'},
  {k:'vsStun',t:'Sersem düşmanlara %{v} daha fazla hasar',a:10,b:25,w:3,adj:'Ezen'},
  {k:'igniteDur',t:'Tutuşma %{v} daha uzun sürer',a:15,b:40,w:3,adj:'İnatçı'},
  {k:'minionLife',t:'Minyonlar %{v} artırılmış cana sahip',a:10,b:30,w:3,sl:['helm','armor','amulet'],adj:'Ölümsüz'},
  {k:'manaP',t:'%{v} artırılmış maksimum mana',a:6,b:14,w:4,adj:'Derin'},
  {k:'killNova',t:'Öldürmelerde %{v} şansla buz patlaması',a:5,b:15,w:2,sl:['ring','amulet','gloves'],adj:'Kış'});
 for(const a of AFF.slice(-10))AFFK[a.k]=a;
 UNI.push(
  {id:'u_alev',slot:'boots',base:'Kül Çizme',name:'Kor Yürüyüşü',mods:{move:18,fireRes:30,rollDmg:40,life:40},fl:'Adımların ardında yanık izler.'},
  {id:'u_kuzgun',slot:'gloves',base:'Kuzgun Pençesi',name:'Kuzgunun Pençesi',mods:{crit:4,critM:35,aspd:12,leech:1.5},fl:'Göz önce gider.'},
  {id:'u_buzkalp',slot:'armor',base:'Yıldız Örtüsü',name:'Donmuş Kalp',mods:{es:90,esP:25,coldRes:40,chillAura:1},fl:'Atmayan kalp, kırılmaz.'},
  {id:'u_zincir',slot:'ring',base:'Fırtına Yüzüğü',name:'Bitmeyen Zincir',mods:{chainsPlus:3,lightP:35,shock:20},fl:'Şimşek, yolunu unutmaz.'},
  {id:'u_kemik',slot:'helm',base:'Mühürlü Başlık',name:'Kemik Lordunun Tacı',mods:{minionMax:2,minionP:40,minionLife:30,spirit:10},fl:'Ölüler de bir krala boyun eğer.'},
  {id:'u_ates',slot:'amulet',base:'Lal Kolye',name:'Yanan Sabır',mods:{fireP:45,ignite:25,igniteDur:50,fireRes:20},fl:'Bekleyen ateş, en çok yakar.'},
  {id:'u_rüzgar',slot:'boots',base:'Rüzgâr Çizmesi',name:'Rüzgârın Topukları',mods:{move:25,evaP:40,rollDist:40},fl:'Yakalayamazsın.'},
  {id:'u_dev',slot:'belt',base:'Ejder Kemeri',name:'Devin Kemeri',mods:{life:80,lifeP:12,stunP:60,armP:40},fl:'Kemer değil, zırh.'},
  {id:'u_kanbag',slot:'gloves',base:'Kül Eldiven',name:'Kan Bağı',mods:{leech:3,physP:30,life:30},fl:'Her yara bir borçtur.'},
  {id:'u_goz',slot:'ring',base:'Kuzgun Yüzüğü',name:'Kâhinin Gözü',mods:{luck:40,crit:3,luckVuln:20,mana:30},fl:'Gördüğü, olacaktır.'},
  {id:'u_barut',slot:'weapon',base:'Kül Arbaleti',name:'Barut Fırtınası',mods:{physFlat:12,fireP:40,explAll:1,aspd:8},fl:'Her cıvata bir gök gürültüsü.'},
  {id:'u_cadikus',slot:'weapon',base:'Şimşek Çubuğu',name:'Fırtına Kuşağı',mods:{spellP:60,lightP:40,chainsPlus:2,cspd:10},fl:'Gökyüzü bu çubuğa boyun eğdi.'},
  {id:'u_ruh',slot:'amulet',base:'Ruh Kolyesi',name:'Ruh Pazarı',mods:{spirit:25,spellP:25,mana:40},fl:'Her ruhun bir fiyatı var.'},
  {id:'u_kale',slot:'armor',base:'Kül Levha',name:'Kül Kalesi Duvarı',mods:{armP:120,life:90,physRed:8,move:-6},fl:'Yıkılmadı. Hiç.'},
  {id:'u_golge',slot:'helm',base:'Gölge Maskesi',name:'Yüzsüzün Maskesi',mods:{evaP:50,crit:3,move:10,rollDmg:30},fl:'Kim olduğunu unutmuşsun.'},
  {id:'u_tirpan',slot:'weapon',base:'Ruh Tırpanı',name:'Son Hasat',mods:{physFlat:10,coldP:45,minionP:30,killNova:25},fl:'Tarlada kimse kalmadı.'});
})();
