// 584 · Dokunmatik rahatlık: tarayıcısız mantık testi (node vm, sahte DOM).
// Kapsam: joystick ölü bölge/eğri/yapışma, sabit ve kenar merkezi, titreşim ölçeği, iksir çift basış koruması,
// ayar satırı ve tıklama, ana anahtar kapalıyken etkisizlik, masaüstünde hiçbir şeyin kurulmaması.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.resolve(__dirname,'../../src/js/x/584_mobil_rahat.js'),'utf8');
function cls(){const s=new Set();return{add:k=>s.add(k),remove:k=>s.delete(k),contains:k=>s.has(k),toggle:(k,v)=>{v=v===undefined?!s.has(k):!!v;v?s.add(k):s.delete(k);return v;},has:k=>s.has(k)};}
function el(id){return{id,style:{setProperty(){}},classList:cls(),hidden:false,children:[],listeners:{},
 addEventListener(t,f){(this.listeners[t]=this.listeners[t]||[]).push(f);},querySelector:()=>null,appendChild(c){this.children.push(c);return c;},setAttribute(){},dataset:{}};}
function make(touch){
 let clock=1000;const vib=[];const ids={};const winL={};
 const doc={documentElement:el('html'),body:el('body'),head:el('head'),hidden:false,fullscreenEnabled:false,
  getElementById:id=>ids[id]||null,querySelector:()=>null,createElement:t=>el(t),addEventListener(){},activeElement:null};
 ids.touch=el('touch');ids.joy=el('joy');
 const ctx={Math,Object,Number,Array,JSON,String,Date,console,setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,
  performance:{now:()=>clock},document:doc,innerWidth:800,innerHeight:400,
  navigator:{userAgent:touch?'Android':'Desktop',vibrate:p=>{vib.push(p);return true;}},
  addEventListener:(t,f)=>{(winL[t]=winL[t]||[]).push(f);},MutationObserver:function(){this.observe=()=>{};},screen:{}};
 ctx.window=ctx;vm.createContext(ctx);
 vm.runInContext(`var SET={hap:true},MODE='play',TOUCH68=${touch},MOBILE=${touch},LANG12='tr',P={fl:[3,3,0,0],dead:false,hp:100},ST={maxHp:100};
  var INP={joy:null};var used=[];function flask(i){used.push(i);P.fl[i]--;}
  function T16(a,b){return a}function saveSet(){}function renderPanel(){}function msg(){}
  function setHTML(){return '<div class="list"></div>';}`,ctx);
 vm.runInContext(src,ctx);
 return{ctx,vib,ids,winL,tick:ms=>{clock+=ms;},run:c=>vm.runInContext(c,ctx)};
}
const near=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,a+' ≉ '+b);
let n=0;const ok=(name,f)=>{f();n++;console.log('✓',name);};

const T=make(true),M=T.run('MR584');
ok('ölü bölge içi sıfır',()=>{const v=M.stick(.1,0,{dz:1,crv:1,snap:0});assert.deepEqual(Array.from(v),[0,0]);});
ok('ölü bölge dışı oyunun .15 eşiğinin üstünde başlar',()=>{const v=M.stick(.16,0,{dz:1,crv:1,snap:0});assert.ok(Math.hypot(v[0],v[1])>.15);});
ok('tam itiş tam hız',()=>{const v=M.stick(0,1,{dz:1,crv:1,snap:0});near(Math.hypot(v[0],v[1]),1);near(v[1],1);});
ok('yumuşak eğri yarı itişte doğrusaldan yavaş',()=>{const a=M.stick(.6,0,{dz:1,crv:1}),b=M.stick(.6,0,{dz:1,crv:0});assert.ok(a[0]<b[0]);});
ok('küçük ölü bölge daha erken başlar',()=>{assert.ok(M.stick(.1,0,{dz:0,crv:0})[0]>0);assert.equal(M.stick(.1,0,{dz:2,crv:0})[0],0);});
ok('8 yöne yapışma yakın açıyı düzler, uzak açıyı bırakır',()=>{
 const a=Math.PI/4+.15,v=M.stick(Math.cos(a),Math.sin(a),{dz:1,crv:0,snap:1});near(Math.atan2(v[1],v[0]),Math.PI/4);
 const b=Math.PI/8,w=M.stick(Math.cos(b),Math.sin(b),{dz:1,crv:0,snap:1});near(Math.atan2(w[1],w[0]),b);});
