/* Test against the shipped GLB skeletons; no mocked hero joint names. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {createHash}=require('node:crypto'),assert=require('node:assert/strict');
const root=process.env.KM_520_ROOT||path.resolve(__dirname,'../..');
const src=process.env.KM_520_SOURCE||path.join(root,'src/js/x');
const assets=process.env.KM_BOSS_ASSET_ROOT||root;
const THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const source=fs.readFileSync(path.join(src,'520_bes_emanet.js'),'utf8');
const api=vm.runInNewContext(source+';EMANET520;',{
 THREE,eq170(){},tipFull(){},bindPanel(){}
});
const rows={sovalye:[1.055,1.512,1.720,.043],cadi:[1.010,1.416,1.634,.036]};
const ids=new Set(),meshes=new Set(),result=[];
for(const d of api.items){
 const b=fs.readFileSync(path.join(assets,'assets','hero',d.cls+'.glb'));
 const doc=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
 const bones=doc.skins[0].joints.map(i=>doc.nodes[i]);
 const row=rows[d.cls],ref={skeleton:{bones}},g=api.build(d,ref,row);
 const it=Object.freeze({kind:'gear',cls:d.m?d.cls:undefined,m:d.m,slot:d.slot,id:101,rar:1,il:15});
 assert.equal(api.match(d.cls,it),d);
 for(const m of ['staff','great','sword','lstaff','wand','twand','blades','axe','flail','hammer','tome']){
  if(d.m&&m!==d.m)assert.equal(api.match(d.cls,{...it,m}),null);
 }
 for(const x of [{unid:true},{cls:'avci'},{slot:'boots'},{kind:'support'}])assert.equal(api.match(d.cls,{...it,...x}),null);
 assert.equal(api.match('avci',it),null);
 ids.add(d.id);
 assert.equal(g.name,d.id);
 const {position,normal,color,skinWeight,skinIndex}=g.attributes;
 meshes.add(createHash('sha256').update(position.array).digest('hex'));
 assert.ok(g.index.array.every(i=>i<position.count));
 assert.ok(g.index.count>0&&g.index.count/3<=850);
 for(const a of [position,color,normal])assert.ok(a.array.every(Number.isFinite));
 const points=[0,1,2].map(()=>new THREE.Vector3());
 for(let i=0;i<g.index.count;i+=3){
  points.forEach((p,j)=>p.fromBufferAttribute(position,g.index.array[i+j]));
  assert.ok(new THREE.Triangle(...points).getArea()>1e-9,d.id+' collapsed face '+i);
 }
 g.computeBoundingBox();
 if(d.m){
  assert.ok(!skinIndex&&!skinWeight);
  assert.ok(g.boundingBox.max.z<=({great:1.55,staff:1.28})[d.m]);
  assert.ok(g.boundingBox.min.z>.092);
 }else{
  for(let i=0;i<position.count;i++){
   const a=skinIndex.getX(i),v=skinIndex.getY(i);
   assert.equal(bones[a].name,d.slot==='helm'?'head':'spine_03');
   assert.ok(bones[v]&&Math.abs(1-skinWeight.getX(i)-skinWeight.getY(i))<1e-6);
  }
  assert.equal(api.build(d,{},row),null);
 }
 result.push([g.name,position.count,g.index.count/3]);
}
assert.equal(api.items.length,5);assert.equal(ids.size,5);assert.equal(meshes.size,5);
console.log('PASS',result);
