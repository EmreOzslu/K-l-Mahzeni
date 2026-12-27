#!/usr/bin/env node
'use strict';
// Original authored clips only. Monotonic dense key retention; no source/asset writes.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),cp=require('node:child_process'),crypto=require('node:crypto');
const {stats,makeSampler,rig}=require('./assets_motion_contact_probe.cjs');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const LIMIT=.002,DRIFT=.005,BUDGET=.01,REST_Y=.02,FOOT=['foot_l','ball_l','foot_r','ball_r'];
const angle=(a,b)=>2*Math.acos(Math.min(1,Math.abs(a.dot(b))))*180/Math.PI;
const horizontal=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const intRaw=b=>Int16Array.from({length:b.length/2},(_,i)=>b.readInt16LE(i*2));
function encodeFrame(e,cift){
 const out=[e.i],Q=q=>out.push(...[q.x,q.y,q.z,q.w].map(v=>Math.round(v*32767))),P=p=>out.push(...[p.x,p.y,p.z].map(v=>Math.round(v*8000)));
 e.q.forEach(Q);P(e.p);Q(e.a[1]);P(e.a[0]);if(cift){if(!e.b)throw Error('dual weapon source missing');Q(e.b[1]);P(e.b[0]);}
 const buf=Buffer.alloc(out.length*2);out.forEach((v,i)=>{if(!Number.isInteger(v)||v>32767||v<-32768)throw Error('encoding overflow');buf.writeInt16LE(v,i*2)});return buf;
}
function bakeFunctions(ctx,baker){
 const a=baker.indexOf('function ornek(k)'),b=baker.indexOf('const out=[],IDX=[];');
 if(a<0||b<=a)throw Error('bake functions missing');
 vm.runInContext(baker.slice(a,b)+'\nthis.dense=ornek;this.sparse=seyrelt;',ctx);
 return {dense:ctx.dense,sparse:ctx.sparse};
}
function pose(T,S,KEM,q,p,rt){
 S.g.position.set(0,REST_Y,0);const B=KEM.map(n=>S.by[n]);if(B.some(x=>!x))throw Error('missing real skeleton bone');
 B[0].position.copy(p);B.forEach((b,i)=>b.quaternion.copy(q[i]));S.g.updateMatrixWorld(true);
 const pre=FOOT.map(n=>S.by[n].getWorldPosition(new T.Vector3()));
 rt.floor(null,{s:S.g},B,1);
 return {pre,post:FOOT.map(n=>S.by[n].getWorldPosition(new T.Vector3()))};
}
function makeBank(idx,keys,frames){
 const parts=keys.map(t=>encodeFrame(frames[t],idx[5])),bytes=Buffer.concat(parts),r=idx.slice();r[3]=keys.length;r[4]=0;return {bytes,r};
}
function contactMetrics(windows,expected,actual){
 return windows.map(w=>{
  const side=w.side==='right'?3:1,ref=expected[w.startTick].pre[side],base=actual[w.startTick].pre[side];
  let abs=0,drift=0,worst=w.startTick;
  for(let i=w.startTick;i<=w.endTick;i++){
   const a=expected[i].pre[side],b=actual[i].pre[side],e=horizontal(a,b);
   if(e>abs){abs=e;worst=i;}
   drift=Math.max(drift,Math.hypot((b.x-base.x)-(a.x-ref.x),(b.z-base.z)-(a.z-ref.z)));
  }
  return {side:w.side,startTick:w.startTick,endTick:w.endTick,abs,drift,worst};
 });
}
function actualPoses(T,S,src,bank,N){
 const rt=makeSampler(T,src,intRaw(bank.bytes));let points=[];
 for(let i=0;i<=N;i++){const s=rt.sample(bank.r,i/120);points.push(pose(T,S,rt.KEM,s.q,s.p,rt))}
 return points;
}
function measure(T,S,src,bank,frames,expected,windows){
 const rt=makeSampler(T,src,intRaw(bank.bytes)),q=[],pelvis=[],weaponQ=[],weaponP=[],foot=[],horizontalErr=[],actual=[],nonfinite=0;
 for(let i=0;i<frames.length;i++){
  const e=frames[i],s=rt.sample(bank.r,i/120);
  e.q.forEach((a,j)=>q.push(angle(a,s.q[j])));pelvis.push(e.p.distanceTo(s.p));
  weaponQ.push(angle(e.a[1],s.aq));weaponP.push(e.a[0].distanceTo(s.ap));
  if(bank.r[5]){weaponQ.push(angle(e.b[1],s.bq));weaponP.push(e.b[0].distanceTo(s.bp))}
  const p=pose(T,S,rt.KEM,s.q,s.p,rt);actual.push(p);
  for(let j=0;j<4;j++){const d=expected[i].post[j].distanceTo(p.post[j]),h=horizontal(expected[i].post[j],p.post[j]);if(!Number.isFinite(d)||!Number.isFinite(h))nonfinite++;foot.push(d);horizontalErr.push(h)}
 }
 return {quat:stats(q),pelvis:stats(pelvis),weaponQuat:stats(weaponQ),weaponPosition:stats(weaponP),foot:stats(foot),horizontal:stats(horizontalErr),contact:contactMetrics(windows,expected,actual),nonfinite};
}
function selectKeys(baseKeys,frames,idx,windows,measureContact,remaining){
 const keys=baseKeys.slice(),added=[],iterations=[];
 for(;;){
  const bank=makeBank(idx,keys,frames),contacts=measureContact(bank).filter(w=>w.targeted);
  const worst=contacts.reduce((a,b)=>!a||b.abs>a.abs?b:a,null);
  if(!worst||worst.abs<=LIMIT)return {keys,added,iterations,met:true};
  if(added.length>=remaining)return {keys,added,iterations,met:false,reason:'budget'};
  if(keys.includes(worst.worst))return {keys,added,iterations,met:false,reason:'worst retained key'};
  keys.push(worst.worst);keys.sort((a,b)=>a-b);added.push(worst.worst);iterations.push({tick:worst.worst,errorBefore:worst.abs,side:worst.side,startTick:worst.startTick,endTick:worst.endTick});
 }
}
async function main(){
 const root=fs.realpathSync(process.argv[2]),proof=JSON.parse(fs.readFileSync(process.argv[3],'utf8')),out=path.resolve(process.argv[4]);
 if(out.startsWith(root+path.sep)||fs.existsSync(out))throw Error('fresh output outside repo required');
 const git=(...x)=>cp.execFileSync('git',['-C',root,...x],{maxBuffer:64<<20}),release=git('rev-parse','HEAD').toString().trim(),hashes={};
 const get=p=>{const b=git('show',release+':'+p);if(!b.equals(fs.readFileSync(path.join(root,p))))throw Error('source differs from fixed commit '+p);hashes[p]=sha(b);if(proof.hashes[p]&&proof.hashes[p]!==hashes[p])throw Error('P11 stationary evidence source drift '+p);return b};
 const T=require(path.join(root,'vendor/three-r147/build/three.min.js'));get('vendor/three-r147/build/three.min.js');
 const src=get('src/js/x/997_sovalye_vurus.js').toString(),motor=get('tools/sovalye_vurus/motor.js').toString(),baker=get('tools/sovalye_vurus/pisir.cjs').toString();
 if(proof.schema!==1||proof.thresholds.hz!==120)throw Error('prior proof schema');
 const configs=[['sovalye','997','tools/sovalye_vurus/klipler.js','assets/hareket/vurus997.bin','src/js/x/997_sovalye_vurus.js'],['cadi','1148','tools/cadi_buyu/klipler.js','assets/hareket/cadi1148.bin','src/js/x/1148_cadi_buyu.js']];
 const totalBytes=configs.reduce((s,c)=>s+get(c[3]).length,0),maxBytes=Math.floor(totalBytes*BUDGET);
 let usedBytes=0,classes=[],banks=[];
 for(const [cls,num,sourcePath,binPath,indexPath] of configs){
  const code=get(indexPath).toString(),raw=get(binPath),body=get('assets/hero/'+cls+'.glb'),meta=JSON.parse(new RegExp('VURUS'+num+'_BIN=(\\{.*?\\});').exec(code)[1]),idx=JSON.parse(new RegExp('VURUS'+num+'_IDX=(\\[.*\\]);').exec(code)[1]);
  if(meta.url!==binPath||meta.bytes!==raw.length||meta.v!==sha(raw).slice(0,10))throw Error('original bank identity mismatch');
  const p0=proof.classes.find(c=>c.cls===cls);if(!p0||p0.clips.length!==idx.length)throw Error('P11 class mismatch');
  const pmap=new Map(p0.clips.map(c=>[c.name,c]));
  const ctx={THREE:T,T,Math,HZ:120};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(motor,ctx);vm.runInContext(get(sourcePath).toString(),ctx);
  ctx.M=ctx.MOTOR(T,rig(T,body).g);ctx.KEM=makeSampler(T,src,intRaw(raw)).KEM;const f=bakeFunctions(ctx,baker);
  const smap=new Map(ctx.KLIP.map(x=>[x.ad,x]));if(smap.size!==idx.length)throw Error('source cardinality');
  const S0=rig(T,body),S1=rig(T,body),rows=[],allParts=[],newIdx=[];let offset=0;
  for(const r of idx){
   const [name,seconds,contact,n,o,cift]=r,recordBytes=(99+(cift?7:0))*2,k=smap.get(name),prior=pmap.get(name);
   if(!k||!prior||k.sn!==seconds||prior.seconds!==seconds||prior.contact!==contact||prior.keys!==n||k.vur[k.ad==='s_cap110'?k.vur.length-1:0][0]!==contact)throw Error('clip metadata drift '+name);
   const frames=f.dense(k),sparse=f.sparse(frames),N=Math.round(seconds*120);
   if(frames.length!==prior.samples||N+1!==frames.length||sparse.length!==n)throw Error('dense/sparse cardinality mismatch '+name);
   const originalBytes=raw.subarray(o*2,o*2+n*recordBytes),originalKeys=sparse.map(q=>q.i),originalBank=makeBank(r,originalKeys,frames);
   if(!originalBank.bytes.equals(originalBytes))throw Error('original baker byte reproduction failed '+name);
   const rt=makeSampler(T,src,intRaw(originalBytes)),expected=frames.map(e=>pose(T,S0,rt.KEM,e.q,e.p,rt));
   const windows=prior.authoredContactWindows.map(w=>({...w,targeted:w.codecIncrementalDrift>DRIFT}));
   const originalMetric=measure(T,S1,src,originalBank,frames,expected,windows);
   // Cross-check target window diagnostic against P11, not just guessed contact labels.
   for(let i=0;i<windows.length;i++)if(Math.abs(originalMetric.contact[i].drift-windows[i].codecIncrementalDrift)>1e-8)throw Error('P11 contact baseline mismatch '+name);
   let selection={keys:originalKeys,added:[],iterations:[],met:true};
   if(windows.some(w=>w.targeted)){
    const evaluate=bank=>contactMetrics(windows,expected,actualPoses(T,S1,src,bank,N)).map((x,i)=>({...x,targeted:windows[i].targeted}));
    selection=selectKeys(originalKeys,frames,r,windows,evaluate,Math.floor((maxBytes-usedBytes)/recordBytes));
   }
   const next=makeBank(r,selection.keys,frames);usedBytes+=next.bytes.length-originalBytes.length;
   if(usedBytes>maxBytes)throw Error('byte budget exceeded');
   const candidateMetric=selection.added.length?measure(T,S1,src,next,frames,expected,windows):originalMetric;
   // Verify original key records not changed, metadata fields other than count/offset exact.
   const keyIndex=new Map(selection.keys.map((t,i)=>[t,i]));
   for(let i=0;i<originalKeys.length;i++)if(!next.bytes.subarray(keyIndex.get(originalKeys[i])*recordBytes,(keyIndex.get(originalKeys[i])+1)*recordBytes).equals(originalBytes.subarray(i*recordBytes,(i+1)*recordBytes)))throw Error('original retained record changed '+name);
   const outIdx=r.slice();outIdx[3]=selection.keys.length;outIdx[4]=offset;offset+=next.bytes.length/2;
   allParts.push(next.bytes);newIdx.push(outIdx);rows.push({name,seconds,contact,originalKeys:n,candidateKeys:selection.keys.length,originalSha:sha(originalBytes),candidateSha:sha(next.bytes),originalRowsExact:true,unchanged:!selection.added.length&&next.bytes.equals(originalBytes),
     addedTicks:selection.added,iterations:selection.iterations,goalMet:selection.met,goalReason:selection.reason,original:originalMetric,candidate:candidateMetric,windows:windows.map(w=>({side:w.side,startTick:w.startTick,endTick:w.endTick,targeted:w.targeted}))});
   console.log(cls,name,n,'=>',selection.keys.length,'target',selection.met);
  }
  const next=Buffer.concat(allParts),newMeta={url:binPath,v:sha(next).slice(0,10),bytes:next.length};if(next.length!==offset*2)throw Error('output offsets');
  banks.push({path:binPath,bytes:next});classes.push({cls,originalBankSha:sha(raw),candidateBankSha:sha(next),originalMeta:meta,candidateMeta:newMeta,candidateIndex:newIdx,rows});
 }
 fs.mkdirSync(out,{recursive:false});
 for(const b of banks){const p=path.join(out,b.path);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,b.bytes,{flag:'wx'})}
 const result={schema:1,release,priorRelease:proof.release,hashes,targets:{absoluteContactError:LIMIT,incrementalDrift:DRIFT,maxAdditionalBytes:maxBytes,budgetFraction:BUDGET},originalBytes:totalBytes,addedBytes:usedBytes,classes,sourceRegeneration:'exact existing baker ornek+seyrelt tuple bytes reproduced for every original clip',runtimeAdoptions:0};
 fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
}
if(require.main===module)main().catch(e=>{console.error(e.stack);process.exitCode=1});
module.exports={encodeFrame,contactMetrics,selectKeys};