ok('serbest merkez kenardan içeri alınır',()=>{const [x,y]=M.center(2,398,{fix:0},800,400);assert.ok(x>=56&&y<=344);const [a,b]=M.center(200,200,{fix:0},800,400);assert.equal(a,200);assert.equal(b,200);});
ok('serbest merkez tuş tarafına taşmaz',()=>{assert.ok(M.center(700,200,{fix:0},800,400)[0]<=800*.58);});
ok('sabit merkez sol altta, dokunuştan bağımsız',()=>{assert.deepEqual(Array.from(M.center(300,100,{fix:1},800,400)),Array.from(M.center(10,390,{fix:1},800,400)));});
ok('titreşim ölçeği: hafif kısaltır, güçlü uzatır, desen aralıkları değişmez',()=>{
 assert.equal(M.scaleVib(20,{hs:0}),12);assert.equal(M.scaleVib(20,{hs:2}),32);assert.equal(M.scaleVib(20,{hs:1}),20);
 assert.deepEqual(Array.from(M.scaleVib([20,80,20],{hs:2})),[32,80,32]);});
ok('navigator.vibrate ölçeklenir ve titreşim kapalıyken dene sessiz',()=>{
 T.run('SET.m584.hs=2');T.ctx.navigator.vibrate(10);assert.equal(T.vib.at(-1),16);
 T.run('SET.m584.hs=1;SET.hap=false');const k=T.vib.length;M.onSetClick('try','1');assert.equal(T.vib.length,k);T.run('SET.hap=true');});
ok('iksir çift basış koruması 350 ms',()=>{
 T.run('flask(0);flask(0)');assert.equal(T.run('used.length'),1);T.tick(400);T.run('flask(0)');assert.equal(T.run('used.length'),2);
 T.run('flask(1)');assert.equal(T.run('used.length'),3);});
ok('ayar satırı Kontrol sekmesine düşen başlıkla gelir',()=>{const h=T.run('setHTML()');assert.match(h,/<div class="sub">Dokunmatik rahatlık<\/div><div class="clw"><div class="row">Dokunmatik rahatlık/);assert.match(h,/data-m584="dz:2"/);});
ok('ayar tıklaması kaydeder',()=>{M.onSetClick('dz','2');assert.equal(T.run('SET.m584.dz'),2);M.onSetClick('mola','45');assert.equal(T.run('SET.m584.mola'),45);M.onSetClick('mola','7');assert.equal(T.run('SET.m584.mola'),60);});
ok('önerilen ayarlar',()=>{M.onSetClick('pre','1');assert.equal(T.run('SET.fs12'),1.15);assert.equal(T.run('SET.tb12'),1.15);assert.equal(T.run('SET.shkM'),.5);assert.equal(T.run('SET.mr584'),true);});
ok('ana anahtar kapalı: sınıf yok, iksir koruması yok, alt satırlar gizli',()=>{
 M.onSetClick('mr','0');assert.equal(M.on(),false);assert.equal(T.ctx.document.documentElement.classList.contains('m584'),false);
 T.tick(1000);const u=T.run('used.length');T.run('flask(1);flask(1)');assert.equal(T.run('used.length'),u+2);
 assert.doesNotMatch(T.run('setHTML()'),/Joystick/);M.onSetClick('mr','1');assert.equal(T.ctx.document.documentElement.classList.contains('m584'),true);});
