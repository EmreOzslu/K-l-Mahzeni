import {patchGuardBreach} from './guard-breach.mjs';
import fs from 'node:fs';import assert from 'node:assert/strict';import vm from 'node:vm';
const src=fs.readFileSync(process.argv[2]||'index.html','utf8'),compiled=patchGuardBreach(src);
assert.throws(()=>patchGuardBreach(compiled),/anchor mismatch/);
for(const fragment of ["e.shieldT=2.5;e.ashEliteShield=true;","if(e.shieldT>0&&e.ashEliteShield)ashGuardBreach(e,s,o);","}else{e.ashEliteShield=false;"]) assert.equal(compiled.split(fragment).length,2);
const runtime=compiled.slice(compiled.indexOf('const ashGuardBreach='),compiled.indexOf('function dealHit'));
let sounds=[],particles=[],world={kind:'dungeon',floor:1},s={key:'s_kalkan'},party={};
const dash={s,dx:1,dz:0,hit:new Set()},P={cls:'sovalye',dashS:dash};
const c={SET:{},MODE:'play',P,NET:party,Z:world,realFloor:()=>true,sfx:k=>sounds.push(k),FX13:{on:true},KOR182:{reduce:{matches:false}},LOW:false,PA:{alive:0,n:500,emit:(...args)=>particles.push(args)}};
const fn=vm.runInNewContext(runtime+';ashGuardBreach;',c);
function target(a={}){const e={ashEliteShield:true,shieldT:2.5,shieldM:{visible:true,position:{y:.9}},aff:['kalkan'],x:6,z:5,...a};dash.hit.add(e);return e}
for(const a of [{guard:true},{boss:true},{bm:{pil:[]}},{ltot:[]},{ally:true},{aff:[]},{hidden:true},{phT:1},{bshT:1}]){
 const e=target(a);assert.equal(fn(e,s,{kb:4}),false);assert.equal(e.shieldT,2.5);
}
const e=target();for(const [holder,key,value] of [[party,'on',true],[P,'cls','cadi'],[world,'floor',6],[world,'train',true],[c.SET,'guardBreach633',false]]){
 const old=holder[key];holder[key]=value;assert.equal(fn(e,s,{kb:4}),false);holder[key]=old;
}
assert.equal(fn(e,{...s},{kb:4}),false);assert.equal(fn(e,s,{kb:3}),false);dash.hit.delete(e);assert.equal(fn(e,s,{kb:4}),false);dash.hit.add(e);
assert.equal(sounds.length,0);assert.equal(fn(e,s,{kb:4}),true);assert.equal(e.shieldT,0);assert.equal(e.shieldM.visible,false);assert.equal(e.ashEliteShield,false);assert.equal(particles.length,5);
c.KOR182.reduce.matches=true;assert.equal(fn(target(),s,{kb:4}),true);assert.equal(particles.length,5);c.KOR182.reduce.matches=false; c.PA.alive=310; assert.equal(fn(target(),s,{kb:4}),true); assert.equal(particles.length,5); assert.deepEqual(sounds,['shatter']);console.log('Guard breach: exact protected source, invalid contacts, safe target exclusions, once-per-charge audio, reduced motion pass');
