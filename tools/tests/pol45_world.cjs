const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),a=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const src=n=>fs.readFileSync(path.join(root,'src/js/x',n+'.js'),'utf8');
const listeners={},docListeners={},canvasListeners={},messages=[],rings=[],draws=[];
const cls={add(){},remove(){},toggle(){return false;},contains(){return false;}};
const c=new Proxy({},{
 get(t,k){if(k==='createRadialGradient')return ()=>({addColorStop(){}});return (...args)=>draws.push([k,...args]);},
 set(t,k,v){return true;}
});
const cv={width:200,height:200,getContext:()=>c,getBoundingClientRect:()=>({width:200,height:200,left:0,top:0}),
 addEventListener:(k,h)=>canvasListeners[k]=h};
const widget={classList:cls,querySelector:s=>s==='canvas'?cv:{innerHTML:''},addEventListener(){}};
const z={W:14,H:11,kind:'dungeon',grid:new Uint8Array(154),seen:new Uint8Array(154).fill(1),enemies:[],inter:[],ground:[]};
const p={x:1.5,z:5.5,face:0,qtrack:true};
let astarResult=null;
const ctx={Z:z,TOWN:{kind:'town'},P:p,MODE:'play',PANEL:null,CLK:{kind:null,goal:null,path:null},XTICK:[],PERSIST:[],
 IN27:{on:false},location:{search:''},navigator:{getGamepads:()=>[]},performance:{now:()=>1000},devicePixelRatio:1,
 ASTAR10b_DIR:[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.41],[1,-1,1.41],[-1,1,1.41],[-1,-1,1.41]],
 t18:(tr,en)=>tr,msg:s=>messages.push(s),sfx(){},ringFx:(...v)=>rings.push(v),astar:()=>astarResult,
 ON:{add(){}},qTracker(){},drawMap(){},navGoal11:()=>null,
 addEventListener:(k,h)=>(listeners[k]??=[]).push(h),
 document:{body:{classList:cls,appendChild(){}},createElement:()=>widget,getElementById:()=>null,
 addEventListener:(k,h)=>(docListeners[k]??=[]).push(h)}
};
vm.createContext(ctx);
vm.runInContext(src('114_harita'),ctx);
const run=x=>vm.runInContext(x,ctx);
const map=()=>run('MAP114');
ctx.mapBuild114();
const e=(button=0,primary=true)=>({button,isPrimary:primary,clientX:80,clientY:80,preventDefault(){},stopPropagation(){},target:{closest:k=>k==='#mmc'}});
ctx.mapOpen114();a.equal(map().on,true);
// 1. Non-primary / right-button pointer cannot install a route or close map.
canvasListeners.pointerdown(e(2));canvasListeners.pointerdown(e(0,false));a.equal(map().on,true);a.equal(ctx.CLK.kind,null);
ctx.mapClose114();for(const h of docListeners.pointerup)h(e(2));a.equal(map().on,false);
for(const h of docListeners.pointerup)h(e(0,false));a.equal(map().on,false);
for(const h of docListeners.pointerup)h(e());a.equal(map().on,true);
// 2. Invalid destinations do not overwrite the route; no path leaves it open.
const oldGoal={x:4,z:4},oldPath=[oldGoal];ctx.CLK.kind='move';ctx.CLK.goal=oldGoal;ctx.CLK.path=oldPath;
ctx.mapGo114(NaN,1);ctx.mapGo114(2,Infinity);ctx.mapGo114(9.5,5.5);
a.equal(map().on,true);a.equal(ctx.CLK.goal,oldGoal);a.equal(ctx.CLK.path,oldPath);a.equal(rings.length,0);a.equal(messages.at(-1),'Oraya yol bilinmiyor');
// 3. Normal path retains native mover contract.
astarResult=[{x:9.5,z:5.5}];ctx.mapGo114(9.5,5.5);
a.equal(map().on,false);a.equal(ctx.CLK.path,astarResult);a.equal(ctx.CLK.pi,0);a.equal(ctx.CLK.repath,.28);a.equal(rings.length,1);
a.equal(ctx.CLK.goal.x,9.5);a.equal(ctx.CLK.goal.z,5.5);
// 4. Old map marker vanishes when another native itinerary replaces it.
ctx.mapOpen114();draws.length=0;ctx.mapDraw114();const oldMark=[map().ox+map().dest.x*map().s-3,map().oy+map().dest.z*map().s-3,6,6];
a.ok(draws.some(d=>d[0]==='fillRect'&&d.slice(1).every((v,i)=>v===oldMark[i])));
ctx.CLK.goal={x:7.5,z:7.5};draws.length=0;ctx.mapDraw114();
a.ok(!draws.some(d=>d[0]==='fillRect'&&d.slice(1).every((v,i)=>v===oldMark[i])));
// 5. Owner and zone change close an active map, even with explorer disabled.
const tick=ctx.XTICK[0],newP={...p};ctx.P=newP;tick(.016);a.equal(map().on,false);
ctx.P=p;ctx.mapOpen114();ctx.Z={...z};tick(.016);a.equal(map().on,false);ctx.Z=z;
ctx.MODE='menu';ctx.mapOpen114();a.equal(map().on,false);ctx.MODE='play';
// Existing optional surveyed itinerary stays usable if native A* capped.
ctx.mapOpen114();astarResult=null;ctx.CART854={on:true,zone:z,path:{end:{x:8.5,z:5.5},points:[{x:8.5,z:5.5}]}};
ctx.mapGo114(8.5,5.5);a.equal(map().on,false);a.equal(ctx.CLK.path,ctx.CART854.path.points);delete ctx.CART854;
vm.runInContext(src('115_takip'),ctx);
const nativeGo=ctx.mapGo114,targets=[];ctx.mapGo114=(x,y)=>targets.push([x,y]);
// 6. Goal labels don't expose used/hidden/out-of-bounds markers.
for(const bad of [{x:1,z:1,used:true},{x:1,z:1,hidden:true},{x:-1,z:1},{x:1,z:NaN}]){ctx.navGoal11=()=>bad;a.equal(ctx.tkGoal115().k,'explore');}
ctx.navGoal11=()=>({x:2,z:2,pk:'exit'});a.equal(ctx.tkGoal115().k,'goal');
ctx.navGoal11=()=>null;
// 7. Daily quest wayfinding does not select hidden, removed, allied or invalid targets.
z.enemies=[{x:1.6,z:5.5,hidden:true},{x:1.7,z:5.5,gone:true},{x:1.8,z:5.5,ally:true},{x:-1,z:6.5},{x:NaN,z:5.5},{x:4,z:5.5}];
ctx.tkGo115('q');a.deepEqual(targets.at(-1),[4,5.5]);
// 8. Unreachable fog doesn't claim completion; invalid origin never seeds BFS.
z.enemies=[];z.seen.fill(1);z.seen[13]=0;z.grid.fill(1);z.grid[5*14+1]=0;z.grid[13]=0;
ctx.tkGo115('g');a.equal(messages.at(-1),'Bilinen keşif yolu bulunamadı');p.x=-1;a.equal(ctx.tkFrontier115(),null);
p.x=1.5;z.grid.fill(0);z.seen.fill(1);ctx.mapGo114=nativeGo;
// 9. Explorer cautious route only avoids real live enemies, does not alter known grid.
vm.runInContext(src('782_kasif'),ctx);
const kasif=run('KASIF782');a.ok(kasif.record());
const dest={x:12.5,z:5.5},before=JSON.stringify([Array.from(z.grid),Array.from(z.seen)]);
const baseline=JSON.stringify(kasif.search(dest,true));
for(const special of [{hidden:true},{gone:true},{ally:true},{dead:true}]){
 z.enemies=[{x:6.5,z:5.5,...special}];a.equal(JSON.stringify(kasif.search(dest,true)),baseline);
}
z.enemies=[{x:6.5,z:5.5}];const detour=kasif.search(dest,true);
a.ok(detour.length>0&&detour.every(v=>Math.hypot(v.x-6.5,v.z-5.5)>3));
a.equal(JSON.stringify([Array.from(z.grid),Array.from(z.seen)]),before);
console.log('PASS 9 world regression groups: pointer, route failure/native/atlas, marker, owner/zone, target secrecy, daily selection, frontier, caution path.');
