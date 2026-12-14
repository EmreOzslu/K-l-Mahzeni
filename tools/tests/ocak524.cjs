/* Exercise the shipping AO bake, including cached revisits and neutral fallbacks. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.env.KM_524_ROOT||path.resolve(__dirname,'../..'),src=process.env.KM_524_PART||path.join(root,'src/js');
const THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const text=k=>fs.readFileSync(k,'utf8');
const a=text(path.join(src,'dunya/99zzz_tex12.js')),b=text(path.join(src,'x/524_ocak_isigi.js'));
const rf=text(path.join(root,'src/js/oynanis/20_mid.js')).match(/function realFloor\(z\)\{[^\n]+/)[0];
const raw=a.slice(a.indexOf('function gao13('),a.indexOf('(function(){const d=new Uint8Array([0,0,0,255]'));
assert.equal((a.match(/texture2D\(uGAO12,/g)||[]).length,1);
assert.match(a,/if\(field524\.a<\.999\)/);
assert.doesNotMatch(b,/Math\.random|new THREE\.|XTICK|setInterval|uGAO12/);
const M={wall:{},cap:{}},api=vm.runInNewContext(raw+'\n'+rf+'\nconst original=gao13;\n'+b+';({original,bake:gao13});',
 {Uint8Array,Float32Array,ACTMAT:[M],THREE,FLOORS_PER_ACT:50});
const L={x:3.5,z:5.5,i:2.2,y:1.3,c:0xff8a2a,r:8.5,fl:1},W=15,H=11;
function fixture(patch={}){
 const grid=new Uint8Array(W*H);for(let z=0;z<H;z++)grid[z*W+5]=1;
 grid[W*3+1]=2;
 const mesh=(mat,x,y)=>{
  const o=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat,1);
  o.setMatrixAt(0,new THREE.Matrix4().makeTranslation(x,.6,y));o.setColorAt(0,new THREE.Color().setRGB(1,1,1));
  return o;
 };
 return {act:0,kind:'dungeon',floor:1,W,H,grid,lights:[L],group:{children:[
   mesh(M.wall,5.5,5.5),mesh(M.cap,5.5,5.5),mesh({},5.5,5.5),mesh(M.cap,1.5,2.5)
 ]},...patch};
}
const zone=fixture(),before=api.original(fixture()).image.data,t=api.bake(zone),d=t.image.data;
const c=(x,y,source=d)=>Array.from(source.slice((x+y*W)*4,(x+y*W)*4+4));
assert.equal(d.length,before.length);
for(let i=0;i<d.length;i+=4){
 assert.equal(d[i],before[i]);
 for(let q=1;q<=3;q++)assert(d[i+q]>=50&&d[i+q]<200);
}
assert(c(3,5)[1]>c(3,5)[3]); // warm practical
assert(c(12,5)[1]<c(12,5)[3]); // cool centre
assert(c(6,5)[1]<c(12,5)[1]); // directional edge
assert.deepEqual(c(1,3).slice(1),[128,128,128]); // open pit
const cold=api.bake(fixture({lights:[]})).image.data;
assert.deepEqual(c(6,5),c(6,5,cold)); // solid divider blocks spill
assert.notDeepEqual(c(5,5),c(5,5,cold)); // first wall catches light
assert.deepEqual(d,api.bake(fixture({lights:[L,L,L]})).image.data);
for(const alt of [{fl:0},{c:0xff3020},{c:0x80dfff},{i:0},{y:.2},{x:NaN}])
 assert.deepEqual(cold,api.bake(fixture({lights:[{...L,...alt}]})).image.data);
const colors=z=>z.group.children.map(o=>Array.from(o.instanceColor.array));
const cols=colors(zone),white=[1,1,1];
assert.notDeepEqual(cols[0],white);assert.notDeepEqual(cols[1],white);
assert.deepEqual(cols[2],white);assert.deepEqual(cols[3],white);
assert.equal(api.bake(zone),t);assert.deepEqual(cols,colors(zone));
for(const patch of [{kind:'town'},{world:1},{act:1},{train:1},{sea:1},{atlasN:0},{floor:0},{floor:51},{prolog10:1},{reg9:{T:{out:1}}}]){
 const z=fixture(patch);
 assert.deepEqual(api.bake(z).image.data,api.original(fixture(patch)).image.data);assert.deepEqual(colors(z),[white,white,white,white]);
}
console.log('524 OK: one AO read; original AO and neutral zones byte-exact; floor contact, occluded practical, no stacking, no duplicate tint.');
