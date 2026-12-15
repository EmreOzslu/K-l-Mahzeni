const assert=require('node:assert/strict'), vm=require('node:vm'),fs=require('fs');
const source=fs.readFileSync(process.argv[2],'utf8').split('const AIMO=')[1].split('function aimShow')[0];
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
for(const [i,key] of [[0,'c_kivilcim'],[1,'c_atestopu']]){
 const h=harness();h.press(i);assert.deepEqual(h.shots,[[i,1000]]);h.tick(1100);assert.equal(h.shots.length,1);
 h.tick(1500);assert.equal(h.shots.length,2);assert(h.aim.staffShotStage(key)>.5);
 h.ctx.P.busy=1;h.tick(1990);assert.equal(h.shots.length,2);assert.equal(h.aim.staffCast().charge,1);
 h.ctx.P.busy=0;h.tick(2000);assert.equal(h.shots.length,3);assert.equal(h.aim.staffShotStage(key),1);assert.equal(h.aim.staffCast().charge,0);
 h.release();assert.equal(h.aim.staffCast(),null);assert.equal(h.aim.staffShotStage(key),1);h.tick(3100);
 assert.equal(h.shots.length,3);h.ctx.P.actStamp++;assert.equal(h.aim.staffShotStage(key),0);
 cases.push(key+' immediate hold ramp pause release');
}
{const h=harness({busy:1});h.press(0);h.release();assert.equal(h.shots.length,0);h.ctx.P.busy=0;h.tick(1250);assert.equal(h.shots.length,1);cases.push('busy tap fallback');}
{const h=harness({allow:false});h.press(1);h.tick(1120);assert.equal(h.shots.length,0);h.ctx.allow=true;h.tick(1150);assert.equal(h.shots.length,1);h.cancel();h.tick(3000);assert.equal(h.shots.length,1);assert.equal(h.aim.staffCast(),null);cases.push('resource refusal/cancel');}
{const h=harness();h.press(0);h.blur();h.tick(1500);assert.equal(h.shots.length,1);assert.equal(h.aim.staffCast(),null);cases.push('blur releases hold');}
for(const o of [{klass:'sovalye',i:0},{i:2},{weapon:'sword',i:0}]){
 const h=harness(o);h.press(o.i);assert.equal(h.shots.length,0);h.release();assert.equal(h.shots.length,1);assert.equal(h.aim.staffCast(),null);
 cases.push('unchanged ordinary control');
}
console.log(cases.length+' flows passed: '+cases.join('; '));
