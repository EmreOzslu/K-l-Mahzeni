/* 337 · Kıvılcım Oku. El savuruşu yerine gövdeden yükselen kısa yük,
   salımda omuzların taşıdığı uzanış ve yumuşak gard dönüşü. */
const KIV337={
 w:{spine_01:[.22,.18,.10],spine_02:[.36,.32,.21],spine_03:[.47,.53,.36],
    neck_01:[-.25,-.28,-.19],head:[-.45,-.59,-.33]},
 pulse(t,a,b,c,d){return ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));},
 pose(r,K,p){
  let S=K.kiv337;if(S)S.on=false;
  if(p?.rig!==r||p.cls!=='cadi'||!['wand','staff','orb'].includes(r.wm10)||MODE!=='play'||Z?.kind!=='dungeon'||
   !p.act||p.act==='rollstrike'||p.actSk!==SKILLS.c_kivilcim||p.actContactStamp07!==p.actStamp||
   !CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||CHG10.on||
   p.dead||p.riding||p.hurt>0||p.roll>0||p.dashS||p.jump||p.leap||p.whirl||r.roll10||r.gm||p.ail?.frozen)return;
  const at=p.actContact07,t=TEMAS272.phase(p)-at,end=Math.min(.34,p.actDur-at);
  if(!(at>.035&&end>.09&&t>-at&&t<end))return;
  const load=this.pulse(t,-at,-at*.56,-at*.30,0);
  const send=this.pulse(t,-at*.34,.040,.088,end*.76);
  const rest=this.pulse(t,.064,end*.56,end*.70,end);
  const w=1-.59*ease180(((p.moving||0)-.28)/1.58);
  const x=(.267*send-.135*load-.087*rest)*w,y=(.274*load-.327*send+.062*rest)*w,z=(.143*send-.069*load)*w;
  if(!S)S=K.kiv337={on:false,bones:K.bones.filter(e=>this.w[e.n]).map(e=>[e.b,this.w[e.n]])};
  S.on=true;
  for(const [b,v] of S.bones){b.rotateX(x*v[0]);b.rotateY(y*v[1]);b.rotateZ(z*v[2]);}
 }
};
{const prev337=applyBody180;applyBody180=function(r,K,p=P){
 const out=prev337.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='cadi')KIV337.pose(r,K,p);
 return out;
};}
/* Existing moving hitbox renders a short, branching spark instead of a glowing ball. */
{
 let shape=null;
 function silver337(){
  if(shape)return shape;
  const p=[],c=[],white=new THREE.Color(0xf5f1ff),arc=new THREE.Color(0xa6a0ff),edge=new THREE.Color(0x6056bc);
  const tri=(a,b,d,A,B,C)=>{p.push(...a,...b,...d);for(const x of [A,B,C])c.push(x.r,x.g,x.b);};
  for(const cross of [false,true]){
   const v=(s,z)=>cross?[0,s,z]:[s,0,z];
   const path=[[0,-.43],[.055,-.20],[-.038,-.05],[.044,.11],[0,.29]];
   for(let i=0;i<path.length-1;i++){
    const [s,a]=path[i],[u,b]=path[i+1],w=i===0?.012:.026,q=i===3?.014:.026;
    const l=v(s-w,a),r=v(s+w,a),l2=v(u-q,b),r2=v(u+q,b);
    tri(l,r,l2,arc,white,arc);tri(r,r2,l2,white,white,arc);
   }
   tri(v(.013,-.08),v(.14,-.24),v(.022,-.14),white,edge,arc);
   tri(v(-.031,.04),v(-.117,-.09),v(-.038,-.003),white,edge,arc);
  }
  shape=new THREE.BufferGeometry();
  shape.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  shape.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return shape;
 }
 const old337=spawnProj;spawnProj=function(o){
  const result=old337.apply(this,arguments);
  if(o?.own!=='p'||o.s?.cosm||o.s?.sk!==SKILLS.c_kivilcim||o.kind!=='bolt'||
     MODE!=='play'||Z?.kind!=='dungeon'||P?.cls!=='cadi'||SET.nf12||KOR182.reduce.matches)return result;
  const [core,aura]=o.m?.children||[];if(!core?.isMesh||!aura?.isMesh)return result;
  core.geometry=silver337();core.scale.setScalar(1);core.material.vertexColors=true;
  core.material.side=THREE.DoubleSide;core.material.needsUpdate=true;core.name='kivilcim-izi337';
  aura.visible=false;
  for(const s of o.m.children)if(s.userData.p13)s.visible=false;
  return result;
 };
}
