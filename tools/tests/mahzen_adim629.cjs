const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'../..'),code=fs.readFileSync(path.join(root,'src/js/x/629_mahzen_adim.js'),'utf8');
function play(speed,{zone='dungeon',wall=false,roll=false,mount=false}={}){
 const ctx={Z:{kind:zone},P:{x:0,z:0,moving:0,roll:roll?.3:0,riding:mount},SET:{sound:true},INP:{mv:{x:speed/6,z:0}},steps:[],clock:0};
 vm.createContext(ctx);
 vm.runInContext(`sfx=function(k){steps.push([clock,k,!!SET.s628adim]);};stepSnd7=function(){if(SET.s628adim===false||Z.kind==='town')steps.push([clock,'stone',false]);};
 updatePlayer=function(dt){const old=P.x;P.x+=WALL?0:SPD*dt;P.moving=dt?(P.x-old)/dt:0;sfx(P.riding?'gallop':'step');};`,Object.assign(ctx,{SPD:speed,WALL:wall}));
 vm.runInContext(code,ctx);
 for(let f=1;f<=120;f++){ctx.clock=f/60;ctx.updatePlayer(1/60);ctx.stepSnd7();}
 return {steps:ctx.steps,setting:ctx.SET.s628adim};
}
const slow=play(2),normal=play(6);
const at=x=>x.steps.filter(s=>s[1]==='step').map(s=>s[0]);
assert.equal(at(slow).length,3);
assert.equal(at(normal).length,9);
assert.ok(at(slow)[1]-at(slow)[0]>.73);
assert.ok(at(normal)[1]-at(normal)[0]<.27);
for(const x of [slow,normal]){
 assert.equal(x.setting,undefined);
 assert.equal(x.steps.length,at(x).length*2);
 assert.ok(x.steps.every((s,i)=>s[0]===x.steps[i^1][0]&&s[2]===false));
}
assert.equal(play(6,{wall:true}).steps.length,0);
assert.equal(play(6,{roll:true}).steps.length,0);
assert.ok(play(6,{mount:true}).steps.some(s=>s[1]==='gallop'));
assert.ok(play(6,{zone:'town'}).steps.some(s=>s[1]==='step'));
console.log('Mahzen normal 9 / yavaş 3; katman, duvar, kaçış, binek ve kasaba geçti.');
