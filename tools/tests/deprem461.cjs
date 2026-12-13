const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js'),read=p=>fs.readFileSync('src/js/'+p,'utf8');
const skills=read('oynanis/07b_skills.js'),combat=read('oynanis/07_combat.js'),fx=read('x/461_deprem_artci.js');
const cut=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b));
function run(enable,flags={}){
 const scene=new THREE.Scene(),fxl=[],log=[],warnings=[],marks=[],time={t:0},P={cls:'sovalye',x:0,z:0};
 const ens=[{id:'center',x:0,z:0,r:.2},{id:'middle',x:3.2,z:0,r:.2},{id:'outer',x:5.2,z:0,r:.2},{id:'away',x:8,z:0,r:.2}];
 const Z={enemies:ens,tele:[],group:scene};
 const oldRand=Math.random;let n=0;Math.random=()=>{n++;return .4;};
 const mat=()=>({visible:true});
 const q=vm.createContext({THREE,fxl,Z,P,NET:{},FX13:{on:true},SET:{nf12:false},KOR182:{reduce:{matches:!!flags.reduce}},LOW:false,
  clamp:(x,a,b)=>Math.min(b,Math.max(a,x)),lerp:(a,b,t)=>a+(b-a)*t,projWall:(x,z)=>flags.wall&&x>=.6,
  tele(o){log.push(['warn',o.shape,o.r,o.r2,o.delay]);o.t=0;o.g=new THREE.Group();o.fill={scale:{setScalar(){}}};Z.tele.push(o);warnings.push(o.g);return o;},
  dealHit(e,s,m,opt){log.push(['hit',e.id,m,time.t,opt.cue262]);},breakAt(x,z,r){log.push(['break',x,z,r]);},BARUT330:{is:()=>false},
  TEX:{crack:0},cue262:{phase:(s,k)=>{log.push(['cue',k]);return false;}},sfx:(...a)=>log.push(['sfx',...a]),shake:x=>log.push(['shake',x]),elBurst:(...a)=>log.push(['dust',...a]),
  impactDecal:(...a)=>{log.push(['decal',...a,Math.random()]);const o=mat();marks.push(o);return {m:o};},
  ringFx:(...a)=>{log.push(['ring',...a,Math.random()]);const o=mat();marks.push(o);return o;},
  addFx(m,life,upd){scene.add(m);fxl.push({m,life,upd});}});
 try{
  vm.runInContext(cut(combat,'function teleHits','function hazard')+
  (enable?fx:'const DEPREM461={show:()=>false};')+'\nconst test={'+cut(skills,' ground(s,t)',' wall(s,t)').trim().replace(/,$/,'')+'};',q);
  n=0;
  vm.runInContext('test.ground',q)({key:flags.other?'other':'s_deprem',area:1,sk:{el:'phys'},p:{self:1,r:3.4,delay:.55,after:1}});
  const pre=fxl.length;
  time.t=.55;vm.runInContext('updateTele',q)(.55);
  const first=fxl.length;
  time.t=1.25;vm.runInContext('updateTele',q)(.70);
  return {log, warnings, marks, n,fxl,pre,first};
 }finally{Math.random=oldRand;}
}
const a=run(false),b=run(true);
assert.equal(JSON.stringify(a.log),JSON.stringify(b.log));assert.equal(a.n,b.n);
assert.equal(b.pre,0);assert.equal(b.first,1);assert.equal(b.fxl.length,2);
assert(b.warnings.every(w=>w.visible));
assert(b.marks.every(w=>!w.visible));assert(a.marks.every(w=>w.visible));
assert.deepEqual(JSON.parse(JSON.stringify(b.log.filter(x=>x[0]==='hit'))),[['hit','center',1,.55,true],['hit','middle',1,.55,true],['hit','middle',.8,1.25,null],['hit','outer',.8,1.25,null]]);
const [first,after]=b.fxl;assert.equal(first.m.name,'deprem461-ilk');assert.equal(after.m.name,'deprem461-artci');
for(const [e,w] of [[first,false],[after,true]]){const g=e.m.geometry,p=g.attributes.position,o=g.attributes.ageMark461;
 for(let k=0;k<g.drawRange.count;k++){const r=Math.hypot(p.getX(k),p.getZ(k));if(w)assert(r>=3.4*.9&&p.getY(k)<.29);else assert(r<=3.4&&p.getY(k)<.70);assert(o.getY(k)<.74);}
}
for(const flags of [{reduce:true},{other:true}]){const o=run(true,flags),q=run(false,flags);assert.equal(JSON.stringify(o.log),JSON.stringify(q.log));assert.equal(o.fxl.length,0);assert(o.marks.every(m=>m.visible));}
const wall=run(true,{wall:true});assert.equal(JSON.stringify(wall.log),JSON.stringify(b.log));
for(const e of wall.fxl){const g=e.m.geometry;for(let k=0;k<g.drawRange.count;k++)assert(g.attributes.position.getX(k)<.600001);}
console.log('Native windup and aftershock warnings, target bands, hits, cues and RNG unchanged; wall clipping and reduced motion tested.');
