/* ===== x28 · Sakin savaş (mobil): yer halkaları ince ve yarı saydam, ekranı kapatmasın ===== */
{
 let thin28=0;
 const mob28=()=>document.body.classList.contains('mob');
 const _rf=ringFx;
 ringFx=function(x,z,col,r0,r1,life,y,op){
  const m=mob28();
  if(m&&!thin28){thin28=1;try{FXG.ring=new THREE.RingGeometry(.93,1,64);}catch(e){}}
  return _rf.call(this,x,z,col,r0,r1,life,y,m?(op||.9)*.5:op);
 };
}
