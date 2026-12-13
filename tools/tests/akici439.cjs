// 439 · Akıcı dövüş (düşmandan düşmana kısa atılma): tarayıcısız mantık testi (node vm, sahte oyun bağlamı).
// Gerçek ON (99zzzzzz_on.js) yüklenir; useSkill çekirdeği nişanı aimTarget'tan alır ve 62_impact gibi aimTarget(4) çağırır.
// Kapsam: kol yönünde hedef seçimi, menzilde atılmama, uzakta atılmama, bağışık patron, duvar arkası, kilit/fare nişanı,
// takla kesmesi, duvara takılma, menzilli sınıfta hareketsiz nişan, PvP/düello, ayar kapalı, kare sonu durma mesafesi.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const read=f=>fs.readFileSync(path.resolve(__dirname,'../..',f),'utf8');
let clock=1000;
const ctx={THREE,Math,Object,Number,Array,JSON,console,performance:{now:()=>clock},
 document:{getElementById:()=>null,createElement:()=>({style:{}}),addEventListener(){}}};
vm.createContext(ctx);
vm.runInContext(`
var SET={},MODE='play',LOW=false,LANG12='tr',FX13={on:true},SURFACE_HAZE276=1;
var INP={mv:{x:0,z:0},mouse:false,mAim:false,padAim:false,lockE:null};
var AIMO={fire:false},TLOCK=null,ROT21={e:null,t:0},STK17={e:null,t:0},TG15={e:null,t:0};
var WALL=null;/* {x0,x1,z0,z1}: dikdörtgen duvar */
var Z={kind:'dungeon',enemies:[]};
var SKILLS={yarma:{a:'arc',tags:['attack','melee','area'],p:{r:2.4,arc:2.4}},kivilcim:{a:'proj',tags:['spell','projectile'],p:{}},ezici:{a:'line',tags:['attack','melee'],p:{len:4,w:1.4}}};
var P={x:0,z:0,face:0,cls:'sovalye',load:['yarma','ezici'],busy:0,pend:null,roll:0,dead:false,ail:{},cds:{}};
var DUEL279={owns:()=>false};
function dist(a,b,c,d){return Math.hypot(a-c,b-d)}
function inWall(x,z){return WALL&&x>WALL.x0&&x<WALL.x1&&z>WALL.z0&&z<WALL.z1}
function blocked(x,z,r){return inWall(x,z)}
function moveEnt(o,dx,dz,r){const n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.25));dx/=n;dz/=n;let hit=false;
 for(let i=0;i<n;i++){if(!blocked(o.x+dx,o.z,r))o.x+=dx;else hit=true;if(!blocked(o.x,o.z+dz,r))o.z+=dz;else hit=true;}return hit;}
function losClear(ax,az,bx,bz){const n=Math.ceil(dist(ax,az,bx,bz)/.2);for(let i=1;i<n;i++){const k=i/n;if(inWall(ax+(bx-ax)*k,az+(bz-az)*k))return false;}return true;}
var BASE=null;/* oyunun kendi nişanının döndüreceği düşman */
function aimTarget(range){if(INP.lockE&&!INP.lockE.dead)return{x:INP.lockE.x,z:INP.lockE.z,e:INP.lockE};const e=BASE;if(e&&!e.dead&&dist(e.x,e.z,P.x,P.z)<=range)return{x:e.x,z:e.z,e};return null;}
var used=[],steps=[];
function useSkill(i){if(P.busy>0||P.roll>0)return false;const sk=SKILLS[P.load[i]];const t=aimTarget(12);if(t)P.face=Math.atan2(t.x-P.x,t.z-P.z);used.push(t&&t.e);
 const t4=aimTarget(4);steps.push(t4&&t4.e);P.busy=.3;return true;}
function dealHit(){return 0}function dmgNum(){}function enemyHitPlayer(){}function doRoll(){}function killEnemy(){}function payCost(){return true}function playerDie(){}function updateEnemies(){}
var XTICK=[];function fxLv110(){return 1}
var smokes=0;function smoke(){smokes++}var PA={emit(){}};
function setHTML(){return ''}function T16(a){return a}function saveSet(){}function renderPanel(){}
var skillEv=[];
`,ctx);
for(const f of['src/js/cekirdek/99zzzzzz_on.js','src/js/x/439_akici_dovus.js'])vm.runInContext(read(f),ctx,{filename:f});
const R=s=>vm.runInContext(s,ctx);
R(`ON.add('skill',i=>{skillEv.push(aimTarget(4)&&aimTarget(4).e)},0,'t438')`);
const tick=(n=1,dt=.016)=>{for(let i=0;i<n;i++){clock+=dt*1000;R(`for(const f of XTICK)f(${dt})`);}};
const reset=()=>R(`P.x=0;P.z=0;P.face=0;P.busy=0;P.roll=0;P.ail={};P.load=['yarma','ezici'];P.cls='sovalye';Z.enemies=[];Z.kind='dungeon';Z.pvp=false;BASE=null;WALL=null;INP.mv.x=0;INP.mv.z=0;INP.lockE=null;INP.mouse=false;INP.mAim=false;SET.akici439=undefined;used=[];steps=[];skillEv=[];AKICI439.S.e=null;`);
const en=(id,x,z,o='')=>R(`(()=>{const e={id:'${id}',x:${x},z:${z},r:.5,hp:10,max:10${o?','+o:''}};Z.enemies.push(e);return e})()`);
const pos=()=>R('[P.x,P.z]');
const still=()=>{const [x,z]=pos();return x===0&&z===0;};
const near=(a,b,eps=.05)=>Math.abs(a-b)<eps;

