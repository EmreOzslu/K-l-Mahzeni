const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),unit180=x=>clamp(x,0,1);
const world={clamp,unit180,ease180:x=>{x=unit180(x);return x*x*(3-2*x)}};
const p=path.join(__dirname,'../../src/js/x/261_dogal_postur.js');
const api=vm.runInNewContext(fs.readFileSync(p,'utf8')+';POSTURE277',world);
let caseCount=0;
const signatures=new Set();
for(const c of ['sovalye','bekci','avci','arbalet','rahibe','dansci','cadi','rahip']){
 signatures.add(JSON.stringify(api.accents(c,.64,.33,2,'arc')));
 for(const h of [.04,.1,.25,.33,.42,.58,.76,.95])for(const step of [0,1,2]){
  for(const t of [0,h,1])assert(api.accents(c,t,h,step,'arc').every(x=>Math.abs(x)<1e-12));
  let last;
  for(let i=0;i<=180;i++){
   const out=api.accents(c,i/180,h,step,'arc');
   assert(out.every(x=>Number.isFinite(x)&&Math.abs(x)<1.18));
   if(last)assert(out.every((x,j)=>Math.abs(x-last[j])<(j===5?.56:.13)));last=out;
  }
  caseCount++;
 }
}
assert.equal(signatures.size,8);
assert(api.accents('rahibe',.6,.38,2,'line')[1]<0);
assert(api.accents('arbalet',.5,.38,2,'proj')[0]<0);
assert(api.accents('sovalye',.54,.38,2,'arc')[0]>0);
console.log('8 distinct class signatures;',caseCount,'release-centered timing profiles passed.');
