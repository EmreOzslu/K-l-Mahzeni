// 590 · Mobil his: tarayıcısız mantık testi (node vm, sahte DOM). 584 ile birlikte yüklenir.
// Kapsam: tek titreşim kapısı, desen süreleri, çift titreşim, güç/kapalı/kumanda/pil, saniye sınırı, öncelik,
// vuruş seyrelmesi, APK yerel tık, ayar bloğu ve 584 satırının taşınması, desteksiz cihaz, iksir, bekleme sayısı, masaüstü.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const R=f=>fs.readFileSync(path.resolve(__dirname,'../../src/js/x/'+f),'utf8');
const s584=R('584_mobil_rahat.js'),s590=R('590_mobil_his.js');
function cls(){const s=new Set();return{add:k=>s.add(k),remove:k=>s.delete(k),contains:k=>s.has(k),toggle:(k,v)=>{v=v===undefined?!s.has(k):!!v;v?s.add(k):s.delete(k);return v;}};}
function el(id){return{id,style:{setProperty(){},display:''},classList:cls(),hidden:false,children:[],listeners:{},anims:0,isConnected:true,textContent:'',dataset:{},
 animate(){this.anims++;},getBoundingClientRect:()=>({left:10,top:200,width:40,height:40}),
 addEventListener(t,f){(this.listeners[t]=this.listeners[t]||[]).push(f);},querySelector:()=>null,appendChild(c){this.children.push(c);if(c.id)ids[c.id]=c;return c;},setAttribute(){},closest(){return null;}};}
let ids={};
function make(o={}){
 let clock=1000;const vib=[],nat=[],timers=[];ids={};const winL={};
 const doc={documentElement:el('html'),body:el('body'),head:el('head'),hidden:false,readyState:'complete',fullscreenEnabled:false,
  getElementById:id=>ids[id]||null,querySelector:()=>null,createElement:t=>el(''),addEventListener(){},activeElement:null,elementFromPoint:()=>null};
 for(const id of['touch','joy','ctx','mbH','mbM','oH','oM','f0','f1','sR','sT','s0','s1','s2'])ids[id]=el(id);
 const nav={userAgent:o.touch===false?'Desktop':'Android'};if(o.vib!==false)nav.vibrate=p=>{vib.push(p);return true;};
 const ctx={Math,Object,Number,Array,JSON,String,Date,console,RegExp,setTimeout:(f,t)=>{timers.push(f);return 0;},clearTimeout(){},setInterval:()=>0,
  performance:{now:()=>clock},document:doc,innerWidth:800,innerHeight:400,navigator:nav,
  addEventListener:(t,f)=>{(winL[t]=winL[t]||[]).push(f);},MutationObserver:function(){this.observe=()=>{};},screen:{}};
 if(o.apk)ctx.KMAndroid={haptic:(k,s)=>nat.push([k,s]),hapticCaps:()=>o.apk===2?'':'comp',vibrate:ms=>nat.push(['old',ms])};
 ctx.window=ctx;vm.createContext(ctx);
 const t=o.touch!==false;
 vm.runInContext(`var SET={hap:true${o.hs!=null?',m584:{hs:'+o.hs+'}':''}},MODE='play',TOUCH68=${t},MOBILE=${t},LANG12='tr',PANEL=null,
  P={fl:[3,3,0,0],dead:false,hp:100,mp:50,load:['a','b','c'],cds:{},rollCd:0,roll:0},ST={maxHp:100},SKILLS={a:{n:'Vuruş'},b:{n:'Alev'},c:{n:'Buz'}};
  var INP={joy:null,hold:[]};var used=[];var pad=null;
  function flask(i){if(P.fl[i]<1)return;P.fl[i]--;used.push(i);}
  function padGet(){return pad;}
  function rumble(s,w,ms){if(!padGet()&&SET.rumble!==false&&Math.max(s,w)>.35)navigator.vibrate(ms);}
  function levelUpFx(q){rumble(1,1,450);}function perfect62(){rumble(.3,.5,60);}
  function skillInst(k){return {cost:k==='c'?80:5};}
  const ON={_:{},add(ev,fn){(this._[ev]=this._[ev]||[]).push(fn);},emit(ev,a,b,c,d){for(const f of this._[ev]||[])f(a,b,c,d);}};
  function T16(a,b){return a}function saveSet(){}function renderPanel(){}function msg(){}
  function setHTML(){return '<div class="list"></div>';}`,ctx);
 vm.runInContext(s584,ctx);vm.runInContext(s590,ctx);
 return{ctx,vib,nat,ids,winL,timers,tick:ms=>{clock+=ms;},run:c=>vm.runInContext(c,ctx),H:vm.runInContext('HIS590',ctx),
  down:(b,x=50,y=50)=>{for(const f of winL.pointerdown||[])f({target:{closest:q=>b},clientX:x,clientY:y,pointerId:1,pointerType:'touch',stopPropagation(){},preventDefault(){}});}};
}
const total=p=>Array.isArray(p)?p.filter((_,i)=>i%2===0).reduce((a,b)=>a+b,0):p;
let n=0;const ok=(name,f)=>{f();n++;console.log('✓',name);};

