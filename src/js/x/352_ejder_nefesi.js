/* 352 · Ejder Nefesi, asa. Baş hedefi önce yakalar, omuzlar nefes
   toplamaya kapanır; göğüs salımı taşır, bakış açıkken asa geri oturur.
   Gerçek koni, ses, tutuş zinciri ve alt iskelet oynatılmaz. */
const NEFES352={
 W:{spine_01:[.24,.16,.13],spine_02:[.40,.34,.27],spine_03:[.55,.52,.38],
    neck_01:[-.21,-.35,-.23],head:[-.36,-.53,-.31]},
 curve(t,a,b,c,d){return ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));},
 pose(r,K,p){
  let S=K.nefes352;if(S)S.on=false;
  if(p?.rig!==r||p.cls!=='cadi'||r.wm10!=='staff'||MODE!=='play'||Z?.kind!=='dungeon'||
     !p.act||p.act==='rollstrike'||p.actSk!==SKILLS.c_ejder||p.actContactStamp07!==p.actStamp||
     !CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||CHG10.on||
     p.dead||p.riding||p.hurt>0||p.roll>0||p.dashS||p.jump||p.leap||p.whirl||r.roll10||r.gm||p.ail?.frozen)return;
  const at=p.actContact07,t=TEMAS272.phase(p),end=Math.min(p.actDur,at+.35);
  if(!(at>.04&&t>0&&t<end&&end>at+.10))return;
  const rel=t-at,post=end-at;
  const C=this.curve,load=C(t,0,at*.54,at*.73,at+.014),
   send=C(rel,-at*.29,.052,.105,post*.75),
   hold=C(rel,.066,post*.49,post*.62,post),
   look=C(t,0,at*.34,at+.060,at+post*.88);
  const w=1-.61*ease180(((p.moving||0)-.28)/1.77);
  const x=(-.235*load+.335*send-.104*hold)*w;
  const y=(.222*load-.232*send+.062*hold)*w;
  const z=(-.125*load+.142*send)*w;
  if(!S)S=K.nefes352={on:false,bones:K.bones.filter(e=>this.W[e.n]).map(e=>[e.b,this.W[e.n],e.n==='head'||e.n==='neck_01'])};
  S.on=true;
  for(const [b,k,head] of S.bones){
   b.rotateX(x*k[0]-(head?.081*look*w:0));b.rotateY(y*k[1]);b.rotateZ(z*k[2]);
  }
 }
};
{const before352=applyBody180;applyBody180=function(r,K,p=P){
 const out=before352.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='cadi')NEFES352.pose(r,K,p);
 return out;
};}
