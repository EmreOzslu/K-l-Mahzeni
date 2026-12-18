import {ashDeadline,ashHitWindow,ashLoadSample,ashPixelRatio,ashSpritePool} from './steady-render.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {createRequire} from 'node:module';
const THREE=createRequire(import.meta.url)('../../../vendor/three-r147/build/three.min.js');

test('mixed refresh rates keep their phase without catch-up bursts',()=>{
 for(const hz of [60,75,80,90,100,120,144,165]){
  let next=0,count=0,prev=0;
  const load={busy:false,debt:0,hold:0};
  for(let i=0;i<10*hz;i++){
   const t=1000*i/hz;
   if(t<next-3)continue;
   next=ashDeadline(next,t,1000/60);
   ashLoadSample(load,t-prev,t,true);
   prev=t;count++;
   assert.ok(!load.busy);
  }
  assert.equal(count,600);
 }
 assert.equal(ashDeadline(2,100,16),116);
});
test('repeated misses trim embellishments, not isolated hitches or background time',()=>{
 const state={debt:0,hold:0,busy:false};
 ashLoadSample(state,110,110,true);assert.equal(state.busy,false);
 for(let i=0;i<4;i++)ashLoadSample(state,33,143+i*33,true);
 assert.equal(state.busy,true);
 for(let i=0;i<140;i++)ashLoadSample(state,16.67,260+i*16.67,true);
 assert.equal(state.busy,false);
 ashLoadSample(state,500,3200,false);assert.equal(state.debt,0);
 for(const m of [true,false])for(const [w,h] of [[3840,2160],[1366,1024],[844,390]]){
  let last=2;
  for(let i=0;i<6;i++){const r=ashPixelRatio(2,w,h,i,m);assert.ok(r>0&&r<=last);last=r;}
 }
});
test('DPS ring retains exact 4 second boundary and wraps during combat',()=>{
 const data=ashHitWindow();let arr=[];
 for(let i=0;i<5000;i++){
  const t=i*8;
  if(i<3200)for(let j=0;j<(i<1000?1:3);j++){data.add(t,i+j);arr.push([t,i+j]);}
  data.tick(t);
  while(arr.length&&t-arr[0][0]>4000)arr.shift();
  assert.equal(data.v,arr.reduce((n,a)=>n+a[1],0)/4);
  assert.equal(data.count,arr.length);
 }
});
test('reuse sprites with Three r147, reset color and blend, never reclaim unrelated effects',()=>{
 const pool=ashSpritePool(THREE,40),a=new THREE.Texture(),b=new THREE.Texture();
 assert.equal(pool.release(new THREE.Sprite()),false);
 const distinct=new Set();
 for(let i=0;i<500;i++){
  const active=[];
  for(let j=0;j<24;j++){
   const map=i%2?a:b,blend=i%2?THREE.NormalBlending:THREE.AdditiveBlending;
   const s=pool.acquire(map,blend,.75,i%2?0:0xffffff,.3);
   assert.equal(s.material.map,map);assert.equal(s.material.blending,blend);
   assert.equal(s.material.color.getHex(),i%2?0:0xffffff);
   active.push(s);distinct.add(s);
  }
  assert.equal(new Set(active).size,24);
  for(const s of active)assert.ok(pool.release(s));
 }
 assert.equal(distinct.size,24);
});
