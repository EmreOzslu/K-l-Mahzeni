// 599–603 · Beş büyük gelişim: tarayıcısız mantık testi (node vm, sahte oyun durumu).
// Kapsam: Karşı Duruş penceresi/kenar/ezme/yön/menzil/ayar/misafir, denge kırılması ve Kül İnfazı, uyarı parıltısı;
// yapıya bakan özellik ağırlığı, Hatıralı şansı ve değeri, hedefli nadir, ipucu satırı; Kül Yükü kademeleri;
// patron konuşma tetikleri ve hafızası; katmanlı müzik durumları, gecikmeli iniş, klasik müziğe geri dönüş, eş zamanlı başlatma.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const X=f=>fs.readFileSync(path.resolve(__dirname,'../../src/js/x/'+f),'utf8');
const BASE=`
var MODE='play',SET={sound:true},XTICK=[],PERSIST=[],LOW=false,NET={on:false,host:false};
var __fx=[],__msg=[],__sfx=[];
function T16(a,b){return a;}function msg(h){__msg.push(h);}function bigMsg(t){__msg.push('BIG:'+t);}function sfx(k){__sfx.push(k);}
function hitstop(){}function shake(){}function camPunch(){}function flashFx(){__fx.push('flash');}function ringFx(){__fx.push('ring');}function sparks(){}function styAdd(){}
function saveSet(){}function renderPanel(){}function setHTML(){return '';}function guestNet(){return NET.on&&!NET.host;}
var ON={_:{},add(ev,fn,p,id){(this._[ev]||(this._[ev]=[])).push({fn,p:p||0,id});this._[ev].sort((a,b)=>b.p-a.p);},
 reduce(ev,v,a,b,c){for(const h of this._[ev]||[]){const r=h.fn(v,a,b,c);if(r!==undefined)v=r;if(!(v>0))return v;}return v;},
 emit(ev,a,b,c,d){for(const h of this._[ev]||[])h.fn(a,b,c,d);},first(ev,a){for(const h of this._[ev]||[]){const r=h.fn(a);if(r!==undefined)return r;}}};
var INP={hold:[0,0,0,0,0],mDown:false,rDown:false};
var ST={maxHp:100,maxMp:100};
var P={x:0,z:0,face:0,hp:100,mp:10,dead:false,fl:[3,3],load:[],eq:{},ash522:0};
var Z={kind:'dungeon',enemies:[],alvl:40};
var document={body:{classList:{s:new Set(),add(k){this.s.add(k);},remove(k){this.s.delete(k);},toggle(k,v){if(v)this.s.add(k);else this.s.delete(k);return v;},contains(k){return this.s.has(k);}},appendChild(){}},
 createElement(){const el={id:'',innerHTML:'',textContent:'',classList:{s:new Set(),add(k){this.s.add(k);},remove(k){this.s.delete(k);},toggle(k,v){if(v)this.s.add(k);else this.s.delete(k);}},setAttribute(){},offsetWidth:1};el.firstChild={textContent:''};el.lastChild={textContent:''};return el;},addEventListener(){}};
function tick(dt,n){for(let i=0;i<(n||1);i++)for(const f of XTICK)f(dt);}
`;
function ctx(files,extra=''){
 const c={Math,Object,Number,Array,String,Set,Map,WeakMap,JSON,Promise,console,Error};vm.createContext(c);
 vm.runInContext(BASE+extra,c);for(const f of files)vm.runInContext(X(f),c,{filename:f});
 return{c,run:s=>vm.runInContext(s,c)};
}
let n=0;const ok=(name,f)=>{f();n++;console.log('✓',name);};

