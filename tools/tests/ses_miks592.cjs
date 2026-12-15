// 592 · Ses miksi (V8-18): tarayıcısız mantık testi (node vm, sahte ses saati).
// Kapsam: önem sırası, toplam sınır, düşük kalitede sınır, ses bitince yer açılması, sfx bağlamı, konuşmada kısma,
// sinematikte dokunmama, ayar kapalı, müzik/efekt kanallarında kısma, ayar kaydırıcısıyla uyum, yutulan sesin sentez yedeğine düşmemesi.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const SRC=fs.readFileSync(path.resolve(__dirname,'../../src/js/x/592_ses_miks.js'),'utf8');
function make(o={}){
 const played=[],tones=[],gains=[];const body=new Set(o.cin?['cin27']:[]);
 const ctx={Math,Object,Number,Array,String,RegExp,Float64Array,console,
  document:{body:{classList:{contains:k=>body.has(k)}}},window:{}};
 vm.createContext(ctx);ctx.__g=gains;
 vm.runInContext(`var SET={sound:true},XTICK=[],DLG={on:false},VOCUR=null,LOW=${o.low?'true':'false'};
  function bus(n){return{gain:{value:1,setTargetAtTime(v){this.value=v;__g.push([n,v]);}}};}
  var AU={ctx:{currentTime:0}};AU.sfx10=bus('sfx');AU.mus10=bus('mus');SET.musVol=.6;SET.sfxVol=.8;
  var VOL10={ok:${o.nobus?'false':'true'}};
  function volApply10(){if(!VOL10.ok)return;AU.sfx10.gain.setTargetAtTime(SET.sfxVol);AU.mus10.gain.setTargetAtTime(.34*SET.musVol);}var AMBIENT_SAMPLE_BUDGET={keys:new Set(['stepS','anvil'])};
  var SMP={hitA:[{duration:.5}],stepS:[{duration:.3}],uiOpen:[{duration:.2}],long:[{duration:2}]};
  function playS(k,v,rate){__p.push([k,v]);return true;}
  function tone(f,d,type,v){__t.push(['tone',v]);}
  function nz(d,f,v){__t.push(['nz',v]);}
  function sfx(k){if(sampleLayer(k))return;tone(100,.2,'sine',.3);}
  function sampleLayer(k){const m={hit:'hitA',step:'stepS',ui_open:'uiOpen',boss:'long',crit:'hitA'}[k];return m?playS(m,.5,1):false;}`,ctx);
 ctx.__p=played;ctx.__t=tones;
 vm.runInContext(SRC,ctx);
 const run=c=>vm.runInContext(c,ctx);
 return{ctx,played,tones,gains,run,M:run('MIX592'),at:t=>{run('AU.ctx.currentTime='+t);},tick:(dt=.2)=>{for(const f of run('XTICK'))f(dt);}};
}
let n=0;const ok=(name,f)=>{f();n++;console.log('✓',name);};

ok('önem sırası: arayüz/patron 3, kritik 2, vuruş 1, adım ve ortam 0',()=>{const T=make();const p=T.M.pri;
 assert.equal(p('ui_open'),3);assert.equal(p('boss'),3);assert.equal(p('crit'),2);assert.equal(p('hit'),1);assert.equal(p('swing'),1);
 assert.equal(p('step'),0);assert.equal(p('anvil'),0);assert.equal(p('dc_big'),2);assert.equal(p('dc_scream'),0);});
ok('aynı anda 18 sesten fazlası çalmaz (orta/yüksek kalite)',()=>{const T=make();for(let i=0;i<60;i++)T.run("sfx('crit')");
 assert.equal(T.played.length,18);assert.equal(T.M.st.drop,42);});
ok('düşük kalitede sınır 10',()=>{const T=make({low:true});for(let i=0;i<30;i++)T.run("sfx('crit')");assert.equal(T.played.length,10);});
ok('kalabalıkta önce adım düşer, sonra vuruş; kritik sınıra kadar geçer',()=>{const T=make();
 for(let i=0;i<9;i++)T.run("sfx('hit')");T.run("sfx('step')");assert.equal(T.played.filter(x=>x[0]==='stepS').length,0,'yarı doluyken adım susar');
 for(let i=0;i<10;i++)T.run("sfx('hit')");assert.equal(T.played.filter(x=>x[0]==='hitA').length,14,'%80 dolunca vuruş susar');
 for(let i=0;i<10;i++)T.run("sfx('crit')");assert.equal(T.M.live(),18);});
