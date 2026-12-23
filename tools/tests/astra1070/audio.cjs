// Exercise the actual wrappers and their scheduling against deterministic audio clocks.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const calls=[],ctx={state:'running',currentTime:4};
const src={k:'bosluk',t0:5,m:{context:ctx,gain:{
 setValueAtTime:(...a)=>calls.push(a),setTargetAtTime:(...a)=>calls.push(a)
}}};
const env={acik710:()=>true,T16:a=>a,clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),AU:{ctx},
 YON965:{S:{voice:{}},on:()=>true},MIX592:{pri:k=>({step:0,swing:1,crit:2,warn:3}[k])},
 MUZ736:{S:{cur:src,st:'explore'}},XTICK:[],document:{addEventListener(){}},
 playS:(...args)=>args,dlgNext(){}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../../src/js/x/1071_dinle.js'),'utf8')+';this.api=DINLE1071',env);
const tick=env.XTICK[0];
tick(.12);
assert.equal(calls.length,1);
assert.equal(calls[0][1],5);
assert.ok(Math.abs(calls[0][0]-.5*10**.15)<1e-6);
for(const [k,v] of Object.entries({step:.22,swing:.46,crit:1,warn:1,field:1})){
 assert.deepEqual(env.playS(k,1,.7),[k,v,.7]);
}
tick(.15);
assert.equal(calls.length,1);
ctx.currentTime=5.1;
assert.equal(env.playS('step',1)[1],1);
env.MUZ736.S.st='combat';tick(.12);
assert.equal(calls[1][1],5.1);
assert.ok(calls[1][2]>0);
env.YON965.S.voice={};tick(.016);
env.YON965.S.voice.done=true;
assert.equal(env.playS('step',1)[1],1);
assert.equal(env.api.level('unknown','combat'),1);
console.log('Astra · priority, recovery, music scheduling OK');
