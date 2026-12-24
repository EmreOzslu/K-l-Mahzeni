'use strict';
/* P45-06 KAT499 pure repair/perimeter/plan, exact source A/B. */
const assert=require('node:assert/strict'),fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path');
const {performance}=require('node:perf_hooks');
const root=path.resolve(__dirname,'../..'),base=process.argv[2]||'68351ef218465d3f5251c1ee5ff489553d7b07dc';
const old=p=>cp.execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'}),now=p=>fs.readFileSync(path.join(root,p),'utf8');
const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);assert.ok(i>=0&&j>i,a);return s.slice(i,j);};
const f='src/js/x/499_kat_tasarimi.js',S0=old(f),S1=now(f),world=old('src/js/dunya/06_world.js'),util=old('src/js/cekirdek/01_util.js');
const mulberry=new Function(old('src/js/ag/12_net.js').split('\n').find(x=>x.startsWith('function mulberry'))+';return mulberry;')();
const cellAt=world.split('\n').find(x=>x.startsWith('const cellAt='));
const pos=cut(world,'function randIn','function genDungeon');
const lg=cut(old('src/js/dunya/24_layouts.js'),'const LAYOUTS=','{const _gd=genDungeon');
const reg=cut(old('src/js/dunya/24b_regions.js'),'const THEMES9=','/* ---------- üretimi devral');
const noise=cut(util,'function hash2','/* ---------- audio');
const actualGD=S0.split('\n').find(x=>x.includes('const gdep='));
const actualKC=S0.split('\n').find(x=>x.includes('const kc='));
function env(){
 let rng=mulberry(1),calls=0;const random=()=>{calls++;return rng();},Math_=Object.create(Math);Math_.random=random;
 const R=(a,b)=>a+random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),chance=p=>random()<p,pick=a=>a[Math.floor(random()*a.length)],dist=(a,b,c,d)=>Math.hypot(a-c,b-d),clamp=(v,a,b)=>v<a?a:v>b?b:v;
 return{Math:Math_,R,RI,chance,pick,dist,clamp,reset(seed){rng=mulberry(seed);calls=0;},calls:()=>calls};
}
function runtime(s,measure=false){
 const e=env(),M={roomGrid:0,roomSeen:0,nearest:0,perimPairs:0,perimVisits:0,openCalls:0,dfNodes:0,dfDirectional:0};
 let fix=cut(s,' function fixReach',' {const _gd=genDungeon'),opens=cut(s,' function openings',' function distField'),df=cut(s,' function distField',' /* ---------- seeded plan'),plan=cut(s,' function plan',' /* ---------- görsel yardımcılar');
 if(measure){
  fix=fix.replace('&&g[y*W+x]===0)return y*W+x','&&(M.roomGrid++,g[y*W+x]===0))return y*W+x');
  fix=fix.replace('&&seen[y*W+x])return true','&&(M.roomSeen++,seen[y*W+x]))return true');
  fix=fix.replace('if(seen[i])return -1;if(first<0','if((M.roomSeen++,seen[i]))return -1;if(first<0');
  fix=fix.replace('&&g[i]===0)first=i','&&(M.roomGrid++,g[i]===0))first=i');
  fix=fix.replace('if(seen[i]){const d=Math.abs','if((M.nearest++,seen[i])){const d=Math.abs');
  fix=fix.replace('&&seen[y*W+a])','&&(M.nearest++,seen[y*W+a]))').replace('&&seen[y*W+b])','&&(M.nearest++,seen[y*W+b]))');
  df=df.replace('while(h<q.length){const c=q[h++],x=c%W,y=(c/W)|0;','while(h<q.length){M.dfNodes++;M.dfDirectional+=4;const c=q[h++],x=c%W,y=(c/W)|0;').replace('while(h<q.length){const c=q[h++],x=c%W,v=d[c]+1;','while(h<q.length){M.dfNodes++;const c=q[h++],x=c%W,v=d[c]+1;');
  opens=opens.replace('function openings(z,r){','function openings(z,r){M.openCalls++;')
    .replace(/ring\.push\(\[([^\]]+)\]\);/g,'{M.perimPairs++;ring.push([$1]);}')
    .replace('for(const[x,y]of ring){','for(const[x,y]of ring){M.perimVisits++;')
    .replace('const visit=(x,y)=>{','const visit=(x,y)=>{M.perimVisits++;');
 }
 const code='const D4=[[1,0],[-1,0],[0,1],[0,-1]],FLOORS_PER_ACT=50,MAXFLOOR=250;const cfg=()=>({on:true,kar:true,sis:true});'+actualGD+'\n'+actualKC+'\n'+cellAt+'\n'+pos+fix+opens+df+plan+';return{fixReach,openings,distField,plan};';
 const r=new Function('Math','R','RI','chance','pick','dist','M',code)(e.Math,e.R,e.RI,e.chance,e.pick,e.dist,M);
 return {...e,...r,M,reset(seed){e.reset(seed);for(const k of Object.keys(M))M[k]=0;}};
}
const ge=env(),gen=new Function('Math','R','RI','chance','pick','dist','clamp',noise+lg+reg+'return{region9,singleGen9,bigGen9,bossGen9,LGEN};')(ge.Math,ge.R,ge.RI,ge.chance,ge.pick,ge.dist,ge.clamp);
const snap=z=>JSON.stringify(z,(_k,v)=>ArrayBuffer.isView(v)?Array.from(v):v instanceof Set?Array.from(v):v);
const full=[];
for(let i=0;i<48;i++){
 const floor=1+(i*17)%245,seed=611+i*791,boss=i%12===0,z={kind:'dungeon',floor,ff:(floor-1)%50+1,seed,id:seed,pil:new Set(),boss,k499:{on:true,kar:i%2===0,sis:true}};
 ge.reset(seed);const info=gen.region9(z);z.reg9=info;
 if(boss)gen.bossGen9(z,info);else if(info.last)gen.bigGen9(z,info);else if(info.T.lg){gen.LGEN[info.T.lg](z);z.layout=info.T.lg;}else gen.singleGen9(z,info);
 z.safe268=z.rooms[2]?{r:z.rooms[2]}:null;z.donum268=z.rooms[3]?{r:z.rooms[3]}:null;full.push(z);
}
/* Disconnected rectangular rooms with near/far repair candidates and row-major ties. */
const rm=(x,y,w,h)=>({x,y,w,h,cx:Math.floor(x+w/2),cy:Math.floor(y+h/2)});
const fixSpecs=[...full];
for(let i=0;i<72;i++){
 const W=58+i%6*12,H=52+i%4*10,g=new Uint8Array(W*H).fill(1),rnd=mulberry(9281+i*7),rooms=[];
 // Build separated rooms, with gaps 1–24, and a narrow path for some near ties.
 const start=rm(5,5,10,10);rooms.push(start);
 for(let j=0;j<8;j++){const x=18+j%3*Math.floor((W-24)/3),y=3+Math.floor(j/3)*Math.floor((H-5)/3);rooms.push(rm(x,y,6+i%5,6+i%4));}
 for(const r of rooms)for(let y=r.y;y<r.y+r.h&&y<H-1;y++)for(let x=r.x;x<r.x+r.w&&x<W-1;x++)if(x>0&&y>0)g[y*W+x]=0;
 if(i%3===0)for(let x=12;x<23;x++)g[10*W+x]=0;
 if(i%5===0)for(let y=12;y<24;y++)g[y*W+10]=0;
 // Some rooms are empty/invalid or fractional and must not create an invented tunnel.
 if(i%4===0)rooms.push(rm(-3,3,4,4),rm(W-1,H-1,3,3),rm(20.25,20.5,4,5));
 const pil=new Set();for(let j=0;j<g.length;j++)if(g[j]&&rnd()<.01)pil.add(j);
 fixSpecs.push({W,H,grid:g,rooms,pil,seed:i+17,floor:i+1,ff:i%50+1,exitRoom:rooms[8],k499:{on:true,kar:true,sis:true}});
}
for(const x of [NaN,-4]){const W=20,H=18,g=new Uint8Array(W*H).fill(1),rooms=[rm(x,0,3,3),rm(4,4,4,4)];g[4*W+4]=0;fixSpecs.push({W,H,grid:g,rooms,pil:new Set(),seed:7});}
function caught(f){try{return {ok:true,v:f()};}catch(e){return {ok:false,name:e.name,message:e.message};}}
function fixRun(r,measure,fixtures=fixSpecs){
 const M={roomGrid:0,roomSeen:0,nearest:0},out=[];let fixes=0;
 for(const z0 of fixtures){const z=structuredClone(z0);r.reset(z.seed||1);const o=caught(()=>r.fixReach(z));assert.equal(o.ok,true,o.message);fixes+=o.v;
  for(const k of Object.keys(M))M[k]+=r.M[k];out.push(measure?snap(z):z.fix499+z.pil.size+z.grid[31]);}
 return {M,out,fixes};
}
const a=runtime(S0,true),b=runtime(S1,true),F0=fixRun(a,true),F1=fixRun(b,true);
assert.deepEqual(F1.out,F0.out);assert.equal(F1.fixes,F0.fixes);assert.deepEqual(F1.M,F0.M);
const openSpecs=[];
for(const z of full)for(const r of z.rooms)openSpecs.push({z,r});
for(let i=0;i<120;i++){const z=fixSpecs[full.length+i%72];const rw=[-2,0,1,3,5.5,12][i%6],rh=[-1,0,1,4.5,7,14][i%6];openSpecs.push({z,r:rm((i%5===0?-3:4+i%15)+(i%3===0?.25:0),(i%4===0?-2:4+i%17)+(i%6===0?.5:0),rw,rh)});}
function openRun(r,measure){const M={perimPairs:0,perimVisits:0,openCalls:0},out=[];for(const q of openSpecs){r.reset(1);const o=caught(()=>r.openings(q.z,q.r));assert.equal(o.ok,true,o.message);for(const k of Object.keys(M))M[k]+=r.M[k];out.push(measure?snap(o.v):o.v.length);}return{M,out};}
const O0=openRun(a,true),O1=openRun(b,true);assert.deepEqual(O1.out,O0.out);assert.equal(O0.M.perimVisits,O1.M.perimVisits);assert.ok(O1.M.perimPairs<O0.M.perimPairs);
function planRun(r,measure){const M={perimPairs:0,perimVisits:0,openCalls:0},out=[];let calls=0;for(const z0 of full){const z=structuredClone(z0);r.reset(z.seed);const before=measure?snap(z):null,o=caught(()=>r.plan(z));if(measure)assert.equal(snap(z),before);assert.equal(o.ok,true,o.message);
 calls+=r.calls();for(const k of Object.keys(M))M[k]+=r.M[k];out.push(measure?snap(o.v):o.v.L.length+o.v.cages.length+o.v.traps.length+o.v.chain.length);}
 return{M,out,calls};}
