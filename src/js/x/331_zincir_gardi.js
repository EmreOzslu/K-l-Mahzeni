/* 331 · Zincir Zırh: sol taraf önce kapanır, gövde ağırlığı alır,
   baş erken dengelenir. Sadece dururken ve gerçek zırh etkisi başladıysa. */
const GARD331={
 W:{spine_01:[.20,-.16,.11],spine_02:[.33,-.31,.21],spine_03:[.49,-.57,.31],
    neck_01:[-.22,.42,-.19],head:[-.29,.58,-.27],
    upperarm_l:[-.16,.29,.44],lowerarm_l:[-.18,-.16,.21]},
 pulse(t,a,b,c,d){return ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));},
 profile(t,v){
  const close=this.pulse(t,.07,.26,.44,.69),set=this.pulse(t,.15,.36,.60,.90),rise=this.pulse(t,.57,.71,.79,1);
  v[0]=.251*set-.054*rise;v[1]=.218*set-.064*rise;v[2]=.184*set-.035*rise;v[3]=.251*close;
 },
 apply(r,K,p){
  let S=K.gard331;if(S)S.on=false;
  if(p?.rig!==r||p.cls!=='bekci'||r.wm10!=='flail'||MODE!=='play'||Z?.kind!=='dungeon'||
    !p.act||p.act==='rollstrike'||p.actSk!==SKILLS.z_zirh||p.actContactStamp07!==p.actStamp||
    !(p.buff?.demir>0)||!(p.actDur>.12)||!CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||
    KOR182.reduce.matches||CHG10.on||p.dead||p.riding||p.hurt>0||p.roll>0||p.dashS||p.jump||
    p.leap||p.whirl||r.roll10||r.gm||p.ail?.frozen)return;
  const t=TEMAS272.phase(p)/p.actDur,stand=1-ease180(((p.moving||0)-.30)/1.28);
  if(!(t>.07&&t<1&&stand>0))return;
  if(!S)S=K.gard331={on:false,v:new Float64Array(4),bones:K.bones.filter(e=>this.W[e.n]).map(e=>[e.b,this.W[e.n],e.n.endsWith('_l')])};
  S.on=true;this.profile(t,S.v);
  const [x,y,z,l]=S.v;
  for(const [b,w,arm] of S.bones){
   b.rotateX((arm?l:x)*w[0]*stand);b.rotateY((arm?l:y)*w[1]*stand);b.rotateZ((arm?l:z)*w[2]*stand);
  }
 }
};
{const prev331=applyBody180;applyBody180=function(r,K,p=P){
 const q=prev331.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='bekci')GARD331.apply(r,K,p);
 return q;
};}
