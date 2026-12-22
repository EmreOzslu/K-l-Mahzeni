/* 341 · Hızlı Ok: yay alçaktan kalkar, gövde karşı açılır ve çekiş
   görülür. Ayak, kamera, atış kuyruğu ve hasar başlı başına aynıdır. */
const BOW341={
 ok(r,p){
  return p?.rig===r&&p.cls==='avci'&&p.actSk===SKILLS.a_hizli&&r.wm10==='bow'&&
   Z?.kind==='dungeon'&&MODE==='play'&&p.act&&p.act!=='rollstrike'&&p.actContactStamp07===p.actStamp&&p.actContact07>0&&
   p.actDur>p.actContact07&&!p.dead&&!p.hurt&&!p.roll&&!p.dashS&&!p.leap&&!p.riding&&!p.jump&&!p.whirl&&
   !p.ail?.frozen&&!SET.nf12&&SET.motion180!==false&&!KOR182.reduce.matches;
 },
 profile(t,c,out){
  const u=t/Math.max(.04,c),v=(t-c)/Math.max(.08,1-c);
  const lift=ease180(u/.56),span=ease180((u-.12)/.55),pull=ease180((u-.16)/.77);
  const loose=ease180(v/.10)*(1-ease180((v-.17)/.47));
  const keep=1-ease180((v-.11)/.70);
  const cord=t<c?1:1-ease180(v/.035);
  out[0]=lift;out[1]=span;out[2]=pull;out[3]=loose;out[4]=keep;out[5]=cord;
 },
 pose(r,K,p){
  if(K.bow341)K.bow341.on=false;
  if(!this.ok(r,p)||!CLS17.on||!enabled173()||CHG10.on)return;
  const t=TEMAS272.phase(p)/p.actDur,c=impact180(p);
  if(!(t>0&&t<1))return;
  const S=K.bow341||(K.bow341={v:new Float64Array(6),on:false,bones:K.bones.filter(o=>
   ['spine_01','spine_02','spine_03','neck_01','head'].includes(o.n))});
  this.profile(t,c,S.v);
  const [lift,span,pull,loose,keep]=S.v,pitch=(.08*lift-.19*pull+.077*loose)*keep;
  const twist=(.24*pull-.087*loose)*keep,tilt=(.097*span-.043*loose)*keep;
  const moving=1-.38*ease180(((p.moving||0)-.28)/2.75);
  S.on=true;
  for(const {b,n}of S.bones){
   const w=n==='spine_01'?.18:n==='spine_02'?.31:n==='spine_03'?.54:n==='neck_01'?-.40:-.52;
   b.rotateX(pitch*w*moving);b.rotateY(twist*w*moving);b.rotateZ(tilt*w*moving);
  }
 }
};
{const old=applyBody180;applyBody180=function(r,K,p=P){
 const q=old.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='avci')BOW341.pose(r,K,p);
 return q;
};}

// The live basic combat mask uses c17_avci_*; let the procedural
// fallback recognize it as well without making other classes or rolls draw.
{const base=shootAct10;shootAct10=function(a){
 return base.apply(this,arguments)||(/^c17_avci_/.test(a||'')&&BOW341.ok(P?.rig,P));
};}
