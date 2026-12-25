const assert=require('node:assert/strict'), vm=require('node:vm'),fs=require('fs');
const source=fs.readFileSync(process.argv[2]||require('node:path').join(__dirname,'../../src/js/paket/60_final.js'),'utf8').split('const AIMO=')[1].split('function aimShow')[0];
const cases=[];
function harness({klass='cadi',weapon='staff',busy=0,allow=true}={}){
 const shots=[], listeners={},btns={},make=()=>({style:{},classList:{add(){},remove(){},toggle(){}},setPointerCapture(){},
 getBoundingClientRect(){return {left:520,top:220,width:50,height:50}},addEventListener(n,f){this[n]=f}});
 for(let i=0;i<5;i++)btns['s'+i]=make();
 const add=(n,f)=>listeners[n]=f;
 const ctx={time:1000,P:{cls:klass,rig:{wm10:weapon},load:klass==='cadi'?['c_kivilcim','c_atestopu','c_buzhalka']:['s_yarma'],
 actStamp:0,busy,cds:{},ail:{}},INP:{},Z:{kind:'dungeon'},MODE:'play',PANEL:null,ST:{area:1},ARCH_RANGE:{proj:12},
 SKILLS:{c_kivilcim:{a:'proj'},c_atestopu:{a:'proj'},c_buzhalka:{a:'circle'},s_yarma:{a:'arc'}},innerWidth:640,innerHeight:360,
 document:{getElementById:id=>btns[id],addEventListener:add,hidden:false},addEventListener:add,renderer:{domElement:{addEventListener:add}},
 XTICK:[],THREE:{Raycaster:class{},Plane:class{},Vector2:class{},Vector3:class{}},clearTimeout(){},setTimeout(){},
 auInit(){},sfx(){},allow,console};
 ctx.performance={now:()=>ctx.time};
 ctx.useSkill=i=>{if(!ctx.allow)return false;ctx.P.actStamp++;shots.push([i,ctx.time]);return true};
 vm.createContext(ctx);vm.runInContext('const AIMO='+source+';globalThis.aim=AIM311;',ctx);
 const evt=(type,id=7)=>({pointerId:id,type,pointerType:'touch',clientX:545,clientY:245,stopImmediatePropagation(){},preventDefault(){}});
 return {ctx,shots,aim:ctx.aim,press:i=>btns['s'+i].pointerdown(evt('pointerdown')),release:()=>listeners.pointerup(evt('pointerup')),
 cancel:()=>listeners.pointercancel(evt('pointercancel')),tick:t=>{ctx.time=t;ctx.aim.tick()},blur:()=>listeners.blur()};
}
for(const [i,key] of [[0,'c_kivilcim']]){
 const h=harness();h.press(i);assert.deepEqual(h.shots,[[i,1000]]);h.tick(1100);assert.equal(h.shots.length,1);
 h.tick(1500);assert.equal(h.shots.length,2);assert(h.aim.staffShotStage(key)>.5);
 h.ctx.P.busy=1;h.tick(1990);assert.equal(h.shots.length,2);assert.equal(h.aim.staffCast().charge,1);
 h.ctx.P.busy=0;h.tick(2000);assert.equal(h.shots.length,3);assert.equal(h.aim.staffShotStage(key),1);assert.equal(h.aim.staffCast().charge,0);
 h.release();assert.equal(h.aim.staffCast(),null);assert.equal(h.aim.staffShotStage(key),1);h.tick(3100);
 assert.equal(h.shots.length,3);h.ctx.P.actStamp++;assert.equal(h.aim.staffShotStage(key),0);
 cases.push(key+' immediate hold ramp pause release');
}
{const h=harness({busy:1});h.press(0);h.release();assert.equal(h.shots.length,0);h.ctx.P.busy=0;h.tick(1250);assert.equal(h.shots.length,1);cases.push('busy tap fallback');}
{const h=harness({allow:false});h.press(0);h.tick(1120);assert.equal(h.shots.length,0);h.ctx.allow=true;h.tick(1150);assert.equal(h.shots.length,1);h.cancel();h.tick(3000);assert.equal(h.shots.length,1);assert.equal(h.aim.staffCast(),null);cases.push('resource refusal/cancel');}
// 999: şarjlı Ateş Topu. Dokunuş kibrit, uzun basış bırakınca tek atış, iptal hiçbiri.
function sarj(o){const h=harness(o),x=h.ctx,L=[];Object.assign(x,{CHGSK10:{c_atestopu:1},MES999:{AK:true,ESIK:.22,kibrit:()=>L.push('kibrit')},CHG10:{on:false,q:null,t:0},
 chgStart10:(i,q)=>{x.CHG10.on=true;x.CHG10.q=q;x.CHG10.t=0;L.push('basla');},chgEnd10:()=>{x.CHG10.on=false;x.CHG10.q=null;},chgFire10:()=>{x.chgEnd10();L.push('at');return true;},
 chgRelease10:()=>{if(x.CHG10.t<.22){x.chgEnd10();L.push('kibrit');return false;}return x.chgFire10();}});h.L=L;return h;}
{const h=sarj();h.press(1);h.release();assert.deepEqual(h.L,['basla','kibrit']);assert.equal(h.shots.length,0);cases.push('charge tap lights a match');}
{const h=sarj();h.press(1);h.ctx.CHG10.t=.9;h.tick(1900);h.release();h.tick(2500);assert.deepEqual(h.L,['basla','at']);assert.equal(h.shots.length,0);cases.push('charge hold throws once on release');}
{const h=sarj({busy:1});h.press(1);assert.deepEqual(h.L,[]);h.ctx.P.busy=0;h.tick(1300);h.ctx.CHG10.t=.5;h.release();assert.deepEqual(h.L,['basla','at']);cases.push('charge waits for recovery');}
{const h=sarj();h.press(1);h.ctx.CHG10.t=.5;h.cancel();assert.deepEqual(h.L,['basla']);cases.push('cancelled charge never throws');}
{const h=harness();h.press(0);h.blur();h.tick(1500);assert.equal(h.shots.length,1);assert.equal(h.aim.staffCast(),null);cases.push('blur releases hold');}
for(const o of [{klass:'sovalye',i:0},{i:2},{weapon:'sword',i:0}]){
 const h=harness(o);h.press(o.i);assert.equal(h.shots.length,0);h.release();assert.equal(h.shots.length,1);assert.equal(h.aim.staffCast(),null);
 cases.push('unchanged ordinary control');
}
console.log(cases.length+' flows passed: '+cases.join('; '));
