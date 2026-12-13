const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'../..');
const scripts=['src/js/x/262_beceri_poz_baglari.js','src/js/x/263_menzilli_beceri_pozlari.js'].filter(p=>fs.existsSync(path.join(root,p)));
const CODE=scripts.map(file=>fs.readFileSync(path.join(root,file),'utf8')).join('\n');
const d=fs.readFileSync(path.join(root,'src/js/oynanis/02b_data.js'),'utf8')+
 fs.readFileSync(path.join(root,'src/js/oynanis/99w_cls10.js'),'utf8');
const skillProps={};
for(const [,key,arch,anim] of d.matchAll(/\b([ascbr]_\w+):\{[^\n]*?a:'([^']+)'[^\n]*?anim:'([^']+)'/g))skillProps[key]={key,a:arch,anim,p:{}};
for(const [,key,arch,anim] of d.matchAll(/\['([mzy]_\w+)','[^']+',\d+,'[^']+','([^']+)'[^\n]*?\},'([^']+)'/g))
 skillProps[key]={key,a:arch,anim,p:{}};
if(skillProps.y_ayna)skillProps.y_ayna.p.blink=true;
if(skillProps.c_isin)skillProps.c_isin.p.blink=true;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),world={SKILLS:skillProps,ANIMS:{},clamp};
const api=vm.runInNewContext(CODE+';SKILLPOSE279',world),list=api.get();
let total=0;const motion={};
for(const [c,bySkill] of Object.entries(list)){
 const rows=Object.values(bySkill);assert(rows.length>=9,c);
 const variants=new Set(),takes=new Set();
 for(const q of rows){
  total++;motion[q.mode]=(motion[q.mode]||0)+1;
  takes.add(q.id);variants.add(JSON.stringify(q.keys.map(([_,p])=>p)));
  assert.equal(api.find(c,skillProps[q.skill]),q);
  assert.equal(api.find('never',skillProps[q.skill]),null);
  assert.equal(world.ANIMS[q.id].cont253,true);
  assert.equal(q.keys[0][0],0);assert.equal(q.keys.at(-1)[0],1);
  assert(q.keys.length>=5);assert(q.keys.some(([t])=>Math.abs(t-q.cue)<.000001));
  for(const t of q.keys)for(const [f,v] of Object.entries(t[1]))if(typeof v==='number')assert(Number.isFinite(v)&&Math.abs(v)<=3.15,q.skill+' '+f);
  assert(api.contact({actDur:.6,actContact07:.24},q)===.4);
  assert(api.contact({actDur:.6,actContact07:0},q)>.07);
 }
 assert.equal(takes.size,rows.length,c);assert.equal(variants.size,rows.length,c);
}
assert.equal(Object.keys(list).length,8);
assert.equal(total,96);
assert.equal(motion.pose,85);assert.equal(motion.dash+motion.leap+motion.whirl,11);
console.log('Registered gameplay poses:',total,'classes:',Object.keys(list).length,JSON.stringify(motion));
