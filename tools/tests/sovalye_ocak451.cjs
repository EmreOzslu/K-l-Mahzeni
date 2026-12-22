// Direct mesh validation, no generated snapshots or external dependencies.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createHash}=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const src=fs.readFileSync(path.join(root,'src/js/x/451_sovalye_ocak.js'),'utf8');
const G=vm.runInNewContext(src+';OCAK451;',{THREE});
const body=fs.readFileSync(path.join(root,'assets/hero/sovalye.glb'));
const doc=JSON.parse(body.toString('utf8',20,20+body.readUInt32LE(12)));
const ref={skeleton:{bones:doc.skins[0].joints.map(i=>doc.nodes[i])}};
const names=new Set(),ids=new Set(),outlines=new Set(),palette=new Set();
const availability=new Set(),families=new Set();
const row=[1.055,1.512,1.72,.043];
function digest(...arr){
 const h=createHash('sha256');for(const a of arr)h.update(Buffer.from(a.buffer,a.byteOffset,a.byteLength));return h.digest('hex');
}
let peak=0,range=[Infinity,-Infinity];
for(const d of G.designs){
 names.add(d.name);ids.add(d.id);families.add(d.house);
 assert.equal(G.at(d.slot,d.step,d.f),d);
 assert.equal(d.level,d.step*10);
 for(let rarity=0;rarity<7;rarity++){
  const g=G.build(d,rarity,ref,row);
  const a=g.attributes,ix=g.index.array;
  peak=Math.max(peak,ix.length/3);
  assert.ok(ix.length>0&&ix.length%3===0&&ix.every(i=>i<a.position.count));
  assert.ok([a.position,a.normal,a.color].every(attr=>attr.array.every(Number.isFinite)));
  if(d.slot!=='weapon'){
   assert.equal(a.skinIndex.count,a.position.count);
   assert.ok(a.skinIndex.array.every(i=>i<ref.skeleton.bones.length));
   for(let i=0;i<a.skinWeight.count;i++){
    const w=a.skinWeight.array.slice(i*4,i*4+4);
    assert.ok(Math.abs(w.reduce((l,n)=>l+n)-1)<1e-6&&w.every(n=>n>=0&&n<=1));
   }
  }else{
   g.computeBoundingBox();const b=g.boundingBox;
   range=[Math.min(range[0],b.min.z),Math.max(range[1],b.max.z)];
   assert.ok(b.max.z<.18&&b.min.z>=0,'avoid changing attack tip');
  }
  if(!rarity)outlines.add(digest(a.position.array,ix));
  palette.add(digest(a.color.array));
  g.dispose();
 }
}
assert.equal(names.size,150);assert.equal(ids.size,150);assert.equal(outlines.size,150);
assert.equal(palette.size,1050);assert.equal(families.size,5);
for(const slot of G.slots)for(let step=1;step<=10;step++)for(let id=1;id<=100;id++){
 const it=Object.freeze({id,kind:'gear',slot,cls:'sovalye',rar:id%4,il:step*10,up:10,bt:4});
 const d=G.choose(it,'sovalye');availability.add(d.id);
 assert.equal(G.choose({...it,rar:0,up:0,bt:0,il:step*10+9},'sovalye'),d);
 assert.equal(G.choose(it,'cadi'),null);
}
assert.equal(availability.size,150);
const i={id:99,kind:'gear',cls:'sovalye',il:100,rar:3,slot:'weapon'};
for(const delta of [{il:1},{il:9},{il:Infinity},{il:NaN},{id:0},{id:NaN},{rar:-1},{rar:7},{slot:'ring'},
 {cls:'avci'},{kind:'support'},{unid:true},{uid:'b_1'},{fate:1},{bound:true},{set:'legacy'},{km222:{cls:'avci'}}]){
 assert.equal(G.choose({...i,...delta},'sovalye'),null);
}
console.log({designs:names.size,distinctGeometry:outlines.size,materialCases:palette.size,reachable:availability.size,trianglesMax:peak,forwardZ:range});
