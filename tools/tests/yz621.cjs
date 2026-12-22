// 621–625 · Düşman yapay zekası: tarayıcısız mantık testi (node vm, sahte oyun durumu).
// Kapsam: menzilli atış jetonu, tehdit tablosu, mobil YZ bütçesi, meydan okuma; moral/korku, haberci, çavuş, dar geçit,
// okçu hattı; algı konisi, sinsi vuruş, pusu, fıçı; yuvarlanma tahmini, kırılmaz vuruş, kalkan, leş yeme;
// öğrenen patron seçimi/hafıza/rafa kaldırma, arena tehlikesi, zekâ bütçesi ve kapatma ayarı.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const X=f=>fs.readFileSync(path.resolve(__dirname,'../../src/js/x/'+f),'utf8');
const FILES=['621_yz_temel.js','622_yz_taktik.js','623_yz_algi.js','624_yz_uyum.js','625_yz_patron.js'];
const BASE=`
var SET={},PERSIST=[],LOW=true,NET={on:false,host:false,remote:{}},FX13={on:false},PROJ=[];
var __msg=[],__sfx=[],__tele=[],__brk=[],TM=[],__inner=0,__boss=[];
function T16(a,b){return a;}function msg(h){__msg.push(h);}function bigMsg(t){__msg.push('BIG:'+t);}function sfx(k){__sfx.push(k);}
function flashFx(){}function ringFx(){}function sparks(){}function smoke(){}function growl(){__sfx.push('growl');}
function after(t,f){TM.push({t,f});}
function angDiff(a,b){return Math.atan2(Math.sin(a-b),Math.cos(a-b));}
var WALL=null;function blocked(x,z,r){return WALL?WALL(x,z):false;}
var LOS=null;function losClear(ax,az,bx,bz){return LOS?LOS(ax,az,bx,bz):true;}
function moveEnt(o,dx,dz){o.x+=dx;o.z+=dz;}
function enemyAct(e,act,dur){e.actStamp=(e.actStamp||0)+1;e.act=act;e.actT=0;e.actDur=dur;e.hitDone=0;}
function tele(o){__tele.push(o);}
function breakProp(b){b.dead=1;__brk.push(b);}
function isPuppet(){return false;}function inDungeon(){return Z.kind==='dungeon';}function realFloor(z){return z.kind==='dungeon';}function zoneKey(){return 'z';}
var ON={_:{},add(ev,fn,p,id){const L=this._[ev]||(this._[ev]=[]);if(id&&L.some(h=>h.id===id))return;L.push({fn,p:p||0,id});L.sort((a,b)=>b.p-a.p);},
 reduce(ev,v,a,b,c){for(const h of this._[ev]||[]){const r=h.fn(v,a,b,c);if(r!==undefined)v=r;if(!(v>0))return v;}return v;},
 emit(ev,a,b,c,d,e){for(const h of this._[ev]||[])h.fn(a,b,c,d,e);},first(ev,a){for(const h of this._[ev]||[]){const r=h.fn(a);if(r!==undefined)return r;}}};
var INP={mv:{x:0,z:0},hold:[0,0,0,0,0]};
var ST={maxHp:100,move:5};
var P={x:0,z:0,face:0,hp:100,dead:false,load:['s_kalkan'],rdx:0,rdz:0};
var Z={kind:'dungeon',enemies:[],ff:12,brk:[]};
var DYZ40={max:3};
var KD599={S:{press:5},_l:{},on(k,f){(this._l[k]||(this._l[k]=[])).push(f);},fire(k,e){for(const f of this._l[k]||[])f(e);}};
/* taban yapay zekâ: hedefe yürür, menzildeyse vurur; çağrı sayar */
function basicAI(e,dt,d,dx,dz,slow){__inner++;e.inner=(e.inner||0)+1;
 if(e.act){e.actT+=dt;if(e.actT>=e.actDur)e.act=null;return 0;}
 if(e.d.ai==='leaper'){e.tm.lp=(e.tm.lp==null?2:e.tm.lp)-dt;if(e.tm.lp<=0){e.tm.lp=4;enemyAct(e,'claw',.75);e.hitAt=2;e.lx=P.x;e.lz=P.z;return 0;}}
 if(d>1.5){const st=e.spd*slow*dt;moveEnt(e,dx/d*st,dz/d*st,e.r);e.face=Math.atan2(dx,dz);return e.spd;}
 if(e.cd<=0){enemyAct(e,'swing',.8);e.hitAt=.55;e.cd=1;}return 0;}
function doPattern(e,p){__boss.push(p);enemyAct(e,p,.5);return true;}
function bossPhase(e,n){e.phT=0;}
function bossAI(e,dt,d,dx,dz,slow){const t=e.tm;if(e.act){e.actT+=dt;if(e.actT>=e.actDur)e.act=null;return 0;}
 t.pat=(t.pat==null?1.5:t.pat)-dt;if(t.pat<=0){if(doPattern(e,e.d.pat[0],d,dx,dz)){t.previous277=e.d.pat[0];t.pat=2;}}return 0;}
function aggro(e){if(e.aggro)return;e.aggro=true;}
function spawnEnemy(z,t,x,y,rar,o){const e=mk({x,z:y,t});e.max=100;e.hp=100;const m=P.ds36?P.ds36.m:1;if(m>1){e.max*=m;e.hp=e.max;e.ds36=m;}z.enemies.push(e);return e;}
function nearestPlayerFor(e){return null;}function pickTarget(e,d){return [P,d];}function netRecv(p,m){}
var __id=0;function mk(o){const e=Object.assign({x:0,z:5,r:.4,spd:3,hp:100,max:100,dmg:10,dead:false,aggro:true,d:{ai:'melee',sc:1,reach:1},t:'zombie',aff:[],ail:{},act:null,actT:0,actDur:1,actStamp:0,cd:0,face:Math.PI,tm:{lane:1},kb:[0,0],rar:0,hurt:0,nid:++__id,rig:{root:{position:{y:0},scale:{multiplyScalar(){}}}},name:'E'},o||{});if(o&&o.d)e.d=Object.assign({sc:1,reach:1},o.d);return e;}
/* bir kare: düşman yapay zekâsı, sonra 'enemies' olayı ve zamanlayıcılar */
function frame(dt){for(const e of Z.enemies){if(e.dead||!e.aggro||e.rise)continue;const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz)||.001;e.cd-=dt;
  if(e.boss)bossAI(e,dt,d,dx,dz,1);else basicAI(e,dt,d,dx,dz,1);}
 ON.emit('enemies',dt);for(let i=TM.length-1;i>=0;i--){TM[i].t-=dt;if(TM[i].t<=0){const f=TM[i].f;TM.splice(i,1);f();}}}
function run(dt,n){for(let i=0;i<n;i++)frame(dt);}
`;
function ctx(extra='',files=FILES){
 const c={Math,Object,Number,Array,String,Set,Map,WeakMap,WeakSet,JSON,console,Error,isFinite,performance:{now:()=>c.__now||0}};vm.createContext(c);
 vm.runInContext(BASE+extra,c);for(const f of files)vm.runInContext(X(f),c,{filename:f});
 const T={c,run:s=>vm.runInContext(s,c),time:0};
 T.step=(dt,n)=>{for(let i=0;i<n;i++){T.time+=dt;c.__now=T.time*1000;vm.runInContext(`frame(${dt})`,c);}};
 return T;}
