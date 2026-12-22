import fs from 'node:fs';
import vm from 'node:vm';
import a from 'node:assert/strict';
import {patchHaskFlank} from './hask-flank.mjs';
const file=process.argv[2]||'index.html', before=fs.readFileSync(file,'utf8'),s=patchHaskFlank(before);
a.throws(()=>patchHaskFlank(s),/anchor mismatch/);
const block=s.slice(s.indexOf('const HASK557='),s.indexOf('const free557='));
const hits=s.slice(s.indexOf('function teleHits('),s.indexOf('function updateTele('));
class O{constructor(g,m){this.material=m;this.children=[];this.position={set(){}};this.rotation={};this.scale={set(){}};}add(o){this.children.push(o);}}
class M{constructor({color}){this.color={hex:color,setHex(v){this.hex=v;}};}}
const e={x:15,z:15,hp:100,max:100,dmg:20,ail:{},rig:{root:new O()}},G={e,st:1},P={};
const z={floor:1,hand557:true,g557:G,arena:{x:15,z:15,r:9},tele:[]};
let los=true,bell=0;
const c={ANIMS:{},Z:z,P,SET:{},NET:{},LOW:true,THREE:{Group:O,Mesh:O,MeshBasicMaterial:M},RG:{box:{}},
 basicAI(){},dealHit(e,_,m){return m||1;},losClear(){return los;},tele(o){z.tele.push(o);return o;},toll557(){bell++;},
 enemyAct(e,k,d){e.act=k;e.actDur=d;e.actT=0;e.actStamp=(e.actStamp||0)+1;},fireBurst(){},sfx(){},sparks(){},shake(){},blocked:()=>false,smoke(){},
 cellAt(){return 0;},dist:Math.hypot,angDiff:(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))};
const {cast,tick,ready}=vm.runInNewContext(block+'\n'+hits+'\n;({cast:haskCast557,tick:playHask557,ready:haskReady557})',c);
function check({kind='bell',p=1,start=3.2,end=1.1,oldhit=6,net=false,off=false,nol=false,left=2.56,interrupted=false}={}){
 Object.assign(P,{x:15,z:15+start,lastHit:oldhit,dead:false});G.hask557=ready();G.ph=p;z.tele.length=0;
 c.NET.on=net;c.SET.haskFlank633=!off;los=true;cast(z,G,kind);
 los=!nol;P.z=15+end;
 if(interrupted)e.ail.stunned=1;
 const H=G.hask557;const w=z.tele.shift();w.onRes();a.equal(H.mode,'open');a.ok(Math.abs(H.left-left)<1e-8);
 a.equal(H.mark.children[0].material.color.hex, Math.abs(left-2.56)<1e-8||Math.abs(left-1.92)<1e-8?0xb8ead6:0xffe1a5);
 for(const k of ['s_yarma','c_atestopu'])if(!net)a.equal(c.dealHit(e,{key:k},1),1.22);
 a.equal(c.dealHit(e,{key:'pet',call:true},1),1);
 e.ail.stunned=0;
}
check();check({end:3.2,left:2.16});check({start:1.1,end:1.1,left:2.16});
check({oldhit:.1,left:2.16});check({nol:true,left:2.16});check({off:true,left:2.16});check({end:10,left:2.16});check({interrupted:true,left:.92});
check({p:0});check({kind:'ash',start:3.2,end:1.1,left:1.92});check({kind:'ash',start:3.2,end:1.1,p:0,left:1.52});
console.log("Hask: 11 deterministic phase/position cases; counters preserve native 1.22x and skip passive pet damage");
