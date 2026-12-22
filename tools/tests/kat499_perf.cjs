const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict'),path=require('node:path');
const f=process.argv[2]||path.resolve(__dirname,'../../src/js/x/499_kat_tasarimi.js');
function run(f){
 const s=fs.readFileSync(f,'utf8');
 const span=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
 let section=span(' function fixReach',' {const _gd=')+span(' function openings',' /* ---------- görsel yardımcılar')+span(s.includes(' function aliveCount499')?' function aliveCount499':' function hostFloor',' function hostTick');
 section=section.replace('const q=[s];seen[s]','const q=(metrics.queues++,[s]);seen[s]').replace('q=queue;q.length','q=queue;if(!queueUsed){queueUsed=true;metrics.queues++;}q.length').replace('queue=[];','queue=[];let queueUsed=false;').replace('cur.c.push([x,y]);','metrics.coords++;cur.c.push([x,y]);').replace('.filter(e=>!e.dead).length','.filter(e=>!e.dead).length+(metrics.filters++,0)').replace('e=>!e.dead&&!e.boss&&!e.sl499&&inR','e=>(metrics.patrolReads++, !e.dead&&!e.boss&&!e.sl499)&&inR').replace('if(e.dead||e.boss||e.sl499||!inR','if((metrics.patrolReads++,e.dead)||e.boss||e.sl499||!inR');
 return vm.runInNewContext(`
 const metrics={coords:0,queues:0,patrolReads:0,filters:0};
 const D4=[[1,0],[-1,0],[0,1],[0,-1]],FLOORS_PER_ACT=10,MAXFLOOR=50,LOW=false;
 let seed=4,calls=0;
 const rand=()=>{calls++;return ((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)/2**32;};
 const R=(a,b)=>a+(b-a)*rand(), RI=(a,b)=>Math.floor(R(a,b+1)),chance=p=>rand()<p,pick=v=>v[RI(0,v.length-1)];
 const gdep=z=>z.floor/50,kc=z=>({kar:true}),randIn=(_,r)=>({x:r.cx+.5,z:r.cy+.5}),edgeSpot=randIn;
 const dist=(x,y,a,b)=>Math.hypot(x-a,y-b),inR=(r,x,y)=>x>=r.x&&y>=r.y&&x<r.x+r.w&&y<r.y+r.h;
 const fam=()=>['mob'],partyN=()=>3,send=()=>{},msg=()=>{},T=x=>x,spawnEnemy=(z,t,x,y,rar)=>z.enemies.push({x,z:y,rar});
 `+section+`
 const trace=[];
 for(let f=1;f<=250;f++){seed=f+207;calls=0;
 const W=72,H=60,grid=new Uint8Array(W*H).fill(1),rooms=[];
 for(let i=0;i<25;i++){const x=4+i%5*13,y=4+Math.floor(i/5)*11,w=8,h=7,r={x,y,w,h,cx:x+4,cy:y+3};rooms.push(r);
 for(let zy=y;zy<y+h;zy++)for(let zx=x;zx<x+w;zx++)grid[zy*W+zx]=0;
 grid[y*W+x-1]=0;if(i%2===0)grid[(y-1)*W+x+3]=0;if(i%3===0)grid[(y+7)*W+x+4]=0;}
 const z={W,H,grid,rooms,exitRoom:rooms[24],floor:1+(f-1)%50,ff:1+(f-1)%10,enemies:[]};
 for(let i=0;i<110;i++){const r=rooms[i%rooms.length];z.enemies.push({x:r.x+1+i%6,z:r.y+1+i%5,dead:i%5===0,boss:i%21===0});}
 fixReach(z);z.p499=plan(z);hostFloor(z);
 trace.push([calls,z.fix499,Buffer.from(grid).toString('base64'),z.p499,z.enemies]);}
 ({trace:JSON.stringify(trace),metrics});`,{Buffer});
}
const c=run(f);a.equal(c.metrics.coords,0);a.equal(c.metrics.filters,0);a.equal(c.metrics.queues,250);
if(process.argv[3]){const b=run(process.argv[3]);a.equal(c.trace,b.trace);a.ok(c.metrics.patrolReads<b.metrics.patrolReads);console.log({seededFloors:250,baseline:b.metrics,candidate:c.metrics});}
