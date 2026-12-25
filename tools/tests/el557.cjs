// 557 · Elle yapılmış ilk iki mahzen: tarayıcısız mantık testi (node vm, sahte oyun bağlamı; gerçek ON 99zzzzzz_on.js yüklenir).
// Kapsam: iki katın kazılması, başlangıçtan her odaya ve çıkışa yürünebilmesi, parmaklık kapalıyken çıkışın kapalı olması,
// aynı tohumla aynı kat (çevrimiçi eşleşme), süs/ışık/çıkış kurulumu, bekçinin bayrakları, yalnız gerçek kat inişinde devreye girmesi.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const read=f=>fs.readFileSync(path.resolve(__dirname,'../..',f),'utf8');
const ctx={THREE,Math,Object,Number,Array,JSON,console,Set,Map,Uint8Array,Int32Array,Float32Array,
 document:{getElementById:()=>null,createElement:()=>({style:{},getContext:()=>new Proxy({},{get:(t,k)=>t[k]||(()=>({addColorStop(){}})),set:(t,k,v)=>(t[k]=v,true)})}),addEventListener(){},body:{classList:{add(){},remove(){}}}}};
vm.createContext(ctx);
vm.runInContext(`
var ANIMS={};function basicAI(){return 0}function paceLife07(){return 1}function losClear(){return true}function blocked(){return false}var SET={},MODE='play',LOW=false,HIGH=false,XTICK=[],Z=null,T=0;
var NET={on:false,host:false};var P={x:0,z:0,dead:false};
var ACTS=[{flame:0xff8a3a,mobs:['zombie']}];
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
function seeded(seed,fn){const mr=Math.random;Math.random=mulberry(seed);try{return fn();}finally{Math.random=mr;}}
function R(a,b){return a+Math.random()*(b-a)}function RI(a,b){return Math.floor(R(a,b+1))}function chance(p){return Math.random()<p}function pick(a){return a[Math.floor(Math.random()*a.length)]}
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);const hexArr=h=>[((h>>16)&255)/255,((h>>8)&255)/255,(h&255)/255];
function cellAt(z,x,y){return x<0||y<0||x>=z.W||y>=z.H?1:z.grid[y*z.W+x]}
function freeSpot(z,x,y){for(let r=0;r<6;r+=.5)for(let a=0;a<6.28;a+=.6){const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(cellAt(z,Math.floor(px),Math.floor(py))===0)return{x:px,z:py};}return{x,z:y};}
function guestNet(){return NET.on&&!NET.host}
function msg(){}function bigMsg(){}function sfx(){}function say(){}function smoke(){}function sparks(){}function shake(){}function ringFx(){}function after(){}function fireBurst(){}function impactDecal(){}function bossCard(){}function bossSeal(){}function aggro(){}
var teles=[];function tele(o){teles.push(o);return o}function enemyAct(e,a,d){e.act=a;e.actT=0;e.actDur=d;e.actStamp=(e.actStamp||0)+1}function teleHits(){return true}function moveEnt(o,dx,dz){o.x+=dx;o.z+=dz}var after_=[];
var PA={n:0,emit(){this.n++}};var decals=0;function decal(){decals++}
var TEX={crack:1,dot:2,grime:3,rune:4,scorch:5,blood:[6,7,8]};
var RG={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(1,1,1,6),sph:new THREE.SphereGeometry(1,6,4),cone:new THREE.ConeGeometry(1,1,6)};
var FXG={plane:new THREE.PlaneGeometry(1,1)};
function mkMat(){return new THREE.MeshBasicMaterial()}var PM={};for(const k of['stone','stoneD','metal','wood','woodD','bone','wax','flame','coal','gold','clay','rune','swirl'])PM[k]=mkMat();function propMats(){return PM}
function mesh(g,m,par,x,y,z,sx,sy,sz){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);if(sx!=null)o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);if(par)par.add(o);return o}
function propMesh(kind,z,x,y){const g=new THREE.Group();g.position.set(x,0,y);z.group.add(g);return g}
function brazier(z,x,y,c){z.lights.push({x,y:1.3,z:y,c});z.braz=(z.braz||0)+1;if(cellAt(z,Math.floor(x),Math.floor(y))!==0)z.badBraz=(z.badBraz||0)+1;}
function addChest(z,x,y,c){z.inter.push({kind:'chest',x,z:y,cursed:!!c})}function addShrine(z,x,y){z.inter.push({kind:'shrine',x,z:y})}
function addExit(z,x,y,kind){const g=new THREE.Group();g.position.set(x,0,y);z.group.add(g);const it={kind,x,z:y,g,r:1.6};z.inter.push(it);return it}
function placeGLB(){}
var spawned=[];function spawnEnemy(z,t,x,y,rar,o){o=o||{};const e={t,x,z:y,rar,hp:100*(o.hpMul||1),max:100*(o.hpMul||1),dmg:10,spd:2,r:.4,res:{phys:0},aff:rar===2?['hiz','dirc']:(o.aff||[]),ail:{},dead:0,tm:{},kb:[0,0],rig:{root:new THREE.Group()},summon:!!o.summon};
 if(e.aff.includes('hiz'))e.spd*=1.45;if(e.aff.includes('dirc'))for(const k in e.res)e.res[k]+=35;z.enemies.push(e);spawned.push(t);return e}
var eski={gen:0,dec:0,sp:0,ter:0,w4:0,w3:0};
function genDungeon(z){eski.gen++;z.W=20;z.H=20;z.grid=new Uint8Array(400).fill(1);z.rooms=[{x:2,y:2,w:5,h:5,cx:4,cy:4}];z.exitRoom=z.rooms[0];z.start={x:4.5,z:4.5};}
function decorate(z){eski.dec++}function spawnZone(z){eski.sp++}function terGen10(z){eski.ter++}function w4FirstFloor(z){eski.w4++}
function w3Ledge(){eski.w3++}function w3Crack(){eski.w3++}function w3Secrets(z){z.w3s={n:1,f:0};eski.w3++}function w3Seal(){eski.w3++}
function dealHit(){return 0}function dmgNum(){}function enemyHitPlayer(){}function doRoll(){}function killEnemy(){}function payCost(){return true}function playerDie(){}function updateEnemies(){}function useSkill(){}function enterFloor(){}function spawnProj(){}function switchZone(){}function renderPanel(){}function closePanel(){}
function newZone(floor,o){return Object.assign({kind:'dungeon',act:0,floor,ff:floor,seed:4242,group:new THREE.Group(),enemies:[],inter:[],brk:[],lights:[],anim:[],emit:[],tele:[],labels:[],decals:[],pil:new Set()},o||{})}
/* oyunun iniş zinciri: preFloor işareti, sonra tohumlu üretim, süs, düşman, floor olayı */
function descend(floor,o){const z=newZone(floor,o);ON.first('preFloor',floor,z.seed);seeded(z.seed,()=>genDungeon(z));seeded(z.seed+1,()=>decorate(z));terGen10(z);seeded(z.seed+2,()=>spawnZone(z));ON.emit('floor',floor,z.seed);return z}
`,ctx);
for(const f of['src/js/cekirdek/99zzzzzz_on.js','src/js/x/557_el_mahzen.js'])vm.runInContext(read(f),ctx,{filename:f});
const V=s=>vm.runInContext(s,ctx);
const bfs=`(z,closed)=>{const W=z.W,g=z.grid.slice();if(!closed)for(const i of z.gate557)g[i]=0;const s=Math.floor(z.start.z)*W+Math.floor(z.start.x),seen=new Uint8Array(g.length),q=[s];seen[s]=1;
 while(q.length){const c=q.pop();for(const d of[1,-1,W,-W]){const n=c+d;if(g[n]===0&&!seen[n]){seen[n]=1;q.push(n)}}}return seen}`;