ok('masaüstünde kurulmaz: vibrate ve rumble olduğu gibi',()=>{const T=make({touch:false});assert.equal(T.run("document.getElementById('st590')"),null);T.ctx.navigator.vibrate(7);assert.deepEqual(T.vib,[7]);});
ok('savaş dışında dokunmasız kısa titreşim susar (37), savaşta tık olur',()=>{const T=make();T.ctx.navigator.vibrate(10);assert.equal(T.vib.length,0);
 T.ctx.document.body.classList.add('cbt67');T.ctx.navigator.vibrate(10);assert.equal(T.vib.length,1);assert.ok(T.vib[0]<=12);});
ok('uzun rumble kısa desene döner (3), hiçbir adım 45 ms üstü değil, toplam 120 ms altı',()=>{const T=make();T.ctx.document.body.classList.add('cbt67');T.run('rumble(1,1,700)');
 assert.equal(T.vib.length,1);const p=T.vib[0];assert.ok(Array.isArray(p));for(let i=0;i<p.length;i+=2)assert.ok(p[i]<=45);assert.ok(total(p)<120);});
ok('rumble telefonu iki kez titretmez (17) ve ayar geri gelir',()=>{const T=make();T.ctx.document.body.classList.add('cbt67');T.run('rumble(.9,.9,60)');assert.equal(T.vib.length,1);assert.equal(T.run("'rumble' in SET"),false);});
ok('zayıf rumble (≤.35) titretmez',()=>{const T=make();T.ctx.document.body.classList.add('cbt67');T.run('rumble(.3,.2,40)');assert.equal(T.vib.length,0);});
ok('kapalı ayarı, güç sıfır ve SET.hap=false sessiz (9)',()=>{const T=make();T.ctx.document.body.classList.add('cbt67');T.run('SET.hap=false;rumble(1,1,80)');assert.equal(T.vib.length,0);
 T.run('SET.hap=true;SET.m590.lv=0;rumble(1,1,80)');assert.equal(T.vib.length,0);T.run('SET.m590.lv=4');T.tick(500);T.run('rumble(1,1,80)');assert.equal(T.vib.length,1);});
ok('güç kaydırıcısı süreyi değiştirir (9)',()=>{const a=make(),b=make();a.run('SET.m590.lv=1');b.run('SET.m590.lv=5');a.H.play('orta');b.H.play('orta');assert.ok(total(a.vib[0])<total(b.vib[0]));});
ok('tür ayarı: savaş kapalıyken savaş susar, tuş çalar (10)',()=>{const T=make();T.run('SET.m590.cbt=0');T.H.play('orta');assert.equal(T.vib.length,0);T.H.play('tus');assert.equal(T.vib.length,1);});
ok('saniyede en çok 6 hafif titreşim (6)',()=>{const T=make();for(let i=0;i<20;i++){T.H.play('tik');T.tick(30);}assert.equal(T.vib.length,6);T.tick(1000);T.H.play('tik');assert.equal(T.vib.length,7);});
ok('öncelik: ağır çalarken tık düşer, uyarı geçer (7)',()=>{const T=make();T.H.play('agir');T.H.play('tik');assert.equal(T.vib.length,1);T.H.play('uyari');assert.equal(T.vib.length,2);});
ok('sürekli saldırıda 350 ms seyrelme (8), kritik ayrı',()=>{const T=make();T.ctx.document.body.classList.add('cbt67');T.run("INP.hold[0]=true");
 for(let i=0;i<10;i++){T.run("ON.emit('preHit');ON.emit('hit',{}, {},5,0)");T.tick(100);}assert.equal(T.vib.length,3);
 T.tick(400);T.run("ON.emit('hit',{}, {},9,1)");assert.equal(T.vib.length,4);});
