/* 265 · CC0 recordings at true projectile and contact events. Recorded impacts have distinct surface and body layers. No gameplay state changes. */
const FOLEY281=(()=>{
 const url={bow1:'assets/combat-audio/bow1.mp3',bow2:'assets/combat-audio/bow2.mp3',crossbow:'assets/combat-audio/crossbow.mp3',
  flight:'assets/combat-audio/flight.mp3',soft:'assets/combat-audio/soft.mp3',hard:'assets/combat-audio/hard.mp3',
  metal:'assets/combat-audio/metal.mp3',ice:'assets/combat-audio/ice.mp3',fire:'assets/combat-audio/fire.mp3',spark:'assets/combat-audio/spark.mp3'};
 const banks=new WeakMap(),bytes=new Map(),released=new WeakSet(),impacts=new WeakSet(),walls=new WeakSet(),blasts=new WeakSet();
 let serial=0;
 function enabled(){return MODE==='play'&&(Z?.kind==='dungeon'||Z?.kind==='map')&&!!P&&!P.dead&&!NET.cosm&&audible10()&&(+SET.sfxVol>0);}
 function load(k){
  if(bytes.has(k))return bytes.get(k);
  const rel=url[k],path=rel.startsWith('assets/')?ASSET_BASE+rel.slice(7):rel;
  const get=fetch(path).then(r=>{if(!r.ok)throw Error('audio '+r.status);return r.arrayBuffer();}).catch(()=>null);
  bytes.set(k,get);return get;
 }
 function bank(c){let b=banks.get(c);if(!b){b={m:new Map(),n:0,t:Object.create(null),p:new Set()};banks.set(c,b);}return b;}
 function warm(c){
  if(!c||!c.decodeAudioData||!SET.sound)return;
  const q=bank(c);
  for(const k of Object.keys(url)){
   if(q.p.has(k))continue;q.p.add(k);
   load(k).then(a=>{if(a)return c.decodeAudioData(a.slice(0));}).then(a=>{if(a)q.m.set(k,a);}).catch(()=>{});
  }
 }
 function tone(k,g,group,delay=0,mix=null){
  const c=AU.ctx;if(!c||c.state!=='running'||!AU.m||!enabled())return false;
  const q=bank(c),wave=q.m.get(k),t=c.currentTime;
  if(!wave){warm(c);return false;}
  if(q.n>=(LOW?4:7)||t-(q.t[group]??-Infinity)<(group==='flight'?.065:.039))return true;
  try{
   const a=c.createBufferSource(),v=c.createGain();a.buffer=wave;
   v.gain.value=g*(VOL10.ok?1:clamp(+SET.sfxVol,0,1));
   let filter=null;
   if(mix&&a.playbackRate)a.playbackRate.value=mix.rate||1;
   if(mix?.cut&&c.createBiquadFilter){
    filter=c.createBiquadFilter();filter.type='lowpass';filter.frequency.value=mix.cut;filter.Q.value=.42;
    a.connect(filter);filter.connect(v);
   }else a.connect(v);
   v.connect(AU.m);a.onended=()=>{q.n=Math.max(0,q.n-1);a.disconnect();if(filter)filter.disconnect();v.disconnect();};
   q.t[group]=t;q.n++;a.start(t+delay);return true;
  }catch(_){return false;}
 }
 const isArrow=k=>/^arrow/.test(k||'');
 function releaseType(s,kind=s?.p?.kind){
  if(!s||s.cosm||s.call)return null;
  if(P?.cls==='arbalet'&&(isArrow(kind)||s.key==='b_sacma'))return 'crossbow';
  if(P?.cls==='avci'&&isArrow(kind))return 'bow';
  return null;
 }
 function release(s,kind=s?.p?.kind){
  const type=releaseType(s,kind);
  if(!type||!enabled())return false;
  const cross=type==='crossbow';
  if(released.has(s))return true;
  const id=cross?'crossbow':(serial++%2?'bow2':'bow1');
  if(!tone(id,.76,'release'))return false;
  released.add(s);
  if(isArrow(kind))tone('flight',cross?.25:.29,'flight',.027);
  return true;
 }
 function material(e){return (e.res?.phys||0)>=17||e.armorT>0||/knight|golem|smelter|iron/.test(e.t||'')?'metal':
  e.d?.rig==='skel'||e.d?.rig==='construct'?'hard':'soft';}
 function contact(e,s,o,crit,el){
  if(!s||!e||s.cosm||s.call||e.pvp!=null||!o?.cue262||!(+SET.impact>0)||!enabled())return false;
  const tags=s.sk?.tags;
  const arrow=isArrow(o.arrow281),magic=tags?.includes('spell')&&['cadi','rahip','rahibe','dansci'].includes(P.cls);
  const melee=tags?.includes('attack')&&(tags.includes('melee')||o.local272||o.landing272);
  if(!arrow&&!magic&&!melee)return false;
  if(impacts.has(s))return true;
  if(magic&&blasts.has(s)){impacts.add(s);return true;}
  const surface=material(e),heavy=!!(s.big||s.combo>=2||o.landing272||o.kb>=5),intensity=clamp(+SET.impact,0,1);
  const typ=arrow?surface:magic&&el!=='phys'?(el==='cold'?'ice':el==='light'?'spark':'fire'):surface;
  const gain=(arrow?(heavy||crit?.87:.72):melee?(heavy?.82:crit?.68:.53):heavy||crit?.78:.61)*intensity;
  const skin=melee&&!arrow?{rate:heavy?.88:1.06,cut:typ==='metal'?5200:4400}:null;
  if(!tone(typ,gain,'hit',0,skin))return false;
  // A short, low-mid weight behind the contact. A miss, a shield and a wall
  // never start this layer. Lower register comes from a recording, not a sine.
  if(heavy&&(melee||arrow))tone('soft',.37*intensity,'body',.011,{cut:690,rate:.79});
  impacts.add(s);return true;
 }
 function block(s,o){return !!(isArrow(o?.arrow281)&&s&&tone('metal',.41,'wall'));}
 function wall(p){
  if(!p||p.own!=='p'||!isArrow(p.kind)||walls.has(p.s)||impacts.has(p.s))return false;
  if(!tone('hard',.44,'wall'))return false;if(p.s)walls.add(p.s);return true;
 }
 function blast(p,el){
  if(p?.own!=='p'||!['cadi','rahip'].includes(P?.cls))return false;
  if(!p.s||p.s.cosm||p.s.call||!(+SET.impact>0))return false;
  if(blasts.has(p.s))return true;
  if(!tone(el==='cold'?'ice':el==='light'?'spark':'fire',.77*clamp(+SET.impact,0,1),'blast'))return false;
  blasts.add(p.s);return true;
 }
 function ready(s){
  const t=releaseType(s),c=AU.ctx;
  return !!(t&&c&&bank(c).m.has(t==='crossbow'?'crossbow':'bow1'));
 }
 return {warm,release,contact,block,wall,blast,ready,released:s=>!!s&&released.has(s),handled:s=>!!s&&impacts.has(s)};
})();
{
 const init=auInit;auInit=function(){const r=init.apply(this,arguments);FOLEY281.warm(AU.ctx);return r;};
}