ok('patron ve arayüz sesi sınır doluyken bile çalar',()=>{const T=make();for(let i=0;i<40;i++)T.run("sfx('crit')");const b=T.played.length;
 T.run("sfx('boss');sfx('ui_open')");assert.equal(T.played.length,b+2);});
ok('ses bitince yer açılır (ses saatine göre)',()=>{const T=make();for(let i=0;i<30;i++)T.run("sfx('crit')");assert.equal(T.played.length,18);
 T.at(.6);T.run("sfx('crit')");assert.equal(T.played.length,19);assert.equal(T.M.live(),1);});
ok('yutulan örnek sesi sentez yedeğine düşmez',()=>{const T=make();for(let i=0;i<40;i++)T.run("sfx('crit')");assert.equal(T.tones.length,0);});
ok('sentez sesleri de sayılır ve sınıra takılır',()=>{const T=make();for(let i=0;i<40;i++)T.run("sfx('zz')");assert.equal(T.tones.length,14);});
ok('sfx dışından gelen ortam sesi düşük önemde',()=>{const T=make();for(let i=0;i<9;i++)T.run("sfx('hit')");T.run("playS('anvil',.2,1)");
 assert.equal(T.played.filter(x=>x[0]==='anvil').length,0);});
const near=(a,b)=>Math.abs(a-b)<1e-9;
ok('yazılı konuşmada müzik %45, efekt %70; bitince ayardaki düzey',()=>{const T=make();T.run('DLG.on=true');T.tick();
 assert.ok(near(T.run('AU.mus10.gain.value'),.34*.6*.45));assert.ok(near(T.run('AU.sfx10.gain.value'),.8*.7));assert.equal(T.M.st.duck,true);
 T.run('DLG.on=false');T.tick();assert.ok(near(T.run('AU.mus10.gain.value'),.34*.6));assert.ok(near(T.run('AU.sfx10.gain.value'),.8));assert.equal(T.M.st.duck,false);});
ok('ElevenLabs repliğinde yalnız müzik kısılır (efekti 42_vo kısıyor)',()=>{const T=make();T.run('VOCUR={k:1};DLG.on=true');T.tick();
 assert.ok(near(T.run('AU.mus10.gain.value'),.34*.6*.45));assert.ok(near(T.run('AU.sfx10.gain.value'),.8));});
ok('konuşmada ayar kaydırıcısı değişse de kısma korunur',()=>{const T=make();T.run('DLG.on=true');T.tick();T.run('SET.musVol=1;volApply10()');
 assert.ok(near(T.run('AU.mus10.gain.value'),.34*.45));});
ok('durum bakışı 150 ms aralıklı ve yalnız değişince yazar',()=>{const T=make();T.run('DLG.on=true');T.tick(.05);assert.equal(T.M.st.duck,false);T.tick(.05);T.tick(.06);assert.equal(T.M.st.duck,true);
 const n=T.gains.length;T.tick();T.tick();assert.equal(T.gains.length,n);});
ok('açılış sinematiğinde kısmaz (duck27 yönetir)',()=>{const T=make({cin:true});T.run('DLG.on=true');T.tick();assert.equal(T.gains.length,0);assert.equal(T.M.st.duck,false);});
ok('ses kanalları kurulmadan hiçbir şey yazmaz',()=>{const T=make({nobus:true});T.run('DLG.on=true');T.tick();assert.equal(T.gains.length,0);assert.equal(T.M.st.duck,false);});
ok('SET.mix592=false: sınır ve kısma yok',()=>{const T=make();T.run('SET.mix592=false');for(let i=0;i<40;i++)T.run("sfx('crit')");assert.equal(T.played.length,40);
 T.run('DLG.on=true');T.tick();assert.equal(T.M.st.duck,false);assert.equal(T.gains.length,0);});
ok('ses kaydı 40 yuvayı aşmaz, en erken biteni ezer',()=>{const T=make();for(let i=0;i<60;i++){T.run("playS('ui_x',.1,1)");}assert.ok(T.M.live()<=40);});
console.log(`ses_miks592: ${n} test geçti`);