ok('vuruş içindeki eski titreşim ve rumble susar, olay yolundaki desen çalar',()=>{const T=make();T.ctx.document.body.classList.add('cbt67');T.run("INP.hold[0]=true;ON.emit('preHit');navigator.vibrate(25);rumble(.7,.5,120);ON.emit('hit',{}, {},9,1)");assert.equal(T.vib.length,1);});
ok('panel açıkken savaş titreşimi susar, arka planda hepsi susar (12)',()=>{const T=make();T.run('PANEL=1');T.H.play('orta');assert.equal(T.vib.length,0);T.run('PANEL=null');T.ctx.document.hidden=true;T.H.play('tus');assert.equal(T.vib.length,0);});
ok('kumanda bağlıyken telefon susar, kumanda rumble yolu korunur (40)',()=>{const T=make();T.run('pad={}');T.H.play('agir');assert.equal(T.vib.length,0);});
ok('pil %15 altı ve şarjda değilse güç yarıya iner (13)',()=>{const a=make(),b=make();b.H.S.bat={level:.1,charging:false};a.H.play('orta');b.H.play('orta');assert.ok(total(b.vib[0])<total(a.vib[0]));});
ok('APK: yerel tık kullanılır, tarayıcı vibrate çağrılmaz (16)',()=>{const T=make({apk:1});T.H.play('basari');assert.equal(T.vib.length,0);assert.equal(T.nat[0][0],'c');for(const f of T.timers)f();assert.equal(T.nat.length,3);assert.equal(T.nat[2][0],'h');});
ok('APK: beceri tuşu basınca değil, beceri gerçekten çıkınca yerel tık verir (18, 607)',()=>{const T=make({apk:1});T.down(T.ids.s1);assert.equal(T.nat.length,0);
 T.run("ON.emit('skill',1)");assert.equal(T.nat.length,1);assert.notEqual(T.nat[0][0],'old');T.run("ON.emit('skill',2)");assert.equal(T.nat.length,1);});
ok('APK motorsuz cihaz: ayar desteksiz der',()=>{const T=make({apk:2});assert.match(T.run('setHTML()'),/desteklemiyor/);});
ok('iPhone (Vibration API yok): sessiz düşer ve ayar söyler (14)',()=>{const T=make({vib:false});assert.equal(T.H.play('tus'),false);assert.match(T.run('setHTML()'),/desteklemiyor/);});
ok('ayar bloğu: 584 titreşim satırı taşındı, 6 kademe ve Dene düğmeleri (9, 11)',()=>{const T=make();const h=T.run('setHTML()');assert.equal((h.match(/Titreşim gücü/g)||[]).length,1);
 assert.match(h,/data-m590="lv:5"/);assert.match(h,/data-m590="try:uyari"/);assert.match(h,/Dokunmatik rahatlık/);assert.doesNotMatch(h,/Vuruş|sarsıntı|iksir|Efekt/);});
ok('584 eski kademe taşınır',()=>{assert.equal(make({hs:0}).run('SET.m590.lv'),2);assert.equal(make({hs:2}).run('SET.m590.lv'),5);assert.equal(make().run('SET.m590.lv'),4);});
ok('Dene: kapalı türde sessiz, açıkta çalar',()=>{const T=make();T.H.onSetClick('try','uyari');assert.equal(T.vib.length,1);T.run('SET.m590.alrt=0');T.tick(900);T.H.onSetClick('try','uyari');assert.equal(T.vib.length,1);});
ok('hazır düzenler ve saydamlık (31, 32)',()=>{const T=make();T.H.onSetClick('pre','big');assert.equal(T.run('SET.tb12'),1.25);T.H.onSetClick('pre','sade');assert.equal(T.run('SET.m590.op'),2);T.H.onSetClick('op','9');assert.equal(T.run('SET.m590.op'),0);});
ok('bekleyen beceri: sallanma + ret, ruh yetmezse ruh çubuğu yanıp söner (22, 23)',()=>{const T=make();T.run("P.cds.b=4");T.down(T.ids.s1);assert.equal(T.H.S.last,'ret');assert.equal(T.ids.s1.anims,1);
 T.tick(500);T.down(T.ids.s2);assert.equal(T.H.S.last,'ret');assert.ok(T.ids.mbM.anims>=1);});
