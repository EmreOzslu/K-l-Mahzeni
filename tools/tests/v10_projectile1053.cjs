/* Native 07 projectile/dealHit/killEnemy + real 90_flow10/739/456/493/773/870 kill wrappers.
   Frozen original projectile source permits standalone A/B; actual damage code read from checkout. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.env.V10_ROOT||path.resolve(__dirname,'../..'),source=process.env.V10_SOURCE||root,base=process.env.V10_BASE;
const read=(r,p)=>fs.readFileSync(path.join(r,p),'utf8'),combat='src/js/oynanis/07_combat.js',get=p=>read(root,p);
const span=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);assert(i>=0&&j>i,a);return s.slice(i,j);};
const old="function spawnProj(o){netEmitFX('proj',o);o.m=prjMesh(o.kind);if(o.big)o.m.scale.setScalar(1.4);o.m.position.set(o.x,o.y||1,o.z);o.m.rotation.y=o.ang;o.vx=Math.sin(o.ang)*o.spd;o.vz=Math.cos(o.ang)*o.spd;o.hit=o.hit||new Set();o.tr=0;scene.add(o.m);SPELL282.trail(o);PROJ.push(o);return o;}\nfunction killProj(i){const p=PROJ[i];scene.remove(p.m);p.m.traverse(m=>m.material&&m.material.dispose());PROJ.splice(i,1);}\nfunction updateProj(dt){for(let i=PROJ.length-1;i>=0;i--){const p=PROJ[i];p.x+=p.vx*dt;p.z+=p.vz*dt;p.life-=dt;p.m.position.set(p.x,p.y||1,p.z);SPELL282.track(p,dt);p.tr-=dt;\n  if(p.tr<=0){p.tr=.03/QF;if(p.kind==='fireball'||p.kind==='ember'){PA.emit(p.x,p.y,p.z,R(-.3,.3),R(0,.5),R(-.3,.3),R(.2,.4),p.kind==='ember'?.12:p.fire282?.085:.3,pick(C_FIRE),-.5,2,-.3);}\n   else if(p.kind==='spear'||p.kind==='arrowbig'||p.kind==='bone')PA.emit(p.x,p.y,p.z,0,0,0,.2,.12,[.9,.88,.8],0,0,0);\n   else if(p.kind==='sword'){p.m.rotation.x+=.6;PA.emit(p.x,p.y,p.z,0,.3,0,.3,.25,pick(C_FIRE),0,0,0);}\n   else if(p.kind==='arrowf')PA.emit(p.x,p.y,p.z,0,.2,0,.25,.18,pick(C_FIRE),0,0,0);else if(p.kind==='arrowi'||p.kind==='ice')PA.emit(p.x,p.y,p.z,0,0,0,.3,.14,pick(C_ICE),0,0,0);\n   else if(p.kind==='bolt')PA.emit(p.x+R(-.1,.1),p.y+R(-.1,.1),p.z+R(-.1,.1),0,0,0,.18,.16,pick(C_LIT),0,0,0);else if(p.m.userData.c)PA.emit(p.x,p.y,p.z,R(-.2,.2),R(-.2,.2),R(-.2,.2),.3,.15,p.m.userData.c,0,1,0);}\n  if(p.own==='p'){if(p.light)DL.length<4&&0;\n   let hitE=null;for(const e of Z.enemies){if(e.dead||p.hit.has(e))continue;const rr=e.r+p.r,dx=e.x-p.x,dz=e.z-p.z;if(rr>0&&Math.abs(dx)<rr&&Math.abs(dz)<rr&&dx*dx+dz*dz<rr*rr){hitE=e;break;}}\n   if(hitE){p.hit.add(hitE);if(p.expl||p.kind==='ember'){explode(p,hitE);if(p.bounce>0)bounceProj(p,hitE);else{killProj(i);}continue;}\n    dealHit(hitE,p.s,p.mult||1,{fx:p.x-p.vx,fz:p.z-p.vz,kb:3,cue262:true,arrow281:p.kind});sparks(p.x,p.y,p.z,[[1,1,.9]],5,3,.3,.08);\n    if(p.own==='p'&&ST.explAll&&!p.expl&&p.s){fireBurst(p.x,.8,p.z,.7);for(const o of Z.enemies)if(!o.dead&&o!==hitE&&dist(o.x,o.z,p.x,p.z)<1.6)dealHit(o,p.s,.35*(p.mult||1),{fx:p.x,fz:p.z,kb:2});}\n    if(p.pierce>0){p.pierce--;continue;}if(p.bounce>0){bounceProj(p,hitE);continue;}killProj(i);continue;}\n   if(hitBreakable(p.x,p.z,.4)&&!p.pierce){FOLEY281.wall(p);if(p.expl)explode(p,null);killProj(i);continue;}\n   const wall=projWall(p.x,p.z);if(wall||p.life<=0){if(wall)FOLEY281.wall(p);if(p.expl||p.kind==='ember')explode(p,null);else sparks(p.x,p.y,p.z,[[.9,.85,.7]],5,2,.3,.06);killProj(i);continue;}}\n  else{if(dist(P.x,P.z,p.x,p.z)<.42+p.r){enemyHitPlayer(p.src,p.dmg,p.el,'proj');sparks(p.x,p.y,p.z,p.m.userData.c?[p.m.userData.c]:[[1,.9,.7]],8,3,.3,.1);killProj(i);continue;}\n   if(projWall(p.x,p.z)||p.life<=0){killProj(i);continue;}}}}\nfunction bounceProj(p,from){let best=null,bd=7;for(const e of Z.enemies){if(e.dead||p.hit.has(e))continue;const d=dist(e.x,e.z,from.x,from.z);if(d<bd){bd=d;best=e;}}\n if(!best){p.bounce=0;return;}p.bounce--;const a=Math.atan2(best.x-p.x,best.z-p.z);p.ang=a;p.vx=Math.sin(a)*p.spd;p.vz=Math.cos(a)*p.spd;p.life=Math.max(p.life,1);}\nfunction explode(p,direct){const ex=p.expl||p.s.p&&p.s.p.expl||1.55;const r=(p.kind==='ember'?.8:ex)*Math.sqrt(p.s.area);fireBurst(p.x,.7,p.z,p.kind==='ember'?.4:r/1.55);if(!FOLEY281.blast(p,p.s.sk.el))sfx(p.kind==='ember'?'fire':'boom');\n if(p.kind!=='ember'){impactDecal(TEX.scorch,p.x,p.z,r*1.6,0xffffff,.8,18);addLight(p.x,1.2,p.z,0xff8030,3,.25);shake(.08);}\n for(const e of Z.enemies.slice())if(!e.dead&&dist(e.x,e.z,p.x,p.z)<r+e.r)dealHit(e,p.s,(p.mult||1)*(p.kind==='ember'?.4:1),{fx:p.x,fz:p.z,kb:3,noLuck:e!==direct,cue262:e===direct,arrow281:e===direct?p.kind:null});\n breakAt(p.x,p.z,r);\n if(p.kind==='fireball'&&ST.asp.kivilcim){for(let k=0;k<ST.asp.kivilcim;k++)spawnProj({kind:'ember',x:p.x,z:p.z,y:.8,ang:R(0,6.28),spd:R(6,9),life:.5,own:'p',s:p.s,r:.2,pierce:0,bounce:0});}}\n";
const current=read(source,combat),projectiles=s=>span(s,'function spawnProj(','/* ---------- player skills ---------- */');
const hit=span(current,'function dealHit(','function bossDefeated(');
const hazards=span(current,'function updateHaz(','/* ---------- projectiles ---------- */');
const line=(p,a)=>{const s=get(p).split('\n').filter(x=>x.includes(a));assert.equal(s.length,1,a);return s[0];};
const flow=line('src/js/paket/90_flow10.js','const big=e&&!e.dead&&(e.boss||e.lord)');
const hazardFlow=get('src/js/paket/90_flow10.js').split('\n').find(x=>x.includes('const _uh=updateHaz;updateHaz=function()'))||'';
const guard=line('src/js/x/739_oto_oyuncu.js',"if(typeof killProj==='function'");
const yemin=line('src/js/x/493_yemin.js','const _kp=killProj');
const fx773=line('src/js/x/773_beceri_dili.js','const _k=killProj;killProj=function(i){const p=PROJ[i],q=');
const d870=line('src/js/x/870_dikis.js','const _k=killProj;killProj=function(i){const p=PROJ[i],d=');
const fire456=span(get('src/js/x/456_ates_topu.js'),' const kill456=killProj;',' const explode456=explode;');
function fixture(candidate,scenario){
 const log=[],removed=[],damage=[],rng=[];let seed=123456;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;rng.push(seed);return seed/4294967296;},R=(a,b)=>a+(b-a)*rand(),chance=x=>rand()<x;
 const ELS=['phys','fire','cold','light'];const sk={key:'test',pk:{phys:7,fire:0,cold:0,light:0},crit:0,coef:.5,stun:0,frz:0,shk:0,ign:0,area:1,sk:{el:'phys',tags:[],a:'proj'},p:{expl:1.6}};
 const enemy=(id,x,z,hp=100,extra={})=>({id,x,z,hp,max:hp,dead:false,r:.48,rar:0,res:{phys:0,fire:0,cold:0,light:0},ail:{shock:0,curse:0,vuln:0,stunned:0,frozen:0,ign:0,stunB:0,ignD:0,frz:0},hurt:0,kb:[0,0],d:{xp:5,col:1},xpm:1,...extra});
 const P={x:40,z:40,ifr:0,hp:100,mp:100,es:0,buff:{},flp:[0,0],fl:[1,1],flMax:3,charmCh:[1,1,1],tier:0,kills:0,xp:0,gold:0};
 const Z={kind:'dungeon',floor:47,alvl:47,enemies:[],hazards:[{kind:'fixture',own:'e',x:P.x,z:P.z,r:2,dps:100,age:0,t:4,tick:0}],corpses:[]},ST={vsVuln:0,vsStun:0,vsFrozen:0,vsIgnited:0,critM:2,igniteDur:0,maxHp:100,maxMp:100,asp:{kivilcim:0},explAll:false};
 const no=()=>{},mark=n=>(...a)=>log.push([n,...a.map(x=>x?.id??x)]);
 let id=0,createId=null;const mkMesh=()=>{const m={id:createId||'new'+(++id),position:{set(...a){m.pos=a;}},rotation:{x:0,y:0},scale:{setScalar(v){m.scaleV=v;}},userData:{},traverse(f){f(m);},material:{dispose(){log.push(['dispose',m.id]);}}};createId=null;return m;};
 const context={console,FLW10:{haz:0},PROJ:[],P,Z,ST,ELS,NET:{cosm:false,on:false},QF:1,DL:[],C_FIRE:[[1,0,0]],C_LIT:[[1,1,1]],C_ICE:[[0,1,1]],
  R,chance,pick:a=>a[Math.floor(rand()*a.length)],RI:(a,b)=>Math.floor(R(a,b+1)),clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  scene:{add:m=>log.push(['add',m.id]),remove:m=>{removed.push(m.id);log.push(['remove',m.id]);}},prjMesh:mkMesh,netEmitFX:no,SPELL282:{trail:no,track:p=>log.push(['track',p.m.id])},PA:{emit:mark('trail')},
  FOLEY281:{wall:p=>log.push(['wall',p.m.id]),blast:()=>false,contact:()=>false,block:()=>false},surface265:{blocked:()=>false,armor:()=>false},cue262:{hit:()=>false},TRACE271:{hit:no},EPIC266:{hit:no},DARBE393:{plan:()=>null,hit:no},TEMAS272:{hit:no},
  aggro:no,dmgNum:(x,z,v,el,crit)=>damage.push([x,z,v,el,crit]),sfx:mark('sound'),vSprite:no,vRune:no,camPunch:no,critFlash:no,hitstop:no,rumble:no,shake:no,blood:no,controlLife07:e=>e.max,feel:()=>1,navigator:{},MOBILE:false,
  dropGold:no,deathCry:no,koFx:no,killFX:no,slowmo:no,addStreak:no,xpWisp:no,TIERS:[{xp:1}],gainXp:n=>{context.P.xp+=n;log.push(['xp',n]);},TEX:{blood:[1],scorch:1},decal:no,SURFACE_HAZE276:1,fireBurst:mark('fire'),mOnHit:no,uHit:no,enemyLoot08:e=>{context.P.gold+=2;log.push(['loot',e.id]);},bossDefeated:e=>{context.P.gold+=5;log.push(['boss',e.id]);},uKill:no,addGuardChest:no,
  mOnKill:e=>{log.push(['kill',e.id]);if(scenario==='zone'&&e.id==='exit'){context.Z={kind:'dungeon',floor:48,enemies:[enemy('new-target',0,0)],hazards:[],corpses:[]};context.PROJ.length=0;spawn('new-zone','p',0,0,{life:3});}},
  enemyHitPlayer:(src,d,el,k)=>{context.P.hp-=d;log.push(['hurt',d,el,k]);},sparks:mark('sparks'),hitBreakable:(x,z)=>x>20&&x<21,projWall:(x,z)=>x>29&&x<30,breakAt:mark('break'),impactDecal:no,addLight:no,
  acik710:()=>true,flightBy456:new WeakMap(),clear456:q=>log.push(['clear456',q.id]),Y493:{on:()=>true,plant:(x,z)=>log.push(['plant',x,z])},on:()=>true,birak:q=>log.push(['free773',q.id]),halka:mark('halka'),koy:o=>log.push(['koy',o.tip]),alan:s=>s.area,after:(t,f)=>log.push(['after',t]),TELE:[{}]};
 const C=vm.createContext(context);
 vm.runInContext(hit+hazards+(candidate?projectiles(current):base?projectiles(read(base,combat)):old)+'\n'+hazardFlow+'\n'+flow+'\n'+fire456+'\n'+yemin+'\n'+guard+'\n'+fx773+'\n'+d870,C);
 function spawn(name,own,x,z,extra={}){
  createId=name;const p=C.spawnProj({kind:'bolt',own,x,z,y:1,ang:0,spd:0,life:2,r:.3,s:{...sk},dmg:8,el:'cold',pierce:0,bounce:0,...extra});
  p.tr=.001;p.d773={id:name,bitti:false};context.flightBy456.set(p,{id:name});return p;
 }
 function tick(n=1){for(let i=0;i<n;i++)C.updateProj(1/60);}
 let err=null,hazardExpiry=null;
 if(scenario==='ordinary'){
  Z.enemies.push(enemy('direct',0,0),enemy('second',0,2),enemy('blast',5,0),enemy('weak',5,.8,2),enemy('pierce',10,0),enemy('bounce',15,0),enemy('dest',15,3));
  ST.asp.kivilcim=2;
  spawn('direct','p',0,0,{s:{...sk,y493P:'k'}});spawn('pierce','p',10,0,{pierce:2});spawn('bounce','p',15,0,{bounce:2});spawn('fire','p',5,0,{kind:'fireball',expl:1.6});spawn('wall','p',29.5,0);spawn('prop','p',20.5,0);spawn('expiry','p',25,0,{life:.001});spawn('enemy','e',40,40);
  tick(3);
 }else if(scenario==='boss'||scenario==='wrong'||scenario==='lord'){
  Z.enemies.push(enemy('Morwe',0,0,1,scenario==='lord'?{lord:true}:{boss:true}));spawn('enemy-one','e',5,0);if(scenario!=='wrong')spawn('enemy-two','e',6,0);
  spawn('hitting-player','p',0,0);if(scenario==='wrong')spawn('other-player','p',25,0);
  try{tick()}catch(e){err=String(e);}
  if(scenario==='lord'){const hp=P.hp;hazardExpiry={marked:Z.hazards.map(h=>[h.t,h.tick])};C.updateHaz(1/60);hazardExpiry.noDamage=P.hp===hp;}
 }else if(scenario==='hazard-lord'){
  Z.enemies.push(enemy('Morwe',0,0,1,{lord:true}));Z.hazards.push({kind:'fixture',own:'p',x:0,z:0,r:2,s:{...sk},mult:4,age:0,t:4,tick:0});
  const hp=P.hp;try{C.updateHaz(1/60)}catch(e){err=String(e)};hazardExpiry={noDamage:P.hp===hp,flagCleared:!context.FLW10.haz};
 }else if(scenario==='zone'){
  Z.enemies.push(enemy('exit',0,0,1),enemy('old-target',.6,0,100));spawn('old-other','p',20,0);
  spawn('old-explosion','p',0,0,{kind:'fireball',expl:1.6});ST.asp.kivilcim=2;
  try{tick()}catch(e){err=String(e);}
 }else if(scenario==='append'){
  Z.enemies.push(enemy('weak',0,0,1,{lord:true}));ST.asp.kivilcim=2;spawn('e','e',5,0);spawn('fire','p',0,0,{kind:'fireball',expl:1.6});tick();
 }else if(scenario==='removed'){
  const p=spawn('enemy-removes-self','e',40,40);context.enemyHitPlayer=(src,d)=>{context.P.hp-=d;C.killProj(context.PROJ.indexOf(p));};spawn('other','p',25,0);tick();
 }else if(scenario==='recovery'){
  spawn('one','p',25,0);const track=context.SPELL282.track;context.SPELL282.track=()=>{throw Error('fixture')};try{tick()}catch(e){err=String(e)}context.SPELL282.track=track;tick();assert.equal(vm.runInContext('PROJSTEP07.length',C),0);
 }
 const out={err,hazardExpiry,removed,damage,rng,log,projectiles:context.PROJ.map(p=>({id:p.m.id,life:p.life,x:p.x,z:p.z,pierce:p.pierce,bounce:p.bounce,hit:[...p.hit].map(e=>e.id)})),enemies:Z.enemies.map(e=>[e.id,e.hp,e.dead,e.ail.stunB]),hero:[P.hp,P.kills,P.xp,P.gold,P.ifr],hazards:Z.hazards.length,tele:context.TELE.length};
 if(candidate)assert.equal(vm.runInContext('PROJSTEP07.length',C),0);
 return JSON.parse(JSON.stringify(out));
}
const oldNormal=fixture(false,'ordinary'),newNormal=fixture(true,'ordinary');assert.deepEqual(newNormal,oldNormal);
assert(oldNormal.damage.length>0&&oldNormal.rng.length>0&&oldNormal.hero[1]>0);
const oldBoss=fixture(false,'boss'),newBoss=fixture(true,'boss');assert.match(oldBoss.err,/reading 'x'/);assert.equal(newBoss.err,null);assert.deepEqual(newBoss.removed,['enemy-two','enemy-one','hitting-player']);assert.deepEqual(newBoss.projectiles,[]);
assert.deepEqual(newBoss.hero,oldBoss.hero);assert.deepEqual(newBoss.damage,oldBoss.damage);assert.deepEqual(newBoss.rng,oldBoss.rng);assert.deepEqual(newBoss.enemies,oldBoss.enemies);
const wrong=fixture(false,'wrong'),fixed=fixture(true,'wrong');assert.deepEqual(wrong.removed,['enemy-one','other-player']);assert.deepEqual(fixed.removed,['enemy-one','hitting-player']);assert.deepEqual(fixed.projectiles.map(p=>p.id),['other-player']);assert.equal(fixed.projectiles[0].life,2-1/60);assert.deepEqual(fixed.damage,wrong.damage);assert.deepEqual(fixed.hero,wrong.hero);
const lord=fixture(true,'lord');assert.equal(lord.err,null);assert.deepEqual(lord.removed,['enemy-two','enemy-one','hitting-player']);assert.deepEqual(lord.hazardExpiry,{marked:hazardFlow?[]:[[0,9]],noDamage:true});assert.equal(lord.hazards,0);assert.equal(lord.tele,0);
const hazardLord=fixture(true,'hazard-lord');assert.equal(hazardLord.err,null);assert(hazardLord.enemies[0][2]);assert.equal(hazardLord.hazards,0);assert.equal(hazardLord.tele,0);assert.equal(hazardLord.hazardExpiry.noDamage,true);assert.equal(hazardLord.hazardExpiry.flagCleared,true);
const appended=fixture(true,'append');assert.equal(appended.projectiles.length,2);assert(appended.projectiles.every(p=>p.life===.5));assert(!appended.log.some(v=>v[0]==='track'&&/^new/.test(v[1])));
const zone=fixture(true,'zone');assert.equal(zone.err,null);assert.deepEqual(zone.projectiles.map(p=>[p.id,p.life]),[['new-zone',3]]);assert.equal(zone.enemies[1][1],100);assert(!zone.log.some(v=>v[0]==='track'&&v[1]==='new-zone'));
const self=fixture(true,'removed');assert.deepEqual(self.removed,['enemy-removes-self']);assert.deepEqual(self.projectiles.map(p=>p.id),['other']);
const recover=fixture(true,'recovery');assert.match(recover.err,/fixture/);assert.equal(recover.projectiles[0].life,2-1/60-1/60);
console.log(JSON.stringify({ordinary:{damage:oldNormal.damage.length,rng:oldNormal.rng.length,kills:oldNormal.hero[1],events:oldNormal.log.length,exact:true},oldBoss:oldBoss.err,newBoss:newBoss.removed,oldWrong:wrong.removed,newWrong:fixed.removed,lord:true,hazardExpiryNative:true,hazardKillDuringIteration:true,newbornNextFrame:true,zoneIsolation:true,selfRemoval:true,bufferRecovery:true,wrapperHooks:true}));