/* 1) kol doğuya itilirken oyunun nişanı kuzeydeki düşmanı seçse de doğudaki seçilir; atılıp durma mesafesinde durur */
reset();en('N',0,7);en('E',4.6,.2);R(`BASE=Z.enemies[0];INP.mv.x=1;`);
assert.equal(R('useSkill(0)'),true);
assert.equal(R('used[0].id'),'E','yöndeki düşmana nişan');
assert.equal(R('steps[0].id'),'E','62_impact adımı aynı hedefe');
assert.equal(R('skillEv[0]&&skillEv[0].id'),'E','438 kombo adımı aynı hedefe bakar');
assert.equal(R('AKICI439.S.force'),null,'nişan zorlaması saldırıdan sonra kalkar');
assert.equal(R('AKICI439.S.e.id'),'E','atılma başladı');
tick(30);
{const [x,z]=pos();const d=Math.hypot(4.6-x,.2-z);assert.ok(near(d,4.6-2.4,.08),'en çok 2,4 birim yol, kalan '+d);assert.ok(d<2.4+.5,'bitişte vuruş menzilinde');}
assert.equal(R('AKICI439.S.e'),null,'atılma bitti');
assert.ok(R('ROT21.e.id')==='E'&&R('STK17.e.id')==='E','yapışkan hedef güncellendi');

/* atılma süresi en çok 0,22 sn: 2,4 birim boşluk ~0,17 sn'de kapanır */
reset();en('E',5.3,0);R(`INP.mv.x=1;useSkill(0)`);tick(6);{const [x]=pos();assert.ok(x>1.0&&x<2.6,'ilk 0,1 sn ara konum '+x);}tick(20);{const [x]=pos();assert.ok(near(x,2.4,.06),'en çok 2,4 birim yol '+x);assert.ok(5.3-x<=2.4+.5+.01,'bitişte vuruş menzilinde');}

/* 2) menzildeki düşmana atılma yok (yalnız döner) */
reset();en('A',2,0);R(`INP.mv.x=1;useSkill(0)`);assert.equal(R('AKICI439.S.e'),null);tick(10);assert.ok(still());

/* 3) menzil + boşluğun ötesindeki düşmana atılma yok */
reset();en('F',6,0);R(`INP.mv.x=1;useSkill(0)`);assert.equal(R('AKICI439.S.e'),null);tick(10);assert.ok(still());

/* 4) kol itilmeden: oyunun kendi nişanındaki (akıllı hedef) düşmana atılır */
reset();en('B',0,4.5);R(`BASE=Z.enemies[0];useSkill(0)`);assert.equal(R('AKICI439.S.e.id'),'B');tick(30);assert.ok(near(pos()[1],2.4,.08),'oyunun nişanına atıldı '+pos()[1]);

/* 5) bağışık patron fazı, müttefik, gizli: atlanır */
reset();en('K',4.5,0,'boss:1,inv11:1');R(`INP.mv.x=1;BASE=Z.enemies[0];useSkill(0)`);assert.equal(R('AKICI439.S.e'),null,'bağışık patron');
reset();en('M',4.5,0,'ally:1');R(`INP.mv.x=1;BASE=Z.enemies[0];useSkill(0)`);assert.equal(R('AKICI439.S.e'),null,'müttefik');
/* faz atılma sırasında başlarsa atılma durur */
reset();en('K2',4.5,0,'boss:1');R(`INP.mv.x=1;useSkill(0)`);assert.equal(R('AKICI439.S.e.id'),'K2');tick(2);R(`Z.enemies[0].inv11=1.2`);tick(1);assert.equal(R('AKICI439.S.e'),null,'faz başlayınca durur');

