/* 336 · Özgün temel darbe gövdesi. Gerçek temas dışında tetiklenmez.
   Eski kayıtlar silinmez; yalnız Kıvılcım Oku'nun tiz sesi doğrudan değiştirilir. */
const WEIGHT336=(()=>{
 const keys={sovalye:'s_yarma',bekci:'z_savur',avci:'a_hizli',arbalet:'b_atis',
  rahibe:'m_durtus',dansci:'y_kesik',cadi:'c_kivilcim',rahip:'r_kesik'};
 // Fundamental, timbre, decay: steel, chain, wood, iron, point, twin edges, storm, dry scythe.
 const PALS={sovalye:[104,.57,.20],bekci:[78,.7,.25],avci:[158,.46,.135],arbalet:[112,.66,.18],
  rahibe:[146,.54,.148],dansci:[176,.61,.16],cadi:[102,.78,.242],rahip:[93,.52,.225],cast:[127,.8,.218]};
 const banks=new WeakMap(),released=new WeakSet(),handled=new WeakSet();
 const gate=()=>MODE==='play'&&(Z?.kind==='dungeon'||Z?.kind==='map')&&P&&!P.dead&&!NET.cosm&&audible10()&&SET.impact>0&&SET.sfxVol>0;
 const good=s=>!!s&&!s.cosm&&!s.call&&keys[P?.cls]===s.key;
 function wave(key,rate){
  const [f,air,dur]=PALS[key],n=Math.ceil(rate*dur),a=new Float32Array(n);
  let seed=(Math.round(f*173)^0x36ca8d51),slow=0,fast=0,phase=0,max=.0001;
  const spell=key==='cadi'||key==='cast';
  const beats=spell?[.027,.061,.108]:key==='bekci'?[.021,.047]:key==='dansci'?[.036,.056]:[];
  for(let i=0;i<n;i++){
   const t=i/rate;
   seed=(Math.imul(1664525,seed)+1013904223)>>>0;const white=seed/2147483648-1;
   slow+=(white-slow)*.022;fast+=(white-fast)*.29;const grit=fast-slow;
   phase+=2*Math.PI*f*(.63+1.32*Math.exp(-28*t))/rate;
   const bent=(Math.sin(phase)+.25*Math.sin(phase*1.97))*.36*Math.exp(-(spell?18:30)*t);
   let strike=(.76*grit+.2*white)*air*Math.exp(-(spell?21:55)*t);
   for(let b=0;b<beats.length;b++){const d=t-beats[b];if(d>0)strike+=grit*(.64-b*.12)*Math.min(1,d*540)*Math.exp(-(spell?56:97)*d);}
   const rust=(key==='cast'?.43:.25)*(fast+.65*slow)*Math.exp(-(spell?12:27)*t);
   const y=(bent+strike+rust)*Math.min(1,t*780)*Math.min(1,(dur-t)*44);
   a[i]=y;max=Math.max(max,Math.abs(y));
  }
  for(let i=0;i<n;i++)a[i]*=.70/max;
  return a;
 }
 function state(c){let b=banks.get(c);if(!b){b={buf:new Map(),live:0,t:{}};banks.set(c,b);}return b;}
 function play(id,kind,gain,heavy=false){
  const c=AU.ctx;if(!c||c.state!=='running'||!AU.m||!gate())return false;
  const b=state(c),t=c.currentTime;
  if(b.live>=(LOW?3:5)||t-(b.t[kind]??-1)<(kind==='hit'?.060:.045))return id==='cadi'||id==='cast';
  try{
   let clip=b.buf.get(id);if(!clip){const rate=22050,a=wave(id,rate);clip=c.createBuffer(1,a.length,rate);clip.getChannelData(0).set(a);b.buf.set(id,clip);}
   const source=c.createBufferSource(),v=c.createGain();source.buffer=clip;
   source.playbackRate.value=heavy?.88:1;
   v.gain.value=gain*Math.min(1,+SET.impact)*(VOL10.ok?1:Math.min(1,+SET.sfxVol));
   source.connect(v);v.connect(AU.m);
   source.onended=()=>{b.live=Math.max(0,b.live-1);source.disconnect();v.disconnect();};
   b.live++;b.t[kind]=t;source.start(t);return true;
  }catch(_){return false;}
 }
 const old={release:FOLEY281.release,contact:FOLEY281.contact,ready:FOLEY281.ready,
  released:FOLEY281.released,handled:FOLEY281.handled};
 const cast=s=>good(s)&&P.cls==='cadi';
 FOLEY281.release=function(s){
  if(cast(s)&&gate()){
   if(released.has(s))return true;
   if(play('cast','release',.60)){released.add(s);return true;}
  }
  return old.release.apply(this,arguments);
 };
 FOLEY281.ready=s=>(cast(s)&&gate()&&AU.ctx?.state==='running')||old.ready(s);
 FOLEY281.released=s=>!!s&&(released.has(s)||old.released(s));
 FOLEY281.handled=s=>!!s&&(handled.has(s)||old.handled(s));
 FOLEY281.contact=function(e,s,o,crit){
  if(!e||e.pvp!=null||!o?.cue262||!good(s)||!gate())return old.contact.apply(this,arguments);
  if(handled.has(s))return true;
  const heavy=!!(crit||s.big||s.combo>=2||o.kb>=5);
  if(P.cls==='cadi'){
   if(play('cadi','hit',heavy?.8:.68,heavy)){handled.add(s);return true;}
   return old.contact.apply(this,arguments);
  }
  // Keep physical surfaces from the original contact and add a short low body.
  const original=old.contact.apply(this,arguments);
  const body=play(P.cls,'hit',original?(heavy?.26:.30):.57,heavy);
  if(body)handled.add(s);return original||body;
 };
 return {wave};
})();
