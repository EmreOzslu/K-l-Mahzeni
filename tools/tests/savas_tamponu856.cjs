#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.resolve(__dirname,'../../src/js/x/856_savas_tamponu.js'),'utf8');
const THREE=require('../../vendor/three-r147/build/three.min.js');
function kur(off=false){const BAR17={A:[]},SU71={on:1,done:0,keys:new Map()},C={b:0,s:0};
 const box={location:{search:off?'?p856=0':''},Float32Array,Uint32Array,THREE,BAR17,SU71,bars17(){C.b++;return 'bars';},scene:{onBeforeRender(){C.s++;return 'scene';}}};
 vm.runInNewContext(src+'\nglobalThis.api={TAM856,dilim856}',box);return {...box,C};}
function mesh(cap=64,count=3){const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(),new THREE.MeshBasicMaterial(),cap);im.count=count;return im;}
function aktar(im,gpu,initial=false){const a=im.instanceMatrix,r=a.updateRange,d=new Uint32Array(a.array.buffer,a.array.byteOffset,a.array.length);
 if(initial||r.count===-1)gpu.set(d);else for(let i=r.offset;i<r.offset+r.count;i++)gpu[i]=d[i];
 r.count=-1;a.onUploadCallback();}
function aralik(im,lo,n){assert.equal(im.instanceMatrix.updateRange.offset,lo);assert.equal(im.instanceMatrix.updateRange.count,n);}
function esit(im,gpu){assert.deepEqual(gpu.slice(0,im.count*16),new Uint32Array(im.instanceMatrix.array.buffer).slice(0,im.count*16));}
let tests=0;function test(ad,f){f();console.log('OK',ad);tests++;}
test('initial allocation, active prefix; unchanged one word, exact GPU',()=>{const x=kur(),im=mesh(),a=im.instanceMatrix,gpu=new Uint32Array(a.array.length);a.needsUpdate=true;x.api.dilim856(im);aralik(im,0,48);aktar(im,gpu,true);esit(im,gpu);a.needsUpdate=true;x.api.dilim856(im);aralik(im,0,1);aktar(im,gpu);esit(im,gpu);});
test('bit exact -0 and separated changes',()=>{const x=kur(),im=mesh(),a=im.instanceMatrix,gpu=new Uint32Array(a.array.length);x.api.dilim856(im);aktar(im,gpu,true);a.array[5]=-0;a.array[37]=.125;a.needsUpdate=true;x.api.dilim856(im);aralik(im,5,33);aktar(im,gpu);esit(im,gpu);});
test('skipped GL pass is NOT treated as uploaded, disjoint change preserved',()=>{const x=kur(),im=mesh(),a=im.instanceMatrix,gpu=new Uint32Array(a.array.length);x.api.dilim856(im);aktar(im,gpu,true);a.array[12]=2;a.needsUpdate=true;x.api.dilim856(im);aralik(im,12,1);a.array[28]=4;a.needsUpdate=true;x.api.dilim856(im);aralik(im,12,17);aktar(im,gpu);esit(im,gpu);});
test('shrink, hidden, regrow and previously unknown portion',()=>{const x=kur(),im=mesh(64,4),a=im.instanceMatrix,gpu=new Uint32Array(a.array.length);x.api.dilim856(im);aktar(im,gpu,true);im.count=1;a.array[44]=3;a.array[12]=7;a.needsUpdate=true;x.api.dilim856(im);aralik(im,12,1);aktar(im,gpu);esit(im,gpu);im.count=0;a.needsUpdate=true;x.api.dilim856(im);assert.equal(a.updateRange.count,-1);im.count=7;a.needsUpdate=true;x.api.dilim856(im);aralik(im,44,68);aktar(im,gpu);esit(im,gpu);});
test('pool replacement / context restore full upload, previous callback preserved',()=>{const x=kur(),im=mesh(),a=im.instanceMatrix;let called=0;a.onUpload(function(){assert.equal(this,a);called++;});x.api.dilim856(im);const gpu=new Uint32Array(a.array.length);aktar(im,gpu,true);assert.equal(called,1);a.array[12]=5;a.needsUpdate=true;x.api.dilim856(im);aktar(im,gpu,true);assert.equal(called,2);esit(im,gpu);a.array[22]=9;a.needsUpdate=true;x.api.dilim856(im);aralik(im,22,1);aktar(im,gpu);esit(im,gpu);const ne=mesh(128,9),g=new Uint32Array(ne.instanceMatrix.array.length);x.api.dilim856(ne);aralik(ne,0,144);aktar(ne,g,true);esit(ne,g);});
test('existing other writer / invalid count / non-float attribute left alone',()=>{const x=kur(),im=mesh(),a=im.instanceMatrix;a.updateRange.offset=8;a.updateRange.count=3;x.api.dilim856(im);aralik(im,8,3);im.count=99;a.updateRange.count=-1;x.api.dilim856(im);assert.equal(a.updateRange.count,-1);im.count=1;im.instanceMatrix={array:new Uint16Array(16),itemSize:16};assert.doesNotThrow(()=>x.api.dilim856(im));});
test('BAR17 and SU71 writer hooks; bloom skip; disable flag',()=>{const x=kur(),b=mesh(),s=mesh();x.BAR17.A.push(b);x.SU71.keys.set('s',{im:s});assert.equal(x.bars17(), 'bars');aralik(b,0,48);assert.equal(x.scene.onBeforeRender(),'scene');aralik(s,0,48);s.instanceMatrix.updateRange.count=-1;x.scene.onBeforeRender();assert.equal(s.instanceMatrix.updateRange.count,-1);assert.equal(x.C.s,2);let z=kur(true),a=mesh();z.BAR17.A.push(a);z.bars17();z.scene.onBeforeRender();assert.equal(a.instanceMatrix.updateRange.count,-1);});
console.log('savas_tamponu856:',tests,'test passed; host only.');