/* ---------------- 599 ---------------- */
const enemy=`function mk(o){return Object.assign({x:0,z:2,hp:100,max:100,dead:false,d:{ai:'melee',sc:1},aff:[],ail:{},act:null,actT:0,actDur:1,hitAt:.55,actStamp:1,rar:0},o||{});}`;
ok('599 karşı duruş: yeni basış + pencere içinde vuruş → hasar 0, karşı vuruş ve mana',()=>{const T=ctx(['599_karsi_durus.js'],enemy);
 T.run(`var e=mk();Z.enemies=[e];tick(.5);INP.hold[0]=1;tick(.05);`);
 assert.equal(T.run(`ON.reduce('hurt',20,e,'phys','attack')`),0);
 assert.ok(T.run('P.pdBuff')>2);assert.ok(T.run('P.mp')>10);assert.ok(T.run('e.ail.stunned')>=.8);assert.equal(T.run('P.kd599n'),1);});
ok('599 basılı tutmak, geç basış ve ezme sayılmaz',()=>{const T=ctx(['599_karsi_durus.js'],enemy);
 T.run(`var e=mk();Z.enemies=[e];tick(.5);INP.hold[0]=1;tick(.05);tick(.4);`);           // basış .4 sn önceydi
 assert.equal(T.run(`ON.reduce('hurt',20,e,'phys','attack')`),20);
 T.run(`INP.hold[0]=0;tick(.4);INP.hold[0]=1;tick(.05);tick(.2);INP.hold[0]=0;tick(.05);INP.hold[0]=1;tick(.05);`); // ikinci basış .25 sn sonra → ezme, sayılmaz
 assert.equal(T.run(`ON.reduce('hurt',20,e,'phys','attack')`),20);
 T.run(`INP.hold[0]=0;tick(.4);INP.hold[0]=1;tick(.05);`);
 assert.equal(T.run(`ON.reduce('hurt',20,e,'phys','attack')`),0);
 T.run(`tick(.05);`);assert.equal(T.run(`ON.reduce('hurt',20,e,'phys','attack')`),20,'bir basış tek savuşturma');});
ok('599 mermi, arka, uzak, ayar kapalı ve misafir savuşmaz',()=>{const T=ctx(['599_karsi_durus.js'],enemy);
 const press=()=>T.run(`INP.hold[0]=0;tick(.4);INP.hold[0]=1;tick(.05);`);
 T.run(`var e=mk();Z.enemies=[e];`);
 press();assert.equal(T.run(`ON.reduce('hurt',20,e,'fire','proj')`),20);
 press();T.run('e.z=-2');assert.equal(T.run(`ON.reduce('hurt',20,e,'phys','attack')`),20);T.run('e.z=2');
 press();T.run('e.z=6');assert.equal(T.run(`ON.reduce('hurt',20,e,'phys','attack')`),20);T.run('e.z=2');
 T.run('SET.kd599=false');press();assert.equal(T.run(`ON.reduce('hurt',20,e,'phys','attack')`),20);T.run('SET.kd599=true');
 T.run('NET.on=true');press();assert.equal(T.run(`ON.reduce('hurt',20,e,'phys','attack')`),20);T.run('NET.on=false');
 press();assert.equal(T.run(`ON.reduce('hurt',20,e,'phys','attack')`),0);});
ok('599 patron dengesi kırılır, Kül İnfazı tek vuruşta ×4 ve kritik, sonra kapanır',()=>{const T=ctx(['599_karsi_durus.js'],enemy);
 T.run(`var b=mk({boss:true,max:1000,hp:1000,stag:90});Z.enemies=[b];var br=0,inf=0;KD599.on('break',()=>br++);KD599.on('infaz',()=>inf++);`);
 T.run(`INP.hold[0]=0;tick(.4);INP.hold[0]=1;tick(.05);`);
 assert.equal(T.run(`ON.reduce('hurt',50,b,'phys','attack')`),0);
 assert.equal(T.run('b.stag'),0);assert.equal(T.run('b.ail.stunned'),3);assert.equal(T.run('br'),1);
 T.run('tick(.1)');assert.ok(T.run('KD599.infazTarget()===b'));
 T.run(`var C={m:1,crit:0};ON.emit('preHit',b,{},C);`);assert.equal(T.run('C.m'),4);assert.equal(T.run('C.crit'),1);assert.equal(T.run('inf'),1);
 T.run(`var C2={m:1,crit:0};ON.emit('preHit',b,{},C2);`);assert.equal(T.run('C2.m'),1,'ikinci vuruş normal');
 T.run(`var el=mk({rar:2,stag:0});KD599.openInfaz(el,'x');var C3={m:1};ON.emit('preHit',el,{},C3);`);assert.equal(T.run('C3.m'),6);
 T.run(`var far=mk({rar:2,z:9});KD599.openInfaz(far,'x');var C4={m:1};ON.emit('preHit',far,{},C4);`);assert.equal(T.run('C4.m'),1,'uzaktan infaz yok');});