const P0=planRun(a,true),P1=planRun(b,true);assert.deepEqual(P1.out,P0.out);assert.equal(P1.calls,P0.calls);assert.ok(P1.M.openCalls<P0.M.openCalls);

const dfSpecs=[];for(const z of full){dfSpecs.push({z,x:z.exitRoom.cx+.5,y:z.exitRoom.cy+.5},{z,x:z.rooms[0].cx+.5,y:z.rooms[0].cy+.5});}
for(const z of fixSpecs.slice(full.length,full.length+30))dfSpecs.push({z,x:5,y:5});
const border={W:8,H:5,grid:new Uint8Array(40).fill(1)};border.grid[7]=0;border.grid[8]=0;border.grid[15]=0;border.grid[23]=0;
for(const [x,y] of [[7,0],[0,1],[-1,1],[8,1],[NaN,0],[Infinity,0],[0,-1],[3,4]])dfSpecs.push({z:border,x,y});
const odd={W:8.5,H:5,grid:new Uint8Array(42)};dfSpecs.push({z:odd,x:1,y:0},{z:odd,x:1,y:1});
const dfRun=(r,measure)=>{const M={dfNodes:0,dfDirectional:0},out=[];for(const q of dfSpecs){r.reset(1);const d=r.distField(q.z,q.x,q.y);M.dfNodes+=r.M.dfNodes;M.dfDirectional+=r.M.dfDirectional;out.push(measure?Buffer.from(d.buffer):d[Math.floor(d.length/3)]);}return{M,out};};
const D0=dfRun(a,true),D1=dfRun(b,true);assert.deepEqual(D1.out,D0.out);assert.equal(D1.M.dfNodes,D0.M.dfNodes);assert.ok(D1.M.dfDirectional<D0.M.dfDirectional);
const malformed=[{W:10,H:10,grid:new Uint8Array(100),rooms:[null],exitRoom:null,k499:{}},{W:10,H:10,grid:new Uint8Array(100),rooms:[rm(1,1,3,3),null],k499:{}},{W:10,H:10,grid:new Uint8Array(100),rooms:[rm(1,1,3,3),,rm(5,5,1,1)],k499:{},ff:2}];
for(const z of malformed){for(const r of [a,b])r.reset(5);const fa=caught(()=>a.plan(structuredClone(z))),fb=caught(()=>b.plan(structuredClone(z)));assert.deepEqual(fb,fa);}
for(const z of malformed){const fa=caught(()=>a.fixReach(structuredClone(z))),fb=caught(()=>b.fixReach(structuredClone(z)));assert.deepEqual(fb,fa);}
console.log(JSON.stringify({repairs:{cases:fixSpecs.length,fixes:F0.fixes,old:F0.M,new:F1.M},openings:{cases:openSpecs.length,old:O0.M,new:O1.M},plans:{cases:full.length,rng:P0.calls,old:P0.M,new:P1.M},distances:{cases:dfSpecs.length,old:D0.M,new:D1.M},malformedCases:malformed.length*2,parity:'full repaired grids, pil, doors, complete seeded plan and RNG exact; no zone mutation during plan'},null,2));
/* Individual raw variants; function source is not copied. */
const op0=cut(S0,' function openings',' function distField'),op1=cut(S1,' function openings',' function distField');
const l0=cut(S0,'const L=z.rooms.map','\n  const p='),l1=cut(S1,'const L=[];for(let i=0;i<z.rooms.length','\n  const p=');
function variant(parts){let s=S0;for(const [a,b] of parts){assert.ok(s.includes(a),a);s=s.replace(a,b);}return runtime(s,false);}
const d0=cut(S0,' function distField',' /* ---------- seeded plan'),d1=cut(S1,' function distField',' /* ---------- seeded plan');
const raw=runtime(S0,false),rawCombined=runtime(S1,false),stream=variant([[op0,op1]]),filter=variant([[l0,l1]]),dfOnly=variant([[d0,d1]]);
function measure(label,fa,fb){assert.deepEqual(fa(),fb(),label);fa();fb();fa();fb();const A=[],B=[];for(let i=0;i<7;i++)for(const [f,o] of i%2?[[fb,B],[fa,A]]:[[fa,A],[fb,B]]){const t=performance.now();f();o.push(performance.now()-t);}
 const med=x=>[...x].sort((a,b)=>a-b)[3],r=x=>+x.toFixed(3);console.log(JSON.stringify({label,rawA:A.map(r),rawB:B.map(r),median:[r(med(A)),r(med(B))],faster:A.reduce((n,x,i)=>n+(B[i]<x),0)}));}
measure('opening stream only x8',()=>{let v;for(let j=0;j<8;j++)v=openRun(raw,false).out;return v;},()=>{let v;for(let j=0;j<8;j++)v=openRun(stream,false).out;return v;});
const listPrefix='const ex=new Set([z.rooms[0],z.exitRoom,z.safe268&&z.safe268.r,z.donum268&&z.donum268.r].filter(Boolean));';
const roomListA=new Function('z',op0+listPrefix+l0+';return L;'),roomListB=new Function('z',op0+listPrefix+l1+';return L;');
for(const z of full)assert.equal(snap(roomListA(z)),snap(roomListB(z)));
const listBatch=f=>()=>{let n=0;for(let j=0;j<100;j++)for(const z of full)n+=f(z).length;return n;};
measure('plan exclude prefilter isolated list x100',listBatch(roomListA),listBatch(roomListB));
measure('distField actual source x5',()=>{let v;for(let j=0;j<5;j++)v=dfRun(raw,false).out;return v;},()=>{let v;for(let j=0;j<5;j++)v=dfRun(dfOnly,false).out;return v;});
measure('plan combined',()=>planRun(raw,false).out,()=>planRun(rawCombined,false).out);
