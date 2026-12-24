'use strict';
/* Runtime source A/B, not a copied implementation; invoke with base commit (default exact P45-04). */
const assert=require('node:assert/strict'),fs=require('node:fs'),cp=require('node:child_process');
const {performance}=require('node:perf_hooks');
const path=require('node:path'),root=path.resolve(__dirname,'../..');
const base=process.argv[2]||'0ede517a443accd5f76739258ee82e80fb9ff080';
const files={col:'src/js/dunya/95_col10.js',ter:'src/js/dunya/99j_terrain10.js',lay:'src/js/dunya/24_layouts.js',util:'src/js/cekirdek/01_util.js',net:'src/js/ag/12_net.js',world:'src/js/dunya/06_world.js'};
function source(file,newer){return newer?fs.readFileSync(path.join(root,file),'utf8'):cp.execFileSync('git',['show',base+':'+file],{cwd:root,encoding:'utf8'});}
const texts={old:{},now:{}};for(const k of ['col','ter','lay']){texts.old[k]=source(files[k],false);texts.now[k]=source(files[k],true);}
const core=source(files.util,false),net=source(files.net,false),world=source(files.world,false);
const line=(s,p)=>{const l=s.split('\n').find(x=>x.startsWith(p));assert.ok(l,p);return l;};
const between=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);assert.ok(i>=0&&j>i,a);return s.slice(i,j);};
const cellAt=new Function(line(world,'const cellAt=')+';return cellAt;')();
const hash2=new Function(line(core,'function hash2')+';return hash2;')();
const mulberry=new Function(line(net,'function mulberry')+';return mulberry;')();
const lerp=new Function(line(core,'const clamp=')+';return lerp;')();
const rand=mulberry(32164),r=(a,b)=>a+rand()*(b-a);
const snap=x=>JSON.stringify(x);
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
function collFns(text,M,measure=true){
 const math=measure?Object.create(Math):Math;if(measure)math.hypot=(...args)=>{M.hypot++;return Math.hypot(...args);};
 const ca=measure?(...args)=>{M.cells++;return cellAt(...args);}:cellAt;
 const blocked=(x,z,r)=>{if(measure)M.blocks.push([x,z,r]);return ((Math.floor(x*3)+Math.floor(z*5))%13===2);};
 return new Function('Math','cellAt','blocked',between(text,'function wallDist10','/* geçidi')+between(text,'function colPush10','{const _me=moveEnt')+'\nlet Z;return {wallDist10,pushOut10,colPush10,zone:z=>{Z=z;}};')(math,ca,blocked);
}
function collisionScene(){
 const W=72,H=64,colG10=new Map(),brk=[];
 const decor=Array.from({length:1500},()=>({x:r(1,W-1),z:r(1,H-1),r:r(.2,.58),off:rand()<.1}));
 for(const c of decor)for(let y=Math.floor(c.z-c.r);y<=Math.floor(c.z+c.r);y++)for(let x=Math.floor(c.x-c.r);x<=Math.floor(c.x+c.r);x++){
   const k=y*4096+x;if(!colG10.has(k))colG10.set(k,[]);colG10.get(k).push(c);
 }
 for(let i=0;i<200;i++)brk.push({x:r(1,W-1),z:r(1,H-1),r:r(.2,.8),dead:rand()<.1});
 const grid=new Uint8Array(W*H);for(let i=0;i<grid.length;i++)grid[i]=(rand()<.15?1:0);
 const actors=Array.from({length:6000},()=>({x:r(0,W),z:r(0,H),r:r(.2,.52)}));
 return {zone:{kind:'dungeon',W,H,grid,colG10,brk},actors};
}
const scene=collisionScene(),wallInputs=[];
for(let i=0;i<9000;i++){const dx=[1,-1,0,0,.2,1.3][i%6],dy=[0,0,1,-1,-.3,.4][i%6];wallInputs.push([r(-3,75),r(-3,67),dx,dy]);}
for(const x of [-1,0,.5,1,71.999,72,NaN,Infinity,-Infinity,Number.MIN_VALUE])for(const y of [0,20.5,NaN,Infinity])wallInputs.push([x,y,-1,.15]);
function collRun(t,meas=true){
 const M={hypot:0,cells:0,blocks:[]},f=collFns(t,M,meas),o=[];
 f.zone(scene.zone);
 for(const a of scene.actors){const v={...a};f.colPush10(v,v.r);o.push(v);}
 const wall=wallInputs.map(a=>f.wallDist10(scene.zone,...a));return {o,wall,M,f};
}
const A=collRun(texts.old.col),B=collRun(texts.now.col);
assert.deepEqual(B.o,A.o);assert.deepEqual(B.wall,A.wall);assert.deepEqual(B.M.blocks,A.M.blocks);
assert.equal(B.M.cells,A.M.cells);assert.ok(B.M.hypot<A.M.hypot);
const sceneHypot=[A.M.hypot,B.M.hypot],sceneBlocks=A.M.blocks.length;
const edgeValues=[-Infinity,-2,-1,-.4,-0,0,Number.MIN_VALUE,.3,.4,1,2,Infinity,NaN];
let nEdge=0;
for(const x of edgeValues)for(const z of edgeValues)for(const cr of [0,.35,1,NaN,-1,Infinity])for(const rr of [0,.3,NaN]){
 const a={x,z},b={x,z};A.f.pushOut10(a,rr,0,0,cr,{});B.f.pushOut10(b,rr,0,0,cr,{});assert.deepEqual(b,a);nEdge++;
}
const collMetrics={actors:scene.actors.length,wallQueries:wallInputs.length,edgeCases:nEdge,sceneHypot,allHypot:[A.M.hypot,B.M.hypot],cellQueries:[A.M.cells,B.M.cells],sceneBlockedCalls:sceneBlocks,allBlockedCalls:A.M.blocks.length};
assert.deepEqual(B.M.blocks,A.M.blocks);

