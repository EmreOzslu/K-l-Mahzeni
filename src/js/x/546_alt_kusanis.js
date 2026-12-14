/* 546 · 538's original lower-equipment families on the stock animated GLB.
   Same topology, UVs, skinning, sole and draw count. Styling is session-only. */
const KMLOWER546=(()=>{
 const classes=['sovalye','cadi'], chosen=new WeakMap();
 const bands={sovalye:{boots:[.026,.92],legs:[.33,.90],belt:[.997,1.173]},cadi:{boots:[.025,.47],legs:[.22,.76],belt:[.852,.996]}};
 const tones={sovalye:[[0x626c65,0xb09673],[0x5f666b,0x91836e],[0x684c41,0xb18160]],cadi:[[0x666c86,0x98a6ae],[0x4d636e,0x87a5a4],[0x63556d,0xab97a9]]};
 const active=new Map(),choiceCache=new Map();
 const beltNames={sovalye:[['Dövme perçinli kuşak','Forged rivet belt'],['Sarnıç tokası','Cistern clasp'],['Ocak örgüsü','Hearth braid']],cadi:[['Sis örgüsü','Mist braid'],['Paratoner kopçası','Rod clasp'],['Gece bağı','Night tie']]};
 const suffix=[['Yolcu','Wayfarer'],['Nöbetçi','Watch'],['Usta','Master'],['Yeminli','Oathbound'],['Son Ocak','Last Hearth']];
 const clamp=v=>Math.max(0,Math.min(1,v));
 const smooth=(v,a,b)=>{const q=clamp((v-a)/(b-a));return q*q*(3-2*q)};
 const ridge=(d,w)=>1-smooth(Math.abs(d),w*.27,w);
 const repeated=(v,w)=>ridge(v-Math.round(v),w);
 const cmp=(a,i,k)=>k===0?a.getX(i):k===1?a.getY(i):k===2?a.getZ(i):a.getW(i);
 function options(cls,it,kind){
  if(!classes.includes(cls)||it?.kind!=='gear'||it.unid||(it.cls&&it.cls!==cls)||
     !((it.slot==='boots'&&['boots','legs'].includes(kind))||(it.slot==='belt'&&kind==='belt')))return [];
  const grade=Math.max(1,Math.min(5,1+Math.floor((it.il||1)/20),1+Math.max(0,it.rar||0)));
  const key=cls+':'+kind+':'+grade;
  if(!choiceCache.has(key)){
   const entries=kind==='belt'?beltNames[cls].flatMap(([tr,en],f)=>suffix.map(([t,e],j)=>Object.freeze({id:cls+'-belt-'+f+'-'+j,cls,kind,tier:j+1,name:tr+' · '+t,en:en+' · '+e}))):KMART538.list(cls).filter(x=>x.kind===kind);
   choiceCache.set(key,Object.freeze(entries.filter(x=>x.tier<=grade)));
  }
  return choiceCache.get(key);
 }
 function select(cls,it,kind,id){
  if(!it||!['boots','legs','belt'].includes(kind))return false;
  if(id&&!options(cls,it,kind).some(x=>x.id===id))return false;
  const v=chosen.get(it)||{};if(id)v[kind]=id;else delete v[kind];
  if(Object.keys(v).length)chosen.set(it,v);else chosen.delete(it);
  return true;
 }
 function motif(f,k,h,x,theta){
  if(k==='belt'){
   if(f===0)return repeated(theta*4.2,.16)*ridge(h-.52,.24);
   if(f===1)return ridge(Math.abs(x)+Math.abs(h-.52)*.81-.31,.09)+ridge(h-.17,.085)*.3;
   return repeated(theta*3.2+h*.72,.15)*.8+repeated(theta*3.2-h*.72,.15)*.6;
  }
  if(f===0)return ridge(h-(.47+.19*Math.cos(theta*2.3-.25)),.09)+ridge(h-.80,.07)*.6;
  if(f===1)return repeated(h*3.1+Math.abs(x)*.62,.17)*.8+ridge(x,.13)*.51;
  return ridge(Math.abs(x)-(.72-.48*h),.13)+ridge(h-.59,.075)*.6;
 }
 function make(ref,entry,cls){
  const source=ref?.geometry,attr=source?.attributes,stock=ref?.material,k=entry?.kind,f=+(entry?.id?.split('-')[2]);
  if(!classes.includes(cls)||entry?.cls!==cls||!bands[cls][k]||!Number.isInteger(f)||f<0||f>2||
     !ref?.isSkinnedMesh||!attr?.position||!attr.normal||!attr.skinWeight||!attr.skinIndex||!stock?.clone||!source.index||
     entry.tier<1||entry.tier>5)return null;
  const allow=k==='belt'?/^(pelvis|spine_0[1-3]|thigh_[lr])$/:k==='boots'?/^(thigh|calf|foot|ball)_[lr]$/:/^(thigh|calf)_[lr]$/;
  const ids=new Set();ref.skeleton.bones.forEach((b,i)=>{if(allow.test(b.name))ids.add(i);});
  if(ids.size<2)return null;
  const [bottom,top]=bands[cls][k],p=attr.position,n=attr.normal,W=attr.skinWeight,I=attr.skinIndex,old=attr.color;
  const color=new Float32Array(3*p.count),rel=new Float32Array(2*p.count);
  const [base,detail]=tones[cls][f].map(c=>new THREE.Color(c));
  // Cadı's robe and shoes are only touched in the original visible, weighted islands.
  // No vertical extrusion; stock foot-to-ground contacts are untouched.
  const limit=k==='legs'?(cls==='cadi'?.0027:.0038):k==='belt'?.0047:.0052;
  let deformed=0,maxOffset=0,lowest=Infinity;
  for(let i=0;i<p.count;i++){
   let ownership=0;for(let j=0;j<4;j++)if(ids.has(cmp(I,i,j)))ownership+=cmp(W,i,j);
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),h=(y-bottom)/(top-bottom);
   let mask=smooth(ownership,.67,.94)*smooth(h,.025,.13)*(1-smooth(h,.88,.99));
   if(k==='legs')mask*=smooth(z,.035,.095)*smooth(n.getZ(i),.05,.58);
   if(k==='boots')mask*=smooth(y,.034,.072);
   if(cls==='cadi'&&k==='boots')mask*=1-smooth(y,.238,.365);
   let r=old?.getX(i)??1,g=old?.getY(i)??1,b=old?.getZ(i)??1;
   if(mask>0){
    const a=x*(k==='belt'?4.6:8),theta=Math.atan2(x,z+.014),v=clamp(motif(f,k,h,a,theta));
    const paint=mask*(.27+.30*v),c=base.clone().lerp(detail,.20+.71*v);
    r+=(c.r-r)*paint;g+=(c.g-g)*paint;b+=(c.b-b)*paint;
    let depth=limit*(.48+.52*entry.tier/5)*mask*v;
    const nx=n.getX(i),nz=n.getZ(i);
    if(k==='boots'&&y<.082)depth*=smooth(y,.055,.083);
    rel[2*i]=depth*nx;rel[2*i+1]=depth*nz;
    if(depth>0){deformed++;maxOffset=Math.max(maxOffset,Math.hypot(rel[2*i],rel[2*i+1]));lowest=Math.min(lowest,y);}
   }
   color[3*i]=r;color[3*i+1]=g;color[3*i+2]=b;
  }
  if(deformed<12||maxOffset<.0001)return null;
  const geometry=new THREE.BufferGeometry();
  for(const [name,a] of Object.entries(attr))geometry.setAttribute(name,a);
  geometry.setIndex(source.index);geometry.setAttribute('color',new THREE.BufferAttribute(color,3));
  geometry.setAttribute('kmRelief546',new THREE.BufferAttribute(rel,2));
  for(const group of source.groups)geometry.addGroup(group.start,group.count,group.materialIndex);
  geometry.setDrawRange(source.drawRange.start,source.drawRange.count);
  const material=stock.clone();material.userData={...stock.userData};material.vertexColors=true;
  material.onBeforeCompile=function(sh){
   stock.onBeforeCompile.call(this,sh);
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 kmRelief546;')
    .replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.xz += kmRelief546;');
  };
  material.customProgramCacheKey=()=>stock.customProgramCacheKey()+':lower546';
  if(source.boundingSphere){geometry.boundingSphere=source.boundingSphere.clone();geometry.boundingSphere.radius+=maxOffset;}
  return {geometry,material,metrics:{deformed,maxOffset,lowest}};
 }
 function release(kind){
  const q=active.get(kind);if(!q)return;
  if(q.ref.geometry===q.geometry)q.ref.geometry=q.source;
  if(q.ref.material===q.material)q.ref.material=q.stock;
  q.geometry.dispose();q.material.dispose();active.delete(kind);
 }
 const equip=eq170;
 eq170=function(r,K){
  const local=r===P?.rig;
  // Native starter cloth on kg_base wraps any unknown material. Run it
  // against its stock reference; never let it recursively wrap this finish.
  if(local)for(const q of active.values())if(q.owner===K&&q.ref.material===q.material)q.ref.material=q.stock;
  const out=equip.apply(this,arguments);
  if(!local)return out;
  const cls=P.cls, eq=MODE==='play'&&r.kgc===cls?P.eq:null;
  if(!eq&&active.size===0)return out;
  for(const kind of ['boots','legs','belt']){
   const it=eq?.[kind==='legs'?'boots':kind],id=it&&chosen.get(it)?.[kind];
   const ref=K.parts[kind==='legs'?'kg_base':'kg_'+kind],old=active.get(kind);
   if(!id||!ref?.visible){if(old)release(kind);continue;}
   if(old?.owner===K&&old.ref===ref&&old.it===it&&old.id===id&&ref.geometry===old.geometry&&ref.material===old.stock){
    ref.material=old.material;continue;
   }
   if(old)release(kind);
   const entry=options(cls,it,kind).find(d=>d.id===id);if(!entry)continue;
   const q=make(ref,entry,cls);if(!q)continue;
   active.set(kind,{...q,owner:K,ref,it,id,source:ref.geometry,stock:ref.material});ref.geometry=q.geometry;ref.material=q.material;
  }
  return out;
 };
 const tip=tipFull;
 const labels={boots:['Çizme işçiliği','Boot finish'],legs:['Alt katman işçiliği','Lower-layer finish'],belt:['Kemer işçiliği','Belt finish']};
 tipFull=function(S){
  const h=tip.apply(this,arguments),it=S?.it,cls=P?.cls,slot=S?.slot;
  if(PANEL!=='inv'||S?.src!=='eq'||it!==P?.eq?.[slot]||!['boots','belt'].includes(slot))return h;
  const kinds=slot==='boots'?['boots','legs']:['belt'];
  const cards=kinds.map(kind=>{
   const list=options(cls,it,kind);if(!list.length)return '';
   const value=chosen.get(it)?.[kind]||'';
   return '<label style="display:block;margin:5px 0"><span>'+T16(...labels[kind])+'</span><select data-lower546="'+kind+'" style="width:100%;min-height:38px" aria-label="'+T16(...labels[kind])+'"><option value="">'+T16('Özgün görünüm','Original appearance')+'</option>'+list.map(d=>'<option value="'+esc(d.id)+'"'+(value===d.id?' selected':'')+'>'+esc(d.en?T16(d.name,d.en):d.name)+'</option>').join('')+'</select></label>';
  }).join('');
  if(!cards)return h;
  const part=cards+'<small>'+T16('Bu oturum için görseldir. Eşyanın gücünü değiştirmez.','This appearance lasts for the session. Item power does not change.')+'</small>',at=h.indexOf('<div class="acts">');
  return at<0?h+part:h.slice(0,at)+part+h.slice(at);
 };
 const bind=bindPanel;
 bindPanel=function(){
  const out=bind.apply(this,arguments);if(PANEL!=='inv')return out;
  for(const el of document.querySelectorAll('#pBody #tip [data-lower546]'))el.onchange=()=>{
   const it=SEL?.it;if(MODE!=='play'||SEL?.src!=='eq'||it!==P?.eq?.[SEL.slot]||!select(P.cls,it,el.dataset.lower546,el.value))return;
   if(P.rig?.kg170)eq170(P.rig,P.rig.kg170);
  };
  return out;
 };
 const oldDispose=disposeRig;
 disposeRig=function(r){
  if(r?.kg170?.parts)for(const [kind,q] of active)if(Object.values(r.kg170.parts).includes(q.ref))release(kind);
  return oldDispose.apply(this,arguments);
 };
 return Object.freeze({currentId:(it,kind)=>chosen.get(it)?.[kind]||null,options,make,select});
})();
