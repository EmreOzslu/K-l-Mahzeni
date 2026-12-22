const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),f=p=>fs.readFileSync(path.join(root,p),'utf8'),THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const mobs=JSON.parse(f('ops/cloudflare/account/bestiary-portfolio.json')).flat();
const boss=['king','nun','kok','smith','bishop','ash_hask','ash_gisli'];
const want=[...mobs,...boss].sort();
const canine={hound:1.24,gravedog:1.24,wolf:1.19,lavahound12:1.22,shadowolf12:1.22};
const source=f('src/js/x/635_bestiyar_modelleri.js'),hitFix=f('src/js/x/634_darbe_boyut.js'),native=f('src/js/gorsel/04_rig.js');
const upto=(k,marker)=>f(k).split(marker)[0];
const data=upto('src/js/oynanis/02b_data.js','/* ---------- icons ---------- */');
const extra=upto('src/js/oynanis/07d_extra.js','/* ---------- item variety');
const en12=upto('src/js/gorsel/99zzz_en12.js','/* özellikler */');
const new6=f('src/js/x/545_mahzen_yaratiklari.js').split('const data=')[1].split(' const ids=')[0];
const setup=`
 const SET={};let gm=0;
 function dealHit(e,damage){if(!e||e.shield)return 0;e.hp-=damage;e.sq=1;e.flash=.12;e.hurt=1;return damage;}
 function spawnEnemy(z,t,x,y,rar,o={}){const d=(o.boss?BOSS:ENEMY)[t];if(!d)return null;const rig=buildRig({...d,wpn:d.wpn==='sword'?'great':d.wpn});const e={t,d,rig,hp:d.hp,dead:0,boss:!!o.boss,rar};z.enemies.push(e);return e;}
 function guard557(z,opts){const e=spawnEnemy(z,opts.t,1,1,2);e.k557=z.floor;e.guard=1;e.name=z.floor===1?'Kapı Bekçisi Hask':'Çıkrıkçı Gisli';e.rig.root.scale.setScalar(1.35);return e;}
 function spawnZone(z){ const e=spawnEnemy(z,'ghoul',1,1,0);if(z.changed){e.rig=buildRig(ENEMY.ayna_yavrusu);e.t='ayna_yavrusu';}return e;}
 function unsk17(r){r.sk17=null;++gm;}
 function sk17(r){r.sk17=[];}
 function bossAcc99(r){r.acc99=1;}
 `;
