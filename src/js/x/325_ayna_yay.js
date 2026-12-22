/* 325 · Duran Ayna Dansçısı'nın Ay Yayı dönüşü: önce gövde ve
   bir kol kapanır; diğer kol hareketi tamamlayıp garda gelir.
   Üç merminin çıkışı ile alt iskelete dokunulmaz. */
const AYNA325={
 weights:{
  spine_01:[.27,.16,.15],spine_02:[.39,.26,.23],spine_03:[.54,.48,.42],head:[-.24,-.34,-.33],
  upperarm_r:[.74,.40,-.43],lowerarm_r:[.70,-.10,.31],
  upperarm_l:[-.46,-.28,.36],lowerarm_l:[-.68,.15,-.23]
 },
 pulse(t,a,b,c,d){return ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));},
 accents(t,out){
  const catchW=this.pulse(t,0,.28,.37,.74),flick=this.pulse(t,.13,.50,.59,1);
  out[0]=.181*catchW-.045*flick;
  out[1]=-.238*catchW+.101*flick;
  out[2]=.158*catchW-.056*flick;
  out[3]=.193*catchW;
  out[4]=.266*flick;
 },
 render(r,K,p){
  if(r.yay325)r.yay325.on=false;
  if(p?.rig!==r||p.cls!=='dansci'||r.wm10!=='blades'||MODE!=='play'||Z?.kind!=='dungeon'||
     !p.act||p.act==='rollstrike'||p.actSk!==SKILLS.y_yay||p.actContactStamp07!==p.actStamp||
     !CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||CHG10.on||
     p.dead||p.riding||p.hurt>0||p.roll>0||p.dashS||p.jump||p.leap||p.whirl||r.roll10||r.gm||p.ail?.frozen||
     r.vA&&r.vA.n!=='v_firlat')return;
  const at=p.actContact07,span=Math.min(.33,p.actDur-at),elapsed=TEMAS272.phase(p)-at;
  if(!(at>0&&span>.08&&elapsed>1e-5&&elapsed<span))return;
  const stationary=1-ease180(((p.moving||0)-.32)/1.28);
  if(stationary<=0)return;
  let S=r.yay325;
  if(!S||S.K!==K)S=r.yay325={K,v:new Float64Array(5),bones:K.bones.filter(e=>this.weights[e.n]).map(e=>[e.b,this.weights[e.n],e.n.endsWith('_r')?3:e.n.endsWith('_l')?4:0])};
  S.on=true;this.accents(elapsed/span,S.v);
  const v=S.v;
  for(const [b,w,arm] of S.bones){
   if(!arm){b.rotateX(v[0]*w[0]*stationary);b.rotateY(v[1]*w[1]*stationary);b.rotateZ(v[2]*w[2]*stationary);}
   else{const f=v[arm]*stationary;b.rotateX(f*w[0]);b.rotateY(f*w[1]);b.rotateZ(f*w[2]);}
  }
 }
};
{const old325=applyBody180;applyBody180=function(r,K,p=P){
 const result=old325.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='dansci')AYNA325.render(r,K,p);
 return result;
};}
