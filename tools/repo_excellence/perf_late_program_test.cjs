'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
let time=0,customCalls=0,nativeCalls=0;class GL{shaderSource(s,x){s.src=x}getProgramParameter(p,n){nativeCalls++;return n===35714?false:7}};class GL2 extends GL{}
const gl=new GL2(),programs=[],r={info:{programs},renderBufferDirect(c,s,g,m,o){const p={},vs={},fs={};gl.shaderSource(vs,'vertex');gl.shaderSource(fs,'fragment');assert.equal(gl.getProgramParameter(p,35714),false);
 programs.push({id:2,name:'test',cacheKey:'standard,1,2',program:p,vertexShader:vs,fragmentShader:fs});return 'draw-return';},compile(){return 'compile-return'}};
const originalPush=programs.push;programs.push=function(...a){return originalPush.apply(this,a)};
const material={id:3,type:'MeshStandardMaterial',customProgramCacheKey(){customCalls++;return'x'}};
const object={type:'Mesh',name:'fixture',material};
const w={renderer:r,WebGLRenderingContext:GL,WebGL2RenderingContext:GL2,performance:{now:()=>++time},__nativeGL:{phase:'title'},__ev:s=>s.includes('AKICI754')?{on:0}:r};
w.window=w;w.globalThis=w;vm.runInNewContext(fs.readFileSync(require.resolve('./perf_late_program.js'),'utf8'),w);
assert.equal(w.__lateProgram.install(),true);assert.equal(w.__lateProgram.install(),true);
assert.equal(r.renderBufferDirect(null,null,null,material,object),'draw-return');
const data=w.__lateProgram;assert.equal(data.programs.length,1);assert.equal(data.programs[0].how,'draw');assert.equal(data.programs[0].material.id,3);assert.equal(data.programs[0].material.object,'fixture');assert.equal(customCalls,0);
assert.equal(data.queries[data.programs[0].native]['title:35714'].n,1);assert.equal(nativeCalls,1);assert.equal(data.programs[0].vertex.length,8);assert.notEqual(data.programs[0].vertex,data.programs[0].fragment);
assert.equal(r.compile({children:[object]}),'compile-return');
console.log('P9 program/native query attribution, inherited wrapper once, negative return and custom cache callback untouched PASS');