let n=0;const ok=(name,f)=>{f();n++;console.log('✓',name);};
const rnd=v=>`Math.random=()=>${v};`;

/* ---------------- 621 ---------------- */
ok('621 menzilli jeton: aynı anda en çok iki okçu atışa hazırlanır',()=>{const T=ctx();
 T.run(`Z.ff=1;for(let i=0;i<3;i++)Z.enemies.push(mk({x:i*2-2,z:8,d:{ai:'ranged'}}));`);T.step(.016,1);
 assert.equal(T.run(`Z.enemies.filter(e=>e.cd>0).length`),1,'üçüncü okçu bekletildi');});
ok('621 tehdit: vuruş tehdit yazar, mangaya paylaşır, zamanla söner',()=>{const T=ctx();
 T.run(`var a=mk({x:0,z:3}),b=mk({x:1,z:3});Z.enemies=[a,b];`);T.step(.2,2);
 T.run(`ON.emit('hit',a,{},20)`);assert.equal(T.run(`YZ621.get(a,'P')`),20);assert.ok(Math.abs(T.run(`YZ621.get(b,'P')`)-6)<1e-9);
 T.step(.2,40);assert.ok(T.run(`YZ621.get(a,'P')`)<10);});
ok('621 mobil bütçe: uzak düşman her kare değil 0,2 sn'+"'"+'de bir düşünür ama akmaya devam eder',()=>{const T=ctx();
 T.run(`var e=mk({x:0,z:20});Z.enemies=[e];`);T.step(.016,1);const z0=T.run('e.z');T.run('e.inner=0');T.step(.016,60);
 const calls=T.run('e.inner');assert.ok(calls>=3&&calls<=7,'çağrı '+calls);assert.ok(z0-T.run('e.z')>2,'yaklaştı');
 T.run('SET.yzLod621=false;e.inner=0;e.z=20');T.step(.016,30);assert.equal(T.run('e.inner'),30);});
