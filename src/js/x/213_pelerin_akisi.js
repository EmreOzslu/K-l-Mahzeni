/* 213 · GLB'de ayrı pelerin kemiği yok. Sırt yüzeyini skinning'den önce
   bük; omuz dikişi iskelette, etek yayda. Gizli prosedürel rige dokunma. */
// 539/553 wrap the visible skin for chest relief, but keep its live cape positions.
function capeSurface213(mesh,flow){
 return !!(mesh?.visible&&flow&&(mesh.geometry===flow.geom||mesh.geometry?.attributes.position===flow.pos));
}
{
 const equip=eq170,cache=new WeakMap();
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)');
 // Kaynak GLB'deki kaynaklanmış, bağımsız kumaş adaları. Yeniden dışa
 // aktarılan bilinmeyen geometride zırhı esnetmek yerine hareketsiz bırak.
 // Seat the upper seam against the actual armor, in bind space. This runs
 // only when caching a recognized mesh, never during a frame update.
 function seat532(f,g,cls){
  if(cls!=='sovalye'&&cls!=='cadi'||g.attributes.position.count===6991)return;
  const {b,lo,hi,top}=f,idx=g.index.array,span=.138,tri=[];
  for(let j=0;j<idx.length;j+=3){
   const q0=idx[j],q1=idx[j+1],q2=idx[j+2];
   if(q0>=lo&&q0<hi||q1>=lo&&q1<hi||q2>=lo&&q2<hi)continue;
   const a=q0*3,d=q1*3,c=q2*3,x=b[a],y=b[a+1],z=b[a+2];
   const X=b[d],Y=b[d+1],Z=b[d+2],U=b[c],V=b[c+1],W=b[c+2];
   if(Math.max(y,Y,V)<top-span-.016||Math.min(y,Y,V)>top+.016||Math.min(z,Z,W)>-.019)continue;
   const ex=X-x,ey=Y-y,fx=U-x,fy=V-y,cross=ex*fy-ey*fx;
   if(Math.abs(cross)<1e-8)continue;
   tri.push([x,y,z,ex,ey,fx,fy,Z-z,W-z,1/cross]);
  }
  if(!tri.length)return;
  const seat=f.seat532=new Float32Array((hi-lo)*2);
  for(let j=lo,k=0;j<hi;j++,k+=2){
   const x=b[j*3],y=b[j*3+1],z=b[j*3+2],d=top-y;
   if(d>=span||z>-.040||Math.abs(x)>.235||g.attributes.position.count===3524&&j>=1891&&j<1945)continue;
   let rear=0;
   for(const [ax,ay,az,ex,ey,fx,fy,ez,fz,inv] of tri){
    const px=x-ax,py=y-ay,u=(px*fy-py*fx)*inv,v=(ex*py-ey*px)*inv;
    if(u>=-.025&&v>=-.025&&u+v<=1.025){const hit=az+u*ez+v*fz;if(hit<-.030)rear=Math.min(rear,hit);}
   }
   if(!rear)continue;
   const t=clamp((span-d)/.117,0,1),e=t*t*(3-2*t);
   seat[k]=rear-.0025;seat[k+1]=e*(cls==='sovalye'?.90:1);
   if(cls==='cadi')f.pos.array[j*3+2]=z+Math.min(.095,Math.max(0,seat[k]-z))*e;
  }
  if(cls==='cadi'){
   const rest=f.rest532=new Float32Array(hi-lo);
   for(let i=lo;i<hi;i++)rest[i-lo]=f.pos.array[i*3+2];
  }
 }
 // Köşe sayısı: sınıf, ilk, son (hariç), ilk köşe, omuz, etek.
 const panels={
  6991:['sovalye',2866,3503,-.233,1.53,-.030,1.53,.513], // Kış Çırağı
  14097:['sovalye',13634,14097,-.0636,1.4717,-.1751,1.478,.399],
  3524:['sovalye',1770,2066,-.020,1.507,-.252,1.507,.475], // Ejder: iki ayrı sancak
  3068:['sovalye',1320,1620,-.216,1.51,-.1215,1.51,.55], // Kıyamet
  14589:['bekci',14127,14589,-.0636,1.4717,-.1751,1.478,.38],
  5321:['avci',4620,5321,-.1769,1.4522,-.1502,1.459,.858],
  5763:['cadi',4783,5763,-.2005,1.4432,-.1454,1.449,.777],
  4344:['dansci',3602,4344,-.0478,1.4419,-.1159,1.448,.595],
  3078:['rahibe',1944,3078,-.2073,1.4398,-.1485,1.448,.264],
  6939:['rahip',5981,6939,-.228,1.4588,-.1591,1.468,.166]
 };
 function weights(b,lo,hi,top,bottom){
  const length=top-bottom-.055,w=new Float32Array((hi-lo)*4);
  for(let i=lo,k=0;i<hi;i++,k+=4){
   const h=Math.max(0,top-b[i*3+1]-.055),u=Math.min(1,h/length);
   const phase=5*u+4*b[i*3];
   w[k]=u*u*(1.65-.65*u);w[k+1]=.5/Math.max(.1,h);
   w[k+2]=Math.sin(phase);w[k+3]=Math.cos(phase);
  }
  return {w,length};
 }
 function cloth(g,cls){
  if(cache.has(g))return cache.get(g);
  const p=g.attributes.position,row=panels[p.count];
  if(!row||row[0]!==cls||p.isInterleavedBufferAttribute||!g.index)return null;
  const [,lo,hi,x,y,z,top,bottom]=row,b=p.array,j=lo*3;
  if(Math.abs(b[j]-x)+Math.abs(b[j+1]-y)+Math.abs(b[j+2]-z)>.001)return null;
  const idx=g.index.array,only=[],split=p.count===3524;
  // İki Ejder sancağının ortasındaki 54 uç, katı kemik mahmuzu.
  if(split&&Math.abs(b[1945*3]-.02)+Math.abs(b[1945*3+1]-1.507)+Math.abs(b[1945*3+2]+.252)>.001)return null;
  const inside=i=>i>=lo&&i<hi&&(!split||i<1891||i>=1945);
  for(let i=0;i<idx.length;i+=3){
   const a=idx[i],c=idx[i+1],d=idx[i+2];
   const n=inside(a)+inside(c)+inside(d);
   if(n===3){if(p.count===6991)only.push(a,c,d);}
   else if(n)return null; // hiçbir zırh üçgeni kumaşa bağlı olmamalı
  }
  // Sadece etkin oyuncu kullanır. Kaynak ve diğer GLB kopyaları salt okunur.
  const geom=new THREE.BufferGeometry(),pos=p.clone().setUsage(THREE.DynamicDrawUsage);
  for(const k in g.attributes)geom.setAttribute(k,k==='position'?pos:g.attributes[k]);
  geom.setIndex(g.index);
  const {w,length}=weights(b,lo,hi,top,bottom);
  const f={geom,pos,b,lo,hi,w,length,top};
  seat532(f,g,cls);
  if(only.length){
   // Deri Yelek ve Zincir Zırh tüm başlangıç örgüsünü değiştiriyor.
   // Kıyafet geri gelmesin: yalnız pelerinin indekslerini aynı iskelette çiz.
   f.panel=new THREE.BufferGeometry();
   for(const k in geom.attributes)f.panel.setAttribute(k,geom.attributes[k]);
   f.panel.setIndex(only);
  }
  cache.set(g,f);cache.set(geom,f);return f;
 }
 // Uzun cüppe altında yalnız dışarıdan görülen botu çiz. Üstte kalan
 // kapalı baldır parçaları eteği kesiyordu; taban ve burun aynen kalır.
 // kg_base sayısı, etek adası, ilk köşe, kg_boots sayısı, kapalı ayak adaları.
 const robes={
  cadi:[15245,6866,7536,.1937,.9921,.021,2703,1141],
  rahibe:[12446,4627,5249,.1894,.9947,.0213,1713,1061],
  rahip:[9674,3313,3930,.1901,1.0788,.0409,2104,485,760,1247]
 };
 const tailored=new WeakMap();
 function layer(g){
  const out=new THREE.BufferGeometry();
  for(const k in g.attributes)out.setAttribute(k,g.attributes[k]);
  return out.setIndex(g.index);
 }
 function fitRobe(r,K){
  K.fit213=true;
  const row=robes[r.kgc],m=K.parts.kg_base,boots=K.parts.kg_boots;
  if(!row||!m?.isSkinnedMesh||!boots?.isSkinnedMesh)return;
  const old=m.geometry,bg=boots.geometry,hit=tailored.get(old);
  if(hit&&hit.src===bg){m.geometry=hit.dress;boots.geometry=hit.foot;return;}
  const [count,lo,hi,x,y,z,n,end,start2,end2]=row;
  const {position:p,skinIndex:j,skinWeight:w}=old.attributes;
  if(!j||!w||!bg.index||p.count!==count||bg.attributes.position.count!==n||
     Math.abs(p.getX(lo)-x)+Math.abs(p.getY(lo)-y)+Math.abs(p.getZ(lo)-z)>.001)return;
  const bones=['thigh_l','thigh_r','calf_l','calf_r'].map(k=>m.skeleton.bones.findIndex(o=>o.name===k));
  if(bones.includes(-1))return;
  const idx=bg.index.array,keep=[];
  for(let i=0;i<idx.length;i+=3){
   const a=idx[i],b=idx[i+1],c=idx[i+2],min=Math.min(a,b,c),max=Math.max(a,b,c);
   if(max<end||(min>=start2&&max<end2))keep.push(a,b,c);
   else if(min<end||(start2!=null&&min<end2&&max>=start2))return;
  }
  if(!keep.length)return;
  // Yeni zırh/kayıt üretme. Her model için yalnız bir kez ve kaynaktan
  // ayrı hesapla; bel ile diz üstüne ve ayak kemiklerine dokunma.
  const dress=layer(old),foot=layer(bg).setIndex(keep);
  const pos=p.clone(),joint=j.clone(),weight=w.clone();
  let top=0;
  for(let i=lo;i<hi;i++)top=Math.max(top,p.getY(i));
  for(let i=lo;i<hi;i++){
   const h=p.getY(i)/top,u=p.getX(i),v=p.getZ(i);
   const t=clamp((.86-h)/.45,0,1),flare=t*t*(3-2*t);
   pos.setXYZ(i,u*(1+.09*flare),p.getY(i),v+(v-.02)*.24*flare);
   if(h>.65)continue;
   const left=clamp(.5+u/.16,0,1),front=clamp((v+.07)/.17,0,1);
   const q=clamp((.60-h)/.22,0,1),calf=q*q*(3-2*q)*(.95-.10*front);
   joint.setXYZW(i,bones[0],bones[1],bones[2],bones[3]);
   weight.setXYZW(i,left*(1-calf),(1-left)*(1-calf),left*calf,(1-left)*calf);
  }
  dress.setAttribute('position',pos).setAttribute('skinIndex',joint).setAttribute('skinWeight',weight);
  tailored.set(old,{dress,src:bg,foot});m.geometry=dress;boots.geometry=foot;
 }
 // 11 yalnız eşyayı taşır. 170'in son pozundan sonra sırttaki tokayı
 // Blender göğüs kemiğinin BAĞ pozunda tanımla. Giysi/pelerin
 // değişse de aynı yuvayı izle; taşıyıcı grup ve el ebeveynleri değişmez.
 const pose213=u170, mount213=new THREE.Matrix4(),turn213=new THREE.Matrix4(),
       basis213=new THREE.Quaternion(),angle213=new THREE.Euler();
 // [omuzdan aşağı, merkezden sağa, diyagonal, eğim, giysisiz, zırh, pelerin]
 // Son üç değer omurgadan dışa uzaklık. Kısa ve uzun gövdede aynı dikiş.
 const back213={
  sword: [.085,.124,.59,.00,.161,.211,.271],
  flail: [.085,.124,.59,.06,.190,.218,.269],
  bow:   [.310,0,.59,.00,.228,.238,.313],
  xbow:  [.180,.107,.59,.00,.212,.22,.276],
  spear: [.085,.124,.74,.00,.143,.189,.259],
  blades:[.085,.128,-.19,.02,.184,.205,.245],
  wand:  [.085,.124,.59,.09,.14,.195,.259],
  scythe:[.085,.124,.74,.00,.143,.189,.243]
 };
 // Deri köprü ve eskitilmiş pirinç kenar, sırtla siluet arasını kapatır.
 // Tek paylaşılan geometri, yalnız kasabada görünür; eşyanın parçası değil.
 let buckle213;
 function buckle(chest){
  if(!buckle213){
   const a=[],c=[],ix=[];
   // İki kayış üst ve alt dikişten tokaya daralır. Tek ağ; havada
   // duran bir eşya veya sırta dik kalın bir çubuk görünümü oluşmasın.
   for(const s of [-1,1]){
    const first=a.length/3;
    for(const [z,w,h,r,metal]of [[0,.039,.018,.115,0],[.68,.024,.009,.047,0],[.79,.028,.012,.035,1],[.87,.028,.012,.026,1],[1,.025,.012,.006,0]]){
     for(let i=0;i<4;i++){
      const k=a.length/3;
      a.push(i<2?-w:w,s*r+(i===1||i===2?h:-h),-z);
      if(metal)c.push(.29,.16,.051);else c.push(.052,.024,.011);
      if(k>=first+4){const n=i===3?k-3:k+1;ix.push(k-4,k,n,n,n-4,k-4);}
     }
    }
   }
   buckle213=new THREE.BufferGeometry().setIndex(ix);
   buckle213.setAttribute('position',new THREE.Float32BufferAttribute(a,3));
   buckle213.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
   buckle213.computeVertexNormals();
  }
  const o=new THREE.Mesh(buckle213,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
  o.name='km_sirt_tokasi213';o.matrixAutoUpdate=false;chest.add(o);return o;
 }
 function carry(r,K){
  const a=r.weapon,m=r.wm10;
  if(K.mount213){K.mount213.a.visible=false;if(K.mount213.b)K.mount213.b.visible=false;}
  if(MODE!=='play'||Z?.kind!=='town'||!K.s.visible||!K.s.parent||!a?.visible||
    a.parent!==r.chest||!P.eq?.weapon||VK72.cur||VK72.preview)return;
  const base=K.parts.kg_base,sk=base?.skeleton;
  if(!sk)return;
  let slot=K.mount213;
  if(!slot){
   const i=sk.bones.findIndex(b=>b.name==='spine_03');
   if(i<0)return;
   const small=r.kgc==='rahibe'||r.kgc==='dansci'||r.kgc==='cadi';
   slot=K.mount213={i,h:small?1.41:1.51,a:buckle(r.chest)};
  }
  mount213.copy(r.chest.matrixWorld).invert().multiply(sk.bones[slot.i].matrixWorld)
   .multiply(sk.boneInverses[slot.i]).multiply(base.bindMatrix);
  basis213.setFromRotationMatrix(turn213.extractRotation(mount213)).normalize();
  const armor=K.parts.kg_armor,start=K.parts.kg_start_armor,flow=K.flow213;
  const cloth=!!(flow&&(capeSurface213(armor,flow.f)||capeSurface213(start,flow.f)||K.panel213?.visible));
  const forged=K.forged223?.armor?.visible,tail=forged&&P.eq.armor?.km222?.tier>=4;
  const drag=cloth?clamp(flow.z,0,r.kgc==='sovalye'?.042:.33):0,plain=!armor?.visible&&!forged&&!start?.visible;
  const row=back213[m]||back213.sword,modern=a.kor182?.kit?.km224;
  const y=slot.h-row[0],bow=m==='bow',twin=m==='blades';
  let depth=row[plain?4:cloth||tail?6:5],tilt=row[3]+(plain?.10:cloth||tail?.24:.14)+drag*.66;
  if(m==='sword'&&start?.visible)depth=.282;
  if(m==='flail'&&modern)tilt+=.18;
  if(bow&&cloth){depth=.368;tilt=.36+drag*.30;}
  if(twin&&cloth)depth=.214;
  if(m==='spear'&&tail)depth=.296;
  // Eşyanın imza düzlemini sırta yatır; sol parçanın negatif ölçeği korunur.
  const roll=bow?(a.kor182?(a.name==='Gölge Yayı'?.96:.99):Math.PI/2):
    m==='xbow'?Math.PI:m==='scythe'&&!modern?-Math.PI/2:
    twin?(modern?-.54:1.03):m==='wand'?-.77:m==='spear'?-.81:m==='sword'?-.30:0;
  for(let j=0;j<=(twin?1:0);j++){
   const w=j?r.weaponL10:a;
   if(!w?.visible||w.parent!==r.chest)continue;
   const s=j?-1:1,x=(twin?(a.name==='Tutulma Çiftesi'?.213:modern?.154:row[1]):row[1])*s;
   w.position.set(x,y,-depth).applyMatrix4(mount213);
   angle213.set(bow?tilt:Math.PI/2+tilt,bow?roll:0,-s*row[2],'ZXY');
   w.quaternion.setFromEuler(angle213).premultiply(basis213);
   if(!bow&&roll)w.rotateZ(roll*s);
   w.updateWorldMatrix(false,true);
   const o=j?(slot.b||(slot.b=buckle(r.chest))):slot.a;
   o.visible=true;
   o.matrix.copy(mount213).multiply(turn213.makeScale(1,1,depth-.032).setPosition(x,y,-.05));
   o.matrixWorldNeedsUpdate=true;
  }
 }
 u170=function(r){
  const result=pose213.apply(this,arguments);
  if(P?.rig===r&&r?.kg170){
   const K=r.kg170,cape=K.forged223?.cape;
   carry(r,K);
   // 223, 213'ten sonra görünürlüğü seçer. Yalnız son görünen kumaşı sür.
   if(cape?.visible&&K.s.visible&&MODE==='play'){
    const geom=cape.geometry;
    let f=cache.get(geom);
    if(!f){
     const pos=geom.attributes.position,b=pos.array.slice(),hi=pos.count,box=geom.boundingBox;
     f={geom,pos,b,lo:0,hi,forged:true,...weights(b,0,hi,box.max.y,box.min.y)};
     f.w.fill(0,0,geom.userData.seam*4);
     cache.set(geom,f);
    }
    flow(r,K,f);
   }
  }
  return result;
 };
 function flow(r,K,f){
  const yaw=r.yaw.rotation.y,px=P.x,pz=P.z,t=T;
  if(!Number.isFinite(t+yaw+px+pz))return;
  let s=K.flow213;
  if(!s)s=K.flow213={x:0,z:0,vx:0,vz:0,px,pz,yaw,t};
  if(r.kgc==='sovalye'&&P.cls==='sovalye'&&stage407(K,s,f))return;
  const dt=t-s.t,dx=px-s.px,dz=pz-s.pz,d=yaw-s.yaw;
  if(!dt&&s.f===f)return; // aynı karede ikinci kamera / duraklatma
  s.t=t;s.px=px;s.pz=pz;s.yaw=yaw;s.f=f;
  if(dt<0||dt>.18||dx*dx+dz*dz>2.25)s.x=s.z=s.vx=s.vz=0;
  else if(dt>0){
   const turn=Math.atan2(Math.sin(d),Math.cos(d))/dt;
   const side=(dx*Math.cos(yaw)-dz*Math.sin(yaw))/dt;
   const speed=Math.min(1,Math.sqrt(dx*dx+dz*dz)/(5.2*dt));
   const tx=Math.max(-.21,Math.min(.21,.041*turn-.03*side));
   // Kayış sırtı bastırırken etek yana salınabilir ama geriye fazla açılamaz.
   const tz=(f.forged&&K.mount213?.a.visible ? .055 : .33)*speed;
   const steps=Math.ceil(dt*90),h=dt/steps;
   for(let i=0;i<steps;i++){
    s.vx+=((tx-s.x)*116-14*s.vx)*h;s.x+=s.vx*h;
    s.vz+=((tz-s.z)*94-14*s.vz)*h;s.z+=s.vz*h;
   }
  }
  if(f.forged&&K.mount213?.a.visible&&s.z>.082){s.z=.082;s.vz=Math.min(0,s.vz);}
  const {b,lo,hi,pos,w,length}=f,a=pos.array,rest=f.rest532;
  const quiet=reduced&&reduced.matches,scale=Math.min(1.12,length)*(quiet?.52:1);
  const phase=quiet?0:t*3.9+(r.ph||0)*.54;
  const sn=Math.sin(phase),cs=Math.cos(phase),amp=quiet?0:.012+.063*s.z;
  const lean=s.x+(quiet?0:.016*Math.sin(t*1.76)),drag=.029+Math.max(0,s.z);
  for(let j=lo*3,k=0;j<hi*3;j+=3,k+=4){
   if(!w[k])continue;
   const bend=w[k]*scale,ripple=amp*(sn*w[k+3]-cs*w[k+2]);
   const side=bend*(lean+ripple),back=bend*Math.max(0,drag+ripple+lean*b[j]*.63);
   // Tek taraflı sınır: dinlenme yüzeyinden içeri itme. Kısalan düşey
   // izdüşümü geri ver; yan savrulmada etek esnemesin.
   a[j]=b[j]+side;a[j+1]=b[j+1]+.13*back+(back*back+side*side)*w[k+1];a[j+2]=(rest?rest[k>>2]:b[j+2])-back;
  }
  pos.updateRange.offset=lo*3;pos.updateRange.count=(hi-lo)*3;pos.needsUpdate=true;
  if(f.forged)f.geom.computeVertexNormals();
 }
 eq170=function(r,K){
  const result=equip(r,K);
  if(!P||P.rig!==r)return result;
  if(K.panel213)K.panel213.visible=false;
  if(MODE!=='play'||!K.s.visible)return result;
  if(!K.fit213)fitRobe(r,K);
  const forged=P.eq?.armor?.km222;
  if(forged?.slot==='armor'&&forged.cls===r.kgc&&K.parts.kg_armor?.isSkinnedMesh)return result;
  const start=K.parts.kg_start_armor,m=start?.visible?start:K.parts.kg_armor;
  if(!m?.visible)return result;
  const count=m.geometry.attributes.position.count;
  if(start&&r.kgc==='sovalye'&&K.kiyamet183?.armor&&(count===746||count===1570)){
   const f=cloth(start.geometry,r.kgc);
   if(f?.panel){
    if(!K.panel213){
     const panel=K.panel213=start.clone(false);panel.name='km_pelerin213';
     panel.geometry=f.panel;panel.castShadow=false;start.parent.add(panel);
    }
    K.panel213.visible=true;flow(r,K,f);
   }
  }else{
   const f=cloth(m.geometry,r.kgc);
   if(f){m.geometry=f.geom;flow(r,K,f);}
  }
  return result;
 };
}

