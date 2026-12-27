#!/usr/bin/env node
'use strict';
// Whole staged-bank runtime sampler verification; no game/source replacement.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),cp=require('node:child_process');
const {makeSampler}=require('./assets_motion_contact_probe.cjs');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const ints=b=>Int16Array.from({length:b.length/2},(_,i)=>b.readInt16LE(i*2));
function snapshot(p){
 const v=[...p.q.flatMap(q=>q.toArray()),...p.p.toArray(),...p.aq.toArray(),...p.ap.toArray(),p.cift,p.iki];
 if(p.cift)v.push(...p.bq.toArray(),...p.bp.toArray());return v;
}
function diff(a,b){if(a.length!==b.length)throw Error('sample arity');let n=0,max=0;for(let i=0;i<a.length;i++){if(!Number.isFinite(a[i])||!Number.isFinite(b[i]))throw Error('sample nonfinite');const d=Math.abs(a[i]-b[i]);if(d)n++;max=Math.max(max,d)}return {n,max}}
function main(){
 const root=fs.realpathSync(process.argv[2]),stage=fs.realpathSync(process.argv[3]),out=path.resolve(process.argv[4]);if(out.startsWith(root+path.sep))throw Error('report outside repo');
 const m=JSON.parse(fs.readFileSync(path.join(stage,'manifest.json'),'utf8'));
 const git=(...x)=>cp.execFileSync('git',['-C',root,...x],{maxBuffer:64<<20});
 const get=p=>{const b=git('show',m.release+':'+p);if(sha(b)!==m.hashes[p])throw Error('manifest source SHA mismatch '+p);return b};
 const T=require(path.join(root,'vendor/three-r147/build/three.min.js'));if(sha(fs.readFileSync(path.join(root,'vendor/three-r147/build/three.min.js')))!==m.hashes['vendor/three-r147/build/three.min.js'])throw Error('vendor mismatch');
 const source=get('src/js/x/997_sovalye_vurus.js').toString(),rows=[];
 for(const c of m.classes){
  const num=c.cls==='sovalye'?'997':'1148',sourcePath=c.cls==='sovalye'?'src/js/x/997_sovalye_vurus.js':'src/js/x/1148_cadi_buyu.js',code=get(sourcePath).toString();
  const orig=get(c.originalMeta.url),cand=fs.readFileSync(path.join(stage,c.candidateMeta.url));
  if(sha(orig)!==c.originalBankSha||sha(cand)!==c.candidateBankSha||cand.length!==c.candidateMeta.bytes||sha(cand).slice(0,10)!==c.candidateMeta.v)throw Error('bank identity mismatch');
  const old=JSON.parse(new RegExp('VURUS'+num+'_IDX=(\\[.*\\]);').exec(code)[1]),next=c.candidateIndex;
  if(old.length!==next.length||old.length!==c.rows.length)throw Error('directory size mismatch');
  const global=makeSampler(T,source,ints(cand)),original=makeSampler(T,source,ints(orig));let offset=0,checks=0,channels=0,fullDiff=0,retainedDiff=0,retainedMax=0,retainedRecords=0,unchangedRows=0;
  for(let i=0;i<old.length;i++){
   const a=old[i],b=next[i],r=c.rows[i],size=(99+(a[5]?7:0))*2;
   if(a[0]!==r.name||b[0]!==a[0]||b[3]<a[3]||b[4]!==offset||JSON.stringify(a.filter((v,k)=>k!==3&&k!==4))!==JSON.stringify(b.filter((v,k)=>k!==3&&k!==4)))throw Error('metadata drift '+r.name);
   const oldBytes=orig.subarray(a[4]*2,a[4]*2+a[3]*size),bytes=cand.subarray(b[4]*2,b[4]*2+b[3]*size);
   if(sha(oldBytes)!==r.originalSha||sha(bytes)!==r.candidateSha)throw Error('clip bytes mismatch');
   let keyed=new Map();for(let k=0;k<b[3];k++)keyed.set(bytes.readInt16LE(k*size),k);
   if(keyed.size!==b[3])throw Error('duplicate new key');
   for(let k=0;k<a[3];k++){
    const t=oldBytes.readInt16LE(k*size),j=keyed.get(t);if(j===undefined||!oldBytes.subarray(k*size,(k+1)*size).equals(bytes.subarray(j*size,(j+1)*size)))throw Error('existing key changed');
    retainedRecords++;const d=diff(snapshot(original.sample(a,t/120)),snapshot(global.sample(b,t/120)));retainedDiff+=d.n;retainedMax=Math.max(retainedMax,d.max);
   }
   if(r.unchanged){if(!bytes.equals(oldBytes))throw Error('unchanged clip differs');unchangedRows++}
   const local=makeSampler(T,source,ints(bytes)),localIdx=b.slice();localIdx[4]=0;
   // All integer and half ticks, actual contact fractional sample plus endpoints.
   const times=Array.from({length:Math.round(b[1]*240)+1},(_,j)=>j/240);times.push(b[2]);
   for(const t of times){const d=diff(snapshot(global.sample(b,t)),snapshot(local.sample(localIdx,t)));checks++;channels+=snapshot(global.sample(b,t)).length;fullDiff+=d.n;if(d.max)throw Error('whole-bank runtime sampler differs '+r.name)}
   offset+=b[3]*size/2;
  }
  if(offset*2!==cand.length||retainedMax>1e-12)throw Error('candidate boundaries or existing sampled key changed materially');
  rows.push({cls:c.cls,clips:old.length,unchangedRows,retainedRecords,retainedSampleChangedComponents:retainedDiff,retainedSampleMaxComponent:retainedMax,
   wholeBankRuntimeSamples:checks,wholeBankRuntimeComponents:channels,wholeBankDifferent:fullDiff,sourceIndexMetadataPreserved:true});
 }
 fs.writeFileSync(out,JSON.stringify({schema:1,release:m.release,rows,adoptions:0},null,2)+'\n',{flag:'wx'});
}
if(require.main===module)try{main()}catch(e){console.error(e.stack);process.exitCode=1}
module.exports={snapshot,diff};