/* 6) duvar arkasındaki düşmana atılma yok; yolda engel çıkarsa geçmez, takılınca durur */
reset();en('W',4.5,0);R(`WALL={x0:2,x1:2.6,z0:-3,z1:3};INP.mv.x=1;useSkill(0)`);assert.equal(R('AKICI439.S.e'),null,'görüş yok');
reset();en('W2',4.5,0);R(`INP.mv.x=1;useSkill(0)`);R(`WALL={x0:1,x1:1.5,z0:-3,z1:3}`);tick(30);{const [x]=pos();assert.ok(x<1,'duvardan geçmedi '+x);}assert.equal(R('AKICI439.S.e'),null,'takılınca durdu');

/* 7) kilitli hedef (açık nişan): yön seçimi yapılmaz, kilitliye atılır */
reset();en('L',0,4.5);en('E',4.5,0);R(`INP.lockE=Z.enemies[0];INP.mv.x=1;useSkill(0)`);assert.equal(R('used[0].id'),'L');assert.equal(R('AKICI439.S.e.id'),'L');

/* 8) takla atılmayı keser */
reset();en('E',4.6,0);R(`INP.mv.x=1;useSkill(0)`);tick(2);const x8=pos()[0];R(`P.roll=.3`);tick(5);assert.equal(R('AKICI439.S.e'),null);assert.ok(near(pos()[0],x8),'takla sonrası atılma yok');

/* 9) menzilli sınıf: hareket yok, kol yönündeki düşmana nişan; kol düşmandan uzağa ise oyunun nişanı */
reset();R(`P.cls='cadi';P.load=['kivilcim']`);en('N',0,6);en('E',7,.5);R(`BASE=Z.enemies[0];INP.mv.x=1;useSkill(0)`);
assert.equal(R('used[0].id'),'E','yönlü hafif nişan');tick(10);assert.ok(still(),'menzilli sınıf atılmaz');
reset();R(`P.cls='cadi';P.load=['kivilcim']`);en('N',0,6);R(`BASE=Z.enemies[0];INP.mv.x=-1;useSkill(0)`);assert.equal(R('used[0].id'),'N','kaçarken oyunun nişanı');
/* fare nişanı açıkken yön seçimi yok */
reset();R(`P.cls='cadi';P.load=['kivilcim']`);en('N',0,6);en('E',7,.5);R(`BASE=Z.enemies[0];INP.mouse=true;INP.mAim=true;INP.mv.x=1;useSkill(0)`);assert.equal(R('used[0].id'),'N');

/* 10) PvP, düello, ayar kapalı: hiçbir şey değişmez */
reset();en('N',0,7);en('E',4.6,0);R(`Z.pvp=true;BASE=Z.enemies[0];INP.mv.x=1;useSkill(0)`);assert.equal(R('used[0].id'),'N');assert.equal(R('AKICI439.S.e'),null);
reset();en('N',0,7);en('E',4.6,0);R(`DUEL279.owns=()=>true;BASE=Z.enemies[0];INP.mv.x=1;useSkill(0);DUEL279.owns=()=>false`);assert.equal(R('used[0].id'),'N');
reset();en('N',0,7);en('E',4.6,0);R(`SET.akici439=false;BASE=Z.enemies[0];INP.mv.x=1;useSkill(0)`);assert.equal(R('used[0].id'),'N');assert.equal(R('AKICI439.S.e'),null);

/* 11) başarısız deneme (meşgul) nişanı zorlamaz, atılmaz */
reset();en('E',4.6,0);R(`P.busy=.2;INP.mv.x=1`);assert.equal(R('useSkill(0)'),false);assert.equal(R('AKICI439.S.force'),null);assert.equal(R('AKICI439.S.e'),null);

/* 12) ikinci yakın dövüş becerisi (çizgi) de atılır; uzunluk menzil sayılır */
reset();en('E',6.5,0);R(`INP.mv.x=1;useSkill(1)`);assert.equal(R('AKICI439.S.e.id'),'E');

/* 13) ayar satırı */
assert.ok(R('setHTML()').includes('data-akici439'));

console.log('✔ akici439: yön seçimi, menzil, bağışık/duvar/müttefik, kilit, takla, menzilli nişan, PvP/düello/ayar, çizgi beceri');
