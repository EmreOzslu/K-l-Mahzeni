/* 965 · Sesin yönü. Gerçek düşman telegraph alanı oyuncuya artık temas
   ediyorsa ve çözüm yakınsa, mevcut uyarı ses bankasından sağ/sol ipucu.
   Tek ses, bir uyarı başına bir defa. Hiçbir telegraph, hasar, RNG, süre veya
   savaş değeri yazılmaz; sessiz/askıda bağlam ve düşük ses ayarı korunur. */
const YON965=(()=>{
 const enabled=!/[?&]s965=0(?:&|$)/.test(location.search);
 const on=()=>enabled&&SET.ses965!==false;
 const S={z:null,p:null,ctx:null,acc:0,next:-1,voice:null,seen:new WeakSet(),played:0,last:null};
 function volume(){const v=Number(SET.sfxVol??1);return Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;}
 function game(){
  return on()&&MODE==='play'&&P&&!P.dead&&Z?.kind==='dungeon'&&!PANEL&&!BOON_OPEN&&!NET.cosm&&!NET.tg&&
   !SHIP176.active&&!IN27.on&&SET.sound&&volume()>0&&audible10()&&AU.ctx?.state==='running'&&AU.m&&typeof AU.ctx.createStereoPanner==='function';
 }
 function valid(o,p){
  if(!o||o.own!=='e'||!['circle','ring','cone','line'].includes(o.shape)||!Number.isFinite(o.delay)||!Number.isFinite(o.t)||!(o.dmg>0)||!Number.isFinite(o.x+o.z)||o.src?.dead&&o.cancelOnDeath)return false;
  const rem=o.delay-o.t;if(rem<.055||rem>.68||!teleHits(o,p.x,p.z))return false;
  if(o.los545&&typeof KMYAR545!=='undefined'&&!KMYAR545.clearHit(o,p.x,p.z))return false;
  return true;
 }
 function choose(list,p){
  let best=null,score=Infinity;
  for(const o of list){
   if(S.seen.has(o)||!valid(o,p))continue;
   const src=o.src;
   const important=src&&(src.boss||src.lord)?0.10:src&&(src.rar>=2||src.elite||src.guard)?0.045:0;
   const damage=Math.min(.08,.08*o.dmg/Math.max(1,p.hp||1));
   const weight=o.delay-o.t-important-damage;
   if(weight<score){best=o;score=weight;}
  }
  return best;
 }
 function pan(o,p,axis){
  const src=o.src,ok=src&&Number.isFinite(src.x+src.z)&&!src.dead;
  let dx=(ok?src.x:o.x)-p.x,dz=(ok?src.z:o.z)-p.z,d=Math.hypot(dx,dz);
  if(d<.05){dx=o.x-p.x;dz=o.z-p.z;d=Math.hypot(dx,dz);}
  const v=(dx*axis[0]+dz*axis[2])/Math.max(1.5,d);
  return Number.isFinite(v)?Math.max(-.86,Math.min(.86,v*.86)):0;
 }
 function retire(v,stop=false){
  if(!v||v.done)return;v.done=true;if(S.voice===v)S.voice=null;v.src.onended=null;
  if(stop)try{v.src.stop();}catch(_){}
  try{v.src.disconnect();v.g.disconnect();v.panner.disconnect();}catch(_){}
 }
 function reset(){retire(S.voice,true);S.z=Z;S.p=P;S.ctx=AU.ctx;S.acc=0;S.next=-1;S.seen=new WeakSet();S.last=null;}
 function play(o){
  const c=AU.ctx,b=(SMP.field||[]).find(x=>x&&Number.isFinite(x.duration)&&x.duration>.065);
  if(!game()||S.voice||!b||c.currentTime<S.next)return false;
  let v=null;try{
   const t=c.currentTime,len=Math.min(.48,b.duration),src=c.createBufferSource(),g=c.createGain(),panner=c.createStereoPanner();
   v={src,g,panner,done:false};src.buffer=b;src.connect(g);g.connect(panner);panner.connect(AU.m);
   const x=pan(o,P,camera.matrixWorld.elements),vol=(typeof VOL10!=='undefined'&&VOL10.ok)?1:volume(),amp=.21*vol;
   panner.pan.value=x;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+.016);
   g.gain.setValueAtTime(amp,t+Math.max(.018,len-.075));g.gain.linearRampToValueAtTime(0,t+len);
   src.onended=()=>retire(v);S.voice=v;src.start(t,0,len);
   S.seen.add(o);S.next=t+.35;S.played++;S.last={pan:x,amp,remaining:o.delay-o.t,shape:o.shape};return true;
  }catch(_){retire(v,true);return false;}
 }
 function tick(dt){
  if(!enabled)return;
  if(S.z!==Z||S.p!==P||S.ctx!==AU.ctx)reset();
  if(!game()){if(S.voice)retire(S.voice,true);return;}
  if((S.acc+=dt)<.095)return;S.acc=0;
  if(S.voice||AU.ctx.currentTime<S.next||!Z.tele?.length)return;
  const o=choose(Z.tele,P);if(o)play(o);
 }
 XTICK.push(tick);
 const tr=(a,b)=>T16(a,b),previous=setHTML;
 setHTML=function(){
  return previous.apply(this,arguments)+(enabled?'<div class="li vol10" data-t14="ses"><span>'+tr('Yönlü tehlike sesi','Directional threat cue')+'<small style="display:block">'+tr('Yakın vuruş uyarısı · en çok tek ses','Imminent threat · one cue at a time')+'</small></span><button type="button" class="btn sm" data-yon965 aria-pressed="'+on()+'">'+(on()?tr('Açık','On'):tr('Kapalı','Off'))+'</button></div>':'');
 };
 document.addEventListener('click',e=>{
  const b=e.target?.closest?.('[data-yon965]');if(!b||PANEL!=='set')return;
  SET.ses965=!on();saveSet();b.setAttribute('aria-pressed',String(on()));b.textContent=on()?tr('Açık','On'):tr('Kapalı','Off');
  if(!on())retire(S.voice,true);
 });
 return {S,on,valid,choose,pan,play,tick,reset};
})();
