
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const original=fs.readFileSync(path.resolve(__dirname,'../../../src/js/cekirdek/03_engine.js'),'utf8');
const src=original.slice(original.indexOf('class PSys{'),original.indexOf('const PA=new PSys'));
const p=fs.readFileSync(path.join(__dirname,'patch-game.mjs'),'utf8').split('\n').find(s=>s.startsWith('const particleRange='));
const patch=JSON.parse(p.slice('const particleRange='.length,-1));assert.equal(src.split(patch[0]).length,2);
const create=js=>new Function('THREE','scene',js+'\nreturn PSys;')({
 BufferGeometry:class{constructor(){this.attributes={};this.drawRange={start:0,count:0};}setAttribute(k,v){this.attributes[k]=v;}setDrawRange(start,count){this.drawRange.start=start;this.drawRange.count=count;}},
 BufferAttribute:class{constructor(a,n){this.array=a;this.itemSize=n;this.updateRange={offset:0,count:-1};}setUsage(){return this;}onUpload(f){this.upload=f;return this;}},
 ShaderMaterial:class{},Points:class{}
},{add(){}});
const Baseline=create(src),New=create(src.replace(patch[0],()=>patch[1]));
let seed=7;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
const a=new Baseline(2200,true),b=new New(2200,true),stats={base:[0,0,0],next:[0,0,0]};
const snap=o=>Object.fromEntries(['position','alpha','size','color'].map(k=>[k,Float32Array.from(o.geo.attributes[k].array)]));
const range=o=>['position','alpha','size'].map(k=>Math.max(0,o.geo.attributes[k].updateRange.count));
for(let j=0;j<900;j++){
 for(const x of [a,b])for(const attr of Object.values(x.geo.attributes))attr.updateRange.count=-1;
 const prev=snap(b),n=j%21===0?240:(j%5===0?11:0);
 for(let m=0;m<n;m++){
  const args=[rnd(),rnd(),rnd(),rnd(),-rnd(),rnd(),rnd()*.7+.38,.1,[.8,.5,.3],rnd(),rnd(),m%9===0?.6:0,.8];
  a.emit(...args);b.emit(...args);
 }
 if(j%173===0&&j){a.clear();b.clear();}
 const dt=j%743===0?0:1/60;a.update(dt);b.update(dt);
 for(const k of ['position','alpha','size','color']){
  const x=a.geo.attributes[k].array,y=b.geo.attributes[k].array,r=b.geo.attributes[k].updateRange;
  assert.deepEqual(x,y);
  for(let i=0;i<y.length;i++)if(prev[k][i]!==y[i])assert.ok(r.count>0&&i>=r.offset&&i<r.offset+r.count,k+' range did not include '+i);
 }
 assert.deepEqual(a.geo.drawRange,b.geo.drawRange);assert.equal(a.alive,b.alive);
 for(const [key,obj] of [['base',a],['next',b]])range(obj).forEach((n,i)=>stats[key][i]+=n);
}
assert.ok(stats.next[1]<stats.base[1]&&stats.next[2]<stats.base[2]);
console.log('Particle upload ranges (position, opacity, size), identical visual state across 900 frames: ',JSON.stringify(stats));

const raw=fs.readFileSync(path.join(__dirname,'patch-game.mjs'),'utf8').split('\n').find(s=>s.startsWith('const particleEmit='));
const emitter=JSON.parse(raw.slice('const particleEmit='.length,-1));
function samples(source){
 let seed=51;const out=[];
 const GROUND_DUST_WHITE334=[1,1,1],SURFACE_HAZE276=.41,Z={kind:'dungeon'},qn=n=>Math.max(1,Math.round(n*.7)),seen=new Set();
 const PN={emit(...a){seen.add(a[8]);a[8]=[...a[8]];out.push(a);}};
 const R=(a,b)=>a+(b-a)*((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
 const doIt=new Function('PN','R','qn','GROUND_DUST_WHITE334','SURFACE_HAZE276','Z',source+'\nreturn {smoke,blood};')(PN,R,qn,GROUND_DUST_WHITE334,SURFACE_HAZE276,Z);
 for(let i=0;i<180;i++){doIt.smoke(1,.3,2,24,null,1,1);doIt.smoke(1,.1,2,6,null,1,1,SURFACE_HAZE276);doIt.blood(2,2,2,21,i%2?null:1);}
 return {out,size:seen.size};
}
const sa=samples(emitter[0]),sb=samples(emitter[1]);assert.deepEqual(sa.out,sb.out);assert.equal(sb.size,3);
console.log('Emitter tint assignments carry identical values; distinct input colour arrays:',sa.size,'->',sb.size);
