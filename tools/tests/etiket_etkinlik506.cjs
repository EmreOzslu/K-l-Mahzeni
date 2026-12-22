const fs=require('fs'),vm=require('vm'),a=require('node:assert/strict');
function code(file,start,end){const s=fs.readFileSync(file,'utf8');return s.slice(s.indexOf(start),s.indexOf(end,s.indexOf(start)+start.length));}
const path=require('node:path'),root=path.resolve(__dirname,'../..');
const engine=path.join(root,'src/js/cekirdek/03_engine.js'),events=path.join(root,'src/js/oynanis/08_events.js');
function projection(file){
 const s=fs.readFileSync(file,'utf8');return s.split('\nfunction toScreen(')[1].split('\nfunction ')[0].split('\n/*')[0].trim().replace(/\n$/,'');
}
function runner(e,p){
 /* The conversion is extracted verbatim; projection inputs stand in for Three's Vector3. */
 const k=projection(e).slice(0,projection(e).indexOf(';}')+2);
 const opts=code(p,'const labelXY08=','function hideZoneLabels');
 const regular='function toScreen('+k;
 const instrumented=regular.replace(/return\[/g,'return (arrays++,[').replace(/(1\.15)\];/g,'$1]);').replace(/sx,sy,v\];/g,'sx,sy,v]);');
 return vm.runInNewContext(`
 let arrays=0,trace=[],camera={offset:0},P={x:0,z:0},SET={hideNormal:false,pick:1},VP03={w:720,h:400},Z;
 const dist=(x,z,px,pz)=>Math.hypot(x-px,z-pz),isUpgrade=()=>-1,esc=x=>x;
 const _v3={set(x,y,z){Object.assign(this,{x,y,z});return this;},project(c){this.x=this.x/16+c.offset;this.y=(this.z-this.y)/18;this.z=.3;}};
 let id=0; function node(){const item=id++;return {style:new Proxy({},{set(t,k,v){trace.push([item,k,v]);return Reflect.set(t,k,v);}})}}
 const document={createElement:node},LBL={appendChild(){}};
 `+instrumented+opts+`
 Z={kind:'town',ground:Array.from({length:28},(_,i)=>({el:node(),x:(i%8-4)*2.2,z:(i%5-2)*3,g:{position:{y:0}},kind:'item',it:{kind:'gear',rar:i%4}})),labels:Array.from({length:17},(_,i)=>({x:(i%5-2)*5,z:(i%7-3)*3,y:1.8,t:'L'+i}))};
 for(let i=0;i<900;i++){
  P.x=Math.sin(i/30)*8;P.z=Math.cos(i/30)*4;camera.offset=Math.cos(i/24)*.6;
  if(i===300)VP03.w=1080;if(i===400)Z.kind='dungeon';if(i===500)SET.hideNormal=true;if(i===600)SET.pick=3;if(i===700)Z.kind='town';
  updateLabels();
 }
 JSON.stringify({trace,arrays});
 `);
}
const y=JSON.parse(runner(engine,events));let x=null;
if(process.argv[2]&&process.argv[3]){x=JSON.parse(runner(process.argv[2],process.argv[3]));a.deepEqual(x.trace,y.trace);a.equal(x.arrays,33500);}
a.equal(y.trace.length,27368);a.equal(y.arrays,0);
const fn=vm.runInNewContext(code(events,'function belowEventEnemyCap08','function updateEvents')+'belowEventEnemyCap08');
let seed=12345;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
let cases=0;
for(let q=0;q<6000;q++){
 const set=Array.from({length:Math.floor(rand()*240)},()=>({ev:rand()<.4,breach:rand()<.6,dead:rand()<.3}));
 for(const [type,cap] of [['ev',10],['breach',16]]){
  a.equal(fn(set,type,cap),set.filter(e=>e[type]&&!e.dead).length<cap);cases++;
 }
}
const z=Array.from({length:160},()=>({ev:true,breach:true,dead:false}));
let beforeReads=0,afterReads=0;
for(let i=0;i<120;i++)for(const [type,cap] of [['ev',10],['breach',16]]){
 const old=new Proxy(z,{get(t,k,r){if(/^\d+$/.test(String(k)))beforeReads++;return Reflect.get(t,k,r);}});
 const n=new Proxy(z,{get(t,k,r){if(/^\d+$/.test(String(k)))afterReads++;return Reflect.get(t,k,r);}});
 a.equal(old.filter(e=>e[type]&&!e.dead).length<cap,fn(n,type,cap));
}
console.log(JSON.stringify({label:{frames:900,checkedWrites:y.trace.length,beforeArrays:x?.arrays,afterArrays:y.arrays},events:{parityCases:cases,cappedQueries:240,beforeReads,afterReads,beforeResultArrays:240,afterResultArrays:0}}));
