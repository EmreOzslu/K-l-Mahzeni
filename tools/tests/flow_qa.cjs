const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict'),path=require('node:path');
const f=process.argv[2]||path.resolve(__dirname,'../../src/js/oynanis/07_combat.js');
function run(f){
 const s=fs.readFileSync(f,'utf8');let section=s.slice(s.indexOf('let FLOW='),s.indexOf('/* ---------- enemies'));
 section=section.replace(/\[1,-1,0,0,1,1,-1,-1\]\[k\]/g,'(offsets++,[1,-1,0,0,1,1,-1,-1][k])').replace(/\[0,0,1,-1,1,-1,1,-1\]\[k\]/g,'(offsets++,[0,0,1,-1,1,-1,1,-1][k])').replace('new Int32Array(W*H)','(alloc++,new Int32Array(W*H))');
 return vm.runInNewContext(`let Z,P,alloc=0,offsets=0;
 const cellAt=(z,x,y)=>x<0||y<0||x>=z.W||y>=z.H?1:z.grid[y*z.W+x];
 `+section+`
 const trace=[];let seed=19;
 for(let j=0;j<180;j++){
  const W=j<60?35:j<120?41:39,H=j<60?30:j<120?31:35;
  const grid=new Uint8Array(W*H);for(let i=0;i<grid.length;i++)grid[i]=(((seed=Math.imul(seed,1664525)+1013904223|0)>>>26)>47)?1:0;
  Z={W,H,grid,kind:j%13===0?'town':'dungeon'};P={x:Math.floor(W/2)+.4,z:Math.floor(H/2)+.3};
  grid[Math.floor(P.z)*W+Math.floor(P.x)]=j%9===0?1:0;
  updateFlow(.41);
  if(j%4===0)updateFlow(.01);
  trace.push([FLOW&&Array.from(FLOW),FLOW&&Array.from({length:20},(_,i)=>flowDir({x:(i*29%W)+.3,z:(i*31%H)+.2}))]);
 }
 ({trace:JSON.stringify(trace),offsets,alloc});
 `);
}
const c=run(f);a.equal(c.alloc,3);a.equal(c.offsets,0);
if(process.argv[3]){const b=run(process.argv[3]);a.equal(c.trace,b.trace);console.log({fieldCases:180,vectorProbes:3580,queues:[b.alloc,c.alloc],localOffsetExpressionEvaluations:[b.offsets,c.offsets]});}