ok('599 17_gfx kırılmasını yakalar ve parıltı saldırı başına bir kez',()=>{const T=ctx(['599_karsi_durus.js'],enemy);
 T.run(`var b=mk({lord:true,stag:80,z:3});Z.enemies=[b];tick(.05);b.stag=0;b.ail.stunned=3;tick(.05);`);
 assert.ok(T.run('b.inf599>0'));
 T.run(`var a=mk({z:1.5,act:'swing',actT:.3,actDur:1,actStamp:7});Z.enemies=[a];__fx.length=0;tick(.05);tick(.05);tick(.2);`);
 assert.equal(T.run(`__fx.filter(x=>x==='flash').length`),1);
 T.run(`a.actStamp=8;a.actT=.4;tick(.2);`);assert.equal(T.run(`__fx.filter(x=>x==='flash').length`),2);
 assert.ok(T.run(`P.kd599tip===1`),'ilk parıltıda ipucu');});

/* ---------------- 600 ---------------- */
const items=`var SKILLS={fb:{el:'fire',tags:['spell','projectile']},ar:{el:'phys',tags:['attack','melee']}};
var AFF=[{k:'life',a:8,b:20,w:10},{k:'fireP',a:8,b:20,p:1,w:5},{k:'physP',a:8,b:20,p:1,w:6},{k:'crit',a:1,b:3,f:1,p:1,w:5},{k:'spellP',a:8,b:22,p:1,w:6},{k:'aspd',a:4,b:10,p:1,w:5},{k:'fireRes',a:8,b:18,p:1,w:7}];
var EQS=['weapon','helm','armor','gloves','boots','belt','amulet','ring1','ring2'];
function wpick(list,wf){let t=0;for(const x of list)t+=wf(x);let r=Math.random()*t;for(const x of list){r-=wf(x);if(r<=0)return x;}return list[list.length-1];}
function tierM(){return 1;}function rollAff(a,il){const v=a.a+(a.b-a.a)*Math.random();return a.f?Math.round(v*10)/10:Math.max(1,Math.round(v));}
function affPool(it){return AFF.filter(a=>!it.mods.some(m=>m.k===a.k));}
function addRandMod(it){const pool=affPool(it);if(!pool.length)return false;const a=wpick(pool,x=>x.w||5);it.mods.push({k:a.k,v:rollAff(a,it.il)});return true;}
var UID=1;function makeGear(il,rar,slot){const it={id:UID++,kind:'gear',slot:slot||'ring',rar,il,mods:[],unid:false};for(let i=0;i<4;i++)addRandMod(it);return it;}
function nameItem(){}function modText(k,v){return k+' '+v;}
var __drops=[];function dropItem(it){__drops.push(it);}
function dropLoot(){for(let i=0;i<200;i++)__drops.push(makeGear(40,2));}
function tipHTML(it){return '<div class="tih"><div class="tic">i</div><h3>'+it.name+'</h3></div><div class="md">x</div>';}`;
ok('600 yapı profili: ateş büyücüsünde ateş ×2, fiziksel ×0,45, can aynı',()=>{const T=ctx(['600_kadim_ganimet.js'],items);
 T.run(`P.load=['fb'];var sc=KG600.profile();`);
 assert.equal(T.run(`KG600.weightOf(AFF[1],sc)`),10);assert.equal(T.run(`KG600.weightOf(AFF[2],sc)`),6*.45);assert.equal(T.run(`KG600.weightOf(AFF[0],sc)`),10);
 assert.equal(T.run(`KG600.weightOf(AFF[6],sc)`),7,'direnç değişmez');});
