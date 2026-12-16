const T=require('../../../vendor/three-r147/build/three.min.js'),fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(require.resolve('./inventory-stage.js'),'utf8');
const slots=['weapon','helm','amulet','gloves','armor','ring1','boots','belt','ring2'];
for(const low of [false,true]){
 let now=0,frames=0,copy=0,broken=false,view,canvas;
 const game=new T.Scene(),root=new T.Group(),yaw=new T.Group(),body=new T.Group(),head=new T.Group();
 game.add(root);root.add(yaw);yaw.add(body);body.add(head);head.position.y=1.65;
 root.position.set(30,0,-55);yaw.rotation.y=1.37;
 const mesh=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial());body.add(mesh);
 const rig={root,yaw,body,head},P={rig,name:'Kül',cls:'sovalye',eq:{}};
 const target={},v=new T.Vector4(1,2,33,42),s=new T.Vector4(5,2,14,5);
 const R={domElement:{width:1024,height:480},autoClear:false,prev:target,sc:false,v:v.clone(),s:s.clone(),
 getPixelRatio:()=>low?.8:1.5,getActiveCubeFace:()=>0,getActiveMipmapLevel:()=>0,getRenderTarget(){return this.prev},
 getViewport(x){return x.copy(this.v)},getScissor(x){return x.copy(this.s)},getScissorTest(){return this.sc},
 setViewport(...a){this.v=a.length===1?a[0].clone():new T.Vector4(...a)},setScissor(...a){this.s=a.length===1?a[0].clone():new T.Vector4(...a)},
 setRenderTarget(x){this.prev=x},setScissorTest(b){this.sc=b},
 render(scene,cam){frames++;view=cam.position.clone();assert.equal(scene.children.includes(yaw),true);assert.equal(yaw.parent,root);
  assert.equal(this.prev,null);assert.ok(this.sc);scene.updateMatrixWorld();cam.updateMatrixWorld();
  for(const o of [root,head])assert.ok(Math.abs(o.getWorldPosition(new T.Vector3()).project(cam).y)<1);
  if(broken)throw Error('simulated GPU error');}};
 function restored(){assert.equal(R.prev,target);assert.ok(R.v.equals(v)&&R.s.equals(s));assert.ok(!R.sc&&!R.autoClear);assert.equal(yaw.parent,root);assert.equal(root.parent,game);assert.equal(yaw.rotation.y,1.37);}
 const bindings={},classes=new Set(),cells=slots.map(()=>({style:{}}));
 const box={classList:{add:x=>classes.add(x),remove:x=>classes.delete(x)},querySelectorAll:()=>cells,prepend(c){canvas=c;c.isConnected=true;c.parentNode=this}};
 const document={createElement:()=>({setPointerCapture(){},setAttribute(){},addEventListener(k,f){bindings[k]=f},getContext(){return {drawImage(){copy++}}}})};
 const ctx={P,document,renderer:R,THREE:T,LOW:low,DOLL:slots,SLN:{},T16:x=>x,performance:{now:()=>now},console:{warn:(k,e)=>{if(!broken||e.message!=='simulated GPU error')throw e}}};
 vm.runInNewContext(source+';this.stage=ashWardrobe',ctx);
 const a=ctx.stage,mount=()=>a.mount({querySelector:q=>q==='.doll5'?box:null});
 mount();assert.equal(new Set(cells.map(x=>x.style.gridArea)).size,9);
 for(let j=0;j<600;j++){now+=17;a.frame(rig);}
 assert.equal(frames,1);assert.equal(copy,1);restored();
 assert.ok(canvas.height<=(low?256:448));const initial=view;
 mount();now+=100;a.frame(rig);assert.equal(frames,1);
 const ev={isPrimary:true,button:0,pointerId:1,clientX:1,stopPropagation(){}};
 bindings.pointerdown(ev);for(let i=0;i<100;i++){bindings.pointermove({...ev,clientX:i});a.frame(rig);}
 now+=100;a.frame(rig);assert.notDeepEqual(view,initial);assert.equal(frames,3);restored();
 P.eq.helm={id:42};mount();now+=100;a.frame(rig);assert.equal(copy,4);
 canvas.isConnected=false;now+=200;a.frame(rig);assert.equal(copy,4);
 mount();rig.kg170={s:{id:800}};broken=true;a.frame(rig);restored();assert.ok(!classes.has('ashPainted'));
 console.log('low',low,'600 stationary frames: 1 portrait; 9 slots, remount, gesture, equipment and error recovery OK');
}
