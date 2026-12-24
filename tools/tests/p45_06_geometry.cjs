'use strict';
/* Source A/B for the pure region and terrain generators at the exact P45-05 base. */
const assert=require('node:assert/strict'),fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path');
const {performance}=require('node:perf_hooks');
const root=path.resolve(__dirname,'../..'),base=process.argv[2]||'68351ef218465d3f5251c1ee5ff489553d7b07dc';
const old=p=>cp.execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'}),now=p=>fs.readFileSync(path.join(root,p),'utf8');
const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);assert.ok(i>=0&&j>i,a);return s.slice(i,j);};
const rf='src/js/dunya/24b_regions.js',bf='src/js/dunya/75_biomes.js',lf='src/js/dunya/24_layouts.js',util='src/js/cekirdek/01_util.js';
const R0=old(rf),R1=now(rf),T0=cut(old(bf),'function terrain5','/* ---------- dokular'),T1=cut(now(bf),'function terrain5','/* ---------- dokular');
let lg=cut(old(lf),'const LAYOUTS=','{const _gd=genDungeon');const noise=cut(old(util),'function hash2','/* ---------- audio');
const mulberry=new Function(old('src/js/ag/12_net.js').split('\n').find(x=>x.startsWith('function mulberry'))+';return mulberry;')();
function randomRuntime(measure){
 const M={rng:0,gets:0,at:0,noises:0,pairs:0,indexPush:0,flatPush:0,xDivs:0};
 let rng=mulberry(1),calls=0;const random=()=>{calls++;if(measure)M.rng++;return rng();},math=Object.create(Math);math.random=random;
 const R=(a,b)=>a+random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),chance=p=>random()<p,pick=a=>a[Math.floor(random()*a.length)],dist=(a,b,c,d)=>Math.hypot(a-c,b-d),clamp=(v,a,b)=>v<a?a:v>b?b:v;
 return {M,math,R,RI,chance,pick,dist,clamp,reset(seed){rng=mulberry(seed);calls=0;for(const k of Object.keys(M))M[k]=0;},calls:()=>calls};
}
function regionRuntime(s,measure){
 const r=randomRuntime(measure);let p=lg;
 if(measure){const a='const get=(x,y)=>';assert.ok(p.includes(a));p=p.replace(a,'const get=(x,y)=>(M.gets++,').replace('?1:g[y*W+x];','?1:g[y*W+x]);');}
 const n=measure?noise.replace('function vnoise(x,y,s){','function vnoise(x,y,s){M.noises++;'):noise;
 const code=n+p+cut(s,'const THEMES9=','/* ---------- üretimi devral')+'return{LG,LGEN,GEN9,region9,singleGen9,bigGen9,bossGen9,pocket9,THEMES9,masks9};';
 return {...r,...new Function('Math','R','RI','chance','pick','dist','clamp','M',code)(r.math,r.R,r.RI,r.chance,r.pick,r.dist,r.clamp,r.M)};
}
function terrainRuntime(s,measure){
 const r=randomRuntime(measure);
 let p=s,n=noise;
 if(measure){
  const at='const at=(x,y)=>';assert.ok(p.includes(at));p=p.replace(at,'const at=(x,y)=>(M.at++,').replace('?1:g[y*W+x];','?1:g[y*W+x]);');
  n=n.replace('function vnoise(x,y,s){','function vnoise(x,y,s){M.noises++;');
  p=p.replace('add.push([x,y])','(M.pairs++,add.push([x,y]))').replace('cells.push([x,y])','(M.pairs++,cells.push([x,y]))')
   .replace('add.push(y*W+x)','(M.indexPush++,add.push(y*W+x))').replace('cells.push(x,y)','(M.flatPush++,cells.push(x,y))')
   .replace('const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;','const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;M.xDivs++;')
   .replace('const dx=(x+.5-cx)/rx,dx2=dx*dx;','const dx=(x+.5-cx)/rx,dx2=dx*dx;M.xDivs++;');
 }
 const code=n+p+';return terrain5;';
 return {...r,terrain5:new Function('Math','R','RI','chance','pick','dist','clamp','M',code)(r.math,r.R,r.RI,r.chance,r.pick,r.dist,r.clamp,r.M)};
}
const snap=z=>JSON.stringify(z,(_k,v)=>v instanceof Uint8Array?Array.from(v):v instanceof Set?Array.from(v):v);
function genRegion(r,f,seed,boss=false){
 r.reset(seed);const z={kind:'dungeon',floor:f,seed,id:seed,pil:new Set(),boss};const info=r.region9(z);z.reg9=info;
 if(boss)r.bossGen9(z,info);else if(info.last)r.bigGen9(z,info);else if(info.T.lg){r.LGEN[info.T.lg](z);z.layout=info.T.lg;}else r.singleGen9(z,info);
 return z;
}
const ra=regionRuntime(R0,true),rb=regionRuntime(R1,true),regions=[],regionStats={gets:[0,0],noises:[0,0],rng:[0,0],bytes:0};
for(let i=0;i<60;i++){
 const floor=i%3===0?5*(1+(i*7)%50):1+(i*19)%249,seed=1007+i*977,boss=i%10===0;
 const a=genRegion(ra,floor,seed,boss),b=genRegion(rb,floor,seed,boss);
 assert.equal(snap(b),snap(a),'region '+floor+'/'+seed);assert.equal(ra.calls(),rb.calls());
 regionStats.gets[0]+=ra.M.gets;regionStats.gets[1]+=rb.M.gets;regionStats.noises[0]+=ra.M.noises;regionStats.noises[1]+=rb.M.noises;regionStats.rng[0]+=ra.calls();regionStats.rng[1]+=rb.calls();regionStats.bytes+=a.grid.length;
 regions.push(a);
}
assert.ok(regionStats.gets[1]<regionStats.gets[0]&&regionStats.noises[1]<regionStats.noises[0]);
/* Fixed exact pocket fixture includes all-open, mostly blocked, and actual region geometry. */
const pocketSpecs=[];
for(let i=0;i<30;i++){
 const W=66+i%5,grid=new Uint8Array(W*W),rnd=mulberry(811+i*997);
 if(i%3===0)grid.fill(0);else for(let j=0;j<grid.length;j++)grid[j]=rnd()<(i%3===1?.48:.16)?1:0;
 pocketSpecs.push({W,grid,b:{x:2,y:2,w:W-4,h:W-4},n:12,sp:9,seed:1777+i});
}
for(const z of regions.slice(0,12))pocketSpecs.push({W:z.W,grid:z.grid,b:{x:2,y:2,w:z.W-4,h:z.W-4},n:12,sp:9,seed:z.seed});
function pocketRun(r,measure){
 let gets=0,calls=0,out=[];
 for(const q of pocketSpecs){r.reset(q.seed);const z={pil:new Set()},L=r.LG(z,q.W);L.g.set(q.grid);const a=r.pocket9(L,q.b,q.n,q.sp);gets+=r.M.gets;calls+=r.calls();if(measure)out.push(snap(a));else out.push(a.length);}
 return {gets,calls,out};
}
const pa=pocketRun(ra,true),pb=pocketRun(rb,true);
assert.deepEqual(pb.out,pa.out);assert.equal(pb.calls,pa.calls);assert.ok(pb.gets<pa.gets);
const forestSpecs=Array.from({length:30},(_,i)=>{const W=70+i%4*12;return{W,b:{x:2+(i%3),y:2,w:W-6,h:i%2===0?W-4:Math.floor((W-4)/2)},seed:7007+i*71};});
function forestRun(r,measure){
 let noises=0,calls=0,out=[];
 for(const q of forestSpecs){r.reset(q.seed);const z={pil:new Set(),seed:q.seed},L=r.LG(z,q.W);r.masks9(z,q.W);const v=r.GEN9.forest(L,z,q.b);noises+=r.M.noises;calls+=r.calls();out.push(measure?snap({z,v}):v.rooms.length+z.pil.size+L.g[19]);}
 return {noises,calls,out};
}
const fa=forestRun(ra,true),fb=forestRun(rb,true);assert.deepEqual(fb.out,fa.out);assert.equal(fb.calls,fa.calls);assert.ok(fb.noises<fa.noises);

