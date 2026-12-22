// 436-438 · Öfke zinciri, düşman tepkisi, hareket canlılığı: tarayıcısız mantık testi (node vm, sahte oyun bağlamı).
// Kapsam: 8 kesintisiz kombo bitirişi ve kopma koşulları, kırılma ödülü, coşku ve adrenalin çarpanı,
// killFX sarmalayıcısının patlama, uzuv ve kapalı ayar yolları, ayar satırları, kombo adımı ve kusursuz kaçış gölgesi.
// Görsel ve ses kalitesi burada ölçülmez (tarayıcı ve cihaz gerekir).
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const read=f=>fs.readFileSync(path.resolve(__dirname,'../..',f),'utf8');
let clock=1000;
const log=[];const rec=n=>(...a)=>{log.push([n,...a]);};
const el=()=>({className:'',innerHTML:'',classList:{toggle(){},add(){},remove(){}},style:{},firstChild:{textContent:''},lastChild:{firstChild:{style:{}}},appendChild(){},parentNode:null,get offsetWidth(){return 1}});
const s0=el();s0.appendChild=function(c){c.parentNode=s0;};
const ctx={THREE,Math,Object,Number,Array,WeakMap,JSON,console,
 performance:{now:()=>clock},
 document:{getElementById:id=>id==='s0'?s0:null,createElement:()=>el(),addEventListener:rec('docListen')},
 setInterval:()=>0,
};
vm.createContext(ctx);
vm.runInContext(`
var SET={sound:false,impact:1},MODE='play',LOW=false,MOBILE=false,MID=false,PBUD=1,LANG12='tr',SURFACE_HAZE276=1;
var C_FIRE=[[1,.5,.1]],TEX={blood:[1],scorch:2,crack:3},FX13={on:true},KOR182={reduce:{matches:false}};
var AU={ctx:null},NET={on:false},ST={maxHp:100,aspd:1};
var Z={kind:'dungeon',enemies:[],corpses:[]};
var SKILLS={b:{a:'arc'}};
var P={x:0,z:0,face:0,cls:'sovalye',load:['b'],combo:0,hp:100,dead:false,streak:0,rig:null,pdBuff:0};
var calls={};const cnt=n=>(...a)=>{calls[n]=(calls[n]||0)+1;return calls[n+'_ret'];};
function hasM(){return false}
var ON={_:{},add(ev,fn,p,id){(this._[ev]=this._[ev]||[]).push(fn);return fn},emit(ev,...a){for(const f of this._[ev]||[])f(...a)}};
var XTICK=[];
var tone=cnt('tone'),nz=cnt('nz'),playS=()=>false,sfx=cnt('sfx'),vPlay=cnt('vPlay'),camPunch=cnt('camPunch'),bigMsg=cnt('bigMsg'),bcast=cnt('bcast'),zoneKey=()=>'z';
var afterQ=[];function after(t,f){afterQ.push(f)}
var hitArea=(...a)=>{calls.hitArea=(calls.hitArea||0)+1;calls.hitAreaArgs=a;};
var skillInst=k=>({key:k,stun:1});
var spawnProj=cnt('spawnProj');
var hitstop=cnt('hitstop'),slowmo=cnt('slowmo'),shake=cnt('shake'),rumble=cnt('rumble'),critFlash=cnt('critFlash'),flashFx=cnt('flashFx'),ringFx=cnt('ringFx');
var decal=cnt('decal'),impactDecal=cnt('impactDecal'),smoke=cnt('smoke'),sparks=cnt('sparks'),fireBurst=cnt('fireBurst'),boltFx=cnt('boltFx'),blood=cnt('blood');
var PA={emit:cnt('PA')},PN={emit:cnt('PN')};
function fxLv110(){return 1}
var debris=[];function spawnDebris(...a){debris.push(a)}
function pick(a){return a[0]}
function qn(n){return n}
var v5Float=cnt('v5Float');function T16(a){return a}
var VURUS428={on:()=>false};
function aimTarget(){return null}
var moved=[];function moveEnt(o,dx,dz){moved.push([dx,dz]);o.x+=dx;o.z+=dz;}
var DUEL279={owns:()=>false};
function calcStats(){ST.aspd=1}
function netRecv(){return 'orig'}
var killed=[];function killFX(e,info){killed.push([e,info]);}
function setHTML(){return '<x>'}
var saveSet=cnt('saveSet'),renderPanel=cnt('renderPanel');
`,ctx);
for(const f of['src/js/x/436_ofke_zinciri.js','src/js/x/437_dusman_tepkisi.js','src/js/x/438_hareket_canlisi.js'])vm.runInContext(read(f),ctx,{filename:f});
const R=s=>vm.runInContext(s,ctx);
const Z436=R('ZINCIR436'),G=R('GORE437'),H=R('HAREKET438');
const tick=(ms=16)=>{clock+=ms;R('for(const f of XTICK)f(.016)');};
const flush=()=>R('while(afterQ.length)afterQ.shift()()');

