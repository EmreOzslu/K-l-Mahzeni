/* 324 · Orijinal boş hamle dönüşü: Yarma'nın üçüncü hareketi gerçek bir
   hedefe veya kırılabilir nesneye değmezse, gardı ayrı bir pozdan alır.
   Yalnız çizim; temas zamanına, vuruş alanına, hasara ve sese yazmaz. */
const WHIFF324={
 Q:new WeakMap(),r:null,state:null,
 weights:{spine_01:[.26,.22],spine_02:[.35,.31],spine_03:[.42,.50],neck_01:[-.23,-.27],head:[-.35,-.37]},
 beats:[[0,0,0,0],[.23,.096,-.215,.119],[.47,.034,-.14,.078],[.73,-.055,.101,-.056],[1,0,0,0]],
 track(s){
  const p=P,r=p?.rig;
  if(!s||s.cosm||NET.cosm||s.sk!==SKILLS.s_yarma||s.combo!==2||(s.p?.hits||1)!==1||
     p?.cls!=='sovalye'||(!p.act||p.act==='rollstrike')||Z?.kind!=='dungeon'||!r)return;
  // Native preview/prop helpers can break the object before the last
  // contact callback. Remember candidates that were live at this input.
  const props=Z.brk?.filter(b=>!b.dead&&dist(b.x,b.z,p.x,p.z)<3.1+b.r);
  const q={r,p,z:Z,stamp:p.actStamp,at:null,miss:false,props};
  this.Q.set(s,q);this.r=r;this.state=q;
 },
 finish(s,h,n,x,z){
  const q=this.Q.get(s);if(!q||h||q.at!==null||q.p!==P||q.stamp!==P.actStamp||q.z!==Z)return;
  q.at=P.actT;
  // n counts selected live enemies, including a shield block. A breakable
  // touched by the native swing is also not an empty swing.
  const inArc=b=>dist(b.x,b.z,x,z)<b.r+1.2;
  q.miss=n===0&&!q.props?.some(inArc)&&!Z.brk?.some(b=>!b.dead&&inArc(b));
 },
 interpolate(t,v){
  const a=this.beats;
  let i=0;while(i<a.length-2&&t>a[i+1][0])i++;
  const x=a[i],y=a[i+1],w=ease180((t-x[0])/(y[0]-x[0]));
  for(let j=0;j<3;j++)v[j]=x[j+1]+(y[j+1]-x[j+1])*w;
 },
 render(r,K,p){
  if(r.whiff324)r.whiff324.on=false;
  const q=this.state;
  if(!q?.miss||r!==this.r||q.p!==p||p?.rig!==r||q.stamp!==p.actStamp||Z!==q.z||
     (r.wm10!=='sword'&&r.wm10!=='great')||(!p.act||p.act==='rollstrike')||MODE!=='play'||p.actSk!==SKILLS.s_yarma||
     p.dead||p.riding||p.hurt>0||p.roll>0||p.dashS||p.jump||p.leap||p.whirl||r.roll10||r.gm||p.ail?.frozen||
     !CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||CHG10.on)return;
  const a=Math.max(q.at,p.actContact07||q.at),span=Math.min(.36,p.actDur-a),elapsed=p.actT-a;
  if(!(elapsed>0&&elapsed<span&&span>.075))return;
  let S=r.whiff324;
  if(!S||S.K!==K)S=r.whiff324={K,v:new Float64Array(3),bones:K.bones.filter(b=>this.weights[b.n]).map(b=>[b.b,this.weights[b.n]])};
  S.on=true;this.interpolate(elapsed/span,S.v);
  const v=S.v,f=1-.42*ease180((p.moving||0)/2.65);
  for(const [b,w] of S.bones){b.rotateX(v[0]*w[0]*f);b.rotateY(v[1]*w[1]*f);b.rotateZ(v[2]*w[1]*f);}
 }
};
{const begin324=TEMAS272.begin,old324=applyBody180;
 TEMAS272.begin=function(s){const v=begin324.apply(this,arguments);WHIFF324.track(s);return v;};
 applyBody180=function(r,K,p=P){const v=old324.apply(this,arguments);if(r&&K?.bones&&p?.cls==='sovalye')WHIFF324.render(r,K,p);return v;};
}
