// 518 + 519 · tarayıcısız mantık testi (node vm, sahte oyun bağlamı; gerçek ON 99zzzzzz_on.js yüklenir).
// Kapsam: lord sözleri (32/32), silah anısı ve unvan, adlı seçkin, intikamcı rütbesi, kat/iniş günlüğü,
// fener dizisi ve kupa duvarı InstancedMesh sayıları, künye zinciri, tellal haberi, baş takibinin geri alınması, kapatma ayarı.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const read=f=>fs.readFileSync(path.resolve(__dirname,'../..',f),'utf8');
const ctx={THREE,Math,Object,Number,Array,JSON,console,Set,Map,String,Date,performance,Uint8Array,
 document:{getElementById:()=>null,createElement:()=>({style:{}}),addEventListener(){}}};
vm.createContext(ctx);
vm.runInContext(`
var SET={},MODE='play',LOW=false,HIGH=false,MID=true,XTICK=[],PERSIST=[],LANG12='tr',DLG={on:false},PANEL=null;
var NET={on:false,host:false};var said=[],msgs=[],banners=[],drops=[],golds=[];
var P={x:0,z:0,hp:100,dead:false,lvl:10,maxFloor:0,eq:{},lords:{},name:'Emre'},ST={maxHp:100},Z=null,TOWN=null;
function T16(a){return a}function esc(s){return String(s)}function msg(h){msgs.push(h)}function banner(t,s){banners.push([t,s])}function sfx(){}
function say(n,l){said.push([n,...l])}function after(t,fn){fn()}function chance(p){return Math.random()<p}function pick(a){return a[Math.floor(Math.random()*a.length)]}
function R(a,b){return a+Math.random()*(b-a)}const angDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
function guestNet(){return NET.on&&!NET.host}function inDungeon(){return Z&&Z.kind==='dungeon'}function realFloor(z){return z&&z.kind==='dungeon'}
function dropGold(n){golds.push(n)}function dropItem(it){drops.push(it)}function makeGear(il,rar){return{kind:'gear',slot:'armor',il,rar}}
function mkMat(){return new THREE.MeshLambertMaterial()}var RG={box:new THREE.BoxGeometry(1,1,1)};var PM={metal:mkMat(),stone:mkMat(),stoneD:mkMat()};function propMats(){return PM}
function mesh(g,m,par,x,y,z,sx,sy,sz){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);par.add(o);return o}
function randIn(z,r){return{x:r.x+1,z:r.y+1}}
var LD_LORDS=[{id:'0:5',n:'Tırnakçı Vesta',c:0xff6a20},{id:'1:10',n:'Su Gelini Maelis',c:0x7fd8ff}];
function lordSpawn(z){z.lord.e={lord:z.lord.L}}function tipFull(S){return '<div>ipucu</div><div class="acts"></div>'}
function spawnEnemy(z,t,x,y,rar,o){const e={t,rar,name:'Vorgar, Kemik Kıran',title8:rar>=1?'Kemik Kıran':undefined,afx:o&&o.afx,hp:10,max:10,dmg:5};return e}
function playerDie(){P.dead=true;P.nem={t:P.lastKT.t,n:P.lastKT.n,f:Z.floor}}
var titles=[];function w1Title(n,s){titles.push([n,s])}function switchZone(z){Z=z}
var KB21=[{id:'han',r:[15,3,31,13],door:['s',22,24]},{id:'demir',r:[3,3,13,11],door:['se',2]},{id:'simya',r:[3,16,13,24],door:['ne',2]}];
function cor21(b){const[ds,m]=b.door;if(ds.length!==2)return null;const[x0,y0,x1,y1]=b.r;const sz=ds[0]==='s'?1:-1,sx=ds[1]==='e'?1:-1;
 const cx=sx>0?x1+.5:x0+.5,cz=sz>0?y1+.5:y0+.5,ax=cx-sx*m,az=cz,L=m*Math.SQRT2,ux=(sx*m)/L,uz=(-sz*m)/L,nx=sx/Math.SQRT2,nz=sz/Math.SQRT2;return{L,ux,uz,nx,nz,mx:ax+ux*L/2,mz:az+uz*L/2};}
function build21(z){}var talked=[];function talk29(o){talked.push(o.n)}
var HAB=[{h:'h0'},{h:'h1'}];function news29(d){return[HAB[0],HAB[1]]}function clk29(){return{d:3,h:10}}var barks=[];function bark29(o,t){barks.push(t)}
function pose29(o,dt){}
function dealHit(){return 0}function dmgNum(){}function enemyHitPlayer(){}function doRoll(){}function killEnemy(){}function payCost(){return true}function updateEnemies(){}function useSkill(){}
var HUB26=[['kar','K',[['x:sig63','x','S','s']]]],XP={};
`,ctx);
for(const f of['src/js/cekirdek/99zzzzzz_on.js','src/js/x/518_buyuk_gelistirme.js','src/js/x/519_kasaba_hikaye.js'])vm.runInContext(read(f),ctx,{filename:f});
const V=s=>vm.runInContext(s,ctx);

