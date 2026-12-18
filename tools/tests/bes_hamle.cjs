const assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path'), vm=require('node:vm');
const names=['262_beceri_poz_baglari.js','263_menzilli_beceri_pozlari.js'];
const now=path.resolve(__dirname,'../../src/js/x');
function clips(root){
 const skills=new Proxy({}, {get(o,k){return o[k]??=(Object.create(null));}}),e={SKILLS:skills,ANIMS:{}};
 vm.runInNewContext(names.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n')+'\nthis.clips=SKILLPOSE279.get();',e);
 return JSON.parse(JSON.stringify(e.clips));
}
const current=clips(now), previous=process.argv[2]?clips(process.argv[2]):null;
const ids=['s_nara','s_deprem','s_alev','c_zincir','c_buzmizrak'];
for(const [cls,gear] of Object.entries(current)){
 for(const [id,q] of Object.entries(gear)){
  if(previous){
   const p=previous[cls][id];
   if(!ids.includes(id)){assert.deepEqual(q,p);continue;}
   assert.equal(q.mode,'pose');
   assert.equal(q.cue,p.cue);
   assert.deepEqual(q.keys.map(x=>x[0]),p.keys.map(x=>x[0]));
   assert.deepEqual(q.keys.filter(x=>x[0]===0||x[0]===q.cue||x[0]===1),p.keys.filter(x=>x[0]===0||x[0]===q.cue||x[0]===1));
   assert.notDeepEqual(q,p);
  }
 }
}
for(const id of ids){
 const q=current[id.startsWith('s_')?'sovalye':'cadi'][id];
 assert(q.keys.some(([t])=>t===q.cue));
 assert.equal(q.mode,'pose');
 assert(q.keys.every(([,j])=>Object.values(j).every(Number.isFinite)));
}
console.log('5 different pose sequences; same opening, contact, guard, key times and all other clips');
