const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require.resolve('./frame-budget.js'),'utf8');
const patch=fs.readFileSync(require.resolve('./patch-game.mjs'),'utf8');
const [[timer,fast]]=JSON.parse(patch.match(/const ashCooldownRules=(\[[^\n]+\]);/)[1]);
if(!process.argv[2]){
 const raw=fs.readFileSync(require('node:path').resolve(__dirname,'../../../index.html'),'utf8');
 assert.equal(raw.split(timer).length,2,'real HUD timer appears exactly once');
}
const env=vm.createContext({count:0});
vm.runInContext("const saveFixed=Number.prototype.toFixed;Number.prototype.toFixed=function(n){count++;return saveFixed.call(this,n);};\n"+source,env);
const oldMask=(f,dash)=>{
 if(!(f>0))return 'none';
 const n=(f*360).toFixed(0);
 return dash?'conic-gradient(rgba(0,0,0,.66) '+n+'deg,transparent 0)':'conic-gradient(from 0deg,rgba(255,200,120,.0) 0,rgba(0,0,0,.72) 0 '+n+'deg,transparent 0)';
};
const oldTimer=new Function('cd','return '+timer);
const newTimer=vm.runInContext('(cd)=>'+fast,env),newMask=vm.runInContext('ashHudMask',env);
let compared=0,oldCount=0;
const trial=(cd,f,dash)=>{
 assert.equal(newMask(f,dash),oldMask(f,dash));
 assert.equal(newTimer(cd),oldTimer(cd));compared++;
 if(f>0)oldCount++;if(cd>0&&cd<3)oldCount++;
};
for(let frame=0;frame<1200;frame++){
 const t=(frame%240)/60;
 for(let slot=0;slot<5;slot++){
  const base=0.9+slot*0.64,d=(t+slot*.035)%(base+0.6);
  const cd=Math.max(0,base-d);trial(cd,cd/base,false);
 }
 const dashCd=Math.max(0,.6-(t%.82));trial(dashCd,dashCd/.6,true);
}
const measured=env.count,oldMeasured=oldCount,sampleCases=compared;
for(let i=0;i<=361;i++)for(const e of [-1e-13,0,1e-13]){
 const f=(i+.5+e)/360;trial((i%31)/10+e,f,true);trial((i%31)/10+e,f,false);
}
for(const x of [NaN,-0,0,Infinity,-Infinity,-1,Number.MIN_VALUE,1e27,Number.MAX_VALUE,3-1e-12,3,1,1.00001])trial(x,x,true);
assert.ok(measured<oldMeasured*.15);
console.log('Cooldown HUD:',sampleCases,'frame/slot pairs, total',compared,'including boundaries; exact timer value and gradients. Numeric formatting',oldMeasured,'→',measured);

