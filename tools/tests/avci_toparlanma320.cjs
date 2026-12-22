const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const p={cls:'avci',x:0,z:0,ail:{},moving:0},turns={};
const r=p.rig={wm10:'bow',yaw:{rotation:{y:0}}};
const K={bones:['spine_01','spine_02','spine_03','neck_01','head','pelvis','foot_l','hand_r'].map(n=>({n,b:{rotateX(a){turns[n]=a;}}}))};
let baseCalls=0;
const c=vm.createContext({P:p,Z:{kind:'dungeon'},MODE:'play',SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},CLS17:{on:true},
 enabled173:()=>true,applyBody180(){baseCalls++;return 'base';},angDiff:(a,b)=>a-b});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/320_avci_toparlanma.js'),'utf8')+';globalThis.api=SCOUT320;',c);
const f=c.api,t=(stamp)=>c.applyBody180(r,K,p,stamp);
function reset(){for(const k of Object.keys(turns))delete turns[k];}
function begin(s,speed=4){p.x=p.z=r.yaw.rotation.y=0;p.moving=speed;assert.equal(t(s),'base');p.moving=0;t(s+17);}
assert.equal(f.pulse(0,.075,.21),0);assert.equal(f.pulse(.075,.075,.21),1);assert.equal(f.pulse(.22,.075,.21),0);
begin(1000);assert.deepEqual(Object.keys(turns),[]);t(1092);
assert.ok(turns.spine_03<-.08&&turns.head>.05);
assert.ok(!turns.pelvis&&!turns.foot_l&&!turns.hand_r);
reset();t(1192);assert.ok(turns.spine_03>0&&turns.head<0);
reset();t(1320);assert.deepEqual(Object.keys(turns),[]);
begin(1500,1);t(1592);assert.deepEqual(Object.keys(turns),[]);
for(const cancel of ['act','dashS','riding','hurt','roll','frozen','weapon','reduced','turn','teleport','town']){
 begin(2000);reset();
 if(cancel==='frozen')p.ail.frozen=1;
 else if(cancel==='weapon')r.wm10='dagger';
 else if(cancel==='reduced')c.KOR182.reduce.matches=true;
 else if(cancel==='teleport')p.x=.08;
 else if(cancel==='turn')r.yaw.rotation.y=.7;
 else if(cancel==='town')c.Z={kind:'town'};
 else p[cancel]=1;
 t(2092);assert.deepEqual(Object.keys(turns),[],cancel);
 c.Z={kind:'dungeon'};c.KOR182.reduce.matches=false;p.ail.frozen=0;r.wm10='bow';delete p[cancel];
}
p.cls='arbalet';begin(4000);t(4092);assert.deepEqual(Object.keys(turns),[]);
assert.ok(baseCalls>40);
console.log('320: distinct back/head phases, low-cost joints, no feet, and cancellation gates passed.');
