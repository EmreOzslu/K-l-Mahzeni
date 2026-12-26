#!/usr/bin/env node
const assert=require('node:assert/strict'),path=require('node:path'),{createRequire}=require('node:module');
const {parse,pack,encode,proof}=require('./assets_meshopt_exact.cjs');
const kit=process.argv[2],root=process.argv[3];if(!kit||!root)throw Error('usage: KIT_DIR REPO_ROOT');
(async()=>{
 const {MeshoptEncoder}=createRequire(path.join(kit,'package.json'))('meshoptimizer');
 const decoder=require(path.join(root,'vendor/three-r147/examples/js/libs/meshopt_decoder.js'));
 await Promise.all([MeshoptEncoder.ready,decoder.ready]);
 const raw=Buffer.alloc(4800);for(let i=0;i<raw.length;i+=12){raw.writeFloatLE((i%24)?1:0,i);raw.writeFloatLE(0,i+4);raw.writeFloatLE(1,i+8)}
 const doc={asset:{version:'2.0'},buffers:[{byteLength:raw.length}],bufferViews:[{buffer:0,byteLength:raw.length,target:34962}],accessors:[{bufferView:0,componentType:5126,count:400,type:'VEC3'}],
  meshes:[{primitives:[{attributes:{POSITION:0}}]}]};
 const source=pack(doc,raw),result=encode(source,MeshoptEncoder,decoder);
 assert.ok(result.proof.graphEqual&&result.proof.allViewsEqual);assert.ok(result.candidate.length<source.length);
 assert.deepEqual(proof(source,result.candidate,decoder),{graphEqual:true,allViewsEqual:true,viewCount:1,viewBytes:4800,badViews:[]});
 assert.throws(()=>encode(result.candidate,MeshoptEncoder,decoder),/uncompressed/);
 assert.throws(()=>parse(Buffer.from('bad')),/bad/);
 console.log('meshopt original r147 decoder fixture: 4 checks passed');
})().catch(e=>{console.error(e);process.exitCode=1});
