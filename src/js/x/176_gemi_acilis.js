/* GEMI-ACILIS: yeni karakterde 8 sn öneri → ambar → güverte → Kül Limanı. */
const SHIP176={active:null,pass:false};
// 112 seconds of narrative after the eight-second player advice card.
const SHIP_LINES176=[
 {beat:'hold',shot:'wake',duration:5,tr:'',en:''},
 {beat:'call',shot:'thyra',duration:7,tr:'Uyandın mı? Haydi, güverteye gel. Limanın feneri görünmek üzere.',en:'You awake? Come up on deck. We should see the harbour light any moment.',voice:'call'},
 {beat:'call',shot:'rise',duration:6,tr:'',en:''},
 {beat:'deck',shot:'crossing',duration:9,key:'s1',tr:'Kül Denizi’nin öbür yakasında bir söylenti dolaşıyor… limandan limana, meyhaneden meyhaneye.',en:'A rumour is travelling the far side of the Ash Sea, from harbour to harbour, from tavern to tavern.'},
 {beat:'deck',shot:'sea',duration:10,tr:'Şu suya bak. Daha dün açıktı. Rüzgâr kıyıdan döndüğünde yağmurun içine kül karışıyor. Bu, karaya yaklaştığımızın ilk işareti.',en:'Look at the water. It was clear yesterday. When the wind blows off the shore, ash gets into the rain. It’s the first sign we’re nearing land.'},
 {beat:'deck',shot:'thyra',duration:10,key:'s2',tr:'Kül Kalesi’nin ortasında dibi olmayan bir kuyu açılmış, diyorlar. İnenler ya zengin dönüyor… ya hiç dönmüyor.',en:'They say a bottomless well has opened in Ash Fortress. Those who go down either come back rich… or don’t come back at all.'},
 {beat:'deck',shot:'hero',duration:10,tr:'Ağabeyim de zengin döneceğini söyledi. Üç gün sonra kalkanını getirdiler. Adamlar kalkanı kimin taşıdığını hatırlamıyordu.',en:'My brother said he’d come back rich. Three days later they brought me his shield. The men couldn’t remember who carried it back.'},
 {beat:'deck',shot:'sea',duration:10,tr:'Onun ardından inmeyi düşündüm. Sonra fark ettim: limanda kuyudan çıkana su uzatacak kimse kalmamıştı. Ben burada kalıyorum.',en:'I thought about going down after him. Then I realised there was no one left at the harbour to give the survivors water. So I stay.'},
 {beat:'deck',shot:'thyra',duration:10,tr:'Daha önce beni görmediysen adım Thyra. Bu limanda sana kaleye çıkan yolu söylerim. Kalmak mı, inmek mi, ona ben karar vermem.',en:'If we’ve never met, I’m Thyra. I can show you the road to the fortress. Whether you stay or go down is not for me to decide.'},
 {beat:'harbor',shot:'lighthouse',duration:9,title:'harbor',tr:'Bak, iki kere parladı. Fenerci bizi gördü. Birazdan bordayı yana verince halatları boş bırak; tayfa işini bilir.',en:'Look, two flashes. The keeper saw us. When we come alongside, leave the ropes to the crew. They know what they’re doing.'},
 {beat:'harbor',shot:'mooring',duration:10,tr:'Rıhtımdan yukarı çıkınca dövülen demiri duyarsın. Aldrek’e uğra. Kuyunun önce neyi aldığını ona sor, ne verdiğini değil.',en:'Follow the sound of ringing iron up from the quay. Find Aldrek. Ask him what the well took first, not what it gave.'},
 {beat:'harbor',shot:'hero',duration:9,tr:'Yanına bir iksir al. İnen herkes aşağıda bir ses duyduğunu söyler. Sen adını duysan bile cevap vermek zorunda değilsin.',en:'Take a flask with you. Everyone who goes down says they heard a voice. Even if you hear your own name, you don’t have to answer.'},
 {beat:'harbor',shot:'arrival',duration:7,key:'s3',tr:'Sen de duydun. Ve sen de geldin.',en:'You heard it too. And here you are.'}
];
function lang176(tr,en){return typeof LANG12!=='undefined'&&LANG12==='en'?en:tr;}
function sound176(ctx,url){return fetch(url).then(r=>{if(!r.ok)throw Error('audio');return r.arrayBuffer();}).then(b=>ctx.decodeAudioData(b)).catch(()=>null);}
function prepare176(a){
 try{auInit();const ctx=AU.ctx;if(!ctx||!SET.sound)return;
  a.audio=ctx;a.master=ctx.createGain();a.master.gain.value=1;a.master.connect(AU.m||ctx.destination);
  a.rain=ctx.createGain();a.rain.gain.setValueAtTime(0,ctx.currentTime);a.rain.gain.linearRampToValueAtTime(.72,ctx.currentTime+1.2);a.rain.connect(a.master);
  a.meter=ctx.createAnalyser();a.meter.fftSize=256;a.samples=new Uint8Array(a.meter.fftSize);a.meter.connect(a.master);
  if(typeof duck27==='function')duck27(true);
  sound176(ctx,'assets/intro/sea-rain-loop.mp3').then(b=>{
   if(!b||SHIP176.active!==a)return;const s=ctx.createBufferSource();s.buffer=b;s.loop=true;s.connect(a.rain);s.start();a.ambient=s;
  });
  for(const key of ['s1','s2','s3']){
   if(typeof TVO41==='undefined'||typeof sndBytes10!=='function'||!TVO41[key])continue;
   sndBytes10(TVO41[key]).then(b=>ctx.decodeAudioData(b)).then(b=>{a.voices[key]=b;}).catch(()=>{});
  }
 }catch(_){/* Ses yoksa altyazı ve sahne çalışır. */}
}
function silence176(a){
 if(a.voice){try{a.voice.stop();a.voice.disconnect();}catch(_){}a.voice=null;}
 if(a.utterance){try{speechSynthesis.cancel();}catch(_){}a.utterance=null;}
 a.speaking=false;
}
function line176(a,line){
 silence176(a);if(!line.tr)return;
 const key=line.key||line.voice,buf=a.voices[key];
 if(a.audio&&SET.sound&&a.audio.state==='running'&&buf){
  const s=a.audio.createBufferSource();s.buffer=buf;s.connect(a.meter);s.onended=()=>{if(a.voice===s){a.speaking=false;s.disconnect();}};s.start();a.voice=s;a.speaking=true;return;
 }
 if(line.voice==='call'&&SET.sound&&typeof speechSynthesis!=='undefined'){
  const v=speechSynthesis.getVoices().find(v=>v.localService&&/^tr[-_]?/i.test(v.lang));
  if(v){const u=new SpeechSynthesisUtterance(line.tr);u.voice=v;u.lang='tr-TR';u.rate=.94;u.onstart=()=>{if(a.utterance===u)a.speaking=true;};u.onend=u.onerror=()=>{if(a.utterance===u)a.speaking=false;};a.utterance=u;speechSynthesis.speak(u);}
 }
}
/* A silent line still has intentions and breaths, not a periodic lip twitch. */
function phrase176(line){
 if(!line.tr)return [];
 const marks=line.key&&typeof TVW41!=='undefined'?TVW41[line.key]:null;
 const tokens=(marks||line.tr.split(/\s+/).map(w=>[w,null])).filter(([w])=>!!w);
 let t=0;
 const spans=tokens.map(([w,start],i)=>{
  const vowels=(w.match(/[aeıioöuü]/gi)||[]).length||1,body=.095+vowels*.085;
  const stop=/[.?!…]$/.test(w)?.34:/[,;:]$/.test(w)?.16:.035;
  const seg={from:start==null?t:start,len:marks?Math.max(.075,Math.min(body+.16,(marks[i+1]?.[1]??(start+body+.15))-start-.035)):body,vowels};
  t+=body+stop;return seg;
 });
 if(marks)return spans;
 const speak=Math.max(.55,Math.min(line.duration-.75,t*1.20)),scale=speak/Math.max(.1,t);
 return spans.map(x=>({from:.24+x.from*scale,len:x.len*scale,vowels:x.vowels}));
}
function mouth176(a,t){
 if(a.speaking&&a.voice&&a.meter){
  const x=a.samples;a.meter.getByteTimeDomainData(x);let energy=0;
  for(let i=0;i<x.length;i++){const q=(x[i]-128)/128;energy+=q*q;}
  return Math.min(.92,Math.max(0,(Math.sqrt(energy/x.length)-.012)*6.4));
 }
 const list=a.phrase;let c=null;if(list)for(let i=list.length-1;i>=0;i--)if(t>=list[i].from){c=list[i];break;}
 if(!c||t-c.from>=c.len)return 0;
 const u=(t-c.from)/c.len,v=Math.sin(Math.PI*u);
 const syllable=.62+.38*Math.sin((u*c.vowels+.23)*Math.PI)**2;
 return Math.min(.60,v*syllable*(.23+Math.min(c.vowels,4)*.065));
}
function shipFinish176(){
 const a=SHIP176.active;if(!a)return;SHIP176.active=null;
 silence176(a);if(a.ambient)try{a.ambient.stop();a.ambient.disconnect();}catch(_){}
 if(a.master)a.master.disconnect();
 if(typeof duck27==='function')duck27(false);
 if(a.stage)try{a.stage.dispose();}catch(_){}
 a.ui.remove();document.body.classList.remove('shipTake176');if(a.prevCreate)a.prevCreate.inert=false;
 a.player.intro27=1;a.player.prolog10=1;
 // Eski açılış tekrar oynamaz; orijinal startGame zinciri, slot ve eğitim kurulumu korunur.
 SHIP176.pass=true;try{a.resume();}finally{SHIP176.pass=false;}
}
function shipShow176(player,resume){
 const n=document.createElement('section');n.id='shipIntro176';n.setAttribute('role','dialog');n.setAttribute('aria-modal','true');n.setAttribute('aria-label',lang176('Kül Denizi · Açılış','Ash Sea · Opening'));
 const icon=(p)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';
 n.innerHTML='<div class="shipFrame176"></div><div class="shipTitle176" aria-hidden="true"></div><div class="shipAdvice176"><div><small>'+lang176('KÜL MAHZENİ · ÖNSÖZ','KÜL MAHZENİ · PROLOGUE')+'</small><h2>'+lang176('En iyi deneyim için','For the best experience')+'</h2><div class="shipTips176"><span>'+icon('M3 14v-3a9 9 0 0 1 18 0v3M3 14h4v6H5a2 2 0 0 1-2-2zm18 0h-4v6h2a2 2 0 0 0 2-2z')+'<b>'+lang176('Kulaklık','Headphones')+'</b><small>'+lang176('Yağmuru ve denizi duy','Hear the rain and sea')+'</small></span><span>'+icon('M7 8h10a4 4 0 0 1 4 4v3a2 2 0 0 1-3.4 1.4L15 14H9l-2.6 2.4A2 2 0 0 1 3 15v-3a4 4 0 0 1 4-4zM6 11h4m-2-2v4m8-2h.1m2 2h.1')+'<b>'+lang176('Kontroller','Controls')+'</b><small>'+lang176('Dokunma · klavye · kumanda','Touch · keyboard · gamepad')+'</small></span><span>'+icon('M4 6h16v12H4zM17 10v4')+'<b>'+lang176('Yatay kullanım','Landscape')+'</b><small>'+lang176('Daha geniş görüş alanı','A wider field of view')+'</small></span></div><div class="shipLine176" aria-hidden="true"></div></div></div><div class="shipCaption176" hidden aria-live="polite"><b>THYRA</b><p></p></div><button class="shipSkip176" type="button">'+lang176('Açılışı geç','Skip opening')+'</button>';
 document.body.appendChild(n);
 const before=$('#createO');if(before){before.inert=true;before.classList.add('hide');}
 const a={ui:n,player,resume,prevCreate:before,prev:performance.now(),t:0,i:-1,start:8,
   caption:n.querySelector('.shipCaption176'),title:n.querySelector('.shipTitle176'),voices:Object.create(null),mouth:0,
   reduced:matchMedia('(prefers-reduced-motion: reduce)').matches};
 SHIP176.active=a;MODE='ship176';document.body.classList.add('shipTake176');
 const button=n.querySelector('button');button.onclick=shipFinish176;button.focus({preventScroll:true});
 n.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();button.focus();}});
 prepare176(a);
 if(typeof shipScene175==='function'){try{
  a.stage=shipScene175({renderer,heroClass:player.cls,player:P,reducedMotion:a.reduced});
  if(a.stage.ready){
   a.loading=true;a.loadingAt=performance.now();
   a.stage.ready.then(r=>{a.loading=false;a.castFailed=!r||!r.hero||!r.thyra;},()=>{a.loading=false;a.castFailed=true;});
  }
 }catch(e){a.castFailed=true;n.classList.add('noStage176');console.warn('gemi176 sahne',e);}}
 else{a.castFailed=true;n.classList.add('noStage176');}
}
function shipRender176(a){
 const now=performance.now();a.t+=document.hidden?0:Math.min(.125,(now-a.prev)/1000);a.prev=now;
 if(a.t>=8&&a.loading&&now-a.loadingAt>23000){a.loading=false;a.castFailed=true;}
 if(a.t>=8&&(a.loading||a.castFailed)){
  a.t=8;
  if(!a.ui.dataset.waiting||a.castFailed&&!a.ui.dataset.unavailable){
   a.ui.dataset.waiting='1';
   const advice=a.ui.querySelector('.shipAdvice176 h2');
   if(a.castFailed){a.ui.dataset.unavailable='1';advice.textContent=lang176('Sahne yüklenemedi','The scene could not load');a.ui.querySelector('button').textContent=lang176('Oyuna devam et','Continue to game');}
   else advice.textContent=lang176('Gemi ve karakterler yükleniyor…','Loading ship and characters…');
  }
  return;
 }
 if(a.t<7.55||a.loading||a.castFailed)return;
 const index=a.t<8?0:(()=>{let duration=0;for(let i=0;i<SHIP_LINES176.length;i++){duration+=SHIP_LINES176[i].duration;if(a.t-8<duration)return i;}return SHIP_LINES176.length;})();
 if(index>=SHIP_LINES176.length){shipFinish176();return;}
 const line=SHIP_LINES176[index];
 if(a.t>=8&&a.i!==index){
  a.i=index;a.start=8+SHIP_LINES176.slice(0,index).reduce((n,b)=>n+b.duration,0);
  a.ui.classList.add('scene176');a.ui.dataset.beat=line.beat;a.ui.dataset.shot=line.shot;
  a.caption.hidden=!line.tr;a.caption.querySelector('p').textContent=lang176(line.tr,line.en);
  a.title.textContent=index===0?lang176('KÜL DENİZİ','THE ASH SEA'):line.title==='harbor'?lang176('KÜL LİMANI','ASH HARBOUR'):'';
  a.phrase=phrase176(line);line176(a,line);
 }
 const elapsed=Math.max(0,a.t-a.start),mouth=a.i>=0?mouth176(a,elapsed):0;
 a.mouth+=(mouth-a.mouth)*.33;
 if(a.stage)try{a.stage.render({time:Math.max(0,a.t-8),beat:line.beat,shot:line.shot,index,elapsed,phase:Math.min(1,elapsed/line.duration),speaking:a.mouth>.025,voiced:a.speaking,mouth:a.mouth});}
 catch(e){console.warn('gemi176 çizim',e);try{a.stage.dispose();}catch(_){}a.stage=null;a.castFailed=true;a.ui.classList.remove('scene176');a.ui.classList.add('noStage176');a.caption.hidden=true;}
}
{const _start=startGame;startGame=function(p,fresh){
 if(!classPlayable406(p?.cls))return;
 if(!fresh||!p||SHIP176.pass||typeof MODE==='undefined'||MODE!=='create')return _start.apply(this,arguments);
 if(SHIP176.active)return;
 const args=arguments,self=this;
 return shipShow176(p,()=>_start.apply(self,args));
};}
{const _intro=w4Intro;w4Intro=function(done){if(SHIP176.pass){if(typeof IN27!=='undefined')IN27.eatSay=0;return;}return _intro.apply(this,arguments);};}
{const _r=render;render=function(){if(SHIP176.active)return shipRender176(SHIP176.active);return _r.apply(this,arguments);};}
addEventListener('keydown',e=>{if(SHIP176.active&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();shipFinish176();}},true);
