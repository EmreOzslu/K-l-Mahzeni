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
 function flow(r,K,f){
  const yaw=r.yaw.rotation.y,px=P.x,pz=P.z,t=T;
  if(!Number.isFinite(t+yaw+px+pz))return;
  let s=K.flow213;
  if(!s)s=K.flow213={x:0,z:0,vx:0,vz:0,px,pz,yaw,t};
  const dt=t-s.t,dx=px-s.px,dz=pz-s.pz,d=yaw-s.yaw;
  if(!dt&&s.f===f)return; // aynı karede ikinci kamera / duraklatma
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
