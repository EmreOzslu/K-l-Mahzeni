'use strict';
// No test hooks in the shipped game: import the real 173 decoder from source.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const T=require('../../vendor/three-r147/build/three.min.js'), bridge=require('../../editor/klip-kopru.js');
const root=path.resolve(__dirname,'../..');
const source=fs.readFileSync(path.join(root,'src/js/x/173_hareket.js'),'utf8');
const decoder=source.slice(source.indexOf('function decode173('),source.indexOf('function bank173('))+
 source.slice(source.indexOf('function clips173('),source.indexOf('function endStudio173('));
const {decode173,clips173}=vm.runInNewContext(decoder+';({decode173,clips173})',{THREE:T,atob});
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const raw=read(path.join(root,'assets/hareket/sovalye.json'));
const checked=JSON.stringify(raw);
const rest=new Map([['pelvis',{p:new T.Vector3(),q:new T.Quaternion()}],['spine_03',{p:new T.Vector3(),q:new T.Quaternion()}]]);
const model=new Map([...rest].map(([name,b])=>[name,{position:b.p.clone(),quaternion:b.q.clone()}]));
const axis=new T.Vector3(0,1,0);
const options={id:'pilot',title:'Test',rig:'sovalye',duration:1.125,loop:false,segments:17,rest,sample:u=>{
 model.get('pelvis').position.y=.1*Math.sin(Math.PI*u);
 model.get('spine_03').quaternion.setFromAxisAngle(axis,u*.95);
 return model;
}};
const packet=bridge.bake(options);assert.equal((packet.clip.n-1)%17,0);
const asThree=bridge.three(packet,{spine_03:'chest'});
assert(T.AnimationClip.parse(asThree).tracks.some(t=>t.name==='chest.quaternion'));
assert.throws(()=>bridge.three(packet,{spine_03:'pelvis'}));
assert.throws(()=>bridge.three(packet,{spine_03:'__proto__'}));
assert.throws(()=>bridge.bake({...options,duration:11}));
assert.throws(()=>bridge.bake({...options,sample:u=>{const m=options.sample(u);m.get('pelvis').position.x=3;return m;}}));
assert.throws(()=>bridge.stage(raw,packet,'not_a_slot'));
assert.throws(()=>bridge.stage(raw,{...packet,rig:'avci'},'heavy'));
for(const corrupt of [
 x=>x.clip.n++,x=>x.clip.t.push(x.clip.t[0]),x=>x.clip.t[0][2]='bad',x=>x.kemik[0]='../root',
 x=>x.clip.t[1][2]=btoa('\0'.repeat(8*x.clip.n)),x=>x.clip.t[0][0]=-1
]){const x=JSON.parse(JSON.stringify(packet));corrupt(x);assert.throws(()=>bridge.read(x));}
function verify(pkg){
 const trial=bridge.stage(raw,pkg,'heavy');
 assert.equal(Object.keys(trial.klip).length,30);
 for(const k in raw.klip)if(k!=='heavy')assert.deepEqual(trial.klip[k],raw.klip[k]);
 const player=clips173(decode173(trial,'sovalye')).find(c=>c.name==='heavy');
 const portable=T.AnimationClip.parse(bridge.three(pkg));
 assert.equal(player.duration,portable.duration);assert.equal(player.tracks.length,portable.tracks.length);
 let worst=0;
 for(const [i,t] of player.tracks.entries()){
  const counterpart=portable.tracks[i];
  assert.equal(t.name,counterpart.name);assert.deepEqual(Array.from(t.times),Array.from(counterpart.times));
  assert.equal(t.values.length,counterpart.values.length);
  for(let j=0;j<t.values.length;j++)worst=Math.max(worst,Math.abs(t.values[j]-counterpart.values[j]));
 }
 assert(worst<2e-7);assert.equal(JSON.stringify(raw),checked);
 console.log(pkg.id,player.tracks.length,'tracks, unchanged 29/30 slots, max scalar delta versus decode173:',worst);
}
verify(packet);
if(process.argv[2])verify(read(process.argv[2]));
