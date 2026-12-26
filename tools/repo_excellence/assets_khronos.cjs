#!/usr/bin/env node
// Offline official Khronos glTF validator bridge; external validator module explicitly installed.
const fs=require('node:fs/promises'), path=require('node:path');
const args=process.argv.slice(2);
function arg(k){const i=args.indexOf(k);if(i<0||!args[i+1])throw Error('required '+k);const v=args[i+1];args.splice(i,2);return v;}
(async()=>{
 const modulePath=arg('--module'), root=await fs.realpath(arg('--root'));
 let files=args;
 if(files[0]==='--all'){files=[];const walk=async(dir)=>{for(const e of await fs.readdir(dir,{withFileTypes:true})){const n=path.join(dir,e.name);if(e.isDirectory())await walk(n);else if(e.isFile()&&n.endsWith('.glb'))files.push(n)}};await walk(path.join(root,'assets'))}
 if(!files.length)throw Error('provide files or --all');
 const validator=require(modulePath);
 const rows=[];let errorCount=0;
 for(const file of files.sort()){
   const absolute=await fs.realpath(path.resolve(root,file)),rel=path.relative(root,absolute);
   if(!rel||rel==='..'||rel.startsWith('..'+path.sep)||path.isAbsolute(rel))throw Error('outside root: '+file);
   let result;
   try{
     result=await validator.validateBytes(new Uint8Array(await fs.readFile(absolute)),{
        uri: path.basename(absolute),
        maxIssues:100,
        externalResourceFunction:async uri=>{
           if(/^\w+:|^\/|[?#]/.test(uri))throw Error('network/absolute resource rejected');
           const target=await fs.realpath(path.join(path.dirname(absolute),decodeURIComponent(uri)));
           const r=path.relative(root,target);
           if(r==='..'||r.startsWith('..'+path.sep)||path.isAbsolute(r))throw Error('resource outside root');
           return new Uint8Array(await fs.readFile(target));
        }
     });
     const i=result.issues;errorCount+=i.numErrors;
     rows.push({path:rel,errors:i.numErrors,warnings:i.numWarnings,infos:i.numInfos,hints:i.numHints,
                codes:[...new Set(i.messages.map(m=>m.code))].sort()});
   }catch(e){errorCount++;rows.push({path:rel,errors:1,failure:String(e.message||e)})}
 }
 console.log(JSON.stringify({validator:'Khronos gltf-validator',files:rows.length,errorCount,rows},null,2));
 process.exitCode=errorCount?1:0;
})().catch(e=>{console.error(e.message);process.exitCode=2});
