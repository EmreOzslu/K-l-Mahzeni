/* Fixed slot order means the alpha blend order stays identical on the GPU. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const CLASS='class PSys{';
const render={
 BufferGeometry:class{constructor(){this.attributes={};this.drawRange={start:0,count:Infinity}}setDrawRange(start,count){Object.assign(this.drawRange,{start,count})}setAttribute(k,v){this.attributes[k]=v}},
 BufferAttribute:class{updateRange={offset:0,count:-1};onUpload(fn){this.uploaded=fn;return this}setUsage(){return this}set needsUpdate(v){if(v)this.uploads=(this.uploads||0)+1}},
 ShaderMaterial:class{},Points:class{}
};
function get(source){
 const content=source.slice(source.indexOf(CLASS),source.indexOf('\nconst PA=new PSys'));
 return vm.runInNewContext(content+';PSys',{THREE:render,scene:{add(){}}});
}
const src=process.env.KM_PARTICLE_SOURCE||path.join(__dirname,'../../src/js/cekirdek/03_engine.js');
const Current=get(fs.readFileSync(src,'utf8'));
const Legacy=process.argv[2]?get(fs.readFileSync(process.argv[2],'utf8')):null;
const sys=new Current(32),old=Legacy?new Legacy(32):null;
const fields=['p','v','c','s','a','ml','g','d','gr','s0'];
let seed=178,frames=0;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let t=0;t<420;t++){
 if(t===100||t===250){sys.clear();old?.clear();}
 for(let n=0,count=t%9===0?40:Math.round(rnd()*5);n<count;n++){
  const x=rnd()*2,z=rnd()*3;
  const o=[x,1,z,.2-x/7,rnd(),-z/5,.02+rnd()*.11,.11,[.5,.4,.3],5,1.5,1];
  if(t%23===0)o[6]=0;sys.emit(...o);old?.emit(...o);
  if(o[6]>0){const at=(sys.i+sys.n-1)%sys.n,{start,count}=sys.geo.drawRange;assert(at>=start&&at<start+count);}
 }
 const dt=t%17===0?0:1/(45+t%40);
 sys.update(dt);old?.update(dt);
 const set=new Set(sys.liveSlots.subarray(0,sys.alive));
 assert.equal(set.size,sys.alive);
 const {start,count}=sys.geo.drawRange;
 assert(count>=0&&start>=0&&start+count<=sys.n);
 if(dt>0&&set.size){assert.equal(start,Math.min(...set));assert.equal(start+count-1,Math.max(...set));}
 if(dt>0&&!set.size)assert.equal(count,0);
 for(let i=0;i<sys.n;i++){if(i<start||i>=start+count)assert.equal(sys.a[i],0);assert.equal(sys.slotIndex[i]>=0,sys.l[i]>0);assert.equal(set.has(i),sys.l[i]>0);}
 if(old)for(const f of fields)assert.deepEqual(Array.from(sys[f]),Array.from(old[f]),f+':'+t);
 frames++;
}
sys.clear();assert.equal(sys.alive,0);assert.equal(sys.geo.drawRange.count,0);assert(sys.p.every((v,i)=>i%3!==1||v===-999));
const sparse=new Current(3200);
for(let j=0;j<35;j++)sparse.emit(0,1,0,0,0,0,1,1,[1,1,1],0,0,0);
sparse.update(.01);assert.equal(sparse.geo.drawRange.count,35);
console.log('sparse emitted slots: 3200 baseline to '+sparse.geo.drawRange.count+' submitted vertices');
if(Legacy&&process.env.KM_PARTICLE_TIMING)for(const count of [0,35,150,900]){
 const n=3200, tries=8, samples={before:[],after:[]};
 for(let i=0;i<tries;i++){
  for(const [name,K] of i%2===0?[['before',Legacy],['after',Current]]:[['after',Current],['before',Legacy]]){
   const p=new K(n);for(let j=0;j<count;j++)p.emit(0,1,0,1,1,1,600,1,[1,1,1],1,1,1);
   for(let j=0;j<200;j++)p.update(.01);
   const start=performance.now();for(let j=0;j<1500;j++)p.update(.01);
   samples[name].push(performance.now()-start);
  }
 }
 const med=a=>a.sort((a,b)=>a-b)[tries/2];
 console.log(count+' live',(med(samples.before)).toFixed(2), (med(samples.after)).toFixed(2),'ms/1500 steps');
}
console.log(frames+' fixed-slot frames passed (birth, wrap, expiry, zero delta, zone clear).');
