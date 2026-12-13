const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const sk={},z={kind:'dungeon'},p={cls:'dansci'},fxl=[];
const c=vm.createContext({MODE:'play',Z:z,P:p,SKILLS:{y_ayna:sk},SET:{},KOR182:{reduce:{matches:false}},fxl,
 unit180:x=>Math.min(1,Math.max(0,x)),ease180:x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x))});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/332_ayna_yansima.js'),'utf8')+';globalThis.x=ADIM332;',c);
assert.equal(c.x.pick({sk}),true);
for(const s of [undefined,{sk:{}},{sk,cosm:1}])assert.equal(c.x.pick(s),false);
c.KOR182.reduce.matches=true;assert.equal(c.x.pick({sk}),false);c.KOR182.reduce.matches=false;
c.SET.nf12=true;assert.equal(c.x.pick({sk}),false);c.SET.nf12=false;
fxl.length=58;assert.equal(c.x.pick({sk}),false);fxl.length=0;
assert.doesNotThrow(()=>c.x.draw({sk},1,2,1.1,2.1));
const a=[],b=[],u=[];
c.x.profile(0,false,a);c.x.profile(0,true,b);c.x.profile(.4,true,u);
assert.ok(a[0]>.9&&b[0]<.25&&a[2]>.4&&b[2]<.1&&u[0]>.77&&u[2]>.43);
for(let i=0;i<51;i++){
 c.x.profile(i/50,false,a);c.x.profile(i/50,true,b);
 assert.ok([...a,...b].every(Number.isFinite)&&a[2]>=0&&a[2]<=.43&&b[2]>=0&&b[2]<=.46);
}
assert.equal(a[2],0);assert.equal(b[2],0);
console.log('332: restrained opposite silhouettes, limited opacity, effects/accessibility gating, no short-distance flash');