/* 1) 8 kesintisiz 3'lü kombo → bitiriş; her kombo sonu bir düşmana değmeli */
function combo(hit=true){
 for(const c of[0,1,2]){R(`P.combo=${c}`);R(`ON.emit('skill',0)`);
  if(c===2&&hit){clock+=30;R(`ON.emit('hit',{x:1,z:1},{key:'b'},10,false)`);}
  tick(300);}
}
for(let i=0;i<7;i++)combo();
assert.equal(Z436.S.n,7);
assert.equal(R('calls.hitArea||0'),0);
combo();
assert.equal(Z436.S.n,0,'8. zincirde sayaç sıfırlanır');
assert.equal(R('calls.bigMsg'),1,'bitiriş adı gösterilir');
flush();
assert.equal(R('calls.hitArea'),1,'bitiriş alan hasarı verir');
const [ax,az,ar,as,am]=R('calls.hitAreaArgs');
assert.equal(as.fin436,1);assert.equal(am,3.6);assert.equal(ar,4.4);

/* 2) kopma: kombo yarıda kalınca */
combo();combo();assert.equal(Z436.S.n,2);
R('P.combo=0;ON.emit("skill",0)');tick();R('P.combo=1;ON.emit("skill",0)');tick();
R('P.combo=0;ON.emit("skill",0)');tick();
assert.equal(Z436.S.n,0,'yarım kalan kombo zinciri koparır');
/* zaman aşımı */
combo();assert.equal(Z436.S.n,1);tick(2500);assert.equal(Z436.S.n,0,'2,4 sn boşluk koparır');
/* ağır darbe */
combo();R('ON.emit("hurt",20)');assert.equal(Z436.S.n,0,'canın %12 fazlası koparır');
combo();R('ON.emit("hurt",5)');assert.equal(Z436.S.n,1,'küçük darbe koparmaz');
/* ıska sayılmaz ama koparmaz */
combo(false);assert.equal(Z436.S.n,1);combo();assert.equal(Z436.S.n,2);
/* kapalı ayar */
R('SET.zincir436=false');Z436.brk();combo();assert.equal(Z436.S.n,0);R('SET.zincir436=true');
/* tüm sınıfların bitirişi tanımlı */
for(const c of['sovalye','cadi','avci','rahip','arbalet','dansci','rahibe','bekci'])assert(Z436.CL[c],c);
R('P.cls="cadi"');Z436.finisher();flush();assert(R('calls.boltFx')>0,'cadı bitirişi yıldırım çizer');R('P.cls="sovalye"');

/* 3) kırılma ödülü ve çarpanlar */
const e1={x:1,z:1,brkT:clock+500};const C={m:1};
R('x=>ON.emit("preHit",x[0],{key:"b"},x[1])')([e1,C]);
assert.equal(C.m,1.6);assert.equal(C.crit,true);
const C2={m:1};R('x=>ON.emit("preHit",x[0],{key:"b"},x[1])')([e1,C2]);assert.equal(C2.m,1,'kırılma ödülü bir kez');
R('P.hp=20');tick();const C3={m:1};R('x=>ON.emit("preHit",x[0],{key:"b"},x[1])')([{x:0,z:0},C3]);assert.equal(C3.m,1.1,'adrenalin +%10');
R('P.hp=100');tick();
R('P.streak=6');tick();R('calcStats()');assert.equal(R('ST.aspd'),1.08,'coşku saldırı hızı');
R('P.streak=0');tick(4100);assert.equal(Z436.S.ks,0);
/* uzak oyuncunun bitirişi */
assert.equal(R('netRecv(null,{k:"x"})'),'orig');
R('NET.on=true;NET.pid=1;NET.remote={}');
const before=R('calls.hitArea');R('netRecv(null,{k:"oz436",i:2,zk:"z",x:1,z:1,c:"avci"})');flush();
assert.equal(R('calls.hitArea'),before,'uzaktaki bitiriş hasar vermez');R('NET.on=false');

/* 4) düşman tepkisi */
const mk=(o={})=>{const root=new THREE.Group(),r={root,mats:[]};
 for(const k of['body','armL','armR','legL','legR','head']){r[k]=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,.1));root.add(r[k]);}
 return Object.assign({x:2,z:0,d:{rig:'humanoid',col:0x802020,sc:1},rig:r,ail:{},max:100,hp:0,dead:.01},o);};
