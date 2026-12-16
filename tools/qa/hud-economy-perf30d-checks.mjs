import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {patchHudEconomyPerf30d} from './economy-cache.mjs';
const html=fs.readFileSync(process.argv[2],'utf8'),patched=patchHudEconomyPerf30d(html);
const select=s=>s.slice(s.indexOf('function ashEconomy007(key){'),s.indexOf('\nfunction ashEconomyLabel007(key){'));
const build=s=>{
 const ctx=vm.createContext({
 P:{lvl:1,sup:{},eq:{},buff:{},runes:{}},ST:{costMul:1,cdr:0,bloodMagic:0},
 SKILLS:{a:{cost:5,lifeCost:2,cd:4},b:{cost:14,cd:8}},LEGSET159:{a:0,b:0},
 ashEconomyMemo007:new WeakMap(),ashBfxSig007:o=>o?.rar===4?o.uid||'':'',
 supN155:()=>2,calls:0,ashCooldown007:(cd,mul,cdr,channel)=>cd*(mul||1)*(1-cdr/100)*(channel?.5:1),
 ashCoreSkill007:key=>{
  ctx.calls++;
  const sk=ctx.SKILLS[key],p=ctx.P,st=ctx.ST,mods=p.sup[key]||[];
  return {cost:p.buff.kanal?0:(st.bloodMagic?sk.lifeCost??sk.cost:sk.cost)*st.costMul*(mods[0]?.sk==='a'?.7:1),
    lifeCost:p.eq.ring1?.uid==='qa'?.1:0,cdM:(p.runes[key]===2?.8:1)+(mods[1]?.sk==='b'?.2:0)};
 }
 });
 vm.runInContext(select(s),ctx);return ctx;
};
const a=build(html),b=build(patched);
const norm=v=>[v.cost,v.life,v.cd];
for(let f=0;f<3200;f++){
 for(const c of [a,b]){
   if(f===1600)c.P={lvl:1,sup:{},eq:{},buff:{},runes:{}};
   if(f%19===0)c.P.sup.a=[{sk:f%2?'a':'x'},{sk:'b'}];
   if(f%23===0){c.ST.costMul=f%2?.8:1;c.ST.bloodMagic=f%3===0;}
   if(f%29===0){c.P.lvl=1+(f%100);c.P.runes.a=f%2?2:3;}
   if(f%31===0){c.ST.cdr=f%50;c.P.buff.kanal=f%2;}
   if(f%37===0)c.P.eq.ring1=f%2?{rar:4,uid:'qa'}:null;
   if(f%41===0){c.SKILLS.a.cost=f%9;c.SKILLS.b.cd=f%13;c.LEGSET159.a=f%3;}
 }
 for(const key of ['a','b'])assert.deepEqual(norm(a.ashEconomy007(key)),norm(b.ashEconomy007(key)),[f,key]);
}
assert.equal(a.calls,b.calls);assert.equal(a.ashEconomy007('unknown'),null);assert.equal(b.ashEconomy007('unknown'),null);
console.log('PASS 6400 economy quotes; identical cache hits/misses, character and state changes; dry quote calls',a.calls);
