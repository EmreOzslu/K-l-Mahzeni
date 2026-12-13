const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const r={},K={bones:[]},p={rig:r,cls:'rahip',act:'summon',actStamp:3,actContactStamp07:3,actContact07:0,actDur:.483,T:.10};
const turns={},s={},m={},SKILLS={r_iskelet:s,r_buyucu:m};
for(const n of ['spine_01','spine_02','spine_03','neck_01','head','pelvis','upperarm_l','upperarm_r','hand_l','hand_r','foot_l','foot_r']){
 turns[n]=[0,0,0];K.bones.push({n,b:{rotateX(a){turns[n][0]=a;},rotateY(a){turns[n][1]=a;},rotateZ(a){turns[n][2]=a;}}});
}
const ctx=vm.createContext({r,K,P:p,Z:{kind:'dungeon'},MODE:'play',CLS17:{on:true},enabled173:()=>true,SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},SKILLS,
 TEMAS272:{phase:x=>x.T},ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v)),applyBody180(){return 77;}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/321_rahip_cagri.js'),'utf8')+';globalThis.api=RITUAL321;',ctx);
const f=ctx.api,y=()=>ctx.applyBody180(r,K,p);
p.actSk=s;assert.equal(y(),77);assert.equal(r.ritual321.tag,1);assert.ok(turns.spine_03[0]>.085);
p.actSk=m;p.T=.16;y();assert.equal(r.ritual321.tag,2);assert.ok(turns.spine_03[0]<-.065);
for(const n of ['pelvis','upperarm_l','upperarm_r','hand_l','hand_r','foot_l','foot_r'])assert.deepEqual(turns[n],[0,0,0]);
p.T=.16;
for(const k of ['roll','jump','dead','hurt','riding','dashS','frozen','reduced','stale','notInstant','zone','wrongSkill']){
 if(k==='frozen')p.ail={frozen:1};
 else if(k==='reduced')ctx.KOR182.reduce.matches=true;
 else if(k==='stale')p.actContactStamp07=1;
 else if(k==='notInstant')p.actContact07=.1;
 else if(k==='zone')ctx.Z={kind:'town'};
 else if(k==='wrongSkill')p.actSk={};
 else p[k]=1;
 const prior=JSON.stringify(turns);assert.equal(y(),77);assert.equal(JSON.stringify(turns),prior,k);assert.equal(r.ritual321.on,false,k);
 delete p[k];ctx.KOR182.reduce.matches=false;ctx.Z={kind:'dungeon'};p.ail=null;p.actContactStamp07=3;p.actContact07=0;p.actSk=m;
}
p.T=p.actDur;p.actSk=s;y();assert.equal(r.ritual321.on,false);
console.log('321: distinct ritual silhouettes, guard/leg isolation, cue and interruption gates passed.');
