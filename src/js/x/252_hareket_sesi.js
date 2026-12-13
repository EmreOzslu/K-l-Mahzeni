/* 252 · Gerçek beceri olaylarına bağlı, özgün savaş sesleri.
   Fizik/hasar/animasyon saatine yazmaz. Örnekler bir kez üretilir, görev başına tek düğüm. */
const cue262=(()=>{
 const prim={
  sovalye:'s_yarma',bekci:'z_savur',dansci:'y_kesik',rahibe:'m_durtus',
  avci:'a_hizli',arbalet:'b_atis',cadi:'c_kivilcim',rahip:'r_kesik'
 };
 const weapons=c=>c==='dansci'?DANCE245:c==='rahibe'?SPEAR241:c==='avci'?BOW242:c==='cadi'?STORM246:EXTRA247[c];
 // Gövde (Hz), kenar, tını süresi, doku türü, çift vuruş aralığı.
 // Satırlar aynı sınıfta dahi yalnız perde değil, farklı rezonans ve yüzey taşır.
 const palette={
  sovalye:[[144,1120,.084,'steel',.026],[109,830,.122,'stone',.037],[163,1560,.103,'steel',.018]],
  bekci:[[98,690,.105,'chain',.027],[119,1280,.092,'chain',.019],[82,565,.143,'chain',.042]],
  dansci:[[249,1980,.071,'steel',.026],[281,1280,.089,'glass',.032],[211,2460,.108,'glass',.043]],
  rahibe:[[189,1340,.076,'hollow',.016],[152,860,.112,'steel',.033],[226,1750,.102,'hollow',.023]],
  avci:[[216,1070,.073,'string',.017],[267,1850,.089,'glass',.025],[181,930,.110,'string',.031]],
  arbalet:[[137,870,.089,'lock',.019],[112,1470,.126,'lock',.036],[168,1960,.100,'lock',.027]],
  cadi:[[277,1480,.115,'spark',.022],[312,2250,.137,'glass',.034],[196,1340,.162,'spark',.044]],
  rahip:[[129,920,.108,'hollow',.022],[95,775,.154,'bell',.043],[148,1430,.132,'bell',.032]]
 };
 const skills={
  s_ezici:['sovalye',92,840,.137,'stone',.037],
  z_cakma:['bekci',76,610,.153,'chain',.046],
  c_buzhalka:['cadi',310,2370,.173,'glass',.032],
  r_mizrak:['rahip',164,1200,.095,'hollow',.018],
  a_coklu:['avci',181,1250,.106,'string',.023],
  b_sacma:['arbalet',89,1040,.144,'lock',.022],
  m_supurge:['rahibe',157,1175,.128,'steel',.028],
  y_yay:['dansci',237,2100,.123,'glass',.038]
 };
 const bank=new Map(),casts=new WeakMap(),players=new WeakMap(),hz=22050,tau=Math.PI*2;
 const model={steel:[.40,.28,1.71],stone:[.47,.12,1.37],chain:[.45,.32,1.46],glass:[.22,.35,2.18],
  hollow:[.35,.20,1.28],string:[.40,.15,1.98],lock:[.46,.22,1.53],spark:[.52,.20,1.83],bell:[.21,.31,2.56]};
 // First real contact only. No new meshes, lights or full-screen flash.
 const grains263={
  a_coklu:[[.68,.76,.55],.33,.08,2.8,-.32,3],
  b_sacma:[[.89,.68,.40],.31,.12,1.25,1.9,11],
  m_supurge:[[1,.49,.15],.46,.13,2.1,.74,6],
  y_yay:[[.71,.87,1],.27,.23,1.3,.11,1]
 };
 function trace263(id,e,o){
  const g=grains263[id];if(!g||LOW||SET.nf12||KOR182.reduce.matches||!FX13.on||fxLv110()===0||e.rig?.root?.visible===false)return;
  const n=MID?2:4;if((PA.sparkCount||0)+n>PA.n*.07)return;
  const dx=e.x-o.fx,dz=e.z-o.fz,d=Math.hypot(dx,dz)||1,ux=dx/d,uz=dz/d;
  const [rgb,width,lift,side,flow,gravity]=g;
  PA.sparkCount=(PA.sparkCount||0)+n;
  for(let i=0;i<n;i++){
   const a=((i+.5)/n-.5)*2,b=id==='y_yay'?.13*(1-a*a):.012;
   const x=e.x-ux*.22+uz*a*width,z=e.z-uz*.22-ux*a*width;
   PA.emit(x,.85+b+lift*a,z,ux*flow+uz*a*side,lift*(2-a),uz*flow-ux*a*side,.119+.026*Math.abs(a),.09+.032*(1-Math.abs(a)),rgb,gravity,1.12,-.68);
  }
 }
 let ctx=null,playing=0;
 function getBuffer(c,q,phase,hard,weighted){
  const key=q.id+':'+q.step+':'+phase+':'+Number(hard)+':'+Number(weighted);
  if(bank.has(key)){const hit=bank.get(key);bank.delete(key);bank.set(key,hit);return hit;}
  const [body,edge,d,kind,gap]=q.g,[rough,ring,ratio]=model[kind];
  const w=q.step===2?1.22:q.step===1?.83:1;
  const lead=phase==='wind',land=phase==='hit',tail=phase==='rest',wave=phase==='wave';
  const len=d*(lead?.66:tail?.71:land?(weighted?1.48:1.24):wave?1.76:1.02)*w;
  const n=Math.ceil(hz*len),b=c.createBuffer(1,n,hz),a=b.getChannelData(0);
  const bass=body*(q.step===2?.82:q.step===1?1.19:1)*(hard?1.13:1)*(weighted?.85:1);
  let seed=1789+body*337+edge*7+q.step*403+phase.charCodeAt(1)*53,lp=0,mid=0,peak=0;
  for(let i=0;i<n;i++){
   const t=i/hz,f=t/len;
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const noise=seed/2147483648-1;
   lp+=.12*(noise-lp);mid+=.35*(noise-mid);
   const sweep=lead?(.2+f*.8):.30+.70*(1-f),grain=kind==='chain'?.56+.44*Math.cos(tau*76*t):kind==='spark'?.49+.51*Math.cos(tau*(86*t+310*t*t)):1;
   const air=(noise-mid)*sweep*.23+mid*.39+lp*.26;
   const dry=rough*air*grain*(lead?(.48+f):tail?.47:1)*(land?Math.exp(-34*t):1);
   const pitch=tau*(t+(lead?1.40:-.75)*t*t),low=Math.sin(bass*pitch)*(land?.55:wave?.44:tail?.09:.19);
   const thump=weighted?Math.sin(tau*(bass*.54*t-bass*.89*t*t))*.36*Math.exp(-28*t):0;
   const attack=(Math.sin(edge*pitch)+.43*Math.sin(edge*ratio*pitch))*(hard?1.20:1)*ring*(lead?.32:tail?.43:1);
   const second=t-gap*(q.step===1?.69:1);
   const repeat=(q.id==='a_coklu'||q.id==='y_yay')&&!lead&&!land&&!tail&&t>2*gap?.13*Math.sin(tau*edge*1.56*(t-2*gap))*Math.exp(-58*(t-2*gap)):0;
   const echo=second>0?Math.sin(tau*edge*(kind==='bell'?.67:1.24)*second)*Math.exp(-46*second)*(q.cls==='dansci'||kind==='lock'?.22:.09):0;
   const envelope=Math.min(1,i/(lead?110:27),Math.max(0,(n-i-1)/95))*Math.pow(Math.max(0,1-f),lead?.82:1.45);
   const d0=Math.max(0,t-(weighted?.010:.006));
   const slam=land?(noise-mid)*.132*Math.exp(-t*119)
    +Math.sin(tau*(bass*.68*d0-bass*.85*d0*d0))*(weighted?.32:.22)*Math.min(1,d0*450)*Math.exp(-33*d0):0;
   a[i]=(dry+low+thump+slam+attack*Math.exp(-t*(tail?43:land?22:31))+echo+repeat)*envelope;
   peak=Math.max(peak,Math.abs(a[i]));
  }
  const norm=Math.min(2.2,.68/Math.max(.01,peak));
  for(let i=0;i<n;i++)a[i]*=norm;
  if(bank.size>=36)bank.delete(bank.keys().next().value);
  bank.set(key,b);return b;
 }
 function live(q){return MODE==='play'&&P===q.p&&Z===q.z&&!P.dead&&P.eq?.weapon===q.w&&!NET.cosm;}
 function current(q){return live(q)&&P.actStamp===q.stamp&&P.actSk===q.s.sk&&P.act&&!(P.roll>0);}
 // Two damped early reflections. No feedback loop or per-hit delay nodes.
 let room;
 function reflect(c,g){
  if(LOW||!c.createDelay||Z?.kind!=='dungeon')return;
  if(room?.ctx!==c||room.out!==AU.m){
   const input=c.createBiquadFilter();input.type='lowpass';input.frequency.value=2400;
   for(const [seconds,level] of [[.071,.18],[.137,.09]]){
    const delay=c.createDelay(.2),send=c.createGain();
    delay.delayTime.value=seconds;send.gain.value=level;
    input.connect(delay);delay.connect(send);send.connect(AU.m);
   }
   room={ctx:c,out:AU.m,input};
  }
  g.connect(room.input);
 }
 function play(q,phase,hard){
  const c=AU.ctx;
  if(!c||c.state!=='running'||!AU.m||!audible10()||!(+SET.sfxVol>0))return false;
  try{
   if(ctx!==c){ctx=c;bank.clear();playing=0;}
   const cap=LOW?4:7;
   if(playing>=cap)return false;
   const source=c.createBufferSource(),g=c.createGain();
   const weighted=phase==='hit'&&EPIC266.weighted(q.s);
   source.buffer=getBuffer(c,q,phase,hard,weighted);
   const epic=phase==='hit'&&EPIC266.strong(q.s);
   const gain=epic?.72:weighted?.61:phase==='wind'?.17:phase==='rest'?.13:phase==='hit'?(hard?.63:.53):phase==='wave'?.39:.38;
   g.gain.value=gain*(phase==='hit'?Math.min(1,+SET.impact):1)*(VOL10.ok?1:clamp(+SET.sfxVol,0,1));
   source.connect(g);g.connect(AU.m);
   if(phase==='hit'||phase==='wave')reflect(c,g);
   source.onended=()=>{if(ctx===c)playing=Math.max(0,playing-1);source.disconnect();g.disconnect();};
   source.start();playing++;return true;
  }catch(_){return false;}
 }
 return {
  begin(s,idx){
   if(MODE!=='play'||Z?.kind!=='dungeon'||P.dead||NET.cosm||s.cosm||P.act==='rollstrike'||P.act==='combo3')return;
   const cls=P.cls,key=s.key,w=P.eq?.weapon,special=skills[key],prev=players.get(P);
   let step=0,id,g;
   if(special?.[0]===cls){id=key;g=special.slice(1);}
   else{
    if(idx!==0||prim[cls]!==key)return;
    step=cls==='rahibe'?(prev?.id?.startsWith('rahibe-')&&prev.stamp===P.actStamp-1&&T-prev.t<1.1?(prev.step+1)%3:0):
     clamp((s.sk.a==='proj'?P.pc:s.combo)||0,0,2);
    const names=weapons(cls),n=w&&!w.uid?names?.indexOf(w.base)??-1:-1;
    id=cls+'-'+(n>=0?n:'stock');g=palette[cls][n>=0?n:1];
   }
   const q={s,p:P,z:Z,w,cls,step,id,g,stamp:P.actStamp,t:T,phases:0,impact:false,ready:false};
   casts.set(s,q);players.set(P,q);
   // Anlık atışta çekişi salım sesine bindirme.
   if(P.actContact07>=.055&&!FOLEY281.ready(s))q.ready=play(q,'wind',false);
  },
  phase(s,phase='release'){
   const q=casts.get(s);if(!q||!live(q))return false;
   const bit=phase==='wave'?2:1;
   if(q.phases&bit)return true;
   if(!(phase==='release'&&FOLEY281.release(s))&&!play(q,phase,false))return false;
   q.phases|=bit;return true;
  },
  hit(e,s,crit,o,metalVoice){
   const q=casts.get(s);
   if(!o?.cue262||!q||!live(q)||!(+SET.impact>0)||e.pvp!=null)return false;
   if(q.impact)return true;
   if(!q.trace263){q.trace263=true;try{trace263(q.id,e,o);}catch(_){}}
   q.impact=metalVoice||play(q,'hit',crit||!!e.boss||e.rar>=2||(e.res?.phys||0)>=18);
   return q.impact;
  },
  tracked:s=>casts.has(s),
  released:s=>!!(casts.get(s)?.phases&1),
  handled:(s,o)=>(!!casts.get(s)?.impact||surface265.hasVoice(s)||FOLEY281.handled(s))&&(!o||!!o.cue262),
  voicing(p){const q=players.get(p);return !!q&&current(q)&&(q.ready||!!q.phases);},
  stage(p){const q=players.get(p);return q&&q.stamp===p.actStamp&&q.id.startsWith('rahibe-')?q.step:null;},
  recover(){
   const q=P&&players.get(P);if(!q||q.done||!current(q)||P.actT<P.actDur*.82)return;
   q.done=true;
   if((q.ready||q.phases)&&!FOLEY281.released(q.s))play(q,'rest',false);
  }
 };
})();
XTICK.push(()=>cue262.recover());
