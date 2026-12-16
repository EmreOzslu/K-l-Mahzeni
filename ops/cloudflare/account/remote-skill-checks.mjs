import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {patchRemoteSkillIdentity041} from './remote-skill-identity.mjs';
const s=patchRemoteSkillIdentity041(fs.readFileSync(process.argv[2], 'utf8'));
function span(a,b){const i=s.indexOf(a),j=s.indexOf(b,i+1);assert(i>=0&&j>i);return s.slice(i,j);}
const src=span('function ashAcceptRemoteSkill041(', '/* ---- per-frame ---- */')+span('const AshSync=(()=>{','// Private web beta only')+'\nthis.sync=AshSync;';
function make(cls,pid){
 const fx=[],packets=[],uses=[],rt={x:3,z:3,cls,zk:'town',v2:true,rig:{root:{visible:true,parent:{}},yaw:{position:{set(){}}},body:{rotation:{x:0},scale:{set(){}}}}};
 const context=vm.createContext({clock:0,zone:'town',Pocket:1,THREE:{Quaternion:class{},Vector3:class{}},performance:{now:()=>context.clock},P:{x:8,z:9,face:0},NET:{on:true,pid,remote:{[1-pid]:rt}},zoneKey:()=>context.zone,SKILLS:{spell:{a:'magic'},dodge:{a:'dash'}},bcast:m=>packets.push(m),ARCH:{magic:()=>uses.push('cast')},skillInst:()=>({}),remCol429:()=>0,flashFx:()=>fx.push('cast'),ringFx:()=>fx.push('ring')});
 vm.runInContext(src,context);return {c:context,fx,packets,uses,rt};
}
for(const [local,remote] of [['sovalye','cadi'],['cadi','sovalye']]){
 const a=make(local,0),b=make(remote,1);
 for(let i=0;i<4;i++){a.c.clock=40*i;a.c.netUseSkill('spell',{x:9,z:1});}
 // 120 ms transport fixture with later action beating older; one packet dropped.
 const [m1,m2,,m4]=a.packets;
 for(const [ms,m] of [[160,m2],[170,m1],[175,m2],[240,m4]]){b.c.clock=ms;b.c.netSkill(m);}
 assert.equal(b.uses.length,2);assert.equal(b.fx.filter(x=>x==='cast').length,2);assert.equal(b.c.P.x,8);
 b.c.zone='dungeon';b.rt.zk='dungeon';b.c.netSkill({...m4,ax041:5});assert.equal(b.uses.length,2);
 b.c.zone='town';b.rt.zk='town';
 const c=b.c.sync,r=b.rt;
 c.accept(r,{mt:[1,151,.2,.34,1]});b.c.clock+=120;c.render(r,.016);c.motion(r,.016);
 assert(Math.abs(r.rig.body.rotation.x)<.23);assert.equal(r.rig.root.visible,true);
 c.accept(r,{mt:[1,151,.5,.34,1]});c.render(r,.016);
 assert.equal(b.fx.filter(x=>x==='ring').length,1);
 c.accept(r,{mt:[3,152,.52,.24,1]});c.render(r,.016);c.motion(r,.016);
 assert(Math.abs(r.rig.body.rotation.x)>2);assert.equal(b.fx.filter(x=>x==='ring').length,2);
 assert.equal(c.classify({roll:.3})[0],1);assert.equal(c.classify({dashS:{back:true,t:.17}})[0],3);
 console.log('PASS',local,'->',remote,'120 ms + loss/order/duplicate; base dash stays upright, backflip distinct');
}
