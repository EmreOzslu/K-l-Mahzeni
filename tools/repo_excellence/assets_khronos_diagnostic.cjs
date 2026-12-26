#!/usr/bin/env node
// Official Khronos error-only category evidence; no mutation.
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto'),{createRequire}=require('node:module');
function readArg(args,k){const i=args.indexOf(k);if(i<0||!args[i+1])throw Error(k+' required');const v=args[i+1];args.splice(i,2);return v;}
async function main(){
 const args=process.argv.slice(2),root=await fs.realpath(readArg(args,'--root')),kit=await fs.realpath(readArg(args,'--kit'));
 const req=createRequire(path.join(kit,'package.json')),validator=req('gltf-validator');
 let paths=args;
 if(paths[0]==='--all'){
  paths=[];async function walk(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())await walk(p);else if(e.isFile()&&p.endsWith('.glb'))paths.push(path.relative(root,p))}}
  await walk(path.join(root,'assets'));
 }
 if(!paths.length)throw Error('select --all or GLBs');
 const errors={},result=[];
 for(const relative of paths.sort()){
  const p=await fs.realpath(path.resolve(root,relative)),r=path.relative(root,p);
  if(r==='..'||r.startsWith('..'+path.sep)||path.isAbsolute(r)||path.extname(p)!=='.glb')throw Error('bad GLB path');
  const bytes=await fs.readFile(p);const doc=await validator.validateBytes(new Uint8Array(bytes),{uri:path.basename(p),maxIssues:5000,
   externalResourceFunction:async uri=>{
    if(/^\w+:|^\/|[?#]/.test(uri))throw Error('network/absolute resource');
    const q=await fs.realpath(path.join(path.dirname(p),decodeURIComponent(uri))),r=path.relative(root,q);
    if(r==='..'||r.startsWith('..'+path.sep)||path.isAbsolute(r))throw Error('uri escapes local clone');
    return new Uint8Array(await fs.readFile(q));
   }});
  const byCode={},samples={};let reported=0;
  for(const m of doc.issues.messages){
   if(m.severity!==0)continue;
   byCode[m.code]=(byCode[m.code]||0)+1;reported++;
   (samples[m.code]??=[]);if(samples[m.code].length<3)samples[m.code].push({pointer:m.pointer||null,message:m.message.slice(0,180)});
  }
  for(const[code,n]of Object.entries(byCode)){const e=errors[code]??={total:0,files:0};e.total+=n;e.files++;}
  result.push({path:r,sha256:crypto.createHash('sha256').update(bytes).digest('hex'),errors:doc.issues.numErrors,warnings:doc.issues.numWarnings,truncated:reported!==doc.issues.numErrors,codes:byCode,samples});
 }
 console.log(JSON.stringify({schema:1,files:result.length,errorFiles:result.filter(x=>x.errors).length,errorCount:result.reduce((n,x)=>n+x.errors,0),
  categories:errors,truncatedFiles:result.filter(x=>x.truncated).length,rows:result},null,2));
}
main().catch(e=>{console.error(e.message);process.exitCode=2});
