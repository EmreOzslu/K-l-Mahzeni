const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const sk={},r={wm10:'bow'},p={cls:'avci',act:'c17_avci_0',rig:r,actSk:sk,actStamp:1,actContactStamp07:1,actContact07:.1,actDur:.62};
let t=0;const n=['spine_01','spine_02','spine_03','neck_01','head','pelvis','foot_l','hand_r'];
const writes=[];const K={bones:n.map(n=>({n,b:{rotateX:x=>writes.push([n,'x',x]),rotateY:x=>writes.push([n,'y',x]),rotateZ:x=>writes.push([n,'z',x])}}))};
const c=vm.createContext({P:p,MODE:'play',Z:{kind:'dungeon'},SKILLS:{a_hizli:sk},SET:{},CLS17:{on:true},enabled173:()=>true,KOR182:{reduce:{matches:false}},
 CHG10:{on:false},TEMAS272:{phase:()=>t},impact180:p=>p.actContact07/p.actDur,
 shootAct10:a=>a==='shoot',ease180:x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),applyBody180:()=>7});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/341_avci_geris.js'),'utf8')+';globalThis.x=BOW341;',c);
const v=[],cue=p.actContact07/p.actDur;
c.x.profile(0,cue,v);assert.deepEqual(v,[0,0,0,0,1,1]);
c.x.profile(cue*.25,cue,v);assert.ok(v[0]>v[1]&&v[1]>v[2]);
c.x.profile(cue*.94,cue,v);assert.ok(v[1]>.98&&v[2]>.98&&v[5]===1);
c.x.profile(cue+(1-cue)*.07,cue,v);assert.ok(v[3]>.60&&v[5]===0);
c.x.profile(1,cue,v);assert.equal(v[4],0);
assert.equal(c.shootAct10('c17_avci_0'),true);t=.092;assert.equal(c.applyBody180(r,K,p),7);assert.equal(writes.length,15);
assert.ok(writes.every(w=>n.indexOf(w[0])<5&&Number.isFinite(w[2])));
for(const [k,v]of [['act','rollstrike'],['actStamp',2],['hurt',.3],['dead',true],['actSk',{}]]){
 const old=p[k];p[k]=v;writes.length=0;c.applyBody180(r,K,p);assert.equal(writes.length,0,k);p[k]=old;
}
c.KOR182.reduce.matches=true;assert.equal(c.x.ok(r,p),false);
console.log('341: visible distinct lift/extension/draw/release, genuine cue binding and pose interruption isolation');