ok('beceri adı yalnız ilk 3 basışta (20)',()=>{const T=make();for(let i=0;i<5;i++){T.down(T.ids.s0);T.tick(400);}assert.equal(T.run('SET.m590.nm.a'),3);assert.equal(T.ids.nm590.anims,3);});
ok('basılma halkası (19)',()=>{const T=make();T.down(T.ids.s0);assert.equal(T.ids.pr590.anims,1);T.run('SET.m590.ring=0');T.tick(300);T.down(T.ids.s0);assert.equal(T.ids.pr590.anims,1);});
ok('iksir: içilince onay, boşsa ret ve sallanma (24)',()=>{const T=make();T.run('flask(0)');assert.equal(T.H.S.last,'onay');T.tick(500);T.down(T.ids.f1);T.run('P.fl[1]=0;flask(1)');assert.equal(T.H.S.last,'ret');assert.equal(T.ids.f1.anims,1);});
ok('seviye atlama başarı deseni, eski 450 ms vızıltı yok (36)',()=>{const T=make();T.run('levelUpFx()');assert.equal(T.vib.length,1);assert.equal(T.H.S.last,'basari');});
ok('ölüm deseni (38) ve tehlike görsel eşi (15)',()=>{const T=make();T.run("P.dead=true;ON.emit('die')");for(const f of T.timers)f();assert.equal(T.H.S.last,'olum');assert.ok(T.ids.ed590.anims>=1);});
ok('ağır saldırı uyarısı 7 m içinde (39)',()=>{const T=make();T.ctx.document.body.classList.add('cbt67');T.run("var Z={enemies:[{x:3,z:0,act:'e40_heavy'}]};P.x=0;P.z=0");T.H.telTick();assert.equal(T.H.S.last,'uyari');
 const T2=make();T2.ctx.document.body.classList.add('cbt67');T2.run("var Z={enemies:[{x:30,z:0,act:'e40_heavy'}]};P.x=0;P.z=0");T2.H.telTick();assert.equal(T2.vib.length,0);});
ok('bekleme sayısı 3 sn ve üstünde, yalnız değişince yazılır (33)',()=>{const T=make();T.run('P.cds.b=4.2');T.H.cdTick();const e=T.ids.s1.children[0];assert.equal(e.textContent,'5');e.textContent='x';T.H.cdTick();assert.equal(e.textContent,'x');T.run('P.cds.b=2');T.H.cdTick();assert.equal(e.textContent,'');});
ok('düşük canda iksir nabzı (34)',()=>{const T=make();T.run('P.hp=20');T.H.hpTick();assert.ok(T.ctx.document.body.classList.contains('pot590'));T.run('P.fl[0]=0');T.H.hpTick();assert.ok(!T.ctx.document.body.classList.contains('pot590'));});
ok('584 ana anahtarı kapalıyken 590 etkisiz',()=>{const T=make();T.run('SET.mr584=false');T.ctx.navigator.vibrate(30);assert.deepEqual(T.vib,[30]);assert.equal(T.H.play('tus'),false);assert.doesNotMatch(T.run('setHTML()'),/Titreşim ve tuş hissi/);});
ok('takla hafif, takla beklerken ret (25), kusursuz kaçış deseni (26)',()=>{const T=make();T.run("ON.emit('roll')");assert.equal(T.H.S.last,'hafif');T.tick(500);T.run('P.rollCd=1');T.down(T.ids.sR);assert.equal(T.H.S.last,'ret');T.tick(500);T.run('perfect62()');assert.equal(T.H.S.last,'kacis');assert.equal(T.vib.length,3);});
ok('nişan: moda geçişte ve iptal bölgesinde tık, iptalde ret (28, 29)',()=>{const T=make();T.run('var AIMO={grab:{preview:false,cancel:false}}');const mv=()=>{for(const f of T.winL.pointermove)f({});};
 mv();assert.equal(T.vib.length,0);T.run('AIMO.grab.preview=true');mv();assert.equal(T.H.S.last,'nisan');T.tick(300);T.run('AIMO.grab.cancel=true');mv();assert.equal(T.H.S.last,'tik');
 T.tick(300);for(const f of T.winL.pointerup)f({type:'pointerup',pointerId:1});assert.equal(T.H.S.last,'ret');});
ok('portal savaşta bırakınca açılır, dışarı kaydırınca açılmaz (30)',()=>{const T=make();T.run('var tp=0;function townPortal(){tp++;}');T.ctx.document.body.classList.add('cbt67');
 let stopped=0;const ev=(t,over)=>({type:t,pointerId:1,clientX:5,clientY:5,target:{closest:()=>T.ids.sT},stopPropagation(){stopped++;},preventDefault(){}});
 for(const f of T.winL.pointerdown)f(ev('pointerdown'));assert.equal(stopped,1);assert.equal(T.run('tp'),0);
 T.ctx.document.elementFromPoint=()=>({closest:()=>T.ids.sT});for(const f of T.winL.pointerup)f(ev('pointerup'));assert.equal(T.run('tp'),1);
 for(const f of T.winL.pointerdown)f(ev('pointerdown'));T.ctx.document.elementFromPoint=()=>null;for(const f of T.winL.pointerup)f(ev('pointerup'));assert.equal(T.run('tp'),1);});
console.log(n+' test geçti');
