/* Actual Three r147 instance buffers and source functions.
   Legacy reference is retained to prove the lost first-frame instance bug. */
const fs=require('node:fs'),A=require('node:assert/strict'),{performance}=require('node:perf_hooks'),T=require('../../vendor/three-r147/build/three.min.js');
const s=fs.readFileSync(require('node:path').join(__dirname,'../../src/js/cekirdek/99zzzzzzz_fps17.js'),'utf8');
const current=s.slice(s.indexOf('const BAR17='),s.indexOf('{const _rn=render;render=function(){try{bars17()'));
const legacy=String.raw`const BAR17={P:new Map(),A:[]};function barPool17(g,m,ro,need){/* ro: mutlak renderOrder */const k=g.uuid+'|'+m.uuid;let im=BAR17.P.get(k);if(im&&im.instanceMatrix.count>=need)return im;const cap=Math.max(64,need*2);
 if(im){scene.remove(im);im.dispose();BAR17.A.splice(BAR17.A.indexOf(im),1);}
 im=new THREE.InstancedMesh(g,m,cap);im.count=0;im.frustumCulled=false;im.renderOrder=ro;im.userData.bar17=1;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);BAR17.P.set(k,im);BAR17.A.push(im);scene.add(im);return im;}
function bars17(){const A=BAR17.A;for(let i=0;i<A.length;i++)A[i].count=0;if(!Z||!Z.enemies)return;
 for(const e of Z.enemies){const rg=e.rig;if(!rg)continue;let bl=rg.blob17;if(bl===undefined){bl=rg.blob17=rg.root.children.find(c=>c.isMesh&&c.material===blobMat)||null;if(bl){bl.layers.set(FPS17.L);barPool17(bl.geometry,bl.material,bl.renderOrder,1);}}
  if(bl&&bl.visible&&rg.root.visible&&rg.root.parent===Z.group&&!e.dead){rg.root.updateWorldMatrix(true,false);bl.updateMatrixWorld();let im=BAR17.P.get(bl.geometry.uuid+'|'+bl.material.uuid);if(im.count>=im.instanceMatrix.count)im=barPool17(bl.geometry,bl.material,bl.renderOrder,im.count+1);im.setMatrixAt(im.count++,bl.matrixWorld);}
  const b=e.bar;if(!b)continue;if(!b.userData.b17){b.userData.b17=1;let j=0;for(const c of b.children){j++;if(c.isMesh&&!BAR17.P.get(c.geometry.uuid+'|'+c.material.uuid))barPool17(c.geometry,c.material,900+j,1);}b.traverse(o=>{if(o.isMesh)o.layers.set(FPS17.L);});}
  const R=e.rig.root;if(!b.visible||!R.visible||R.parent!==Z.group)continue;b.updateWorldMatrix(true,true);let j=0;
  for(const c of b.children){j++;if(!c.isMesh||!c.visible)continue;let im=BAR17.P.get(c.geometry.uuid+'|'+c.material.uuid);if(!im||im.count>=im.instanceMatrix.count)im=barPool17(c.geometry,c.material,900+j,im?im.count+1:1);im.setMatrixAt(im.count++,c.matrixWorld);}}
 for(let i=0;i<A.length;i++){const im=A[i];im.visible=im.count>0;if(im.count)im.instanceMatrix.needsUpdate=true;}}
`;
// Correct only the reference pool's known copy-on-grow bug before comparing optimization.
const fixed=legacy.replace('if(im){scene.remove(im);','const prev=im,used=im?im.count:0;if(im){scene.remove(im);').replace('im.count=0;im.frustumCulled=false;','im.count=used;if(used)im.instanceMatrix.array.set(prev.instanceMatrix.array.subarray(0,used*16));im.frustumCulled=false;');
function host(code,n,bar=true){
 const scene=new T.Scene(),Z={group:new T.Group(),enemies:[]};scene.add(Z.group);Z.group.position.set(3,.25,-2);
 const blobMat=new T.MeshBasicMaterial(),geo=new T.PlaneGeometry(),barGeo=new T.PlaneGeometry(),barMat=new T.MeshBasicMaterial();
 for(let i=0;i<n;i++){
  const root=new T.Group();root.position.set(i*.5,Math.sin(i)*.1,1);root.rotation.y=i*.13;root.scale.setScalar(1+i*.0005);Z.group.add(root);const bl=new T.Mesh(geo,blobMat);root.add(bl);
  const e={rig:{root},dead:false};
  if(bar){const b=new T.Group();b.position.set(-.45,1.8,0);b.rotation.y=i*.1;root.add(b);for(let j=0;j<3;j++){const c=new T.Mesh(barGeo,barMat);c.position.set(j*.2,.1*j,0);c.scale.x=.4+j*.2;b.add(c);}e.bar=b;}
  Z.enemies.push(e);
 }
 const f=new Function('THREE','scene','Z','blobMat','FPS17',code+';return{bars17,BAR17}')(T,scene,Z,blobMat,{L:31});
 return{...f,Z,scene,blobMat,geo};
}
const snap=h=>h.BAR17.A.map(im=>[im.count,im.visible,im.renderOrder,Array.from(im.instanceMatrix.array.subarray(0,im.count*16))]);
const broken=host(legacy,67,false);broken.bars17();A.equal(broken.BAR17.A[0].count,3);broken.bars17();A.equal(broken.BAR17.A[0].count,67);
for(const n of [1,64,65,67,130,250]){
 const a=host(fixed,n),b=host(current,n);a.bars17();b.bars17();A.deepEqual(snap(a),snap(b),'first: '+n);A.equal(b.BAR17.A.find(x=>x.material===b.blobMat).count,n);
 for(let frame=0;frame<6;frame++){
  for(const h of [a,b]){
   h.Z.group.rotation.y=frame*.03;
   h.Z.enemies.forEach((e,i)=>{e.rig.root.position.x+=.02;e.bar.rotation.x=frame*.07;e.bar.visible=i%5!==frame%5;e.dead=i%9===frame%9;e.rig.root.visible=i%17!==frame%17;});
   if(frame===2&&n>2){const e=h.Z.enemies[1],nested=new T.Group();e.rig.root.add(nested);nested.add(e.bar);nested.position.set(.1,.2,.3);}
   if(frame===3&&n>3){const e=h.Z.enemies[2],root=e.rig.root,fn=root.updateWorldMatrix;root.updateWorldMatrix=function(){return fn.apply(this,arguments);};}
   h.bars17();
  }
  A.deepEqual(snap(a),snap(b),'frame: '+n+'/'+frame);
 }
}
// Count world matrix chains without changing Three's native behavior.
const fn=T.Object3D.prototype.updateWorldMatrix;let calls=0;T.Object3D.prototype.updateWorldMatrix=function(){calls++;return fn.apply(this,arguments);};
const a=host(fixed,67),b=host(current,67);a.bars17();b.bars17();calls=0;a.bars17();const oldCalls=calls;calls=0;b.bars17();const newCalls=calls;A.deepEqual(snap(a),snap(b));A.ok(newCalls<oldCalls);T.Object3D.prototype.updateWorldMatrix=fn;
const bench=(h,n)=>{const t=performance.now();for(let i=0;i<n;i++)h.bars17();return performance.now()-t;};bench(a,1500);bench(b,1500);const pairs=[];for(let i=0;i<8;i++){let x,y;if(i%2){y=bench(b,300);x=bench(a,300);}else{x=bench(a,300);y=bench(b,300);}pairs.push([+x.toFixed(2),+y.toFixed(2)]);}
console.log(JSON.stringify({firstCrowdedLegacy:3,firstCrowdedFixed:67,worldMatrixCalls:[oldCalls,newCalls],pairs,framesPerSample:300}));
console.log('PASS: first-frame growth, 1–250 real instances, exact matrices, visible/hidden/dead, nested/custom paths, pooled counts and render order.');
