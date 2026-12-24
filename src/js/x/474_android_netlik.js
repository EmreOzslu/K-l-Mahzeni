/* 474 · Android otomatik netlik: tam ekran keskinleştirme yerine doğrudan MSAA ve kare hızına uyarlanan piksel bütçesi. */
const AND474={step:2,bad:0,good:0,hold:0,wait:12000,up:0,budget:[3.3e6,2.8e6,2.4e6,2.05e6,1.68e6,1.36e6]};
function auto474(){return autoAndroid132()&&mode132()==='oto'&&!SET.bat&&!SET.bat14;}
function dpr474(step,w,h,dpr){
 return Math.min(dpr,3,Math.sqrt(AND474.budget[step]/Math.max(1,w*h)));
}
if(autoAndroid132()){
 // Pil, açık Ultra/Dengeli ve alternatif WebGL bağlamı eski yollarında kalır.
 {const o=dprBase10;dprBase10=function(){
  return auto474()?dpr474(AND474.step,innerWidth,innerHeight,devicePixelRatio||1):o.apply(this,arguments);
 };}
 {const o=on138;on138=function(){
  // Mobil CAS'ın ara hedefinde MSAA yok; doğrudan çizim tarayıcının AA tercihini kullanır.
  return !auto474()&&o.apply(this,arguments);
 };}
 {const o=netOn31;netOn31=function(){return mode132()!=='oto'&&o.apply(this,arguments);};}
 function tick474(now,fps,goal){
  if(now<AND474.hold)return 0;
  const step=AND474.step,d=devicePixelRatio||1;
  // Düşük/kararsız rAF'lerde kaliteyi yükseltme. Tek yavaş örnek düşüş sayılmaz.
  if(fps<(goal>65?goal*.94:56.5)){
   AND474.good=0;
   if(++AND474.bad<2||step===AND474.budget.length-1)return 0;
   const w=innerWidth,h=innerHeight,limit=dpr474(step,w,h,d)-.01;
   let n=step+1;
   while(n<AND474.budget.length&&dpr474(n,w,h,d)>=limit)n++;
   if(n>=AND474.budget.length)return 0;
   if(AND474.up&&now-AND474.up<20000)AND474.wait=Math.min(60000,AND474.wait*2);
   AND474.step=n;AND474.bad=0;AND474.hold=now+720;return -1;
  }
  AND474.bad=0;
  if(!step||FGOV.lv>0||fps<(goal>65?goal*.98:59)){AND474.good=0;return 0;}
  if(++AND474.good*400<AND474.wait)return 0;
  AND474.step--;AND474.good=0;AND474.up=now;AND474.hold=now+2400;return 1;
 }
 setInterval(()=>{
  if(!auto474()||MODE!=='play'||document.hidden||(typeof wake10!=='undefined'&&wake10.native)||GFX69.lost||performance.now()<FGOV.grace){
   AND474.bad=AND474.good=0;return;
  }
  const now=performance.now(),hz=FGOV.hz||60,change=tick474(now,1000/FGOV.ema*(hz<59?60/hz:1),hz);
  if(change){
   if(change<0&&hz>65)HZ64.low=0; // Gerçek bir bütçe adımına kısa ölçüm fırsatı; son kademede 64_hz emniyeti çalışır.
   queueQuality69();
  }
 },400);
 try{fgApply();}catch(_){}
}
