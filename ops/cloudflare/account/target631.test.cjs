/* Exact game resolver and roll bodies from assembled source; fake world only. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(process.argv[2]||'index.html','utf8');
const required=(a,b)=>{
 const p=src.indexOf(a),q=src.indexOf(b,p+a.length);assert(p>=0&&q>p,[a,b]);return src.slice(p,q);
};
const nativeRoll=required('function doRoll(){','\n\nfunction bossPhase(');
const nativeDash=required(' dash(s,t){','\n whirl(s){');
const nativeTouch=required(' function targeted(range){','\n for(let i=0;i<5;i++){');
const nativeLegacyLock=required('{const _at=aimTarget;aimTarget=function(range){\n if(AIMO.fire)', '\n/* 2) Hedef kilidi:');
const mod=fs.readFileSync(require('node:path').join(__dirname,'631_hedef_kilidi.js'),'utf8');
const sandbox=vm.createContext({assert,console});
vm.runInContext(`
let MODE='play', TLOCK=null, vision=true, fallbackVisits=0;
const mk=(x,z)=>({x,z,hp:100,rig:{root:{visible:true}}});
const chosen=mk(3,1),other=mk(1,1), boss=mk(2,2);
let Z={kind:'dungeon',enemies:[chosen,other,boss]},P={x:0,z:0,face:0,ail:{},hp:100};
let XTickExamined=0;
const AIMO={fire:false}, INP={mouse:false,mAim:false,padAim:false,mw:{x:0,z:0},mv:{x:-.6,z:.8}};
const XTICK=[];const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const losClear=(a,b,c,d)=>vision|| !(c===chosen.x&&d===chosen.z);
const mOnRoll=()=>{},uRoll=()=>{},ilahRoll=()=>{},sfx=()=>{},smoke=()=>{};
function aimTarget(){fallbackVisits++;return {x:other.x,z:other.z,e:other}}
`+nativeTouch+`
const AIM311={targeted};const fwd=()=>[Math.sin(P.face),Math.cos(P.face)];
`+'const NATIVE_ARCH={'+nativeDash+'};'+nativeRoll+nativeLegacyLock+`
{const old=aimTarget;aimTarget=function(){const r=old.apply(this,arguments);return r?.e&&!AIMO.fire&&!INP.padAim?{x:boss.x,z:boss.z,e:boss}:r;};}
TLOCK=chosen;
assert.equal(aimTarget(12).e,boss,'Baseline auto override reproduced');
INP.mouse=INP.mAim=INP.padAim=true;INP.mw={x:-4,z:-3};
assert.equal(aimTarget(12).e,chosen,'Baseline right stick overridden by lock');
`+mod+`
TLOCK=chosen;
assert.equal(aimTarget(12).e,undefined);assert.equal(aimTarget(12).x,-4);assert.equal(TLOCK,chosen);
INP.padAim=false;
assert.equal(aimTarget(12).z,-3);assert.equal(TLOCK,chosen);
INP.mAim=false;assert.equal(aimTarget(12).e,chosen);
AIMO.fire={dx:-1,dz:0,distance:7,kind:'proj'};assert.equal(aimTarget(12).x,-7);
AIMO.fire={dx:1,dz:0,distance:-5,kind:'dash'};
const dashAim=aimTarget(12);
assert.equal(dashAim.x,5,'Native backstep faces the manual heading');
P.face=Math.atan2(dashAim.x-P.x,dashAim.z-P.z);
NATIVE_ARCH.dash({p:{back:true,dist:5}},dashAim);
assert.equal(P.dashS.dx,-1,'Native movement flips the manual heading for backstep');
assert.equal(TLOCK,chosen);
AIMO.fire=false;
assert.equal(aimTarget(1).e,boss);assert.equal(TLOCK,chosen);
vision=false;assert.equal(aimTarget(12).e,boss);assert.equal(TLOCK,chosen);
vision=true;assert.equal(aimTarget(12).e,chosen);
doRoll();assert.equal(P.rdx,-.6);assert.equal(P.rdz,.8);assert.equal(TLOCK,chosen);assert.equal(aimTarget(12).e,chosen);
chosen.rig.root.visible=false;for(const t of XTICK)t();assert.equal(TLOCK,null);
chosen.rig.root.visible=true;TLOCK=chosen;chosen.ally=true;assert.equal(aimTarget(12).e,boss);assert.equal(TLOCK,null);
chosen.ally=false;TLOCK=chosen;chosen.gone=true;assert.equal(aimTarget(12).e,boss);assert.equal(TLOCK,null);
chosen.gone=false;TLOCK=chosen;Z={kind:'dungeon',enemies:[other,boss]};assert.equal(aimTarget(12).e,boss);assert.equal(TLOCK,null);
TLOCK=chosen;Z={kind:'dungeon',enemies:[chosen,other,boss]};P.dead=true;XTICK[0]();assert.equal(TLOCK,null);
console.log('42 PASS: old override reproduced; explicit manual priorities, repeat sticky, short range/LOS fallback, native backstep and input-led roll, hidden/ally/despawn/zone/death cleanup.');
`,sandbox);
