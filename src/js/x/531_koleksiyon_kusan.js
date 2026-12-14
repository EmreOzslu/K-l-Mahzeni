/* 531 · Koleksiyon görünümleri: yerel oturum, gerçek donanım üstünde, güç ve tutuş değişmez. */
const KMLOOK531=(()=>{
 const mapping={
  sovalye:['sword','axe','mace','hammer',null,'spear',null,null,'great',null],
  cadi:['staff','staff','staff','staff','wand','wand','orb','staff',null,'tome']
 };
 const chosen=new WeakMap();let current=null,owner=null,serial=0x531a0;
 function type(it){return it?.m||(it?.base&&baseOf(it.base)?.m)||'';}
 function variant(d,cls){
  if(d?.kind!=='weapon')return null;
  const key=d.id.split('-'),a=Number(key[2])-(cls==='cadi'?1:0);return mapping[cls]?.[a]||null;
 }
 function options(cls,it){if(!mapping[cls]||it?.kind!=='gear'||it.slot!=='weapon'||it.unid||it.cls&&it.cls!==cls)return [];
  const m=type(it);if(!mapping[cls].includes(m))return [];
  return KMEQUIP200.list(cls).filter(d=>variant(d,cls)===m);
 }
 function dispose(g,cls){const mats=new Set();g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)for(const m of [].concat(o.material))mats.add(m);});if(cls==='cadi'||g.userData.kmTextured538)mats.forEach(m=>m.dispose());}
 function release(){if(!current)return;const {g,hidden,cls}=current;g.parent?.remove(g);for(const [child,mask] of hidden)child.layers.mask=mask;
  dispose(g,cls);current=null;
 }
 function stockBounds(host){
  const out=new THREE.Box3(),box=new THREE.Box3(),inv=new THREE.Matrix4(),m=new THREE.Matrix4();
  host.updateWorldMatrix(true,true);inv.copy(host.matrixWorld).invert();
  host.traverseVisible(o=>{if(!o.isMesh||!o.geometry)return;const geo=o.geometry;if(!geo.boundingBox)geo.computeBoundingBox();
   if(geo.boundingBox){m.multiplyMatrices(inv,o.matrixWorld);out.union(box.copy(geo.boundingBox).applyMatrix4(m));}});
  return out;
 }
 function fit(d,cls,m,host){
  const live=stockBounds(host);if(live.isEmpty())return null;
  const g=seeded(serial++,()=>d.make()),raw=new THREE.Box3(),sample=new THREE.Vector3();
  g.updateMatrixWorld(true);
  g.traverse(o=>{const a=o.isMesh&&o.geometry.getAttribute('position');if(a)
   for(let k=0;k<a.count;k++)raw.expandByPoint(sample.fromBufferAttribute(a,k).applyMatrix4(o.matrixWorld));});
  if(raw.isEmpty()){dispose(g,cls);return null;}
  const start=raw.min.y,end=raw.max.y;
  if(m==='orb'||m==='tome'){
   const size=raw.getSize(new THREE.Vector3()),target=live.getSize(new THREE.Vector3()),mid=raw.getCenter(new THREE.Vector3()),dst=live.getCenter(new THREE.Vector3());
   const k=Math.min(target.x/size.x,target.y/size.y,target.z/size.z);
   if(!(k>0&&Number.isFinite(k))){dispose(g,cls);return null;}
   g.scale.setScalar(k);g.position.copy(dst).addScaledVector(mid,-k);
  }else{
   const grip=cls==='cadi'?(m==='wand'?-.34:-.33):-.13,
    last=Math.max(.12,live.max.z),tail=Math.min(-.045,live.min.z);
   const kF=last/Math.max(.01,end-grip),kB=-tail/Math.max(.01,grip-start);
   const sw=Math.min(kF,Math.max(.06,(live.max.x-live.min.x)*1.28/Math.max(.01,raw.max.x-raw.min.x)));
   const sd=Math.min(kF,Math.max(.06,(live.max.y-live.min.y)*1.25/Math.max(.01,raw.max.z-raw.min.z)));
   // Bake the preview +Y axis into live +Z, with independent grip-to-tip and grip-to-pommel fit.
   g.updateMatrixWorld(true);const meshes=[];g.traverse(o=>{if(o.isMesh)meshes.push(o);});
   const root=new THREE.Group(),v=new THREE.Vector3();
   for(const o of meshes){
    const geom=o.geometry;geom.applyMatrix4(o.matrixWorld);const pos=geom.attributes.position;
    for(let k=0;k<pos.count;k++){v.fromBufferAttribute(pos,k);const z=(v.y-grip)*(v.y>=grip?kF:kB);pos.setXYZ(k,v.x*sw,-v.z*sd,z);}
    pos.needsUpdate=true;geom.computeVertexNormals();geom.computeBoundingBox();geom.computeBoundingSphere();
    o.removeFromParent();o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1);root.add(o);
   }
   root.name='km-look531-'+d.id;root.userData.kmTextured538=g.userData.kmTextured538;return root;
  }
  g.name='km-look531-'+d.id;return g;
 }
 function select(cls,it,id){if(!id){chosen.delete(it);return true;}const d=options(cls,it).find(q=>q.id===id);if(!d)return false;chosen.set(it,d.id);return true;}
 function sync(r){
  const p=P,it=p?.eq?.weapon,host=r?.weapon,cls=p?.cls,id=it&&chosen.get(it),m=it&&type(it);
  if(!p||r!==p.rig)return;
  if(!host||!id||MODE!=='play'||(r.wm498||r.wm10)!==m||owner&&owner!==p){release();owner=p;return;}
  if(!current||current.id!==id||current.host!==host){
   release();
   const d=options(cls,it).find(q=>q.id===id);
   if(!d)return;
   const g=fit(d,cls,m,host);if(!g)return;
   current={id,host,g,cls,hidden:new Map(),seen:new WeakSet()};owner=p;host.add(g);
  }
  for(const child of host.children)if(child!==current.g&&!current.seen.has(child)){
   current.seen.add(child);child.traverse(o=>{if(o.isMesh){current.hidden.set(o,o.layers.mask);o.layers.mask=0;}});
  }
 }
 const eq=eq170;eq170=function(r,K){const result=eq.apply(this,arguments);if(r===P?.rig)sync(r);return result;};
 const set=setWeapon;setWeapon=function(r){if(current&&r.weapon===current.host)release();return set.apply(this,arguments);};
 const tip=tipFull;tipFull=function(S){
  const html=tip.apply(this,arguments),it=S?.it,cls=P?.cls;
  if(PANEL!=='inv'||S?.src!=='eq'||S.slot!=='weapon'||it!==P?.eq?.weapon)return html;
  const choices=options(cls,it);if(!choices.length)return html;
  const current=chosen.get(it)||'',off=html.indexOf('<div class="acts">');
  const card='<label style="display:block;margin:5px 0 3px"><span>'+T16('Koleksiyon görünümü','Collection appearance')+'</span><select data-look531 style="min-height:38px;width:100%;margin:2px 0 3px" aria-label="'+T16('Koleksiyon görünümü','Collection appearance')+'"><option value="">'+T16('Özgün görünüm','Original appearance')+'</option>'+choices.map(d=>'<option value="'+esc(d.id)+'"'+(current===d.id?' selected':'')+'>'+esc(d.name)+'</option>').join('')+'</select><small>'+T16('Yalnız bu oturumda. Gücü değiştirmez.','This session only. No stat change.')+'</small></label>';
  return off<0?html+card:html.slice(0,off)+card+html.slice(off);
 };
 const bind=bindPanel;bindPanel=function(){
  const result=bind.apply(this,arguments),el=PANEL==='inv'&&document.querySelector('#pBody #tip [data-look531]');
  if(el)el.onchange=()=>{
   const it=SEL?.it;if(PANEL!=='inv'||MODE!=='play'||SEL?.src!=='eq'||it!==P?.eq?.weapon||!select(P.cls,it,el.value))return;
   const r=P.rig;if(r?.kg170)eq170(r,r.kg170);else sync(r);
  };
  return result;
 };
 return Object.freeze({currentId:it=>chosen.get(it)||null,options,variant,fit,select});
})();
