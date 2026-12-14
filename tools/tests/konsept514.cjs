const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=process.env.KM_B5_ROOT||path.resolve(__dirname,'../..'),src=process.env.KM_B5_SOURCE||path.join(root,'src/js/x');
const assets=process.env.KM_B5_HERO||path.join(root,'assets/hero');
const THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const pick=f=>fs.readFileSync(path.join(src,f),'utf8');
const context=vm.createContext({THREE});
const fn=vm.runInContext(pick('495_konsept_isligi.js')+'\nfinish495;',context);
const last=process.env.KM_B5_BASE?vm.runInContext(fs.readFileSync(process.env.KM_B5_BASE,'utf8')+'\nfinish495;',vm.createContext({THREE})):null;
const rows={sovalye:[1.055,1.512,1.720,.043],cadi:[1.010,1.416,1.634,.036]};
function ref(cls){
 const b=fs.readFileSync(path.join(assets,cls+'.glb')),d=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
 return {skeleton:{bones:d.skins[0].joints.map(i=>d.nodes[i])}};
}
const knight={cls:'sovalye',slot:'helm',level:80,f:4,id:'sovalye-helm-80-4'};
const witch={cls:'cadi',slot:'weapon',il:70,f:2,m:'staff',id:'cadi-ymra-weapon-70'};
const checks=[knight,witch].map(d=>{
 const r=ref(d.cls),g=fn(Object.freeze(d),1,r,rows[d.cls]);
 const {position,normal,color,skinWeight,skinIndex}=g.attributes;
 assert.equal(g.name,d.id);assert.equal(g.userData.konsept495,true);
 assert.ok(g.index.count>0&&g.index.count/3<=256);
 assert.ok(g.index.array.every(i=>i<position.count));assert.ok([position,normal,color].every(a=>a.array.every(Number.isFinite)));
 g.computeBoundingBox();const b=g.boundingBox;
 if(d===knight){
  const bone=r.skeleton.bones.findIndex(x=>x.name==='head');
  for(let i=0;i<position.count;i++){assert.equal(skinIndex.getX(i),bone);assert.equal(skinWeight.getX(i),1);}
 }else{assert.ok(!skinIndex&&!skinWeight);g.computeBoundingBox();assert.ok(g.boundingBox.max.z<1.001);assert.ok(g.boundingBox.min.z>=.45);}
 for(const variant of [{...d,f:3},{...d,level:30,il:30},{...d,slot:'shield'}])assert.equal(fn(variant,1,r,rows[d.cls]),null);
 return [d.id,g.index.count/3];
});
if(last){
 const unchanged=[{cls:'sovalye',slot:'armor',level:40,f:2},{cls:'cadi',slot:'helm',il:70,f:1},{cls:'sovalye',slot:'helm',level:60,f:0},{cls:'cadi',slot:'armor',il:50,f:4},{cls:'sovalye',slot:'armor',level:100,f:4},{cls:'cadi',slot:'helm',il:100,f:4},
 {cls:'cadi',slot:'weapon',il:100,f:3,m:'staff'},{cls:'sovalye',slot:'weapon',level:50,f:0},{cls:'cadi',slot:'helm',il:10,f:0}];
 for(const d of unchanged)for(let rar=0;rar<7;rar++){
  const r=ref(d.cls),args=[d,rar,r,rows[d.cls]],a=fn(...args),b=last(...args);
  for(const key in a.attributes)assert.deepEqual(a.attributes[key].array,b.attributes[key].array);
  assert.deepEqual(a.index.array,b.index.array);
 }
}
console.log('PASS',checks,'63 old geometry variants unchanged:',!!last);
