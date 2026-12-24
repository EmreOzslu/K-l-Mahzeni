const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict'),path=require('node:path');
const f=process.argv[2]||path.resolve(__dirname,'../../src/js/arayuz/09b_hud.js');
function run(f){
 const s=fs.readFileSync(f,'utf8'),source=s.slice(s.indexOf('const mmc='));
 return vm.runInNewContext(`
 const trace=[];let hypot=0;const dist=(x,z,a,b)=>(hypot++,Math.hypot(x-a,z-b));
 const P={x:61.5,z:61.5,face:0},cam={zoom:1},Z={act:1,W:128,H:128,grid:new Uint8Array(16384).fill(1),seen:new Uint8Array(16384).fill(1),enemies:[],inter:[{x:61,z:61,kind:'portal'}]};
 const ctx=new Proxy({createRadialGradient:()=>({addColorStop(){}})},{get(t,k){return t[k]||((...v)=>trace.push([k,...v]));},set(t,k,v){if(k!=='fillStyle'||typeof v==='string')trace.push([k,v]);return true;}});
 const document={createElement:()=>({getContext:()=>new Proxy({},{get:(t,k)=>t[k]||(()=>({addColorStop(){}})),set:(t,k,v)=>(t[k]=v,true)})})};
 const $=()=>({getContext:()=>ctx}),mmParty=()=>{},mmX=()=>{};
 `+source+`
 for(let i=0;i<280;i++)Z.enemies.push({x:2+(i*29)%125,z:2+(i*43)%125,dead:i%13===0,rar:i%4});
 Z.enemies.push({x:79.5,z:61.5,rar:1},{x:79.499,z:61.5,rar:2},{x:79.501,z:61.5,rar:3},{x:75,z:75,rar:3},{x:NaN,z:0,rar:3});
 Z.grid[61*128+61]=2;Z.grid[60*128+61]=0;drawMap();
 for(let i=0;i<239;i++){P.x=32+i%62;P.z=28+(i*13)%75;P.face=i/3;cam.zoom=i%2?1.2:1;Z.act=i%4;
 Z.allies=i%3?null:[{x:P.x+2,z:P.z+2,dead:false},{x:0,z:0,dead:true}];drawMap();}
 ({trace:JSON.stringify(trace),hypot,frames:240});
 `);
}
const n=run(f);a.ok(n.hypot>0&&n.hypot<9000);
if(process.argv[3]){const b=run(process.argv[3]);a.equal(n.trace,b.trace);console.log({frames:n.frames,identicalTrace:true,hypotBefore:b.hypot,hypotAfter:n.hypot});}
