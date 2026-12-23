const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.resolve(__dirname,'../../src/js/x/854_kartografya.js'),'utf8');
const ctx={LANG12:'tr',mapBuild114(){},mapOpen114(){},mapClose114(){},mapDraw114(){},mapGo114(){},drawMap(){},XTICK:[],addEventListener(){},lordExitBlocked46:(z,it)=>!!it.locked};
vm.createContext(ctx);vm.runInContext(src,ctx);
const fixture=(lines)=>({W:lines[0].length,H:lines.length,grid:Uint8Array.from(lines.join(''),x=>x==='#'?1:0),seen:Uint8Array.from(lines.join(''),x=>x==='?'?0:1),inter:[]});
// Wall separates two nearby rooms; shortest surveyed path goes around the bottom.
let z=fixture(['#########','#...#...#','#...#...#','#...#...#','#.......#','#########']);
let g=ctx.cartGraph854(z,2.5,1.5),k=1*z.W+6,route=ctx.cartRoute854(g,k);
assert.equal(g.d[k],10);assert.ok(route.distance>7);assert.equal(route.end.x,6.5);assert.equal(route.end.z,1.5);
let x=2.5,y=1.5;for(const p of route.points){assert.ok(ctx.cartLine854(z,x,y,p.x,p.z));x=p.x;y=p.z;}
assert.equal(ctx.cartLine854(z,2.5,1.5,6.5,1.5),false);
// Fog on the only connecting row makes the right side unreachable; no hidden route.
let h=fixture(['#########','#...#...#','#...#...#','#...#...#','#...?...#','#########']);
let hg=ctx.cartGraph854(h,2.5,1.5);assert.equal(hg.d[k],-1);assert.equal(ctx.cartRoute854(hg,k),null);assert.equal(ctx.cartRoute854(hg,4+4*h.W),null);
assert.equal(ctx.cartGraph854(h,4.5,4.5),null);
let bounds=ctx.cartBounds854(fixture(['#########','#...#???#','#...#???#','#...#???#','#########']),2.5,1.5);
assert.equal(bounds.x0,1);assert.equal(bounds.x1,3);assert.equal(bounds.y0,1);assert.equal(bounds.y1,3);
assert.equal(ctx.cartRoute854(g,-1),null);assert.equal(ctx.cartRoute854(g,1e9),null);
assert.equal(ctx.cartRoute854(g,g.st).distance,0);
// Directory privacy and terminal statuses: only seen/living/unspent objects.
z.inter=[
 {kind:'portal',label:'Exit',x:6.5,z:1.5,r:1.7,locked:true},
 {kind:'shrine',label:'Shrine',x:2.5,z:3.5,r:2},
 {kind:'gchest',label:'Used chest',x:2.5,z:2.5,used:true},
 {kind:'npc',label:'Hidden NPC',x:3.5,z:2.5,hidden:true},
 {kind:'npc3',label:'Vendor',x:2.5,z:2.5,r:1.8},
 {kind:'wp',label:'Blocked altar',x:4.5,z:2.5,r:1.8},
 {kind:'note',label:'Out of bounds',x:-1,z:0}
];
let old=JSON.stringify(z.inter),r=ctx.cartRows854(z,g);
assert.equal(r.length,4);assert.ok(r.some(q=>q.label==='Exit'&&q.kind==='gate'&&q.locked&&q.d===10));
assert.ok(r.some(q=>q.kind==='service'&&q.d===1));assert.ok(r.some(q=>q.label==='Blocked altar'&&q.k>=0));assert.equal(JSON.stringify(z.inter),old);
h.inter=[...z.inter,{kind:'gchest',label:'Unknown',x:4.5,z:4.5}];let hr=ctx.cartRows854(h,hg);
assert.ok(hr.some(q=>q.label==='Exit'&&q.d===-1));assert.ok(!hr.some(q=>q.label==='Unknown'));
// No corner cutting across a wall or unseen square; use a known center only.
let corner=fixture(['#####','#...#','#.#.#','#...#','#####']);
let cg=ctx.cartGraph854(corner,1.5,1.5),cr=ctx.cartRoute854(cg,3+3*corner.W);
assert.ok(cr.distance>3.4);assert.ok(!ctx.cartLine854(corner,1.5,1.5,3.5,3.5));
assert.equal(ctx.cartType854({kind:'npc2'}),'service');assert.equal(ctx.cartType854({kind:'cchest'}),'chest');assert.equal(ctx.cartType854({well21:true}),'gate');
console.log('PASS surveyed graph, wall detour, fog blocking, start/no-path, discovered-only directory, lock/used/hidden, known safe approach, no mutations.');
