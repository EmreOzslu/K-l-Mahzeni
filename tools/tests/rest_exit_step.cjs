const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),a=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../src/js/x/457_dinlenme_tasi.js'),'utf8');
const ctx={realFloor:z=>z?.kind==='dungeon'&&!z.kuyu&&!z.world&&!z.train,T16:(tr,en)=>ctx.en?en:tr};
const run=vm.runInNewContext(source.slice(source.indexOf('function restExitStep('),source.indexOf('// 511 ·'))+';({step:restExitStep,card:restExitCard})',ctx);
const z={kind:'dungeon',floor:2,ff:2,exitIt:{hidden:true},inter:[],enemies:[{guard:true}]};
function test(state,patch={}){
 const zz={...z,...patch},s=JSON.stringify(zz);
 for(const en of [false,true]){ctx.en=en;const h=run.card(zz);a.equal(run.step(zz),state);if(!state)a.equal(h,'');else{a.ok(h.includes('data-rest-exit-step="'+state+'"'));a.ok(h.includes(en?'Exit this floor':'Bu katın çıkışı'));}}
 a.equal(JSON.stringify(zz),s);
}
test('warden');test('chest',{enemies:[{guard:true,dead:1}],inter:[{kind:'gchest'}]});
test('portal',{exitIt:{hidden:false},inter:[{kind:'gchest',used:true}]});
test('portal',{exitIt:{hidden:false},inter:[{kind:'gchest'}]});
test('',{exitIt:{hidden:false,used:true}});test('',{enemies:[{guard:true,dead:1}]});
test('',{enemies:[{guard:true,gone:1}],inter:[{kind:'gchest',hidden:true}]});test('',{exitIt:null});
for(const patch of [{kuyu:true},{world:true},{train:true},{boss:true},{mid:{}},{ff:null},{kind:'town'}])test('',patch);
console.log('15 state scenarios × TR/EN; battle/chest/portal, exclusions, no mutation');
