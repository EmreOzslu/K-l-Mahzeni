/* 265 · CC0 recordings at true projectile and contact events. Recorded impacts have distinct surface and body layers. No gameplay state changes. */
const FOLEY281=(()=>{
 const url={bow1:'assets/combat-audio/bow1.mp3',bow2:'assets/combat-audio/bow2.mp3',crossbow:'assets/combat-audio/crossbow.mp3',
  flight:'assets/combat-audio/flight.mp3',soft:'assets/combat-audio/soft.mp3',hard:'assets/combat-audio/hard.mp3',
  metal:'assets/combat-audio/metal.mp3',ice:'assets/combat-audio/ice.mp3',fire:'assets/combat-audio/fire.mp3',spark:'assets/combat-audio/spark.mp3',
  steel1:'assets/combat-audio/steel1.mp3',steel2:'assets/combat-audio/steel2.mp3',steel3:'assets/combat-audio/steel3.mp3',
  guard1:'assets/combat-audio/guard1.mp3',guard2:'assets/combat-audio/guard2.mp3',guard3:'assets/combat-audio/guard3.mp3',
  mass1:'assets/combat-audio/mass1.mp3',mass2:'assets/combat-audio/mass2.mp3',mass3:'assets/combat-audio/mass3.mp3',
  pierce1:'assets/combat-audio/pierce1.mp3',flame1:'assets/combat-audio/flame1.mp3',frost1:'assets/combat-audio/frost1.mp3',
  sliceair:'assets/combat-audio/sliceair.mp3'};
 // Keep each primary sound and its original family fallback warm. Only
 // alternate takes are deferred, never a needed first hit or shield cue.
 const optional={bow2:'bow1',steel2:'steel1',steel3:'steel1',guard2:'guard1',
  guard3:'guard1',mass2:'mass1',mass3:'mass1'};
 const primary=Object.keys(url).filter(k=>!Object.prototype.hasOwnProperty.call(optional,k));
 const banks=new WeakMap(),bytes=new Map(),released=new WeakSet(),impacts=new WeakSet(),walls=new WeakSet(),blasts=new WeakSet();
 let serial=0;
 const variants=Object.create(null);
 function take(group){const i=variants[group]||0;variants[group]=(i+1)%3;return group+(i+1);}
 function enabled(){return MODE==='play'&&(Z?.kind==='dungeon'||Z?.kind==='map')&&!!P&&!P.dead&&!NET.cosm&&audible10()&&(+SET.sfxVol>0);}
 function load(k){
  if(bytes.has(k))return bytes.get(k);
  const rel=url[k],path=rel.startsWith('assets/')?ASSET_BASE+rel.slice(7):rel;
  const get=fetch(path).then(r=>{if(!r.ok)throw Error('audio '+r.status);return r.arrayBuffer();}).catch(()=>null);
  bytes.set(k,get);return get;
 }
 function bank(c){let b=banks.get(c);if(!b){b={m:new Map(),n:0,t:Object.create(null),p:new Set()};banks.set(c,b);}return b;}
 function warm(c,keys=primary){
  if(!c||!c.decodeAudioData||!SET.sound)return;
  const q=bank(c);
  for(const k of keys){
   if(q.p.has(k))continue;q.p.add(k);
   load(k).then(a=>{if(a)return c.decodeAudioData(a.slice(0));}).then(a=>{if(a)q.m.set(k,a);}).catch(()=>{});
  }
 }
 function tone(k,g,group,delay=0,mix=null){
  const c=AU.ctx;if(!c||c.state!=='running'||!AU.m||!enabled())return false;
  const q=bank(c),t=c.currentTime;let wave=q.m.get(k);
  if(!wave){warm(c,[k]);const base=optional[k];if(!base||!(wave=q.m.get(base)))return false;}
  if(q.n>=(LOW?4:7)+(group==='wall'?1:0)||t-(q.t[group]??-Infinity)<(group==='flight'?.065:.039))return true;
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
  if(!isArrow(kind)&&s.sk?.tags?.includes('melee')&&['arc','line','cone'].includes(s.sk.a))return 'steelwind';
  return null;
 }
 function release(s,kind=s?.p?.kind){
  const type=releaseType(s,kind);
  if(!type||!enabled())return false;
  const cross=type==='crossbow';
  if(released.has(s))return true;
  if(type==='steelwind'){
   if(!tone('sliceair',s.combo>=2?.41:.26,'release',0,{rate:s.combo>=2?.85:1.04}))return false;
   released.add(s);return true;
  }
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
  const crush=P.cls==='sovalye'&&s.key==='s_ezici'&&o.local272===true&&o.kb===5;
  const skin=melee&&!arrow?{rate:crush?.79:heavy?.88:1.06,cut:typ==='metal'?5200:crush?3400:4400}:null;
  const cut=melee&&!arrow&&surface==='metal'?take('steel'):
   melee&&!arrow&&!heavy&&s.sk?.a==='line'?'pierce1':
   magic&&typ==='ice'?'frost1':magic&&typ==='fire'?'flame1':
   heavy&&melee&&typ==='soft'?take('mass'):null;
  if(!(cut&&tone(cut,gain,'hit',0,skin)||tone(typ,gain,'hit',0,skin)))return false;
  // A short, low-mid weight behind the contact. A miss, a shield and a wall
  // never start this layer. Lower register comes from a recording, not a sine.
  if(heavy&&(melee||arrow)&&!cut?.startsWith('mass')){
   const m={cut:930,rate:.90};
   if(!tone(take('mass'),.44*intensity,'body',.009,m))tone('soft',.36*intensity,'body',.009,m);
  }
  impacts.add(s);return true;
 }
 function block(s,o){
  if(!s||!(+SET.impact>0)||!(isArrow(o?.arrow281)||o?.cue262&&s.sk?.tags?.includes('attack')))return false;
  const a=clamp(+SET.impact,0,1);
  return tone(take('guard'),.59*a,'wall')||!!(isArrow(o?.arrow281)&&tone('metal',.41*a,'wall'));
 }
 function wall(p){
  if(!p||p.own!=='p'||!isArrow(p.kind)||walls.has(p.s)||impacts.has(p.s))return false;
  if(!tone('hard',.44,'wall'))return false;if(p.s)walls.add(p.s);return true;
 }
 function blast(p,el){
  if(p?.own!=='p'||!['cadi','rahip'].includes(P?.cls))return false;
  if(!p.s||p.s.cosm||p.s.call||!(+SET.impact>0))return false;
  if(blasts.has(p.s))return true;
  const vol=.77*clamp(+SET.impact,0,1),main=el==='cold'?'frost1':el==='light'?'spark':'flame1';
  const fireball=P.cls==='cadi'&&p.kind==='fireball'&&p.s.key==='c_atestopu';
  const mix=fireball?{rate:.88,cut:3600}:null;
  if(!(tone(main,vol,'blast',0,mix)||tone(el==='cold'?'ice':el==='light'?'spark':'fire',vol,'blast',0,mix)))return false;
  blasts.add(p.s);return true;
 }
 function ready(s){
  const t=releaseType(s),c=AU.ctx;
  return !!(t&&c&&bank(c).m.has(t==='crossbow'?'crossbow':t==='steelwind'?'sliceair':'bow1'));
 }
 return {warm,release,contact,block,wall,blast,ready,released:s=>!!s&&released.has(s),handled:s=>!!s&&impacts.has(s)};
})();
{
 const init=auInit;auInit=function(){const r=init.apply(this,arguments);FOLEY281.warm(AU.ctx);return r;};
}
