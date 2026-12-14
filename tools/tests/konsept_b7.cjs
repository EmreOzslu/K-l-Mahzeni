/* Beş Ocak & Gök İşliği registration and skeletal checks.
   KM_B7_BASE can point to the previous finisher for a full parity pass. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=process.env.KM_B7_ROOT||path.resolve(__dirname,'../..');
const src=process.env.KM_B7_SOURCE||path.join(root,'src/js/x');
const assets=process.env.KM_B7_HERO||path.join(root,'assets/hero');
const THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const load=f=>vm.runInNewContext(fs.readFileSync(f,'utf8')+';finish495;',{THREE});
const make=load(path.join(src,'495_konsept_isligi.js'));
const base=process.env.KM_B7_BASE&&load(process.env.KM_B7_BASE);
const rows={sovalye:[1.055,1.512,1.720,.043],cadi:[1.010,1.416,1.634,.036]};
const expected={'sovalye-armor-80-3':{root:'spine_03',second:'upperarm_l',tri:184},
 'cadi-ymra-helm-60':{root:'head',tri:168}};
let same=0,empty=0,added=0;
const summary={};
for(const [cls,row] of Object.entries(rows)){
 const data=fs.readFileSync(path.join(assets,cls+'.glb'));
 const doc=JSON.parse(data.toString('utf8',20,20+data.readUInt32LE(12)));
 const bones=doc.skins[0].joints.map(i=>doc.nodes[i]),ref={skeleton:{bones}};
 for(const slot of ['armor','weapon','helm'])for(let f=0;f<5;f++)for(let step=1;step<=10;step++){
  const level=step*10,family=['ulve','keld','ymra','velk','orvek'][f];
  const id=cls==='sovalye'?'sovalye-'+slot+'-'+level+'-'+f:'cadi-'+family+'-'+slot+'-'+level;
  const d=Object.freeze(cls==='sovalye'?{id,cls,slot,level,f}:{id,cls,slot,il:level,f,m:slot==='weapon'?['orb','wand','staff','staff','wand'][f]:null});
  for(let rar=0;rar<=6;rar++){
   const g=make(d,rar,ref,row),old=base&&base(d,rar,ref,row);
   if(!expected[id]){
    if(!base)continue;
    if(!old){assert.equal(g,null);empty++;continue;}
    for(const key of Object.keys(old.attributes))assert.deepEqual(g.attributes[key].array,old.attributes[key].array);
    assert.deepEqual(g.index.array,old.index.array);same++;continue;
   }
   if(base)assert.equal(old,null);
   assert.ok(g?.userData.konsept495);assert.equal(g.name,id);
   const {position,normal,color,skinWeight,skinIndex}=g.attributes;
   assert.equal(g.index.count/3,expected[id].tri);assert.ok(g.index.count/3<200);
   assert.ok(g.index.array.every(i=>i<position.count));
   for(const a of [position,normal,color,skinWeight])assert.ok(a.array.every(Number.isFinite));
   const faces=Array.from({length:3},()=>new THREE.Vector3());
   for(let j=0;j<g.index.count;j+=3){
    faces.forEach((v,i)=>v.fromBufferAttribute(position,g.index.array[j+i]));
    assert.ok(new THREE.Triangle(...faces).getArea()>1e-9,'collapsed face '+j);
   }
   const used=new Set();
   for(let i=0;i<position.count;i++){
    const a=skinIndex.getX(i),b=skinIndex.getY(i),w=skinWeight.getX(i),v=skinWeight.getY(i);
    assert.equal(bones[a].name,expected[id].root);
    assert.ok(w>=0&&v>=0&&Math.abs(w+v-1)<1e-6);
    if(v>0){assert.equal(bones[b].name,expected[id].second);used.add(bones[b].name);}
   }
   if(expected[id].second)assert.equal(used.size,1);
   g.computeBoundingBox();
   if(cls==='cadi')assert.ok(g.boundingBox.min.y>row[2]+.07);
   assert.equal(make(d,rar,{skeleton:{bones:[]}},row),null);
   summary[id]=[g.index.count/3,position.count,expected[id].root,...used];added++;
  }
 }
}
assert.equal(added,14);if(base){assert.equal(same,91);assert.equal(empty,1995);}
console.log('PASS',{summary,added,same,empty});
