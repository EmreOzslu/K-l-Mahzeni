import fs from 'node:fs';import vm from 'node:vm';import a from 'node:assert/strict';import {patchSparkChain} from './spark-chain.mjs';import {patchCastRelease44} from './cast-release.mjs';import {patchActionCues} from './action-cues.mjs';
const src=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):patchCastRelease44(patchActionCues(fs.readFileSync('index.html','utf8'))),patched=patchSparkChain(src);
a.throws(()=>patchSparkChain(patched),/anchor mismatch/);a.equal(patched.split('id="ashSparkFull633"').length,2);
const runtime=patched.slice(patched.indexOf('const ashSparkChain='),patched.indexOf('function spawnProj'));
let stage=1,casts=0,deal=[],sounds=0,beams=0,vis=true;const mods={};
const badge={setAttribute(){}};const btn={appendChild(o){o.parentNode=this;},setAttribute(k,v){casts++;mods[k]=v;},removeAttribute(k){delete mods[k];}};
const P={cls:'cadi'},Z={floor:1},NET={on:false};
const g={P,Z,NET,MODE:'play',SET:{},KOR182:{reduce:{matches:false}},LOW:false,FX13:{on:true},fxl:[],
 realFloor:()=>true,AIM311:{staffShotStage:()=>stage},document:{getElementById:()=>btn,createElement:()=>badge},setTimeout:()=>1,clearTimeout(){},
 losClear:()=>vis,dealHit(e,s,m,o){deal.push({e,s,m,o});if(e.refuse)return 0;e.hp-=5;return 5;},sfx(){sounds++;},boltFx(){beams++;}};
const run=vm.runInNewContext(runtime+';ashSparkChain;',g);
function shot({first={},secondary={},third={},projectile={},opts={},hit=10}={}){
 const a={x:6,z:4,hp:20,...first},b={x:7,z:5.8,hp:20,...secondary},c={x:6,z:7.9,hp:20,...third};
 Z.enemies=[a,b,c];const p={kind:'bolt',own:'p',s:{key:'c_kivilcim',pk:{light:20},...opts},x:6,z:2,vx:0,vz:18,r:.28,hit:new Set([a]),...projectile};
 run.arm(p.s,0);run.launch(p);run.impact(p,a,hit);run.impact(p,a,hit);return{a,b,c,p};
}
let f=shot();
a.equal(deal.length,1);a.equal(deal[0].e,f.b);a.equal(deal[0].m,.42);a.equal(deal[0].s.call,true);a.equal(deal[0].s.key,'');a.equal(deal[0].o.noLuck,true);
a.equal(casts,1);a.equal(sounds,1);a.equal(beams,1);
function no(x,tag=false){const old=[deal.length,casts,sounds,beams];shot(x);a.deepEqual([deal.length,casts,sounds,beams],[old[0],old[1]+(tag?1:0),old[2],old[3]]);}
stage=.98;no();stage=1;no({opts:{call:true}});no({opts:{cosm:true}});no({opts:{key:'c_atestopu'}});
no({projectile:{expl:1}});no({projectile:{bounce:1}});
NET.on=true;no();NET.on=false;Z.floor=2;no();Z.floor=1;P.dead=true;no();P.dead=false;g.SET.sparkChain633=false;no();g.SET.sparkChain633=true;
no({hit:0},true);no({first:{ally:true}},true);vis=false;no({},true);vis=true;
no({secondary:{shieldT:1},third:{guard:true}},true);
const before=[beams,sounds,deal.length];g.KOR182.reduce.matches=true;shot();a.deepEqual([beams,sounds,deal.length],[before[0],before[1]+1,before[2]+1]);
console.log('Spark chain: one terminal secondary contact, 15+ negative scopes, radius/guard and reduced-motion fallback verified.');
