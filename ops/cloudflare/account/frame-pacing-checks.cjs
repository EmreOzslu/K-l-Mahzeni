// Run with node frame-pacing-checks.cjs [source HTML]. Uses the game's own Three r147.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const T=require('../../../vendor/three-r147/build/three.min.js');
const src=fs.readFileSync(process.argv[2]||require.resolve('../../../index.html'),'utf8');
function part(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i+1);assert.ok(i>=0&&j>i,a);return s.slice(i,j);}
(async()=>{
 const html=(await import('./frame-pacing.mjs')).patchFramePacing(src);
 const renderer={shadowMap:{enabled:false}},scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.1,100);
 const zone={group:new T.Group(),anim:[]};scene.add(zone.group);
 const cut=fs.readFileSync(require.resolve('./occlusion-cutout.js'),'utf8');
 const boot=part(html,'const DEC17=', '/* bölge değişince eski bölgenin')+
  part(html,'function flat17(g0)','function flat17i(')+cut;
 const ctx={THREE:T,scene,camera,renderer,Z:zone,FPS17:{L:31},XTICK:[],P:{rig:{root:new T.Group()}},MODE:'play',keepSet21:()=>new Set(),performance,console};
 vm.runInNewContext(boot+';this.stats=DEC17.st;',ctx);
 const geo=new T.BoxGeometry(),mat=new T.MeshLambertMaterial(),group=zone.group;
 for(let i=0;i<120;i++){const m=new T.Mesh(geo,mat);m.position.x=i/10;group.add(m);}
 ctx.dec17(zone);assert.equal(ctx.stats.parts,120);
 scene.onBeforeRender(renderer,scene,camera);
 for(let i=0;i<10;i++)ctx.XTICK[0]();
 assert.equal(ctx.stats.heal,0);assert.notEqual(zone.dec17[0].mesh.material,mat);
 group.children[0].position.x+=2;scene.updateMatrixWorld(true);
 for(let i=0;i<10;i++)ctx.XTICK[0]();
 assert.equal(ctx.stats.heal,1);assert.equal(group.children[0].layers.mask,1);assert.notEqual(group.children[0].material,mat);
 const im=new T.InstancedMesh(geo,mat,2000),matrix=new T.Matrix4(),color=new T.Color();
 im.userData.ch12=1;
 for(let i=0;i<im.count;i++){im.setMatrixAt(i,matrix.makeTranslation(i%100-50,0,-2-i%17));im.setColorAt(i,color.setHex(i));}
 group.add(im);
 function get(s){return Function('THREE','renderer',part(s,'function fineList12(z)','{const _rn=render;render=function()')+';return [fineList12,fineDraw12,fineRestore12]')(T,renderer);}
 const api=[get(src),get(html)],states=api.map(a=>a[0](zone)[0]);
 const pm=new T.Matrix4();
 for(let j=0;j<100;j++){
  camera.position.x=Math.floor(j/4)-10;camera.updateMatrixWorld();
  pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  renderer.shadowMap.enabled=im.castShadow=j===45;
  if(j===65){im.setMatrixAt(12,matrix.makeTranslation(0,0,-10));im.instanceMatrix.needsUpdate=true;}
  const output=api.map((a,k)=>{
   a[1](states[k],pm);
   const data=[im.instanceMatrix.array.slice(0,im.count*16),im.instanceColor.array.slice(0,im.count*3)];
   a[2](states[k]);assert.equal(im.count,2000);return data;
  });
  assert.deepEqual(output[0],output[1]);
 }
 const list=group.children.slice(0,120),batch={im:{},list};
 list.forEach((o,i)=>{o.position.set(i-60,0,-10);});scene.updateMatrixWorld(true);
 batch.im.instanceMatrix={array:new Float32Array(120*16)};
 ctx.SU71={on:true,f:1,hid:new Set(),keys:new Map([[1,batch]])};ctx.ashDrawPrefix=()=>{};
 vm.runInNewContext(part(html,'function suVis71','const _sm71')+part(html,'const ashCrowdFr=', 'XTICK.push(dt=>{if((SU71.t'),ctx);
 scene.onBeforeRender(renderer,scene,camera);
 const n=ctx.SU71.live;
 assert.equal(n,list.filter(o=>new T.Frustum().setFromProjectionMatrix(pm).intersectsObject(o)).length);
 renderer.shadowMap.enabled=batch.im.castShadow=true;ctx.SU71.f++;
 scene.onBeforeRender(renderer,scene,camera);assert.equal(ctx.SU71.live,120);
 const queue=[];let calls=0;
 const transition=Function('requestAnimationFrame','warm17','let Z,ashWarmSeq=0,switchZone=z=>Z=z;'+html.split('\n').find(l=>l.includes('++ashWarmSeq'))+';return switchZone')(f=>queue.push(f),()=>calls++);
 transition({});transition({});queue.forEach(f=>f());assert.equal(calls,1);
 console.log('120 merged props, one intentional change, 100 view checks, crowd 120 ->',n,'with shadows -> 120, transition OK');
})().catch(e=>{console.error(e);process.exitCode=1;});
