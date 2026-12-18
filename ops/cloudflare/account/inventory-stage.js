// Borrow the live model after its weapon/armor bindings have been applied.
// Use the existing back buffer just before the game paints it. No readPixels,
// extra WebGL context, mesh clone, timer, or independent animation loop.
const ashWardrobe=(()=>{
 const draw=renderer.render;
 let canvas,ctx,stage,cam,key,rim,focus,vp,clip,dirty=false,angle=-.32,stamp=-Infinity;
 let player,model,skin,signature,drag=null,failed=false;
 function setup(){
  canvas=document.createElement('canvas');
  canvas.className='ashEffigy';canvas.tabIndex=0;
  ctx=canvas.getContext('2d',{alpha:false});
  stage=new THREE.Scene();stage.background=new THREE.Color(0x211d1b);
  cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,20);
  key=new THREE.DirectionalLight(0xffe3b6,1.65);
  rim=new THREE.DirectionalLight(0xb4d8ff,2.15);
  stage.add(new THREE.HemisphereLight(0xfff2dd,0x917762,1.05),key,rim);
  focus=new THREE.Vector3();vp=new THREE.Vector4();clip=new THREE.Vector4();
  canvas.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return;
   e.stopPropagation();canvas.setPointerCapture(e.pointerId);
   drag={id:e.pointerId,x:e.clientX,start:angle};
  });
  canvas.addEventListener('pointermove',e=>{
   if(drag?.id!==e.pointerId)return;
   e.stopPropagation();angle=drag.start-(e.clientX-drag.x)*.019;dirty=true;
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;});
  canvas.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return;
   e.stopPropagation();e.preventDefault();
   angle=e.key==='Home'?-.32:angle+(e.key==='ArrowLeft'?1:-1)*Math.PI/8;dirty=true;
  });
 }
 function mount(doll){
  const box=doll.querySelector('.doll5');
  if(!box||!P)return;
  try{
   if(!canvas)setup();
   if(!ctx)return;
   const id=P.rig?.root?.id;
   if(player!==id){angle=-.32;player=id;}
   const next=DOLL.map(k=>P.eq[k]?.id??'-').join('/')+'|'+P.cloak;
   if(signature!==next){signature=next;dirty=true;}
   const title=doll.querySelector('.invHead615');
   if(title){
    title.textContent=P.name||CLASSES[P.cls].n;
    const label=document.createElement('small');
    label.textContent=CLASSES[P.cls].n+'  ·  '+T16('Sv. ','Lv. ')+P.lvl;
    title.append(label);
   }
   const positions={helm:[1,1],armor:[1,2],gloves:[1,3],belt:[1,4],boots:[1,5],
    amulet:[3,1],weapon:[3,2],ring1:[3,4],ring2:[3,5]};
   box.querySelectorAll('.ds').forEach((el,i)=>{
    const k=DOLL[i],p=positions[k];if(!p)return;
    el.style.gridArea=p[1]+' / '+p[0];el.title=SLN[k];
   });
   canvas.setAttribute('aria-label',T16('Karakteri döndürmek için sürükle','Drag to rotate character'));
   const hint=document.createElement('span');hint.className='ashTurn';hint.textContent='↶  ◇  ↷';
   box.prepend(canvas,hint);
   drag=null;failed=false;
   box.classList.add('ashVault');if(model===id&&model!=null)box.classList.add('ashPainted');
  }catch(e){console.warn('inventory layout',e);}
 }
 function frame(r){
  if(!canvas?.isConnected||failed||!r?.root||r.kgw||!r.root.visible)return;
  const id=r.root.id,asset=r.kg170?.s?.id??r.gm?.obj?.id;
  // A cached portrait may outlive changes in orientation, display DPR or render scale.
  // Repaint only if the final portrait raster size actually changes.
  const src=renderer.domElement,ratio=renderer.getPixelRatio();
  const height=Math.floor(Math.min(LOW?256:448,src.height,src.width/.78)/ratio);
  const width=Math.floor(height*.78),w=Math.floor(width*ratio),h=Math.floor(height*ratio);
  if(!dirty&&model===id&&skin===asset&&canvas.width===w&&canvas.height===h)return;
  const now=performance.now();
  if(now-stamp<(LOW?66:40))return;
  stamp=now;
  try{paint(r,width,height,w,h);model=id;skin=asset;dirty=false;canvas.parentNode.classList.add('ashPainted');}
  catch(e){failed=true;model=null;canvas.parentNode?.classList.remove('ashPainted');console.warn('inventory portrait',e);}
 }
 // Pose only the borrowed portrait. Equipment stays attached; world matrices are restored
 // before returning to the game's render, even on a failed raster copy.
 function pose(r){
  const K=r.kg170,head=K?.bones?.find(x=>x.n==='head')?.b;
  const cls=P?.cls, knight=cls==='sovalye';
  if(!head||!r.body||!r.yaw||(cls!=='sovalye'&&cls!=='cadi'))return ()=>{};
  const bones=[r.body,head],valid=typeof leg180==='function'&&typeof solveLeg180==='function';
  const legs=valid?['l','r'].map(side=>leg180(K,side)):[];
  for(const L of legs)if(L)bones.push(L.u,L.l,L.f);
  const original=bones.map(b=>b.quaternion.clone());
  const restore=()=>{bones.forEach((b,i)=>b.quaternion.copy(original[i]));r.root.updateMatrixWorld(true);};
  try{
   // Broad, upright Knight; subtle counter-lean and offset stand for the Witch.
   // Adjusting the full body carrier keeps actual weapon/shield sockets in the pose.
   r.body.rotateX(knight?-.045:.022);
   r.body.rotateZ(knight?.024:-.072);
   r.root.updateMatrixWorld(true);
   const basis=r.yaw.getWorldQuaternion(new THREE.Quaternion()),
     sideAxis=new THREE.Vector3(1,0,0).applyQuaternion(basis),
     foreAxis=new THREE.Vector3(0,0,1).applyQuaternion(basis);
   const parent=head.parent?.getWorldQuaternion(new THREE.Quaternion());
   if(parent){
    const turn=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),knight?-.11:.22);
    turn.multiply(new THREE.Quaternion().setFromAxisAngle(sideAxis,knight?.055:-.05));
    head.quaternion.premultiply(parent.clone().invert().multiply(turn).multiply(parent)).normalize();
   }
   for(let i=0;i<legs.length;i++){
    const L=legs[i];if(!L)continue;
    const foot=L.f.getWorldPosition(new THREE.Vector3()),hip=L.u.getWorldPosition(new THREE.Vector3());
    const knee=L.l.getWorldPosition(new THREE.Vector3()).sub(hip),sign=i===0?1:-1;
    const goal=foot.addScaledVector(sideAxis,sign*(knight?.087:.041))
      .addScaledVector(foreAxis,knight?(i===0?.033:-.035):(i===0?.105:-.045));
    solveLeg180(L,goal,1,.125,knee);
   }
   r.root.updateMatrixWorld(true);
  }catch(e){restore();throw e;}
  return restore;
 }
 function paint(r,width,height,w,h){
  const R=renderer,src=R.domElement;
  if(!w||!h)throw Error('no drawing buffer');
  const prev=R.getRenderTarget(),face=R.getActiveCubeFace(),mip=R.getActiveMipmapLevel();
  R.getViewport(vp);R.getScissor(clip);
  const test=R.getScissorTest(),auto=R.autoClear,len=stage.children.length;
  let restore=()=>{};
  try{
  restore=pose(r);
  const baseAngle=P?.cls==='cadi'?.25:0;
  const yaw=(r.yaw?.rotation.y||0)+angle+baseAngle,s=Math.sin(yaw),c=Math.cos(yaw);
  const head=r.kg170?.bones?.find(x=>x.n==='head')?.b||r.head;
  r.root.updateMatrixWorld(true);
  const floor=r.root.matrixWorld.elements[13],headY=head?.matrixWorld?.elements[13]-floor;
  const tall=headY>1&&headY<3?headY*1.23:1.98;
  focus.setFromMatrixPosition(r.root.matrixWorld);focus.y+=tall*.49;
  const half=tall*.61;cam.top=half;cam.bottom=-half;cam.right=half*w/h;cam.left=-cam.right;
  cam.position.set(focus.x+s*5,focus.y+(P?.cls==='sovalye'?.08:.26),focus.z+c*5);cam.lookAt(focus);cam.updateProjectionMatrix();
  key.position.set(s*3-c*2,4,c*3+s*2);rim.position.set(c*2-s*3,2,-s*2-c*3);
   // Keep original parents, skeletons, layers, materials and world coordinates.
   for(const obj of r.root.children)if(obj===r.yaw||obj.isSkinnedMesh||obj===r.body)stage.children.push(obj);
   if(stage.children.length===len)throw Error('missing rig');
   R.setRenderTarget(null);R.setViewport(0,0,width,height);R.setScissor(0,0,width,height);R.setScissorTest(true);R.autoClear=true;
   draw.call(R,stage,cam);
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
   ctx.drawImage(src,0,src.height-h,w,h,0,0,w,h);
  }finally{
   try{restore();}finally{
    stage.children.length=len;
    R.autoClear=auto;R.setViewport(vp);R.setScissor(clip);R.setScissorTest(test);R.setRenderTarget(prev,face,mip);
   }
  }
 }
 return {mount,frame};
})();
