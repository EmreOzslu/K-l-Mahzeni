const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict'),path=require('node:path');
const candidate=process.argv[2]||path.resolve(__dirname,'../../src/js/arayuz/10b_click.js');
function compile(file){
 const src=fs.readFileSync(file,'utf8');
 const counters={grids:0,bytes:0};
 const api={counters};
 for(const T of [Float32Array,Int32Array,Uint8Array])api[T.name]=new Proxy(T,{construct(t,args){counters.grids++;counters.bytes+=args[0]*t.BYTES_PER_ELEMENT;return new t(...args)}})
 return vm.runInNewContext(`let Z;
 const dist=(x,z,s,t)=>Math.hypot(x-s,z-t),lerp=(a,b,t)=>a+(b-a)*t;
 const blocked=(x,z,r)=>[[-r,0],[r,0],[0,r],[0,-r]].some(([dx,dz])=>Z.grid[Math.floor(z+dz)*Z.W+Math.floor(x+dx)]!==0);
 `+src.slice(src.indexOf('const ASTAR10b_DIR=')>=0?src.indexOf('const ASTAR10b_DIR='):src.indexOf('function astar('),src.indexOf('function setGoal('))+`
 ({run:(z,...points)=>(Z=z,astar(...points)),counters})`,api);
}
let seed=201512;
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/2**32;
const n=compile(candidate),o=process.argv[3]&&compile(process.argv[3]);
let success=0,miss=0,hold=null,holdText=null;
for(let i=0;i<1800;i++){
 const W=i<600?24:i<1200?32:26,H=i<600?26:i<1200?16:24,grid=Array.from({length:W*H},()=>rand()<.27?1:0);
 const points=[1.5,1.5,Math.floor(rand()*(W-2))+1.5,Math.floor(rand()*(H-2))+1.5];grid[W+1]=0;
 if(i%11===0)points[2]=W+1;
 if(i%13===0)points.splice(2,2,1.8,1.6);
 const z={W,H,grid};const r=n.run(z,...points),t=JSON.stringify(r);
 if(o)a.equal(t,JSON.stringify(o.run(z,...points)),`route ${i}`);
 if(hold)a.equal(JSON.stringify(hold),holdText);
 if(r){hold=r;holdText=t;success++;}else miss++;
}
a.equal(n.counters.grids,12);a.ok(success>0&&miss>0);
console.log({cases:success+miss,success,miss,baseline:o?.counters,candidate:n.counters});