function state(HIGH){
 const ctx=vm.createContext({THREE,TEX:{grime:null},HIGH,LOW:!HIGH,R:(a,b)=>(a+b)/2,ACTS:[],document:{createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){}})})}});
 const sourceLines=[f('src/js/paket/13_content.js').match(/^ENEMY\.goblin=.*$/m)[0],f('src/js/paket/16_fun.js').match(/^ENEMY\.mimic=.*$/m)[0]];
 vm.runInContext([data,en12,extra,...sourceLines,'Object.assign(ENEMY,'+new6.trim().replace(/;$/,'')+');',native,setup,hitFix,source,'this.api={BESTIARY635,buildRig,spawnEnemy,spawnZone,guard557,bossAcc99,dealHit,ENEMY,BOSS};'].join('\n'),ctx);
 return ctx;
}
for(const HIGH of [true,false]){
 const ctx=state(HIGH),a=ctx.api,digests=new Set(),peak={mob:[0,''],boss:[0,'']};let pDraw=0;
 assert.deepEqual(Array.from(a.BESTIARY635.ids).sort(),want);
 const rng=vm.runInContext('Math.random',ctx);
 for(const key of want){
  const d=a.ENEMY[key]||a.BOSS[key]||a.ENEMY[key==='ash_hask'?'brute':'knight'];
  assert(d,key);
  const r=a.buildRig({...d,wpn:d.wpn==='sword'?'great':d.wpn});
  const nodes=['root','body','hips','chest','head','armL','armR','handL','handR','legL','legs4','tail'],prev=nodes.map(k=>r[k]);
  const existing=new Set();r.body.traverse(o=>{if(o.isMesh)existing.add(o);});
  const e={rig:r,t:key,hp:d.hp,rar:2,boss:boss.includes(key)};
  r.root.scale.set(.7,1.3,1.15);r.body.scale.set(1.4,1.22,1.33);
  const beforeHP=e.hp;
  assert(a.BESTIARY635.apply(e),key);assert(!a.BESTIARY635.apply(e),key);assert(!a.BESTIARY635.apply(e,'unknown'),key);
  assert.deepEqual(nodes.map(k=>r[k]),prev);assert.equal(e.hp,beforeHP);
  const grow=canine[key.replace(/^v_/,'')];
  if(grow){assert.equal(r.hips.parent,r.dogVisual635);assert.equal(r.dogVisual635.parent,r.body);assert.deepEqual(r.dogVisual635.scale.toArray(),[grow-.03,grow,grow-.03]);}
  else assert.equal(r.dogVisual635,undefined,key);
  assert.deepEqual(r.yaw.scale.toArray(),[1,1,1]);
  const h=crypto.createHash('sha256');let count=0,n=0;
  r.body.traverseVisible(o=>{
   if(!o.isMesh||existing.has(o))return;
   const g=o.geometry;assert(g.attributes.position.array.every(Number.isFinite),key);
   assert(g.boundingSphere==null||Number.isFinite(g.boundingSphere.radius),key);
   n+=(g.index?.count??g.attributes.position.count)/3;count++;
   for(const att of ['position','color'])if(g.attributes[att]){const arr=g.attributes[att].array;h.update(Buffer.from(arr.buffer,arr.byteOffset,arr.byteLength));}
  });
  assert(n>100&&n<=12500,[key,n]);assert(count>0&&count<66,key);
  const k=boss.includes(key)?'boss':'mob';if(n>peak[k][0])peak[k]=[n,key];pDraw=Math.max(pDraw,count);
  digests.add(h.digest('hex'));
  for(let frame=0;frame<20;frame++){
   if(frame%3===0){assert.equal(a.dealHit(e,1),1);assert.equal(e.sq,0);assert.equal(e.flash,.12);assert.equal(e.hurt,1);}
   // Exact old scale-write predicates: neither is entered after a hit.
   if(e.sq>0)r.root.scale.set(1,0.8,1);
   if(e.sq)r.body.scale.set(1,0.88,1);
   assert.deepEqual(r.root.scale.toArray(),[.7,1.3,1.15]);
   assert.deepEqual(r.body.scale.toArray(),[1.4,1.22,1.33]);
  }
 }
 assert.equal(digests.size,109);assert.equal(vm.runInContext('Math.random',ctx),rng);
 for(const [floor,t,k] of [[1,'brute','ash_hask'],[2,'knight','ash_gisli']]){
  const e=a.guard557({kind:'dungeon',floor,enemies:[]},{t});
  assert.equal(e.rig.bestiary635,k);assert.equal(e.t,t);assert.equal(e.rig.root.scale.x,1.35);
 }
 const z={kind:'dungeon',enemies:[],changed:true};assert.equal(a.spawnZone(z).rig.bestiary635,'ayna_yavrusu');
 const town={kind:'town',enemies:[]};assert.equal(a.spawnEnemy(town,'hound').rig.bestiary635,undefined);
 const e=a.spawnEnemy({kind:'dungeon',enemies:[]},'king',0,0,3,{boss:true});a.bossAcc99(e.rig);assert.equal(e.rig.acc99,undefined);
 const shield={hp:8,shield:true};assert.equal(a.dealHit(shield,4),0);assert.equal(shield.hp,8);
 console.log((HIGH?'HIGH':'LOW')+': '+digests.size+' unique models; '+JSON.stringify(peak)+' max meshes '+pDraw);
}
