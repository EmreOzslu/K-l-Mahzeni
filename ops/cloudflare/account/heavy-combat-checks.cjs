const A=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const patch=fs.readFileSync(require.resolve('./patch-game.mjs'),'utf8');
const rules=vm.runInNewContext(patch.match(/const heavyRules=([\s\S]+?);\nfor\(const \[prior,next\] of heavyRules/)[1]);
const base=rules[0][0]+[
 'const flowDX07=[1,-1,0,0,1,1,-1,-1],flowDZ07=[0,0,1,-1,1,-1,1,-1];',
 'function updateFlow(dt){flowT-=dt;if(flowT>0||!Z||Z.kind===\'town\')return;flowT=.4;const W=Z.W,H=Z.H;'+rules[1][0],
 ' const sx=Math.floor(P.x),sy=Math.floor(P.z);if(cellAt(Z,sx,sy)!==0)return;if(!flowQueue07||flowQueue07.length!==W*H)flowQueue07=new Int32Array(W*H);const q=flowQueue07;let h=0,t=0;q[t++]=sy*W+sx;FLOW[sy*W+sx]=0;',
 ' while(h<t){const c=q[h++],cx=c%W,cy=(c/W)|0,d=FLOW[c];if(d>40)continue;',
 '  for(let k=0;k<8;k++){const ax=flowDX07[k],ay=flowDZ07[k];const nx=cx+ax,ny=cy+ay;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(Z.grid[n]!==0||FLOW[n]<=d+1)continue;',
 '   if(ax&&ay&&(Z.grid[cy*W+nx]!==0||Z.grid[ny*W+cx]!==0))continue;'+rules[2][0],
 'function bounceProj(p,from){let best=null,bd=7;for(const e of Z.enemies){if(e.dead||p.hit.has(e))continue;'+rules[3][0]+'}return best||null;}',
 'function splash(p,hitE){const hits=[];for(const o of Z.enemies)'+rules[4][0]+'hits.push(o);return hits;}'
].join('\n');
function scenario(opt){
 const stats={clear:0,dist:0};const ctx=vm.createContext({cellAt:(z,x,y)=>x>=0&&y>=0&&x<z.W&&y<z.H?z.grid[y*z.W+x]:1,dist:(x,y,a,b)=>{stats.dist++;return Math.hypot(x-a,y-b);},Z:null,P:null});
 const src=opt?rules.reduce((s,[a,b])=>{A.equal(s.split(a).length,2);return s.replace(a,()=>b);},base):base;
 vm.runInContext(src+'\nthis.api={updateFlow,bounceProj,splash,reset(){FLOW=null;flowT=0;},snapshot(){return FLOW;}};',ctx);
 ctx.run=(dt)=>{ctx.api.updateFlow(dt);};
 return {ctx,stats};
}
const a=scenario(false), b=scenario(true);
let seed=72017965, baseCleared=0,newCleared=0;
const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
for(let g=0;g<9;g++){
 const W=[137,31,59][g%3],H=[93,31,59][g%3],grid=new Uint8Array(W*H);
 for(let k=0;k<grid.length;k++)grid[k]=R()<(g%3===1?.03:.57)?1:0;
 const z={W,H,grid,kind:'dungeon'};a.ctx.Z=b.ctx.Z=z;a.ctx.api.reset();b.ctx.api.reset();
 let last=0;
 for(let i=0;i<80;i++){
  const x=i%17===0?-1:Math.floor(R()*W),y=Math.floor(R()*H);
  if(i%7===0)grid[Math.floor(R()*grid.length)]^=1;
  a.ctx.P=b.ctx.P={x,z:y};a.ctx.run(.5);b.ctx.run(.5);
  const old=a.ctx.api.snapshot(),latest=b.ctx.api.snapshot();
  A.equal(Buffer.compare(Buffer.from(old.buffer),Buffer.from(latest.buffer)),0);
  baseCleared+=W*H;newCleared+=i===0||last>W*H/4?W*H:last;last=0;
  for(const d of latest)if(d!==9999)last++;
 }
}
for(let i=0;i<1500;i++){
 const enemies=Array.from({length:60},(_,j)=>({x:j<2?4:(R()-.5)*100,z:j<2?3:(R()-.5)*100,dead:j>1&&R()<.15}));
 const from={x:0,z:0},p={x:R()*8,z:R()*8,hit:new Set(i%2?[enemies[0]]:[])};
 a.ctx.Z=b.ctx.Z={enemies};A.equal(a.ctx.api.bounceProj(p,from),b.ctx.api.bounceProj(p,from));A.deepEqual(Array.from(a.ctx.api.splash(p,enemies[0])),Array.from(b.ctx.api.splash(p,enemies[0])));
}
A.ok(newCleared<baseCleared);A.ok(b.stats.dist<a.stats.dist*.15);
console.log('Heavy: 720 flow grids identical; clear cells',baseCleared,'→',newCleared,'; 1,500 x 60 combat equivalence; hypot',a.stats.dist,'→',b.stats.dist);