ok('600 ağırlık yalnız düşüşte: ateş yapısı ateş özelliğini fizikselden çok görür',()=>{const T=ctx(['600_kadim_ganimet.js'],items);
 T.run(`P.load=['fb'];__drops.length=0;dropLoot();var cnt=k=>__drops.reduce((s,it)=>s+it.mods.filter(m=>m.k===k).length,0);`);
 assert.ok(T.run(`cnt('fireP')>cnt('physP')*1.5`),'ateş > fiziksel');
 T.run(`__drops.length=0;for(let i=0;i<200;i++)__drops.push(makeGear(40,2));`);
 assert.ok(T.run(`Math.abs(cnt('fireP')-cnt('physP'))<cnt('fireP')`),'düşüş dışı (satıcı/zanaat) tarafsız kalır');
 assert.equal(T.run('KG600.S.drop'),0);});
ok('600 Hatıralı: il 25 altı yok, tavanlı, değer ×1,5',()=>{const T=ctx(['600_kadim_ganimet.js'],items);
 assert.equal(T.run('KG600.greaterChance(20)'),0);assert.ok(T.run('KG600.greaterChance(80)')<=.26);
 T.run('P.ash522=10');assert.ok(T.run('KG600.greaterChance(60)')>T.run('(P.ash522=0,KG600.greaterChance(60))'));
 assert.equal(T.run(`KG600.greaterVal({},10)`),15);assert.equal(T.run(`KG600.greaterVal({f:1},2.3)`),3.5);
 T.run(`P.load=['fb'];__drops.length=0;for(let k=0;k<5;k++)dropLoot();`);assert.ok(T.run(`__drops.some(it=>it.mods.some(m=>m.ka600))`),'il 40 düşüşünde görülür');});
ok('600 hedefli nadir en zayıf yuvaya ve yapına uygun özellikle; patron ölümü bir tane düşürür',()=>{const T=ctx(['600_kadim_ganimet.js'],items);
 T.run(`P.load=['ar'];for(const s of EQS)P.eq[s]={il:40,rar:3};P.eq.boots={il:5,rar:0};`);
 assert.equal(T.run('KG600.weakestSlot()'),'boots');
 T.run(`P.eq.boots={il:40,rar:3};delete P.eq.ring2;`);assert.equal(T.run('KG600.weakestSlot()'),'ring');
 T.run(`var it=KG600.targetedRare(40);`);assert.equal(T.run('it.rar'),2);assert.ok(T.run(`KG600.relevant(it,KG600.profile())>=1`));
 T.run(`__drops.length=0;ON.emit('kill',{boss:true,x:0,z:0});ON.emit('kill',{rar:0,x:0,z:0});`);assert.equal(T.run('__drops.length'),1);
 T.run(`NET.on=true;__drops.length=0;ON.emit('kill',{boss:true,x:0,z:0});NET.on=false;`);assert.equal(T.run('__drops.length'),0,'misafir düşürmez');});
ok('600 ipucu: başlığın hemen altına ◆ satırı ve yapına uygun etiketi',()=>{const T=ctx(['600_kadim_ganimet.js'],items);
 T.run(`P.load=['fb'];var it={kind:'gear',rar:2,name:'N',mods:[{k:'fireP',v:30,ka600:1},{k:'spellP',v:10},{k:'life',v:9}]};var h=tipHTML(it);`);
 assert.ok(T.run(`h.indexOf('</h3></div><div class="ka600">')>0`));assert.ok(T.run(`h.includes('Yapına uygun')&&h.includes('◆ Hatıralı: fireP 30')`));
 assert.ok(T.run(`!tipHTML({kind:'gear',rar:2,name:'N',unid:true,mods:[{k:'fireP',v:30,ka600:1}]}).includes('ka600')`),'tanımsızda gizli');});

