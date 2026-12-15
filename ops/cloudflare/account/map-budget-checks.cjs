const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync(require.resolve('./map-budget.js'),'utf8');
let roots=0;
const countedMath=Object.create(Math);
countedMath.hypot=(x,z)=>{roots++;return Math.hypot(x,z);};
const context=vm.createContext({Math:countedMath});
vm.runInContext(source+'\nthis.reveal=ashRevealMap;this.beyond=ashLabelBeyond;',context);
let writes=0,fills=0,scans=0;
function old(z,x,q){
 const cx=Math.floor(x),cz=Math.floor(q);
 if(z.seen)for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){
  const i=cx+a,j=cz+b;scans++;
  if(i>=0&&j>=0&&i<z.W&&j<z.H&&a*a+b*b<64){z.seen[j*z.W+i]=1;writes++;}
 }
}
function counted(n){
 const seen=new Uint8Array(n);
 seen.fill=function(value,start,end){fills++;return Uint8Array.prototype.fill.call(this,value,start,end);};
 return seen;
}
function test(W,H,frames,seed){
 let base={W,H,seen:new Uint8Array(W*H)},candidate={W,H,seen:counted(W*H)};
 let rand=seed;
 const step=()=>((rand=Math.imul(rand,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<frames;i++){
  if(i===frames/2){base.seen=new Uint8Array(W*H);candidate.seen=counted(W*H);}
  if(i===frames*.75){base={...base};candidate={...candidate};}
  const x=i<frames/2?2+Math.floor(i/10)/9:Math.floor(step()*(W+20))-10+.1;
  const y=i<frames/2?3+Math.floor(i/11)/7:Math.floor(step()*(H+20))-10+.1;
  old(base,x,y);context.reveal(candidate,x,y);
  assert.equal(Buffer.compare(Buffer.from(base.seen),Buffer.from(candidate.seen)),0,'same fog at frame '+i);
 }
}
test(55,53,1200,14837);test(1,1,400,81);test(137,29,400,14);
assert.ok(fills<scans/40);
console.log('Map reveal: 2,000 frames pixel masks identical; previous cell candidates',scans,'; row fills',fills,'; previous byte writes',writes);

// Optional local end-to-end hook fixture: invoke the actual label functions
// in both assembled bundles with identical projections and check drawn labels.
if(process.argv[2]&&process.argv[3]){
 function fixture(path,isPatched){
  const all=fs.readFileSync(path,'utf8');
  const m=all.match(/function updateLabels\(\)\{[\s\S]*?(?=\nfunction hideZoneLabels)/);
  assert.ok(m,'updateLabels in '+path);
  let created=0,positions=[];
  const ctx={
   P:{x:12,z:10}, SET:{}, labelXY08:[],labelProjection08:[0,0,false],
   Z:{kind:'dungeon',ground:[],labels:Array.from({length:60},(_,i)=>({x:i,z:10,y:2,t:'N'+i}))},
   ashLabelBeyond:context.beyond,quietTown:{select(){},show(){return true}}, kmIsNpcName(){return false;},dist:(x,z,a,b)=>Math.hypot(x-a,z-b),
   toScreen(x,y,z,out){out[0]=x*10;out[1]=50;out[2]=x%3!==0;},esc:s=>s,
   document:{createElement(){created++;return {style:{}};}},LBL:{appendChild(){}},
   labelShow08(el,on){el.visible=on;},labelPlace08(el,x,y){el.xy=[x,y];}
  };
  vm.createContext(ctx);vm.runInContext(m[0],ctx);
  for(const x of [12,13,15,16,18,20,21,23,7,0,1]){
   ctx.P.x=x;ctx.updateLabels();
   positions.push(ctx.Z.labels.filter(l=>l.el?.visible).map(l=>[l.t,l.el.xy]));
  }
  return {positions,created};
 }
 const a=fixture(process.argv[2],false),b=fixture(process.argv[3],true);
 assert.deepEqual(b.positions,a.positions);
 assert.ok(b.created<a.created);
 console.log('60 label fixtures, 11 camera positions: identical visible labels, elements',a.created,'→',b.created);
}

let oldRoots=0,labelCases=0;
function labelCase(dx,dz,r,inclusive){
 const x=Math.abs(dx),z=Math.abs(dz);let ref;
 if(inclusive?(x>=r||z>=r):(x>r||z>r))ref=true;
 else {oldRoots++;const d=Math.hypot(dx,dz);ref=inclusive?d>=r:d>r;}
 assert.equal(context.beyond(dx,dz,r,inclusive),ref);labelCases++;
}
let seed=92451;
const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
for(const [r,inc] of [[22,true],[23,false]]){
 for(let f=0;f<100;f++)for(let i=0;i<120;i++)labelCase((rng()-.5)*34,(rng()-.5)*34,r,inc);
 for(let i=0;i<360;i++)for(const delta of [-1e-10,0,1e-10]){
  const theta=i*Math.PI/180;labelCase((r+delta)*Math.cos(theta),(r+delta)*Math.sin(theta),r,inc);
 }
 for(const x of [-Infinity,-r,-r+1e-12,-0,0,r-1e-12,r,Infinity,NaN])
  for(const y of [-Infinity,-r,-r+1e-12,-0,0,r-1e-12,r,Infinity,NaN])labelCase(x,y,r,inc);
}
assert.ok(roots<oldRoots*.6);
console.log('Label radius:',labelCases,'identical visibility decisions; hypot',oldRoots,'→',roots);