/* 1) 46_lords'un 32 adının hepsinin sözü var */
const names=[...read('src/js/oynanis/46_lords.js').matchAll(/\['([^']+)','([^']+)','([^']+)','([^']+)','([^']+)','([^']+)','([^']+)','([^']+)'\]/g)].flatMap(m=>m.slice(1));
assert.equal(names.length,32,'46_lords 32 lord');
for(const n of names)assert.ok(V(`G518.line(${JSON.stringify(n)},0)&&G518.line(${JSON.stringify(n)},1)`),'sözü yok: '+n);
V(`var dz={kind:'dungeon',floor:5,enemies:[],inter:[],rooms:[{x:1,y:1},{x:5,y:5}],group:new THREE.Group(),lord:{L:LD_LORDS[0]}};Z=dz;lordSpawn(dz);`);
assert.ok(V('said.some(s=>s[0]==="Tırnakçı Vesta"&&/tırnağımla/.test(s[1]))'),'lord girişi söylendi');

/* 2) silah anısı: düşme yeri, sayım, lord unvanı, hasar çarpanı, ipucu */
V(`ON.emit('floor',5,1);ON.emit('kill',{name:'Kör Avcı Brakk'});var w={kind:'gear',slot:'weapon',name:'Kül Kılıcı'};dropItem(w);P.eq.weapon=w;`);
assert.equal(V('w.o518.f'),5);assert.equal(V('w.o518.n'),'Kör Avcı Brakk');
V(`for(let i=0;i<59;i++)ON.emit('kill',{name:'x'})`);assert.equal(V('G518.memo(w).t'),null,'59 öldürmede unvan yok');
V(`ON.emit('kill',{name:'x'})`);assert.equal(V('G518.memo(w).t'),'Kan Tadan');
V(`ON.emit('kill',{name:'Su Gelini Maelis',lord:LD_LORDS[1],x:0,z:0})`);assert.equal(V('G518.memo(w).t'),'Su Gelini Susturan');
assert.ok(V('said.some(s=>s[0]==="Su Gelini Maelis"&&/Duvağımı/.test(s[1]))'),'lord son sözü');
assert.equal(V(`(()=>{const C={m:1};ON.emit('preHit',{},{key:'a'},C);return C.m})()`),1.06);
assert.equal(V(`(()=>{const C={m:1};ON.emit('preHit',{},{key:'a',cosm:1},C);return C.m})()`),1,'kozmetik vuruşa ek yok');
assert.match(V('tipFull({it:w})'),/mem518[\s\S]*5\. katta Kör Avcı Brakk düşürdü[\s\S]*class="acts"/);

/* 3) adlı seçkin: lakap özellikten, ad listeden */
const e1=V(`spawnEnemy(dz,'a',0,0,2,{afx:['ates']})`);assert.match(e1.name,/^Yanık [A-Z][a-z]+$/);
const e2=V(`spawnEnemy(dz,'a',0,0,1,{})`);assert.match(e2.name,/^Kemik Kıran [A-Z][a-z]+$/);
assert.equal(V(`spawnEnemy(dz,'a',0,0,0,{}).name`),'Vorgar, Kemik Kıran','sıradan düşmana dokunulmaz');

/* 4) intikamcı: ilk ölüm r0, aynı intikamcı yine öldürürse r1, ad üst üste binmez */
V(`P.lastKT={t:'a',n:'Yanık Brakk'};G518.src={name:'Yanık Brakk'};playerDie();`);
assert.deepEqual(V('JSON.parse(JSON.stringify(P.ng518))'),{r:0,n:'Yanık Brakk'});
V(`P.dead=false;var ne={nem:1,name:'İntikamcı Yanık Brakk',hp:100,max:100,dmg:10};dz.enemies.push(ne);G518.tk=0;XTICK.forEach(f=>f(.1));`);
assert.equal(V('ne.name'),'Kinci Yanık Brakk');
V(`P.lastKT={t:'a',n:ne.name};G518.src=ne;playerDie();`);
assert.equal(V('P.ng518.r'),1);assert.equal(V('P.nem.n'),'Yanık Brakk');
V(`P.dead=false;var ne2={nem:1,name:'İntikamcı Yanık Brakk',hp:100,max:100,dmg:10};dz.enemies.push(ne2);G518.tk=0;XTICK.forEach(f=>f(.1));`);
assert.equal(V('ne2.name'),'Kan Davacısı Yanık Brakk');assert.equal(V('ne2.max'),130);
V(`drops.length=0;ON.emit('kill',Object.assign(ne2,{x:1,z:1}))`);assert.equal(V('drops.length'),1);assert.equal(V('P.ng518.r'),0);

