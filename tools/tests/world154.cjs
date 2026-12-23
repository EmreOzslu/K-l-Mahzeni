/* x154 night world: deterministic room placement, terrain, budget, shader hooks, quality gates. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const ROOT=path.resolve(__dirname,'../..'),THREE=require(path.join(ROOT,'vendor/three-r147/build/three.min.js'));
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function canvas(){return{width:0,height:0,getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(){},createRadialGradient:()=>({addColorStop(){}}),fillRect(){}})}}
function zone(w=36,h=36){const z={kind:'dungeon',act:0,seed:55,W:w,H:h,grid:new Uint8Array(w*h).fill(1),rooms:[],group:new THREE.Group(),start:{x:6.5,z:6.5},floor:1};
 for(let i=0;i<9;i++){const x=2+i%3*11,y=2+Math.floor(i/3)*11,r={x,y,w:9,h:9,cx:x+4,cy:y+4};z.rooms.push(r);
  for(let a=x;a<x+r.w;a++)for(let b=y;b<y+r.h;b++)z.grid[b*w+a]=0;}
 return z;}
const c={console,THREE,document:{createElement:canvas},mulberry,seeded:(seed,fn)=>{const old=Math.random;Math.random=mulberry(seed);try{return fn();}finally{Math.random=old}},cellAt:(z,x,y)=>x<0||y<0||x>=z.W||y>=z.H?1:z.grid[y*z.W+x],
 softTex:()=>new THREE.CanvasTexture(canvas()),gY10:(x,y,z)=>z.slope?x*.28:z.height||0,enterFloor(){},switchZone(){},Z:null,LOW:false,FGOV:{lv:0},FX13:{on:true},SET:{nf12:false},KOR182:{reduce:{matches:false}},XTICK:[]};
vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(ROOT,'src/js/x/154_isik.js'),'utf8'),c);
const z=zone();z.height=2.25;const a=c.lxChoose154(z),b=c.lxChoose154(z);
assert.equal(JSON.stringify(a),JSON.stringify(b));assert.equal(a.length,5);assert(a[0].wall);assert(Math.hypot(a[0].x-z.start.x,a[0].y-z.start.z)<4.8);
for(const o of a){assert(o.wall);assert(c.lxFoot154(z,o.x,o.y,o.rot,o.s));assert(c.lxBeamClear154(z,o.x,o.y,o.rot,o.s));assert.equal(o.y0,2.25);assert(o.yp>=2.275-1e-6);}
const dup=zone();dup.rooms.push(dup.rooms[0],dup.rooms[1]);assert.equal(JSON.stringify(c.lxChoose154(dup)),JSON.stringify(c.lxChoose154(zone())));
const slope=zone();slope.slope=true;assert.equal(c.lxFoot154(slope,6.5,6.5,0,1),null);
const cells=z.grid.slice(),n=z.group.children.length;c.lxDress154(z);assert.equal(z.group.children.length-n,3);assert.deepEqual(z.grid,cells);
const A=z.air154;assert.equal(A.bm.count,5);assert.equal(A.pm.count,5);assert.equal(A.pt.geometry.attributes.position.count,120);assert.equal(A.pt.geometry.attributes.aD.itemSize,4);
let fog=0,dust=0;const ad=A.pt.geometry.attributes.aD,ps=A.pt.geometry.attributes.position;
for(let k=0;k<ad.count;k++){assert.equal(ad.getW(k),2.25);if(ad.getZ(k)<0){fog++;assert(ps.getY(k)>2.37&&ps.getY(k)<2.48);assert.equal(c.cellAt(z,Math.floor(ps.getX(k)),Math.floor(ps.getZ(k))),0);}else{dust++;assert(ps.getY(k)>=2.25&&ps.getY(k)<=4.80);}}
assert.equal(fog,30);assert.equal(dust,90);c.lxDress154(z);assert.equal(z.group.children.length,3);
const pos=A.bm.geometry.attributes.position,uv=A.bm.geometry.attributes.uv;assert.equal(pos.count,16);assert.equal(A.bm.geometry.index.count,24);
for(let i=0;i<16;i+=4){assert.deepEqual([uv.getX(i),uv.getY(i),uv.getX(i+1),uv.getY(i+1),uv.getX(i+2),uv.getY(i+2),uv.getX(i+3),uv.getY(i+3)],[0,0,1,0,1,1,0,1]);
 assert(Math.abs((pos.getX(i+2)+pos.getX(i+3))/2+1.5)<1e-6);assert(Math.abs((pos.getZ(i+2)+pos.getZ(i+3))/2)<1e-6);}
const point={vertexShader:THREE.ShaderLib.points.vertexShader,fragmentShader:THREE.ShaderLib.points.fragmentShader,uniforms:{}};A.pt.material.onBeforeCompile(point);
assert(point.vertexShader.includes('gl_PointSize = size*mix'));assert(point.vertexShader.includes('attribute vec4 aD'));assert(point.fragmentShader.includes('band154'));assert.equal(A.pt.material.customProgramCacheKey(),'154_ash_mist_dust_v2');
const pm={fragmentShader:THREE.ShaderLib.basic.fragmentShader};A.pm.material.onBeforeCompile(pm);assert(pm.fragmentShader.includes('lintel154'));assert.equal(A.pm.material.customProgramCacheKey(),'154_stone_projection_v2');
assert.equal(A.bm.material.depthWrite,false);assert.equal(A.pm.material.depthWrite,false);assert.equal(A.pt.material.depthWrite,false);
c.Z=z;const tick=c.XTICK[0];tick(.16);assert(A.bm.visible&&A.pm.visible&&A.pt.visible);
const t=point.uniforms.uT.value;c.KOR182.reduce.matches=true;tick(.16);assert(A.bm.visible&&!A.pt.visible);assert.equal(point.uniforms.uT.value,t);c.KOR182.reduce.matches=false;
c.FGOV.lv=2;tick(.1);assert(A.bm.visible&&!A.pt.visible);c.FGOV.lv=3;tick(.1);assert(!A.bm.visible&&!A.pm.visible&&!A.pt.visible);
c.FGOV.lv=0;c.LOW=true;tick(.1);assert(!A.bm.visible&&!A.pm.visible&&!A.pt.visible);c.LOW=false;c.FX13.on=false;tick(.1);assert(!A.bm.visible&&!A.pt.visible);c.FX13.on=true;tick(.1);assert(A.bm.visible&&A.pt.visible);
const icy=zone();icy.biome5={amb:'snow'};c.lxDress154(icy);c.Z=icy;tick(.1);assert.equal(icy.air154.pm.material.color.getHex(),icy.air154.tone);c.Z=z;tick(.1);assert.equal(z.air154.pm.material.color.getHex(),z.air154.tone);
const hole=zone();hole.grid.fill(1);c.lxDress154(hole);assert.equal(hole.group.children.length,0);
console.log('PASS x154: anchor seed, 5 rooms, 30 terrain-bound mist + 90 rising ash, 3 draws, UV/axis, shader hooks, LOW/FGOV/reduced/FX, zone tint; immutable grid');
/* x557 authored free floors: upgrade only the existing cage shaft, keeping its original fallback and actual light. */
const hand=zone();hand.hand557=1;hand.lt154=1;hand.sh557=[{x:6.5,z:6.5,i:1}];const oldGeo=new THREE.CylinderGeometry(1.7,2.4,12,18,1,true),oldMat=new THREE.MeshBasicMaterial({transparent:true,side:THREE.DoubleSide});
c.geo557=()=>({shaft:oldGeo});c.mats557=()=>({shaft:oldMat});const old=new THREE.Mesh(oldGeo,oldMat);old.position.set(6.5,6,6.5);hand.group.add(old);hand.lights=[{x:6.5,y:4,z:6.5,c:0xffd8a8,i:2.2,r:10}];const lights=JSON.stringify(hand.lights);
c.Z=hand;c.lxDress154(hand);const H=hand.air154;assert(H?.hand);assert.equal(H.bm,H.pm);assert.equal(H.original[0],old);assert.equal(hand.group.children.length,3);assert.equal(JSON.stringify(hand.lights),lights);assert(!old.visible&&H.bm.visible&&H.pt.visible);assert.equal(H.bm.geometry.attributes.position.count,20);assert.equal(H.bm.geometry.index.count,30);assert.equal(H.pt.geometry.attributes.position.count,24);
const hs={fragmentShader:THREE.ShaderLib.basic.fragmentShader,uniforms:{}};H.bm.material.onBeforeCompile(hs);assert(hs.fragmentShader.includes('vUv.y>1.5'));assert(hs.uniforms.uGround154.value.isTexture);
c.FGOV.lv=3;tick(.1);assert(old.visible&&!H.bm.visible&&!H.pt.visible);c.FGOV.lv=0;tick(.1);assert(!old.visible&&H.bm.visible&&H.pt.visible);
c.FX13.on=false;tick(.1);assert(old.visible&&!H.bm.visible);c.FX13.on=true;tick(.1);assert(!old.visible&&H.bm.visible);
c.lxDress154(hand);assert.equal(hand.group.children.length,3);
console.log('PASS x557 authored shaft: original real light exact; existing DoubleSide shaft fallback; replacement shaft+gobo one instanced draw, fog one Points draw.');
/* x596 removed the first floor's plain cylinder and moved its existing cold light. No extra lamp or cylinder. */
const cold=zone();cold.hand557=1;cold.lt154=1;cold.sh557=[{x:6.5,z:6.5,i:1}];cold.art596={solid:5};cold.lights=[{x:5.48,y:4.1,z:5.38,c:0x91c0dd,i:2.28,r:9.4}];
const oldrandom=Math.random;let calls=0;Math.random=()=>{calls++;return .3};c.Z=cold;c.lxDress154(cold);Math.random=oldrandom;
assert.equal(calls,0);assert(cold.air154?.cold);assert.equal(cold.air154.original.length,0);assert.equal(cold.group.children.length,2);assert.equal(cold.air154.tone,0x91c0dd);const cm=new THREE.Matrix4();cold.air154.bm.getMatrixAt(0,cm);assert(Math.abs(cm.elements[12]-5.48)<1e-5&&Math.abs(cm.elements[14]-5.38)<1e-5);
assert.deepEqual(cold.lights,[{x:5.48,y:4.1,z:5.38,c:0x91c0dd,i:2.28,r:9.4}]);c.FGOV.lv=3;tick(.1);assert(!cold.air154.bm.visible&&!cold.air154.pt.visible);c.FGOV.lv=0;
console.log('PASS x596 cold shaft: exact authored relocated light, narrow cool volume, no global RNG consumption; 2 draws, no duplicate lamp/cylinder.');
/* Authored named rooms get three extra light/air instances, not additional scene meshes/draws. */
const curated=zone();curated.hand557=1;curated.lt154=1;curated.sh557=[{x:6.5,z:6.5,i:1}];curated.art596={solid:5};curated.lights=[{x:5.48,y:4.1,z:5.38,c:0x91c0dd,i:2.28,r:9.4}];
curated.rooms[1].k557='c';curated.rooms[4].k557='e';curated.rooms[7].k557='f';
const grid=curated.grid.slice();c.Z=curated;c.lxDress154(curated);assert.equal(curated.air154.bm.count,4);assert.equal(curated.air154.pt.geometry.attributes.position.count,96);assert.equal(curated.group.children.length,2);assert.deepEqual(curated.grid,grid);assert.equal(curated.lights.length,1);
const ca=curated.air154.pt.geometry.attributes.aD;for(let i=24;i<ca.count;i++)assert(Math.abs(ca.getZ(i))>=14);
console.log('PASS authored named rooms: 4 total shafts/projections, 96 unified air samples; still 2 drawable objects, exact floor grid/light.');
