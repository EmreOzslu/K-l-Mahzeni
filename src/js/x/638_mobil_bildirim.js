/* 638 · Rutin mobil bildirim kuyruğu, bilinmeyen/önemli mesajlar anında. Kare döngüsüne girmez. */
const NOTICE638=(()=>{
 const queue=new Map(),seen=new WeakMap(),max=3,ttl=18000,pace=2200;
 const repeated=new Set(['Çanta dolu','Inventory full','Ruh yetmiyor','Not enough spirit','Altın yetmiyor','Not enough gold','Savaşta binilmez','Cannot mount in combat']);
 const rawBanner=banner,rawMsg=msg,brief={brief638:true};
 let timer=0,hold=0;
 const enabled=()=>MODE==='play'&&document.body.classList.contains('hud-mob')&&SET.ntf!==2;
 function same(e){return e.zone===Z&&e.owner===P;}
 function blocked(){
  const b=document.body;
  if(document.hidden||PANEL||P?.dead||b.classList.contains('cbt67')||b.classList.contains('cin27')||b.classList.contains('shipTake176')||b.classList.contains('pnlo10')||document.querySelector('#rcO:not(.hide)'))return true;
  if(Z?.kind==='town'||!P)return false;
  // Use proximity even when the user disables visual HUD fade. Only checked when a routine notice is pending.
  return (Z?.enemies||[]).some(e=>!e.dead&&!e.ally&&!e.dummy&&Math.abs(e.x-P.x)<9&&Math.abs(e.z-P.z)<9);
 }
 function schedule(ms){if(timer)return;timer=setTimeout(()=>{timer=0;drain();},ms);}
 function drain(){
  if(MODE!=='play'||P?.dead||!enabled()){queue.clear();return;}
  const now=performance.now();
  for(const [k,e] of queue)if(now-e.at>=ttl||!same(e))queue.delete(k);
  if(!queue.size)return;
  if(blocked()||now<hold||Q142.A||Q142.q.length){schedule(350);return;}
  const [k,e]=queue.entries().next().value;queue.delete(k);
  rawBanner(e.title,e.body,brief);hold=now+pace;
  if(queue.size)schedule(pace);
 }
 function routine(k,title,body){
  if(!enabled())return rawBanner(title,body);
  if(!P||P.dead)return;
  queue.set(k,{title,body,at:performance.now(),zone:Z,owner:P});
  if(queue.size>max)queue.delete(queue.keys().next().value);
  drain();
 }
 banner=function(){
  // Untagged is immediate by default: warnings and rewards are never downgraded.
  const r=rawBanner.apply(this,arguments);
  if(enabled())hold=performance.now()+pace;
  return r;
 };
 msg=function(h){
  if(!enabled()||!repeated.has(h)||!Z||!P)return rawMsg.apply(this,arguments);
  let zoneSeen=seen.get(Z);if(!zoneSeen)seen.set(Z,zoneSeen=new WeakMap());
  let time=zoneSeen.get(P);if(!time)zoneSeen.set(P,time=new Map());
  const now=performance.now(),last=time.get(h);
  if(last!==undefined&&now-last<1400)return;
  time.set(h,now);
  return rawMsg.apply(this,arguments);
 };
 return {routine};
})();
