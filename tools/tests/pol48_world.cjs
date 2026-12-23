const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../..'),base=process.argv[2];
// Optional exact A/B against a supplied old source tree and protected bundle.
// Default CI runs the fixed candidate fixtures/digests from that A/B, no git required.
const expected={
 "hitArea": "0d45f59b309173a71b3682c4e24dbfe26a675118d36ecf55e901af18156976b1",
 "arc": "ecbe5a969a80be8b542a23802db29940892de1b9b24be3052129dab677769393",
 "cone": "2bd10e89235ddd074546e2c1d32c882872387f04bc17f1eee6e0673d57ae0e52",
 "status": "9371e7444690f4102eab880b94b796952b81f15f7811e3d0a1440d03480e49b8",
 "corpse": "8b9debe712aecc0f04205148d2b2e18527cf32fce63fc60d3b9c9815997eed83",
 "orbits": "9858224b2ff1ba2dd88f82f0378adc2fc7cd2c87a7972f16fd0eba3b092cf27b",
 "dodge": "6cb92564bf1647c53711a5f64a1582ca55efca115a2437de8097ed6450747e4e",
 "combo-effects": "4873986d8950c4ebe890f2d11377783099837de35b76c1d1b99363bb38be96d1",
 "combo-copy": "0ae80bbdd09497f7c17be11df7197709b634ba561233600918a23ceb5a276f18",
 "combo-dispatch": "f10201c5512b5a409f2ad78082f9ce123521f817a1e5f462aff2233a1f0eb2c8"
};
const read=(r,p)=>fs.readFileSync(path.join(r,'src/js',p),'utf8');
const section=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const clean=x=>JSON.parse(JSON.stringify(x));
const data=()=>Array.from({length:112},(_,i)=>{
 const x=i<12?[0,1.2,-1.5,3.5,-3.5,3.499999,0,0,4,-4,8,9.5][i]:((i*29)%93)-46.5;
 const z=i<12?[0,1.3,2.2,0,0,0,3.5,3.499999,4,-4,0,0][i]:((i*37)%97)-48.5;
 return{id:i,x,z,r:i<12?.5:.35+(i%4)*.1,hp:100+i,max:200+i,rar:i%4,dead:i>12&&i%11===0,aggro:true,d:{ai:i%2?'flank':'melee',rig:'skel'},rig:{root:{visible:i%13!==0}},ail:{frz:0,stunB:0,frozen:i%3===0?1:0,ign:0,ignD:0},act:i%7===0?'swing':null};
});
const measure={};
function ctxFor(r,protectedFile){
 const S=read(r,'oynanis/07b_skills.js'),X=read(r,'x/40_dyz.js'),D=read(r,'oynanis/07d_extra.js');
 let seed=59681;const cnt={hypot:0,assign:0,rng:0},calls=[],tasks=[],hits=[];
 const math=Object.create(Math);math.hypot=(...v)=>{cnt.hypot++;return Math.hypot(...v);};math.random=()=>{cnt.rng++;seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const c={Math:math,cnt,Z:{enemies:data(),corpses:[],allies:[],boss:false},P:{x:0,z:0,face:0,cls:'sovalye',load:['base'],orbits:[],lvl:10,combos:0},T:1,QF:1,ST:{maxHp:100},ELS:['phys','fire','cold','light'],
 SKILLS:{base:{}},NET:{on:false},STK17:{e:null},TEX:{rune:1,blood:[1],crack:1},C_FIRE:[1],C_ICE:[1],WHIFF324:{finish:(...v)=>calls.push(['whiff',v[1],v[2]])},TRACE271:{will:()=>false},cue262:{phase:()=>false},BARUT330:{is:()=>false},SPELL282:{breath(){}},ORBIT333:{tick(){}},PA:{emit(){}},
 fwd:()=>[0,1],after:(t,f)=>tasks.push([t,f]),firstSkillImpact07:()=>.15,clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),angDiff:(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),tpos:t=>[t?.x||0,t?.z||0],qn:()=>0,
 sfx:k=>calls.push(['sfx',k]),shake(){},hitstop(){},rumble(){},feel:()=>1,T16:(tr,en)=>tr,breakAt:(...v)=>calls.push(['break',...v]),ringFx(){},frostBurst(){},fireBurst(){},decal(){},blood(){},flashFx(){},impactDecal(){},addLight(){},smoke(){},sparks(){},mesh(){},mkMat(){},addFx(){},calcStats(){},buff(){},aggro:e=>{e.aggro=true;calls.push(['aggro',e.id]);},spawnDebris(){},killEnemy:e=>{e.dead=true;calls.push(['kill',e.id]);},dmgNum(){},chainFrom(){},spawnProj(){},tele:o=>{c.tele0=o;return o;},hazard(){},msg:s=>calls.push(['msg',s]),hexArr:()=>[],
 THREE:{Group:class{constructor(){this.position={set(){}};}},CylinderGeometry:class{}},FXG:{},performance:{now:()=>c.now},now:10000,
 DYZ40:{on:true,stamp:null,AGI:{flank:1}},XTICK:[],melee40:()=>true,scene:{add(){},remove(){}},
 losClear:()=>true,blocked:(x,z)=>Math.abs(x)>1.5,cellAt:()=>1,realFloor:()=>true,isPuppet:()=>false,DUEL586:{current:()=>null},
 chance:p=>math.random()<p,R:(a,b)=>a+(b-a)*math.random(),pick:l=>l[Math.floor(math.random()*l.length)],
 dist:(ax,az,bx,bz)=>math.hypot(ax-bx,az-bz),
 dealHit:(e,s,m,o)=>{const amount=(10+Math.floor(math.random()*10))*m;e.hp-=amount;hits.push([e.id,amount,o.noLuck,o.kb]);if(e.hp<=0)e.dead=true;return amount;}
 };
 vm.createContext(c);
 vm.runInContext('const oldAssign=Object.assign;Object.assign=function(){cnt.assign++;return oldAssign.apply(Object,arguments)};',c);
 vm.runInContext(section(S,'const ELFX=','function circleAt'),c);
 // Avoid rendering, retain actual target loops/cooldown effects and RNG calls.
 vm.runInContext('arcFx=()=>{};elBurst=()=>{};',c);
 vm.runInContext(section(S,'function nearestEnemy(','function updateAllies('),c);
 vm.runInContext(section(S,'function updateOrbits(','/* ---------- gore'),c);
 vm.runInContext(section(X,'XTICK.push(()=>{if(!DYZ40.on||!P||!P.act','/* ================= Minyon'),c);
 vm.runInContext(section(X,'function mTarget40(','function minion40('),c);
 vm.runInContext(section(D,'const COMBO=','for(const k in SKILLS)'),c);
 vm.runInContext('comboPop=n=>msg(n);',c);
 const ug=section(D,' goktasi:{',' altin3:');vm.runInContext('const UGProbe={'+ug+'};',c);
 if(protectedFile){const H=fs.readFileSync(protectedFile,'utf8');
  vm.runInContext(section(H,'function hitArea(x,z,r,s,mult,o)','function arcFx'),c);
  vm.runInContext(section(H,'function corridorShove13(','const ARCH={'),c);
  vm.runInContext(section(H,'function nearestEnemy(x,z,r)','function updateAllies'),c);
  vm.runInContext(section(H,'function mTarget40(','function minion40('),c);
 }
 const flush=()=>{while(tasks.length){const [,fn]=tasks.shift();fn();}};
 const result=()=>clean({cnt,hits,calls,enemy:c.Z.enemies.map(e=>[e.id,e.hp,e.dead,e.ail,e.dgT40,e.dgx40,e.dgz40,e.dg40]),corpse:c.Z.corpses.map(e=>e.id),P:[c.P.shield,c.P.shieldT,c.P.ugk,c.P.combos],orbit:c.P.orbits.map(o=>[o.ang,o.t,[...o.cd].map(([e,v])=>[e.id,v])])});
 return {c,result,flush,hits,cnt,calls};
}
const makeSkill=(p={},el='phys')=>({key:'s_test',p,sk:{key:'s_test',el,tags:['attack','area']},area:1,dur:1,proj:1,combo:0,pk:{phys:30,fire:20,cold:10,light:12}});
function digest(x){return crypto.createHash('sha256').update(JSON.stringify(x,(k,v)=>typeof v==='number'&&Number.isFinite(v)&&!Number.isInteger(v)?Number(v.toFixed(10)):v)).digest('hex');}
function compare(name,work,opts={}){
 const B=ctxFor(root,opts.candidateProtected),bv=work(B),br=B.result(),bc=br.cnt;delete br.cnt;
 const hash=digest([br,clean(bv??null),bc]);
 if(base){
  const A=ctxFor(base,opts.baseProtected),av=work(A),ar=A.result(),ac=ar.cnt;delete ar.cnt;
  assert.deepEqual(br,ar,name+' hit order/state parity');assert.deepEqual(clean(bv??null),clean(av??null),name+' return parity');assert.equal(bc.rng,ac.rng,name+' RNG parity');
  if(opts.existing)assert.equal(bc.hypot,ac.hypot,name+' existing protected parity');
  else if(opts.assign)assert.ok(bc.assign<ac.assign,name+' fewer object copies');
  else assert.ok(bc.hypot<ac.hypot,name+' fewer hypot');
  measure[name]={hypot:[ac.hypot,bc.hypot],assign:[ac.assign,bc.assign],rng:[ac.rng,bc.rng],hits:ar.hits.length,hash};
 }else{
  assert.equal(hash,expected[name],name+' fixed prior-parity reference');
  measure[name]={hypot:bc.hypot,assign:bc.assign,rng:bc.rng,hits:br.hits.length};
 }
}
// 1. Exact radial hit set (near/far, edges, dead, mutable list snapshot).
compare('hitArea',f=>{
 const {c}=f;const old=c.dealHit;let first=true;c.dealHit=(...v)=>{if(first){first=false;c.Z.enemies.push({id:999,x:0,z:0,r:.5,hp:100,ail:{}});}return old(...v);};
 const n=vm.runInContext('hitArea(0,0,3,s47,1,{kb:4})',Object.assign(c,{s47:makeSkill()}));assert.ok(!f.hits.some(h=>h[0]===999));return n;
});
// 2. Arc/3. Cone: angular boundaries, same hit order and damage.
compare('arc',f=>{f.c.s47=makeSkill({r:3,arc:Math.PI*.75,hits:1});vm.runInContext('ARCH.arc(s47)',f.c);f.flush();});
compare('cone',f=>{f.c.s47=makeSkill({r:3,arc:Math.PI*.75},'cold');vm.runInContext('ARCH.cone(s47)',f.c);f.flush();});
// 4. Status skills (actual bell onRes, curse, shout, ice armour).
compare('status',f=>{const {c}=f;for(const [key,p]of [['ground',{bell:true,self:true,r:3,delay:.4}],['curse',{r:3,dur:4,slow:1}],['buff',{key:'nara',dur:3,r:3}],['buff',{key:'buzk',r:3}]]){c.s47=makeSkill(p,'cold');c.target47={x:0,z:0};vm.runInContext('ARCH.'+key+'(s47,target47)',c);if(key==='ground')c.tele0.onRes();}});
// 5. Corpse selection order incl equal distances and actual blast hit order.
compare('corpse',f=>{const {c}=f;c.Z.corpses=c.Z.enemies.map(e=>({id:e.id,x:e.x,z:e.z,max:e.max,col:1}));c.s47=makeSkill({n:4,r:2.5});c.target47={x:0,z:0};vm.runInContext('ARCH.corpse(s47,target47)',c);f.flush();});
// 6. Active rotating orbit meshes, cooldown/damage/RNG traces over 120 native steps.
compare('orbits',f=>{const {c}=f;c.P.orbits=[{s:makeSkill({},'cold'),t:30,n:8,r:2.5,kind:'bolt',ang:0,cd:new Map(),meshes:Array.from({length:8},()=>({position:{set(){}},rotation:{}}))}];for(let i=0;i<120;i++){c.T=1+i/60;c.updateOrbits(1/60);}});
// 7. Existing AI dodge chance only for exact original eligible radius, same RNG and vector.
compare('dodge',f=>{const {c}=f;c.P.act='swing';c.Z.enemies[4].x=0;c.Z.enemies[4].z=3.2;c.Z.enemies[4].act=null;for(let i=1;i<=10;i++){c.P.actStamp=i;c.now+=3100;c.XTICK[0]();}});
// 8. Actual combo area/status and delayed rare meteor selector.
compare('combo-effects',f=>{const {c}=f;c.s47=makeSkill();vm.runInContext('for(const i of [0,1,4,8])COMBO[i].go(s47,0,0);P.ugk=16;uS=()=>s47;UGProbe.goktasi.tick(.016)',Object.assign(c,{uS:()=>c.s47}));if(c.tele0)c.tele0.onRes();});
// 9. Actual combo predicate dispatch object copies: no matching combo uses ten predicates, same result.
compare('combo-copy',f=>{const {c}=f;c.a47={key:'a',el:'cold',a:'line',tags:['attack']};c.b47={key:'b',el:'cold',a:'line',tags:['attack']};c.s47=makeSkill();for(let i=0;i<50;i++){c.now+=10;vm.runInContext('comboCheck(a47,s47,null);comboCheck(b47,s47,null)',c);}}, {assign:true});
// Actual matching combo dispatch: the first predicate must still schedule and execute the same attack.
compare('combo-dispatch',f=>{const {c}=f;c.a47={key:'a',el:'fire',a:'ground',tags:['spell','area']};c.b47={key:'b',el:'cold',a:'line',tags:['attack']};c.s47=makeSkill();for(let i=0;i<8;i++){c.now+=20;vm.runInContext('comboCheck(a47,s47,null);comboCheck(b47,s47,null)',c);f.flush();}assert.equal(c.P.combos,8);});
// Numerical boundary probes incl malformed values: helper never excludes legacy true results.
const E=ctxFor(root),edge=[[0,0,0,0,0],[3,0,0,0,3],[3-Number.EPSILON*2,0,0,0,3],[3+Number.EPSILON*2,0,0,0,3],[1,1,0,0,Math.SQRT2],[NaN,0,0,0,3],[Infinity,0,0,0,Infinity],[0,0,0,0,-1],[1e154,1e154,0,0,1.5e154]];
for(const v of edge)assert.equal(E.c.inRadius07b(...v),Math.hypot(v[0]-v[2],v[1]-v[3])<v[4]);
if(process.argv[3]&&process.argv[4]){
 const opt={candidateProtected:process.argv[3],baseProtected:process.argv[4]};
 compare('protected-frost-area',f=>{const {c}=f;c.s47=makeSkill({},'cold');c.mark47={close:0};const n=vm.runInContext('hitArea(0,0,3,s47,1,{ashBuz004:mark47})',c);return[n,c.mark47.close];},opt);
 compare('protected-corridor',f=>{const {c}=f;c.P.rig={wm10:'sword'};c.P.actSk=c.SKILLS.s_yarma={};c.s47={sk:c.SKILLS.s_yarma,p:{hits:1},wt498:'sword',wk498:2,combo:2};
  c.pool47=c.Z.enemies.slice(12).map(e=>({...e,x:e.x+100,z:e.z+100}));c.pool47.push({id:888,x:0,z:1.6,r:.5,rar:0});const r=vm.runInContext('corridorShove13(s47,0,1,3,2,pool47)',c);assert.ok(r);return[r.e.id,r.v];},opt);
 compare('existing-protected-nearest',f=>{const {c}=f;return c.nearestEnemy(0,0,9)?.id;},{...opt,existing:true});
 compare('existing-protected-minion',f=>{const {c}=f;return c.mTarget40({x:1,z:2},new Map())?.id;},{...opt,existing:true});
}
console.log(JSON.stringify(measure,null,2));
