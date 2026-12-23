const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const code=fs.readFileSync(require('node:path').resolve(__dirname,'../../src/js/x/956_gizemli_isaret.js'),'utf8');
function make(search=''){
 const z={kind:'dungeon',W:9,H:9,grid:new Uint8Array(81),seen:new Uint8Array(81).fill(1),inter:[],group:new THREE.Group()};
 const p={x:4,z:4,dead:false,hp:100,gold:20};
 const g=new THREE.Group(),c=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.6),new THREE.MeshBasicMaterial());g.add(c);g.userData.c=c;z.group.add(g);
 g.position.set(4.5,0,5.5);c.position.z=.75;const it={kind:'giz916',x:4.5,z:5.5,g,act(){throw Error('clue cannot activate');}};z.inter.push(it);
 const events={},ctx={THREE,location:{search},SET:{},MODE:'play',P:p,Z:z,LOW:false,FGOV:{lv:0},PANEL:null,BOON_OPEN:false,OLAY916:{S:{giz:{z,it}}},losClear:()=>true,
   seeded(seed,fn){let state=seed,old=Math.random;Math.random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);try{return fn();}finally{Math.random=old;}},
   gY10:()=>.1,XTICK:[],ON:{add(k,fn){events[k]=fn;}}};
 vm.runInNewContext(code+'\nglobalThis.api=ISARET956',ctx);return {ctx,api:ctx.api,z,p,it,g,c,events};
}
let n=0;const test=(name,fn)=>{fn();console.log('OK',name);n++;};
test('native secret only; visible known safe and within range',()=>{const {api,ctx,z,p,it,c}=make();assert.equal(api.eligible(ctx.OLAY916.S.giz,z,p,ctx.losClear),c);assert.equal(api.eligible({z,it:{...it,kind:'chest'}},z,p,ctx.losClear),null);});
test('no fog, LOS, wrong zone, range, used/hidden leakage',()=>{const {api,ctx,z,p,it,c}=make(),o=ctx.OLAY916.S.giz;
 z.seen[5*9+4]=0;assert.equal(api.eligible(o,z,p,()=>true),null);z.seen.fill(1);
 assert.equal(api.eligible(o,z,p,()=>false),null);assert.equal(api.eligible(o,{...z},p,()=>true),null);
 assert.equal(api.eligible(o,z,{...p,x:50},()=>true),null);c.visible=false;assert.equal(api.eligible(o,z,p,()=>true),null);c.visible=true;
 it.hidden=true;assert.equal(api.eligible(o,z,p,()=>true),null);it.hidden=false;it.used=true;assert.equal(api.eligible(o,z,p,()=>true),null);
});
test('real mesh attached to existing crack; no gameplay state or RNG changes',()=>{const {api,ctx,z,p,it,c}=make();let rnd=0;const old=Math.random;Math.random=()=>{rnd++;return old();};
 const grid=Array.from(z.grid),seen=Array.from(z.seen),player={...p},len=z.inter.length;
 try{api.tick(.2);assert.ok(api.S.mesh.isMesh);assert.equal(api.S.mesh.parent,c);assert.equal(api.S.mesh.visible,true);assert.equal(api.S.mesh.position.z,-.035);
  assert.ok(api.S.mesh.geometry.attributes.position.count>30);assert.equal(api.S.ground,true);const g=api.S.mesh;api.tick(.2);assert.equal(api.S.mesh,g);assert.equal(rnd,0);
 }finally{Math.random=old}
 assert.deepEqual(Array.from(z.grid),grid);assert.deepEqual(Array.from(z.seen),seen);assert.deepEqual(p,player);assert.equal(z.inter.length,len);assert.equal(it.used,undefined);
});
test('ground sign stays on fully seen walkable approach; no fog leak',()=>{const {api,z}=make();z.seen[4*9+4]=0;api.tick(.2);assert.equal(api.S.shown,true);assert.equal(api.S.ground,false);assert.equal(api.S.mesh.geometry.drawRange.count,api.S.mesh.geometry.userData.wall956);z.seen.fill(1);api.tick(.2);assert.equal(api.S.ground,true);});
test('instant hide used, quality gates, off, zone/death cleanup',()=>{const {api,ctx,it,c,events}=make();api.tick(.2);it.used=true;api.tick(.001);assert.equal(api.S.mesh.visible,false);
 it.used=false;api.tick(.2);ctx.FGOV.lv=3;api.tick(.001);assert.equal(api.S.mesh.visible,false);ctx.FGOV.lv=0;api.tick(.2);
 ctx.SET.gizem956=false;api.tick(.2);assert.equal(api.S.mesh.visible,false);ctx.SET.gizem956=true;api.tick(.2);events.preFloor();assert.equal(api.S.mesh.parent,null);assert.equal(api.S.mesh.visible,false);});
test('opt-out installs no tick',()=>assert.equal(make('?c956=0').ctx.XTICK.length,0));
console.log(n+' clue tests passed');
