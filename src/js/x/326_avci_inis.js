/* 326 · Geri Takla Atışı tamamlanınca omurga sırayla yük alır ve
   baş erken toparlanır. Mevcut iniş ayağı, oklar ve hareket saati korunur. */
const INIS326={
 W:{spine_01:[.24,-.10,.13],spine_02:[.37,-.18,.28],spine_03:[.47,-.23,.38],neck_01:[-.28,.16,-.26],head:[-.36,.23,-.34]},
 pulse(t,a,b,c,d){return ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));},
 curve(t,v){
  const brace=this.pulse(t,0,.057,.078,.154),release=this.pulse(t,.067,.128,.153,.229);
  v[0]=.269*brace-.092*release;v[1]=.245*brace-.124*release;v[2]=.208*brace-.089*release;
 },
 render(r,K,p,stamp){
  let S=K.inis326;if(S)S.on=false;
  if(p?.rig!==r||p.cls!=='avci'||r.wm10!=='bow'||MODE!=='play'||Z?.kind!=='dungeon'||
    !CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||CHG10.on||
    !p.act||p.act==='rollstrike'||p.actSk!==SKILLS.a_geri||p.dead||p.riding||p.hurt>0||p.roll>0||
    p.jump||p.leap||p.whirl||r.roll10||r.gm||p.ail?.frozen||r.vA&&r.vA.n!=='v_atilma'){
    if(S){S.close=false;S.landed=null;}return;
  }
  if(!S)S=K.inis326={on:false,v:new Float64Array(3),bones:K.bones.filter(e=>this.W[e.n]).map(e=>[e.b,this.W[e.n]])};
  if(S.zone!==Z||S.serial!==p.actStamp){S.zone=Z;S.serial=p.actStamp;S.close=false;S.landed=null;}
  const d=p.dashS;
  if(d){S.close=!!(d.back&&d.s?.sk===p.actSk&&d.t>0&&d.t<.068);S.landed=null;return;}
  if(!S.close)return;
  if(S.landed===null)S.landed=stamp;
  const t=(stamp-S.landed)*.001;
  if(t>=.229){S.close=false;return;}
  const rest=1-ease180(((p.moving||0)-.26)/1.36);
  if(!(rest>0&&t>0))return;
  S.on=true;this.curve(t,S.v);
  for(const [b,w] of S.bones){b.rotateX(S.v[0]*w[0]*rest);b.rotateY(S.v[1]*w[1]*rest);b.rotateZ(S.v[2]*w[2]*rest);}
 }
};
{const old326=applyBody180;applyBody180=function(r,K,p=P,stamp=last){
 const result=old326.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='avci')INIS326.render(r,K,p,stamp);
 return result;
};}