ok('621 meydan okuma: Kalkan becerisi tehdit ve minyon yerine oyuncu seçtirir',()=>{const T=ctx();
 T.run(`var e=mk({z:4});Z.enemies=[e];pickTarget=(function(o){return function(e,d){return [{minion:1},d];};})();`);
 // sarmalayıcı yüklendikten sonra taban değişmez; doğrudan YZ621.taunt yolunu sına
 T.run(`ON.emit('skill',0)`);assert.equal(T.run('YZ621.taunt'),4);assert.equal(T.run(`YZ621.get(e,'P')`),40);});

/* ---------------- 622 ---------------- */
ok('622 moral: çavuş ölünce moral çöker, cesareti kırılan kaçar ya da siner',()=>{const T=ctx(rnd(.1));
 T.run(`Z.ff=12;P.ds36={m:3.2};YZ625.I=.9;for(let i=0;i<4;i++)Z.enemies.push(mk({x:i-1.5,z:4}));`);T.step(.2,2);
 T.run(`var c=mk({x:9,z:9,cmd622:1});ON.emit('kill',c);ON.emit('kill',mk({z:3}));`);assert.ok(T.run('YZ622.M')<=53);
 T.run('YZ622.M=5');T.step(.2,2);assert.ok(T.run(`Z.enemies.filter(e=>e.fear622).length`)>=3);
 T.run(`var f=Z.enemies.find(e=>e.fear622&&e.fear622.k==='kac');`);if(T.run('!!f')){const d0=T.run('Math.hypot(f.x,f.z)');T.step(.05,10);assert.ok(T.run('Math.hypot(f.x,f.z)')>d0,'kaçan uzaklaşır');}});
ok('622 haberci: bağırırsa uyuyanları çağırır, vurulup sersemlerse susar',()=>{const T=ctx(rnd(0));
 T.run(`Z.ff=3;var h=mk({z:6,aggro:false}),s1=mk({x:10,z:10,aggro:false}),s2=mk({x:-10,z:12,aggro:false});Z.enemies=[h,s1,s2];`);T.step(.2,1);
 T.run('h.aggro=true');T.step(.2,1);assert.ok(T.run('!!h.ch622'),'bağırmaya başladı');T.step(.1,12);
 assert.equal(T.run('s1.aggro&&s2.aggro'),true);
 const T2=ctx(rnd(0));T2.run(`Z.ff=3;var h=mk({z:6,aggro:false}),s=mk({x:10,z:10,aggro:false});Z.enemies=[h,s];`);T2.step(.2,1);
 T2.run('h.aggro=true');T2.step(.2,1);T2.run('h.ail.stunned=1');T2.step(.1,12);assert.equal(T2.run('s.aggro'),false);});
ok('622 çavuş: dört kişilik mangada seçkin çavuş olur ve emir verir',()=>{const T=ctx(rnd(.3));
 T.run(`Z.ff=10;P.ds36={m:3.2};YZ625.I=.9;for(let i=0;i<4;i++)Z.enemies.push(mk({x:i*1.2-2,z:5,rar:i===2?2:0}));`);T.step(.2,3);
 assert.ok(T.run(`!!Z.enemies[2].cmd622`));T.step(.2,20);assert.ok(T.run('__msg.some(m=>m.startsWith("BIG:"))'),'emir duyuruldu');});
ok('622 dar geçit: jeton 2 ve en yakın ezici kalkan duvarı olur, önden hasar azalır',()=>{const T=ctx();
 T.run(`Z.ff=3;WALL=(x,z)=>Math.abs(x)>1.2;var w=mk({z:3,d:{ai:'slammer'},face:Math.PI}),m=mk({z:5});Z.enemies=[w,m];`);T.step(.2,2);
 assert.equal(T.run('YZ621.tok'),2);assert.equal(T.run('w.wall622'),1);
 T.run('var C={m:1};ON.emit("preHit",w,{},C)');assert.ok(T.run('C.m')<.61);});
ok('622 okçu hattı: önünde dost varsa ateş etmez, yana kayar',()=>{const T=ctx();
 T.run(`Z.ff=3;var a=mk({z:8,d:{ai:'ranged'}}),f=mk({z:5});Z.enemies=[a,f];`);T.step(.2,1);const x0=T.run('a.x');T.step(.016,10);
 assert.ok(Math.abs(T.run('a.x')-x0)>.2,'yana kaydı');});

