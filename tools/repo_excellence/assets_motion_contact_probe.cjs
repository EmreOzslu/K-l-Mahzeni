#!/usr/bin/env node
'use strict';
// Original project-authored 997/1148 banks; actual runtime sampler + dense authored motor on real rig. CPU only.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),cp=require('node:child_process'),crypto=require('node:crypto');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const HZ=120,REST_Y=.02,CONTACT_HEIGHT=.003,CONTACT_SPEED=.006,CONTACT_MIN_TICKS=12;
const FOOT=['foot_l','ball_l','foot_r','ball_r'];
function median(a){if(!a.length)return null;return [...a].sort((x,y)=>x-y)[Math.floor((a.length-1)*.5)]}
function stats(a){if(!a.length)return {n:0,max:null,p95:null,rms:null};const x=[...a].sort((u,v)=>u-v);return {n:a.length,max:x[x.length-1],p95:x[Math.floor((x.length-1)*.95)],rms:Math.sqrt(a.reduce((s,v)=>s+v*v,0)/a.length)}}
function rig(T,bytes){
 const n=bytes.readUInt32LE(12),j=JSON.parse(bytes.subarray(20,20+n));const joints=new Set(j.skins[0].joints);
 const nodes=j.nodes.map((v,i)=>{const o=joints.has(i)?new T.Bone():new T.Object3D();o.name=v.name||'';
  if(v.matrix){o.matrix.fromArray(v.matrix);o.matrix.decompose(o.position,o.quaternion,o.scale)}
  if(v.translation)o.position.fromArray(v.translation);if(v.rotation)o.quaternion.fromArray(v.rotation);if(v.scale)o.scale.fromArray(v.scale);return o;});
 j.nodes.forEach((v,i)=>(v.children||[]).forEach(c=>nodes[i].add(nodes[c])));
 const g=new T.Group();j.scenes[j.scene||0].nodes.forEach(i=>g.add(nodes[i]));const parent=new T.Group();parent.add(g);
 const by=Object.fromEntries(nodes.filter(o=>o.isBone).map(o=>[o.name,o]));return {g,parent,by};
}
function makeSampler(T,src,raw){
 const section=src.slice(src.indexOf(' function oku('),src.indexOf(' function kemik('));
 const kem=src.match(/const KEM=(\[[^;]+\]);/);
 if(!kem||!section.includes('X.cur.raw')||!section.includes('Math.max(1,R[j]-R[i])'))throw Error('runtime sampler source not found');
 const ground=src.slice(src.indexOf(' function zemin('),src.indexOf(' const sirt='));
 if(!ground.includes('B[17].matrixWorld')||!ground.includes('B[21].matrixWorld'))throw Error('runtime floor correction source not found');
 const c={THREE:T,raw,Math};vm.createContext(c);
 vm.runInContext(`const KEM=${kem[1]},NB=KEM.length,HZ=120;const Q=THREE.Quaternion,V=THREE.Vector3;
 const q1=new Q(),q2=new Q(),v1=new V(),v2=new V();const X={cur:{raw},kar:1};
 const poz={q:Array.from({length:NB},()=>new Q()),p:new V(),aq:new Q(),ap:new V(),bq:new Q(),bp:new V(),cift:0,iki:1};
 ${section}\n${ground}\nthis.sample=(r,t)=>{oku(r,t);return poz};this.KEM=KEM;this.floor=zemin;`,c);
 return c;
}
function sampleRig(T,S,KEM,q,p,floor){
 S.g.position.set(0,REST_Y,0);const B=KEM.map(n=>S.by[n]);if(B.some(x=>!x))throw Error('real rig missing KEM');
 B[0].position.copy(p);B.forEach((b,i)=>b.quaternion.copy(q[i]));S.g.updateMatrixWorld(true);
 const pre=FOOT.map(n=>S.by[n].getWorldPosition(new T.Vector3()));
 const preY=S.g.position.y;floor(null,{s:S.g},B,1);const post=FOOT.map(n=>S.by[n].getWorldPosition(new T.Vector3()));
 return {pre,post,lift:S.g.position.y-preY};
}
function horizontal(a,b){return Math.hypot(a.x-b.x,a.z-b.z)}
function angle(a,b){return 2*Math.acos(Math.min(1,Math.abs(a.dot(b))))*180/Math.PI}
function contactWindows(samples,side){
 // A/B describes authored ball target; stationary target+near floor, not measured outsole contact.
 let windows=[],start=null;
 for(let i=1;i<samples.length;i++){
  const a=samples[i-1].targets[side],b=samples[i].targets[side],steady=Math.abs(a.y)<=CONTACT_HEIGHT&&Math.abs(b.y)<=CONTACT_HEIGHT&&Math.hypot(a.x-b.x,a.z-b.z)*HZ<=CONTACT_SPEED;
  if(steady&&start===null)start=i-1;
  if(!steady&&start!==null){if(i-1-start>=CONTACT_MIN_TICKS)windows.push([start,i-1]);start=null}
 }
 if(start!==null&&samples.length-1-start>=CONTACT_MIN_TICKS)windows.push([start,samples.length-1]);
 return windows;
}
function clipProof(T,source,S0,S1,rt,idx,k){
 const [name,seconds,contact,n,o,cift]=idx,N=Math.round(seconds*HZ);
 if(k.ad!==name||Math.abs(k.sn-seconds)>1e-6)throw Error('source clip name/duration mismatch');
 const raw=rt.raw,step=1+22*4+3+7+(cift?7:0);
 if(raw[o]!==0||raw[o+(n-1)*step]!==N)throw Error('bank endpoints');
 for(let i=1;i<n;i++)if(raw[o+i*step]<=raw[o+(i-1)*step])throw Error('nonmonotonic bank ticks');
 // Original bake's own root-path compensation; preserve it in both dense and packed candidates.
 const ps=k.k.filter(e=>e[1].p),z0=ps[0][1].p[2],yol=ps.at(-1)[1].p[2]-z0,son=k.vur.at(-1)[0];
 const f=source.klip(k),points=[],quatErr=[],pelErr=[],preErr=[],postErr=[],horizontalErr=[],liftErr=[],allFiniteErrors=[];
 let maxQ={deg:0},maxFoot={distance:0};
 for(let i=0;i<=N;i++){
  const t=i/HZ,s=f(t),c=source.coz(s),u=Math.max(0,Math.min(1,(t-son+.3)/.3)),geri=yol*u*u*(3-2*u);
  const expectedQ=rt.KEM.map(n=>c.q[n].clone().normalize()),p=c.p.clone().add(new T.Vector3(0,0,-geri).applyQuaternion(source.R.Root.q.clone().invert())),packed=rt.sample(idx,t);
  for(let j=0;j<expectedQ.length;j++){let a=angle(expectedQ[j],packed.q[j]);quatErr.push(a);if(a>maxQ.deg)maxQ={deg:a,tick:i,bone:rt.KEM[j]}}
  pelErr.push(p.distanceTo(packed.p));
  const A=sampleRig(T,S0,rt.KEM,expectedQ,p,rt.floor),B=sampleRig(T,S1,rt.KEM,packed.q,packed.p,rt.floor);
  liftErr.push(Math.abs(A.lift-B.lift));
  for(let j=0;j<FOOT.length;j++){const pre=A.pre[j].distanceTo(B.pre[j]),post=A.post[j].distanceTo(B.post[j]),h=horizontal(A.post[j],B.post[j]);preErr.push(pre);postErr.push(post);horizontalErr.push(h);
   if(post>maxFoot.distance)maxFoot={distance:post,tick:i,bone:FOOT[j]};
   if(!Number.isFinite(post)||!Number.isFinite(pre))allFiniteErrors.push([i,FOOT[j]]);
  }
  // Undo authored bake pelvis z removal only for the diagnostic target space. Ground correction is separate.
  const unbake=v=>new T.Vector3(v.x,v.y-REST_Y,v.z+geri);
  points.push({targets:[{x:s.Ax,y:s.Ay,z:s.Az},{x:s.Bx,y:s.By,z:s.Bz}],
    source:[unbake(A.pre[1]),unbake(A.pre[3])],packed:[unbake(B.pre[1]),unbake(B.pre[3])],
    post:[B.post[1].clone(),B.post[3].clone()],sourcePost:[A.post[1].clone(),A.post[3].clone()]});
 }
 let windows=[],contactErr=[],sourceTarget=[],packedTarget=[],sourceDrift=[],packedDrift=[],codecDrift=[],postMin=Infinity;
 for(let side=0;side<2;side++)for(const [a,b] of contactWindows(points,side)){
  const A=points[a],origin=A.targets[side];let sourceMove=0,packedMove=0,deltaMove=0,maxSourceResidual=0,maxPackedResidual=0,maxCodecResidual=0;
  for(let i=a;i<=b;i++){
   const v=points[i],tar=v.targets[side],x=v.source[side],y=v.packed[side];
   const srcTarget=Math.hypot(x.x-tar.x,x.z-tar.z),packTarget=Math.hypot(y.x-tar.x,y.z-tar.z),codec=horizontal(x,y);
   sourceTarget.push(srcTarget);packedTarget.push(packTarget);contactErr.push(codec);
   maxSourceResidual=Math.max(maxSourceResidual,srcTarget);maxPackedResidual=Math.max(maxPackedResidual,packTarget);maxCodecResidual=Math.max(maxCodecResidual,codec);
   // Remove any tiny authored XZ target movement before measuring drift from interval start.
   const dx=tar.x-origin.x,dz=tar.z-origin.z;
   const sx=x.x-A.source[side].x-dx,sz=x.z-A.source[side].z-dz,px=y.x-A.packed[side].x-dx,pz=y.z-A.packed[side].z-dz;
   sourceMove=Math.max(sourceMove,Math.hypot(sx,sz));packedMove=Math.max(packedMove,Math.hypot(px,pz));deltaMove=Math.max(deltaMove,Math.hypot(px-sx,pz-sz));
  }
  sourceDrift.push(sourceMove);packedDrift.push(packedMove);codecDrift.push(deltaMove);
  windows.push({side:side?'right':'left',startTick:a,endTick:b,duration:(b-a)/HZ,sourceDrift:sourceMove,packedDrift:packedMove,codecIncrementalDrift:deltaMove,sourceTarget:maxSourceResidual,packedTarget:maxPackedResidual,codecResidual:maxCodecResidual});
 }
 for(const p of points)for(const x of p.post)postMin=Math.min(postMin,x.y);
 const cTick=Math.round(contact*HZ),actualContact=points[cTick];if(!actualContact)throw Error('contact tick absent');
 return {name,seconds,contact,keys:n,samples:N+1,rootPathRemoved:yol,quat:stats(quatErr),pelvis:stats(pelErr),footPre:stats(preErr),footPost:stats(postErr),horizontal:stats(horizontalErr),groundLiftDifference:stats(liftErr),maxQ,maxFoot,nonfinite:allFiniteErrors,
  authoredContactWindows:windows,contactCodecError:stats(contactErr),sourceTargetError:stats(sourceTarget),packedTargetError:stats(packedTarget),sourceWindowDrift:stats(sourceDrift),packedWindowDrift:stats(packedDrift),codecWindowIncrementalDrift:stats(codecDrift),
  minBallYAfterGroundCorrection:postMin};
}
async function main(){
 const root=fs.realpathSync(process.argv[2]),out=path.resolve(process.argv[3]);if(out.startsWith(root+path.sep))throw Error('report outside repository');
 const git=(...x)=>cp.execFileSync('git',['-C',root,...x],{maxBuffer:64<<20}),release=git('rev-parse','HEAD').toString().trim(),hashes={};
 const get=p=>{const b=git('show',release+':'+p);if(!b.equals(fs.readFileSync(path.join(root,p))))throw Error('source differs from pinned commit '+p);hashes[p]=sha(b);return b};
 const T=require(path.join(root,'vendor/three-r147/build/three.min.js'));get('vendor/three-r147/build/three.min.js');
 const src=get('src/js/x/997_sovalye_vurus.js').toString(),motor=get('tools/sovalye_vurus/motor.js').toString();
 const baker=get('tools/sovalye_vurus/pisir.cjs').toString();
 if(!baker.includes('geri=yol*u*u*(3-2*u)')||!baker.includes('new T.Vector3(0,0,-geri).applyQuaternion(M.R.Root.q.clone().invert())'))throw Error('baker compensation rule changed');
 const classes=[];
 for(const [cls,num,sourcePath,binPath,indexPath] of [['sovalye','997','tools/sovalye_vurus/klipler.js','assets/hareket/vurus997.bin','src/js/x/997_sovalye_vurus.js'],['cadi','1148','tools/cadi_buyu/klipler.js','assets/hareket/cadi1148.bin','src/js/x/1148_cadi_buyu.js']]){
  const code=get(indexPath).toString(),bin=get(binPath),body=get('assets/hero/'+cls+'.glb');
  const info=JSON.parse(new RegExp('VURUS'+num+'_BIN=(\\{.*?\\});').exec(code)[1]),idx=JSON.parse(new RegExp('VURUS'+num+'_IDX=(\\[.*\\]);').exec(code)[1]);
  if(info.url!==binPath||info.bytes!==bin.length||info.v!==sha(bin).slice(0,10))throw Error('bank identity mismatch');
  let end=0;for(const r of idx){if(r[4]!==end)throw Error('offset gap');end+=r[3]*(1+22*4+3+7+(r[5]?7:0));}if(end*2!==bin.length)throw Error('bank trailing data');
  const raw=Int16Array.from({length:bin.length/2},(_,i)=>bin.readInt16LE(i*2)),rt=makeSampler(T,src,raw);
  const ctx={THREE:T,Math};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(motor,ctx);vm.runInContext(get(sourcePath).toString(),ctx);
  const reference=ctx.MOTOR(T,rig(T,body).g),S0=rig(T,body),S1=rig(T,body);
  const by=new Map(ctx.KLIP.map(k=>[k.ad,k]));if(by.size!==idx.length)throw Error('source bank cardinality');
  const rows=[];
  for(const r of idx){const k=by.get(r[0]);if(!k)throw Error('missing authored clip '+r[0]);rows.push(clipProof(T,reference,S0,S1,rt,r,k));console.log(cls,r[0],rows.at(-1).samples,rows.at(-1).authoredContactWindows.length)}
  classes.push({cls,bank:binPath,bytes:bin.length,clips:rows});
 }
 fs.writeFileSync(out,JSON.stringify({schema:1,release,hashes,thresholds:{hz:HZ,restY:REST_Y,contactHeight:CONTACT_HEIGHT,contactTargetSpeed:CONTACT_SPEED,minContactTicks:CONTACT_MIN_TICKS},classes,adoptions:0},null,2)+'\n',{flag:'wx'});
}
if(require.main===module)main().catch(e=>{console.error(e.stack);process.exitCode=1});
module.exports={stats,contactWindows,makeSampler,rig,clipProof};
