/* 852 · Node host regression. Actual gameplay requires browser A/B. */
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const source=n=>fs.readFileSync(require('node:path').resolve(__dirname,'../../src/js/x/'+n),'utf8');
function rig(cls,hz,shoeMesh=false){
 const root=new THREE.Group(),yaw=new THREE.Group(),body=new THREE.Group(),s=new THREE.Group();
 root.add(yaw);yaw.add(body);body.add(s);
 const names=['pelvis','spine_01','spine_02','spine_03','neck_01','head'];
 let parent=s;const bones=names.map((n,i)=>{const b=new THREE.Bone();b.position.y=i?.12:.91;parent.add(b);parent=b;return {n,b};});
 const pelvis=bones[0].b;const legs=['l','r'].map((side,i)=>{
  let u=new THREE.Bone(),l=new THREE.Bone(),f=new THREE.Bone();u.position.x=i?-.12:.12;l.position.y=f.position.y=-.45;pelvis.add(u);u.add(l);l.add(f);
  for(const [n,b] of [['thigh',u],['calf',l],['foot',f]]){b.name=n+'_'+side;bones.push({n:b.name,b});}
  return {u,l,f};
 });
 const K={s,bones,sole:legs.map(({f})=>({f,fl:new THREE.Vector3(0,-.04,0)}))};
 if(shoeMesh){
  root.updateMatrixWorld(true);const G=new THREE.BufferGeometry(),v=[],idx=[],w=[];
  for(let i=0;i<2;i++)for(let j=0;j<4;j++){
   v.push(i?-.12:.12,-.065,j*.06-.06);idx.push(bones.findIndex(b=>b.b===legs[i].f),0,0,0);w.push(1,0,0,0);
  }
  G.setAttribute('position',new THREE.Float32BufferAttribute(v,3));G.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(idx,4));G.setAttribute('skinWeight',new THREE.Float32BufferAttribute(w,4));
  const m=new THREE.SkinnedMesh(G,new THREE.MeshBasicMaterial());s.add(m);m.bind(new THREE.Skeleton(bones.map(o=>o.b)));K.parts={kg_shoes:m};
 }
 const r={root,yaw,body,kg170:K},P={cls,rig:r,x:0,z:0,moving:0};
 const C=vm.createContext({THREE,P,Z:{kind:'dungeon'},MODE:'play',LOW:false,SET:{},KOR182:{reduce:{matches:false}},CHG10:{},VK72:{},PANEL:false,last:0,enabled173:()=>true,clamp:(x,a,b)=>Math.min(b,Math.max(a,x))});
 vm.runInContext(source('180_oyun_hareket.js'),C);
 C.applyStance180=()=>17;vm.runInContext(source('852_hareket_yuku.js'),C);
 let t=0;
 function step(dx,dz,phase){
  P.x+=dx;P.z+=dz;P.moving=Math.hypot(dx,dz)*hz;root.position.set(P.x,0,P.z);
  for(const {b} of bones)b.quaternion.identity();
  // Repeatable alternating support, swing and bent knee. Render resets the
  // skeletal pose before each post-layer call, just like u170.
  for(let i=0;i<2;i++){
   const l=legs[i],x=Math.sin(phase+i*Math.PI);
   l.u.rotation.x=.35*x-.18;l.l.rotation.x=.36+Math.max(0,x)*.3;l.f.rotation.x=-l.u.rotation.x-l.l.rotation.x;
  }
  root.updateMatrixWorld(true);const raw=legs.map(x=>x.f.getWorldPosition(new THREE.Vector3()));
  const base=bones.map(b=>b.b.quaternion.clone());C.last=t+=1000/hz;assert.equal(C.applyStance180(r,K,P),17);
  return {raw,base,feet:legs.map(x=>x.f.getWorldPosition(new THREE.Vector3())),pose:bones.map(b=>b.b.quaternion.clone()),state:K.hareket852};
 }
 return {C,P,K,r,legs,bones,step};
}
const delta=(a,b)=>a.distanceTo(b);
for(const cls of ['sovalye','cadi']) for(const hz of [30,60,120]){
 const a=rig(cls,hz),b=rig(cls,hz);b.C.SET={temas852:false,agirlik852:false};
 let corr=0,lean=0,checked=0;
 for(let i=0;i<2*hz;i++){
  const t=i/hz,d=t<.2?0:t<1.2?2.6/hz:t<1.5?1.3/hz:0;
  const x=t>1.0&&t<1.2?d*.7:0,z=d*Math.sqrt(t>1.0&&t<1.2?.51:1);
  const phase=t*2*Math.PI*1.7,old=b.step(x,z,phase),now=a.step(x,z,phase);
  assert.equal(a.P.x,b.P.x);assert.equal(a.P.z,b.P.z);
  for(let j=0;j<now.pose.length;j++)assert.ok(Number.isFinite(now.pose[j].length())&&Math.abs(now.pose[j].length()-1)<1e-7);
  for(let j=0;j<2;j++){
   const d=delta(now.feet[j],old.feet[j]);corr=Math.max(corr,d);assert.ok(d<.16,`reach ${cls}/${hz} ${d}`);
   assert.ok(Math.abs(now.feet[j].y-old.feet[j].y)<.013,'no vertical plant drift');
  }
  lean=Math.max(lean,old.pose[2].angleTo(now.pose[2]));
  if(now.state?.feet.some(f=>f.weight>.2))checked++;
 }
 assert.ok(lean>.01&&lean<.09,`lean ${lean}`);assert.ok(corr>.004&&checked>0,`plant ${cls}/${hz} ${corr},${checked}`);
 assert.ok(Math.abs(a.K.hareket852.pitch)+Math.abs(a.K.hareket852.bank)<.003);
 console.log(cls,hz,'Hz contact peak',corr.toFixed(4),'spine peak',lean.toFixed(4),'contact frames',checked);
}
for(const disable of [a=>a.C.LOW=true,a=>a.C.SET.nf12=true,a=>a.C.KOR182.reduce.matches=true,a=>a.P.act='spell',a=>a.P.pend={},a=>a.P.roll=.15,a=>a.P.hurt=.1,a=>a.P.busy=.1,a=>a.P.dead=true,a=>a.C.CHG10.on=true,a=>a.C.VK72.preview=true,a=>a.C.PANEL='inv',a=>a.P.cls='avci',a=>a.r.gm=true]){
 const a=rig('sovalye',60);for(let i=0;i<23;i++)a.step(0,.05,i*.16);disable(a);
 const b=a.step(0,.05,3.8);assert.ok(b.pose.every((q,i)=>q.angleTo(b.base[i])<1e-7));assert.equal(a.K.hareket852.time,-1);
}
for(const change of [a=>a.C.Z={kind:'dungeon'},a=>{a.P.x+=2;},a=>{a.C.last+=1000;a.K.hareket852.time-=1000;}]){
 const a=rig('cadi',60);for(let i=0;i<20;i++)a.step(0,.05,i*.16);change(a);
 const b=a.step(0,.05,3.7);assert.ok(b.pose.every((q,i)=>q.angleTo(b.base[i])<1e-7));assert.equal(b.state.side,-1);
}
// A real three.js skinned shoe, with deliberate negative toe/heel clearance.
for(const cls of ['sovalye','cadi']){
 const a=rig(cls,60,true),b=rig(cls,60,true);b.C.SET={temas852:false,agirlik852:false};
 const sole=R=>{const m=R.K.parts.kg_shoes,p=m.geometry.attributes.position,v=new THREE.Vector3();let y=Infinity;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);m.boneTransform(i,v);y=Math.min(y,v.applyMatrix4(m.matrixWorld).y);}return y;};
 let old=0,now=0,n=0;
 for(let i=0;i<60;i++){a.step(0,.046,i*.16);b.step(0,.046,i*.16);const x=sole(b),y=sole(a);if(x<-.014){old+=Math.max(0,-x);now+=Math.max(0,-y);n++;}}
 assert.ok(n>12&&now<old*.85,`skinned clearance ${cls}: ${old} -> ${now} over ${n}`);
 console.log(cls,'skinned boot penetration sum',old.toFixed(4),'->',now.toFixed(4));
}
// Render-only back-shield mounting must not change the old next-frame yaw
// limiter's socket rotation. Cache the unleaned mount but do not touch the
// visible attachment until the native update reads it on the following tick.
{
 const a=rig('sovalye',60);a.step(0,0,0);for(let i=0;i<7;i++)a.step(0,.07,i*.16);
 const s=a.K.hareket852,chest=s.body[2],g=new THREE.Group();a.r.body.add(g);a.r.shield=g;
 const offset=new THREE.Matrix4().makeTranslation(.08,.21,-.31).multiply(new THREE.Matrix4().makeRotationY(1.1));
 const rendered=chest.matrixWorld.clone().multiply(offset),before=a.r.body.matrixWorld.clone().invert().multiply(rendered);
 before.decompose(g.position,g.quaternion,g.scale);g.updateWorldMatrix(true,true);
 a.C.SIRTKALKAN388={world:rendered,state:new Map([[g,{active:true,bone:chest}]])};
 const H=vm.runInContext('HAREKET852',a.C),visible=g.matrixWorld.clone();H.retain(a.r);
 assert.equal(s.mountShield,g);assert.deepEqual(g.matrixWorld.elements,visible.elements);
 H.restore(a.r);g.updateWorldMatrix(true,true);
 const wanted=s.mountBase.clone().multiply(offset);assert.ok(g.matrixWorld.elements.every((v,i)=>Math.abs(v-wanted.elements[i])<1e-7));
 assert.equal(s.mountShield,null);
 // Existing x417 owner has priority; its own cached unleaned mount already
 // includes the later 852 delta, so do not replace its next-tick correction.
 a.C.KOSUDONUS417={state:()=>({shield:g})};H.retain(a.r);assert.equal(s.mountShield,null);
}
for(const cls of ['sovalye','cadi']){
 const a=rig(cls,60);a.C.Z={kind:'town'};let peak=0,plant=0;
 for(let i=0;i<50;i++){const r=a.step(i>30?.04:0,i>30?0:.05,i*.16);peak=Math.max(peak,...r.pose.slice(1,6).map((q,k)=>q.angleTo(r.base[k+1])));plant=Math.max(plant,...r.feet.map((p,k)=>p.distanceTo(r.raw[k])));}
 assert.ok(plant>.004);assert.ok(cls==='sovalye'?peak<1e-7:peak>.01);
}
// 955: actual item-family weights must differ, not stat values or name.
// Cached equipment references invalidate when gear switches.
for(const cls of ['sovalye','cadi']){
 const h=rig(cls,60),l=rig(cls,60),n=rig(cls,60);
 for(const a of [h,l,n])a.C.baseOf=base=>({Plate:{d:'arm'},Cloth:{d:'es'}}[base]);
 const heavy=cls==='sovalye'?'hammer':'lstaff',light=cls==='sovalye'?'blades':'wand';
 h.P.eq={armor:{base:'Plate',def:{armor:1}},helm:{base:'Plate'},gloves:{base:'Plate'},boots:{base:'Plate'},weapon:{m:heavy}};
 l.P.eq={armor:{base:'Cloth',def:{es:99999}},helm:{base:'Cloth'},gloves:{base:'Cloth'},boots:{base:'Cloth'},weapon:{m:light}};
 n.P.eq=h.P.eq;n.C.SET.yuk955=false;
 let hp=0,lp=0,hb=0,lb=0;
 for(let i=0;i<150;i++){
  const dz=i<24||i>=114?0:.05,dx=i>=80&&i<114?.04:0;
  const H=h.step(dx,dz,i*.16),L=l.step(dx,dz,i*.16),N=n.step(dx,dz,i*.16);
  assert.equal(h.P.x,l.P.x);assert.equal(h.P.z,n.P.z);
  hp=Math.max(hp,Math.abs(H.state.pitch));lp=Math.max(lp,Math.abs(L.state.pitch));
  hb=Math.max(hb,Math.abs(H.state.bank));lb=Math.max(lb,Math.abs(L.state.bank));
 }
 const H=h.K.hareket852,L=l.K.hareket852;
 assert.ok(H.mass955>.65&&L.mass955<-.4,[cls,H.mass955,L.mass955]);
 assert.ok(hp>lp+.015&&hb>lb+.012,[cls,hp,lp,hb,lb]);
 assert.ok(H.pitch>.015&&Math.abs(L.pitch)<.003,[cls,H.pitch,L.pitch]);
 h.P.eq={...l.P.eq};h.step(0,0,0);assert.equal(H.mass955,L.mass955);
 console.log('955',cls,'load',H.mass955.toFixed(3),'pitch heavy/light',hp.toFixed(3),lp.toFixed(3),'bank',hb.toFixed(3),lb.toFixed(3));
}
console.log('852: two classes / three rates, skinned floor, mounted shield isolation, preserved knight town torso, 14 gate cuts and 3 discontinuities passed');
