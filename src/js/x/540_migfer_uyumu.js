/* 540 · Koleksiyon başlıkları gerçek baş kemiğine oturur; kuşanılan yuvanın gücüne dokunmaz. */
const KMHELM540=(()=>{
 const T=THREE,chosen=new WeakMap(),envelopes=new WeakMap(),clips=new WeakMap();let current=null,serial=0x540000;
 function options(cls,it){
  if(!['sovalye','cadi'].includes(cls)||it?.kind!=='gear'||it.slot!=='helm'||it.unid||it.cls&&it.cls!==cls)return [];
  if(!clips.has(KMEQUIP200.list(cls)))clips.set(KMEQUIP200.list(cls),KMEQUIP200.list(cls).filter(d=>d.kind==='helm'&&/^(knight|witch)-helm-/.test(d.id)));
  return clips.get(KMEQUIP200.list(cls));
 }
 function head(K){
  if(envelopes.has(K))return envelopes.get(K);
  const mesh=K.parts.kg_base,bone=K.bones.find(e=>e.n==='head')?.b;
  if(!mesh?.isSkinnedMesh||!bone)return null;
  const i=mesh.skeleton.bones.indexOf(bone),g=mesh.geometry,p=g.getAttribute('position'),j=g.getAttribute('skinIndex'),w=g.getAttribute('skinWeight');
  if(i<0||!p||!j||!w)return null;
  const box=new T.Box3(),a=new T.Vector3();
  for(let k=0;k<p.count;k++){
   let q=0;if(j.getX(k)===i)q+=w.getX(k);if(j.getY(k)===i)q+=w.getY(k);if(j.getZ(k)===i)q+=w.getZ(k);if(j.getW(k)===i)q+=w.getW(k);
   if(q>=.70)box.expandByPoint(a.fromBufferAttribute(p,k));
  }
  const size=box.getSize(new T.Vector3());
  if(box.isEmpty()||Math.min(size.x,size.y,size.z)<.025)return null;
  const v={bone,box,size,mid:box.getCenter(new T.Vector3()),skin:mesh,bind:new T.Matrix4().multiplyMatrices(mesh.skeleton.boneInverses[i],mesh.bindMatrix)};
  envelopes.set(K,v);return v;
 }
 function dispose(root){
  const materials=new Set(),geos=new Set();
  root.traverse(m=>{if(m.isMesh){geos.add(m.geometry);for(const v of [].concat(m.material))materials.add(v);}});
  geos.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
 }
 function fit(d,H){
  const g=seeded(serial++,()=>d.make()),first=g.children.find(o=>o.isMesh);
  if(!first){dispose(g);return null;}
  g.updateMatrixWorld(true);
  const a=new T.Vector3(),b=new T.Box3(),p=first.geometry.getAttribute('position');
  for(let i=0;i<p.count;i++)b.expandByPoint(a.fromBufferAttribute(p,i).applyMatrix4(first.matrixWorld));
  const u=b.getSize(new T.Vector3()),origin=b.getCenter(new T.Vector3()),witch=d.cls==='cadi',family=+d.id.split('-')[2],
   open=witch&&family!==4,eye=H.box.min.y+H.size.y*.61,
   pivot=witch?.02:.046;
  if(u.x<=0||u.z<=0){dispose(g);return null;}
  const dstY=H.box.min.y+H.size.y*(witch?.54:.49),dstZ=H.mid.z-.003,
   sx=H.size.x*(witch?1.13:1.19)/u.x,sz=H.size.z*(witch?1.16:1.19)/u.z,
   sy=(H.box.max.y+H.size.y*.05-dstY)/Math.max(.01,b.max.y-pivot);
  const root=seeded(serial++,()=>new T.Group()),meshes=[];g.traverse(o=>{if(o.isMesh)meshes.push(o);});
  for(const o of meshes){
   const geo=o.geometry;geo.applyMatrix4(o.matrixWorld);const attr=geo.getAttribute('position');
   for(let i=0;i<attr.count;i++){
    a.fromBufferAttribute(attr,i);
    let x=(a.x-origin.x)*sx,y=(a.y-pivot)*sy,z=(a.z-origin.z)*sz;
    // Keep a visor in front of the nose without widening the whole helmet.
    if(!witch&&y<0&&z>-.10*H.size.z)y*=family===1||family===5?1.53:1.20;
    x=T.MathUtils.clamp(x,-H.size.x*.79,H.size.x*.79);
    z=T.MathUtils.clamp(z,-H.size.z*.69,H.size.z*.80);
    y=T.MathUtils.clamp(y,-H.size.y*(witch?.84:.70),H.size.y*(witch?.97:.73));
    attr.setXYZ(i,H.mid.x+x,dstY+y,dstZ+z);
   }
   if(open&&o===first&&geo.index){
    const old=geo.index,inds=[];
    const inside=i=>attr.getZ(i)>H.mid.z+H.size.z*.025&&attr.getY(i)<eye&&Math.abs(attr.getX(i)-H.mid.x)<H.size.x*.58;
    for(let i=0;i<old.count;i+=3){const x=old.getX(i),y=old.getX(i+1),z=old.getX(i+2);if(!inside(x)&&!inside(y)&&!inside(z))inds.push(x,y,z);}
    geo.setIndex(inds);
   }
   attr.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();
   o.removeFromParent();o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1);root.add(o);
  }
  root.name='km-helm540-'+d.id;return root;
 }
 function select(cls,it,id){
  if(!it)return false;if(!id){chosen.delete(it);return true;}
  if(!options(cls,it).some(d=>d.id===id))return false;
  chosen.set(it,id);return true;
 }
 function release(){
  if(!current)return;
  for(const [m,mask] of current.mask)m.layers.mask=mask;
  current.anchor.removeFromParent();dispose(current.anchor);current=null;
 }
 function sync(r,K){
  const p=P,it=p?.eq?.helm,id=it&&chosen.get(it);
  if(!p||r!==p.rig||MODE!=='play'||!id){if(current?.r===r)release();return;}
  if(current&&(current.r!==r||current.K!==K||current.it!==it||current.id!==id))release();
  if(!current){
   const d=options(p.cls,it).find(q=>q.id===id),H=d&&head(K);if(!H)return;
   const g=fit(d,H);if(!g)return;
   const anchor=seeded(serial++,()=>new T.Group());anchor.name='Headwear fitting socket';anchor.matrixAutoUpdate=false;anchor.matrix.copy(H.bind);anchor.add(g);H.bone.add(anchor);
   current={r,K,it,id,anchor,mask:new Map()};
  }
  const ref=K.parts.kg_helm;
  const hide=m=>{if(m&&!current.mask.has(m)){current.mask.set(m,m.layers.mask);m.layers.mask=0;}};
  hide(ref);hide(K.forged223?.helm);hide(K.finish424?.helm);
  const siblings=ref?.parent?.children,legacy=p.cls==='cadi'?'emanet520_cad-hilal':'emanet520_sov-can';
  if(siblings&&(current.len!==siblings.length||current.siblings!==siblings)){
   current.len=siblings.length;current.siblings=siblings;
   // The previous Emanet selection stays in its own session state.
   for(const o of siblings)if(o.name===legacy)hide(o);
  }
 }
 const eq=eq170;eq170=function(r,K){const out=eq.apply(this,arguments);if(r===P?.rig||r===current?.r)sync(r,K);return out;};
 const title=showTitle;showTitle=function(){release();return title.apply(this,arguments);};
 const tip=tipFull;tipFull=function(S){
  const html=tip.apply(this,arguments),it=S?.it;
  if(PANEL!=='inv'||S?.src!=='eq'||S.slot!=='helm'||it!==P?.eq?.helm)return html;
  const entries=options(P.cls,it);if(!entries.length)return html;
  const id=chosen.get(it)||'',off=html.indexOf('<div class="acts">');
  const card='<label style="display:block;margin:5px 0 3px"><span>'+T16('Başlık görünümü','Headwear appearance')+'</span><select data-helm540 style="min-height:44px;width:100%;margin:2px 0 3px" aria-label="'+T16('Başlık görünümü','Headwear appearance')+'"><option value="">'+T16('Özgün görünüm','Original appearance')+'</option>'+entries.map(d=>'<option value="'+esc(d.id)+'"'+(id===d.id?' selected':'')+'>'+esc(d.name)+'</option>').join('')+'</select><small>'+T16('Yalnız bu oturumda. Gücü değiştirmez.','This session only. No stat change.')+'</small></label>';
  return off<0?html+card:html.slice(0,off)+card+html.slice(off);
 };
 const bind=bindPanel;bindPanel=function(){
  const out=bind.apply(this,arguments),el=PANEL==='inv'&&document.querySelector('#pBody #tip [data-helm540]');
  if(el)el.onchange=()=>{
   const it=SEL?.it,r=P?.rig;
   if(PANEL==='inv'&&MODE==='play'&&SEL?.src==='eq'&&it===P?.eq?.helm&&select(P.cls,it,el.value)&&r?.kg170)eq170(r,r.kg170);
  };
  return out;
 };
 return Object.freeze({currentId:it=>chosen.get(it)||null,options,select,head,fit,dispose});
})();
