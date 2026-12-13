/* 329 · Kül Süpürgesi: açık gardda vuruşu omuzlar karşılar, bakış
   hedefe erken döner, gövde bir nefes daha tutup düzleşir. */
const SUPURGE329={
 W:{spine_01:[.18,.15,-.14],spine_02:[.36,.29,-.26],spine_03:[.51,.48,-.42],
    neck_01:[-.19,-.40,.19],head:[-.33,-.56,.26]},
 pulse(t,a,b,c,d){return ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));},
 mix(u,v){
  const follow=this.pulse(u,.17,.39,.52,.86),look=this.pulse(u,.38,.57,.69,1),returnW=this.pulse(u,.60,.79,.84,1);
  v[0]=.19*follow-.059*returnW;
  v[1]=-.27*follow+.066*returnW;
  v[2]=.127*follow;
  v[3]=.163*look;
 },
 apply(r,K,p){
  let S=K.supurge329;if(S)S.on=false;
  if(p?.rig!==r||p.cls!=='rahibe'||r.wm10!=='spear'||MODE!=='play'||Z?.kind!=='dungeon'||
    !p.act||p.act==='rollstrike'||p.actSk!==SKILLS.m_supurge||p.actContactStamp07!==p.actStamp||
    !CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||CHG10.on||
    p.dead||p.riding||p.hurt>0||p.roll>0||p.dashS||p.jump||p.leap||p.whirl||r.roll10||r.gm||p.ail?.frozen||
    r.vA&&r.vA.n!=='v_balyoz')return;
  const at=p.actContact07,elapsed=TEMAS272.phase(p)-at,span=Math.min(.35,p.actDur-at);
  if(!(at>0&&span>.10&&elapsed>span*.17&&elapsed<span))return;
  const stand=1-ease180(((p.moving||0)-.28)/1.38);
  if(stand<=0)return;
  if(!S)S=K.supurge329={on:false,v:new Float64Array(4),bones:K.bones.filter(e=>this.W[e.n]).map(e=>[e.b,this.W[e.n],e.n==='head'||e.n==='neck_01'])};
  S.on=true;this.mix(elapsed/span,S.v);
  const [x,y,z,look]=S.v;
  for(const [b,w,isLook] of S.bones){
   b.rotateX(x*w[0]*stand);b.rotateY((y*w[1]+(isLook?look:0))*stand);b.rotateZ(z*w[2]*stand);
  }
 }
};
{const prev329=applyBody180;applyBody180=function(r,K,p=P){
 const q=prev329.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='rahibe')SUPURGE329.apply(r,K,p);
 return q;
};}
