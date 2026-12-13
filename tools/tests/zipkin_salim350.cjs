// Exercise actual skill registry and the 304 recovery edits first, then isolate 350.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'../../src/js/',file),'utf8');
const sk={};
for(const [,id,a] of read('oynanis/02b_data.js').matchAll(/\b([abcr]_\w+):\{[^\n]*?a:'([^']+)'/g))sk[id]={a,p:{}};
const p={cls:'arbalet',actSk:sk.b_harpun,act:'xheavy',actDur:.62,actContact07:.1,actContactStamp07:2,actStamp:2,
 rig:{wm10:'xbow'},ail:{}};
const ctx=vm.createContext({P:p,SKILLS:sk,ANIMS:{},CLS17:{on:true},SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},
 MODE:'play',Z:{kind:'dungeon'},clamp:(x,a,b)=>Math.min(b,Math.max(a,x))});
const api=vm.runInContext(['262_beceri_poz_baglari','263_menzilli_beceri_pozlari','304_ref_arbalet']
 .map(k=>read('x/'+k+'.js')).join('\n')+'\n;SKILLPOSE279',ctx);
const before=JSON.parse(JSON.stringify(ctx.ANIMS)),oldRelease=api.release;
const body=api.find(p.cls,p.actSk),id=body.id;
const state=JSON.stringify([sk,p]);
assert.equal(oldRelease(p.cls,p.actSk),true);
vm.runInContext(read('x/350_zipkin_salim.js'),ctx);
assert.equal(JSON.stringify([sk,p]),state);
assert.equal(body,api.find(p.cls,p.actSk));
assert.equal(body.cue,.30);
assert.equal(api.contact(p,body),.1/.62);
for(const [key,keys] of Object.entries(ctx.ANIMS)){
 if(key!==id){assert.equal(JSON.stringify(keys),JSON.stringify(before[key]),key);continue;}
 assert.equal(keys.length,before[key].length);
 const allowed=new Set(['aR','aL','chX','chY','chZ','hd']);
 for(let i=0;i<keys.length;i++){
  const [t,v]=keys[i],[orig,prev]=before[key][i];assert.equal(t,orig);
  for(const [k,field] of Object.entries(v)){
   assert(Number.isFinite(field)&&Math.abs(field)<3.15);
   if(!allowed.has(k)||i===0||i===keys.length-1)assert.equal(field,prev[k],k);
  }
 }
 assert(keys[2][1].chX>0&&keys[3][1].chX>0&&keys[4][1].chX<-.10&&keys[5][1].chX>0);
}
const hold=()=>api.release(p.cls,p.actSk);
assert.equal(hold(),false);
for(const [id,s] of Object.entries(sk)){
 if(id!=='b_harpun')assert.equal(api.release('arbalet',s),oldRelease('arbalet',s),id);
 assert.equal(api.release('avci',s),oldRelease('avci',s),id);
}
for(const [obj,k,v] of [
 [p,'act',null],[p,'act','rollstrike'],[p,'actContactStamp07',1],[p,'actContact07',0],[p,'actDur',.05],
 [p.rig,'wm10','staff'],[p.rig,'roll10',true],[p.rig,'gm',true],[ctx,'MODE','title'],[ctx.Z,'kind','town'],
 [ctx.CLS17,'on',false],[ctx.SET,'motion180',false],[ctx.SET,'nf12',true],[ctx.KOR182.reduce,'matches',true],
 [ctx.CHG10,'on',true],[p.ail,'frozen',1],...['hurt','dead','jump','riding','leap','whirl','roll','dashS'].map(k=>[p,k,1])
]){
 const val=obj[k];obj[k]=v;assert.equal(hold(),true,k);obj[k]=val;
}
assert.equal(hold(),false);
console.log('350 · Zıpkın: skill, 5 beats, timing, guard, unchanged legs, other clips, masks passed');
