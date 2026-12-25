// 499 · Kat tasarımı: tarayıcısız mantık testi (node vm, sahte oyun bağlamı; gerçek ON 99zzzzzz_on.js yüklenir).
// Kapsam: ulaşılamayan oda denetçisi, kapı (açıklık) çözümlemesi, aynı tohumla aynı plan (çevrimiçi eşleşme),
// diyar kimliği (biyom ve düşman ailesi 5 kat sabit, mobs geri yüklenir), kat kodu, uyuyan düşmanın uyanması,
// lider ileti aktarımı, ayar kapalıyken hiçbir şey kurulmaması.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const read=f=>fs.readFileSync(path.resolve(__dirname,'../..',f),'utf8');
const ctx={THREE,Math,Object,Number,Array,JSON,console,Set,Map,Uint8Array,Int32Array,
 document:{getElementById:()=>null,createElement:()=>({style:{}}),addEventListener(){}}};
vm.createContext(ctx);
vm.runInContext(`
var SET={},MODE='play',LOW=false,MAXFLOOR=250,FLOORS_PER_ACT=50,XTICK=[],PERSIST=[],NPCK=null,LANG12='tr';
var NET={on:false,host:false,peers:[],remote:{}},sent=[];
var P={x:0,z:0,dead:false,cls:'sovalye',maxFloor:250,load:[]},ST={maxHp:100},Z=null,scene={fog:{near:15,far:31}};
var ACTS=[{n:'A',mobs:['a','b','c','d','e','f','g']}],BIOMES=['b0','b1','b2','b3','b4','b5'];
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
function seeded(seed,fn){const mr=Math.random;Math.random=mulberry(seed);try{return fn();}finally{Math.random=mr;}}
function R(a,b){return a+Math.random()*(b-a)}function RI(a,b){return Math.floor(R(a,b+1))}function chance(p){return Math.random()<p}function pick(a){return a[Math.floor(Math.random()*a.length)]}
function dist(a,b,c,d){return Math.hypot(a-c,b-d)}
function cellAt(z,x,y){return x<0||y<0||x>=z.W||y>=z.H?1:z.grid[y*z.W+x]}
function randIn(z,r,m){m=m==null?1:m;for(let t=0;t<30;t++){const x=R(r.x+m,r.x+r.w-m),y=R(r.y+m,r.y+r.h-m);if(cellAt(z,Math.floor(x),Math.floor(y))===0)return{x,z:y};}return null;}
function edgeSpot(z,r){return{x:r.x+.8,z:r.cy+.5,nx:1,nz:0}}
function realFloor(z){return z&&z.kind==='dungeon'}
function guestNet(){return NET.on&&!NET.host}
function zoneKey(z){z=z||Z;return z?'f'+z.floor+':'+z.seed:''}
function partyN(){return 1}
function bcast(m,un,ex){sent.push(['b',m,ex])}function sendP(p,m){sent.push(['p',m])}
function T16(a){return a}function msg(){}function bigMsg(){}function sfx(){}function say(){}function save(){}function saveSet(){}function renderPanel(){}function closePanel(){}
function smoke(){}function sparks(){}function shake(){}function ringFx(){}function decal(){}function after(t,fn){timers499.push({t,fn,z:Z});}function addFx(){}function brazier(){}
var TEX={crack:1,water:2,dot:3};var RG={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(1,1,1,6),sph:new THREE.SphereGeometry(1,6,4)};
function mkMat(){return new THREE.MeshBasicMaterial()}var PM={stone:mkMat(),stoneD:mkMat(),metal:mkMat(),wood:mkMat(),woodD:mkMat(),rune:mkMat()};function propMats(){return PM}
function mesh(g,m,par,x,y,z,sx,sy,sz){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);par.add(o);return o}
function inter(z,x,y,kind,label,col,act,mk){const g=new THREE.Group();if(mk)mk(g);const it={kind,x,z:y,r:1.8,label,g,act};z.inter.push(it);return it}
function addChest(z,x,y){z.inter.push({kind:'chest',x,z:y,act(){this.used=true}})}
var spawned=[];function spawnEnemy(z,t,x,y,rar,o){const e={t,x,z:y,rar,hp:10,max:10,tm:{},ail:{},dead:0,aggro:!!(o&&o.aggro)};z.enemies.push(e);spawned.push(t);return e}
function genDungeon(z){/* sahte kat: üç oda yan yana, üçüncüsü kopuk */const W=40,H=20;z.W=W;z.H=H;z.grid=new Uint8Array(W*H).fill(1);z.pil=new Set();
 const mk=(x,y,w,h)=>({x,y,w,h,cx:Math.floor(x+w/2),cy:Math.floor(y+h/2)});z.rooms=[mk(2,4,8,8),mk(14,4,8,8),mk(28,4,9,9)];
 for(const r of z.rooms)for(let x=r.x;x<r.x+r.w;x++)for(let y=r.y;y<r.y+r.h;y++)z.grid[y*W+x]=0;
 for(let x=10;x<14;x++)for(let y=7;y<9;y++)z.grid[y*W+x]=0;z.exitRoom=z.rooms[1];}
function biomeOf(z){return 'eski'}
function spawnZone(z){for(let i=0;i<20;i++)spawnEnemy(z,pick(ACTS[z.act].mobs),5,5,0)}
function breakProp(b){b.dead=1}function aggro(e){e.aggro=true}function render(){return scene.fog.far;}var MES999={yanan:()=>false};function netRecv(p,m){sent.push(['eski',m])}
function npcHTML(){return 'wp'}function setHTML(){return ''}
function dealHit(){return 0}function dmgNum(){}function enemyHitPlayer(){}function doRoll(){}function killEnemy(){}function payCost(){return true}function playerDie(){}function updateEnemies(){}function useSkill(){}function enterFloor(){}function spawnProj(){}function switchZone(z){timers499.length=0;Z=z;}function renderPanel2(){}
function newZone(ff,floor,seed){const g=new THREE.Group();return{kind:'dungeon',act:0,ff,floor,seed,group:g,enemies:[],inter:[],brk:[],lights:[],anim:[]}}
`,ctx);
for(const f of['src/js/cekirdek/99zzzzzz_on.js','src/js/x/499_kat_tasarimi.js'])vm.runInContext(read(f),ctx,{filename:f});
const V=s=>vm.runInContext(s,ctx);

