const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),a=require('node:assert/strict');
const f=process.argv[2]||path.resolve(__dirname,'../../src/js/x/545_mahzen_yaratiklari.js'), combat=process.argv[3]||path.resolve(__dirname,'../../src/js/oynanis/07_combat.js');
const core=fs.readFileSync(combat,'utf8'),chunk=core.slice(core.indexOf('function teleHits('),core.indexOf('function hazard('));
const ctx={};
const code=`
 const ENEMY=Object.fromEntries(['zombie','ghoul','drowned','knight','caster','shade'].map(k=>[k,{ai:'stock',hp:50,dmg:10,xp:4,spd:1}]));
 const buildNativeRig545=()=>({root:{position:{copy(){}}}}),KMEN544={build:()=>true}; const NET={on:false};const seeded=(_s,f)=>f();let Z,stockCalls=0,rndCalls=0,hit=[],warn=[],side=[],wall=false;const P={x:0,z:0};
 const angDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),lerp=(a,b,t)=>a+(b-a)*t;
 const losClear=()=>!wall,blocked=()=>wall,guestNet=()=>false;
 function tele(o){o.fill={scale:{set(){},setScalar(){}}};o.g={traverse(){}};o.t=0;Z.tele.push(o);warn.push(o);}
 function enemyHitPlayer(src,dmg,el){hit.push([src?.t,dmg,el]);}
 function enemyAct(e,n,d){e.act=n;e.actDur=d;e.actStamp=(e.actStamp||0)+1;e.actT=0;}
 function spawnEnemy(z,t,x,y,rar,o){z.enemies.push({t,rar,x,y,o,nid:z.enemies.length,rig:buildNativeRig545(),spd:1,d:ENEMY[t],max:30,hp:30,dmg:10,tm:{lane:1},xpm:1});return z.enemies.at(-1);}
 function spawnZone(z){if(z.boss)return;for(let i=0;i<35;i++)spawnEnemy(z,'zombie',i,0,0,{aff:null});spawnEnemy(z,'zombie',0,0,2,{aff:null});spawnEnemy(z,'brute',1,0,0,{hpMul:2});}
 function basicAI(){stockCalls++;return 77;}
 function chase(){side.push('chase')}
 function moveEnt(e,x,z){side.push([x,z]);e.x+=x;e.z+=z}
 `+chunk+fs.readFileSync(f,'utf8')+`
 globalThis.run=()=>{
 const base=ENEMY.zombie, counts={}, movements=[], z0=(floor,seed)=>({kind:'dungeon',act:0,floor,seed,enemies:[],tele:[],group:{remove(){}}});
 for(let seed=1;seed<=250;seed++)for(let n=1;n<=14;n++){
  const a=z0(n,seed);spawnZone(a);const b=z0(n,seed);spawnZone(b);
  if(JSON.stringify(a.enemies)!==JSON.stringify(b.enemies)||a.enemies.length!==37)throw Error('spawn parity');
  const added=a.enemies.filter(e=>KMYAR545.ids.includes(e.t));
  if(n<3||n>12){if(added.length)throw Error('outside scope');}
  else if(added.length<1||added.length>Math.min(4,2+Math.floor((n-3)/3)))throw Error('cap');
  for(const e of added){counts[e.t]=(counts[e.t]||0)+1;if(e.rar!==0||e.x!==e.nid)throw Error('rarity or original slot');}
  if(a.enemies[35].t!=='zombie'||a.enemies[36].t!=='brute')throw Error('guard or spec modified');
 }
 if(basicAI({t:'zombie'},.2,2,1,1,1)!==77||ENEMY.zombie!==base)throw Error('stock AI');
 for(const id of KMYAR545.ids){
  const set=(d=1.9)=>{Z=z0(6,2);P.x=0;P.z=d;hit.length=0;warn.length=0;wall=false;return {t:id,cd:0,act:null,x:0,z:0,r:.35,spd:2,tm:{lane:1},dmg:10,d:ENEMY[id],ail:{}};};
  let e=set();basicAI(e,.016,1.9,0,1.9,1);
  if(!warn.length||e.act==null)throw Error('missing dispatch '+id);
  const sig=warn.map(o=>o.shape).join(',');
  updateTele(.45);if(hit.length)throw Error('hit before tell');
  updateTele(.60);const dmg=hit.reduce((s,t)=>s+t[1],0);
  if(dmg<=0||dmg>10.1)throw Error('unexpected damage '+id+' '+dmg);
  movements.push([id,sig,dmg]);
  e=set();basicAI(e,.016,1.9,0,1.9,1);wall=true;updateTele(1.1);if(hit.length)throw Error('hit through wall '+id);
  e=set();basicAI(e,.016,1.9,0,1.9,1);e.act=null;updateTele(1.1);if(hit.length)throw Error('hit after interrupted tell '+id);
  e=set();basicAI(e,.016,1.9,0,1.9,1);e.dead=1;updateTele(1.1);if(hit.length)throw Error('hit after death '+id);
  e=set();basicAI(e,.016,1.9,0,1.9,1);P.x=12;updateTele(1.1);if(hit.length)throw Error('dodge did not clear '+id);
 }
 let stock={shape:'circle',x:0,z:0,r:1,delay:.5,own:'e',src:null,dmg:5};
 Z=z0(2,2);P.x=P.z=0;wall=true;warn.length=hit.length=0;tele(stock);updateTele(1);if(hit.length!==1)throw Error('unrelated old danger affected');
 return {counts,movements,stockCalls};
 };`;
vm.runInNewContext(code,ctx);
const out=ctx.run();
a.equal(Object.keys(out.counts).length,6);a.equal(out.stockCalls,1);console.log(out);
