// Real browser Worker pilot for source terrain kernel only, never production integration.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
const root=path.resolve(process.argv[2]||''),chrome=process.env.KM_CHROMIUM;
assert(chrome,'KM_CHROMIUM required');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const src=read('src/js/x/65_arazi.js');
const begin=src.indexOf('const AR65='),end=src.indexOf("/* 99j_terrain10",begin);
assert(begin>=0&&end>begin,'source anchors missing');
const hash=read('src/js/cekirdek/01_util.js').split('\n').find(s=>s.startsWith('function hash2('));
assert(hash,'source hash anchor');
const code='const ACTS=[{},{outdoor:true},{},{outdoor:true},{}],lerp=(a,b,t)=>a+(b-a)*t;\n'+hash+'\n'+src.slice(begin,end);
const browser=await chromium.launch({executablePath:chrome,args:['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking']});
try{
 const ctx=await browser.newContext({serviceWorkers:'block'});await ctx.route('**/*',r=>r.abort());const page=await ctx.newPage();
 const out=await page.evaluate(async code=>{
   const kernel=new Function(code+'\nreturn {smGen65,AR65};')();
   const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
   const make=(W,H,seed)=>{
     const rand=rng(seed),grid=new Uint8Array(W*H).fill(1),rooms=[];
     // Seeded, artificial terrain input; the actual smGen65 function consumes it.
     for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)grid[y*W+x]=rand()<.20?1:0;
     for(let i=0;i<12;i++){const x=2+(rand()*(W-14)|0),y=2+(rand()*(H-14)|0),w=8+(rand()*4|0),h=8+(rand()*4|0);rooms.push({x,y,w,h,pool:i%5===0,circ:false});
      for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)grid[yy*W+xx]=0;
     }
     return {W,H,grid,rooms,seed,floor:seed%250,act:seed%5,layout:'rooms',start:{x:4,z:4},exitIt:{x:W-5,z:H-5}};
   };
   const workerSource=code+"\nself.onmessage=e=>{const z=e.data,t=performance.now();smGen65(z);self.postMessage({h:z.h10,v:z.v65,st:AR65.st,computeMs:performance.now()-t},[z.h10.buffer,z.v65.buffer]);};";
   const url=URL.createObjectURL(new Blob([workerSource],{type:'text/javascript'})),w=new Worker(url);
   let timer=null;
   const work=z=>new Promise((ok,bad)=>{
     timer=setTimeout(()=>bad(Error('Worker timeout')),20000);
     w.onmessage=e=>{clearTimeout(timer);ok(e.data)};
     w.onerror=e=>{clearTimeout(timer);bad(Error('Worker error'))};
     const input=structuredClone(z);w.postMessage(input,[input.grid.buffer]);
   });
   function same(a,b){
     const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength),v=new Uint8Array(b.buffer,b.byteOffset,b.byteLength);
     if(u.length!==v.length||!u.every((x,i)=>x===v[i]))throw Error('Terrain differs');
     return u.length;
   }
   const tCold=performance.now();await work(make(48,48,777));const coldRoundTripMs=performance.now()-tCold;
   const pairs=[];
   try{
     for(const [W,H,seed] of [[83,83,81],[124,119,181],[165,151,281]]){
       for(let i=0;i<4;i++){
         const source=make(W,H,seed+i),a=structuredClone(source),orig=source.grid.slice();
         let baseMs,roundTripMs,computeMs,result,mainTimerMs,workerTimerMs;
         const main=async()=>{
           let t=performance.now();const tick=new Promise(ok=>setTimeout(()=>ok(performance.now()-t),0));kernel.smGen65(a);baseMs=performance.now()-t;mainTimerMs=await tick;
         };
         const asyncWork=async()=>{
           let t=performance.now();const tick=new Promise(ok=>setTimeout(()=>ok(performance.now()-t),0));const p=work(source);workerTimerMs=await tick;result=await p;roundTripMs=performance.now()-t;computeMs=result.computeMs;
         };
         if(i%2){await asyncWork();await main()}else{await main();await asyncWork()}
         const equalBytes=same(a.h10,result.h)+same(a.v65,result.v);
         same(source.grid,orig);
         if(JSON.stringify(result.st)!==JSON.stringify(kernel.AR65.st))throw Error('terrain summary differs');
         pairs.push({W,H,seed:source.seed,baseMs,roundTripMs,computeMs,mainTimerMs,workerTimerMs,equalBytes});
       }
     }
   }finally{clearTimeout(timer);w.terminate();URL.revokeObjectURL(url)}
   return {kind:'browser-worker-terrain-kernel-pilot',hostOnly:true,coldRoundTripMs,pairs,
     equalBytes:pairs.reduce((a,b)=>a+b.equalBytes,0),
     caveat:'Synthetic seeded inputs to real source kernel; Worker reduces main-thread occupancy only if observed. Transfer, asynchronous scene integration and game parity still need proof; no runtime adoption.'};
 },code);
 console.log(JSON.stringify(out,null,2));
}finally{await browser.close()}