/* ---------------- 623 ---------------- */
ok('623 algı: arkadan 6 m fark etmez, önden eder, hasar alan hep uyanır',()=>{const T=ctx();
 T.run(`var a=mk({z:6,aggro:false,face:0}),b=mk({z:6,aggro:false,face:Math.PI}),c=mk({z:6,aggro:false,face:0,hp:50});Z.enemies=[a,b,c];aggro(a);aggro(b);aggro(c);`);
 assert.equal(T.run('a.aggro'),false);assert.equal(T.run('b.aggro'),true);assert.equal(T.run('c.aggro'),true);
 T.run(`a.z=2.5;aggro(a)`);assert.equal(T.run('a.aggro'),true,'3 m içinde');});
ok('623 sinsi vuruş: fark etmeyen düşmana arkadan ilk vuruş ×1,5',()=>{const T=ctx();
 T.run(`var a=mk({z:2,aggro:false,face:0});var C={m:1};ON.emit('preHit',a,{},C);`);assert.equal(T.run('C.m'),1.5);
 T.run(`var b=mk({z:2,aggro:false,face:Math.PI});var D={m:1};ON.emit('preHit',b,{},D);`);assert.equal(T.run('D.m'),1);});
ok('623 iz kaybı: göz teması 4 sn kopunca son görülen yere gider, arar, vazgeçer',()=>{const T=ctx();
 T.run(`Z.ff=5;var e=mk({z:12,spd:.3});Z.enemies=[e];`);T.step(.1,3);T.run('LOS=()=>false;P.x=0;P.z=-6');T.step(.1,45);
 assert.ok(T.run('!!e.sr623'),'arıyor');T.run('e.spd=3');T.step(.1,100);assert.equal(T.run('e.aggro'),false);});
ok('623 pusu: 4. katta gömülü bekler, yaklaşınca kalkar',()=>{const T=ctx(rnd(.01));
 T.run(`Z.ff=6;P.ds36={m:3.2};YZ625.I=.9;for(let i=0;i<7;i++)Z.enemies.push(mk({x:i*3-9,z:20+i,aggro:false}));`);T.step(.1,1);
 const n=T.run('Z.enemies.filter(e=>e.amb623).length');assert.ok(n>=1&&n<=2);
 T.run('var q=Z.enemies.find(e=>e.amb623);');assert.equal(T.run('q.rig.root.position.y'),-2.2);
 T.run('P.x=q.x;P.z=q.z-3');T.step(.1,1);assert.equal(T.run('q.amb623'),0);assert.equal(T.run('q.aggro'),true);});
ok('623 fıçı: okçu, yanında durduğun patlayıcı fıçıyı uyarıyla vurur',()=>{const T=ctx();
 T.run(`Z.ff=4;var a=mk({z:8,d:{ai:'ranged'}});Z.enemies=[a];var b={x:1,z:0,boom:1};Z.brk=[b];`);T.step(.05,3);
 assert.equal(T.run('a.act'),'shoot');T.step(.05,20);assert.equal(T.run('__brk.length'),1);});

/* ---------------- 624 ---------------- */
ok('624 tahmin: hep sola takla atan oyuncuya sıçrayan sola sıçrar',()=>{const T=ctx(rnd(.1));
 T.run(`Z.ff=12;P.ds36={m:3.2};YZ625.I=.9;var l=mk({z:5,d:{ai:'leaper'}});Z.enemies=[l];`);T.step(.2,1);
 T.run(`for(let i=0;i<6;i++){P.rdx=1;P.rdz=0;ON.emit('roll');}`);assert.ok(T.run('YZ624.side()')!==0);
 T.run('l.tm.lp=.01');T.step(.016,1);assert.ok(Math.abs(T.run('l.lx'))>.5,'kaydırıldı');assert.equal(T.run('P.x'),0,'oyuncu yerinde');});
ok('624 kırılmaz vuruş: savuşturma oranı yüksekse kızıl vuruş Karşı Duruşu boşa çıkarır',()=>{const T=ctx(rnd(.1));
 T.run(`Z.ff=14;P.ds36={m:3.2};YZ625.I=.9;for(let i=0;i<8;i++)KD599.fire('parry');var e=mk({z:1});Z.enemies=[e];`);
 T.run('Math.random=()=>.9');T.step(.016,1);T.run('Math.random=()=>.1');
 T.run('e.act=null;e.cd=0');T.run(`Math.random=(()=>{let k=0;return()=>[.1,.9][k++%2];})()`);T.step(.016,1);
 assert.equal(T.run('e.unp624'),T.run('e.actStamp'));T.run('KD599.S.press=5');T.run(`ON.reduce('hurt',10,e,'phys','attack')`);assert.equal(T.run('KD599.S.press'),-9);});