/* 5) Kül Günlüğü: kat temizleme satırı ve dönüş kaydı */
V(`dz.floor=6;ON.emit('floor',6,1);ON.emit('kill',{name:'y'});w1Title('KAT TEMİZLENDİ','Kemik Katedrali');`);
assert.match(V('titles[titles.length-1][1]'),/^Kemik Katedrali · 1 düşman, \d+ saniye\. Tek yara almadın\.$/);
V(`TOWN={kind:'town',inter:[],group:new THREE.Group()};switchZone(TOWN);XTICK.forEach(f=>f(.016));`);
assert.equal(V('P.kg518.length'),1);assert.match(V('P.kg518[0].t'),/Su Gelini Maelis artık konuşmuyor/);assert.match(V('XP.kg518.html()'),/kg518/);
assert.ok(V('HUB26[0][2].some(i=>i[0]==="x:kg518")'),'defter girişi');

/* 6+7) fener dizisi ve kupa duvarı */
V(`P.lords={'1:10':{t:0}};build21(TOWN)`);
assert.ok(V('K519.lp.pts')===4&&V('K519.lp.lamps')>4&&V('K519.lp.rope')>0,'direk/fener/ip: '+JSON.stringify(V('K519.lp')));
assert.equal(V('K519.tr.a.count'),1,'bir lord asılı');assert.equal(V('TOWN.inter.filter(i=>i.kind==="kupa519").length'),1);
V(`P.lords['0:5']={t:0};Z=dz;XTICK.forEach(f=>f(.016));switchZone(TOWN);XTICK.forEach(f=>f(.016))`);assert.equal(V('K519.tr.a.count'),2);
const imN=V('TOWN.group.children.filter(o=>o.isInstancedMesh).length');assert.equal(imN,5,'5 çizim çağrısı (direk, fener, ip, levha, mühür)');

/* 8) künye zinciri */
V(`for(let i=0;i<600;i++){const z={kind:'dungeon',floor:3+i%90,rooms:[{x:0,y:0},{x:4,y:4}],inter:[],group:new THREE.Group()};K519.drop(z);const it=z.inter.find(x=>x.kind==='kunye519');if(it)it.act();if(K519.ky().h>=10)break;}`);
assert.equal(V('K519.ky().h'),10,'10 künye bulundu');
V(`said.length=0;golds.length=0;drops.length=0;talk29({n:'Asger'})`);
assert.equal(V('K519.ky().d'),10);assert.equal(V('golds.length'),1);assert.equal(V('drops.length'),1,'zincir sonu ödülü');
assert.match(V('said[0].join(" ")'),/Ölü defterini ben tutarım[\s\S]*Kolsk, kafesçi/);
assert.equal(V(`(()=>{const z={kind:'dungeon',floor:9,rooms:[{x:0,y:0},{x:4,y:4}],inter:[],group:new THREE.Group()};return K519.drop(z)})()`),false,'zincir bitince künye yok');

/* 9) tellal haberi: bir kez, o gün */
V(`P.maxFloor=26`);assert.match(V('news29(7)[1].h'),/onuncu mahzene/);assert.match(V('news29(7)[1].h'),/onuncu mahzene/,'aynı gün aynı haber');
assert.match(V('news29(8)[1].h'),/Yirminci/);assert.match(V('news29(9)[1].h'),/Bölüm Muhafızı/);
V('news29(10);news29(11);');assert.equal(V('news29(12)[1].h'),'h1','duyurulacak iş kalmadı');

/* 10) baş takibi: eklenen dönüş bir sonraki karede geri alınır, birikmez */
V(`var rig={head:new THREE.Object3D(),yaw:new THREE.Object3D()},o={n:'Siv',x:0,z:2,vis:true,rig,m:'act'};P.x=2;P.z=2;for(let i=0;i<40;i++)pose29(o,.05);`);
const y1=V('rig.head.rotation.y');assert.ok(y1>.3&&y1<.9,'baş oyuncuya döndü: '+y1);
V('for(let i=0;i<40;i++)pose29(o,.05)');assert.ok(Math.abs(V('rig.head.rotation.y')-y1)<.01,'birikme yok');
V(`P.x=40;for(let i=0;i<80;i++)pose29(o,.05)`);assert.ok(Math.abs(V('rig.head.rotation.y'))<.05,'uzaklaşınca baş geri döner');

/* kapatma */
V(`SET.g518=false;var e3=spawnEnemy(dz,'a',0,0,2,{})`);assert.equal(V('e3.name'),'Vorgar, Kemik Kıran');
V(`SET.k519=false;var T2={kind:'town',inter:[],group:new THREE.Group()};build21(T2)`);assert.equal(V('T2.group.children.length'),0);
console.log('gelistirme518: tamam');
