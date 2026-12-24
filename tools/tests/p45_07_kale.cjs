'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'../..'),baseRoot=process.env.KM_KALE_BASE,rel='src/js/x/854_kartografya.js';
const old=baseRoot?fs.readFileSync(path.join(baseRoot,rel),'utf8'):cp.execFileSync('git',['show','a5c50aeddca8cf3f1e1c171bc726585519ccce93:'+rel],{cwd:root,encoding:'utf8'});
const next=fs.readFileSync(path.join(root,rel),'utf8');
function engine(source){
 const c={LANG12:'tr',mapBuild114(){},mapOpen114(){},mapClose114(){},mapDraw114(){},mapGo114(){},drawMap(){},XTICK:[],addEventListener(){},lordExitBlocked46:(z,it)=>!!it.locked,
  NC149:{pr:.32},liveCol149:(z,c)=>!c.off&&(!c.owner149||c.owner149.parent===z.group&&c.owner149.visible)};
 vm.createContext(c);vm.runInContext(source,c);return c;
}
const A=engine(old),B=engine(next);
const world=(w=11,h=11,kind='town')=>{
 const grid=new Uint8Array(w*h),seen=new Uint8Array(w*h).fill(1);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(x===0||y===0||x===w-1||y===h-1)grid[y*w+x]=1;
 return {kind,W:w,H:h,grid,seen,group:{},col10:[],inter:[]};
};
const z=world(),owner={parent:z.group,visible:true};z.col10.push({x:5.5,z:5.5,r:.582184895,owner149:owner});
const start={x:2.5,z:5.5},target=5*z.W+8;
let ag=A.cartGraph854(z,start.x,start.z),bg=B.cartGraph854(z,start.x,start.z),ar=A.cartRoute854(ag,target),br=B.cartRoute854(bg,target);
assert(ar&&br&&br.distance>ar.distance);
assert(!B.cartPropLine854(bg.town,start.x,start.z,ar.end.x,ar.end.z,false));
const check=(g,r,s)=>{
 let a=s;
 for(let i=0;i<r.points.length;i++){let b=r.points[i];assert(B.cartLine854(g.zone,a.x,a.z,b.x,b.z,g.town,i===0));a=b;}
};
check(bg,br,start);
assert.equal(bg.town.props.length,1);
const mid=(5*z.W+5);assert(bg.d[mid]<0);
assert.deepEqual(JSON.parse(JSON.stringify(z.col10.map(c=>[c.x,c.z,c.r,c.owner149.visible]))),[[5.5,5.5,.582184895,true]]);
// Newly hidden, retired/off props are ignored, a refresh sees actual state.
owner.visible=false;let plain=B.cartGraph854(z,start.x,start.z);assert.equal(plain.town,null);assert.equal(JSON.stringify(B.cartRoute854(plain,target)),JSON.stringify(ar));
owner.visible=true;z.col10[0].off=true;assert.equal(B.cartGraph854(z,start.x,start.z).town,null);z.col10[0].off=false;
// Stand within the conservative buffer but already outside the native push
// circle. Only an outward exit is allowed; no teleport / no collider bypass.
const escape={x:6.45,z:5.5},eg=B.cartGraph854(z,escape.x,escape.z),er=B.cartRoute854(eg,target);
assert(er&&er.points.length&&er.distance>0);check(eg,er,escape);
assert(B.cartPropLine854(eg.town,escape.x,escape.z,7.5,5.5,true));
assert(!B.cartPropLine854(eg.town,escape.x,escape.z,4.5,5.5,true));
// Fog remains authoritative even with prop obstacles, and no hidden tiles
// get written/revealed.
const fog=world(11,11);fog.col10=[{x:5.5,z:5.5,r:.5}];
for(let y=1;y<10;y++)fog.seen[y*fog.W+5]=0;
const fogRaw=Buffer.from(fog.seen).toString('hex'),fg=B.cartGraph854(fog,start.x,start.z);
assert.equal(fg.d[target],-1);assert.equal(B.cartRoute854(fg,target),null);assert.equal(Buffer.from(fog.seen).toString('hex'),fogRaw);
// Continuous midpoint check: endpoints can be safe while an edge crosses a
// circle. All accepted centre edges must satisfy the analytic rule.
let edges=0;
for(let k=0;k<bg.d.length;k++)if(bg.d[k]>0){
 const from=bg.prev[k],a=B.cartPoint854(z,from),b=B.cartPoint854(z,k);
 assert(B.cartPropLine854(bg.town,a.x,a.z,b.x,b.z,false));edges++;
}
// Actual old dungeon source behavior is byte-identical over seeded grids,
// with fake col10 data present to ensure no dungeon rule change.
let seed=85447,draw=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
let routes=0,graphs=0;
for(let n=0;n<24;n++){
 const d=world(19,17,'dungeon');d.col10=[{x:5.5,z:5.5,r:3}];
 for(let y=1;y<d.H-1;y++)for(let x=1;x<d.W-1;x++)if(x!==1&&y!==1){const v=draw();if(v<.16)d.grid[y*d.W+x]=1;else if(v<.23)d.seen[y*d.W+x]=0;}
 const a=A.cartGraph854(d,1.5,1.5),b=B.cartGraph854(d,1.5,1.5);
 assert.equal(b.town,null);assert.deepEqual(Array.from(a.d),Array.from(b.d));assert.deepEqual(Array.from(a.prev),Array.from(b.prev));graphs++;
 for(let k=0;k<a.d.length;k++)if(a.d[k]>=0){assert.equal(JSON.stringify(A.cartRoute854(a,k)),JSON.stringify(B.cartRoute854(b,k)));routes++}
}
console.log('town static circles exact detour, safe outward exit, off/hidden live refresh, survey fog, immutable world; centre-edge checks',edges,'old dungeon graph/path parity',graphs,routes);
console.log('old/new route',JSON.stringify({old:ar,new:br,escape:er}));
