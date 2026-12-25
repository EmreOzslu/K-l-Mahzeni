'use strict';
/* Exact source A/B for the open-world generator and its hot forest/road work. */
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict'),path=require('node:path');
const {performance}=require('node:perf_hooks');
const root=path.resolve(__dirname,'../..'),base=process.argv[2]||'0ede517a443accd5f76739258ee82e80fb9ff080';
const file='src/js/dunya/25_world.js',util='src/js/cekirdek/01_util.js',net='src/js/ag/12_net.js';
const old=p=>cp.execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'});
const s0=old(file),s1=fs.readFileSync(path.join(root,file),'utf8');
const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);assert.ok(i>=0&&j>i,a);return s.slice(i,j);};
const rawNoise=cut(old(util),'function hash2','/* ---------- audio');
const mulberry=new Function(old(net).split('\n').find(x=>x.startsWith('function mulberry'))+';return mulberry;')();
function runtime(s,measure=false){
 const M={hashes:0,rounds:0,rng:0},math=measure?Object.create(Math):Math;
 if(measure)math.round=x=>{M.rounds++;return Math.round(x);};
 const noise=measure?rawNoise.replace('function hash2(x,y,s){','function hash2(x,y,s){M.hashes++;'):rawNoise;
 let rng=mulberry(9091);const random=()=>{M.rng++;return rng();},chance=p=>random()<p,RI=(a,b)=>Math.floor(a+random()*(b+1-a));
 const part=cut(s,'const WW=','/* görsel: yollar');
 const out=new Function('Math','chance','RI','M',noise+part+';return{genWorld,fbm,WPOI,W:WW,sampler:typeof worldFbm25===\'function\'?worldFbm25:null};')(math,chance,RI,M);
 return {...out,M,reset(n){rng=mulberry(n);M.hashes=M.rounds=M.rng=0;}};
}
const a=runtime(s0,true),b=runtime(s1,true);assert.equal(a.W,190);assert.equal(b.W,190);
const W=a.W,forest=b.sampler(W,24,3,77),detail=b.sampler(W,7,2,13);
let nSamples=0;
for(let y=0;y<W;y++)for(let x=0;x<W;x++){
 assert.ok(Object.is(forest(x,y),a.fbm(x/24,y/24,3,77)),[x,y,'forest'].join(','));
 assert.ok(Object.is(detail(x,y),a.fbm(x/7,y/7,2,13)),[x,y,'detail'].join(','));
 nSamples+=2;
}
const forestOnlyHash=[a.M.hashes,b.M.hashes];assert.ok(forestOnlyHash[1]<forestOnlyHash[0]/50);
/* yer adı geometri değildir: 1084'te 'Kül Krateri' → 'Cam Krateri' oldu */
const snapshot=z=>JSON.stringify({...z,rooms:z.rooms.map(({poi:{n,...poi},...r})=>({...r,poi})),grid:Array.from(z.grid),road:Array.from(z.road),seen:Array.from(z.seen),pil:Array.from(z.pil)});
const totals={hashes:[0,0],rounds:[0,0],rng:[0,0]},proof=[];
for(const seed of [9091,1,7,19,101,333,983,2026,2048,99991]){
 const A={pil:new Set()},B={pil:new Set()};
 a.reset(seed);b.reset(seed);a.genWorld(A);b.genWorld(B);
 assert.equal(snapshot(B),snapshot(A),'world seed '+seed);
 assert.equal(a.M.rng,b.M.rng);
 for(const k of Object.keys(totals)){totals[k][0]+=a.M[k];totals[k][1]+=b.M[k];}
 proof.push({seed,grid:A.grid.length,road:A.road.reduce((n,v)=>n+v,0),pillars:A.pil.size,rng:a.M.rng});
}
assert.ok(totals.hashes[1]<totals.hashes[0]/25);
assert.ok(totals.rounds[1]<totals.rounds[0]/2);
console.log(JSON.stringify({exactNoiseSamples:nSamples,forestOnlyHash,tenFullWorlds:proof,totals,parity:'all 72,200 noise samples Object.is, entire grid/road/seen/start/rooms/exit/pillars and RNG exact'},null,2));

function roadRuntime(s){
 const W=190,g=new Uint8Array(W*W),road=new Uint8Array(W*W),set=(x,y,v)=>{if(x>=0&&y>=0&&x<W&&y<W)g[y*W+x]=v;};
 const p=new Function('road','set','W',cut(s,'const paint=','const P_=')+';return paint;')(road,set,W);
 const P_=k=>a.WPOI.find(p=>p.k===k),J1={x:58,y:95},HB=P_('hub'),J2={x:128,y:100};
 const args=[[P_('gate'),J1],[J1,HB],[HB,J2],[J2,P_('crater')],[J1,P_('bandit')],[J1,P_('tree')],[P_('tree'),P_('wolf')],[HB,P_('chapel')],[HB,P_('village')],[J2,{x:140,y:58}],[J2,P_('tower')]].map(([a,b])=>[a.x,a.y,b.x,b.y]);
 return {go(n){for(let j=0;j<n;j++){road.fill(0);g.fill(1);for(const v of args)p(...v);}return [Buffer.from(road),Buffer.from(g)];}};
}
const ra=roadRuntime(s0),rb=roadRuntime(s1);assert.deepEqual(rb.go(1),ra.go(1));
const rawA=runtime(s0),rawB=runtime(s1);let checksum=0;
function worldBatch(r,n){let sum=0;for(let i=0;i<n;i++){r.reset(9091+i);const z={pil:new Set()};r.genWorld(z);sum+=z.grid[123+i]+z.pil.size+z.road[234+i];}return sum;}
function forestBatch(r,n){let sum=0;for(let j=0;j<n;j++){const f=r.sampler?r.sampler(W,24,3,77):(x,y)=>r.fbm(x/24,y/24,3,77),d=r.sampler?r.sampler(W,7,2,13):(x,y)=>r.fbm(x/7,y/7,2,13);
 for(let y=0;y<W;y++)for(let x=0;x<W;x++)sum+=f(x,y)+d(x,y)*.18;}return sum;}
function times(label,fa,fb){
 assert.deepEqual(fa(),fb());for(let i=0;i<3;i++){fa();fb();}
 const A=[],B=[];for(let i=0;i<7;i++){const funcs=i%2?[[fb,B],[fa,A]]:[[fa,A],[fb,B]];for(const [f,out] of funcs){const t=performance.now(),v=f();out.push(performance.now()-t);checksum+=typeof v==='number'?v:v[0][0];}}
 const med=x=>[...x].sort((a,b)=>a-b)[3],round=x=>+x.toFixed(3);
 console.log(JSON.stringify({label,rawHostMsA:A.map(round),rawHostMsB:B.map(round),medianMs:[round(med(A)),round(med(B))],pairedCandidateFaster:A.reduce((n,x,i)=>n+(B[i]<x),0)}));
}
times('genWorld real generator x8',()=>worldBatch(rawA,8),()=>worldBatch(rawB,8));
times('forest raw exact samples x8',()=>forestBatch(rawA,8),()=>forestBatch(rawB,8));
times('road actual 11 paths x500',()=>ra.go(500),()=>rb.go(500));
assert.ok(Number.isFinite(checksum));
