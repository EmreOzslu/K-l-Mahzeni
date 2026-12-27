'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{sourceParts,makeFactory}=require('./perf_x754_queue_core.cjs');
const [repo,base,candidate,out]=process.argv.slice(2);if(!out)throw Error('repo before after out');
const T=require(path.join(repo,'vendor/three-r147/build/three.min.js'));
const factories=[makeFactory(sourceParts(base)),makeFactory(sourceParts(candidate))];
function fixture(w,pin){
 const scene=new T.Scene(),S={kuy:[],gor:new WeakSet(),sicak:new WeakMap()},G={lost:false},zone={id:1},calls=[],props=new WeakMap(),canvas=new EventTarget(),counts={bosalt:0,bind:0,ext:0};
 let fail=false;
 const renderer={domElement:canvas,properties:{get(t){if(!props.has(t))props.set(t,{});return props.get(t)}},initTexture(t){calls.push('tex:'+t.name);this.properties.get(t).__version=t.version;},compile(ts){const o=ts.children.at(-1);calls.push('compile:'+o.name);if(fail)throw Error('compile-fixture')}};
 canvas.addEventListener('webglcontextlost',()=>G.lost=true);canvas.addEventListener('webglcontextrestored',()=>G.lost=false);
 const api=factories[w](T,renderer,scene,S,G,pin,true,{zone,bosalt:()=>counts.bosalt++,bindProgram754:()=>counts.bind++,shaderExt754:()=>++counts.ext});
 function texture(name,ready=true){const t=new T.DataTexture(new Uint8Array([1,2,3,255]),1,1);t.name=name;if(ready)t.needsUpdate=true;return t}
 const t1=texture('texture-1'),t2=texture('texture-2'),t3=texture('not-ready',false);
 const m=new T.MeshBasicMaterial({map:t1}),m2=new T.MeshBasicMaterial({map:t2}),m3=new T.MeshBasicMaterial({map:t3}),shader=new T.ShaderMaterial();
 shader.userData.foo=1;shader.customTexture=t1;
 const mesh=(name,mat)=>{const o=new T.Mesh(new T.BoxGeometry(),mat);o.name=name;scene.add(o);return o;};
 const a=mesh('A',m),b=mesh('B',[m,m2]),c=mesh('C',m3),d=mesh('D',shader);
 S.sicak.set(zone,1);
 function drain(){let n=0;while(S.kuy.length&&n++<100)try{api.birIs()}catch(e){calls.push('throw:'+e.message)}}
 const snap=()=>({...api.state(),seen:[m,m2,m3,shader].map(x=>S.gor.has(x)),parents:[a,b,c,d].map(x=>!!x.parent),calls:[...calls],counts:{...counts}});
 return {scene,S,G,zone,canvas,api,snap,drain,a,b,c,d,m,m2,m3,shader,t1,t2,t3,calls,fail:v=>fail=v};
}
const normal=[],life=[];
for(const pin of [false,true])for(const mode of ['normal','repeat','replace','remove','retry','zone']){
 const states=[];
 for(const w of [0,1]){
  const f=fixture(w,pin),snapshots=[];f.api.artim();snapshots.push(f.snap());
  if(mode==='repeat')f.api.artim();
  if(mode==='replace')f.a.material=f.m2;
  if(mode==='remove')f.scene.remove(f.a);
  if(mode==='retry')f.fail(true);
  if(mode==='zone')f.api.zone({id:2});
  f.drain();snapshots.push(f.snap());
  if(mode==='retry'||mode==='replace'){f.fail(false);f.api.artim();f.drain();snapshots.push(f.snap());}
  states.push(snapshots);
 }
 assert.deepEqual(states[0],states[1],pin+' '+mode);normal.push({pin,mode,states:states[1]});
}
for(const pin of [false,true]){
 const rows=[];
 for(const w of [0,1]){
  const f=fixture(w,pin);f.api.gordum(); // known material ownership before loss
  f.S.gor.delete(f.m);f.S.gor.delete(f.m2);f.S.gor.delete(f.m3);f.S.gor.delete(f.shader);
  f.api.artim();const before=f.snap();f.scene.remove(f.a);
  f.canvas.dispatchEvent(new Event('webglcontextlost'));const lost=f.snap();
  f.api.artim();const rescan=f.snap();
  f.canvas.dispatchEvent(new Event('webglcontextrestored'));const restored=f.snap();
  f.api.artim();f.drain();const after=f.snap();rows.push({before,lost,rescan,restored,after});
 }
 assert(rows[0].before.n>0);assert(rows[0].lost.n>0);
 for(const k of ['n','tex','nodes','mats']){assert.equal(rows[1].lost[k],0);assert.equal(rows[1].rescan[k],0);assert.equal(rows[1].restored[k],0);}
 assert.equal(rows[1].restored.warm,false);assert(rows[1].restored.seen.every(x=>!x));
 assert.equal(rows[1].after.n,0);assert.equal(rows[1].after.nodes,0);assert.equal(rows[1].after.mats,0);
 life.push({pin,baseline:rows[0],candidate:rows[1]});
}
const result={three:T.REVISION,normal,life};fs.writeFileSync(out,JSON.stringify(result,null,2));
console.log(JSON.stringify({normal:normal.length,life:life.map(x=>({pin:x.pin,before:x.baseline.before.n,baseLost:x.baseline.lost.n,candidateLost:x.candidate.lost.n,baseRestoreWarm:x.baseline.restored.warm,candidateRestoreWarm:x.candidate.restored.warm,baseRestoreRefs:x.baseline.restored.n,candidateRestoreRefs:x.candidate.restored.n}))}));
