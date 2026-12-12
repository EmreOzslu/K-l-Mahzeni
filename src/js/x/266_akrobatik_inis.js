/* 266 · Geri sıçrama ve yansıma adımı: görünür sıkışma, havada taşıma, iniş.
   Giriş, dokunulmazlık, gerçek hareket ve temas aynı kalır. */
const ACRO281=(()=>{
 const types={a_geri:[.33,.16,-.23,.16],b_takla:[.24,-.08,-.16,.085],y_ayna:[.18,.26,.15,.23]};
 const tmp=new WeakMap();
 function undo(r){
  const q=r&&tmp.get(r);if(!q?.on)return;q.on=false;
  q.ch.quaternion.copy(q.c);q.hd.quaternion.copy(q.h);
 }
 function phase(t){
  t=unit180(t);
  return [Math.sin(t*Math.PI)**2,ease180((t-.59)/.20)*(1-ease180((t-.82)/.18))];
 }
 function apply(r,p){
  const pair=types[p?.actSk?.key];
  if(!r?.chest||!r.head||!pair||MODE!=='play'||Z?.kind!=='dungeon'||!p.act||p.leap||p.roll>0||p.dead||p.riding||
     p.hurt>.26||SET.nf12||KOR182.reduce.matches||SET.motion180===false)return 0;
  const blink=p.actSk.key==='y_ayna';
  if(!blink&&!p.dashS?.back)return 0;
  const t=blink?p.actT/Math.min(.31,p.actDur||.31):1-p.dashS.t/.24;
  if(t<=0||t>=1)return 0;
  const [air,catchW]=phase(t),[lift,pitch,turn,lean]=pair;
  let q=tmp.get(r);
  if(!q){q={ch:r.chest,hd:r.head,c:r.chest.quaternion.clone(),h:r.head.quaternion.clone(),on:false};tmp.set(r,q);}
  q.on=true;q.c.copy(r.chest.quaternion);q.h.copy(r.head.quaternion);
  const a=r.chest.rotation,h=r.head.rotation;
  a.x+=pitch*air+.13*catchW;a.y+=turn*air;a.z-=lean*air;
  h.x-=(pitch*air+.13*catchW)*.68;h.y-=turn*air*.66;h.z+=lean*air*.78;
  return lift*air;
 }
 return {undo,apply,phase};
})();
