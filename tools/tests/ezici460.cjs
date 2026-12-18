const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js'),read=p=>fs.readFileSync('src/js/'+p,'utf8');
const s=read('oynanis/07b_skills.js'),line=s.slice(s.indexOf(' line(s)'),s.indexOf(' circle(s)')).trim().replace(/,$/,'');
const source=read('x/460_ezici_yarik.js');
function play(on,opts={}){
 const P={x:0,z:0,cls:'sovalye',load:[]},fxl=[],scene=new THREE.Scene(),log=[],decals=[];
 const hits=[{id:1,x:0,z:1.4,r:.25},{id:2,x:.3,z:3.5,r:.3},{id:3,x:2,z:2.2,r:.2}];
 let random=0;
 const raw=Math.random;Math.random=()=>{random++;return .43;};
 const c=vm.createContext({THREE,P,fxl,LOW:false,NET:{cosm:false},FX13:{on:true},SET:{nf12:false},KOR182:{reduce:{matches:!!opts.reduce}},
  Z:{enemies:hits},SKILLS:{},TEX:{crack:1},fwd:()=>[0,1],projWall:(x,z)=>opts.wall&&z>=opts.wall,
  clamp:(x,a,b)=>Math.min(b,Math.max(a,x)),R:(a,b)=>a+(b-a)*Math.random(),
  dealHit:(e,s,m,o)=>log.push(['hit',e.id,m,o]),sfx:x=>log.push(['sfx',x]),
  impactDecal:(...a)=>{log.push(['decal',...a,Math.random()]);const d={m:{visible:true}};decals.push(d);return d;},
  elBurst:(...a)=>log.push(['dust',...a]),breakAt:(...a)=>log.push(['break',...a]),
  TEMAS272:{land:(s,x,z)=>log.push(['land',x,z])},cue262:{phase:()=>false},
  firstSkillImpact07:()=>.24,after:(t,fn)=>{log.push(['time',t]);fn();},
  addFx:(m,life,upd)=>{scene.add(m);fxl.push({m,life,upd});}});
 try{
  vm.runInContext((on?source:'const YARIK460={draw:()=>false};')+'\nconst X={'+line+'};',c);
  random=0;vm.runInContext('X.line',c)({key:opts.other?'b_other':'s_ezici',area:1,p:{len:4.6,w:2.2},sk:{el:'phys'}});
  return {log:JSON.stringify(log),random,fxl,decals};
 }finally{Math.random=raw;}
}
const a=play(false),b=play(true);assert.equal(a.log,b.log);assert.equal(a.random,b.random);assert.equal(b.fxl.length,1);
const e=b.fxl[0];assert(b.decals.every(q=>!q.m.visible));
assert.equal(e.m.name,'ezici460-yarik');
const p=e.m.geometry.attributes.position,d=e.m.geometry.attributes.pulse460;
const n=e.m.geometry.drawRange.count;
assert(Math.abs(p.getZ(0)-1.7)<1e-5);
assert(Math.abs(Math.max(...Array.from({length:n},(_,i)=>p.getZ(i)))-4.6)<1e-5);
let floor=0;for(let i=0;i<n;i++)if(p.getY(i)<.054){floor++;assert(d.getY(i)<=.200001);}
assert(floor>25&&d.getX(59)>d.getX(5));
e.upd(e.m,.5);assert.equal(e.m.material.uniforms.age460.value,e.life*.5);
const clipped=play(true,{wall:2.85});assert.equal(clipped.log,b.log);
const p2=clipped.fxl[0].m.geometry;assert(Math.max(...Array.from({length:p2.drawRange.count},(_,i)=>p2.attributes.position.getZ(i)))<3);
for(const opts of [{reduce:true},{other:true},{wall:1.6}]){const x=play(true,opts),y=play(false,opts);assert.equal(x.log,y.log);assert.equal(x.fxl.length,0);assert(x.decals.every(z=>z.m.visible));}
console.log('Real line attack: contact/targets/timing/RNG byte equal, crack walks from 1.7 to 4.6, clips at wall, transparent ground.');
