// Offline regression: contact and pose masks, retained 306/315, and only four GLB bones.
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const sk={},z={kind:'dungeon'},h={},r={wm10:'blades',handL:h,weaponL10:{visible:true,parent:h},weapon:{}};
const p={rig:r,cls:'dansci',act:'combo2',combo:2,actSk:sk,actT:.5,actContact07:.33,actDur:.744,
 actStamp:3,actContactStamp07:3,eq:{weapon:{base:'Hilal Bıçakları'}},ail:{}};
const q={confirmed:true,fin:true,cast:{sk,combo:2},r,z,w:r.weapon,stamp:3};
const names=['upperarm_r','lowerarm_r','upperarm_l','lowerarm_l','pelvis','hand_r','hand_l','head','spine_03','foot_l','foot_r'];
const K=r.kg170={s:{visible:true},bones:names.map(n=>({n,qa:new THREE.Quaternion(),b:{parent:{},quaternion:new THREE.Quaternion()}}))};
let calls=0,held=false,live=true;
const ctx=vm.createContext({THREE,P:p,Z:z,MODE:'play',currentCast271:q,CLS17:{on:true},enabled173:()=>true,
 SET:{},LOW:false,KOR182:{reduce:{matches:false}},CHG10:{on:false},SKILLS:{y_kesik:sk},BASIC3:['v_capraz'],
 TRACE271:{will:cast=>live&&cast===q.cast},TEMAS272:{phase:s=>held?s.actContact07:s.actT},
 ease180:x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x)),applyBody180(){calls++;return 356;}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/356_hilal_ritmi.js'),'utf8'),ctx);
function run(){
 const start=calls;for(const {b} of K.bones)b.quaternion.identity();
 assert.equal(ctx.applyBody180(r,K),356);assert.equal(calls,start+1);
 const a=K.bones.map(({b})=>2*Math.acos(Math.min(1,Math.abs(b.quaternion.w))));
 assert(a.every(x=>Number.isFinite(x)&&x<.3));assert(a.slice(4).every(x=>x===0));return a;
}
function off(label){assert(run().every(x=>x===0),label);}
const early=run();assert(early[1]>.16&&early[1]>early[3]*3);
p.actT=.60;const late=run();assert(late[3]>.12&&late[3]>late[1]*3);
ctx.LOW=true;const lite=run();assert(lite[3]>0&&lite[3]<late[3]);ctx.LOW=false;
held=true;off('contact held');held=false;live=false;off('stale event');live=true;
for(const [obj,k,v] of [[p,'cls','avci'],[p,'actSk',{}],[p,'combo',0],[p,'combo',1],[p,'combo',3],[p,'act','rollstrike'],
 [p,'actT',.33],[p,'actT',.742],[p,'actDur',.42],[p,'actStamp',5],[p,'actContactStamp07',5],[p,'moving',2],
 [p.eq.weapon,'base','Kör Ayna'],[p.eq.weapon,'uid','unique'],[r,'arms315',{on:true}],[r,'vA',{n:'v_sendele'}],
 [r,'wm10','staff'],[r,'roll10',true],[r,'gm',true],[r.weaponL10,'visible',false],[r.weaponL10,'parent',null],
 [p.ail,'frozen',1],[q,'confirmed',false],[q,'stamp',4],[q,'fin',false],[q,'r',{}],[q,'z',{}],[q,'w',{}],
 [q.cast,'combo',1],[q.cast,'sk',{}],[ctx,'MODE','create'],[ctx,'currentCast271',null],[z,'kind','town'],
 [ctx.CLS17,'on',false],[ctx.CHG10,'on',true],[ctx.SET,'nf12',true],[ctx.SET,'motion180',false],
 [ctx.KOR182.reduce,'matches',true],[K.s,'visible',false],...['hurt','dead','riding','roll','leap','whirl','jump','dashS'].map(n=>[p,n,true])]){
 const prev=obj[k];obj[k]=v;off(k);obj[k]=prev;
}
assert.deepEqual(run(),late);console.log('356: exact third confirmed y_kesik only; no legacy, hand, leg, interrupted or other item overrides');
