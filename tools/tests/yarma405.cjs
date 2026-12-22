// Prove that the play adapter still carries precisely the selected studio take.
// The independent browser test measures the final palms, soles, timing and trail.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),THREE=require('../../vendor/three-r147/build/three.min.js');
const read=n=>fs.readFileSync(path.join(__dirname,'../..',n),'utf8');
const c=vm.createContext({window:{},THREE,applyStance180:()=>173,atob});
vm.runInContext(read('editor/dovus-prova355.js'),c);
const choice=c.window.KMBattleStudies355.get('dovus_s_yarma_agir','sovalye');
assert.equal(choice.clip,'light_c');
const runtime=read('src/js/x/405_sovalye_yarma_acilis.js');
vm.runInContext(runtime.replace('return {step};','return {step,samples,joints};'),c);
const api=vm.runInContext('YARMA405',c);
assert.equal(api.samples.length,14);assert.equal(api.joints.length,7);
let prev=0;
for(const sample of api.samples){
 assert(sample[0]>prev&&sample[0]<=100);prev=sample[0];assert.equal(sample.length,29);
 for(let k=1;k<29;k+=4)assert(Math.abs(Math.hypot(...sample.slice(k,k+4))/32767-1)<.00004);
}
for(const [phase]of choice.beats.slice(2)){
 assert(api.samples.some(row=>row[0]===Math.round(phase*100)));
}
const skill={},W=new THREE.Group(),hand=new THREE.Group();hand.add(W);
const K={s:new THREE.Group(),bones:[]},Z={kind:'dungeon'};
const r={kg170:K,weapon:W,handR:hand,wm10:'sword',m215:{stamp:5,view:{act:'c17_267_sword_1'}}};
const P={cls:'sovalye',rig:r,combo:1,actSk:skill,act:'c17_sovalye_1',actStamp:5,actContactStamp07:5,actContact07:.33,actDur:.744,actT:.51,eq:{weapon:{base:'Kül Kılıcı'}}};
const hit={stamp:5,r,w:W,z:Z,fin:false,cast:{sk:skill,combo:1},impact:1,confirmed:true};
Object.assign(c,{P,Z,SKILLS:{s_yarma:skill},gate180:()=>true,SET:{},CHG10:{},KOR182:{reduce:{matches:false}},
 CLS17:{on:true},VK72:{},DUEL279:{owns:()=>true},TRACE271:{will:()=>true},currentCast271:hit});
const invoke=()=>assert.equal(c.applyStance180(r,K,P),173);
// A denied route must not even resolve a bone.
let allowed=0;
Object.defineProperty(K,'bones',{get(){return {find(){allowed++;return null;}}}});
for(const [owner,key,deny] of [
 [P,'cls','avci'],[P,'combo',0],[P,'combo',2],[P,'actSk',{}],[P,'actStamp',6],[P,'act',null],[P,'rig',{}],
 [r.m215.view,'act','c17_267_sword_0'],[r,'shield',{visible:true}],[r,'whiff324',{on:true}],[r,'weaponL10',{visible:true}],
 [P.eq.weapon,'base','Yedinci Kor'],[r,'wm10','great'],[W,'visible',false],[r,'weapon',{}],
 [P,'hurt',.2],[c.KOR182.reduce,'matches',true],[c.SET,'nf12',true],[c.CHG10,'on',true],
 [c.VK72,'preview',true],[c.CLS17,'on',false],[Z,'kind','town'],[hit,'confirmed',false],[hit,'fin',true],
 [hit,'r',{}],[hit,'z',{}],[hit,'stamp',4],[hit,'w',{}],[hit.cast,'sk',{}],[hit.cast,'combo',2]
]){
 const was=owner[key];owner[key]=deny;invoke();assert.equal(allowed,0,key);owner[key]=was;
}
invoke();assert.equal(allowed,7);assert.equal(K.yarma405,null);
console.log('405: real studio keys + owner, cast, equipment and interruption gates OK');