/* 1) denetçi kopuk üçüncü odayı bağlar */
V(`var z1=newZone(3,3,77);genDungeon(z1);`);
assert.ok(V('z1.fix499>=1'),'kopuk oda için koridor açıldı');
assert.equal(V(`(()=>{const z=z1,W=z.W,seen=new Set([z.rooms[0].cy*W+z.rooms[0].cx]),q=[...seen];while(q.length){const c=q.pop();for(const d of[1,-1,W,-W]){const n=c+d;if(z.grid[n]===0&&!seen.has(n)){seen.add(n);q.push(n)}}}return seen.has(z.rooms[2].cy*W+z.rooms[2].cx)})()`),true,'üçüncü odaya yürünebiliyor');

/* 2) açıklık çözümlemesi: orta odanın iki yanı açık */
assert.equal(V('KAT499.openings(z1,z1.rooms[1]).length'),2,'orta oda iki kapılı');
assert.equal(V('KAT499.openings(z1,z1.rooms[0]).length'),1,'ilk oda çıkmaz');

/* 3) aynı tohum → aynı plan (her istemci aynı tuzak, kafes ve havuzu kurar) */
const planSig=seed=>V(`(()=>{const z=newZone(8,8,${seed});seeded(${seed},()=>genDungeon(z));const p=seeded(${seed}+4990,()=>KAT499.plan(z));return JSON.stringify([p.traps,p.pools,p.cages.map(c=>[c.kind,c.x,c.y,c.lv,c.pl]),p.pil,p.col,p.lore,p.wave&&p.wave.i,p.risk&&p.risk.x])})()`);
assert.equal(planSig(1234),planSig(1234),'aynı tohum aynı plan');

