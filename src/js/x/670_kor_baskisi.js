/* 670 · Hostile PvE impact +35%; no change to drops, HP pools, warning windows or save schema. */
const KOR670=(()=>{
 const factor=1.35;
 function eligible(z,src,d,kind){
  if(!(d>0)||!Number.isFinite(d)||!z||(z.kind!=='dungeon'&&z.kind!=='map')||z.pvp||z.train||z.tutorial||z.practice)return false;
  if(src&&(src===P||src.ally||src.friendly||src.pvp!=null||src.nineFirst&&!z.nineWon))return false;
  // Source-less environmental AoE is an existing hostile hazard path; do not touch self-costs.
  return kind==='aoe'||!!(src&&(src.d||src.net)&&(kind==='attack'||kind==='proj'));
 }
 function damage(d,src,el,kind){if(eligible(Z,src,d,kind))return d*factor;}
 function taper(l){
  if(!(l>.15))return 0;
  const u=Math.min(1,(l-.15)/.2);
  return u*(2-u);
 }
 // The movement integrator already applies a .15 cutoff. Smooth *speed* here
 // rather than moving that shared cutoff or adding another pointer listener.
 const speed=mSpeed;
 mSpeed=function(){
  const speed0=speed.apply(this,arguments);
  if(MODE!=='play'||(!INP.pad&&!INP.joy))return speed0;
  const x=INP.mv.x,z=INP.mv.z,mag2=x*x+z*z;
  return mag2>=.35*.35||mag2===0?speed0:speed0*taper(Math.sqrt(mag2));
 };
 ON.add('hurt',damage,350,'kor670-pve');
 const prompts=[
  ['İlk nöbetçinin hamlesini bekle; ıskaladığında karşılık ver.','Wait for the first guard to commit; strike when it misses.'],
  ['Ana yol açık. Bir yan mühür bulursan girmeden önce ödülüne ve riskine bak.','The main route is open. If you find a side seal, read its reward and risk before entering.'],
  ['Okçuyu görürsen önce görüş hattını kır; peşindekini köşene çek.','Break line of sight with any archer, then draw the pursuer around your corner.'],
  ['Alanı kapatan düşmana dikkat et; ayağının altı işaretlenirse güvenli zemine dön.','Watch for area control; if the floor is marked, step back onto safe ground.'],
  ['Dönüş noktasını açmak için mahzeni tamamla; varmak yetmez.','Clear this floor to unlock the checkpoint; arriving is not enough.']
 ];
 const seen=new WeakMap();
 ON.add('floor',n=>{
  if(!P||P.dead||!Z||Z.floor!==n||Z.act!==0||!realFloor(Z)||!(n>=1&&n<=5)||NET.on||NET.cosm||P.lvl>12||SET.tut25===false)return;
  const bits=seen.get(P)||0,bit=1<<(n-1);
  if(bits&bit)return;
  seen.set(P,bits|bit);
  msg(T16(...prompts[n-1]));
 },-670,'kor670-route');
 return {eligible,damage,taper,factor};
})();