const kfx=(e,info)=>R('x=>killFX(x[0],x[1])')([e,info]);
/* patlama: büyük taşma */
let e=mk();kfx(e,{over:1.5,dx:1,dz:0});
assert.equal(e.gone,1);assert.equal(e.rig.root.visible,false);assert(R('debris.length')>=8,'parçalar saçılır');
assert.equal(R('killed.length'),0,'patlamada eski ölüm efekti çalışmaz');
/* patron parçalanmaz */
clock+=500;e=mk({boss:true});kfx(e,{over:3,dx:1,dz:0});assert.notEqual(e.gone,1);assert.equal(R('killed.length'),1);
/* buz kırılması eski yolda kalır */
clock+=500;e=mk({ail:{frozen:1}});kfx(e,{over:3});assert.notEqual(e.gone,1);
/* uzuv: kritik vuruş, tam ayar; olasılık kendi dizisinden, birkaç denemede en az bir kol kopar */
let cut=0;for(let i=0;i<8;i++){clock+=500;e=mk();R('debris.length=0');kfx(e,{crit:true,over:.1,dx:1,dz:0});
 if(!e.rig.armL.visible||!e.rig.armR.visible){cut++;assert(R('debris.length')>=1);assert(R('debris[0][8]')&&R('debris[0][8].isObject3D'),'kopan parça nesnenin kopyası');}}
assert(cut>=3,'kritik ölümlerin çoğunda uzuv kopar: '+cut);
/* bütçe: aynı pencerede en çok 4 patlama (masaüstü) */
clock+=500;let n=0;for(let i=0;i<8;i++){e=mk();kfx(e,{over:2,dx:1,dz:0});if(e.gone)n++;}assert.equal(n,4);
/* kapalı ayar: kesik/kopma yolları eski fonksiyona sıfır taşma ile gider */
clock+=500;R('SET.gore437=0;killed.length=0');e=mk();kfx(e,{over:2,crit:true,part393:'x'});
assert.notEqual(e.gone,1);const inf=R('killed[0][1]');assert.equal(inf.over,0);assert.equal(inf.crit,false);assert.equal(inf.part393,null);
R('SET.gore437=2');
/* bitiriş yakınında ölen düşman patlar */
clock+=500;R('P.x=0;P.z=0;P.cls="sovalye"');Z436.S.fx.t=clock;Z436.S.fx.x=0;Z436.S.fx.z=0;Z436.S.fx.r=4.4;
e=mk({x:1});kfx(e,{over:0,dx:1,dz:0});assert.equal(e.gone,1,'bitirişle ölen düşman parçalanır');
/* diz çökme */
e=mk({dead:0,rar:0});e.rig.kind='h';e.rig.root.position.y=0;
R('x=>ON.emit("hit",x,{combo:2,key:"b"},10,false)')(e);assert(e.kn437>0);
R('Z.enemies=[]').push?.(e);R('x=>Z.enemies.push(x)')(e);
R('ON.emit("enemies",.1)');assert(e.rig.root.position.y<0,'diz çöker');
for(let i=0;i<6;i++)R('ON.emit("enemies",.1)');assert.equal(e.rig.root.position.y,0);assert.equal(e.rig.root.rotation.x,0,'eski duruşa döner');
/* yanarak yaşayan düşman */
const pa=R('calls.PA||0');e.ail.ign=2;for(let i=0;i<6;i++)R('ON.emit("enemies",.016)');assert(R('calls.PA')>pa,'tutuşan düşmandan alev');
/* ayar satırları */
const html=R('setHTML()');assert(html.includes('data-gore437="0"')&&html.includes('data-oz436="0"'));

/* 5) hareket */
R('Z.enemies=[];moved.length=0;P.x=0;P.z=0;P.face=0;P.combo=1');R('ON.emit("skill",0)');
assert.equal(R('moved.length'),1);assert(Math.abs(R('moved[0][1]')-.22)<1e-9,'hedef yokken yarım adım');
R('moved.length=0;P.combo=0');R('ON.emit("skill",0)');assert.equal(R('moved.length'),0,'ilk vuruşta adım yok');
R('P.combo=2;Z.enemies=[{x:0,z:.8}]');R('ON.emit("skill",0)');assert.equal(R('moved.length'),0,'önde düşman varken kaymaz');
R('Z.enemies=[]');
const root=new THREE.Group();const rig={root};for(const k of['head','chest','armL','armR'])root.add(rig[k]=new THREE.Group());
R('x=>{P.rig=x}')(rig);const pa2=R('calls.PA||0');R('P.pdBuff=2.5');tick();assert(R('calls.PA')-pa2>=12,'kusursuz kaçışta gölge kopyalar');
/* bekleme efekti 2,5 sn sonra */
R('P.pdBuff=0;P.cls="cadi";P.moving=0;P.act=null;P.busy=0;P.roll=0');const pa3=R('calls.PA');
for(let i=0;i<120;i++)tick(16);assert.equal(R('calls.PA'),pa3);for(let i=0;i<60;i++)tick(16);assert(R('calls.PA')>pa3,'beklerken sınıf efekti');
console.log('dovus436 tamam');
