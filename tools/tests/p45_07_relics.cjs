// P45-07: pair the exact old modules with the generated-source candidate.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),cp=require('node:child_process'),path=require('node:path'),{performance}=require('node:perf_hooks');
const ROOT=path.join(__dirname,'../..'),THREE=require(path.join(ROOT,'vendor/three-r147/build/three.min.js'));
const files=['956_gizemli_isaret.js','957_yasayan_kalintilar.js'];
const read=(base,p)=>base?fs.readFileSync(path.join(base,'src/js/x',p),'utf8'):fs.readFileSync(path.join(ROOT,'src/js/x',p),'utf8');
const baseline=process.env.P45_BASE;
const old=files.map(f=>baseline?read(baseline,f):cp.execFileSync('git',['show','a5c50aeddca8cf3f1e1c171bc726585519ccce93:src/js/x/'+f],{cwd:ROOT,encoding:'utf8'})).join('\n');
const fresh=files.map(f=>read(null,f)).join('\n');
function setup(code,seed,metrics=false){
 const z={kind:'dungeon',floor:seed%50+1,seed,W:24,H:24,grid:new Uint8Array(576),seen:new Uint8Array(576).fill(1),inter:[],enemies:[],group:new THREE.Group()};
 const c=new THREE.Group(),g=new THREE.Group();g.add(c);g.userData.c=c;z.group.add(g);
 z.group.rotation.y=(seed%7-3)*.03;g.position.set(10.5,.13,12.5);g.rotation.y=seed*.017;c.rotation.y=seed%3*.2;c.scale.set(1,.9,1.1);c.position.z=.28;
 const secret={kind:'giz916',x:10.5,z:12.5,g};z.inter.push(secret);
 const p={x:10.5,z:11.5,dead:false,hp:100,gold:20,moving:0};
 let checks=0,updates=0,callback=0,hypots=0;const math=Object.create(Math);math.hypot=(...a)=>{hypots++;return Math.hypot(...a)};const upd=c.updateWorldMatrix;c.updateWorldMatrix=function(...args){updates++;return upd.apply(this,args)};
 const some=z.inter.some;if(metrics)z.inter.some=function(fn){callback++;return some.call(this,fn)};
 const add=(kind,x,y)=>{const o={kind,x,z:y,g:new THREE.Group()};z.group.add(o.g);z.inter.push(o);return o;};
 const relic=add('hearth80',11,13);for(let i=0;i<64;i++)add(i%11===0?'shrine':'chest',3+(i*11+seed)%17,3+(i*3+seed*2)%17);
 const paint=[],ctx={THREE,...(metrics?{Math:math}:{}),location:{search:''},SET:{},MODE:'play',P:p,Z:z,LOW:false,FGOV:{lv:0},PANEL:null,BOON_OPEN:false,OLAY916:{S:{giz:{z,it:secret}}},losClear:()=>true,blocked:()=>false,
  gY10:(x,y)=>{checks++;return Math.sin(x*.1)*.13+Math.cos(y*.2)*.22},LANG12:'tr',XTICK:[],ON:{add(){}},
  document:{createElement(){return {width:0,height:0,getContext(){return {clearRect(){},fillRect(){},strokeRect(){},fillText(...x){paint.push(x)},beginPath(){},moveTo(){},lineTo(){},stroke(){},measureText(t){return{width:t.length*20}}}}}}},
  seeded(seed,f){return f()}};
 vm.runInNewContext(code+'\nglobalThis.a=ISARET956;globalThis.b=KALINTI957',ctx);
 const counts=()=>[updates,checks,callback,hypots];
 const a=ctx.a,b=ctx.b;
 const stamp=()=>JSON.stringify({clue:[a.S.shown,a.S.ground,a.S.mesh?.geometry.drawRange,Array.from(a.S.mesh?.geometry.attributes.position.array||[])],lore:[b.S.key,b.S.a,b.S.variant,b.S.mark?.visible,b.S.card?.visible,b.S.near,b.S.lang,b.S.mark?.position.toArray(),b.S.card?.position.toArray()],paint,inter:z.inter.map(o=>[o.kind,o.used,o.hidden]),p,grid:Array.from(z.grid),seen:Array.from(z.seen)});
 return {a,b,z,p,c,ctx,relic,stamp,counts};
}
let totals=[[0,0,0,0],[0,0,0,0]],cases=0;
for(let i=0;i<100;i++){
 const a=setup(old,i,true),b=setup(fresh,i,true);
 for(const t of [a,b])if(i%3===0){for(let x=0;x<24;x++)t.z.seen[10*24+x]=0;}
 for(const t of [a,b]){t.a.tick(.2);t.b.tick(.15);}
 assert.equal(a.stamp(),b.stamp(),'first '+i);cases++;
 for(let tick=0;tick<8;tick++){
  for(const t of [a,b]){if(tick===1)t.z.seen.fill(1);if(tick===2)t.p.moving=1;if(tick===3)t.p.moving=0;if(tick===4)t.ctx.LANG12='en';if(tick===5)t.ctx.FGOV.lv=3;if(tick===6)t.ctx.FGOV.lv=0;t.a.tick(.2);t.b.tick(.15)}
  assert.equal(a.stamp(),b.stamp(),'tick '+i+' '+tick);cases++;
 }
 for(let j=0;j<4;j++){totals[0][j]+=a.counts()[j];totals[1][j]+=b.counts()[j];}
}
assert.ok(totals[0][0]>totals[1][0]);assert.equal(totals[0][1],totals[1][1]);assert.ok(totals[0][2]>totals[1][2]);assert.ok(totals[0][3]>totals[1][3]);
let bad=setup(old,2),fixed=setup(fresh,2);
for(const t of [bad,fixed]){t.b.tick(.2);assert.ok(t.b.S.it);delete t.b.S.it.g;}
assert.throws(()=>bad.b.tick(.2));assert.doesNotThrow(()=>fixed.b.tick(.2));assert.ok(!fixed.b.S.it||!!fixed.b.S.it.g);
console.log('exact states',cases,'world matrix updates / terrain reads / occupancy callbacks / hypot calls',totals,'missing native mesh fault fixed');
const a0=setup(old,11,true),b0=setup(fresh,11,true);let calmCalls=0;
for(let i=0;i<210;i++){
 for(const t of [a0,b0]){
  t.z.enemies=Array.from({length:66},(_,j)=>({x:t.p.x+((j*11+i*7)%29)-14,z:t.p.z+((j*13+i*5)%31)-15,dead:j%14===0,hidden:j%13===0,ally:j%17===0,aggro:j%2===0}));
  if(i%7===0)t.z.enemies=[{x:t.p.x+(i%2?9:5),z:t.p.z,aggro:!!(i%2)}];
 }
 assert.equal(a0.b.calm(a0.z,a0.p),b0.b.calm(b0.z,b0.p),'calm '+i);calmCalls++;
}
console.log('calm exact edge/crowd',calmCalls,'hypot',a0.counts()[3],b0.counts()[3]);
const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];
const perf=[setup(old,23),setup(fresh,23)];
function anchor(t,n){let r=0;for(let i=0;i<n;i++){const a=t.b.anchor(t.z,t.p,t.relic,t.ctx.losClear,t.ctx.blocked);r+=a?.x||0;}return r}
function clue(t,n){let r=0;for(let i=0;i<n;i++){t.a.clear();t.a.tick(.2);r+=t.a.S.mesh.geometry.drawRange.count;}return r}
function calm(t,n){let total=0;for(let i=0;i<n;i++)total+=t.b.calm(t.z,t.p);return total;}
for(const t of perf)t.z.enemies=Array.from({length:67},(_,i)=>({x:19+(i%5),z:20+(i%6),aggro:i%2===0}));
function stable(t,n){const old=t.z.enemies;t.z.enemies=[];for(let i=0;i<n;i++)t.b.tick(.15);t.z.enemies=old;return t.b.S.near;}
function fog(t,n){const old=t.z.seen;t.z.seen=new Uint8Array(old.length);t.z.seen[Math.floor(t.z.inter[0].z)*t.z.W+Math.floor(t.z.inter[0].x)]=1;let r=0;for(let i=0;i<n;i++){t.a.clear();t.a.tick(.2);r+=t.a.S.mesh?.geometry.drawRange.count||0;}t.z.seen=old;return r;}
for(const t of perf){anchor(t,2000);clue(t,500);stable(t,1000);}
for(const [name,fn,n] of [['anchor',anchor,5000],['clue',clue,1000],['fog duplicate',fog,4000],['stable',stable,20000],['calm',calm,10000]]){
 const times=[[],[]];for(let j=0;j<9;j++){let value=[];for(const k of j%2?[1,0]:[0,1]){const t=performance.now();value[k]=fn(perf[k],n);times[k].push(performance.now()-t)}assert.equal(value[0],value[1],name)}
 console.log(name,JSON.stringify(times), 'median',times.map(median));
}