// The protected deployer replaces exactly the native area-loop needle. Preserve
// P003 direct/falloff, LOS, seen ordering and carry the zone guard into its loop.
(async()=>{
 const helper=await import(require('node:url').pathToFileURL(path.join(source,'ops/cloudflare/account/fireball-center.mjs')).href);
 const patched=helper.patchFireballCenter003(current),ex=span(patched,'function ashFireImpact003(','/* ---------- player skills ---------- */');
 function run(transition){
  const direct={id:'direct',x:0,z:0,r:.2},edge={id:'edge',x:1.3,z:0,r:.2},blocked={id:'blocked',x:.5,z:.3,r:.2},calls=[],Z={enemies:[direct,blocked,edge]};
  const C=vm.createContext({Z,P:{cls:'cadi'},NET:{on:false,cosm:false},ST:{asp:{kivilcim:0}},TEX:{scorch:0},FOLEY281:{blast:()=>true},ashBasicEligible642:()=>true,projWall:()=>false,losClear:(a,b,x,z)=>z===0,dist:(a,b,x,z)=>Math.hypot(a-x,b-z),fireBurst(){},impactDecal(){},addLight(){},shake(){},breakAt(){calls.push('break')},dealHit(e,s,m){calls.push([e.id,m]);if(transition)C.Z={enemies:[]};}});
  vm.runInContext(ex,C);const p={kind:'fireball',own:'p',x:0,z:0,vx:1,vz:0,expl:1.6,s:{key:'c_atestopu',area:1,sk:{el:'fire'}}};C.explode(p,direct);
  assert.deepEqual([...p.ashSplash003].map(e=>e.id),transition?['direct']:['direct','edge']);
  assert.deepEqual(calls,transition?[['direct',1.12]]:[['direct',1.12],['edge',helper.ashFireImpact003(false,1.3,1.6)],'break']);
 }
 run(false);run(true);console.log('Protected P003 exact anchor, direct multiplier/falloff, LOS/seen and zone guard PASS');
})().catch(e=>{console.error(e);process.exitCode=1});