/* 4) diyar kimliği: 5 katlık diyarda biyom ve düşman ailesi sabit, mobs geri gelir */
V(`var T9={bio:[0,1,2,3,4]};`);
const bio=ff=>V(`biomeOf(Object.assign(newZone(${ff},${ff},1),{reg9:{T:T9},rooms:[1],grid:[1]}))`);
assert.equal(bio(1),bio(5),'aynı diyarın ilk ve son katı aynı biyom');
assert.notEqual(bio(5),bio(6),'yeni diyarda biyom değişir');
V(`spawned=[];var z4=newZone(2,2,5);seeded(5,()=>genDungeon(z4));seeded(7,()=>spawnZone(z4));`);
const fam=V('JSON.stringify(KAT499.fam(z4))');
assert.ok(V(`spawned.every(t=>${fam}.includes(t))`),'düşmanlar diyar ailesinden');
assert.equal(V('ACTS[0].mobs.length'),7,'mobs listesi geri yüklendi');

/* 5) kat kodu gidiş dönüş */
assert.deepEqual(V(`JSON.stringify(KAT499.parse(KAT499.code(37,123456789)))`),JSON.stringify({f:37,s:123456789}));
assert.equal(V('KAT499.parse("abc")'),null);
assert.equal(V('KAT499.parse("999-1")'),null,'kat sınırı dışında');

/* 6) uyuyan: uzaktan uyanmaz, yakında ya da hasar alınca uyanır */
V(`var e1={x:10,z:0,hp:10,max:10,sl499:1,tm:{},ail:{}};P.x=0;P.z=0;aggro(e1);`);
assert.equal(V('!!e1.aggro'),false,'uzaktan uyanmadı');
V(`P.x=9;aggro(e1);`);assert.equal(V('!!e1.aggro&&!e1.sl499'),true,'yakında uyandı');
V(`var e2={x:30,z:0,hp:4,max:10,sl499:1,tm:{},ail:{}};P.x=0;aggro(e2);`);assert.equal(V('!!e2.aggro'),true,'hasarlı uyuyan uyanır');

/* 7) lider: kol iletisini diğerlerine aktarır, başka iletiyi eski netRecv'e bırakır */
V(`NET.on=true;NET.host=true;sent=[];netRecv({id:'g1'},{k:'lv499',o:'lv',z:'yok',c:0,l:0});netRecv({id:'g1'},{k:'ps'});`);
assert.equal(V('sent[0][0]+sent[0][1].o'),'blv','lider kolu aktardı');
assert.equal(V('sent[1][0]'),'eski','diğer iletiler dokunulmadan');
V(`NET.on=false;NET.host=false;`);

/* 8) kat kurulumu: ayar açıkken plan kurulur, kapalıyken kurulmaz */
V(`Z=newZone(13,13,4242);seeded(4242,()=>genDungeon(Z));ON.emit('floor',13,4242);`);
assert.ok(V('!!Z.p499'),'plan kuruldu');
assert.ok(V('Z.inter.length>=0&&Array.isArray(Z.p499.traps)'));
V(`SET.kat499=false;Z=newZone(14,14,99);seeded(99,()=>genDungeon(Z));ON.emit('floor',14,99);`);
assert.equal(V('!!Z.p499'),false,'ayar kapalı: kurulum yok');
assert.equal(V('Z.fix499'),undefined,'ayar kapalı: denetçi çalışmaz');
SET_reset=V('SET.kat499=true');

/* 9) kare denetimi hata vermez */
V(`Z=newZone(13,13,4242);seeded(4242,()=>genDungeon(Z));ON.emit('floor',13,4242);for(let i=0;i<40;i++)for(const f of XTICK)f(.05);`);
console.log('kat499 · tüm denetimler geçti');

