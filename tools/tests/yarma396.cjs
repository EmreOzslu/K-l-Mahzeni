// Prove that the play adapter still carries precisely the chosen studio take.
// The independent browser test measures the final palms, soles, timing and trail.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),THREE=require('../../vendor/three-r147/build/three.min.js');
const read=n=>fs.readFileSync(path.join(__dirname,'../..',n),'utf8');
const c=vm.createContext({window:{},THREE,applyStance180:()=>173,atob});
vm.runInContext(read('editor/dovus-prova355.js'),c);
const choice=c.window.KMBattleStudies355.get('dovus_s_yarma_agir','sovalye');
assert.equal(choice.clip,'light_c');
const runtime=read('src/js/x/396_sovalye_yarma.js');
vm.runInContext(runtime.replace('return {step};','return {step,keys,joints,deg};'),c);
const api=vm.runInContext('YARMA396',c);
const values=(a=[],j=0)=>[a[j]||0,a[j+1]||0,a[j+2]||0];
const tail=Array.from(choice.beats.slice(2),([t,clip,u,trunk,R,L,head])=>{
 assert.equal(clip,'light_c');return [t,u,...values(trunk,3),...values(R),...values(L),...values(head)];
});
assert.deepEqual(JSON.parse(JSON.stringify(api.keys)),tail);
assert.equal(api.deg,.86*Math.PI/180);
assert.equal(api.joints.length,7);
const skill={},W=new THREE.Group(),hand=new THREE.Group();hand.add(W);
const K={s:new THREE.Group(),bones:[],sole:[]},Z={kind:'dungeon'};
const r={kg170:K,weapon:W,handR:hand,wm10:'sword',m215:{stamp:5,view:{act:'c17_267_sword_2'}}};
const P={cls:'sovalye',rig:r,combo:2,actSk:skill,act:'c17_sovalye_2',actStamp:5,actContactStamp07:5,actContact07:.33,actDur:.744,actT:.51,eq:{weapon:{base:'Kül Kılıcı'}}};
const hit={stamp:5,r,w:W,z:Z,fin:true,cast:{sk:skill,combo:2},impact:1,confirmed:true};
Object.assign(c,{P,Z,SKILLS:{s_yarma:skill},gate180:()=>true,SET:{},CHG10:{},KOR182:{reduce:{matches:false}},
 CLS17:{on:true},VK72:{},DUEL279:{owns:()=>true},TRACE271:{will:()=>true},currentCast271:hit});
const invoke=()=>assert.equal(c.applyStance180(r,K,P),173);
// A denied route must not even consult the motion bank.
let allowed=0;
Object.defineProperty(K,'bank173',{get(){allowed++;return null;}});
for(const [owner,key,deny] of [
 [P,'cls','avci'],[P,'combo',0],[P,'combo',1],[P,'actSk',{}],[P,'actStamp',6],[P,'act',null],[P,'rig',{}],
 [r.m215.view,'act','c17_267_sword_0'],[r,'shield',{visible:true}],[r,'whiff324',{on:true}],[r,'weaponL10',{visible:true}],
 [P.eq.weapon,'base','Yedinci Kor'],[r,'wm10','great'],[W,'visible',false],[r,'weapon',{}],
 [P,'hurt',.2],[c.KOR182.reduce,'matches',true],[c.SET,'nf12',true],[c.CHG10,'on',true],
 [c.VK72,'preview',true],[c.CLS17,'on',false],[Z,'kind','town'],[hit,'confirmed',false],[hit,'fin',false],
 [hit,'r',{}],[hit,'z',{}],[hit,'stamp',4],[hit,'w',{}],[hit.cast,'sk',{}],[hit.cast,'combo',1]
]){
 const was=owner[key];owner[key]=deny;invoke();assert.equal(allowed,0,key);owner[key]=was;
}
invoke();assert.equal(allowed,1);assert.equal(K.yarma396,undefined);
console.log('396: real studio keys + owner, cast, equipment and interruption gates OK');