/* ---------------- 601 ---------------- */
ok('601 Kül Yükü kademeleri, hafif/kapalı, kasaba ve dinlenme',()=>{const T=ctx(['601_kul_unutus.js']);
 const tier=a=>T.run(`P.ash522=${a};UN601.tierOf()`);
 assert.equal(tier(2),0);assert.equal(tier(3),1);assert.equal(tier(6),2);assert.equal(tier(10),3);
 T.run(`SET.unut601='hafif'`);assert.equal(tier(10),1);T.run(`SET.unut601='kapali'`);assert.equal(tier(10),0);T.run(`SET.unut601='acik'`);
 T.run(`Z.kind='town'`);assert.equal(tier(10),0);T.run(`Z.kind='dungeon';var DIN457={st:1}`);assert.equal(tier(10),0);T.run('DIN457.st=0');
 T.run(`P.ash522=9;tick(.6);`);assert.ok(T.run(`document.body.classList.contains('unut601c')&&document.body.classList.contains('unut601a')`));
 T.run(`P.ash522=0;tick(.6);`);assert.ok(T.run(`!document.body.classList.contains('unut601a')`));});

/* ---------------- 602 ---------------- */
ok('602 patron: ilk karşılaşma, yarı can, rövanş hafızası ve hız sınırı',()=>{const T=ctx(['599_karsi_durus.js','602_tepkili_patron.js'],enemy+`function flask(i){P.fl[i]--;}`);
 T.run(`var b=mk({boss:true,name:'Kül Bekçisi',aggro:true,max:100,hp:100});Z.enemies=[b];tick(.35);`);
 assert.ok(T.run(`BK602.L.intro.some(l=>l[0]===BK602.S.el.lastChild.textContent)`));assert.equal(T.run(`P.bark602['Kül Bekçisi'].m`),1);
 T.run(`flask(0);`);assert.ok(T.run(`BK602.L.intro.some(l=>l[0]===BK602.S.el.lastChild.textContent)`),'5,5 sn dolmadan iksir sözü yok');
 T.run(`b.hp=45;tick(.35);`);assert.ok(T.run(`BK602.L.half.some(l=>l[0]===BK602.S.el.lastChild.textContent)`),'faz sözü sınırı aşar');
 T.run(`ON.first('die');`);assert.equal(T.run(`P.bark602['Kül Bekçisi'].d`),1);
 T.run(`var b2=mk({boss:true,name:'Kül Bekçisi',aggro:true,max:100,hp:100});Z.enemies=[b2];tick(.35);`);
 assert.ok(T.run(`BK602.L.again.some(l=>l[0]===BK602.S.el.lastChild.textContent)`),'seni öldürdüyse rövanş sözü');
 T.run(`ON.emit('kill',b2);`);assert.equal(T.run(`P.bark602['Kül Bekçisi'].w`),1);
 T.run(`SET.bark602=false;var b3=mk({boss:true,name:'Başka',aggro:true});Z.enemies=[b3];tick(7);`);assert.ok(T.run(`!BK602.L.intro.some(l=>l[0]===BK602.S.el.lastChild.textContent)||BK602.S.el.firstChild.textContent!=='Başka'`));});