function meteredGrid(a,M){
 return new Proxy(a,{get(t,k){if(typeof k==='string'&&/^\d+$/.test(k))M.reads++;return Reflect.get(t,k,t);}});
}
function terrainFns(t,M,measure=true){
 let part=between(t,'function terOk10','/* karoları');
 if(measure)part=part.replace('function terCell10(z,x,y){','function terCell10(z,x,y){M.samples++;');
 const lift=between(t,'function terLift10','function terPass10');
 return new Function('hash2','lerp','M','const TER10={step:.21,q:.07};let Z;'+part+lift+'return{terGen10,gY10,terLift10,zone:z=>Z=z};')(hash2,lerp,M);
}
const terrains=[];
for(let i=0;i<80;i++){
 const W=64+i%7,H=65+i%5,grid=new Uint8Array(W*H).fill(1),rooms=[];
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(rand()<.55)grid[y*W+x]=0;
 for(let k=0;k<10;k++){
  const x=Math.floor(r(-2,W-5)),y=Math.floor(r(-2,H-5)),w=Math.floor(r(4,16)),h=Math.floor(r(4,16));
  rooms.push({x,y,w,h,pool:k===4&&i%3===0,circ:k===5&&i%5===0});
  for(let a=Math.max(0,x);a<Math.min(W,x+w);a++)for(let b=Math.max(0,y);b<Math.min(H,y+h);b++)grid[b*W+a]=0;
 }
 terrains.push({kind:'dungeon',W,H,grid,rooms,seed:i*1549,floor:1+i%20,start:{x:5.5,z:5.5}});
}
function terrainRun(t,measure=true){
 const M={reads:0,samples:0,generationReads:0,queryReads:0},f=terrainFns(t,M,measure),res=[],samples=[],lifts=[];
 for(const proto of terrains){
  const z={...proto,grid:measure?meteredGrid(proto.grid,M):proto.grid};
  const beforeReads=M.reads;f.terGen10(z);M.generationReads+=M.reads-beforeReads;const afterGen=M.reads;res.push(Buffer.from(bytes(z.h10)));f.zone(z);
  const coords=[[0,0],[.5,.5],[-1,-1],[z.W,z.H],[NaN,0],[Infinity,0],[-Infinity,0],[Number.MAX_VALUE,Number.MAX_VALUE],[Number.EPSILON,-Number.EPSILON]];
  for(let j=0;j<240;j++){const x=((j*7919+z.seed)%((z.W+4)*100))/100-2,y=((j*3571+z.seed)%((z.H+4)*100))/100-2;coords.push([x,y]);}
  for(const [x,y] of coords){samples.push(f.gY10(x,y));const o={position:{x,z:y,y:1.2},userData:{}};f.terLift10(o,z);f.terLift10(o,z);o.position.y=2.6;f.terLift10(o,z);lifts.push(o);}
  M.queryReads+=M.reads-afterGen;
 }
 return {res,samples,lifts,M};
}
const TA=terrainRun(texts.old.ter),TB=terrainRun(texts.now.ter);
assert.deepEqual(TB.res,TA.res);assert.deepEqual(TB.samples,TA.samples);assert.deepEqual(TB.lifts,TA.lifts);
assert.ok(TB.M.reads<TA.M.reads&&TB.M.generationReads<TA.M.generationReads&&TB.M.queryReads<TA.M.queryReads);assert.ok(TB.M.samples<TA.M.samples);
const terMetrics={heightFields:terrains.length,heightBytes:TA.res.reduce((n,a)=>n+a.length,0),heightSamples:TA.samples.length,threeLiftUpdates:TA.lifts.length*3,generationGridReads:[TA.M.generationReads,TB.M.generationReads],queryGridReads:[TA.M.queryReads,TB.M.queryReads],gridReads:[TA.M.reads,TB.M.reads],sampleCalls:[TA.M.samples,TB.M.samples]};
function layoutRun(t,newer,measure=true){
 const M={caveReads:0,layoutNodes:0,galleryNodes:0,layoutArrayLiterals:0,galleryArrayLiterals:0,rectSetCalls:0,rectFillCalls:0,rectFillCells:0};
 let part=between(t,'const LAYOUTS=','{const _gd=genDungeon');
 if(measure){
  assert.ok(part.includes('const n=g.slice();'));
  part=part.replace('const n=g.slice();','const n=track(g.slice());');
  const rectSet='set(x,y,v==null?0:v);}};';assert.ok(part.includes(rectSet));part=part.replace(rectSet,'M.rectSetCalls++;'+rectSet);
  const rectFill='for(let y=y0;y<y1;y++)g.fill(val,y*W+x0,y*W+x1);';if(newer){assert.ok(part.includes(rectFill));part=part.replace(rectFill,'for(let y=y0;y<y1;y++){M.rectFillCalls++;M.rectFillCells+=x1-x0;g.fill(val,y*W+x0,y*W+x1);}');}
  part=part.replace('while(st.length){const c=st.pop()', 'while(st.length){M.layoutNodes++;M.layoutArrayLiterals+='+(!newer?5:0)+';const c=st.pop()');
  part=part.replace('while(head<tail){const c=q[head++]','while(head<tail){M.galleryNodes++;M.galleryArrayLiterals+='+(!newer?1:0)+';const c=q[head++]');
 }
 const track=a=>new Proxy(a,{get(t,k){if(typeof k==='string'&&/^\d+$/.test(k))M.caveReads++;return Reflect.get(t,k,t);}});
 let prng,calls=0;const random=()=>{calls++;return prng();};
 const R=(a,b)=>a+random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),chance=p=>random()<p,pick=a=>a[Math.floor(random()*a.length)],dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
 const f=new Function('R','RI','chance','pick','dist','M','track',part+';return{LGEN,LG,earlyCryptGallery24};')(R,RI,chance,pick,dist,M,track);
 const res=[];
 for(const key of Object.keys(f.LGEN))for(let i=0;i<12;i++){
  prng=mulberry(i*431+7919);calls=0;
  const z={kind:'dungeon',floor:1,seed:i,pil:new Set(),reg9:{T:{lg:'crypt'}}};
  let err=null;try{f.LGEN[key](z);if(key==='crypt')f.earlyCryptGallery24(z);}catch(e){err=String(e);}
  res.push({key,seed:i,calls,err,data:snap({...z,grid:Array.from(z.grid||[]),seen:Array.from(z.seen||[]),pil:Array.from(z.pil)})});
 }
 const rectZ={pil:new Set()},rect=f.LG(rectZ,64),rectProof=[];
 const cases=[
  [{x:2,y:3,w:20,h:21},0],[{x:-3,y:-5,w:20,h:22},2],[{x:55,y:57,w:15,h:15},0],[{x:64,y:0,w:7,h:8},9],
  [{x:2,y:2,w:0,h:20},0],[{x:1,y:1,w:-2,h:12},2],[{x:5.5,y:6.25,w:10.5,h:9},3],
  [{x:15,y:15,w:11,h:9,circ:true},1],[{x:0,y:0,w:64,h:64},undefined],[{x:10,y:10,w:5,h:6},'2'],
  [{x:20,y:20,w:8,h:7},null],[{x:30,y:28,w:4,h:6},NaN],[{x:40,y:32,w:5,h:8},Infinity]
 ];
 for(const [box,value] of cases){rect.rect(box,value);rectProof.push(Array.from(rect.g));}
 return {M,res,rectProof};
}
const LA=layoutRun(texts.old.lay,false),LB=layoutRun(texts.now.lay,true);
assert.deepEqual(LB.res,LA.res);assert.deepEqual(LB.rectProof,LA.rectProof);assert.equal(LB.M.layoutNodes,LA.M.layoutNodes);assert.equal(LB.M.galleryNodes,LA.M.galleryNodes);
assert.ok(LA.M.layoutNodes>0&&LA.M.galleryNodes>0&&LB.M.caveReads<LA.M.caveReads);
assert.ok(LB.M.rectSetCalls+LB.M.rectFillCalls<LA.M.rectSetCalls&&LB.M.rectFillCells>0);
assert.ok(LA.M.layoutArrayLiterals>0&&LB.M.layoutArrayLiterals===0&&LA.M.galleryArrayLiterals>0&&LB.M.galleryArrayLiterals===0);
const layoutMetrics={layouts:LA.res.length,rectExactCases:LA.rectProof.length,rectDispatches:[LA.M.rectSetCalls,LB.M.rectSetCalls+LB.M.rectFillCalls],rectBulkRows:LB.M.rectFillCalls,rectBulkCells:LB.M.rectFillCells,caveReads:[LA.M.caveReads,LB.M.caveReads],layoutNodes:LA.M.layoutNodes,galleryNodes:LA.M.galleryNodes,neighborArrayEvaluations:[LA.M.layoutArrayLiterals+LA.M.galleryArrayLiterals,LB.M.layoutArrayLiterals+LB.M.galleryArrayLiterals],rngCalls:LA.res.reduce((n,x)=>n+x.calls,0),generationErrors:LA.res.filter(x=>x.err).map(x=>[x.key,x.seed,x.err])};
console.log(JSON.stringify({collision:collMetrics,terrain:terMetrics,layout:layoutMetrics,parity:'all outputs, blocked call arguments, Float32 terrain bytes, lifts, grid/rooms/anchors/RNG exact'},null,2));
// Optional uninstrumented source timings; comparative diagnostics, never physical-device FPS.
function bench(fn){let sink;const t=performance.now();sink=fn();assert.ok(sink);return performance.now()-t;}
for(const [name,fa,fb] of [
 ['collision',()=>collRun(texts.old.col,false),()=>collRun(texts.now.col,false)],
 ['terrain',()=>terrainRun(texts.old.ter,false),()=>terrainRun(texts.now.ter,false)],
 ['layouts',()=>layoutRun(texts.old.lay,false,false),()=>layoutRun(texts.now.lay,true,false)]])
{
 fa();fb();const a=[],b=[];for(let i=0;i<5;i++){if(i%2){b.push(bench(fb));a.push(bench(fa));}else{a.push(bench(fa));b.push(bench(fb));}}
 const median=v=>v.sort((a,b)=>a-b)[2].toFixed(2);
 console.log(name+' uninstrumented host median ms A/B: '+median(a)+' / '+median(b));
}
