/* 328 · Buz Halkası alçak ve hızlı; Mutlak Sıfır kırık kristal taç.
   Her biri tek, paylaşılmış geometri. Hasar alanı ve saati ARCH'ta kalır. */
const ICE328={
 G:[],
 W:{spine_01:[.25,.12],spine_02:[.33,.25],spine_03:[.47,.37],head:[-.31,-.34],neck_01:[-.23,-.25]},
 kind(sk){return sk===SKILLS.c_buzhalka?1:sk===SKILLS.c_sifir?2:0;},
 pick(s,voiced){return voiced&&Z?.kind==='dungeon'&&!s?.cosm?this.kind(s?.sk):0;},
 profile(k,t,v){
  const u=Math.max(0,Math.min(1,t)),big=k===2;
  v[0]=(big?.24:.18)+(big?.76:.82)*(1-(1-Math.min(1,u*(big?1.46:1.88)))**2);
  v[1]=(big?.18:.27)+(big?.82:.73)*ease180(u/(big?.23:.137))*(1-.67*ease180((u-.45)/.55));
  v[2]=(big?.79:.68)*ease180(u/(big?.16:.11))*(1-ease180((u-(big?.41:.35))/(big?.59:.65)));
 },
 geom(k){
  if(this.G[k])return this.G[k];
  const big=k===2,n=big?13:9,p=[],c=[];
  const lo=new THREE.Color(big?0x2a5e86:0x326d8d),mid=new THREE.Color(big?0x7cbde7:0x74b2cb),hi=new THREE.Color(big?0xcceeff:0xbbebf4);
  const v=(a,r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r];
  const tri=(a,b,d,A,B,C)=>{p.push(...a,...b,...d);for(const x of [A,B,C])c.push(x.r,x.g,x.b);};
  for(let i=0;i<n;i++){
   const a=2*Math.PI*i/n,da=Math.PI/n,h=(big?.92:.28)*(i%4===1?1:.45+(i%3)*.14);
   const l=v(a-da*.83,.97,.04),r=v(a+da*.82,1,.025),tip=v(a+da*.12,.94,h);
   const inner=v(a-da*.10,big?.74:.68,.025),spine=v(a+da*.30,.86,h*.40);
   tri(l,inner,tip,mid,lo,hi);tri(inner,spine,tip,lo,mid,hi);tri(spine,r,tip,mid,mid,hi);
   if(big){
    const tip2=v(a-da*.49,.89,h*.64),inner2=v(a-da*.61,.66,.038);
    tri(l,inner2,tip2,mid,lo,hi);tri(inner2,inner,tip2,lo,mid,hi);
   }
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
  return (this.G[k]=g);
 },
 draw(k,x,z,r){
  if(SET.nf12||KOR182.reduce.matches||fxl.length>60){ringFx(x,z,k===2?0xc6e5ff:0x7faac7,.42,r,k===2?.39:.28,.062,.53);return;}
  const m=new THREE.Mesh(this.geom(k),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:0,depthWrite:false}));
  m.name=k===2?'mutlak-sifir328':'buz-halkasi328';m.position.set(x,.035,z);m.rotation.y=(x*.153+z*.217)%6.2832;
  const v=new Float64Array(3);
  const tick=(o,t)=>{ICE328.profile(k,t,v);o.scale.set(v[0]*r,v[1],v[0]*r);m.material.opacity=v[2]*(LOW?.87:1);};
  tick(m,0);addFx(m,k===2?.53:.33,tick);
 },
 pulse(t,a,b,c,d){return ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));},
 pose(r,K,p){
  if(K.ice328)K.ice328.on=false;
  if(p?.rig!==r||p.cls!=='cadi'||MODE!=='play'||Z?.kind!=='dungeon'||!p.act||p.act==='rollstrike'||
   !CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||CHG10.on||
   p.dead||p.riding||p.hurt>0||p.roll>0||p.jump||p.leap||p.whirl||p.dashS||p.ail?.frozen||r.roll10||r.gm||
   r.vA&&r.vA.n!=='v_dokuma'&&r.vA.n!=='v_kasirga'||p.actContactStamp07!==p.actStamp||!(p.actContact07>0)||!(p.actDur>p.actContact07))return;
  const k=this.kind(p.actSk);if(!k)return;
  const at=p.actContact07,t=TEMAS272.phase(p)-at,big=k===2,end=Math.min(big?.36:.25,p.actDur-at);
  if(!(t>-at&&t<end&&end>.09))return;
  const load=this.pulse(t,-at,-at*.5,-at*.25,0),burst=this.pulse(t,-at*.12,big?.061:.026,big?.117:.056,end);
  const amp=1-.54*ease180(((p.moving||0)-.22)/2.4),pitch=(big?.255:.104)*load-(big?.286:.137)*burst,yaw=(big?.059:.14)*(load-burst);
  let S=K.ice328;if(!S)S=K.ice328={bones:K.bones.filter(e=>this.W[e.n]).map(e=>[e.b,this.W[e.n]])};
  S.on=true;S.kind=k;
  for(const [b,w] of S.bones){b.rotateX(w[0]*pitch*amp);b.rotateY(w[1]*yaw*amp);}
 }
};
{const old328=applyBody180;applyBody180=function(r,K,p=P){
 const v=old328.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='cadi')ICE328.pose(r,K,p);
 return v;
};}
