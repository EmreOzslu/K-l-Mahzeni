// Exercise the actual sword-chain controller without WebGL.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../../src/js/oynanis/07_combat.js'),'utf8');
const P={x:0,z:0,cls:'sovalye',rig:{wm10:'sword'},face:0,eq:{weapon:{}},act:'swing',actContact07:.3,actStamp:1};
const e={x:0,z:2.6,r:.3},Z={kind:'dungeon',enemies:[e]},INP={mv:{x:0,z:0}},sk={};
const env={P,Z,INP,MODE:'play',SKILLS:{s_yarma:sk},TEMAS272:{phase:p=>p.actT},
 SET:{},KOR182:{reduce:{matches:false}},angDiff:(a,b)=>a-b,clamp:(x,a,b)=>Math.max(a,Math.min(x,b)),
 losClear:()=>true,blocked:()=>false,moveEnt:(p,x,z)=>{p.x+=x;p.z+=z;}};
const duel=vm.runInNewContext(src.slice(src.indexOf('const DUEL279='),src.indexOf('function useSkill(idx)'))+'DUEL279',env);
function run(combo,fps=60){
 P.z=P.x=P.actT=0;P.actStamp++;duel.begin({sk,combo},{e});
 let h=0;
 for(let i=1;i<=fps*.4;i++){P.actT=i/fps;duel.tick(1/fps);h=Math.max(h,duel.lift());}
 assert.equal(duel.lift(),0);
 return [P.x,P.z,h];
}
const a=run(0),b=run(1),c=run(2);
assert(a[0]>0&&b[0]<0&&c[2]>.49&&c[1]>a[1]);
assert(Math.abs(run(2,30)[1]-run(2,120)[1])<.015);
INP.mv.z=-1;assert.equal(run(0)[1],0);INP.mv.z=0;
INP.padAim=true;assert.equal(run(1)[0],0);INP.padAim=false;
env.losClear=()=>false;assert.equal(run(0)[1],0);env.losClear=()=>true;
P.roll=.3;assert.deepEqual(run(2),[0,0,0]);P.roll=0;
e.dead=true;assert.equal(run(0)[1],0);e.dead=false;
// Continue following the first target until the player explicitly changes lock.
P.actStamp++;duel.begin({sk,combo:0},{e});
P.actT=.085;e.x=.5;duel.tick(.085);assert(P.face>.1);
const other={x:-.5,z:2.5};Z.enemies.push(other);
P.actStamp++;duel.begin({sk,combo:1},{e:other});assert(P.face>0);
INP.lockE=other;P.actStamp++;duel.begin({sk,combo:2},{e:other});assert(P.face<0);
duel.clear();assert(!duel.owns());INP.lockE=null;
P.cls='bekci';assert.deepEqual(run(2),[0,0,0]);
console.log('Duel: timing, side change, landing, retreat, aim, occlusion, roll, dead target and class guards passed.');