/* Terrain fixtures: source-generated regions + large synthetic continental zoning.
   A clone keeps safeRoom references, fractional room bounds and pool flags intact. */
const terrainSpecs=[];
for(const z of regions.slice(0,36))terrainSpecs.push(z);
for(let i=0;i<18;i++){
 const W=88+i%4*10,H=82+i%3*11,grid=new Uint8Array(W*H).fill(1),rnd=mulberry(725+i*41),rooms=[];
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++)grid[y*W+x]=rnd()<.22?1:0;
 for(let j=0;j<12;j++){const x=4+(j%4)*Math.floor((W-8)/4),y=4+Math.floor(j/4)*Math.floor((H-8)/3),w=18+i%4,h=17+i%3;rooms.push({x:j===5&&i%3===0?x+.25:x,y,w:j===6&&i%2===0?w+.5:w,h,cx:x+w/2,cy:y+h/2,pool:j===7&&i%3===0});}
 terrainSpecs.push({W,H,grid,rooms,pil:new Set([W*7+9,W*8+10]),exitRoom:rooms.at(-1),id:i+7,seed:i+388});
}
const combinations=[['erode'],['chasm'],['erode','chasm'],['alcove','dais','island','pit'],['chasm','erode','pit','island']];
function terrainRun(r,combos,measure){
 const M={at:0,noises:0,pairs:0,indexPush:0,flatPush:0,xDivs:0,rng:0},out=[];let cells=0;
 for(const z0 of terrainSpecs)for(const ter of combos){
  const z=structuredClone(z0);r.reset(z0.seed||1);r.terrain5(z,{ter});
  for(const k of Object.keys(M))M[k]+=r.M[k];cells+=z.grid.length;
  out.push(measure?snap(z):z.void5.size+z.bridge5.length+z.grid[17]+r.calls());
 }
 return {M,out,cells};
}
const ta=terrainRuntime(T0,true),tb=terrainRuntime(T1,true),A=terrainRun(ta,combinations,true),B=terrainRun(tb,combinations,true);
assert.deepEqual(B.out,A.out);assert.equal(B.M.rng,A.M.rng);assert.equal(B.M.noises,A.M.noises);
assert.ok(B.M.at<A.M.at&&B.M.pairs<A.M.pairs&&B.M.xDivs===A.M.xDivs);
assert.equal(A.M.pairs,B.M.indexPush+B.M.flatPush,'same coordinates selected');
const E0=terrainRun(ta,[['erode']],true),E1=terrainRun(tb,[['erode']],true),C0=terrainRun(ta,[['chasm']],true),C1=terrainRun(tb,[['chasm']],true);
assert.deepEqual(E0.out,E1.out);assert.deepEqual(C0.out,C1.out);
console.log(JSON.stringify({regions:{cases:regions.length,...regionStats},pockets:{cases:pocketSpecs.length,gets:[pa.gets,pb.gets],rng:pa.calls},forests:{cases:forestSpecs.length,noises:[fa.noises,fb.noises],rng:fa.calls},terrain:{cases:terrainSpecs.length*combinations.length,cells:A.cells,old:A.M,new:B.M},erode:{old:E0.M,new:E1.M},chasm:{old:C0.M,new:C1.M},parity:'full region/terrain arrays & map state exact including RNG, noise calls, fractional room cases'},null,2));
/* Isolate each proposed hot operation in raw host timing, then combined candidate.
   A/B alternate order, no instrumentation in timings. */
