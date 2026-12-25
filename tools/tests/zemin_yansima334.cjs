const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'../../src/js',p),'utf8');
const engine=read('cekirdek/03_engine.js'),biome=read('dunya/75_biomes.js'),fx=read('gorsel/99zzz_fx13.js');
const calls=[],texture={image:{width:4,height:4}};
const ctx2={drawImage:img=>calls.push(img),fillRect:()=>calls.push(ctx2.globalCompositeOperation)};
class Mesh{constructor(g,m){this.material=m;this.rotation={};this.position={set(){}};this.scale={setScalar(){}};}}
const ctx=vm.createContext({Z:{kind:'dungeon'},FXG:{ring:{}},THREE:{Mesh,PlaneGeometry:class{},FrontSide:0},SURFACE_HAZE276:.4,
 cnv:(width,height)=>({width,height,getContext:()=>ctx2}),ctex:image=>({image}),
 decal:(...a)=>a,addFx:(m,t,cb)=>{m.update=cb;return m;},fadeMat:(color,opacity)=>({color,opacity}),
 lerp:(a,b,t)=>a+(b-a)*t,easeOut:x=>x});
vm.runInContext(engine.slice(engine.indexOf('const GROUND_MARK_MAX334'),engine.indexOf('function flashFx'))+
 engine.slice(engine.indexOf('const GROUND_IMPACT_OPACITY'),engine.indexOf('const DMP10'))+';globalThis.alpha=groundAlpha334;',ctx);
assert.equal(ctx.alpha(1),.2);assert.equal(ctx.alpha(.11),.11);
const args=ctx.impactDecal(texture,1,2,3,0x222222,1,8);
assert.deepEqual(args.slice(1),[1,2,3,0xffffff,.2,8]);assert.deepEqual(calls,[texture.image,'source-in']);
assert.equal(ctx.impactDecal(texture,1,2,3,0,1,8)[0],args[0]);
let m=ctx.ringFx(0,0,0x111111,.3,1,.5,.06,.8);assert.deepEqual(m.material,{color:0xffffff,opacity:.2});
m.update(m,.5);assert.equal(m.material.opacity,.1);
m=ctx.ringFx(0,0,0x111111,.3,1,.5,.55,.8);assert.deepEqual(m.material,{color:0x111111,opacity:.8});
ctx.Z.kind='town';m=ctx.ringFx(0,0,0x111111,.3,1,.5,.06,.8);assert.deepEqual(m.material,{color:0x111111,opacity:.8});
assert.match(biome,/case'ash':blob\('rgba\(255,255,255,A\)'/);
assert.match(biome,/diffuseColor\.a\*=0\.10\*ashFade/);
assert.match(fx,/Z\.kind==='dungeon'&&\(k==='rune'\|\|k==='frost'\)/);
console.log('334: white contact without black pixels, 20% opacity ceiling, no above-floor or town ring change');
