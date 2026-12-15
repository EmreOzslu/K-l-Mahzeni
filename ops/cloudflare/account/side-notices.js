function createSideNotices({read,now,emit}){
 const queue=[];let owner=null,lastAction=-Infinity,lastBanner=-Infinity,overflow=0,next=0;
 function state(){
  const s=read();
  if(s.player!==owner){owner=s.player;queue.length=0;overflow=0;lastAction=-Infinity;}
  return s;
 }
 function active(s,t){
  if(s.mode!=='play'||!s.player||s.player.dead||s.panel||s.dialog||s.hidden||t-lastBanner<2300)return true;
  if(s.zone?.kind!=='dungeon')return false;
  if(t-lastAction<2200)return true;
  const p=s.player;
  return (s.zone.enemies||[]).some(e=>{
   if(!e||e.dead||!e.aggro||e.puppet)return false;
   const dx=e.x-p.x,dz=e.z-p.z;return dx*dx+dz*dz<=(e.boss?196:144);
  });
 }
 function shown(){lastBanner=now();}
 function action(p){if(p!==owner){owner=p;queue.length=0;overflow=0;}lastAction=now();}
 function post(title,detail){
  const s=state(),t=now();
  if(s.detailed||(!queue.length&&!overflow&&!active(s,t))){shown();emit(title,detail);return;}
  if(queue.some(q=>q[0]===title&&q[1]===detail))return;
  if(queue.length<6)queue.push([title,detail]);else overflow++;
 }
 function tick(){
  if(!queue.length&&!overflow)return;
  const t=now();if(t<next)return;next=t+200;
  const s=state();
  if((!queue.length&&!overflow)||active(s,t))return;
  shown();
  if(queue.length){emit(...queue.shift());return;}
  const n=overflow;overflow=0;emit(s.lang?'Görev güncellemeleri':'Quest updates',s.lang?
     n+' ek gelişme · Görevler sayfasına bak':n+' more updates · Check your quest log');
 }
 return {post,tick,shown,action};
}
const ashSideNotices=createSideNotices({
 read:()=>({player:P,zone:Z,mode:MODE,panel:!!PANEL,dialog:!!DLG?.on,hidden:document.hidden,
   detailed:SET.detailedHUDAsh===true,lang:T16(true,false)}),now:()=>performance.now(),emit:(...args)=>banner(...args)
});
{const prior=banner;banner=function(){ashSideNotices.shown();return prior.apply(this,arguments);};}
ON.add('hit',(e,s,d)=>{if(d>0&&!s?.cosm)ashSideNotices.action(P);},-100,'ash-side-hit');
ON.add('hurt',(d)=>{if(d>0)ashSideNotices.action(P);},-100,'ash-side-hurt');
XTICK.push(()=>ashSideNotices.tick());