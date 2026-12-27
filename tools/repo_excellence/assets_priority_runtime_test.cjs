#!/usr/bin/env node
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),cp=require('node:child_process');
const {makeSource,fixture,pbr,load,find,TEX}=require('./assets_priority_runtime.cjs');
const root=process.argv[2],release=cp.execFileSync('git',['-C',root,'rev-parse',process.argv[3]]).toString().trim(),candidate=process.argv[4];
const T=require(path.join(root,'vendor/three-r147/build/three.min.js')),base=makeSource(root,release);
function candidateSource(){
 const s=fs.readFileSync(candidate,'utf8'),original=base.get('src/js/dunya/22_assets.js').toString();
 const x=/function dokuSira\(\)\{[\s\S]*?\nfunction dokuYukle/,a=original.match(x)[0],b=s.match(x)[0];
 assert.equal(original.replace(a,b),s);
 const emit=s=>s.replace(/\bcatch\s*(?:\(\s*([A-Za-z_$][\w$]*)\s*\))?\s*\{\s*\}/g,(_,n)=>'catch('+(n||'_h')+'){self.KH&&KH('+(n||'_h')+')}');
 return {...base,P:emit(s.slice(s.indexOf('const PBRT='),s.indexOf('/* ---------- ortam:')))};
}
const next=candidateSource(),u='assets/tex/rough_linen_diff.webp';
test('real title gate and hero double-body join, duplicate legacy request',()=>{
 const o=fixture(T,base);for(const x of TEX)pbr(o,x);assert.equal(o.api.Q.n,0);assert.equal(o.api.Q.L.length,9);
 load(o,'sovalye','a');load(o,'sovalye','b');assert.equal(o.starts.filter(x=>x.kind==='glb').length,2);
 o.finish(find(o,'glb','sovalye.glb'));assert.equal(o.callbacks.length,0);o.finish(find(o,'glb','sovalye_yeni'));assert.equal(o.callbacks.length,2);
 o.emit('pointerdown');assert.equal(o.api.Q.n,6);load(o,'cadi','c');assert.equal(o.api.Q.n,6);assert.equal(o.starts.filter(x=>x.kind==='glb').length,4);
});
test('ready reuse occurs only after title gate, independent Source and UV retained',()=>{
 const o=fixture(T,next),a=o.api.G.doku(u),b=o.api.G.doku(u,t=>t.repeat.set(3,3)),p=pbr(o,'rough_linen_diff');
 o.finish(find(o,'image','rough_linen'));assert(!p.image);assert.equal(o.api.Q.L.length,1);assert.equal(o.api.Q.n,0);
 o.emit('pointerdown');assert.equal(p.image,a.image);assert.notEqual(p.source,a.source);assert.equal(b.source,a.source);assert.equal(b.repeat.x,3);assert.equal(a.repeat.x,1);
 assert.equal(o.api.Q.L.length,0);assert.equal(o.api.Q.n,0);assert.equal(o.starts.filter(x=>x.kind==='pbr').length,0);assert.equal(o.manager.start,0);assert.equal(o.manager.end,0);
});
test('pending raw is not promoted or coupled to PBR network',()=>{
 const o=fixture(T,next),a=o.api.G.doku(u),p=pbr(o,'rough_linen_diff');o.emit('pointerdown');
 assert.equal(o.api.Q.n,1);assert.equal(o.starts.filter(x=>x.kind==='pbr').length,1);
 o.finish(find(o,'pbr','rough_linen'));o.finish(find(o,'image','rough_linen'));assert.notEqual(a.image,p.image);assert.equal(o.manager.start,1);assert.equal(o.manager.end,1);assert.equal(o.api.Q.n,0);
});
test('failed raw path still uses normal PBR request/retry',()=>{
 const o=fixture(T,next),a=o.api.G.doku(u),p=pbr(o,'rough_linen_diff');o.finish(find(o,'image','rough_linen'),false);
 assert.equal(o.api.G.isler.get('resim:'+u).st,3);o.emit('pointerdown');o.finish(find(o,'pbr','rough_linen'),false);assert.equal(o.api.Q.n,0);
 o.tick(1500);o.finish(find(o,'image','rough_linen'));const q=o.starts.find(x=>x.kind==='pbr'&&!x.done);
 if(q)o.finish(q);
 assert(p.image);assert.equal(o.api.Q.n,0);assert.equal(o.manager.start,o.manager.end);
});
test('ready but invalid image dimensions not reused',()=>{
 const o=fixture(T,next),a=o.api.G.doku(u),p=pbr(o,'rough_linen_diff');o.finish(find(o,'image','rough_linen'));a.image.naturalHeight=0;o.emit('pointerdown');
 assert.equal(o.starts.filter(x=>x.kind==='pbr').length,1);o.finish(find(o,'pbr','rough_linen'));assert.notEqual(p.image,a.image);
});
test('reuse skips only ready item, six slots and FIFO for remaining real textures',()=>{
 const o=fixture(T,next),a=o.api.G.doku(u);o.finish(find(o,'image','rough_linen'));pbr(o,'rough_linen_diff');
 const rest=TEX.filter(x=>x!=='rough_linen_diff').map(x=>pbr(o,x));o.emit('pointerdown');assert.equal(o.api.Q.n,6);assert.equal(o.api.Q.L.length,2);
 for(const q of o.starts)if(q.kind==='pbr'&&!q.done)o.finish(q);
 assert.deepEqual(o.starts.filter(x=>x.kind==='pbr').map(x=>x.url.split('/').at(-1).split('.webp')[0]),TEX.filter(x=>x!=='rough_linen_diff'));
 assert.equal(o.peak(),6);assert.equal(o.api.Q.n,0);assert.equal(o.api.Q.L.length,0);assert(rest.every(t=>t.image));assert.equal(o.manager.start,8);assert.equal(o.manager.end,8);
});