/* ---------------- 603 ---------------- */
const audio=`var __src=[];function gain(){return{gain:{value:0,setTargetAtTime(v){this.value=v;}},connect(){},disconnect(){}};}
var AU={ctx:{currentTime:5,createGain:gain,createBufferSource(){const s={loop:false,connect(){},disconnect(){},start(w,o){s.w=w;s.o=o;},stop(){s.stopped=1;}};__src.push(s);return s;},decodeAudioData(b,ok){ok({duration:25});}},m:gain()};
function fetch(){return Promise.resolve({ok:true,arrayBuffer:()=>Promise.resolve(new ArrayBuffer(1))});}
function dmusWant(){return MODE==='play'&&Z&&Z.kind!=='town'&&SET.sound;}var MU6={b:null,bOn:false};var __boss=false;function bossFightOn(){return __boss;}`;
ok('603 durumlar: keşif, gerilim, dövüş, patron; iniş gecikmeli',()=>{const T=ctx(['603_katmanli_muzik.js'],enemy+audio);
 const st=d=>T.run(`KM603.decide(${d||.15})`);
 assert.equal(st(),'explore');
 T.run(`Z.enemies=[mk({aggro:true,z:15})]`);assert.equal(st(),'tension');
 T.run(`Z.enemies=[mk({aggro:true,z:5,rar:2})]`);assert.equal(st(),'combat');
 T.run(`Z.enemies=[]`);assert.equal(st(1),'combat');assert.equal(st(4.5),'tension','5 sn sonra bir kademe iner');
 assert.equal(st(3),'tension');assert.equal(st(5),'explore');
 T.run('__boss=true');assert.equal(st(),'boss');T.run('__boss=false');
 T.run(`Z.kind='town'`);assert.equal(st(),'off');});
(async()=>{
 const T0=ctx(['603_katmanli_muzik.js'],enemy+audio+`;var __istek=0;{const f=fetch;fetch=function(){__istek++;return f();};}`);T0.run('tick(.2,5)');await new Promise(r=>setTimeout(r,20));T0.run('tick(.2)');
 assert.equal(T0.run('KM603.mode()'),'klasik','seçim yapılmadıysa klasik');assert.equal(T0.run('dmusWant()'),true);assert.equal(T0.run('__istek'),0,'klasikte katmanlı dosyalar indirilmez');
 const T=ctx(['603_katmanli_muzik.js'],enemy+audio);T.run(`SET.mus603='katmanli'`);
 assert.equal(T.run('dmusWant()'),true,'dosyalar gelmeden klasik çalar');
 T.run('tick(.2)');await new Promise(r=>setTimeout(r,20));T.run('tick(.2)');
 assert.equal(T.run('KM603.active()'),true);assert.equal(T.run('dmusWant()'),false,'katmanlı açıkken klasik susar');
 assert.equal(T.run('__src.length'),4);
 assert.ok(T.run(`__src.every(s=>s.loop&&s.loopStart===.5&&s.loopEnd===24.5&&s.o===.5&&s.w===__src[0].w)`),'eş zamanlı başlangıç');
 assert.deepEqual(T.run('KM603.S.g.map(g=>g.gain.value)'),[1.4,0,0,0]);
 T.run(`SET.mus603='klasik'`);assert.equal(T.run('dmusWant()'),true);T.run('tick(.2,20)');assert.ok(T.run('__src.every(s=>s.stopped)'),'klasikte katmanlar durur');
 const T2=ctx(['603_katmanli_muzik.js'],enemy+audio.replace('var __src','LOW=true;var __src'));T2.run(`SET.mus603='katmanli'`);T2.run('tick(.2)');await new Promise(r=>setTimeout(r,20));
 assert.equal(T2.run('KM603.active()'),false);assert.equal(T2.run('dmusWant()'),true);
 const T3=ctx(['603_katmanli_muzik.js'],enemy+audio.replace('ok:true','ok:false'));T3.run(`SET.mus603='katmanli'`);T3.run('tick(.2)');await new Promise(r=>setTimeout(r,20));
 assert.equal(T3.run('KM603.active()'),false,'dosya yoksa klasikte kalır');assert.equal(T3.run('dmusWant()'),true);
 console.log('✓ 603 eş zamanlı başlangıç, klasik/düşük kalite/dosya yok geri dönüşü');n++;
 console.log(`\n${n} test geçti`);
})().catch(e=>{console.error(e);process.exit(1);});
