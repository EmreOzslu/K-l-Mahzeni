/* Original native registry + visual-only refinement modules. */
const vm=require('node:vm'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'../..',f),'utf8');
const js=name=>read('src/js/x/'+name+'.js'), ctx=vm.createContext({console});
const run=s=>vm.runInContext(s,ctx);
const data=read('src/js/oynanis/02b_data.js'), added=read('src/js/oynanis/99w_cls10.js');
run(data.slice(data.indexOf('const SKILLS='),data.indexOf('const CLASSES='))+
 added.slice(added.indexOf('function addSk10'),added.indexOf('/* --- sınıflar --- */'))+
 '\nconst ANIMS={}; const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));\n'+
 js('262_beceri_poz_baglari')+js('263_menzilli_beceri_pozlari'));
const snap=()=>JSON.parse(run('JSON.stringify(SKILLPOSE279.get())'));
const native=run('JSON.stringify(SKILLS)');
const before=snap();
const dataModules=['300_ref_cekirdek','302_ref_bekci','303_ref_avci','304_ref_arbalet','305_ref_mizrak','307_ref_cadi','308_ref_rahip'];
for(const mod of dataModules)run(js(mod));
const after=snap(), counts={};
const changeable=new Set(['bekci','avci','arbalet','rahibe','rahip','cadi']);
for(const [cls,bank] of Object.entries(before))for(const [id,old] of Object.entries(bank)){
 const cur=after[cls][id];a.ok(cur);
 const {keys,...meta}=cur,{keys:base,...original}=old;
 a.deepEqual(meta,original);
 a.deepEqual(keys.map(x=>x[0]),base.map(x=>x[0]));
 a.deepEqual(keys[0],base[0]);a.deepEqual(keys.at(-1),base.at(-1));
 for(const [,p] of keys)for(const y of Object.values(p))a.ok(Number.isFinite(y));
 if(JSON.stringify(cur)!==JSON.stringify(old)){
  a.ok(changeable.has(cls),cls);counts[cls]=(counts[cls]||0)+1;
  if(cls==='bekci'||cls==='rahip'||cls==='arbalet'||cls==='rahibe'){
   const sameCue=keys.find(x=>x[0]===cur.cue);
   a.deepEqual(sameCue,base.find(x=>x[0]===cur.cue),id);
   for(let i=0;i<keys.length;i++)for(const f of ['aR','aL','aRz','aLz','lg','lk','fw'])a.equal(keys[i][1][f],base[i][1][f],id+':'+f);
  }
 }
}
a.deepEqual(counts,{bekci:10,rahibe:10,avci:10,arbalet:13,rahip:10,cadi:13});
a.equal(run('JSON.stringify(SKILLS)'),native);
a.equal(run("SKILLPOSE279.find('avci',SKILLS.a_geri).mode"),'dash');
// Longbow, crossbow and spear remain distinct at the preparatory/recovery tags.
// A complete class registry test guards all unaffected entries and native cue times.
for(const [owner,id,index,delta] of [
 ['avci','a_yagmur',1,-.075],['avci','a_delici',1,.016],
 ['arbalet','b_harpun',3,-.12],['arbalet','b_takla',3,-.06],
 ['rahibe','m_firlat',2,-.086],['rahibe','m_kasirga',2,-.056]
]){
 const old=before[owner][id], cur=after[owner][id];
 const i=owner==='arbalet'?cur.keys.findIndex(([t])=>Math.abs(t-(id==='b_harpun'?.44:.64))<1e-6):index;
 a.ok(i>=0,id);
 a.ok(Math.sign((cur.keys[i][1].chX||0)-(old.keys[i][1].chX||0))===Math.sign(delta),id);
}
run(`let P,MODE='play',Z={kind:'dungeon'},SET={},LOW=false,KOR182={reduce:{matches:false}};
 const CLS17={on:true};const enabled173=()=>true,impact180=p=>p.actContact07/p.actDur;
 const TEMAS272={phase:p=>p.actT};
 const ACRO281={apply:()=>0};
 let updatePlayerVisual=function(){
  if(P.qa)FULL268.apply(P.rig,'dansci',P.qa.t,.42,P.qa.step,0,'cut');
  return ACRO281.apply(P.rig,P);
 };
 const FULL268={apply:(r)=>{r.full268={on:true};},clear:()=>{}};
 const makeRig=()=>{
  const make=()=>{const q={x:0,y:0,z:0,copy(v){this.x=v.x;this.y=v.y;this.z=v.z;return this;},clone(){return Object.assign({},this);}};
   return {rotation:q,quaternion:q};};
  return {chest:make(),head:make(),armR:make(),armL:make(),elbowR:make(),elbowL:make(),handR:make(),handL:make(),weapon:{visible:true},wm10:'blades'};
 };
`);
run(js('301_ref_sovalye'));run(js('306_ref_dansci'));
a.equal(run("REF800.list('dansci').length"),6);
const dancer=snap().dansci;
for(const key of Object.keys(dancer)){
 const old=before.dansci[key],cur=dancer[key];a.equal(old.cue,cur.cue);
 a.deepEqual(old.keys.map(k=>k[0]),cur.keys.map(k=>k[0]));
 a.deepEqual(old.keys.find(k=>k[0]===old.cue),cur.keys.find(k=>k[0]===cur.cue));
 a.deepEqual(old.keys[0],cur.keys[0]);a.deepEqual(old.keys.at(-1),cur.keys.at(-1));
}
a.equal(run('JSON.stringify(SKILLS)'),native);
a.equal(run('REF301.keys.length'),10);
a.ok(run(`(()=>{P={rig:makeRig(),cls:'sovalye',actSk:{...SKILLS.s_ezici,key:'s_ezici'},act:'sprint',actT:.2,actDur:1};
 updatePlayerVisual();const x=P.rig.chest.rotation.x;
 updatePlayerVisual();if(x!==P.rig.chest.rotation.x||!x)return false;
 P.act=null;updatePlayerVisual();return P.rig.chest.rotation.x===0;})()`));
