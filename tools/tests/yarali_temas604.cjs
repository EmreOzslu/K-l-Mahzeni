/* 604: runtime contract of the enemy hit layer without graphics or audio hardware. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const path=require('node:path');
const file=process.argv[2]||path.join(__dirname,'../../src/js/x/604_darbe_yarasi.js');
class Vec{constructor(){this.x=0;this.y=0;this.z=0;}set(x,y,z){Object.assign(this,{x,y,z});return this;}copy(v){return this.set(v.x,v.y,v.z);}setScalar(v){return this.set(v,v,v);}}
class Mat{makeTranslation(){return this;}multiplyMatrices(){return this;}}
class Node{
 constructor(){this.children=[];this.parent=null;this.visible=true;this.position=new Vec();this.scale=new Vec();this.matrix=this.matrixWorld=new Mat();
  this.rotation={x:0,y:0,z:0,order:'XYZ',set(x,y,z,order){Object.assign(this,{x,y,z,order});}};this.userData={};}
 add(o){this.children.push(o);o.parent=this;}
 remove(o){const i=this.children.indexOf(o);if(i>=0)this.children.splice(i,1);o.parent=null;}
 traverseVisible(fn){if(!this.visible)return;fn(this);for(const c of this.children)c.traverseVisible(fn);}
 updateWorldMatrix(){}
 updateMatrixWorld(){}
 getWorldPosition(x){return x.copy(this.position);}
}
class Mesh extends Node{constructor(g={},m={}){super();this.isMesh=true;this.geometry=g;this.material=m;}}
const world=new Node(),calls=[],handlers={},quotes=[];
const ctx={THREE:{Vector3:Vec,Matrix4:Mat,Group:Node,Mesh},LOW:false,MOBILE:false,MID:false,
 SET:{impact:1,gore437:2},KOR182:{reduce:{matches:false}},FX13:{on:true},fxLv110:()=>2,MODE:'play',T:0,
 Z:{kind:'dungeon',group:new Node()},P:{x:0,z:0,face:0,rig:{wm10:'sword'}},NET:{on:false,cosm:false},
 scene:world,outline(){},unsk17(r){r.sk17=null;},sk17(r){r.sk17=[1];},
 SND580:{wound(e,rage){calls.push(rage?'rage':'pain');return true;}},
 ON:{add(k,f){handlers[k]=f;}},XTICK:[],switchZone(z){ctx.Z=z;},
 killFX(e){assert(e.rig.armL.visible&&e.rig.armR.visible,'legacy death sees original rig');quotes.push('kill');},
 render(){if(ctx.sample)ctx.sample();}};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(file,'utf8')+'\nthis.mod=YARA604;',ctx);
const s={key:'s_ezici',combo:2,sk:{el:'phys',tags:['attack','melee']}};
const o={fx:0,fz:0,cue262:true,kb:5};
function enemy(opts={}){
 const root=new Node(),r={root,yaw:new Node(),chest:new Node(),head:new Node(),
  armL:new Node(),armR:new Node(),legL:new Node(),legR:new Node(),kind:'hum',sk17:[1]};
 ctx.Z.group.add(root);for(const k of ['chest','head','armL','armR','legL','legR'])root.add(r[k]);
 r.armL.add(new Mesh());r.armR.add(new Mesh());
 return {rig:r,hp:23,max:60,d:{ai:'melee'},x:2,z:1,rar:0,ail:{},...opts};
}
const tick=dt=>{ctx.T+=dt;ctx.XTICK.forEach(f=>f(dt));};
const hit=(e,sk=s,dmg=21,op=o)=>handlers.hit(e,sk,dmg,false,op);
const clear=()=>ctx.switchZone({kind:'dungeon',group:new Node()});
const metric=k=>ctx.mod.inspect()[k];
const A=(e)=>[e.rig.armL.visible,e.rig.armR.visible];
let n=0;
function test(fn){clear();ctx.SET.gore437=2;ctx.KOR182.reduce.matches=false;ctx.NET.on=false;ctx.T+=2;fn();n++;}
test(()=>{let e=enemy();hit(e,s,0);assert.equal(metric('live'),0);});
test(()=>{let e=enemy();hit(e,{...s,cosm:true});assert.equal(metric('wounded'),0);});
test(()=>{let e=enemy();hit(e,s,21,{});assert.equal(metric('live'),0);});
test(()=>{let e=enemy({dead:.01,hp:0});hit(e);assert.equal(metric('wounded'),0);});
test(()=>{let e=enemy({boss:true});hit(e);assert.equal(metric('live'),1);assert.deepEqual(A(e),[true,true]);});
test(()=>{let e=enemy({rar:2});hit(e);assert.equal(metric('wounded'),0);});
test(()=>{let e=enemy({lord:true});hit(e);assert.equal(metric('wounded'),0);});
test(()=>{let e=enemy();e.d.ai='ranged';hit(e);assert.equal(metric('wounded'),0);});
test(()=>{let e=enemy();e.rig.weapon={};hit(e);assert.equal(metric('wounded'),0);});
test(()=>{let e=enemy({hp:48});hit(e);assert.equal(metric('wounded'),0);});
test(()=>{let e=enemy();hit(e,{key:'c_atestopu',sk:{el:'fire'}});assert.equal(metric('live'),1);assert.equal(metric('wounded'),0);});
test(()=>{let e=enemy();ctx.NET.on=true;hit(e);assert.equal(metric('live'),0);});
test(()=>{let e=enemy();ctx.SET.gore437=1;hit(e);assert.equal(metric('live'),1);assert.equal(metric('wounded'),0);});
test(()=>{let e=enemy();ctx.KOR182.reduce.matches=true;hit(e);assert.equal(metric('live'),0);});
test(()=>{let e=enemy();const before=calls.length;hit(e);assert.equal(metric('wounded'),1);assert.equal(metric('fragments'),1);assert.deepEqual(A(e),[false,true]);assert.equal(calls[before],'pain');tick(.8);assert.equal(metric('fragments'),0);assert.deepEqual(A(e),[false,true]);});
test(()=>{let e=enemy();hit(e);tick(.15);e.act='claw';e.actT=.35;e.actDur=.65;const before=e.hp;ctx.sample=()=>{assert.notEqual(e.rig.armR.rotation.x,0);assert.notEqual(e.rig.chest.rotation.x,0);};ctx.render();ctx.sample=null;assert.equal(e.hp,before);assert.equal(e.actT,.35);assert.equal(e.rig.chest.rotation.x,0);assert.equal(e.rig.armR.rotation.x,0);});
test(()=>{let e=enemy();hit(e);const before=calls.length;e.act='swing';tick(1.25);tick(1);assert.deepEqual(calls.slice(before),['rage']);});
test(()=>{let e=enemy();hit(e);ctx.SET.gore437=0;tick(.016);assert.deepEqual(A(e),[true,true]);assert.equal(metric('wounded'),0);assert.equal(world.children.length,0);});
test(()=>{let e=enemy();hit(e);ctx.NET.on=true;tick(.016);assert.deepEqual(A(e),[true,true]);assert.equal(metric('wounded'),0);});
test(()=>{let e=enemy();hit(e);clear();assert.deepEqual(A(e),[true,true]);assert.equal(world.children.length,0);});
test(()=>{let e=enemy();hit(e);e.hp=0;e.dead=.01;ctx.killFX(e);assert.equal(quotes.at(-1),'kill');assert.deepEqual(A(e),[false,true]);tick(.02);assert.equal(metric('wounded'),0);});
test(()=>{
 const modes=[];
 for(const [el,dmg,armor] of [['phys',5,0],['phys',35,0],['phys',10,40],['fire',12,0],['light',10,0],['cold',14,0]]){
  const e=enemy({res:{phys:armor}});modes.push(ctx.mod.profile(e,{sk:{el}},null,dmg,false).mode);
 }
 assert.deepEqual(modes,['tap','fold','brace','fire','light','frost']);
});
console.log('Enemy 604:',n,'checks passed; visuals vs native gameplay contract');