/* 499 zone isolation: use the real receive, reward and timer ordering. */
V(`var timers499=[],loot499=[],rar499=[];
 function updateTimers499(dt){for(let i=timers499.length-1;i>=0;i--){const o=timers499[i];o.t-=dt;if(o.t<=0){timers499.splice(i,1);if(o.z===Z)o.fn();}}}
 function dropGold(n,x,y){loot499.push(['gold',Z.floor,n]);}
 function dropCur(c,x,y){loot499.push(['cur',Z.floor,c]);}
 function rollCurrency(){return 'currency';}
 function rollRarity(l){rar499.push(l);return l;}
 function makeGear(l,r){return {l,r};}
 function dropItem(g,x,y){loot499.push(['gear',Z.floor,g.l,g.r]);}
 var floor499={kind:'dungeon',floor:18,seed:44,alvl:9,group:new THREE.Group(),p499:{L:[{i:7,r:{cx:3,cy:3}}]}};
 var next499={...floor499,floor:19,alvl:11,group:new THREE.Group()};
 var home499={kind:'town'};
 NET.on=true;NET.host=false;
 switchZone(floor499);
 function win499(risk){KAT499.recv({}, {z:zoneKey(),o:'ws',w:1,on:0,r:7,won:1,risk});}
 win499(1);updateTimers499(.21);
 `);
assert.deepEqual(JSON.parse(V("JSON.stringify(loot499.filter(x=>x[0]==='gear'))")), [['gear',18,9,.9]]);
V("switchZone(home499);updateTimers499(1);switchZone(next499);updateTimers499(1);");
assert.equal(V('rar499.length'),1,'town/new floor do not roll pending gear');
V("switchZone(floor499);updateTimers499(.41);updateTimers499(1);");
assert.deepEqual(JSON.parse(V("JSON.stringify(loot499.filter(x=>x[0]==='gear'))")), [['gear',18,9,.9],['gear',18,9,.9]]);
V("win499(0);updateTimers499(.21);switchZone(home499);switchZone(floor499);updateTimers499(1);");
assert.deepEqual(JSON.parse(V('JSON.stringify(rar499)')), [.9,.9,.5],'same-zone and normal reward retained once');
V(`KAT499.S.pz=floor499;KAT499.S.dark=1;KAT499.S.fog=.8;KAT499.S.tc=30;KAT499.S.ft=300;KAT499.S.pt=.5;KAT499.S.zt=1.6;switchZone(next499);`);
assert.equal(V('render()'),31,'previous dark/fog never applies to another Z');
V(`ON.emit('floor');`);
assert.equal(V('[KAT499.S.dark,KAT499.S.fog,KAT499.S.tc,KAT499.S.ft,KAT499.S.pt,KAT499.S.zt].every(t=>t===0)'),true);
console.log('✓ 499 normal reward / portal resume without town or other-floor rolls, no dark/clock leakage');

/* Column and trap callbacks are safe even if the low-level scheduler fires an old one. */
V(`var hitZones499=[],warns499=[];
 function uS(){return {key:'fixture'};}
 function tele(o){warns499.push(o);}
 function teleHits(){return true;}
 dealHit=function(){hitZones499.push(Z.floor);return 1;};
 var trap499={...floor499,floor:21,group:new THREE.Group(),p499:{gd:0,traps:[{x:2,y:2,k:'diken',t:0}],pools:[],cages:[],amb:[]},enemies:[{x:2,z:3,r:.4}],inter:[]};
 var oldTrap499,oldColumn499;
 var trapClock499=XTICK[XTICK.length-1];
 NET.on=false;switchZone(trap499);KAT499.S.pz=trap499;
 P.x=2;P.z=2;trapClock499(.1);
 oldTrap499=warns499.at(-1).onRes;
 oldTrap499();
 P.z=1;
 var pb499={kind:'sutun499',x:2,z:2,i499:0,dead:0};
 breakProp(pb499);oldColumn499=timers499.at(-1).fn;oldColumn499();
 switchZone(next499);oldTrap499();oldColumn499();
`);
assert.deepEqual(JSON.parse(V('JSON.stringify(hitZones499)')),[21,21],'trap and column only affect their own floor');
V(`switchZone(trap499);KAT499.S.pz=trap499;P.cls='sovalye';P.x=P.z=2;
 trap499.p499.dark={o:{r:{x:1,y:1,w:4,h:4}}};
`);
assert.equal(V('render()'),5,'inside a dark room actual fog span shrinks');
V('P.x=9;');
assert.equal(V('render()'),31,'same-frame light return, before the next XTICK');
assert.equal(V('scene.fog.far'),31,'temporary lighting does not leak into renderer state');
console.log('✓ 499 trap/column controls, destination isolation and immediate same-floor light recovery');
