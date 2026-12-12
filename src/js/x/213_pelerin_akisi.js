/* 213 · GLB'de ayrı pelerin kemiği yok. Sırt yüzeyini skinning'den önce
   bük; omuz dikişi iskelette, etek yayda. Gizli prosedürel rige dokunma. */
{
 const equip=eq170,cache=new WeakMap();
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)');
 // Kaynak GLB'deki kaynaklanmış, bağımsız kumaş adaları. Yeniden dışa
 // aktarılan bilinmeyen geometride zırhı esnetmek yerine hareketsiz bırak.
 // Köşe sayısı: sınıf, ilk, son (hariç), ilk köşe, omuz, etek.
 const panels={
  6991:['sovalye',2866,3503,-.233,1.53,-.030,1.53,.513], // Kış Çırağı
  14097:['sovalye',13634,14097,-.0636,1.4717,-.1751,1.478,.399],
  3068:['sovalye',1320,1620,-.216,1.51,-.1215,1.51,.55], // Kıyamet
  14589:['bekci',14127,14589,-.0636,1.4717,-.1751,1.478,.38],
  5321:['avci',4620,5321,-.1769,1.4522,-.1502,1.459,.858],
  5763:['cadi',4783,5763,-.2005,1.4432,-.1454,1.449,.777],
  4344:['dansci',3602,4344,-.0478,1.4419,-.1159,1.448,.595],
  3078:['rahibe',1944,3078,-.2073,1.4398,-.1485,1.448,.264],
  6939:['rahip',5981,6939,-.228,1.4588,-.1591,1.468,.166]
 };
 function cloth(g,cls){
  if(cache.has(g))return cache.get(g);
  const p=g.attributes.position,row=panels[p.count];
  if(!row||row[0]!==cls||p.isInterleavedBufferAttribute||!g.index)return null;
  const [,lo,hi,x,y,z,top,bottom]=row,b=p.array,j=lo*3;
  if(Math.abs(b[j]-x)+Math.abs(b[j+1]-y)+Math.abs(b[j+2]-z)>.001)return null;
  const idx=g.index.array,only=[];
  for(let i=0;i<idx.length;i+=3){
   const a=idx[i],c=idx[i+1],d=idx[i+2];
   const n=(a>=lo&&a<hi)+(c>=lo&&c<hi)+(d>=lo&&d<hi);
   if(n===3){if(p.count===6991)only.push(a,c,d);}
   else if(n)return null; // hiçbir zırh üçgeni kumaşa bağlı olmamalı
  }
  // Sadece etkin oyuncu kullanır. Kaynak ve diğer GLB kopyaları salt okunur.
  const geom=new THREE.BufferGeometry(),pos=p.clone().setUsage(THREE.DynamicDrawUsage);
  for(const k in g.attributes)geom.setAttribute(k,k==='position'?pos:g.attributes[k]);
  geom.setIndex(g.index);
  const length=top-bottom-.055,w=new Float32Array((hi-lo)*4);
  for(let i=lo,k=0;i<hi;i++,k+=4){
   const h=Math.max(0,top-b[i*3+1]-.055),u=Math.min(1,h/length);
   const phase=5*u+4*b[i*3];
   w[k]=u*u*(1.65-.65*u);w[k+1]=.5/Math.max(.1,h);
   w[k+2]=Math.sin(phase);w[k+3]=Math.cos(phase);
  }
  const f={geom,pos,b,lo,hi,w,length};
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
 // Yalnız kasabadaki görünür sırt aksesuarı. Her çizim omuz yuvasının
 // temel pozundan başlar; kumaşın sönümlü hareketiyle mesafe açılır.
 const tilt213=new THREE.Quaternion();
 function carry(r,s){
  const a=r.weapon;
  if(Z?.kind!=='town'||!a?.visible||a.parent!==r.chest||!P.eq?.weapon)return;
  const drag=clamp(s.z,0,.33),bow=r.wm10==='bow',pair=r.wm10==='blades';
  if(pair){
   a.position.set(.245,.56,-.28);a.quaternion.copy(WB11.q).premultiply(tilt213.set(0,0,Math.sin(.435),Math.cos(.435)));
   const b=r.weaponL10;
   if(b?.visible&&b.parent===r.chest){
    b.position.set(-.245,.56,-.365-.18*drag);
    b.quaternion.copy(WB11.q).premultiply(tilt213.set(0,0,Math.sin(.55),Math.cos(.55)));
    const h=.145+.49*drag;b.quaternion.premultiply(tilt213.set(Math.sin(h),0,0,Math.cos(h)));
   }
  }else{
   const h=bow?.9+.28*drag:.14+.47*drag;
   a.position.set(.23,bow?.385:.68,bow?-.405-.18*drag:-.365-.17*drag);
   a.quaternion.copy(WB11.q).premultiply(tilt213.set(Math.sin(h),0,0,Math.cos(h)));
  }
 }
 function flow(r,K,f){
  const yaw=r.yaw.rotation.y,px=P.x,pz=P.z,t=T;
  if(!Number.isFinite(t+yaw+px+pz))return;
  let s=K.flow213;
  if(!s)s=K.flow213={x:0,z:0,vx:0,vz:0,px,pz,yaw,t};
  const dt=t-s.t,dx=px-s.px,dz=pz-s.pz,d=yaw-s.yaw;
  if(!dt&&s.f===f)return carry(r,s); // aynı karede ikinci kamera / duraklatma
  s.t=t;s.px=px;s.pz=pz;s.yaw=yaw;s.f=f;
  if(dt<0||dt>.18||dx*dx+dz*dz>2.25)s.x=s.z=s.vx=s.vz=0;
  else if(dt>0){
   const turn=Math.atan2(Math.sin(d),Math.cos(d))/dt;
   const side=(dx*Math.cos(yaw)-dz*Math.sin(yaw))/dt;
   const speed=Math.min(1,Math.sqrt(dx*dx+dz*dz)/(5.2*dt));
   const tx=Math.max(-.21,Math.min(.21,.041*turn-.03*side)),tz=.33*speed;
   const steps=Math.ceil(dt*90),h=dt/steps;
   for(let i=0;i<steps;i++){
    s.vx+=((tx-s.x)*116-14*s.vx)*h;s.x+=s.vx*h;
    s.vz+=((tz-s.z)*94-14*s.vz)*h;s.z+=s.vz*h;
   }
  }
  carry(r,s);
  const {b,lo,hi,pos,w,length}=f,a=pos.array;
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
   a[j]=b[j]+side;a[j+1]=b[j+1]+.13*back+(back*back+side*side)*w[k+1];a[j+2]=b[j+2]-back;
  }
  pos.updateRange.offset=lo*3;pos.updateRange.count=(hi-lo)*3;pos.needsUpdate=true;
 }
 eq170=function(r,K){
  const result=equip(r,K);
  if(!P||P.rig!==r)return result;
  if(K.panel213)K.panel213.visible=false;
  if(MODE!=='play'||!K.s.visible)return result;
  if(!K.fit213)fitRobe(r,K);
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
