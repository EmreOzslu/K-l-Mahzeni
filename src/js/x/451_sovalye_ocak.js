/* 451 · Kül Şövalyesi / Beş Ocak. Independent of hero level, rolls, saves and
   the base silhouette. The fitting ledger is shared verbatim with the viewer.
   [breastplate, weapon, helm]; each row specifies the THREE actual cuts for a set.
   The redrawn part is only the detachable finish (424), not the original model. */
const OCAK451=(()=>{
 const slots=['armor','weapon','helm'];
 // Cut plans: shoulder cross-section, forged crossguard and head crest.
 // Each digit is intentional. A cut participates in geometry, not just a seed.
 const houses=[
  ['Hisar','Siper','kule dişleri',0x485767,0xcfc4ac,0xf7a449,[
   ['Gözcü Kayışı','Mazgal Ağzı','Demir Kep','100'],
   ['Nöbet Koşumu','Kapı Dili','Sınır Siperi','211'],
   ['Derebeyi Halkaları','Asma Köprü','Çentikli Tolga','322'],
   ['Mazgallı Göğüslük','Payanda','Sürgü Başlığı','433'],
   ['Geçit Zırhı','Kuşatma Yemini','Kör Burç','544'],
   ['Çifte Sur','Taş Yargıç','Şevli Siper','655'],
   ['Batı Kalesi','Muhasara','Yedi Mazgal','766'],
   ['Sancak Duvarı','Şehrin Kilidi','Saat Kulesi','877'],
   ['Taht Muhafızı','Son Kapı','İkiz Kule','988'],
   ['Yıkılmaz Hisar','Çağların Hükmü','Kale Hükümdarı','A99']]],
  ['Yaban','Av','dallanan boynuzlar',0x65483a,0xe4c081,0xb6de74,[
   ['Çalı Örgüsü','Kara Kıymık','Deri Çember','010'],
   ['Yaban Postu','Kanca Dal','Filiz Başlık','121'],
   ['Geyik Kemeri','Karaçalı','Eğri Boynuz','232'],
   ['Yaban Dikeni','Meşe Dişi','Kök Maskesi','343'],
   ['Av Mevsimi','Kurt Ağzı','Avcı Alnı','454'],
   ['Kırık Dal Plakası','Dağ Pençesi','Gürgen Boynuzu','565'],
   ['Yaşlı Kök','Koruluk Yemini','Sürü Önderi','676'],
   ['Boynuzlu Muhafız','Yürek Deleni','Ayaz Geyiği','787'],
   ['Kutsal Orman','Yeşil Kıyamet','Taşlaşmış Dallar','898'],
   ['Orman Devri','Yabanın Hafızası','İlk Geyik','9A9']]],
  ['Gelgit','Akıntı','oyuk dalga kıvrımları',0x315a64,0xa2d4cd,0x49e2d2,[
   ['Kıyı Tokası','Çakıl','Tuz Başlığı','001'],
   ['Dalgakıran Yelek','Sığlık','Deniz Kabuğu','112'],
   ['Fırtına Pulu','Köpük Dişi','Körfez Siperi','223'],
   ['İstiridye Göğüslüğü','Geri Çekiliş','İnci Alınlık','334'],
   ['Sedef Pulları','Tuz Yarası','Kıvrık Mercan','445'],
   ['Demir Koy','Girdap','Islak Taş','556'],
   ['Boğaz Muhafızı','Gemi Mezarı','Deniz Feneri','667'],
   ['Kırgın Okyanus','Derinliğin Çağrısı','Ay Mercanı','778'],
   ['Gökkıyı Plakası','Fırtına Biçen','Dalgaların Hafızı','889'],
   ['Denizi Taşıyan','Dipsiz Ufuk','Uçurum İncisi','99A']]],
  ['Kuzgun','Gölge','katlı uçuş tüyleri',0x343649,0xc3b8db,0xc587fb,[
   ['Karga Derisi','Kırık Gaga','Kara Tüy','011'],
   ['Yolcu Kanadı','Gece Kertesi','İsli Peçe','122'],
   ['Saklı Tüyler','Tüneme','Alaca Siper','233'],
   ['Sis Örtüsü','Kuzgun Çentiği','Sürü Gözü','344'],
   ['Gölge Kanat','Çan Kesen','Kederli Maske','455'],
   ['Kara Haber','Uykusuzluk','Mor İbik','566'],
   ['Uzun Gece','Gölge Geçidi','Haberci Tacı','677'],
   ['Cenaze Alayı','Sessiz Yemin','Karanlık Elçi','788'],
   ['Kayıp Ordunun Tüyleri','Matem Çağrısı','Günbatımı Tacı','899'],
   ['Yas Kanatları','Gecenin Son Sözü','Kuzgunların Efendisi','9AA']]],
  ['Şafak','Kor','ışınlı güneş çemberi',0x8f4727,0xf6cc72,0xff642a,[
   ['Bakır Pul','İlk Işık','Gün Alnı','101'],
   ['Şafak Sargısı','Çıra','Kıvılcım Siperi','212'],
   ['Güneş Tokası','Kızıl Ufuk','Kor Halesi','323'],
   ['Gün Dönümü','Güneş Çentiği','İkindi Maskesi','434'],
   ['Kıpkızıl Göğüslük','Kör Eden','Beş Işın','545'],
   ['Çöl Güneşi','Öğle Yemini','Altın Çember','656'],
   ['Tutulma Zırhı','Güneşin Gölgesi','Yanık Taç','767'],
   ['Gökteki Mühür','Ateşten Yargı','Çifte Hale','878'],
   ['Kadim Gündüz','İlk Sabah','Kül Güneşi','989'],
   ['Güneşin Kalbi','Bitmeyen Şafak','Tan Vaktinin Tacı','A9A']]]
 ];
 const alloys=['Kara demir','Çelik','Damarlı çelik','Gümüş kakma','Yaldızlı çelik','Yıldız alaşımı','Ak altın'];
 const gems=[0xb5b4ab,0x8aaeff,0xffdf68,0xff883d,0xe2b579,0x4cf4d3,0xfff4de];
 const designs=[];
 for(const [f,h] of houses.entries())for(const [j,row] of h[6].entries())for(const [a,slot] of slots.entries()){
  const level=(j+1)*10,id='sovalye-'+slot+'-'+level+'-'+f;
  designs.push(Object.freeze({id,cls:'sovalye',slot,name:row[a],level,step:j+1,f,house:h[0],
   mark:h[1],form:h[2],steel:h[3],edge:h[4],core:h[5],cut:parseInt(row[3][a],16)}));
 }
 Object.freeze(designs);
 function at(slot,step,f){
  const a=slots.indexOf(slot);
  if(a<0||!Number.isInteger(step)||step<1||step>10||!Number.isInteger(f)||f<0||f>4)return null;
  return designs[30*f+3*(step-1)+a];
 }
 // Same item → same smith without writing any tag into old or new save slots.
 function choose(it,cls){
  if(cls!=='sovalye'||!it||it.kind!=='gear'||it.unid||it.il<10||!Number.isFinite(it.il)||
    !Number.isSafeInteger(it.id)||it.id<=0||!Number.isInteger(it.rar)||it.rar<0||it.rar>6||
    (it.cls&&it.cls!==cls)||(it.km222?.cls&&it.km222.cls!==cls)||it.set||it.setId||it.uid||it.fate||it.bound||
    (it.slot==='weapon'&&it.cls!==cls))return null;
  let n=Math.imul(it.id^0x317472df,0x7feb352d);
  n=Math.imul(n^(n>>>15),0x846ca68b);
  return at(it.slot,Math.min(10,Math.floor(it.il/10)),((n^(n>>>16))>>>0)%5);
 }
 // Folded plates in the existing bind pose, not world-bound attachments.
 // A single indexed mesh and a single material per slot. No live tessellation.
 function build(d,rar,ref,row,weaponType){
  const concept=typeof finish495==='function'?finish495(d,rar,ref,row,weaponType):null;if(concept)return concept;
  const T=THREE,wp=d.slot==='weapon',helm=d.slot==='helm',r=d.step,u=r/10,
   sharp=d.cut/10,f=d.f,count=1+Math.floor((r-1)/3),lux=rar/6;
  const [,shoulder,head,face]=row,bones=ref?.skeleton?.bones;
  const bone=n=>bones?.findIndex(b=>b.name===n)??-1;
  const root=wp?0:bone(helm?'head':'spine_03');
  if(root<0)return null;
  const pos=[],idx=[],rgb=[],joints=[],weights=[],co=new T.Color();
  let arm=0,mix=0;
  function bind(i,w){arm=i<0?0:i;mix=i<0?0:w;}
  function vertex(x,y,z,c,gain){
   if(wp)pos.push(x,-z,y);else pos.push(x,y,z);
   co.setHex(c).convertSRGBToLinear();rgb.push(co.r*gain,co.g*gain,co.b*gain);
   if(!wp){joints.push(root,arm,0,0);weights.push(1-mix,mix,0,0);}
  }
  const dark=0x241e21,sheet=d.steel,gem=gems[rar],rim=d.edge,
   sheen=.65+.36*u+.18*lux;
  // Convex or star-convex die, bevel to an offset ridge. Consistent winding
  // under reflection, with a dark underside for the overhead camera.
  function die(points,z,b,c,edge=rim){
   const base=pos.length/3,n=points.length/2;
   let cx=0,cy=0,area=0;
   for(let i=0;i<n;i++){
    const x=points[2*i],y=points[2*i+1],j=(i+1)%n;
    cx+=x/n;cy+=y/n;area+=x*points[2*j+1]-y*points[2*j];
   }
   for(let i=0;i<n;i++){
    const x=points[2*i],y=points[2*i+1];
    vertex(x,y,z-b,dark,.72);
    vertex(x,y,z,edge,sheen);
    vertex(x*.82+cx*.18,y*.82+cy*.18,z+b*.54,c,.78*sheen);
   }
   const cap=pos.length/3;vertex(cx,cy,z+b,c,1.53*sheen);vertex(cx,cy,z-b,dark,1);
   for(let i=0;i<n;i++){
    let a=base+3*i,h=base+3*((i+1)%n);
    if(area<0){const v=a;a=h;h=v;}
    idx.push(a,h,a+1,h,h+1,a+1,a+1,h+1,a+2,h+1,h+2,a+2,a+2,h+2,cap,a,cap+1,h);
   }
  }
  function petal(x,y,ex,ey,w,z,b,c,edge=rim,tip=.34){
   const dx=ex-x,dy=ey-y,len=Math.hypot(dx,dy);
   if(len<.0001)return;
   const sx=-dy*w/len,sy=dx*w/len,mx=x+dx*tip,my=y+dy*tip;
   die([x,y,mx+sx,my+sy,ex,ey,mx-sx,my-sy],z,b,c,edge);
  }
  function stud(x,y,z,w,c){
   die([x-w,y,x,y+w*1.22,x+w,y,x,y-w*1.22],z,w*.54,c,rim);
  }
  // Five different construction families, not a tint pass. Suspended
  // ornaments never extend the base weapon's authored forward tip.
  function wing(sign,x,y,z,w,h,thick){
   const X=s=>sign*(x+s*w),Y=t=>y+h*t;
   function blade(a,b,c,t,width,d,col,edge){
    petal(X(a),Y(b),X(c),Y(t),width*Math.min(w,h),z+thick*d,thick*.78,col,edge);
   }
   function panel(p,d,col,edge){
    const v=[];for(let i=0;i<p.length;i+=2)v.push(X(p[i]),Y(p[i+1]));
    die(v,z+thick*d,thick,col,edge);
   }
   const trim=rar>=3?gem:rim;
   if(f===0){ // A flaring gate lintel with cut merlons.
    panel([-.07,.12,.72,.06,1,.3,.94,.62,.21,.57],0,sheet);
    for(let k=0;k<count;k++){
     const t=(k+.5)/count,a=.14+t*.78,half=.28/count;
     panel([a-half,.5,a+half,.52,a+half,.83+.15*sharp-.12*t,a-half,.83+.15*sharp-.12*t],.19,sheet,trim);
    }
    blade(.04,.24,.98,.44,.066,1.04,rim,sheet);
   }else if(f===1){ // Main antler, tine fan and returned hook.
    blade(-.08,.1,.89,.57,.192,0,sheet);
    blade(.74,.42,.98,.96,.106,.2,rim,sheet);
    for(let k=0;k<count;k++){
     const t=(k+.5)/count;
     blade(.04+t*.59,.17+t*.24,.15+t*.5,.93-.28*t+.07*sharp,.113/(1+.3*k),.26+k*.08,sheet,trim);
    }
   }else if(f===2){ // Wave crest, open at the upper right.
    panel([0,.13,.62,.03,.94,.23,1,.53,.71,.44,.32,.45],0,sheet);
    blade(.82,.28,.75,.82,.174,.13,sheet,trim);
    blade(.78,.71,.38,.98,.114,.25,rim,sheet);
    if(r>=4)blade(.48,.88,.27,.56,.077,.35,d.core,sheet);
    for(let k=0;k<count;k++)blade(.04+k*.12,.21,.23+k*.15,.5+.07*k,.053,1.1,rim,sheet);
   }else if(f===3){ // Fanned, backwards-swept overlapping flight feathers.
    for(let k=count+1;k>=0;k--){
     const t=k/(count+1);
     blade(.03+t*.06,.18+t*.07,1-.53*t,.22+t*(.64+.14*sharp),.142,.77-.25*k,k===0?rim:sheet,k===count+1?trim:rim);
    }
    blade(.01,.12,.84,.36,.037,1.59,trim,dark);
   }else{ // Rays sit on a curved hub, with gaps reading at game scale.
    panel([-.04,.06,.39,.01,.6,.29,.48,.54,.13,.55],0,sheet);
    for(let k=0;k<=count+1;k++){
     const t=k/(count+1)*1.46,v=.72+(k%2?.04:.118)+.045*sharp;
     blade(.13,.17,.12+Math.cos(t)*v,.14+Math.sin(t)*v,.095,.1+k*.04,k%2?rim:sheet,trim);
    }
    stud(X(.25),Y(.28),z+thick*1.23,.138*Math.min(w,h),d.core);
   }
   if(r>=5&&f!==4)stud(X(.23),Y(.28),z+thick*1.58,.119*Math.min(w,h),d.core);
   if(r>=8)blade(.08,.08,.66,.025,.048,.2,trim,dark);
  }
  for(const s of [-1,1]){
   if(wp){
    wing(s,.021,.018,0,.081+.111*u+.013*sharp,.108+.052*u,.018);
    if(r>=6)petal(s*.025,.09,s*(.104+.041*u),.012,.012,.008,.011,rim,sheet);
   }else if(helm){
    wing(s,.076,head+.057,face+.024,.06+.081*u,.085+.121*u,.023);
    petal(s*.106,head+.092,s*(.092+.021*u),head-.048,.016+.012*u,face+.09,.02,sheet,rim);
    if(r>=4)petal(0,head+.087,s*.131,head+.026,.013,face+.135,.011,rim,sheet);
   }else{
    bind(bone(s>0?'upperarm_l':'upperarm_r'),.35);
    const x=.145,y=shoulder-.063;
    die([s*x,y,s*(.19+.092*u),y-.051,s*(.313+.039*u),y-.018,s*(.293+.045*u),y+.067,s*.182,y+.088],.062,.075,sheet);
    wing(s,x,y+.014,.089,.155+.117*u,.099+.111*u,.034);
    for(let i=0;i<count;i++){
     const m=.222+.013*i;
     petal(s*m,y-.113-.018*i,s*(m+.071+.025*u),y+.038-.017*i,.045,.068-.039*i,.039,i%2?rim:sheet,sheet);
    }
    bind(0,0);
    petal(s*.01,shoulder-.161,s*.201,shoulder-.027,.025+.008*u,.178,.018,sheet,rim);
    if(r>=4)petal(s*.01,shoulder-.192,s*.152,shoulder-.092,.014,.189,.012,rim,sheet);
   }
  }
  const cy=wp?.081:helm?head+.103:shoulder-.115,
   z=wp?.02:helm?face+.14:.217,sw=(wp?.021:helm?.028:.037)+u*.011;
  const top=wp?.158:helm?head+.144+.105*u:shoulder-.043;
  petal(0,cy-sw*1.66,0,top,sw*1.25,z,sw*.58,sheet,rim);
  stud(0,cy,z+sw*.56,sw*.65,rar?gem:d.core);
  if(r>=7&&rar>=2)for(const s of [-1,1])stud(s*sw*.93,cy,z+sw*.38,sw*.237,d.core);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  if(!wp){
   g.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4));
   g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
  }
  g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();g.name=d.id;
  return g;
 }
 return Object.freeze({designs,slots:Object.freeze(slots),alloys:Object.freeze(alloys),at,choose,build});
})();
// The workshop reads only the ledger above. No preview-only hooks in the game.
if(typeof FINISH424!=='undefined'){
 const forge=OCAK451,oldTip=tip424;
 tip424=function(it){
  const before=oldTip.apply(this,arguments),d=forge.choose(it,P?.cls);
  if(!d)return before;
  const shade='#'+d.core.toString(16).padStart(6,'0');
  return before+'<div data-ocak451="'+d.id+'" style="font-size:11px;line-height:1.28;overflow-wrap:anywhere;padding:.1em 0 .2em;color:#e7dac8">'+
   '<span style="color:'+shade+'">'+d.house+' · '+d.step+'/10</span> &nbsp;'+d.name+'</div>';
 };
 const worn=new WeakMap();
 // Reuse 424's draw call, preserve the bind matrix, never mutate shared
 // geometries or materials. At most one custom geometry per occupied slot.
 function clear(mesh,s){
  if(!s)return;
  if(mesh.geometry===s.geom)mesh.geometry=s.base;
  if(mesh.material===s.mat)mesh.material=s.stock;
  s.geom.dispose();s.mat.dispose();worn.delete(mesh);
 }
 function fit(K,slot,it,canGlow){
  const mesh=K.finish424?.[slot];if(!mesh)return;
  let s=worn.get(mesh);
  const d=forge.choose(it,'sovalye');
  if(!d){clear(mesh,s);return;}
  const weaponType=slot==='weapon'?it.m:null;
  if(!s||s.d!==d||s.rar!==it.rar||s.weaponType!==weaponType||mesh.geometry!==s.geom||mesh.material!==s.mat){
   const geom=forge.build(d,it.rar,mesh,GEAR223.rows.sovalye,weaponType);
   clear(mesh,s);if(!geom)return;
   const mat=mesh.material.clone();
   mat.shininess=12+d.step*2.5+it.rar*3;
   mat.emissive.setHex(d.core).convertSRGBToLinear();
   mat.emissiveIntensity=0;
   s={base:mesh.geometry,stock:mesh.material,geom,mat,d,weaponType,rar:it.rar,hit:-Infinity};
   mesh.geometry=geom;mesh.material=mat;worn.set(mesh,s);
  }
  // Brief light through the raised relief. No new point lights or particles.
  const dt=T-s.hit;
  if(canGlow&&dt>=0&&dt<.24){
   const t=dt/.24;
   const k=d.f===0?(1-t)**3:d.f===1?Math.sin(Math.PI*t)*(1-t):
    d.f===2?(.4+.6*Math.sin(Math.PI*t))*(1-t):d.f===3?(1-t)*(1-t):Math.cos(t*1.57);
   s.mat.emissiveIntensity=k*(.057+.013*d.step+.011*it.rar);
  }else if(s.mat.emissiveIntensity)s.mat.emissiveIntensity=0;
 }
 function allowed(){
  return !!P&&!P.dead&&Z?.kind==='dungeon'&&!NET.cosm&&!NET.tg&&!LOW&&FGOV.lv<2&&
   !SET.nf12&&FX13.on&&+SET.impact>0&&!KOR182.reduce.matches;
 }
 const prior=eq170;
 eq170=function(r,K){
  const out=prior.apply(this,arguments);
  if(r.kgc!=='sovalye'||!K.finish424)return out;
  const E=P?.rig===r&&P.cls==='sovalye'&&MODE==='play'?P.eq:null,glow=E&&allowed();
  fit(K,'armor',E?.armor,glow);fit(K,'helm',E?.helm,glow);fit(K,'weapon',E?.weapon,glow);
  return out;
 };
 let previous=-Infinity,zone;
 ON.add('hit',(enemy,skill,damage,crit,o)=>{
  if(!o?.local272||!(damage>0)||skill?.cosm||enemy?.pvp!=null||P?.cls!=='sovalye'||
   MODE!=='play'||!allowed()||(zone===Z&&T>=previous&&T-previous<.28))return;
  const m=P.rig?.kg170?.finish424;if(!m)return;
  previous=T;zone=Z;
  for(const slot of forge.slots){
   const s=worn.get(m[slot]);
   if(s&&m[slot].visible&&s.d===forge.choose(P.eq[slot],P.cls))s.hit=T;
  }
 });
}
