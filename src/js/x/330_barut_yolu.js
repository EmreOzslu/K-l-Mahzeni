/* 330 · Barut Bombası: gerçek hedef göstergesinin saati ve merkezi takip edilir.
   Tek küçük ışıklı iz; menzil, hasar, genişlik, uyarı ve diğer beceriler aynı. */
const BARUT330={
 G:null,
 is(s){return Z?.kind==='dungeon'&&!s?.cosm&&s?.sk===SKILLS.b_bomba;},
 phase(clock,start,end,out){
  const u=unit180((clock-start)/Math.max(.001,end-start));
  out[0]=u;out[1]=4*u*(1-u);out[2]=ease180(u/.10)*(1-.24*ease180((u-.74)/.26));
 },
 flight(o){
  if(!o?.g||!this.is(o.s)||SET.nf12||KOR182.reduce.matches||fxl.length>55||o.delay<.1)return;
  const zone=Z,rig=P.rig,stamp=P.actStamp;
  // Existing throw pose shows the arm extending around 38% of the action.
  const start=Math.min(o.delay*.60,Math.max(.07,(P.actDur||.62)*.38));
  const origin=new THREE.Vector3(),v=new Float64Array(3),d=Math.hypot(o.x-P.x,o.z-P.z);
  const height=Math.min(1.68,.52+.19*d);
  this.G??=new THREE.OctahedronGeometry(1,0);
  const core=new THREE.Mesh(this.G,new THREE.MeshBasicMaterial({color:0xff9a40,transparent:true,opacity:0,depthWrite:false}));
  core.name='barut-izi330';core.visible=false;
  const tick=(m)=>{
   if(Z!==zone||!o.g.parent||o.t<start){m.visible=false;return;}
   if(!m.userData.started){
    m.userData.started=true;const hand=P.rig===rig&&P.actStamp===stamp?rig?.handR:null;
    if(hand)hand.getWorldPosition(origin);
    if(!hand||!Number.isFinite(origin.y)||Math.hypot(origin.x-P.x,origin.z-P.z)>2.7)
     origin.set(P.x,1.14,P.z);
   }
   BARUT330.phase(o.t,start,o.delay,v);
   const u=v[0];m.visible=true;
   m.position.set(lerp(origin.x,o.x,u),lerp(origin.y,.16,u)+height*v[1],lerp(origin.z,o.z,u));
   m.rotation.set(u*5,u*3.8,u*2.5);m.scale.set(.146,.130+.073*v[1],.146);
   m.material.opacity=(LOW?.84:.95)*v[2];
  };
  addFx(core,o.delay+.075,tick);
 }
};
