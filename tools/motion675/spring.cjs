// Offline, 0.4 s unit impulse. No physics engine on the render thread.
const R=require('@dimforge/rapier3d-compat');
(async()=>{
 await R.init();
 for(const [k,d] of [[310,20],[610,19]]){
  const world=new R.World({x:0,y:0,z:0});
  world.timestep=1/120;
  const body=world.createRigidBody(R.RigidBodyDesc.dynamic());
  world.createCollider(R.ColliderDesc.ball(.2).setMass(1),body);
  body.applyImpulse({x:1,y:0,z:0},true);
  const curve=[0];
  for(let i=1;i<=48;i++){
   body.applyImpulse({x:-(body.translation().x*k+body.linvel().x*d)/120,y:0,z:0},true);
   world.step();
   if(i%4===0)curve.push(body.translation().x);
  }
  console.log(curve.map((v,i)=>+(v/Math.max(...curve)*Math.min(1,(12-i)/3)).toFixed(3)));
  world.free();
 }
})();
