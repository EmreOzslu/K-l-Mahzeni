/* D2–4. 738 owns local narration, 965 owns spatial alerts. No remote speech. */
const DINLE1071=(()=>{
 const S={speaker:null,until:0,voice:null,duck:0},tr=T16;
 // Measured integrated LUFS, 48 kHz stereo, with 736's layer gains.
 const levels={mahzen:[-31.3,-31.9,-29.3],buz:[-32.7,-33.1,-30.3],bahce:[-32.5,-32.1,-29.1],kor:[-34.2,-33.5,-29.5],bosluk:[-35.4,-34.8,-31.2],vorh:[-26.9],muhafiz:[-27.3],lord:[-26.9],eski:[-30.6]};
 const last=new WeakMap();
 function level(k,stage){
  const a=levels[k],i=stage==='combat'?2:stage==='tension'?1:0;
  if(!a||stage==='off')return 1;
  const target=a.length===1?-29.5:[-32,-31.5,-30][i];
  return 10**(clamp(target-(a[i]??a[0]),-3,3)/20);
 }
 function music(src,stage,c){
  if(!src?.m||src.retired||src.m.context!==c)return;
  const v=level(src.k,stage)*.5;
  if(last.get(src.m)===v)return;
  const p=src.m.gain,at=Math.max(c.currentTime,src.t0||0);
  if(!last.has(src.m))p.setValueAtTime(v,at);
  else p.setTargetAtTime(v,at,v<p.value ? .18 : .52);
  last.set(src.m,v);
 }
 let timer=0;
 function update(dt){
  const c=AU.ctx;if(!c||c.state!=='running')return;
  const incoming=YON965.S.voice;
  if(incoming&&incoming!==S.voice&&!incoming.done&&YON965.on()){
   S.voice=incoming;S.until=c.currentTime+.46;
  }
  timer+=dt;if(timer<.1)return;timer=0;
  const m=MUZ736.S;
  if(m.cur&&m.st!=='off')music(m.cur,m.st==='boss'?'combat':m.st,c);
  if(m.boss&&m.st==='boss')music(m.boss,'boss',c);
 }
 function attenuation(key){
  if(!S.voice||S.voice.done||!YON965.on()||!AU.ctx||AU.ctx.currentTime>S.until)return 1;
  const p=MIX592.pri(key);
  return p>=2||key==='field'?1:p===0 ? .22 : .46;
 }
 if(!acik710(1071))return {S,level};
 const sample=playS;
 playS=function(k,v){
  const a=attenuation(k);
  if(a<1&&typeof v==='number'){arguments[1]=v*a;S.duck++;}
  return sample.apply(this,arguments);
 };
 const old=dlgNext;
 dlgNext=function(){
  const line=DLG.q[0],r=old.apply(this,arguments);
  S.speaker=null;
  if(!line||line.vo||!DLG.on||!SET.oku738||!DIL738.ses||!HIK722.N)return r;
  const who=Object.keys(HIK722.N).find(k=>HIK722.N[k]===line.n);
  if(!who)return r;
  const dlg=document.getElementById('dlg');
  if(!dlg||!DIL738.ses())return r;
  const label=tr('Tekrar dinle','Replay line');
  const replay=document.createElement('button');
  replay.className='hear1071';replay.type='button';replay.textContent='↻ '+label;
  function watch(){
   const u=DIL738.S.u;
   S.speaker=u;
   if(u)S.untilLine=performance.now()+Math.min(32000,4000+line.l.length*135);
  }
  replay.onclick=e=>{
   e.stopPropagation();
   if(SET.sound&&SET.oku738&&DIL738.oku(line.n,line.l)){DLG.t=Math.max(3.5,line.l.length*.075+1);watch();}
  };
  dlg.append(replay);watch();
  return r;
 };
 function hold(){
  if(!S.speaker)return;
  if(!DLG.on||!SET.sound||!SET.oku738||document.hidden||performance.now()>S.untilLine||S.speaker!==DIL738.S.u){
   if(DIL738.S.u===S.speaker)DIL738.sus();
   S.speaker=null;return;
  }
  DLG.t=Math.max(DLG.t,.8);
 }
 XTICK.push(dt=>{hold();update(dt)});
 document.addEventListener('visibilitychange',hold);
 return {S,levels,level,attenuation,update,hold};
})();