const eScan0='let o=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(at(x+a,y+b)===0)o++;if(o>=3&&';
const eScan1='let need=3;scan:for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(at(x+a,y+b)===0&&--need===0)break scan;if(!need&&';
const eBuf0='add.push([x,y]);}add.forEach(([x,y])=>set(x,y,0));';
const eBuf1='add.push(y*W+x);}for(let i=0;i<add.length;i++)g[add[i]]=0;';
const cBuf0='cells.push([x,y]);}\n    if(cells.length<6)return;cells.forEach(([x,y])=>{set(x,y,2);z.void5.add(y*W+x);});';
const cBuf1='cells.push(x,y);}\n    if(cells.length<12)return;for(let i=0;i<cells.length;i+=2){const x=cells[i],y=cells[i+1];set(x,y,2);z.void5.add(y*W+x);}';
const cDx0='for(let x=r.x+3;x<r.x+r.w-3;x++)for(let y=r.y+3;y<r.y+r.h-3;y++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<1+vnoise(x*.6,y*.6,id+5)*.35-.2&&at(x,y)===0)cells.push([x,y]);}';
const cDx1='for(let x=r.x+3;x<r.x+r.w-3;x++){const dx=(x+.5-cx)/rx,dx2=dx*dx;for(let y=r.y+3;y<r.y+r.h-3;y++){const dy=(y+.5-cy)/ry;if(dx2+dy*dy<1+vnoise(x*.6,y*.6,id+5)*.35-.2&&at(x,y)===0)cells.push([x,y]);}}';
function alt(old,parts){for(const [a,b] of parts){assert.ok(old.includes(a),a);old=old.replace(a,b);}return old;}
const rawRegionA=regionRuntime(R0,false),rawRegionB=regionRuntime(R1,false);
const rawTerrain=terrainRuntime(T0,false),rawCombined=terrainRuntime(T1,false);
const onlyScan=terrainRuntime(alt(T0,[[eScan0,eScan1]]),false);
const onlyBuffer=terrainRuntime(alt(T0,[[eBuf0,eBuf1],[cBuf0,cBuf1]]),false);
const onlyDx=terrainRuntime(alt(T0,[[cDx0,cDx1]]),false);
function measure(label,fa,fb){
 assert.deepEqual(fa(),fb(),'raw benchmark state '+label);fa();fb();fa();fb();
 const a=[],b=[];for(let i=0;i<7;i++)for(const [f,times] of i%2?[[fb,b],[fa,a]]:[[fa,a],[fb,b]]){const t=performance.now();f();times.push(performance.now()-t);}
 const med=x=>[...x].sort((a,b)=>a-b)[3],round=x=>+x.toFixed(3);
 console.log(JSON.stringify({label,rawA:a.map(round),rawB:b.map(round),median:[round(med(a)),round(med(b))],faster:a.reduce((n,x,i)=>n+(b[i]<x),0)}));
}
measure('pocket native source x4',()=>{let v=[];for(let j=0;j<4;j++)v=pocketRun(rawRegionA,false).out;return v;},()=>{let v=[];for(let j=0;j<4;j++)v=pocketRun(rawRegionB,false).out;return v;});
const tf=(f,c)=>()=>terrainRun(f,c,false).out;
measure('forest edge noise skip',()=>forestRun(rawRegionA,false).out,()=>forestRun(rawRegionB,false).out);
measure('erode threshold only',tf(rawTerrain,[['erode']]),tf(onlyScan,[['erode']]));
measure('flat buffer only',tf(rawTerrain,[['erode','chasm']]),tf(onlyBuffer,[['erode','chasm']]));
measure('rejected diagnostic chasm x ellipse hoist only',tf(rawTerrain,[['chasm']]),tf(onlyDx,[['chasm']]));
measure('combined terrain paths',tf(rawTerrain,[['erode','chasm']]),tf(rawCombined,[['erode','chasm']]));
