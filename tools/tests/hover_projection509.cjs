const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict'),path=require('node:path');
const root=process.env.KM_SOURCE||path.resolve(__dirname,'../..');
const read=f=>fs.readFileSync(f,'utf8');
const eng=read(path.join(root,'src/js/cekirdek/03_engine.js'));
const proj=eng.slice(eng.indexOf('function toScreen('),eng.indexOf('/* sis kamera')).trim().replace('if(!out)return','if(!out)alloc++;if(!out)return');
const candidate=process.argv[2]||path.join(root,'src/js/arayuz/10b_click.js');
function run(f){return JSON.parse(vm.runInNewContext(`
let alloc=0,mesh=0,add=0,existing=0,zoff=0,classes={},Z;
const VP03={w:800,h:500},P={x:0,z:0},K21={cx:4,cz:3},INP={mouse:true},camera={};
let T=0,PANEL=false,MODE='play';const addEventListener=()=>{};let switchZone=()=>{},openPanel=()=>{},modal=()=>{};
const _v3={set(x,y,z){this.x=x;this.y=y;this.z=z;return this},project(){this.x=this.x/13+zoff;this.y=(this.z-this.y)/12;this.z=.4}};
const dist=(x,z,s,t)=>Math.hypot(x-s,z-t),clamp=(x,l,h)=>Math.min(h,Math.max(l,x));
const document={body:{classList:{toggle(k,v){classes[k]=v}}}},scene={add(){add++}};
const THREE={Mesh:class{constructor(){mesh++;this.rotation={};this.position={set:(...xyz)=>this.pos=xyz};this.scale={setScalar:s=>this.r=s};this.material={color:{setHex:c=>this.c=c}}}},RingGeometry:class{},MeshBasicMaterial:class{}};
`+proj+read(f)+`
Z={enemies:Array.from({length:31},(_,i)=>({id:i,x:i%9-4,z:(i%7-2)*2,r:.3,rar:i%4,dead:i%13===0,gone:i%21===0})),inter:[{id:200,x:4,z:3,well21:true},{id:201,x:-4,z:-4},{id:202,x:0,z:0,hidden:true}]};
const trace=[];
for(let i=0;i<1000;i++){
 INP.cx=i<6?1:i%10===0?524:(i*29)%800;INP.cy=i<6?1:i%10===0?207:(i*53)%500;zoff=Math.sin(i/37)*.15;
 PANEL=i%17===0;P.dead=i%43===0;T=i/60;
 if(i===500)VP03.w=1000;
 if(i%37===0){CLK.kind='enemy';CLK.tgt=Z.enemies[i%31]}else CLK.kind=null;
 hoverUpdate();if(i===5)existing=mesh;
 const ring=HOVRING?.visible?[HOVRING.pos,HOVRING.r,HOVRING.c]:null;
 trace.push([HOV?.id??null,HOVI?.id??null,classes['cur-atk'],classes['cur-use'],ring]);
}
JSON.stringify({trace,alloc,mesh,add,existing})
`))}
const n=run(candidate);
a.equal(n.alloc,0);a.equal(n.mesh,1);a.equal(n.add,1);a.equal(n.existing,0);
a.ok(n.trace.some(t=>t[0]!==null));a.ok(n.trace.some(t=>t[1]===200));a.ok(n.trace.some(t=>t[1]===201));
if(process.argv[3]){const o=run(process.argv[3]);a.deepEqual(n.trace,o.trace);a.ok(o.alloc>0);a.equal(o.existing,1);console.log({frames:n.trace.length,beforeArrays:o.alloc,afterArrays:n.alloc,meshesBeforeFirstTarget:[o.existing,n.existing]})}
else console.log({frames:n.trace.length,allocatedProjectionArrays:n.alloc})