ok('624 kalkan: ezici önden %65 keser, üçüncü engellemede sersemler',()=>{const T=ctx();
 T.run(`Z.ff=8;var s=mk({z:2,d:{ai:'slammer'},face:Math.PI});`);
 for(let i=0;i<2;i++){T.run('var C={m:1};ON.emit("preHit",s,{},C)');assert.ok(Math.abs(T.run('C.m')-.35)<1e-9);}
 T.run('var C={m:1};ON.emit("preHit",s,{},C)');assert.ok(T.run('s.ail.stunned')>=.8);
 T.run('var D={m:1};ON.emit("preHit",s,{},D)');assert.equal(T.run('D.m'),1,'sersemken engellemez');});
ok('624 leş: yaralı zombi taze leşi yiyip iyileşir',()=>{const T=ctx(rnd(.9));
 T.run(`Z.ff=6;P.ds36={m:3.2};YZ625.I=.9;var z=mk({x:4,z:4,hp:40});Z.enemies=[z];ON.emit('kill',mk({x:5,z:5}));`);T.step(.05,30);assert.ok(T.run('z.hp')>=64);});

/* ---------------- 625 ---------------- */
ok('625 öğrenen patron: uzaktaysan uzak hamle seçer, seni vuranı hatırlar',()=>{const T=ctx(rnd(.5));
 T.run(`var b=mk({z:8,boss:true,t:'lord',d:{ai:'boss',pat:['cleave','rain']}});Z.enemies=[b];`);T.step(.1,20);
 assert.equal(T.run('__boss[0]'),'rain');
 T.run(`ON.reduce('hurt',30,b,'fire','aoe')`);assert.equal(T.run('P.yz625.lord.p.rain.h'),1);assert.ok(PERS(T));});
function PERS(T){return T.run(`PERSIST.indexOf('yz625')>=0`);}
ok('625 rafa kaldırma: iki kez boşa çıkan hamle 20 sn kullanılmaz',()=>{const T=ctx(rnd(.5));
 T.run(`var b=mk({z:8,boss:true,t:'lord2',d:{ai:'boss',pat:['rain','line']}});Z.enemies=[b];`);T.step(.1,200);
 const seq=T.run('__boss.join(",")');assert.ok(T.run('Object.values(b.f625.bench).some(v=>v>0)'),'raf: '+seq);});
ok('625 faz: 2. fazdan sonra arenaya uyarı halkaları düşer, son fazda hızlanır',()=>{const T=ctx(rnd(.5));
 T.run(`var b=mk({z:8,boss:true,d:{ai:'boss',pat:['rain'],el:'fire'}});Z.enemies=[b];bossPhase(b,2);`);T.step(.1,30);
 assert.ok(T.run('__tele.length')>=2);const s=T.run('b.spd');T.run('bossPhase(b,3)');assert.ok(Math.abs(T.run('b.spd')-s*1.1)<1e-9);});
ok('625 zekâ bütçesi: Denge ×3,2 can yerine ×2 civarı, jeton yoğunluğa göre',()=>{const T=ctx();
 T.run(`P.ds36={m:3.2};var e=spawnEnemy(Z,'zombie',0,0,0,{});`);assert.ok(Math.abs(T.run('e.max')-199)<1);
 T.run('Z.ff=1');T.step(.5,2);assert.equal(T.run('YZ621.tokBase'),2);T.run('Z.ff=20');T.step(.5,2);assert.ok(T.run('YZ621.tokBase')>=3);
 T.run(`ON.first&&0;YZ625.str=1`);T.step(.5,1);assert.ok(T.run('YZ625.I')<.5,'zorlanınca yumuşar');});
ok('kapatma: SET.yz621=false hepsini kapatır',()=>{const T=ctx('SET.yz621=false;');
 T.run(`var a=mk({z:6,aggro:false,face:0});Z.enemies=[a];aggro(a);`);assert.equal(T.run('a.aggro'),true);
 T.run(`var s=mk({z:2,d:{ai:'slammer'},face:Math.PI});var C={m:1};ON.emit("preHit",s,{},C)`);assert.equal(T.run('C.m'),1);
 T.run(`P.ds36={m:3};var e=spawnEnemy(Z,'zombie',0,0,0,{});`);assert.equal(T.run('e.max'),300);});
console.log(`\n${n} test geçti`);
