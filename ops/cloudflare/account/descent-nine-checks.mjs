import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {nineCarve,nineShape,nineTurn,nineRoster,nineStick,nineFresh,nineInstall,nineVault,descentThemes} from './descent-nine.mjs';

const html=process.env.ASH_DESCENT_HTML?fs.readFileSync(process.env.ASH_DESCENT_HTML,'utf8'):'';
function between(a,b){
 const i=html.indexOf(a),j=html.indexOf(b,i+1);
 assert.ok(i>=0&&j>i,a);
 return html.slice(i,j);
}
function flood(z,at){
 const q=[at],seen=new Set(q);
 for(const i of q)for(const k of [i-1,i+1,i-z.W,i+z.W])if(!seen.has(k)&&z.grid[k]===0){q.push(k);seen.add(k);}
 return seen;
}
test('five connected vault plans, no old cells removed, no holes through protected boundaries',()=>{
 const shapes=new Set();
 for(let i=0;i<5;i++){
  const W=38,H=W,grid=new Uint8Array(W*H).fill(1);
  for(let y=15;y<=23;y++)for(let x=15;x<=23;x++)grid[y*W+x]=0;
  const z={floor:i+6,act:0,W,H,grid,pil:new Set(),rooms:[{},{cx:19,cy:19},{}]};nineShape(z);
  const before=grid.slice(),r=nineCarve(z);assert.ok(r);
  const seen=flood(z,19*W+19);
  assert.ok(seen.has(Math.floor(r.z)*W+Math.floor(r.x)));
  for(let k=0;k<grid.length;k++)if(before[k]!==grid[k]){assert.equal(before[k],1);assert.ok(seen.has(k));}
  shapes.add(grid.join(''));
 }
 assert.equal(shapes.size,5);
});
test('vault pays once after both guards and only with space, restarts become memories',()=>{
 const P={x:5,z:5,inv:[]},Z={act:0,floor:2,nineRoom:{x:5,z:5,dx:1,dy:0},nineTheme:1};
 const ctx={P,Z,nineSolo:()=>true,descentThemes,T16:s=>s,nineSound(){},msg(){},sfx(){},banner(){},blocked:()=>false,
  ACTS:[{mobs:['a','b']}],ENEMY:{a:0+1,b:2},ashEnemyRole011:v=>v-1,
  inter:(z,x,y,k,l,c,act)=>({x,z:y,act}),spawnEnemy:(z,id)=>({id}),ashLegionPrize:()=>({rar:2}),
  INV_MAX:0,invCnt:()=>P.inv.length,saves:0,nineCheckpoint:()=>ctx.saves++};
 const build=vm.runInNewContext('('+nineVault+')',ctx);build(Z);
 const camp=Z.nineCamp;camp.act();camp.watch[0].dead=1;camp.act();assert.equal(P.inv.length,0);
 camp.watch[1].dead=1;camp.act();assert.equal(P.inv.length,0);
 ctx.INV_MAX=1;camp.act();camp.act();build(Z);Z.nineCamp.act();
 assert.equal(P.inv.length,1);assert.equal(P.inv[0].nineGrant,'0/2');assert.equal(ctx.saves,1);
});
test('role pair and pressure intervals allow a path out and bound waiting',()=>{
 const pick=vm.runInNewContext('('+nineRoster+')',{ashEnemyRole011:x=>x});
 const list=['axe','bow','brute'],foes={axe:0,bow:1,brute:2};
 assert.equal(pick(list,foes,3,0,'axe'),'brute');assert.equal(pick(list,foes,3,1,'bow'),'axe');
 assert.equal(pick(list,foes,4,0,'bow'),'bow');
 const last={x:2,z:2,t:3,role:1};
 assert.equal(nineTurn(last,0,3.1,2,2),false);assert.ok(nineTurn(last,0,3.1,2,2,2.5));assert.ok(nineTurn(last,0,3.1,12,2));
});
test('thumb response monotonic across dead zones, no jump to full speed',()=>{
 for(const d of [0,.07,.15,.3])for(const curve of [true,false]){
  let prev=0;
  for(let n=0;n<=120;n++){const v=nineStick(n/100,d,curve);assert.ok(v>=prev&&v<=1);prev=v;}
  assert.equal(nineStick(d,d,curve),0);assert.equal(prev,1);
 }
});
test('party channels independent, stale packets suppressed, new zone resets',()=>{
 const p={},z={id:10};
 assert.ok(nineFresh(p,z,'hit',4));assert.ok(nineFresh(p,z,'snap',2));
 assert.ok(!nineFresh(p,z,'hit',4));assert.ok(!nineFresh(p,z,'snap',1));
 assert.ok(nineFresh(p,{id:11},'hit',1));
});
function setup(cls){
 const hooks={},events={},P={cls,load:[],cds:{},eq:{},inv:[],lvl:1},Z={floor:1};
 const ctx={P,Z,ashGearAccept030(){},MODE:'play',T:1,SKILLS:{},ON:{add:(k,fn)=>hooks[k]=fn},nineSolo:()=>true,dmgNum(){},
  addEventListener:(k,fn)=>events[k]=fn,document:{addEventListener(){}},INP:{hold:[true],joy:{id:3}},joyEl:{style:{}},
  nineSound(){},ringFx(){},nineCheckpoint(){},upToast(){},sfx(){},invCnt:()=>0,INV_MAX:1,makeGear:(il,rar,slot)=>({il,rar,slot})};
 vm.runInNewContext('('+nineInstall+')()',ctx);return {P,Z,ctx,hooks,events};
}
test('first win and touch cancellation do not repeat or leave held actions',()=>{
 const {ctx,P,events,hooks}=setup('cadi');
 hooks.kill({nineFirst:true});hooks.kill({nineFirst:true});assert.equal(P.inv.length,1);
 events.blur();assert.equal(ctx.INP.joy,null);assert.deepEqual(ctx.INP.hold,[false]);
});
test('both follow-ups on all eight classes use actual skill ids, no passive or repeated reward',()=>{
 for(const [cls,start,a,b,c,d] of [
  ['sovalye','s_yarma','s_hamle','s_alev','s_kasirga','s_hamle'],
  ['cadi','c_kivilcim','c_atestopu','c_buzmizrak','c_alevduvar','c_kar'],
  ['avci','a_hizli','a_coklu','a_bicak','a_yagmur','a_geri'],
  ['rahip','r_kesik','r_mizrak','r_kangolu','r_kemikzirh','r_dalga'],
  ['arbalet','b_atis','b_sacma','b_bomba','b_takla','b_harpun'],
  ['rahibe','r_kesik','c_atestopu','r_mizrak','c_buzhalka','r_kangolu'],
  ['bekci','s_yarma','s_kalkan','s_ezici','s_hamle','s_kalkan'],
  ['dansci','y_kesik','y_ayna','y_yay','y_dans','y_bicak']
 ]){
  for(const [key,target] of [[a,c],[b,d]]){
   const {ctx,P,hooks}=setup(cls),foe={};
   P.load=[start,key,target];P.cds[target]=3;ctx.SKILLS[target]={n:target};
   for(const k of P.load)if(html)assert.ok(html.includes(k+':{')||html.includes("['"+k+"','"),k);
   hooks.hit(foe,{key:start,call:true},1);hooks.hit(foe,{key},1);assert.equal(P.cds[target],3);
   const opening={key:start},ending={key};ctx.ashGearAccept030(opening);hooks.hit(foe,opening,1);
   ctx.ashGearAccept030(ending);hooks.hit(foe,ending,1);hooks.hit(foe,ending,1);
   assert.equal(P.cds[target],3-(key===a?.8:.55));
  }
 }
});
if(html){
 test('real second hand-authored floor keeps exit, gates and adds a reachable side chamber',()=>{
  const z={floor:2,act:0};nineShape(z);
  vm.runInNewContext(between('const FL557=','/* ---------- ortak malzeme')+between('function gen557(z,F){','/* ---------- tekrar kullanılan')+'gen557(z,FL557[2]);',{z});
  const before=z.grid.slice(),at=Math.floor(z.start.z)*z.W+Math.floor(z.start.x);
  const r=nineCarve(z);assert.ok(r);
  const seen=flood(z,at);assert.ok(seen.has(Math.floor(r.z)*z.W+Math.floor(r.x)));
  for(const k of z.gate557)assert.equal(z.grid[k],before[k]);
 });
 test('base dungeon generator survives 250 seeds including liquid and outdoor layouts',()=>{
  let total=0,seed=1;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const gen=vm.runInNewContext('('+between('function genDungeon(z){','const HOUSES=')+')',{
   ACTS:[{},{liquid:true},{outdoor:true},{},{}],dist:(a,b,c,d)=>Math.hypot(c-a,d-b),pick:a=>a[Math.floor(random()*a.length)],
   RI:(a,b)=>a+Math.floor(random()*(b-a+1)),chance:p=>random()<p});
  for(let i=1;i<=250;i++){
   const z={floor:i,act:Math.floor((i-1)/50),pil:new Set(),boss:i%50===0};nineShape(z);gen(z);
   const at=Math.floor(z.start.z)*z.W+Math.floor(z.start.x),old=flood(z,at),room=nineCarve(z);
   if(!room)continue;total++;
   const after=flood(z,at);for(const k of old)assert.ok(after.has(k));
   assert.ok(after.has(Math.floor(room.z)*z.W+Math.floor(room.x)),String(i));
  }
  assert.ok(total>80);console.log('Rooms in generator fixtures',total);
 });
 test('baked mocap, real r147 quaternions, all classes, 30/60/120 Hz and immediate attack override',()=>{
  const THREE=createRequire(import.meta.url)('../../../vendor/three-r147/build/three.min.js');
  const env={THREE,MODE:'play',Z:{kind:'dungeon'},PANEL:null,LOW:false,SET:{},KOR182:{reduce:{matches:false}},
   enabled173:()=>true,nineSolo:()=>true,ashPressure:{busy:false},ease180:x=>Math.min(1,Math.max(0,x))};
  const layer=vm.runInNewContext(between('const WALKMOCAP348=','{const old348=applyBody180')+'WALKMOCAP348',env);
  assert.equal(Object.keys(layer.gains).length,8);
  for(const cls of Object.keys(layer.gains))for(const hz of [30,60,120]){
   const r={ph:0},p=env.P={cls,rig:r,moving:0},b=new THREE.Bone(),K={s:{},bones:[{n:'spine_01',b,qa:new THREE.Quaternion()}]};
   assert.ok(!layer.gate(r,K,p));assert.ok(layer.gate(r,K,p,true));
   for(let i=0;i<2*hz;i++){
    r.ph+=6/hz;p.moving=i*3/hz;b.quaternion.identity();layer.apply(r,K,p,i*1000/hz);
    assert.ok(Math.abs(b.quaternion.length()-1)<1e-6);
   }
   assert.ok(K.moc348.weight>.95);p.act='swing';layer.apply(r,K,p,2050);assert.equal(K.moc348.weight,0);
  }
 });
}
if(html)test('regional generators: single and multi-part routes across five acts preserve every previously reachable tile',()=>{
 const src=between('function hash2(x,y,s){','return a+(b-a)*u')+'return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}'+
  between('function mulberry(a){','/* ---- signalling:')+between('function LG(z,W){','/* Only the first two standard crypts')+
  between('const THEMES9=[','function bossGen9(z,info)')+
  `function run(z){const info=region9(z);if(info.T.lg&&!info.last)return false;
   seeded(z.floor,()=>info.last?bigGen9(z,info):singleGen9(z,info));return true;}`;
 const run=vm.runInNewContext(`const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)],chance=p=>Math.random()<p;`+src+';run',{
  clamp:(v,a,b)=>Math.min(b,Math.max(v,a)),dist:(x,y,a,b)=>Math.hypot(x-a,y-b)
 });
 let rooms=0,count=0;
 for(let floor=3;floor<=250;floor++){
  if(floor%50===0)continue;
  const z={floor,kind:'dungeon',act:Math.floor((floor-1)/50),pil:new Set()};nineShape(z);
  if(!run(z))continue;
  count++;
  const at=Math.floor(z.start.z)*z.W+Math.floor(z.start.x),before=flood(z,at),room=nineCarve(z);
  if(!room)continue;rooms++;
  const after=flood(z,at);for(const k of before)assert.ok(after.has(k));
  assert.ok(after.has(Math.floor(room.z)*z.W+Math.floor(room.x)),'floor '+floor);
 }
 console.log('Regional routes',count,'vaults',rooms);assert.ok(count>100&&rooms>10);
});
import {descentBlend,descentRadius,descentDecode,descentSync} from './descent-nine.mjs';
test('movement radius is stable across rotation and capped on tablets',()=>{
 for(const [w,h] of [[320,690],[375,812],[412,915],[768,1024],[1024,1366]]){
  const r=descentRadius(w,h);assert.ok(r>=38&&r<=52);assert.equal(r,descentRadius(h,w));
  assert.equal(nineStick(r/r,.15,false),1);
 }
});
test('out of order damage counts once, state snapshots only advance',()=>{
 const peer={},z={id:7,kind:'dungeon',exitIt:{hidden:true,g:{}},seal:{visible:true}};
 for(const n of [3,1,2,5,4,36])assert.ok(nineFresh(peer,z,'hit',n));
 for(const n of [1,2,3,4,5,36])assert.ok(!nineFresh(peer,z,'hit',n));
 for(const n of [5,4,2])if(nineFresh(peer,z,'snap',n))descentSync(z,{nine:n,gate:n===5});
 assert.ok(z.exitIt.g.visible&&!z.exitIt.hidden&&!z.seal.visible);
});
test('interrupted casts blend briefly without leaking poses to another zone',()=>{
 const THREE=createRequire(import.meta.url)('../../../vendor/three-r147/build/three.min.js');
 const K={},B=[new THREE.Bone()],q=B[0].quaternion;
 descentBlend(K,B,1,1,10,.6,1);q.set(0,1,0,0);descentBlend(K,B,2,1,10.01,.01,1);
 assert.ok(q.w>.9);q.set(0,1,0,0);descentBlend(K,B,2,1,10.08,.08,1);assert.equal(q.w,0);
 q.identity();descentBlend(K,B,3,2,10.09,.01,1);assert.equal(q.w,1);
});
if(html&&process.env.ASH_MOTION_BIN)test('both captured banks use continuous normalized rotations',()=>{
 const buf=fs.readFileSync(process.env.ASH_MOTION_BIN);
 const data=new Int16Array(buf.buffer,buf.byteOffset,buf.byteLength/2);
 const bank=JSON.parse(between('const MOCAP588_IDX=', ';').split('=')[1]);
 const bones=JSON.parse(between('const MOCAP455_DATA={keys:12,bones:','],').split('bones:')[1]+']');
 let count=0;
 for(const clip of Object.values(bank).flat()){
  const f=descentDecode(data,clip[5],clip[4],bones.length);count++;
  for(let i=0;i<f.length;i+=4){
   assert.ok(Math.abs(Math.hypot(f[i],f[i+1],f[i+2],f[i+3])-1)<1e-6);
   const b=i-4*bones.length;
   if(b>=0)assert.ok(f[i]*f[b]+f[i+1]*f[b+1]+f[i+2]*f[b+2]+f[i+3]*f[b+3]>=-1e-6);
  }
 }
 assert.equal(count,200);
});
