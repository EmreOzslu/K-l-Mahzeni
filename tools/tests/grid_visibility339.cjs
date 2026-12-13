const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const text=fs.readFileSync(path.join(__dirname,'../../src/js/dunya/06_world.js'),'utf8');
const ctx=vm.createContext({dist:(ax,az,bx,bz)=>Math.hypot(ax-bx,az-bz)});
vm.runInContext(text.slice(text.indexOf('const cellAt='),text.indexOf('function moveEnt('))+text.slice(text.indexOf('function losClear('),text.indexOf('function randIn('))+';globalThis.testBlocked=blocked;',ctx);
const rng=(s)=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const R=rng(339),W=62,H=51;
const original=(Z,ax,az,bx,bz)=>{
 const n=Math.ceil(Math.hypot(ax-bx,az-bz)/.4);
 for(let i=1;i<n;i++){
  const t=i/n,x=Math.floor(ax+(bx-ax)*t),z=Math.floor(az+(bz-az)*t);
  if(x<0||z<0||x>=Z.W||z>=Z.H||Z.grid[z*Z.W+x]===1)return false;
 }
 return true;
};
for(let mode=0;mode<5;mode++){
 ctx.Z={W,H,grid:Uint8Array.from({length:W*H},()=>R()<mode*.027?1:R()<.17?2:0)};
 for(let i=0;i<30000;i++){
  const ax=R()*67-2,az=R()*56-2;
  const x=[ax,Math.floor(ax),ax+R()*30-15][i%3],z=[az,Math.floor(az),az+R()*30-15][(i/3|0)%3];
  assert.equal(ctx.losClear(ax,az,x,z),original(ctx.Z,ax,az,x,z),[mode,ax,az,x,z]);
 }
}
const oldBlocked=(Z,x,y,r)=>{
 const solid=(x,y)=>{x=Math.floor(x);y=Math.floor(y);return x<0||y<0||x>=Z.W||y>=Z.H||Z.grid[y*Z.W+x]!==0;};
 return solid(x-r,y-r)||solid(x+r,y-r)||solid(x-r,y+r)||solid(x+r,y+r);
};
for(let mode=0;mode<5;mode++){
 ctx.Z={W,H,grid:Uint8Array.from({length:W*H},()=>R()<mode*.097?1:R()<.11?2:0)};
 for(let i=0;i<30000;i++){
  const x=i%9===0?Math.floor(R()*67-2):R()*67-2,y=i%7===0?Math.floor(R()*56-2):R()*56-2,r=[0,.01,.12,.28,.45,.95,1.7,-.2,NaN][i%9];
  assert.equal(ctx.testBlocked(x,y,r),oldBlocked(ctx.Z,x,y,r),[mode,x,y,r]);
 }
}
let reads=0,grid=new Uint8Array(100);
ctx.Z={W:10,H:10,grid:new Proxy(grid,{get(t,k){reads++;return t[k];}})};
assert.equal(original(ctx.Z,.31,.55,9.61,.55),true);
const old=reads;reads=0;
assert.equal(ctx.losClear(.31,.55,9.61,.55),true);
assert.equal(old,23);assert.equal(reads,10);
assert.equal(ctx.losClear(-1,-1,-4,-1),false);
assert.equal(ctx.losClear(0,0,0,0),true);
assert.equal(ctx.losClear(0,0,NaN,0),true);
reads=0;assert.equal(oldBlocked(ctx.Z,4.5,4.5,.28),false);assert.equal(reads,4);
reads=0;assert.equal(ctx.testBlocked(4.5,4.5,.28),false);assert.equal(reads,1);
console.log('339: 300,000+ grid parity checks; LOS 23→10, same-tile collision 4→1');
