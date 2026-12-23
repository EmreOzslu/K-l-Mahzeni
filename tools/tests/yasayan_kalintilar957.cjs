const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const at=(p)=>fs.readFileSync(require('node:path').resolve(__dirname,'../../src/js/x/'+p),'utf8');
const code=at('956_gizemli_isaret.js')+'\n'+at('957_yasayan_kalintilar.js');
function make(search=''){
 const z={kind:'dungeon',W:11,H:11,grid:new Uint8Array(121),seen:new Uint8Array(121).fill(1),inter:[],enemies:[],group:new THREE.Group()};
 const p={x:5,z:5,dead:false,hp:100,gold:20,moving:0};
 const add=(kind,x,z0,more={})=>{const g=new THREE.Group();z.group.add(g);const it={kind,x,z:z0,g,act(){throw Error('lore cannot activate');},...more};z.inter.push(it);return it;};
 const fire=add('hearth80',5,7),shrine=add('shrine',8,8),real=add('lore557',5,5.4),chest=add('chest',5,5.2);
 const ev={},canvas={width:0,height:0,getContext(){return {clearRect(){},fillRect(){},strokeRect(){},fillText(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},measureText(t){return{width:t.length*20}}};}};
 const ctx={THREE,location:{search},SET:{},MODE:'play',P:p,Z:z,LOW:false,FGOV:{lv:0},PANEL:null,BOON_OPEN:false,OLAY916:{S:{}},losClear:()=>true,blocked:()=>false,gY10:()=>.1,LANG12:'tr',document:{createElement(){return canvas}},seeded(seed,fn){const old=Math.random;Math.random=()=>.3;try{return fn();}finally{Math.random=old;}},
   XTICK:[],ON:{add(k,fn){(ev[k]??=[]).push(fn);}}};
 vm.runInNewContext(code+'\nglobalThis.api=KALINTI957',ctx);return {ctx,api:ctx.api,z,p,fire,shrine,real,chest,add,ev};
}
let n=0;function test(name,fn){fn();console.log('OK',name);n++;}
test('only actual special landmarks: native lore and chests unchanged',()=>{const {api,z,p,fire,shrine,real,chest}=make();
 assert.equal(api.key(real),null);assert.equal(api.key(chest),null);assert.equal(api.choose(z,p,()=>true,()=>false).it,fire);
 assert.equal(api.key({...shrine,pactAltar13:true}),'pact');assert.equal(api.key({kind:'portal',pk:'mapboss'}),null);assert.equal(api.key({kind:'portal',pk:'exit'}),'exit');});
test('no hidden, used, unseen, blocked surrounding tile or line of sight leak',()=>{const {api,z,p,fire,shrine}=make();
 fire.hidden=true;assert.equal(api.choose(z,p,()=>true,()=>false).it,shrine);shrine.used=true;assert.equal(api.choose(z,p,()=>true,()=>false),null);
 fire.hidden=false;z.seen[7*11+5]=0;assert.equal(api.choose(z,p,()=>true,()=>false),null);z.seen.fill(1);
 assert.equal(api.choose(z,p,()=>false,()=>false),null);assert.equal(api.choose(z,p,()=>true,()=>true),null);
});
test('actual floor marker and readable non-interactive sprite; no random or state changes',()=>{const {api,z,p,ctx}=make(),grid=Array.from(z.grid),seen=Array.from(z.seen),len=z.inter.length,player={...p};
 let n=0;const old=Math.random;Math.random=()=>{n++;return old();};try{
 api.tick(.15);api.tick(.15);api.tick(.15);assert.ok(api.S.mark.isMesh&&api.S.card.isSprite);assert.equal(api.S.mark.parent,z.group);assert.equal(api.S.mark.visible,true);assert.equal(api.S.card.visible,true);
 const m=api.S.mark,c=api.S.card;ctx.LANG12='en';api.tick(.15);assert.equal(api.S.lang,'en');assert.equal(api.S.mark,m);assert.equal(api.S.card,c);assert.equal(n,0);
 }finally{Math.random=old}
 assert.deepEqual(Array.from(z.grid),grid);assert.deepEqual(Array.from(z.seen),seen);assert.deepEqual(p,player);assert.equal(z.inter.length,len);
});
test('hide lore while moving, attacking or nearby enemy; no popup; quality gate',()=>{const {api,ctx,z,p}=make();api.tick(.15);api.tick(.15);
 p.moving=1;api.tick(.15);assert.equal(api.S.card.visible,false);assert.equal(api.S.mark.visible,true);
 p.moving=0;z.enemies.push({x:5,z:6,aggro:true});api.tick(.15);assert.equal(api.S.card.visible,false);
 z.enemies.length=0;p.act='slash';api.tick(.15);assert.equal(api.S.card.visible,false);p.act=null;api.tick(.15);api.tick(.15);assert.equal(api.S.card.visible,true);
 ctx.FGOV.lv=3;api.tick(.001);assert.equal(api.S.mark.visible,false);assert.equal(api.S.card.visible,false);
});
test('native zone/death cleanup and bilingual entries',()=>{const {api,ev}=make();api.tick(.2);for(const f of ev.preFloor)f();assert.equal(api.S.mark.parent,null);assert.equal(api.S.card.parent,null);
 const tr=api.textFor('hearth80','tr'),en=api.textFor('hearth80','en');assert.equal(tr.length,2);assert.equal(en.length,2);assert.notEqual(tr[1],en[1]);});
test('21 authored bilingual captions; deterministic location selector',()=>{const {api,z,fire}=make();
 for(const k of Object.keys(api.D)){const tr=[0,1,2].map(i=>api.textFor(k,'tr',i)[1]),en=[0,1,2].map(i=>api.textFor(k,'en',i)[1]);assert.equal(new Set(tr).size,3);assert.equal(new Set(en).size,3);assert.notEqual(tr[0],en[0]);}
 const first=api.variant(z,fire);assert.equal(api.variant(z,fire),first);const seen=new Set(Array.from({length:24},(_,i)=>api.variant({...z,floor:i+1},fire)));assert.equal(seen.size,3);
});
console.log(n+' relic tests passed');
