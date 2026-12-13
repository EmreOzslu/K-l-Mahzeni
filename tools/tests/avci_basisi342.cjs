const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const ease180=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
const c=vm.createContext({ease180,applyStance180:()=>7});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/342_avci_basisi.js'),'utf8')+';globalThis.test=BRACE342;',c);
const w=c.test.weight,cue=.19;
assert.equal(w(0,cue,0,0),0);
assert.equal(w(1,cue,0,0),0);
assert.equal(w(cue,cue,0,0),1);
assert.equal(w(cue+.12,cue,0,0),1);
assert.equal(w(cue,cue,2,0),0);
assert.equal(w(cue,cue,0,.8),0);
assert.ok(w(cue,cue,.47,.29)>0&&w(cue,cue,.47,.29)<.4);
let prev=0;
for(let i=0;i<=1000;i++){
 const p=i/1000,s=w(p,cue,0,0);
 assert.ok(s>=0&&s<=1&&Math.abs(s-prev)<.015);
 prev=s;
}
assert.equal(c.applyStance180(null,null,{}),7);
assert.equal(c.applyStance180({}, {s:true}, {cls:'arbalet'}),7);
console.log('342: staged, smooth support; no fixed feet on movement, turns, or other classes');
