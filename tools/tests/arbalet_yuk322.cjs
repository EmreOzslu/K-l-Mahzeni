const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const r={wm10:'xbow'},a={},b={},SKILLS={b_atis:a,b_sacma:b},turn={};
const p={rig:r,cls:'arbalet',act:'shoot',actSk:a,actStamp:1,actContactStamp07:1,actContact07:.1,actDur:.483,t:.15};
const K={bones:['spine_01','spine_02','spine_03','neck_01','head','pelvis','hand_r','hand_l','foot_l','foot_r'].map(n=>{turn[n]=[0,0,0];return{n,b:{rotateX(v){turn[n][0]=v;},rotateY(v){turn[n][1]=v;},rotateZ(v){turn[n][2]=v;}}};})};
const ctx=vm.createContext({P:p,SKILLS,BASIC3:['v_savurus','v_saplama','v_capraz'],MODE:'play',Z:{kind:'dungeon'},CLS17:{on:true},enabled173:()=>true,SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},
 applyBody180(){return 2;},TEMAS272:{phase:o=>o.t},ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v))});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/322_arbalet_yuk.js'),'utf8')+';globalThis.x=ARBALET322;',ctx);
const f=ctx.x,run=()=>ctx.applyBody180(r,K,p),m1=[0,0,0],m2=[0,0,0];
f.profile(1,.046,m1);f.profile(2,.046,m2);
assert.ok(m2[0]<-.20&&Math.abs(m2[0])>Math.abs(m1[0])*2.2);
f.profile(1,.24,m1);f.profile(2,.24,m2);assert.equal(m1[0],0);assert.ok(m2[0]>0);
assert.equal(run(),2);assert.equal(r.blast322.tag,1);assert.ok(turn.spine_03[0]<0);
p.actSk=b;run();assert.equal(r.blast322.tag,2);assert.ok(turn.spine_03[0]<-.08);
r.vA={n:'v_savurus'};run();assert.equal(r.blast322.on,true);r.vA={n:'v_sendele'};run();assert.equal(r.blast322.on,false);r.vA=null;
for(const n of ['pelvis','hand_l','hand_r','foot_l','foot_r'])assert.deepEqual(turn[n],[0,0,0]);
for(const k of ['act','dead','roll','riding','hurt','dashS','reduced','wrong','stale']){
 if(k==='act')p.act=null;
 else if(k==='reduced')ctx.KOR182.reduce.matches=true;
 else if(k==='wrong')r.wm10='bow';
 else if(k==='stale')p.actContactStamp07=0;
 else p[k]=1;
 const json=JSON.stringify(turn);assert.equal(run(),2);assert.equal(r.blast322.on,false,k);assert.equal(JSON.stringify(turn),json,k);
 delete p[k];ctx.KOR182.reduce.matches=false;r.wm10='xbow';p.act='shoot';p.actContactStamp07=1;
}
console.log('322: light vs heavy recoil, late recovery, cue and isolation gates passed.');