for(const fl of[1,2]){
 V(`var z${fl}=descend(${fl});`);
 const Z=`z${fl}`;
 assert.ok(V(`!!${Z}.hand557`),`${fl}. kat elle kuruldu`);
 assert.equal(V(`${Z}.rooms.length`),9,`${fl}. kat dokuz oda`);
 assert.equal(V(`${Z}.grid[Math.floor(${Z}.start.z)*${Z}.W+Math.floor(${Z}.start.x)]`),0,'başlangıç yürünebilir');
 /* parmaklık açıkken her oda ve çıkış erişilebilir */
 const open=V(`(()=>{const z=${Z},s=(${bfs})(z,false),bad=[];for(const r of z.rooms){let ok=0,all=0;for(let x=r.x;x<r.x+r.w;x++)for(let y=r.y;y<r.y+r.h;y++){const c=y*z.W+x;if(z.grid[c]===0||z.gate557.includes(c)){all++;if(s[c])ok++;}}if(!all||ok<all)bad.push(r.n557+' '+ok+'/'+all);}const[ex,eq]=z.fl557.exit;if(!s[Math.floor(eq)*z.W+Math.floor(ex)])bad.push('çıkış');return bad.join(',')})()`);
 assert.equal(open,'',`${fl}. kat: ulaşılamayan yer yok`);
 /* parmaklık kapalıyken çıkışa yol yok (anahtar bekçide) */
 assert.equal(V(`(()=>{const z=${Z},s=(${bfs})(z,true);const[ex,eq]=z.fl557.exit;return !!s[Math.floor(eq)*z.W+Math.floor(ex)]})()`),false,'kapalı parmaklık çıkışı keser');
 assert.equal(V(`${Z}.gateShut557`),1,'parmaklık düşmanlar kurulunca kapandı');
 /* bekçi */
 assert.equal(V(`${Z}.enemies.filter(e=>e.guard).length`),1,'tek Kat Bekçisi');
 assert.equal(V(`(()=>{const e=${Z}.g557.e;return e.k557===${fl}&&e.aff.length===0&&e.spd===2&&e.res.phys===0&&e.name===${Z}.fl557.boss.n})()`),true,'bekçi elle ayarlandı, rastgele ek yok');
 assert.ok(V(`(()=>{const z=${Z},e=z.g557.e;return dist(e.x,e.z,z.arena.x,z.arena.z)<z.arena.r})()`),'bekçi arenada');
 assert.ok(V(`${Z}.enemies.length`)>=40,'el yerleşimi düşmanlar');
 assert.equal(V(`${Z}.enemies.filter(e=>cellAt(${Z},Math.floor(e.x),Math.floor(e.z))!==0).length`),0,'düşman duvarda değil');
 /* süs */
 assert.ok(V(`!!${Z}.exitIt&&${Z}.exitIt.hidden&&!!${Z}.seal`),'gizli çıkış ve mühür');
 assert.ok(V(`${Z}.braz`)>=14,'mangallar');assert.equal(V(`${Z}.badBraz||0`),0,'mangal duvarda değil');
 assert.ok(V(`${Z}.inter.filter(i=>i.kind==='lore557').length`)>=2,'okunur iz');
 assert.ok(V(`${Z}.group.children.filter(o=>o.isInstancedMesh&&o.userData.d557).length`)>5,'örnekli süs kümeleri');
 assert.ok(V(`!!${Z}.pc557`),'parmaklık modeli');
 assert.equal(V(`${Z}.k499.on`),0,'rastgele 499 kat süsü kapalı');
}
assert.equal(V('eski.gen+eski.dec+eski.sp+eski.ter'),0,'elle katta eski üretim çağrılmadı');
/* aynı tohum → aynı kat ve aynı düşmanlar */
const sig=()=>V(`(()=>{const z=descend(2);return JSON.stringify([Array.from(z.grid).join(''),z.enemies.map(e=>[e.t,e.x.toFixed(2),e.z.toFixed(2)])])})()`);
assert.equal(sig(),sig(),'aynı tohum aynı kat');
/* gerçek iniş dışında (prolog, yarık, 3. kat, işaretsiz üretim) eski üretim */
V(`eski.gen=0;var zr=newZone(1,{prolog10:1});ON.first('preFloor',1,1);genDungeon(zr);ON.emit('floor',1,1);`);
assert.equal(V('eski.gen'),1,'prolog eski üretimde');assert.ok(!V('zr.hand557'));
V(`eski.gen=0;var z3=descend(3);`);assert.equal(V('eski.gen'),1,'3. kat eski üretimde');
V(`eski.gen=0;var zt=newZone(1);genDungeon(zt);`);assert.equal(V('eski.gen'),1,'işaretsiz (antrenman/yarık) eski üretimde');
V(`eski.gen=0;var zb=descend(1,{act:1});`);assert.equal(V('eski.gen'),1,'başka perde eski üretimde');
/* ayar kapalı → eski üretim */
V(`EL557.on=0;eski.gen=0;var zo=descend(1);EL557.on=1;`);assert.equal(V('eski.gen'),1,'kapalıyken eski üretim');
/* yan süsleyiciler elle katta susar */
V(`eski.w3=0;eski.w4=0;w3Ledge(z1);w3Crack(z1);w3Secrets(z1);w3Seal(z1);w4FirstFloor(z1);`);
assert.equal(V('eski.w3+eski.w4'),0);assert.equal(V('z1.g557.e.w4gate'),1,'ilk kat bekçisi eğitim sınavını sayar');
/* bekçi ölünce parmaklık kalkar */
V(`Z=z1;P.x=z1.start.x;P.z=z1.start.z;z1.g557.e.dead=1;for(let i=0;i<120;i++)XTICK.forEach(f=>f(1/60));`);
assert.equal(V('z1.gateShut557'),0,'parmaklık kalktı');assert.ok(V('PA.n')>0,'kafes ışığında kül süzülüyor');assert.ok(V('z1.rm557.a'),'oda adı gösterildi');assert.ok(V(`z1.gate557.every(i=>z1.grid[i]===0)`));
/* dövüş başlar: oyuncu arenaya girince bekçi uyanır, kapalı kalmaz */
V(`Z=z2;P.x=z2.arena.x;P.z=z2.arena.z+4;for(let i=0;i<5;i++)XTICK.forEach(f=>f(1/60));`);
assert.equal(V('z2.g557.st'),1,'arenada dövüş başladı');assert.ok(V('z2.bossE===z2.g557.e'));
/* iki dövüşün bütün evreleri: hata vermeden uyarı alanı açar, çağırır, kapakları kaydırır */
const warns=[];ctx.console={...console,warn:(...a)=>warns.push(a.join(' '))};
for(const fl of[1,2]){V(`Z=z${fl};var G=z${fl}.g557;G.e.dead=0;P.dead=false;P.x=G.e.x;P.z=G.e.z+6;teles=[];`);
 for(const f of[.9,.5,.2]){V(`G.e.hp=G.e.max*${f};for(let i=0;i<60*12;i++){const w=G.hask557&&G.hask557.warn;/* Hask'ın uyarısı kendi süresinde çözülür; ötekiler sahte motorda hemen biter */if(w){if((w.gecen=(w.gecen||0)+1/60)>=w.delay)w.onRes();}else if(!G.hask557)G.e.act=null;XTICK.forEach(f=>f(1/60));}`);}
 assert.ok(V('teles.length')>=4,fl+'. bekçi uyarı alanları açtı');assert.equal(V('G.ph'),2,fl+'. bekçi üç evreden geçti');
 V('teles.forEach(o=>o.onRes&&o.onRes())');}
assert.ok(V('z1.lid557.every(l=>l.open)'),'çan lahitleri açtı');assert.ok(V('z2.g557.snap'),'karşı ağırlık koptu');
V('P.dead=true;XTICK.forEach(f=>f(1/60));');assert.equal(V('z2.g557.st'),0,'ölünce bekçi sıfırlandı');assert.equal(V('z2.g557.e.hp'),V('z2.g557.e.max'));
assert.deepEqual(warns,[],'çalışırken uyarı yok');
console.log('el557: tamam');
