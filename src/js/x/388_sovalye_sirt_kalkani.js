/* 388 · Kül Şövalyesi kalkanını şehirde, mahzende ise kılıcı iki elle tuttuğu sürece sırtında taşır.
   Yalnız mevcut GLB'nin görsel matrisi değiştirilir. Dirsek bağlantısı ve
   görünürlük bayrağı animasyon durum seçicileri için korunur. İki elli tutuşun
   gizlediği kalkan yalnız çizim için açılır, sonraki karede bayrak geri kapanır.
   Kalkan Hücumu gibi tutuşun bırakıldığı anlarda kalkan kendi dirsek yuvasına döner. */
const SIRTKALKAN388={
 state:new WeakMap(), inv:new THREE.Matrix4(), world:new THREE.Matrix4(),
 mount:new THREE.Matrix4(), local:new THREE.Matrix4(),
 p:new THREE.Vector3(), q:new THREE.Quaternion(), scale:new THREE.Vector3(),
 e:new THREE.Euler(),
 restore(r){
  const g=r?.shield,s=g&&this.state.get(g);
  if(!s?.active)return;
  g.position.copy(s.p);g.quaternion.copy(s.q);g.scale.copy(s.s);
  g.updateMatrix();
  if(s.hid){g.visible=false;s.hid=false;}
  s.active=false;
 },
 /* R2 iki elli tutuşta (ağır tutuş ya da iki elli silah) kalkanı gizler: kaybolmasın, sırtta dursun */
 grip(r){
  try{return !!R2.on&&!!r.wm10&&(!!GRIP15.two[r.wm10]||EPIC266.hand(r)!==null);}catch(e){return false;}
 },
 active(r,K){
  const g=r?.shield,kind=Z?.kind;
  if(!(MODE==='play'&&(kind==='town'||kind==='dungeon')&&P?.rig===r&&P.cls==='sovalye'&&
    !LOW&&SET.kalkanSirt388!==false&&!VK72.cur&&!VK72.preview&&K?.s?.visible&&
    g&&g.parent===r.elbowL&&g.children.length>0&&!(K.wh&2)))return false;
  return g.visible?kind==='town':this.grip(r);
 },
 pose(r,K){
  if(!this.active(r,K))return;
  const g=r.shield;
  let s=this.state.get(g);
  if(!s){
   const base=K.parts?.kg_base,sk=base?.skeleton,i=sk?.bones.findIndex(b=>b.name==='spine_03');
   if(!(i>=0))return;
   s={base,bone:sk.bones[i],bindInv:sk.boneInverses[i],p:g.position.clone(),q:g.quaternion.clone(),s:g.scale.clone(),active:false};
   this.state.set(g,s);
  }
  if(s.active)return;
  if(!g.visible){g.visible=true;s.hid=true;}
  s.p.copy(g.position);s.q.copy(g.quaternion);s.s.copy(g.scale);
  // The sword and cape already follow this actual skin-bind spine. Build the
  // shield's independent back anchor against it, outward from the blade.
  this.mount.copy(s.bone.matrixWorld).multiply(s.bindInv).multiply(s.base.bindMatrix);
  const bulky=K.forged223?.armor?.visible||K.parts?.kg_armor?.visible;
  const cloth=K.forged223?.cape?.visible||K.panel213?.visible||r.cape?.visible;
  // Kılıç elde (iki elli tutuş) ise sırt boş: kalkan gövdeye yaslanır, kın payı bırakılmaz
  this.p.set(.055,1.30,s.hid?(bulky||cloth?-.315:-.29):(bulky||cloth?-.435:-.405));
  this.q.setFromEuler(this.e.set(.11,Math.PI/2,-.068,'ZYX'));
  this.world.multiplyMatrices(this.mount,this.local.compose(this.p,this.q,s.s));
  this.local.multiplyMatrices(this.inv.copy(g.parent.matrixWorld).invert(),this.world);
  this.local.decompose(g.position,g.quaternion,g.scale);
  g.updateMatrix();g.updateWorldMatrix(false,true);
  s.active=true;
 }
};
{const before388=u170;
 u170=function(r){
  SIRTKALKAN388.restore(r);
  const out=before388.apply(this,arguments);
  if(r?.kg170)SIRTKALKAN388.pose(r,r.kg170);
  return out;
 };
}
