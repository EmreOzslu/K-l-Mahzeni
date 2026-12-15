/* One WebAudio context and mixer; pending browser promises cannot lock the next foreground. */
const wake10={page:false,native:false,ctx:null,listener:null,want:null,job:null,retry:0,attempts:0,touchAt:-Infinity};
const ashAudioIntervals=[180,360,760,1400,2600];
function audible10(){
 return !!SET.sound&&!document.hidden&&!wake10.page&&!wake10.native&&
  (NET.on||!landscapeBlock87());
}
function auWake(gesture){
 const c=AU.ctx,s=wake10;
 if(s.ctx!==c){
  if(s.retry){clearTimeout(s.retry);s.retry=0;}
  s.ctx?.removeEventListener?.('statechange',s.listener);
  s.ctx=c;s.listener=null;s.want=null;s.job=null;s.attempts=0;s.touchAt=-Infinity;
  if(c&&c.state!=='closed'&&c.addEventListener){
   s.listener=()=>{if(AU.ctx===c&&s.ctx===c)auWake();};
   c.addEventListener('statechange',s.listener);
  }
 }
 if(!c||c.state==='closed'||!AU.gate)return;
 const want=audible10(),run=c.state==='running',gain=AU.gate.gain,now=performance.now();
 const trusted=gesture===true&&now-s.touchAt>120;
 const clearRetry=()=>{if(s.retry){clearTimeout(s.retry);s.retry=0;}};
 if(s.want!==want){
  clearRetry();s.want=want;s.job=null;s.attempts=0;s.touchAt=-Infinity;
 }
 if(!want||!run){if(gain.value!==0)gain.value=0;}
 if(want&&run){
  clearRetry();s.job=null;s.attempts=0;
  if(gain.value!==1){try{dmusSync();}catch(_){}gain.value=1;}
  return;
 }
 if(!want){
  if(!run||s.job)return;
  const job=s.job={kind:'suspend'};
  const done=()=>{if(AU.ctx!==c)return;if(s.job===job)s.job=null;if(audible10())auWake();};
  try{Promise.resolve(c.suspend()).then(done,done);}catch(_){done();}
  return;
 }
 if(trusted){
  s.touchAt=now;clearRetry();s.job=null;s.attempts=0;
 }
 if(s.job||s.retry||s.attempts>=ashAudioIntervals.length)return;
 const job=s.job={kind:'resume'};
 const ms=ashAudioIntervals[s.attempts++];
 s.retry=setTimeout(()=>{
  s.retry=0;if(s.job===job)s.job=null;
  if(AU.ctx===c)auWake();
 },ms);
 const done=()=>{
  if(AU.ctx!==c)return;
  if(c.state==='running'||!audible10())auWake();
 };
 try{Promise.resolve(c.resume()).then(done,done);}catch(_){done();}
}
document.addEventListener('visibilitychange',()=>{auWake();if(document.hidden)save();});
addEventListener('pagehide',()=>{wake10.page=true;auWake();save();});
addEventListener('pageshow',()=>{wake10.page=false;auWake();});
addEventListener('focus',()=>auWake());
for(const name of ['pointerdown','pointerup','touchend','keydown','click']){
 addEventListener(name,e=>{
  if(e.isTrusted&&!e.repeat&&!(name==='pointerdown'&&e.pointerType==='touch'))auWake(true);
 },{capture:true,passive:true});
}
