const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const unit180=x=>Math.max(0,Math.min(1,x));
const ctx={unit180,ease180:x=>{x=unit180(x);return x*x*(3-2*x)}};
const p=path.join(__dirname,'../../src/js/x/264_nihai_beden_pozlari.js');
const u=vm.runInNewContext(fs.readFileSync(p,'utf8')+';ULPOSE280',ctx);
const classes=['sovalye','bekci','avci','arbalet','rahibe','dansci','cadi','rahip'];
const acts=['dash','leap','spin','nova','vortex','chain','rain','blink','lances','meteor'];
let valid=0;
for(const a of acts){
 const classesDiffer=new Set();
 for(const c of classes){
  classesDiffer.add(JSON.stringify(u.mix(c,a,.19,0,false,false)));
  for(const stage of [0,1,2])for(const god of [false,true])for(const path of [false,true]){
   const start=u.mix(c,a,0,stage,god,path),dt=start[6];
   assert(start.slice(0,6).every(x=>x===0));
   assert(u.mix(c,a,dt,stage,god,path).slice(0,6).every(x=>Math.abs(x)<1e-11));
   if(path)assert(dt<=.53);
   for(let k=0;k<121;k++){const q=u.mix(c,a,dt*k/120,stage,god,path);assert(q.every(Number.isFinite)&&q.slice(0,6).every(x=>Math.abs(x)<.85),JSON.stringify({c,a,k,q}));}
   valid++;
  }
 }
 assert.equal(classesDiffer.size,8);
}
console.log(valid,'bounded class/ultimate/path combinations.');
