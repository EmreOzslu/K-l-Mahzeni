/* 45 polish: gerçek bölge geçişi ve 770 dövüş durumunun kaynak kodu; oyun içi varlık/damage/loot değiştirmez. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const here=path.resolve(__dirname,'../..'),base=process.env.POL45_BASE||here,baseline=process.argv.includes('--baseline');
const source=p=>fs.readFileSync(path.join(base,p),'utf8');
const read=p=>fs.readFileSync(path.join(baseline?base:here,p),'utf8');
const THREE=require(path.join(base,'vendor/three-r147/build/three.min.js'));
function span(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i+1);assert(i>=0&&j>i,a);return s.slice(i,j);}
const main=source('src/js/cekirdek/10_main.js'),life=read('src/js/x/633_motor_dayanim.js'),dvs=read('src/js/x/770_dovus_kural.js');
const transition=span(main,'function clearTransient(', 'function disposeZone(')+life.slice(life.indexOf('/* Bölge değişiminde silinen'));
function zcases(){return new Function('THREE',`
 const scene=new THREE.Scene(),PROJ=[],fxl=[],TIMERS=[],DL=[],PA={clear(){}},PN={clear(){}};
 const DUEL279={clear(){}},AIL283={clear(){}};
 let FLOW={},flowT=1,lightSort=1,P={orbits:[],hp:48,mp:30,xp:14,gold:95,cds:{a:4},riding:false,rig:{root:new THREE.Group()}},routines=[];
 let TOWN={kind:'town',group:new THREE.Group()},DZ={kind:'dungeon',group:new THREE.Group()},Z=DZ;scene.add(Z.group);
 function clearDebris(){}function hideZoneLabels(){}function applyEnv(z){routines.push(z.kind);}function calcStats(){}function updateCamera(){}function sfx(){}
 `+transition+`
 let casts=0;P.pend={t:.1,fn:()=>casts++};P.tpCast=2;P.tpBack=2;P.mountCast=.4;P.leap={t:.2};P.rig.root.position.y=1.3;
 P.whirl={};P.dashS={};P.busy=.5;P.roll=.3;
 switchZone(TOWN,{x:30,z:32.8});if(P.pend)P.pend.fn();
 const first={pending:P.pend==null&&casts===0,outgoing:P.tpCast===0,incoming:P.tpBack===0,mount:P.mountCast===0,leap:P.rig.root.position.y===0&&P.leap==null,ordinary:[P.hp,P.mp,P.xp,P.gold,P.cds.a,P.x,P.z,P.whirl,P.dashS,P.busy,P.roll],zone:Z===TOWN,env:routines};
 P.rig.root.position.y=.3;switchZone(DZ,{x:4,z:5});first.nonLeapHeight=P.rig.root.position.y;
 P.riding=true;P.mRig={root:new THREE.Group()};P.rig.root.position.y=1.1;switchZone(TOWN,{x:2,z:3});first.ridingHeight=P.rig.root.position.y;first.mountPosition=P.mRig.root.position.toArray();return first;
 `)(THREE);}
function dcases(body){return new Function('THREE',`
 const SET={};let P={lvl:1,hp:10,mp:20,x:0,z:0,lastHit:9,dead:false},Z={kind:'dungeon',enemies:[]},ST={},MODE='play';
 const location={search:''},XTICK=[],events={},ON={add(k,f){(events[k]||(events[k]=[])).push(f);}},HC={beat:0};
 const tags=()=>({set:new Set(),contains(k){return this.set.has(k)},add(k){this.set.add(k)},remove(k){this.set.delete(k)},toggle(k,v){v?this.set.add(k):this.set.delete(k)}});
 const root={classList:tags(),dataset:{}},bodyEl={classList:tags(),appendChild(){}},document={body:bodyEl,documentElement:root,createElement(){return {style:{},classList:tags(),setAttribute(){}}}};
 function gatherStats(){return {manaRegen:0};}function calcStats(){gatherStats();ST={maxHp:100,maxMp:60,regen:5,mregen:0};}
 let los=0;function losClear(){los++;return true;}function clamp(v,l,h){return Math.max(l,Math.min(h,v));}function sfx(){}function hap(){}
 function step(dt=.016){for(const f of XTICK)f(dt);}
 function fight(){Z.enemies=[{x:1,z:1,aggro:true,rig:{root:{visible:true}}}];step(.25);}
 function breath(){P.hp=16;bodyEl.classList.add('breath5');step();}
 `+dvs+`\ncalcStats();step();\n`+body)(THREE);}
const zone=zcases(),enemyCache=dcases(`fight();Z={kind:'dungeon',enemies:[]};step();return {goren:DVS770.S.goren,t:DVS770.S.t};`),
 dead=dcases(`fight();breath();const was=DVS770.S.nefes;P.dead=true;P.hp=0;Z={kind:'town',enemies:[]};step();return {was,hp:P.hp,nefes:DVS770.S.nefes};`),
 owner=dcases(`fight();breath();const oldLv=DVS770.S.lv;P={lvl:20,hp:60,mp:12,x:0,z:0,lastHit:9,dead:false};Z={kind:'town',enemies:[]};calcStats();const regen=ST.regen;step();return {oldLv,regen,hp:P.hp,nefes:DVS770.S.nefes,warning:root.dataset.can};`),
 toggle=dcases(`fight();const disabled=ST.regen;SET.dolma770=false;step();const restored=ST.regen;SET.dolma770=true;step();return {disabled,restored,reDisabled:ST.regen,mp:ST.mregen};`),
 normal=dcases(`fight();const combat=ST.regen;breath();const withheld=P.hp;Z.enemies=[];for(let i=0;i<340;i++)step(.016);const recovered=P.hp;return {combat,withheld,recovered,regen:ST.regen,nefes:DVS770.S.nefes,active:DVS770.dovuste()};`);
const report={zone,dead,owner,enemyCache,toggle,normal};console.log(JSON.stringify(report));
// Ordinary health/cooldown/save and combat regeneration behavior must not drift.
assert.deepEqual(zone.ordinary,[48,30,14,95,4,30,32.8,null,null,0,0]);assert(zone.zone);assert.equal(zone.nonLeapHeight,.3);assert.equal(zone.ridingHeight,1.1);assert.deepEqual(zone.mountPosition,[2,0,3]);
assert.deepEqual(normal,{combat:3.85,withheld:10,recovered:16,regen:5,nefes:0,active:false});assert.equal(toggle.mp,0);
if(!baseline){
 assert(zone.pending);assert(zone.outgoing);assert(zone.incoming);assert(zone.mount);assert(zone.leap);
 assert.deepEqual(dead,{was:1,hp:0,nefes:0});assert.deepEqual(owner,{oldLv:2,regen:5,hp:60,nefes:0,warning:'0'});
 assert.equal(enemyCache.goren,0);assert(enemyCache.t>0);assert.deepEqual(toggle,{disabled:3.85,restored:5,reDisabled:3.85,mp:0});
 console.log('PASS: 9 source-level polish cases; ordinary combat, mount height, zone location, resources and cooldown parity.');
}
