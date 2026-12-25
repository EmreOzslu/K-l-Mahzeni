/* 1110 · Akış: karakter seçimi → kasaba perde altında hazırlanır → gemi → liman → senet → yürüyüş → oyun.
   İsim artık seçim ekranında değil senette yazılır. #cName'e ad verilirse (testler) kısa yol çalışır: senet kendiliğinden imzalanmış sayılır. */
const AKIS1110=(()=>{
 const A={bos:false,on:false,sahne:null,p:null},ACIK=!/[?&]c1110a=0/.test(location.search);
 const bekle=(f,ms=60000)=>new Promise(r=>{const t0=performance.now(),b=()=>{let v=false;try{v=f();}catch(_){}if(v||performance.now()-t0>ms)r(!!v);else setTimeout(b,60);};b();});
 const uykusu=ms=>new Promise(r=>setTimeout(r,ms));
 /* yeni karakter: para ve silah imzayla gelir */
 {const _n=newPlayer;newPlayer=function(){const p=_n.apply(this,arguments);if(!ACIK)return p;p.gold=5;if(A.bos){p.gold=0;p.s1110={st:'gemi'};p.intro27=1;p.prolog10=1;}return p;};}
 /* Oyna düğmesi: ad boşsa yer tutucuyla geçer, limanda sorulur */
 if(ACIK){const go=$('#cGo'),ad=$('#cName'),kap=document.getElementById('createO');if(kap)kap.classList.add('adsiz1110');if(ad){ad.tabIndex=-1;ad.setAttribute('aria-hidden','true');}
  document.addEventListener('click',e=>{if(!go||!(e.target===go||go.contains(e.target)))return;const b=adsiz();if(b)setTimeout(b,0);},true);}
 /* Ad boşsa yer tutucuyu koyar, geri alan işlevi döndürür. Web betası karakteri kendi düğme koduyla kurar (canonical-game.mjs draft), bunu oradan çağırır. */
 function adsiz(){const ad=$('#cName');if(!ACIK||!ad)return null;const v=ad.value.trim(),kum=typeof PAD!=='undefined'&&PAD.active;/* kumandada ad alanına hazır ad yazılır (1073), oyuncunun seçimi değildir */if(v&&!kum)return null;ad.value=T16('Yolcu','Traveller');A.bos=true;return()=>{A.bos=false;ad.value='';};}
 /* oyuncular seçim ekranında arkada inmeye başlar */
 let ön=0;function onYukle(){if(ön)return;ön=1;(async()=>{try{await OY1110.hareket();for(const a of['gemi','thyra','ingrid','hroald','vidar','jorunn','sunniva','skarde','aslak','toke','tyge','einar','kandilci','mico','stig','birger','oddvar']){await OY1110.yukle(a);await uykusu(30);}}catch(e){ön=0;}})();}
 if(ACIK){const _s=showCreate;showCreate=function(){const r=_s.apply(this,arguments);setTimeout(onYukle,900);return r;};}
 {const _g=startGame;startGame=function(p,yeni){const st=p&&p.s1110&&p.s1110.st;if(!ACIK||A.on||!st||st==='bitti'||typeof TOWN==='undefined')return _g.apply(this,arguments);const self=this,ar=arguments;A.on=true;A.p=p;
   UI1110.kur();UI1110.kara(1,.01);UI1110.kart(1,st==='yol'?{b:T16('Rıhtım','The Quay'),t1:'',t2:T16('Kaldığın yerden sürüyor.','Picking up where you left off.')}:{});UI1110.gec(false);SHIP176.pass=true;p.intro27=1;p.prolog10=1;
   basla(p,st).catch(e=>{console.warn('1110 akış',e);kurtar();});return _g.apply(self,ar);};}
 /* perde: kasaba, gemi ve oyuncular aynı anda hazırlanır */
 async function basla(p,st){onYukle();let g=0;const say=setInterval(()=>{g=Math.min(.94,g+(.96-g)*.045);UI1110.oran(g);},160);
  try{const gemi=st==='gemi'?(async()=>{await uykusu(60);return gemiKur1110(renderer,{dusuk:LOW,satir:r=>UI1110.satir(r)});})():null;if(gemi)gemi.catch(()=>{});
   await bekle(()=>P===p&&MODE==='play'&&Z===TOWN,90000);SHIP176.pass=false;IN27.on=true;IN27.shot=null;hideHud27(true);
   if(st!=='yol'){const M=P.s1110;if(P.eq.weapon&&!M.w){M.w=P.eq.weapon;P.eq.weapon=null;calcStats();}P.gold=0;}try{save();}catch(_){}
   if(typeof LOADCARD297!=='undefined')await bekle(()=>{const c=document.getElementById('kmWellLoad297');return !c||c.hidden;},30000);
   await bekle(()=>KENT1110.hazir===2,30000);let sahne=null;if(gemi)try{sahne=await gemi;}catch(e){console.warn('1110 gemi sahnesi',e);}
   clearInterval(say);UI1110.oran(1);await uykusu(420);
   if(sahne)gemiOyna(sahne);else await limana(st==='yol'?'yuru':'yanas');}
  finally{clearInterval(say);SHIP176.pass=false;}}
 function gemiOyna(sahne){A.sahne=sahne;const a={b1110:1,ui:document.createElement('div'),player:P,prev:performance.now(),t:0,voices:Object.create(null),mouth:0,hazir:0};SHIP176.active=a;MODE='ship176';document.body.classList.add('shipTake176');prepare176(a);UI1110.gec(true);
  try{sahne.kare(.016);sahne.ciz(renderer);}catch(e){console.warn('1110 gemi',e);gemiBitti(false);return;}UI1110.kart(0);setTimeout(()=>UI1110.kara(0,2.6),350);}
 function gemiKare(a){const n=performance.now(),dt=document.hidden||dik1110()?0:Math.min(.1,(n-a.prev)/1000);a.prev=n;let s=true;try{s=A.sahne.kare(dt);A.sahne.ciz(renderer);}catch(e){if(!a.h){a.h=1;console.warn('1110 gemi',e);}s=false;}if(!s&&!a.bit)gemiBitti(false);}
 function gemiBitti(atla){const a=SHIP176.active;if(!a||a.bit)return;a.bit=1;UI1110.kara(1,atla?.35:1.3);UI1110.satir({});UI1110.gec(false);
  setTimeout(async()=>{SHIP176.active=null;silence176(a);A.yag=a;if(a.rain&&a.audio)a.rain.gain.linearRampToValueAtTime(.34,a.audio.currentTime+1.5);document.body.classList.remove('shipTake176');MODE='play';const s=A.sahne;A.sahne=null;try{s&&s.at();}catch(e){console.warn(e);}try{await limana(atla?'siradaki':'yanas');}catch(e){console.warn('1110 liman',e);kurtar();}},atla?380:1400);}
 async function limana(id){await LIMAN1110.basla();LIMAN1110.S.sonra=bitti;UI1110.kart(0);LIMAN1110.oynat(id);UI1110.gec(LIMAN1110.atlanir());}
 function yagmurKes(){const a=A.yag;A.yag=null;if(!a)return;try{if(a.rain&&a.audio)a.rain.gain.linearRampToValueAtTime(0,a.audio.currentTime+2.5);setTimeout(()=>{try{a.ambient&&a.ambient.stop();a.master&&a.master.disconnect();}catch(_){}},2700);}catch(_){}}
 function bitti(){A.on=false;yagmurKes();if(typeof IN27!=='undefined')IN27.eatSay=0;}
 /* bir şey ters giderse oyuncu kilitli kalmaz: imza varsayılır, oyun başlar */
 function kurtar(){try{SHIP176.active=null;document.body.classList.remove('shipTake176');if(MODE!=='play'&&P)MODE='play';const M=P&&P.s1110;if(M&&M.st==='gemi'){P.gold=(P.gold||0)+5;if(M.w&&!P.eq.weapon)P.eq.weapon=M.w;}if(M){M.st='bitti';delete M.w;}LIMAN1110.S.on=false;IN27.on=false;hideHud27(false);UI1110.kapat();calcStats();save();}catch(e){console.warn(e);}bitti();}
 function gec(){if(SHIP176.active&&SHIP176.active.b1110)gemiBitti(true);else if(LIMAN1110.S.on)LIMAN1110.atla();}
 {const _f=shipFinish176;shipFinish176=function(){const a=SHIP176.active;if(a&&a.b1110){gemiBitti(true);return;}return _f.apply(this,arguments);};const _r=shipRender176;shipRender176=function(a){if(a&&a.b1110){gemiKare(a);return;}return _r.apply(this,arguments);};}
 {const _s=step27;step27=function(){if(A.on)return;return _s.apply(this,arguments);};}
 return{A,adsiz,gec,kurtar,onYukle};
})();
/* 175 artık yalnız güverte vitrininin (1089, oyuncusuz) sahnesi. 176'nın kısa yolu ad önceden verilince çalışır (testler): sahne beklemez, çizmez. */
if(typeof shipScene175==='function'){const _g=shipScene175;shipScene175=function(o){if(o&&o.oyuncusuz)return _g.apply(this,arguments);return{ready:Promise.resolve({hero:1,thyra:1}),render(){},dispose(){}};};}
