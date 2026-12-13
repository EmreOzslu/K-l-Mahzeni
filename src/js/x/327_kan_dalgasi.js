/* 327 · Kan Dalgası: çabuk yayılan, alçak ve içi açık bir sırt.
   Tek paylaşılmış geometri. Ayak, tutuş, isabet ve oynanış saati değiştirilmez. */
const WAVE327={
 geo:null,
 W:{spine_01:[.27,.14],spine_02:[.37,.24],spine_03:[.49,.39],head:[-.29,-.36],neck_01:[-.23,-.27]},
 profile(t,v){
  const k=Math.min(1,Math.max(0,t));
  v[0]=.16+.84*(1-(1-Math.min(1,k*1.70))**2);
  v[1]=.3+.7*Math.sin(Math.PI*Math.min(1,k*1.14));
  v[2]=.68*ease180(k/.13)*(1-ease180((k-.44)/.56));
 },
 ridge(){
  if(this.geo)return this.geo;
  const n=40,p=[],c=[],idx=[];
  const bands=[[.74,.010,0x4a091d],[.87,.078,0x861938],[.94,.265,0xcf385d],[.97,.194,0xee7690],[1,.014,0x670a22]];
  const cols=bands.map(b=>new THREE.Color(b[2]));
  for(let i=0;i<=n;i++){
   const a=2*Math.PI*(i%n)/n,crest=.87+.19*Math.sin(a*5+.2)+.13*Math.sin(a*9+.8);
   const cup=.019*Math.sin(a*8-.6);
   for(let j=0;j<bands.length;j++){
    const [r,y]=bands[j],rad=r+(j===0||j===4?0:cup*(j===2?1:.54)),col=cols[j];
    p.push(rad*Math.sin(a),.026+y*crest,rad*Math.cos(a));c.push(col.r,col.g,col.b);
    if(i<n&&j<4){const k=5*i+j;idx.push(k,k+5,k+1,k+1,k+5,k+6);}
   }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(idx);
  return (this.geo=g);
 },
 matches(s){return Z?.kind==='dungeon'&&!s?.cosm&&s?.sk===SKILLS.r_dalga;},
 draw(x,z,r){
  if(SET.nf12||KOR182.reduce.matches||fxl.length>60){ringFx(x,z,0xa82343,.4,r,.31,.062,.51);return;}
  const mat=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:0,depthWrite:false});
  const m=new THREE.Mesh(this.ridge(),mat);m.name='kan-dalgasi327';m.position.set(x,0,z);
  const v=new Float64Array(3);
  const tick=(o,k)=>{WAVE327.profile(k,v);o.scale.set(r*v[0],v[1],r*v[0]);mat.opacity=v[2]*(LOW?.85:1);};
  tick(m,0);addFx(m,.34,tick);
 },
 pulse(t,a,b,c,d){return ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));},
 pose(r,K,p){
  if(K.wave327)K.wave327.on=false;
  if(p?.rig!==r||p.cls!=='rahip'||MODE!=='play'||Z?.kind!=='dungeon'||!p.act||p.act==='rollstrike'||p.actSk!==SKILLS.r_dalga||
   !CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||CHG10.on||
   p.dead||p.riding||p.hurt>0||p.roll>0||p.jump||p.leap||p.whirl||p.dashS||p.ail?.frozen||r.roll10||r.gm||r.vA&&r.vA.n!=='v_kasirga'||
   p.actContactStamp07!==p.actStamp||!(p.actContact07>0)||!(p.actDur>p.actContact07))return;
  const at=p.actContact07,t=TEMAS272.phase(p)-at,end=Math.min(.34,p.actDur-at);
  if(!(t>-at&&t<end&&end>.07))return;
  const gather=this.pulse(t,-at,-at*.43,-at*.23,0),surge=this.pulse(t,-at*.18,.029,.080,end);
  const idle=1-.54*ease180(((p.moving||0)-.28)/2.6),pitch=(.208*gather-.246*surge)*idle,yaw=(.166*gather-.097*surge)*idle;
  let S=K.wave327;if(!S)S=K.wave327={bones:K.bones.filter(e=>this.W[e.n]).map(e=>[e.b,this.W[e.n]])};
  S.on=true;
  for(const [b,w] of S.bones){b.rotateX(w[0]*pitch);b.rotateY(w[1]*yaw);}
 }
};
{const old327=applyBody180;applyBody180=function(r,K,p=P){
 const v=old327.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='rahip')WAVE327.pose(r,K,p);
 return v;
};}