const ds=run(`(()=>{
 const R=step=>{const r=makeRig();P={rig:r,actSk:SKILLS.y_kesik};FULL268.apply(r,'dansci',.21,.42,step,0,'cut');return r.chest.rotation.y;};
 const r=makeRig();P={rig:r,actSk:SKILLS.y_kesik};FULL268.apply(r,'dansci',.42,.42,2,0,'cut');
 return [r.chest.rotation.y,R(0),R(1),R(2)];
})()`);
a.equal(ds[0],0);a.equal(ds[1],-ds[2]);a.ok(Math.abs(ds[3])>Math.abs(ds[1]));
const arms=run(`(()=>{
 const measure=(step,p,clear=false)=>{
  const r=makeRig(),c=.42,t=c+(1-c)*p;P={rig:r,actSk:SKILLS.y_kesik,qa:{t,step}};
  updatePlayerVisual();
  const before=[r.elbowR.rotation.x,r.elbowL.rotation.x,r.handR.rotation.z,r.handL.rotation.z];
  if(clear){P.qa=null;updatePlayerVisual();}
  return clear?[r.elbowR.rotation.x,r.elbowL.rotation.x,r.handR.rotation.z,r.handL.rotation.z]:before;
 };
 return [measure(0,0),measure(0,.30),measure(0,.55),measure(1,.30),measure(2,.30),measure(0,.99),measure(0,.55,true)];
})()`);
for(const index of [0,4,5,6])a.deepEqual(Array.from(arms[index]),[0,0,0,0]);
a.ok(arms[1][0]<-.24&&arms[1][1]<.04&&arms[1][2]>.15);
a.ok(arms[2][1]>.15&&arms[2][3]<-.17);
a.ok(arms[3][1]<-.24&&arms[3][0]<.04&&arms[3][3]<-.15);
const low=run(`(()=>{
 LOW=true;
 const r=makeRig();P={cls:'dansci',rig:r,act:'cut',actSk:SKILLS.y_kesik,actT:.25,actDur:.62,actContact07:.25,actStamp:1,actContactStamp07:1,combo:0};
 updatePlayerVisual(.016);const at=r.handR.rotation.z;
 P.actT=.25+.37*.30;updatePlayerVisual(.016);const post=r.handR.rotation.z;
 P.actContactStamp07=0;updatePlayerVisual(.016);const stale=r.handR.rotation.z;
 P.actContactStamp07=1;P.combo=2;updatePlayerVisual(.016);const third=r.handR.rotation.z;
 P.combo=0;P.roll=.2;updatePlayerVisual(.016);const roll=r.handR.rotation.z;
 return [at,post,stale,third,roll];
})()`);
a.ok(low[1]>.15);for(const i of [0,2,3,4])a.equal(low[i],0);


console.log('Verified native posture recipes:', counts, 'Knight:10, Dancer:10 (3 cleaves, Moon Arc and 6 registered profiles). Timings and skill data unchanged.');
