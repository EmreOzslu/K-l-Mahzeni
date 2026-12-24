/* P45-06 procedural asset prep A/B: exact 538 source, native Canvas and r147 WebGL.
   BASE_ROOT points to comparison checkout, otherwise pinned exact git commit.
   KM_CHROMIUM=/path/chrome is required; this is CPU/asset preparation, not FPS. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),base=process.env.BASE_ROOT||null,sha='68351ef218465d3f5251c1ee5ff489553d7b07dc',file='src/js/x/538_alt_takim_dokular.js';
const read=(r,p)=>r?fs.readFileSync(path.join(r,p),'utf8'):require('node:child_process').execFileSync('git',['show',sha+':'+p],{cwd:root,encoding:'utf8'});
const old=read(base,file),fresh=read(root,file),catalog=read(base,'src/js/x/529_ekipman_koleksiyonu.js'),chrome=process.env.KM_CHROMIUM;
assert(chrome,'KM_CHROMIUM required for real Canvas/WebGL');
function compileSource(s,measure){if(measure){const i=s.indexOf('function source('),j=s.indexOf('function type('),pre=s.slice(0,i),post=s.slice(j);let mid=s.slice(i,j);
 mid=mid.replace('const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);','const noise=()=>{const v=((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);C.noise++;C.rng=(Math.imul(C.rng^seed,16777619))>>>0;return v;};');
 mid=mid.replace('clamp=v=>Math.min(255,Math.max(0,v))','clamp=v=>{C.clamp++;return Math.min(255,Math.max(0,v))}');
 mid=mid.replace('function field(k,x,y){','function field(k,x,y){C.field++;');
 // Count calls with a wrapper that returns exactly Math.floor.
 mid=mid.replaceAll('Math.floor(','countFloor(');
 mid=mid.replace('const key=cls+', 'const countFloor=v=>{C.floor++;return Math.floor(v)};const key=cls+');
 if(mid.includes('for(const [xx,yy,len,angle,w] of marks)'))mid=mid.replace('const dx=(x-xx+96)%64-32,dy=(y-yy+96)%64-32,r=Math.cos(angle),s=Math.sin(angle);','C.markTrig+=2;C.markMod+=2;const dx=(x-xx+96)%64-32,dy=(y-yy+96)%64-32,r=Math.cos(angle),s=Math.sin(angle);');
 else {mid=mid.replace('dx[i]=(i-xx+96)%64-32;dy[i]=(i-yy+96)%64-32;','C.markMod+=2;dx[i]=(i-xx+96)%64-32;dy[i]=(i-yy+96)%64-32;');mid=mid.replace('return[dx,dy,len,Math.cos(angle),Math.sin(angle),w];','C.markTrig+=2;return[dx,dy,len,Math.cos(angle),Math.sin(angle),w];');}
 s=pre+mid+post.replace('function type(m){','function type(m){C.type++;');
 }
 // Test-only access to the actual private source; no production API altered.
 return s.replace('return Object.freeze({finish,list:cls=>designs[cls]||[]});','return Object.freeze({finish,list:cls=>designs[cls]||[],source});');
}
(async()=>{const {chromium}=require('playwright'),b=await chromium.launch({headless:true,executablePath:chrome,args:['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:640,height:480}}),errors=[];p.on('pageerror',e=>errors.push(String(e)));
 try{
 await p.route('**/*',r=>r.abort());await p.goto('about:blank');await p.addScriptTag({content:read(root,'vendor/three-r147/build/three.min.js')});
 const proof=await p.evaluate(([oldCount,newCount,oldRaw,newRaw,cat])=>{
  const T=THREE,keys=[];for(const cls of ['sovalye','cadi'])for(const kind of ['iron','brass','cloth','leather','glass'])for(const style of [0,1])keys.push([cls,kind,style]);
  const stats=()=>({noise:0,rng:2166136261,field:0,floor:0,markTrig:0,markMod:0,clamp:0,type:0});
  const make=(code,C,withCat=false)=>Function('THREE','C','seeded',code+'\n'+(withCat?cat:'')+'\nreturn {a:KMART538,c:'+(withCat?'KMEQUIP200':'null')+'}')(T,C,(_,f)=>f());
  const A=stats(),B=stats(),a=make(oldCount,A,true),c=make(newCount,B,true);let rgbaBytes=0,cacheHits=0;
  const same=(x,y,label)=>{if(x.length!==y.length)throw Error(label+' length');for(let i=0;i<x.length;i++)if(!Object.is(x[i],y[i]))throw Error(label+' diff '+i+': '+x[i]+' '+y[i]);};
  const texInfo=t=>[t.name,t.image.width,t.image.height,t.encoding,t.wrapS,t.wrapT,t.anisotropy,t.magFilter,t.minFilter,t.generateMipmaps,t.flipY,t.version];
  const rgba=t=>t.image.getContext('2d').getImageData(0,0,t.image.width,t.image.height).data;
  for(const key of keys){const x=a.a.source(...key),y=c.a.source(...key);for(const k of ['albedo','bump','rough']){same(rgba(x[k]),rgba(y[k]),key+' '+k);same(texInfo(x[k]),texInfo(y[k]),key+' config');rgbaBytes+=rgba(x[k]).length;}if(a.a.source(...key)!==x||c.a.source(...key)!==y)throw Error('cache identity');cacheHits++;}
  const coldA={...A},coldB={...B};if(A.rng!==B.rng||A.noise!==B.noise)throw Error('noise drift');
  function observe(api,C,cls,tiers){
   const g=new T.Group(),shared=new T.MeshStandardMaterial({color:0x798aaa,metalness:.75}),other=new T.MeshStandardMaterial({color:0x774422,metalness:.1}),geom=new T.BoxGeometry(.14,.29,.17);geom.deleteAttribute('uv');
   for(let i=0;i<100;i++)g.add(new T.Mesh(geom,i%10===0?other:shared));const arr=new T.Mesh(geom,[shared,other]);g.add(arr);
   const before=C.type;api.finish(g,cls,tiers);if(arr.material.length!==2||arr.material[0]!==shared||arr.material[1]!==other)throw Error('array material ownership');
   const mats=new Map(),ids=[];g.traverse(o=>{if(!o.isMesh||Array.isArray(o.material))return;if(!mats.has(o.material))mats.set(o.material,mats.size);ids.push(mats.get(o.material));});
   return {types:C.type-before,ids,uv:Array.from(geom.attributes.uv.array),original:[shared.map,other.map],maps:[...mats.keys()].map(m=>[m.map?.name,m.bumpMap?.name,m.roughnessMap?.name,m.color.toArray(),m.emissiveIntensity,m.roughness,m.bumpScale])};
  }
  const matA=observe(a.a,A,'sovalye',3),matB=observe(c.a,B,'sovalye',3);if(matA.types!==100||matB.types!==2)throw Error('material classification count');
  for(const k of ['ids','uv','original','maps'])if(JSON.stringify(matA[k])!==JSON.stringify(matB[k]))throw Error('material identity/uv '+k);
  if(matA.original.some(Boolean)||matB.original.some(Boolean))throw Error('original material mutated');
  const mat=(m)=>[m.type,m.color?.toArray(),m.metalness,m.roughness,m.emissive?.toArray(),m.emissiveIntensity,m.bumpScale,m.map?.name,m.bumpMap?.name,m.roughnessMap?.name,m.transparent,m.opacity,m.side];
  let models=0,attributes=0,modelTypes=[A.type,B.type],modelNodes=0;const samples=[];
  function compareModel(x,y,label){const xs=[],ys=[],xa=new Map(),ya=new Map();x.traverse(n=>xs.push(n));y.traverse(n=>ys.push(n));if(xs.length!==ys.length)throw Error('nodes '+label);modelNodes+=xs.length;
   for(let i=0;i<xs.length;i++){const p=xs[i],q=ys[i];same(p.position.toArray(),q.position.toArray(),label+' position '+i);same(p.quaternion.toArray(),q.quaternion.toArray(),label+' quat '+i);same(p.scale.toArray(),q.scale.toArray(),label+' scale '+i);if(p.isMesh!==q.isMesh||p.visible!==q.visible)throw Error('mesh/visibility');if(!p.isMesh)continue;
    if(!xa.has(p.material))xa.set(p.material,xa.size);if(!ya.has(q.material))ya.set(q.material,ya.size);if(xa.get(p.material)!==ya.get(q.material)||JSON.stringify(mat(p.material))!==JSON.stringify(mat(q.material)))throw Error('mesh material '+label);
    for(const [name,v] of Object.entries(p.geometry.attributes)){const w=q.geometry.attributes[name];if(!w||v.itemSize!==w.itemSize||v.normalized!==w.normalized)throw Error('attr '+name);same(v.array,w.array,label+' attr '+name);attributes+=v.array.length;}if(!!p.geometry.index!==!!q.geometry.index)throw Error('index missing');if(p.geometry.index){same(p.geometry.index.array,q.geometry.index.array,label+' index');attributes+=p.geometry.index.array.length;}
   }
   if(xa.size!==ya.size||x.userData.kmTextured538!==y.userData.kmTextured538)throw Error('model ownership');models++;
  }
  for(const cls of ['sovalye','cadi']){
   const al=a.a.list(cls),bl=c.a.list(cls);if(al.length!==30||bl.length!==30)throw Error('lower list');for(let i=0;i<al.length;i++){const aa=al[i],bb=bl[i];if(aa.id!==bb.id||aa.name!==bb.name)throw Error('descriptor drift');const x=aa.make(),y=bb.make();compareModel(x,y,aa.id);if([0,7,14,15,22,29].includes(i))samples.push([x,y,aa.id]);}
   const la=a.c.list(cls),lb=c.c.list(cls);if(la.length!==lb.length)throw Error('catalog size');for(let i of [0,15,30,45,60]){const aa=la[i],bb=lb[i];if(!aa||aa.id!==bb?.id)throw Error('catalog ID');const x=aa.make(),y=bb.make();compareModel(x,y,aa.id);if(i===0||i===30||i===60)samples.push([x,y,aa.id]);}
  }
  modelTypes=[A.type-modelTypes[0],B.type-modelTypes[1]];
  const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(256,192);R.setClearColor(0x151925);const S=new T.Scene(),cam=new T.PerspectiveCamera(42,256/192,.01,50);S.add(new T.AmbientLight(0xeadfd7,1.05));const light=new T.DirectionalLight(0xffffff,2.1);light.position.set(2,4,5);S.add(light);const gl=R.getContext();let drawCalls=0,triangles=0,webglBytes=0,nonEmpty=0;
  for(const [x,y,id] of samples){const box=new T.Box3().setFromObject(x),center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()),d=Math.max(size.x,size.y,size.z);cam.position.copy(center).add(new T.Vector3(.72,.45,2.8).multiplyScalar(Math.max(.15,d)));cam.lookAt(center);
   const frames=[];for(const o of [x,y]){S.add(o);R.render(S,cam);const px=new Uint8Array(256*192*4);gl.readPixels(0,0,256,192,gl.RGBA,gl.UNSIGNED_BYTE,px);const er=gl.getError();if(er)throw Error('GL '+er);frames.push({px,draw:R.info.render.calls,tri:R.info.render.triangles});S.remove(o);}
   same(frames[0].px,frames[1].px,id+' WebGL');if(frames[0].draw!==frames[1].draw||frames[0].tri!==frames[1].tri)throw Error('draw parity');drawCalls+=frames[1].draw;triangles+=frames[1].tri;webglBytes+=frames[1].px.length;const background=frames[1].px.slice(0,4);if(frames[1].px.some((v,i)=>v!==background[i%4]))nonEmpty++;
  }R.dispose();
  function timed(code){const u=make(code,stats());const start=performance.now(),all=[];for(const key of keys)all.push(u.a.source(...key));const elapsed=performance.now()-start;for(const q of all){q.albedo.dispose();q.bump.dispose();q.rough.dispose();}return elapsed;}
  timed(oldRaw);timed(newRaw);const oldMs=[],newMs=[];for(let i=0;i<9;i++){if(i%2){newMs.push(timed(newRaw));oldMs.push(timed(oldRaw))}else{oldMs.push(timed(oldRaw));newMs.push(timed(newRaw));}}
  const median=x=>[...x].sort((a,b)=>a-b)[4];
  return {keys:keys.length,cacheHits,canvasRGBABytes:rgbaBytes,metrics:{before:coldA,after:coldB,sharedMaterial:[matA.types,matB.types],actualModelMaterial:modelTypes},models,modelNodes,attributeValues:attributes,webgl:{frames:samples.length,nonEmpty,rgba: webglBytes,drawCalls,triangles,errors:0},timing:{oldMs,newMs,median:[median(oldMs),median(newMs)]}};
 },[compileSource(old,true),compileSource(fresh,true),compileSource(old,false),compileSource(fresh,false),catalog]);
 assert.deepEqual(errors,[]);assert.equal(proof.keys,20);assert.equal(proof.canvasRGBABytes,983040);assert.equal(proof.models,70);assert.equal(proof.webgl.nonEmpty,proof.webgl.frames);
 assert.equal(proof.metrics.before.noise,proof.metrics.after.noise);assert.equal(proof.metrics.before.rng,proof.metrics.after.rng);
 for(const k of ['field','floor','markTrig','markMod','clamp'])assert(proof.metrics.after[k]<proof.metrics.before[k],k);
 assert(proof.metrics.actualModelMaterial[1]<proof.metrics.actualModelMaterial[0]);assert(proof.timing.median[1]<proof.timing.median[0]);console.log(JSON.stringify(proof));
 }finally{await p.close();await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
