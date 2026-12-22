/* 520 · Beş Emanet / session cosmetics. They dress the equipped item.
   No item creation, roll, save, combat stat, class alias or progression changes. */
const EMANET520=(()=>{
 const items=Object.freeze([
  ['sov-agit','sovalye','weapon','great','Ağıt Çeliği','Lament Steel'],
  ['sov-naos','sovalye','armor',null,'Matem Katedrali','Cathedral of Mourning'],
  ['sov-can','sovalye','helm',null,'Dilsiz Çan','Silent Bell'],
  ['cad-kutup','cadi','weapon','staff','Yarık Kutup','Split Pole'],
  ['cad-hilal','cadi','helm',null,'Tek Kanatlı Hilal','One-winged Crescent']
 ].map(([id,cls,slot,m,name,en])=>Object.freeze({id,cls,slot,m,name,en})));
 function match(cls,it){
  if(!it||it.kind!=='gear'||it.unid||it.cls&&it.cls!==cls)return null;
  for(const d of items)if(d.cls===cls&&it.slot===d.slot&&(!d.m||it.m===d.m&&it.cls===cls))return d;
  return null;
 }
 function build(d,ref,row){
  if(!items.includes(d)||!row)return null;
  const [wa,sh,head,z0]=row,weapon=!!d.m,armor=d.slot==='armor',sov=d.cls==='sovalye';
  const find=n=>ref?.skeleton?.bones?.findIndex(b=>b.name===n)??-1;
  const root=weapon?0:find(armor?'spine_03':'head');
  if(root<0)return null;
  const ink=sov?0x211d22:0x161f38,iron=sov?0x48464c:0x405477,
   polish=sov?0xa3a5ad:0x96b0d6,trim=sov?0xc19962:0xd9b67e,
   core=sov?0xff6027:0x6ddfff,light=sov?0xffda95:0xe1fbff;
  const pos=[],rgb=[],ix=[],joints=[],weights=[],color=new THREE.Color();
  let anchor=root,mix=0;
  function bone(i,w){anchor=i;mix=w;}
  function v(x,y,z,c,gain=1){
   const j=pos.length/3;
   if(weapon)pos.push(x,-z,y);else pos.push(x,y,z);
   color.setHex(c).convertSRGBToLinear().multiplyScalar(gain);
   rgb.push(color.r,color.g,color.b);
   if(!weapon){joints.push(root,anchor,0,0);weights.push(1-mix,mix,0,0);}
   return j;
  }
  // Swept beveled ribs with a variable cross section. Z points forward in
  // bind space for the two garments and along the item axis for the props.
  function rib(path,w,b,metal,edge,reverse=false){
   let p=-1;
   for(let i=0;i<path.length;i++){
    const [x,y,z,k=1]=path[i],a=path[Math.max(0,i-1)],q=path[Math.min(i+1,path.length-1)];
    const dx=q[0]-a[0],dy=q[1]-a[1],r=w*k/(Math.hypot(dx,dy)||1);
    const t=v(x+dy*r,y-dx*r,z,metal,.74);
    v(x,y,z+b*k,edge,1.24);v(x-dy*r,y+dx*r,z,metal,.96);v(x,y,z-b*k,reverse?edge:ink,.95);
    if(p<0)ix.push(t,t+1,t+2,t,t+2,t+3);
    else for(let h=0;h<4;h++){
     const j=(h+1)%4;ix.push(p+h,t+h,p+j,p+j,t+h,t+j);
    }
    p=t;
   }
   ix.push(p,p+2,p+1,p,p+3,p+2);
  }
  function jewel(x,y,z,w,h,c){
   const bottom=v(x,y-h,z,iron),top=v(x,y+h,z,light,1.3);
   for(let j=0;j<6;j++){
    const a=j*Math.PI/3;
    v(x+Math.sin(a)*w,y,z+Math.cos(a)*w,j%2?c:light,j%2?1.24:.72);
   }
   for(let i=0;i<6;i++){const a=top+1+i,q=top+1+(i+1)%6;ix.push(bottom,a,q,top,q,a);}
  }
  if(d.m==='great'){
   // Dark fuller, fluted aprons and broken-arch crossguard. Leave the
   // original end point and the full two-hand animation grip exposed.
   rib([[0,.17,0],[0,.36,0,1.17],[0,.83,0],[0,1.28,0,.86],[0,1.49,0,.18]],.109,.048,polish,iron,true);
   for(const k of [-1,1]){
    for(const side of [-1,1])rib([[k*.019,.24,side*.046],[k*.037,.44,side*.04],[k*.021,.72,side*.045],[k*.012,1.24,side*.039,.18]],
     .008,.005,trim,light,true);
    rib([[0,.18,0],[k*.087,.14,0],[k*.191,.171,0],[k*.243,.237,0,.32]],.033,.030,iron,trim,true);
    rib([[k*.069,.161,0],[k*.120,.236,0],[k*.117,.32,0],[k*.051,.427,0,.24]],.021,.025,iron,trim,true);
    rib([[k*.082,.192,0],[k*.172,.204,0],[k*.219,.268,0,.18]],.012,.017,iron,polish,true);
   }
   for(const t of [-1,1])jewel(0,.243,t*.051,.035,.073,core);
  }else if(armor){
   // Recessed chapel windows, a keel and three articulated half-vaults.
   const y=sh-.158,l=find('upperarm_l'),r=find('upperarm_r'),waist=find('spine_01');
   if(Math.min(l,r,waist)<0)return null;
   for(const s of [-1,1]){
    bone(root,0);
    for(let j=0;j<3;j++){
     const x=.042+.049*j,z=.247-.017*j;
     rib([[s*(x-.022),y-.111+.032*j,z,.59],[s*(x-.021),y+.035,z],
      [s*x,y+.103-j*.009,z-.012,.79],[s*(x+.021),y+.032,z-.011],
      [s*(x+.021),y-.087+.032*j,z-.017,.61]],.012,.013,ink,j===0?trim:polish);
    }
    bone(s===1?l:r,.36);
    for(let j=0;j<3;j++){
     const x=.16+j*.036,t=sh+.054-j*.043;
     rib([[s*(x-.038),t-.071,.141],[s*x,t+.041,.111],
      [s*(x+.075),t+.068,.064],[s*(x+.143),t+.005,.019],[s*(x+.158),t-.080,-.014,.51]],
      .046-j*.006,.04,iron,j===0?trim:polish);
    }
    bone(waist,.74);
    rib([[s*.022,wa+.063,.185],[s*.111,wa+.107,.184],[s*.185,wa+.13,.128,.45]],.025,.018,ink,trim);
   }
   bone(root,0);
   rib([[0,y-.152,.232,.19],[0,y-.078,.246],[0,y+.051,.251],[0,y+.146,.202,.48]],.035,.018,iron,trim);
   jewel(0,y+.022,.268,.026,.051,core);
  }else if(sov){
   // Bell-shaped brow; hollow cheek vents and an open central crest.
   for(const s of [-1,1]){
    rib([[0,head+.079,z0+.161],[s*.072,head+.105,z0+.139],
     [s*.136,head+.081,z0+.088],[s*.156,head+.035,z0-.003]],.027,.018,ink,trim);
    rib([[s*.130,head+.061,z0+.092],[s*.141,head-.017,z0+.102],
     [s*.107,head-.102,z0+.118],[s*.056,head-.112,z0+.122,.49]],.026,.024,iron,polish);
    for(let j=0;j<3;j++)rib([[s*(.046+.021*j),head+.008,z0+.152-.011*j],
     [s*(.035+.019*j),head-.086,z0+.138-.009*j,.48]],.010,.009,iron,trim);
    rib([[s*.09,head+.127,z0+.09],[s*.077,head+.208,z0+.04],
     [s*.021,head+.285,z0-.024,.26]],.027,.024,iron,trim);
   }
   jewel(0,head+.111,z0+.147,.019,.041,core);
  }else if(d.m==='staff'){
   // Two tapered branches with a large open gap, a small split prism
   // between them and a second counter-curve at the heel of the fork.
   rib([[0,.38,0,.63],[0,.615,0],[0,.719,0,.84]],.044,.041,iron,trim,true);
   for(const s of [-1,1]){
    rib([[0,.583,0],[s*.088,.717,0],[s*.181,.858,s*.016],
     [s*.203,1.01,s*.017],[s*.149,1.152,s*.02],[s*.109,1.239,s*.011,.16]],.032,.032,iron,polish,true);
    rib([[s*.019,.678,0],[s*.114,.722,0],[s*.195,.815,0,.27]],.014,.016,iron,trim,true);
    rib([[s*.155,.843,s*.025],[s*.149,.951,s*.028],[s*.092,1.052,s*.021,.23]],.014,.016,trim,light,true);
    jewel(s*.043,.926+s*.047,0,.031,.096,core);
   }
  }else{
   // One ascending lunar blade, one short counterweight, a broken
   // crescent over the temple. Nothing crosses the eye line.
   const a=head+.115;
   rib([[-.122,a-.036,.045],[-.102,a,.113],[.011,a+.016,.154],
    [.092,a+.029,.124],[.122,a+.019,.062]],.019,.013,iron,trim);
   rib([[.088,a+.016,.106],[.147,a+.052,.078],[.189,a+.127,.035],
    [.151,a+.193,.003],[.067,a+.225,-.012,.14]],.032,.021,iron,polish);
   rib([[.095,a+.018,.118],[.145,a+.135,.052],[.095,a+.167,.034,.19]],.013,.012,trim,light);
   rib([[-.106,a-.011,.081],[-.147,a+.019,.061],[-.176,a+.054,.019,.34]],.021,.02,iron,polish);
   jewel(-.136,a-.021,.084,.018,.033,core);
   jewel(.068,a+.041,.133,.022,.045,core);
  }
  const g=new THREE.BufferGeometry();
  g.name=d.id;
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  if(!weapon){
   g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(joints,4));
   g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(weights,4));
  }
  g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();return g;
 }
 return Object.freeze({items,build,match});
})();
let kmEmanetActive520;
{
 // The appearance belongs to this exact inventory object only. The WeakMap
 // is deliberately not serialised; no costume can be sold as extra loot.
 const chosen=new WeakMap(),rigs=new WeakMap(),owners=new WeakSet(),cache=new Map();
 kmEmanetActive520=it=>chosen.has(it);
 const ledger=EMANET520,slots=['weapon','armor','helm'];
 let seed=0x520b710;
 function geometry(d,ref){
  const a=ref.skeleton?.bones;
  const k=d.m?d.id:d.id+':'+['head','spine_03','spine_01','upperarm_l','upperarm_r'].map(n=>a.findIndex(b=>b.name===n)).join(',');
  let g=cache.get(k);
  if(!g){g=ledger.build(d,ref,GEAR223.rows[d.cls]);if(g)cache.set(k,g);}
  return g;
 }
 function make(d,ref){
  const g=geometry(d,ref);if(!g)return null;
  const mat=new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,metalness:.51,roughness:.49,side:THREE.DoubleSide});
  const mesh=d.m?new THREE.Mesh(g,mat):ref.clone(false);
  if(!d.m){mesh.geometry=g;mesh.material=mat;mesh.bind(ref.skeleton,ref.bindMatrix);}
  mesh.frustumCulled=false;mesh.castShadow=false;mesh.receiveShadow=false;mesh.userData={ol:1};
  mesh.name='emanet520_'+d.id;return mesh;
 }
 function sync(r,K){
  let active=rigs.get(K);
  // An uncustomized hero needs no per-slot work. A mounted rig still
  // reconciles removals, gear changes and switching characters.
  if(!active&&(!P||!owners.has(P)))return;
  const E=P?.rig===r&&MODE==='play'&&r.kgc===P.cls?P.eq:null;
  for(const slot of slots){
   const it=E?.[slot],d=it&&chosen.get(it);
   let mesh=active?.[slot];
   if(!d||d.slot!==slot||d!==ledger.match(r.kgc,it)||
      d.m&&(r.wm10!==d.m||r.wm498&&r.wm498!==d.m)){
    if(mesh)mesh.visible=false;
    continue;
   }
   const ref=d.m?r.weapon:K.parts['kg_'+slot];
   if(!ref||(!d.m&&(!ref.isSkinnedMesh||!ref.parent))){if(mesh)mesh.visible=false;continue;}
   if(!mesh){
    // Three allocates UUIDs with Math.random; keep these out of gameplay RNG.
    mesh=seeded(seed++,()=>make(d,ref));if(!mesh)continue;
    if(!active){active={};rigs.set(K,active);}
    active[slot]=mesh;
   }
   const host=d.m?ref:ref.parent;
   if(mesh.parent!==host)host.add(mesh);
   mesh.visible=true;
   // The standard body and base weapon stay put. Only the detachable 424
   // embellishment is occluded; its original fit restores it next frame.
   if(K.finish424?.[slot])K.finish424[slot].visible=false;
  }
 }
 const previous=eq170;
 eq170=function(r,K){
  const result=previous.apply(this,arguments);
  if(r.kgc==='sovalye'||r.kgc==='cadi')sync(r,K);
  return result;
 };
 const tip=tipFull;
 tipFull=function(S){
  const html=tip.apply(this,arguments),it=S?.it;
  if(PANEL!=='inv'||S?.src!=='eq'||!it||P?.eq?.[S.slot]!==it)return html;
  const d=ledger.match(P.cls,it);if(!d)return html;
  const on=chosen.get(it)===d,offset=html.indexOf('<div class="acts">');
  const text=on?T16('Görünümü çıkar','Remove look'):T16('Görünümü tak','Wear look');
  const card='<div style="margin:5px 0 3px"><button type="button" class="btn sm" data-emanet520="'+d.id+
   '" aria-pressed="'+on+'" style="min-height:36px;white-space:normal;width:100%;line-height:1.25;padding:5px 7px">'+
   text+' · '+T16(d.name,d.en)+'</button><small style="display:block;line-height:1.28;margin:3px 0">'+
   T16('Bu oturum için. Gücü değiştirmez.','This session only. No stat change.')+'</small></div>';
  return offset<0?html+card:html.slice(0,offset)+card+html.slice(offset);
 };
 const bind=bindPanel;
 bindPanel=function(){
  const result=bind.apply(this,arguments);
  if(PANEL==='inv'){
   const area=document.querySelector('#pBody #tip');
   if(area&&!area.dataset.emanetBound520){
    area.dataset.emanetBound520='1';
    area.addEventListener('click',e=>{
     const b=e.target.closest('[data-emanet520]');
     if(!b||b.inert||b.disabled||PANEL!=='inv'||MODE!=='play'||SEL?.src!=='eq')return;
     const it=SEL.it,d=ledger.match(P?.cls,it);
     if(!d||d.id!==b.dataset.emanet520||P.eq[SEL.slot]!==it)return;
     if(chosen.get(it)===d)chosen.delete(it);else{chosen.set(it,d);owners.add(P);}
     const r=P.rig;if(r?.kg170)eq170(r,r.kg170);
     renderPanel();
    });
   }
  }
  return result;
 };
}