ok('mola hatırlatıcı yalnız savaş dışında',()=>{let said=0;T.run('msg=function(){globalThis.__m=(globalThis.__m||0)+1}');
 M.onSetClick('mola','45');M.S.playMs=45*60000;T.ctx.document.body.classList.add('cbt67');M.S.lastTick=Date.now();M.mola();assert.ok(!T.ctx.__m);
 T.ctx.document.body.classList.remove('cbt67');M.mola();assert.equal(T.ctx.__m,1);assert.ok(M.S.playMs<1000);});
ok('kalp atışı: %25 altı ve savaşta en çok 6 kez',()=>{const k=T.vib.length;T.run('P.hp=20');T.ctx.document.body.classList.add('cbt67');for(let i=0;i<10;i++)M.beat();assert.equal(T.vib.length-k,6);
 T.run('P.hp=50');M.beat();T.run('P.hp=20');M.beat();assert.equal(T.vib.length-k,7);});
ok('joystick olayları: kenar merkezi, yeniden tutma, eğri, kenar titreşimi',()=>{
 const tz=T.ids.touch,down=tz.listeners.pointerdown[0],move=T.winL.pointermove[0],up=T.winL.pointerup[0];
 T.run("SET.m584.fix=0;SET.m584.dz=1;SET.m584.crv=1;SET.m584.snap=0;SET.m584.hs=1");
 T.run('INP.joy={id:7,x:3,y:395,vx:0,vy:0}');down({pointerId:7,clientX:3,clientY:395});
 const j=T.run('INP.joy');assert.ok(j.x>=56&&j.y<=344,'kenar');assert.equal(T.ids.joy.style.left,j.x+'px');
 const k=T.vib.length;T.run('INP.joy.vx=1;INP.joy.vy=0');move({pointerId:7});near(T.run('INP.joy.vx'),1);assert.equal(T.vib.length,k+1);
 T.run('INP.joy.vx=1;INP.joy.vy=0');move({pointerId:7});assert.equal(T.vib.length,k+1,'kenarda tekrar titremez');
 T.run('INP.joy.vx=.5;INP.joy.vy=0');move({pointerId:7});assert.ok(T.run('INP.joy.vx')<.5);
 const cx=j.x,cy=j.y;up({pointerId:7});T.tick(100);
 T.run('INP.joy={id:8,x:0,y:0,vx:0,vy:0}');down({pointerId:8,clientX:cx+30,clientY:cy});assert.equal(T.run('INP.joy.x'),cx,'yeniden tutma');
 assert.ok(T.run('INP.joy.vx')>.15);up({pointerId:8});T.tick(1000);
 T.run('INP.joy={id:9,x:0,y:0,vx:0,vy:0}');down({pointerId:9,clientX:cx+30,clientY:cy});assert.equal(T.run('INP.joy.x'),cx+30,'süre geçince serbest');up({pointerId:9});
 T.run('SET.m584.fix=1;INP.joy={id:10,x:0,y:0,vx:0,vy:0}');down({pointerId:10,clientX:300,clientY:150});const [fx,fy]=M.center(0,0,{fix:1},800,400);
 assert.equal(T.run('INP.joy.x'),fx);T.run('INP.joy.x=500');move({pointerId:10,clientX:fx+52,clientY:fy});assert.equal(T.run('INP.joy.x'),fx,'sabit taban kaymaz');near(T.run('INP.joy.vx'),1);
 up({pointerId:10});T.run('SET.m584.fix=0;INP.joy=null');});

const D=make(false);
ok('masaüstü: hiçbir şey kurulmaz',()=>{assert.equal(D.run('MR584').on(),false);assert.equal(D.run('setHTML()'),'<div class="list"></div>');
 D.run('flask(0);flask(0)');assert.equal(D.run('used.length'),2);assert.equal(D.ctx.document.head.children.length,0);assert.equal(Object.keys(D.winL).length,0);});
console.log(n+' test geçti');
