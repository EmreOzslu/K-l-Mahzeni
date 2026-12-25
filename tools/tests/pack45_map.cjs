/* Exact path outputs, malformed coordinates, cache invalidation and lifetime. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),ab=!!process.argv[2],base=process.argv[2]||root;/* eski kopya verilmezse yalnız bugünkü davranış denetlenir, karşılaştırma ve süre ölçümü atlanır */
const read=(r,f)=>fs.readFileSync(path.join(r,'src/js',f),'utf8');
function astar(r){
 const s=read(r,'arayuz/10b_click.js');
 return new Function(`let Z;const dist=(x,z,a,b)=>Math.hypot(x-a,z-b),lerp=(a,b,t)=>a+(b-a)*t,blocked=(x,z,r)=>Z.grid[Math.floor(z)*Z.W+Math.floor(x)]!==0;`+
 s.slice(s.indexOf('const ASTAR10b_DIR='),s.indexOf('function setGoal('))+
 ';return {path:(z,...p)=>(Z=z,astar(...p)),line:(...p)=>walkLine(...p)}')();
}
const n=astar(root),o=astar(base),z={W:240,H:240,grid:new Uint8Array(57600)};
let seed=72113;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/2**32;
const points=Array.from({length:1200},()=>{const x=10+Math.floor(rand()*210)+.5,y=10+Math.floor(rand()*210)+.5;return[x,y,x+Math.floor(rand()*8)-4,y+Math.floor(rand()*8)-4]});
for(const p of points)assert.deepEqual(n.path(z,...p),o.path(z,...p));
for(const p of [[NaN,2,3,4],[-1,2,3,4],[2,240,3,4],[1,2,Infinity,4],[1,2,3,NaN]])assert.equal(n.path(z,...p),null);
assert.equal(n.line(1,2,NaN,4),false);assert.equal(n.line(Infinity,2,3,4),false);assert.equal(n.line(2,2,2,2),true);
function bench(api,ps){const t=performance.now();for(let j=0;j<9;j++)for(const p of ps)api.path(z,...p);return performance.now()-t;}
const a=[],b=[];if(ab)for(let i=0;i<5;i++){if(i%2){b.push(bench(n,points));a.push(bench(o,points));}else{a.push(bench(o,points));b.push(bench(n,points));}}
const median=x=>x.sort((a,b)=>a-b)[2];
if(ab)console.log({paths:points.length,invalid:7,shortPathOldMs:median(a),shortPathNewMs:median(b)});
const far=Array.from({length:40},()=>[10.5,10.5,120.5+Math.floor(rand()*100),120.5+Math.floor(rand()*100)]);
for(const p of far)assert.deepEqual(n.path(z,...p),o.path(z,...p));
const longA=[],longB=[];if(ab)for(let i=0;i<3;i++){if(i%2){longB.push(bench(n,far));longA.push(bench(o,far));}else{longA.push(bench(o,far));longB.push(bench(n,far));}}
if(ab)console.log({farPaths:far.length,oldMs:longA.sort((a,b)=>a-b)[1],newMs:longB.sort((a,b)=>a-b)[1]});
const nav=read(root,'dunya/99y_nav11.js'),oldnav=read(base,'dunya/99y_nav11.js');
function navtest(s){
 let now=0,count=0,disposed=0,opacity=0,scales=0;
 const geom=function(){},mesh=function(){this.material={};this.rotation={};this.position={set(){}};this.scale={setScalar(){scales++;}};};
 const Z={kind:'dungeon',inter:[],enemies:[],lord:{doorIt:null},exitIt:{hidden:true}},TOWN={},P={x:1,z:1},XTICK=[];
 const context={THREE:{CylinderGeometry:geom,RingGeometry:geom,Mesh:mesh,MeshBasicMaterial:geom},disposeZone(){disposed++},TOWN,Z,P,XTICK,performance:{now:()=>now},walkLine:()=>{count++;return true},T16:x=>x,lordStopsDescent46:()=>true,setInterval(){},drawMap(){},document:{},mmc:{}};
 const api=vm.runInNewContext(s+';({NAV11,lordNav11,beamAt11,disposeZone,XTICK})',context);
 assert.equal(api.lordNav11(Z),null);
 const guard={x:5,z:5,guard:true};Z.enemies.push(guard);
 const pin=api.lordNav11(Z);
 if(s===nav){assert.equal(pin.target,guard);P.x=3;api.lordNav11(Z);guard.x=7;assert.equal(api.lordNav11(Z).x,7);assert.ok(count>=3);}
 else assert.equal(pin,null);
 for(let i=0;i<100;i++){const old={group:{add(){}}};api.beamAt11(old,1,1,3);api.disposeZone(old);}
 Z.group={add(){}};api.beamAt11(Z,1,1,3);TOWN.group={add(){}};api.beamAt11(TOWN,1,1,3);api.disposeZone(TOWN);
 assert.equal(disposed,101);
 if(s===nav)assert.equal(api.NAV11.beams.length,2);
 else assert.equal(api.NAV11.beams.length,102);
 assert.ok(api.NAV11.beams.some(b=>b.z===TOWN));assert.ok(api.NAV11.beams.some(b=>b.z===Z));
 return {retained:api.NAV11.beams.length,visitsPerTick:api.NAV11.beams.length};
}
console.log({beamsOld:navtest(oldnav),beamsNew:navtest(nav)});
function canvasTest(s){
 let saves=0,restores=0;
 const ctx={THREE:{CylinderGeometry:function(){}},disposeZone(){},TOWN:{},Z:{kind:'town',wellEntry21:{}},P:{x:0,z:0},cam:{zoom:1},K21:{cx:0,cz:0},tk21:()=>'',document:{},performance:{now:()=>0},XTICK:[],setInterval(){},drawMap(){return 123},mmc:{save(){saves++},restore(){restores++},beginPath(){throw Error('lost canvas state')}}};
 const result=vm.runInNewContext(s+';drawMap()',ctx);
 assert.equal(result,123);return {saves,restores};
}
assert.deepEqual(canvasTest(nav),{saves:1,restores:1});if(ab)assert.deepEqual(canvasTest(oldnav),{saves:1,restores:0});
console.log('Canvas stack restores even when a marker draw throws.');
