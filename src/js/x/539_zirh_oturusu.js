/* 539 · Catalogue cuirass families re-cut on authentic GLB topology.
   One existing draw, stock bone weights, UVs, cloth, boots and cape.
   No reward, stat, save or animation change. */
const ARMOR539=(()=>{
 const shape={
  sovalye:{waist:1.04,shoulder:1.52,width:.248,metal:0x9b9c9f,trim:0xbe9c77},
  cadi:{waist:1.00,shoulder:1.40,width:.204,metal:0x949eb2,trim:0x9bbbbd}
 };
 const tones={
  sovalye:[[0x82817f,0xb39469],[0x77797b,0x927e62],[0x72534d,0xa88469],[0x7f7e77,0xbc8d56],[0x556c5e,0x9b997c],[0x6d655d,0xad8465]],
  cadi:[[0x6e7d8d,0x9bb3b0],[0x597d81,0x88aaaa],[0x77758c,0xa5a1ad],[0x795f59,0xae8e77],[0x6b7482,0x8fa4b0],[0x6e667c,0xa497b1]]
 };
 const fitted=new WeakMap();let active=null,owner=null;
 const component=(a,i,k)=>k===0?a.getX(i):k===1?a.getY(i):k===2?a.getZ(i):a.getW(i);
 const cap=it=>Math.max(1,Math.min(5,1+Math.floor((it.il||1)/20),1+Math.max(0,it.rar||0)));
 function options(cls,it){return shape[cls]&&it?.kind==='gear'&&it.slot==='armor'&&!it.unid&&(!it.cls||it.cls===cls)?
  KMEQUIP200.list(cls).filter(d=>d.kind==='armor'&&d.tier<=cap(it)):[];}
 function select(cls,it,id){if(!it)return false;if(!id){fitted.delete(it);return true;}
  if(!options(cls,it).some(e=>e.id===id))return false;fitted.set(it,id);return true;}
 const ramp=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
 const line=(v,w)=>1-ramp(Math.abs(v),w*.30,w);
 const wrap=v=>v-Math.round(v);
 function motif(cls,f,x,y){
  const ax=Math.abs(x);
  if(cls==='sovalye')switch(f){
  case 0:return line(y-(.65-.32*ax),.088)*.92+line(ax-(.30+.36*y),.075)*.55;
  case 1:return line(wrap(y*3.4-ax*.42),.17)*.86+line(ax-.63,.084)*.45;
  case 2:return line(Math.abs(x)*1.05+Math.abs(y-.57)*1.8-.55,.071)+line(x,.113)*ramp(y,.24,.52)*.46;
  case 3:return line(y-(.50+.35*Math.cos(x*2.1)),.097)+line(y+.12*ax-.31,.071)*.51;
  case 4:return line(Math.abs(x)-(.82-.63*y),.107)*.83+line(y-(.32+.25*ax),.079)*.64;
  default:return line(wrap(ax*2.65+(1-y)*.82),.17)*.82+line(ax-.14,.077)*.63;
  }
  switch(f){
  case 0:return line(wrap(y*3.7+ax*.48),.18)*.79+line(ax-.27-.37*y,.071)*.57;
  case 1:return line(x-.57*Math.sin(y*3.2-.6),.09)*.84+line(ax+.2*y-.59,.095)*.53;
  case 2:return line(wrap(x*2.4+(x<0?-1:1)*Math.sin(y*5)*.13),.16)*.70+line(y-.43,.07)*.44;
  case 3:return line(y-(.60-.44*ax*ax),.088)+line(y-(.47-.35*ax*ax),.079)*.65;
  case 4:return line(Math.hypot(x*.81,(y-.53)*1.65)-.33,.081)+line(Math.hypot(x*.81,(y-.53)*1.65)-.54,.084)*.50;
  default:return line(wrap(ax*2.5-y*.63),.16)*.78+line(ax+.14*Math.cos(y*6)-.31,.073)*.60;
  }
 }
 function make(ref,entry,cls){
  const C=shape[cls],src=ref?.geometry,stock=ref?.material,tier=entry?.tier||0;
  if(!C||entry?.kind!=='armor'||!ref?.isSkinnedMesh||!stock?.clone||!src?.attributes?.skinWeight||!src.attributes.skinIndex||!src.attributes.normal||tier<1||tier>5)return null;
  const bones=ref.skeleton.bones,eligible=new Set();
  for(let j=0;j<bones.length;j++)if(/^spine_0[123]$|^pelvis$/.test(bones[j].name))eligible.add(j);
  if(eligible.size<3)return null;
  const g=src.clone(),pos=g.attributes.position,n=g.attributes.normal,W=g.attributes.skinWeight,I=g.attributes.skinIndex;
  const existing=src.attributes.color,colors=new Float32Array(pos.count*3),depths=new Float32Array(pos.count),scale=tier/5;
  if(typeof entry.id!=='string'||!entry.id.startsWith((cls==='cadi'?'witch':'knight')+'-armor-')){g.dispose();return null;}
  const parts=entry.id.split('-'),f=Number(parts[2])-(cls==='cadi'?1:0);
  if(!Number.isInteger(f)||f<0||f>5){g.dispose();return null;}
  const metal=new THREE.Color(tones[cls][f][0]),trim=new THREE.Color(tones[cls][f][1]);
  let touched=0,maxRelief=0;
  for(let i=0;i<pos.count;i++){
   let skin=0;for(let k=0;k<4;k++)if(eligible.has(component(I,i,k)))skin+=component(W,i,k);
   const x=pos.getX(i)/C.width,y=(pos.getY(i)-C.waist)/(C.shoulder-C.waist),z=pos.getZ(i);
   // No back/cape, cuff, hem or arm work. The window fades before the edge.
   const mask=ramp(skin,.64,.91)*ramp(y,.07,.23)*(1-ramp(y,.83,.98))*
    (1-ramp(Math.abs(x),.76,1.16))*ramp(z,.046,.119)*ramp(n.getZ(i),.09,.43);
   let r=existing?existing.getX(i):1,b=existing?existing.getZ(i):1,v=existing?existing.getY(i):1;
   if(mask>0){
    const relief=Math.min(1,motif(cls,f,x,y)),etch=1-ramp(relief,.30,.71),
     depth=mask*relief*(.0018+scale*.0042),metalMix=mask*(.10+relief*(.15+scale*.19));
    depths[i]=depth;maxRelief=Math.max(maxRelief,depth);touched++;
    r=r*(1-metalMix)+(metal.r*.86+trim.r*.10)*metalMix;
    v=v*(1-metalMix)+(metal.g*.86+trim.g*.10)*metalMix;
    b=b*(1-metalMix)+(metal.b*.86+trim.b*.10)*metalMix;
    const dark=1-mask*etch*.10;r*=dark;v*=dark;b*=dark;
   }
   colors[3*i]=r;colors[3*i+1]=v;colors[3*i+2]=b;
  }
  if(touched<20){g.dispose();return null;}
  // 213 can deform the original robe in-place. Share those live positions
  // and normals; only the small chest relief is added before GPU skinning.
  g.setAttribute('position',src.attributes.position);g.setAttribute('normal',src.attributes.normal);
  g.setAttribute('color',new THREE.BufferAttribute(colors,3));g.setAttribute('armorRelief539',new THREE.BufferAttribute(depths,1));
  if(g.boundingSphere)g.boundingSphere.radius+=maxRelief;
  const mat=stock.clone();mat.userData={...stock.userData};mat.vertexColors=true;
  mat.onBeforeCompile=function(sh){
   stock.onBeforeCompile.call(this,sh);
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float armorRelief539;')
    .replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.z += armorRelief539;');
  };
  mat.customProgramCacheKey=()=>stock.customProgramCacheKey()+':armor539';
  return {geometry:g,material:mat,metrics:{touched,maxRelief}};
 }
 function release(){
  if(!active)return;const a=active;if(a.ref.geometry===a.geometry)a.ref.geometry=a.source;
  if(a.ref.material===a.material)a.ref.material=a.stock;
  if(a.emanet&&a.emanet.layers.mask===0)a.emanet.layers.mask=a.emanetMask;
  a.geometry.dispose();a.material.dispose();active=null;
 }
 const oldEq=eq170;
 eq170=function(r,K){
  // Previous clothing hooks must see their own geometry, not a new 539
  // mesh each frame. Some update position buffers in-place (213 robe).
  if(active&&r===P?.rig&&active.ref.geometry===active.geometry)active.ref.geometry=active.source;
  const res=oldEq.apply(this,arguments);
  const p=P,it=p?.eq?.armor;
  if(r!==p?.rig)return res;
  const id=it&&fitted.get(it);
  if(!id||!shape[p.cls]||r.kgc!==p.cls||MODE!=='play'){if(active)release();owner=p;return res;}
  const normal=K.parts.kg_armor,basic=K.parts.kg_start_armor;
  const ref=basic&&it.kmStarter225===1?basic:normal;
  if(!ref?.isSkinnedMesh)return res;
  if(!active||active.ref!==ref||active.it!==it||active.id!==id||owner!==p||ref.geometry!==active.source||ref.material!==active.material){
   release();owner=p;
   const entry=options(p.cls,it).find(d=>d.id===id);if(!entry)return res;
   const out=make(ref,entry,p.cls);if(!out)return res;
   active={...out,ref,it,id,source:ref.geometry,stock:ref.material};
   ref.material=out.material;
  }
  ref.geometry=active.geometry;ref.visible=true;
  if(basic&&normal) (ref===basic?normal:basic).visible=false;
  if(K.forged223?.armor)K.forged223.armor.visible=false;
  // The 223 mantle belongs to its old cuirass. 223 restores it when the fit is cleared.
  if(K.forged223?.cape)K.forged223.cape.visible=false;
  if(K.finish424?.armor)K.finish424.armor.visible=false;
  if(p.cls==='sovalye'&&!active.emanet&&ref.parent){
   const overlay=ref.parent.children.find(o=>o.name==='emanet520_sov-naos');
   if(overlay?.isMesh){active.emanet=overlay;active.emanetMask=overlay.layers.mask;overlay.layers.mask=0;}
  }
  if(K.panel213)K.panel213.visible=false;
  for(const m of K.kafes||[])m.visible=false;
  return res;
 };
 const oldTip=tipFull;
 tipFull=function(S){
  const html=oldTip.apply(this,arguments),it=S?.it,cls=P?.cls;
  if(PANEL!=='inv'||S?.src!=='eq'||S.slot!=='armor'||!it||it!==P?.eq?.armor)return html;
  const choices=options(cls,it);if(!choices.length)return html;
  const current=fitted.get(it)||'',off=html.indexOf('<div class="acts">');
  const card='<label style="display:block;margin:5px 0 3px"><span>'+T16('Vücuda oturan kuşanım','Fitted armor look')+'</span><select data-armor539 style="min-height:38px;width:100%;margin:2px 0 3px" aria-label="'+T16('Zırh görünümü','Armor appearance')+'"><option value="">'+T16('Özgün görünüm','Original appearance')+'</option>'+choices.map(d=>'<option value="'+esc(d.id)+'"'+(current===d.id?' selected':'')+'>'+esc(d.name)+'</option>').join('')+'</select><small>'+T16('Bu oturum için. Seviye ve nadirlik arttıkça yeni işçilikler açılır.','Session only. Higher levels and rarity unlock new finishes.')+'</small></label>';
  return off<0?html+card:html.slice(0,off)+card+html.slice(off);
 };
 const oldBind=bindPanel;
 bindPanel=function(){
  const res=oldBind.apply(this,arguments),el=PANEL==='inv'&&document.querySelector('#pBody #tip [data-armor539]');
  if(el)el.onchange=()=>{
   const it=SEL?.it;
   if(PANEL!=='inv'||MODE!=='play'||SEL?.src!=='eq'||it!==P?.eq?.armor||!select(P.cls,it,el.value))return;
   const r=P.rig;if(r?.kg170)eq170(r,r.kg170);
  };
  return res;
 };
 return Object.freeze({currentId:it=>fitted.get(it)||null,options,make,select});
})();
