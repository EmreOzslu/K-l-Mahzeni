/* 48 · Native animation source, exact pose parity + operation/allocation counters. No physical FPS claim. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const here=path.resolve(__dirname,'../..'),base=process.env.POL48_BASE||here;
const THREE=require(path.join(base,'vendor/three-r147/build/three.min.js'));
const read=(root,p)=>fs.readFileSync(path.join(root,p),'utf8');
const span=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);assert(i>=0&&j>i,a);return s.slice(i,j);};
const paths={anim:'src/js/gorsel/04b_anim.js',rig:'src/js/gorsel/04_rig.js',whip:'src/js/gorsel/93_anim10.js',cont:'src/js/x/215_savas_pozu.js',moving:'src/js/x/262_beceri_poz_baglari.js'};

// Frozen original hot functions only; the actual authored clips/rig/other
// source are always read from the checkout. No git/history/network dependency.
function prior(p){let s=read(here,p);const replace=(a,b)=>{assert.equal(s.split(a).length,2,'reference anchor '+p);s=s.replace(a,()=>b);};
 if(p===paths.anim){const a=span(s,'// Üçüncü argüman','const G=');replace(a,`function poseAt(keys,t){let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;const[a,pa]=keys[i],[b,pb]=keys[i+1];let k=b>a?clamp((t-a)/(b-a),0,1):1;
 k=pb.e==='out'?1-Math.pow(1-k,3):pb.e==='in'?k*k*k:pb.e==='snap'?1-Math.pow(1-k,5):smooth(k);const o={};for(const f of AF){const va=pa[f]||0,vb=pb[f]||0;o[f]=va+(vb-va)*k;}
 for(const f of ['aL','aR','aLz','aRz'])if(pa[f]===undefined&&pb[f]===undefined)o[f]=undefined;return o;}\n`);}
 else if(p===paths.cont){const a=span(s,' function field253',' const basic=');replace(a,` poseAt=function(keys,t){
  if(!keys.cont253)return oldPose253.apply(this,arguments);
  let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;
  const [a,p]=keys[i],[b,n]=keys[i+1],s=b-a,k=clamp((t-a)/s,0,1),q=k*k,c=q*k;
  const prev=keys[i-1],next=keys[i+2],out={};
  for(const f of AF){
   const x=p[f]||0,y=n[f]||0,m=(y-x)/s;
   const v=prev?tangent253((x-(prev[1][f]||0))/(a-prev[0]),m):0;
   const w=next?tangent253(m,((next[1][f]||0)-y)/(next[0]-b)):0;
   out[f]=(2*c-3*q+1)*x+(c-2*q+k)*s*v+(-2*c+3*q)*y+(c-q)*s*w;
  }
  for(const f of ['aL','aR','aLz','aRz'])if(p[f]===undefined&&n[f]===undefined)out[f]=undefined;
  return out;
 };\n`);}
 else if(p===paths.rig){replace('const poseFull04={},poseFeet04={};\n','');replace('poseAt(keys,t,poseFull04)','poseAt(keys,t)');replace('poseAt(keys,f,poseFeet04)','poseAt(keys,f)');}
 else if(p===paths.whip){replace("let hl=0;if(lead!==foot){const cy=poseAt(keys,foot,'chY')||0,ly=poseAt(keys,lead,'chY')||0;hl=(ly-cy)*.45*fw;}\n  r.hips.rotation.y+=hl;r.chest.rotation.y-=hl*.75;","const cy=poseAt(keys,foot).chY||0,ly=poseAt(keys,lead).chY||0;\n  const hl=(ly-cy)*.45*fw;r.hips.rotation.y+=hl;r.chest.rotation.y-=hl*.75;");}
 else if(p===paths.moving){replace(',motionPose279={};',';');replace('poseAt(q.keys,t,motionPose279)','poseAt(q.keys,t)');}return s;
}

function world(root,frozen=false){const source=p=>frozen?prior(p):read(root,p),baseRig=source(paths.rig),cont=source(paths.cont);const start=baseRig.includes('const poseFull04=')?'const poseFull04=':'function animRig(r,dt,s)';
 const ctx=vm.createContext({THREE,SKILLS:{s_hamle:{a:'leap',p:{range:8,r:2.7}},s_kasirga:{a:'whirl',p:{dur:2.4,r:2.5}},c_isin:{a:'dash',p:{blink:true}},s_yarma:{a:'arc',p:{r:2.4}},c_kivilcim:{a:'chain',p:{}}},
 P:null,Z:{kind:'dungeon'},MODE:'play',SET:{},KOR182:{reduce:{matches:false}},clamp:(x,a,b)=>Math.min(b,Math.max(a,x)),lerp:(a,b,t)=>a+(b-a)*t,easeOut:t=>1-(1-t)*(1-t),unit180:t=>Math.min(1,Math.max(0,t)),ease180:t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t);},console});
 vm.runInContext(source(paths.anim)+'\n'+span(baseRig,start,'function disposeRig(r)')+'\n'+source(paths.whip)+'\n'+cont.slice(0,cont.indexOf(' const draw=animRig,original=attack180'))+'\n}\n'+source(paths.moving)+'\n'+`
 const measure={calls:0,full:0,scalar:0,fields:0,objects:0};let seen=new Set();
 const actual=poseAt;poseAt=function(keys,t,target){const r=actual.apply(this,arguments);measure.calls++;if(typeof r==='object'){measure.full++;seen.add(r);}else{measure.scalar++;measure.fields++;}return r;};
 AF[Symbol.iterator]=function*(){for(let i=0;i<this.length;i++){measure.fields++;yield this[i];}};
 globalThis.A={measure(){return {...measure,objects:seen.size};},reset(){measure.calls=measure.full=measure.scalar=measure.fields=0;seen=new Set();},sample:(...a)=>poseAt(...a),actual,ANIMS,AF,animRig,SKILLPOSE279};
 `,ctx);return ctx;}
function equal(a,b,where){for(const f of ['aL','aR','aLz','aRz','chX','chY','chZ','y','sp','fw','lg','lk','hd'])assert(Object.is(a[f],b[f]),where+' '+f+' '+a[f]+' vs '+b[f]);}
const a=world(base,!process.env.POL48_BASE),b=world(here),keys=Object.keys(a.A.ANIMS);assert.deepEqual(keys,Object.keys(b.A.ANIMS));let reg=0,cont=0;const scratch={};
for(const key of keys){const A=a.A.ANIMS[key],B=b.A.ANIMS[key];if(A.cont253)cont++;else reg++;
 for(let i=0;i<=100;i++){const t=i/100,ref=a.A.actual(A,t),now=b.A.actual(B,t),r=b.A.actual(B,t,scratch);equal(ref,now,key+'@'+t);equal(ref,r,key+' reuse@'+t);assert.equal(r,scratch);assert(Object.is(b.A.actual(B,t,'chY'),ref.chY),key+' scalar');}}
// Public two-argument API never aliases the reusable scratch or another result.
const aa=b.A.actual(b.A.ANIMS[keys[0]],.3),snapshot={...aa};const bb=b.A.actual(b.A.ANIMS[keys[0]],.8);assert.notEqual(aa,bb);assert.notEqual(aa,scratch);b.A.actual(b.A.ANIMS[keys[0]],.7,scratch);equal(aa,snapshot,'public alias');
function makeRig(){const o=()=>new THREE.Group();return {kind:'hum',base:{chX:.03,hipY:.4},ph:.2,armL:o(),armR:o(),chest:o(),body:o(),head:o(),legL:o(),legR:o(),hips:o(),elbowL:o(),elbowR:o(),kneeL:o(),kneeR:o(),yaw:o(),knee10:true};}
function signature(r){const out=[r.ph];for(const k of ['armL','armR','chest','body','head','legL','legR','hips','elbowL','elbowR','kneeL','kneeR','yaw']){const o=r[k];out.push(...o.position.toArray(),...o.quaternion.toArray(),...o.scale.toArray());}return out;}
// Actual base rig and 93 whip source. Same alternating rig scene, authored real regular and continuous clips,
// ordinary sprint/idle and independent upper/lower phase (right before IK/late absolute layers).
const rigsA=Array.from({length:20},makeRig),rigsB=Array.from({length:20},makeRig);a.A.reset();b.A.reset();let frames=0;
for(let k=0;k<60;k++)for(let j=0;j<20;j++){
 const active=(j%5!==0),key=keys[(j*7+k)%keys.length],t=(k%15)/14,feet=j%3===0?Math.max(0,t-.08):t;
 const s={spd:j%5===0?2.1:0.7,act:active?key:null,actT:t*.6,actFeetT:feet*.6,actDur:.6,hurt:0,T:k/60};
 a.A.animRig(rigsA[j],1/60,s);b.A.animRig(rigsB[j],1/60,s);
 assert.deepEqual(signature(rigsA[j]),signature(rigsB[j]),'rig '+j+' frame '+k);frames++;
}
const before=a.A.measure(),after=b.A.measure();
// Actual SKILLPOSE279 moving overlay for authored leap and whirl. Changes only existing local rotations;
// the previously rendered pose is restored by clear, even across different hero rigs.
const ma=makeRig(),mb=makeRig();a.P={cls:'sovalye',rig:ma,actSk:a.SKILLS.s_hamle,dead:false,hurt:0,roll:0};b.P={cls:'sovalye',rig:mb,actSk:b.SKILLS.s_hamle,dead:false,hurt:0,roll:0};
const initialA=signature(ma),initialB=signature(mb);a.A.reset();b.A.reset();let movingFrames=0;
for(const skill of ['s_hamle','s_kasirga']){a.P.actSk=a.SKILLS[skill];b.P.actSk=b.SKILLS[skill];for(let j=1;j<60;j++){
 for(const C of [a,b]){const p=C.P;if(skill==='s_hamle'){p.leap={t:j/60,dur:1,s:{sk:p.actSk}};p.whirl=null;}else{p.leap=null;p.whirl={t:(1-j/60)*2.4,s:{sk:p.actSk,p:{dur:2.4},dur:1}};}C.A.SKILLPOSE279.compose(p,p.rig,1/60);}
 assert.deepEqual(signature(ma),signature(mb),'moving '+skill+' frame '+j);a.A.SKILLPOSE279.clear(ma);b.A.SKILLPOSE279.clear(mb);assert.deepEqual(signature(ma),initialA);assert.deepEqual(signature(mb),initialB);movingFrames++;
 }}
const movingBefore=a.A.measure(),movingAfter=b.A.measure();assert(after.fields<before.fields);assert(after.objects<before.objects);assert(movingAfter.objects<movingBefore.objects);
console.log(JSON.stringify({authored:{regular:reg,continuous:cont,samples:keys.length*101},scene:{frames,before,after},moving:{frames:movingFrames,before:movingBefore,after:movingAfter}}));
console.log('PASS exact authored scalar/full/reuse, alternating rig pose and moving layer; original public pose identity retained.');
