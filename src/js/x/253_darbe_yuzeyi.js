/* 253 · Malzeme geri bildirimi: zırhlı isabet, rakip kalkanı ve emilim.
   Hasar, sersemleme, düşman eylemi ve animasyon saati burada okunmaz/yazılmaz. */
const surface265=(()=>{
 const notes={
  edge:[168,1733,.122,.19,.37,2.01],mass:[96,864,.162,.31,.28,1.43],point:[207,2130,.082,.18,.30,1.63],
  bone:[246,1830,.106,.63,.065,1.83],ward:[109,520,.136,.15,.05,1.66],absorb:[186,1920,.140,.24,.16,1.82],shatter:[115,2510,.186,.45,.18,1.67]
 };
 const colors={armor:[.74,.85,.94],ward:[.98,.81,.45],absorb:[.46,.78,1],shatter:[.69,.91,1]};
 const initialized=new WeakSet(),voiced=new WeakSet(),shown=new WeakMap();
 const bank=new Map(),rate=22050,tau=Math.PI*2;
 let owner=null,count=0,last=-Infinity;
 function clip(c,id){
  if(bank.has(id))return bank.get(id);
  const [f,edge,len,grit,ring,ratio]=notes[id],n=Math.ceil(rate*len),b=c.createBuffer(1,n,rate),v=b.getChannelData(0);
  let seed=f*337,low=0,peak=0;
  for(let i=0;i<n;i++){
   const t=i/rate,j=t/len;
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const w=seed/2147483648-1;low+=(w-low)*.18;
   const head=(Math.sin(tau*(f*t-1.24*f*t*t))*.43+low*.47)*Math.exp(-24*t);
   const inharm=(Math.sin(tau*edge*t)+.48*Math.sin(tau*edge*ratio*t))*ring*Math.exp(-t*(id==='edge'?17:38));
   const gritSound=(w-low)*grit*Math.exp(-t*(id==='shatter'?31:95));
   const echo=Math.max(0,t-(id==='mass'?.035:.019));
   const aftermath=echo>0?Math.sin(tau*edge*.73*echo)*Math.exp(-42*echo)*(id==='ward'?.21:.12):0;
   const lag=t-.018;
   const bass=lag>0?Math.sin(tau*(102*lag-172*lag*lag))*Math.min(1,lag*280)*Math.exp(-23*lag)*(id==='mass'?.65:.37):0;
   const crack=id==='bone'&&lag>0?(w-low)*.38*Math.exp(-lag*132):0;
   const body=id==='absorb'||id==='shatter'?Math.sin(tau*(edge*.37*t+edge*.73*t*t))*.27*Math.exp(-16*t):0;
   v[i]=(head+bass+crack+inharm+gritSound+aftermath+body)*Math.min(1,i/32)*Math.pow(1-j,1.3);
   peak=Math.max(peak,Math.abs(v[i]));
  }
  const a=Math.min(2,.64/Math.max(.02,peak));for(let i=0;i<n;i++)v[i]*=a;
  bank.set(id,b);return b;
 }
 function play(id){
  const c=AU.ctx;
  if(!c||c.state!=='running'||!AU.m||!audible10()||!(+SET.sfxVol>0)||!(+SET.impact>0))return false;
  try{
   if(owner!==c){bank.clear();owner=c;count=0;last=-Infinity;}
   if(count>=(LOW?2:3)||c.currentTime-last<.050)return false;
   const a=c.createBufferSource(),g=c.createGain();a.buffer=clip(c,id);
   g.gain.value=(id==='ward'?.59:id==='shatter'?.55:.50)*Math.min(1,+SET.impact)*(VOL10.ok?1:clamp(+SET.sfxVol,0,1));
   a.connect(g);g.connect(AU.m);a.onended=()=>{if(owner===c)count=Math.max(0,count-1);a.disconnect();g.disconnect();};
   a.start();last=c.currentTime;count++;return true;
  }catch(_){return false;}
 }
 function mark(id,to,x0,z0){
  if(LOW||SET.nf12||KOR182.reduce.matches||!FX13.on||fxLv110()===0||to.rig?.root?.visible===false)return false;
  const n=MID?3:5;if((PA.sparkCount||0)+n>PA.n*.075)return false;
  const dx=to.x-x0,dz=to.z-z0,d=Math.hypot(dx,dz);
  const u=d>1e-3?dx/d:Math.sin(P.face||0),v=d>1e-3?dz/d:Math.cos(P.face||0);
  const snap=id!=='armor',rgb=colors[id],r=Math.min(.60,(to.r||.35)*.78);
  PA.sparkCount=(PA.sparkCount||0)+n;
  for(let i=0;i<n;i++){
   const a=(i-(n-1)*.5)/((n-1)*.5),vside=a*(snap?.17:.28),b=snap?.112*(1-a*a):0;
   const x=to.x-u*(r+b)+v*vside,z=to.z-v*(r+b)-u*vside;
   const back=snap?.73:.11,side=snap?1.24:2.09;
   PA.emit(x,.94+(snap?.21:.095)*a,z,-u*back+v*a*side,snap?1.25+.45*Math.abs(a):.3+a*.63,-v*back-u*a*side,
    snap?.10+.041*Math.abs(a):.14,.102-.023*Math.abs(a),rgb,snap?3:10,1.14,-.71);
  }
  return true;
 }
 function valid(s,o,e){
  return s&&initialized.has(s)&&o?.cue262&&!s.cosm&&!s.call&&MODE==='play'&&Z?.kind==='dungeon'&&!P.dead&&e.pvp==null&&(+SET.impact>0);
 }
 function once(s,bit){
  const q=shown.get(s)||0;shown.set(s,q|bit);return !(q&bit);
 }
 function metal(e){
  return (e.res?.phys||0)>=16||e.armorT>0||/^(?:golem|knight|skelknight|iron|smelter)/.test(e.t||'');
 }
 return {
  accept(s){if(s&&s.key&&!s.cosm)initialized.add(s);},
  hasVoice(s){return !!s&&voiced.has(s);},
  armor(e,s,o,element){
   if(element!=='phys'||!valid(s,o,e))return false;
   const plate=metal(e);
   if(!plate&&ENEMY[e.t]?.rig!=='skel'||!once(s,1))return false;
   if(!plate){if(!play('bone'))return false;voiced.add(s);return true;}
   try{mark('armor',e,o.fx??P.x,o.fz??P.z);}catch(_){}
   const m=P.eq?.weapon?.m||P.rig?.wm10;
   const id=/mace|flail|hammer|great|axe/.test(m)?'mass':/pierce|bow|spear/.test(m)||s.sk.a==='proj'?'point':'edge';
   if(play(id)){voiced.add(s);return true;}
   return false;
  },
  blocked(e,s,o){
   if(!valid(s,o,e)||!once(s,2))return false;
   play('ward');
   try{return mark('ward',e,o.fx??P.x,o.fz??P.z);}catch(_){return false;}
  },
  absorb(src,broken){
   if(MODE!=='play'||Z?.kind!=='dungeon'||!(+SET.impact>0))return 0;
   const id=broken?'shatter':'absorb',v=play(id);let visible=false;
   try{visible=mark(id,P,src?.x??P.x,src?.z??P.z);}catch(_){}
   return (v?1:0)|(visible?2:0);
  }
 };
})();
