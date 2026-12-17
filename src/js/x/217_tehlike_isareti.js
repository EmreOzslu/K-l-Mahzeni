/* 217 · Düşman yer uyarıları. Sabit sınır = tehlike alanı, dolan bölüm = süre.
   Hasar, konum, ağ verisi ve tetik zamanı aynı. Her uyarı yalnız iki tek-yüz çizimi. */
{
 const spawn=tele,tick=updateTele,tau=Math.PI*2,white=new THREE.Color(0xffedcf);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function envelope217(o,steps){
  const pos=[],quad=(a,b,c,d)=>pos.push(...a,...b,...c,...a,...c,...d);
  const pt=(r,t)=>[r*Math.cos(t),r*Math.sin(t),0];
  const strip=(x0,y0,x1,y1,w)=>{
   const d=Math.hypot(x1-x0,y1-y0)||1,nx=(y0-y1)*w/d,ny=(x1-x0)*w/d;
   quad([x0-nx,y0-ny,0],[x1-nx,y1-ny,0],[x1+nx,y1+ny,0],[x0+nx,y0+ny,0]);
  };
  const band=(a,b,t0,arc,n)=>{
   for(let i=0;i<n;i++){
    const t=t0+arc*i/n,u=t0+arc*(i+1)/n;
    quad(pt(a,t),pt(b,t),pt(b,u),pt(a,u));
   }
  };
  const edge=r=>Math.min(r*.22,Math.max(.07,Math.min(.21,r*.049)));
  if(o.shape==='line'){
   const x=o.w/2,y=o.len,b=o.start,s=Math.min(.15,x*.4,(y-b)*.25);
   const rect=(l,b,r,t)=>quad([l,b,0],[r,b,0],[r,t,0],[l,t,0]);
   rect(-x,b,x,b+s);rect(-x,y-s,x,y);
   rect(-x,b+s,-x+s,y-s);rect(x-s,b+s,x,y-s);
   if(o.sign264==='rush'){
    // Arrowheads point forward inside the hazardous lane; rails still show
    // the complete hit envelope. Nothing is drawn outside the collision area.
    const h=Math.min(x*.58,.46),d=Math.min(.37,h*.82);
    const n=LOW?2:3,t=Math.max(.036,Math.min(.068,s*.48));
    for(let i=0;i<n;i++){
     const k=b+(y-b)*(.24+i*.52/(n-1));
     strip(-h,k-d,0,k+d,t);strip(0,k+d,h,k-d,t);
    }
   }
  }else{
   const w=edge(o.r),a=o.shape==='cone'?o.arc:tau,t=-a/2;
   band(o.r-w,o.r,t,a,steps);
   if(o.shape==='ring'&&o.r2>0){
    band(o.r2,o.r2+Math.min(w,(o.r-o.r2)*.4),t,a,steps);
    if(o.sign264==='annulus'){
     // Inward chevrons sit only in the danger band and point to its safe hole.
     // The separate outer continuous rim remains unchanged.
     const n=LOW?4:8,th=Math.min(.06,.017*o.r2),h=Math.min(.42,(o.r-o.r2)*.24);
     for(let i=0;i<n;i++){
      const k=(i+.5)*tau/n,p=pt(o.r2+w*1.28,k),l=pt(o.r2+w+h,k-.070),r=pt(o.r2+w+h,k+.070);
      strip(l[0],l[1],p[0],p[1],th);strip(p[0],p[1],r[0],r[1],th);
     }
    }
   }
   if(o.shape==='cone'&&a<tau){
    const q=Math.min(a*.22,w/o.r*1.36);
    band(0,o.r-w,t,q,1);band(0,o.r-w,t+a-q,q,1);
   }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));return geo;
 }
 function can217(o){
  if(o.shape==='line')return Number.isFinite(o.w+o.len)&&o.w>0&&o.len>0;
  if(!Number.isFinite(o.r)||o.r<=0)return false;
  if(o.shape==='circle')return true;
  if(o.shape==='cone')return Number.isFinite(o.arc)&&o.arc>0&&o.arc<tau;
  return o.shape==='ring'&&Number.isFinite(o.r2)&&o.r2>0&&o.r>o.r2;
 }
 tele=function(o){
  const ret=spawn.apply(this,arguments);
  if(o?.own!=='e'||!o.fill?.isMesh||!can217(o))return ret;
  const fill=o.fill,inner=fill.parent,orig=inner.children.find(m=>m!==fill);
  const ring=o.shape==='ring',edge=ring?orig?.children[0]:orig;
  if(!edge?.isMesh||!edge.material?.color||!fill.material?.color)return ret;
  const steps=o.shape==='circle'?40:ring?36:24;
  // teleHits varsayılan oyuncu merkezi payı .3; koni açısına .1 ekler.
  const limit={shape:o.shape,r:o.r+.3,r2:Math.max(0,o.r2-.3),arc:Math.min(tau,o.arc+.2),
   start:-.3,len:o.len+.3,w:o.w+.6,sign264:o.warnKind264};
  const geo=envelope217(limit,steps);
  if(ring){
   // Dolgu yarıçapla ölçeklenmez: güvenli merkez hep boş, halka açısal olarak dolar.
   fill.geometry=new THREE.RingGeometry(limit.r2,limit.r,steps,1,Math.PI/2,tau);
   fill.geometry.setDrawRange(0,0);fill.userData.own=1;fill.scale.setScalar(1);
   for(const m of orig.children.slice(1)){orig.remove(m);m.material.dispose();}
  }else if(o.shape==='line'){
   if(edge.geometry===fill.geometry)fill.userData.own=1;
   fill.position.y=limit.start;fill.scale.set(limit.w,.01,1);
  }else if(o.shape==='cone'){
   fill.geometry=new THREE.CircleGeometry(1,steps,-limit.arc/2,limit.arc);
   fill.userData.own=1;
  }
  edge.geometry=geo;edge.userData.own=1;edge.scale.setScalar(1);edge.renderOrder=901;
  for(const m of [edge.material,fill.material]){
   m.side=THREE.FrontSide;m.blending=THREE.NormalBlending;
  }
  edge.material.color.lerp(white,.32);edge.material.opacity=WARN_GROUND390.edge;
  fill.material.color.copy(edge.material.color).multiplyScalar(.7);fill.material.opacity=.045;
  o.warn217={edge,steps,ring,limit,n:0};return ret;
 };
 updateTele=function(){
  const ret=tick.apply(this,arguments);
  if(!Z?.tele)return ret;
  const calm=reduced.matches||(typeof FX13!=='undefined'&&!FX13.on);
  const mobileEarly=SET.readWarnJack14!==false&&SET.read620!==false&&
   typeof MOBILE_COMBAT_READ611!=='undefined'&&MOBILE_COMBAT_READ611.mobile()&&Z.kind==='dungeon';
  for(const o of Z.tele){
   const w=o.warn217;if(!w)continue;
   const k=Math.min(1,o.t/o.delay);
   if(w.ring){
    o.fill.scale.setScalar(1);
    const n=Math.floor(k*w.steps);
    if(n!==w.n){w.n=n;o.fill.geometry.setDrawRange(0,n*6);}
   }else if(o.shape==='line'){
    o.fill.scale.set(w.limit.w,Math.max(.01,(w.limit.len-w.limit.start)*k),1);
   }else o.fill.scale.setScalar(Math.max(.01,w.limit.r*k));
   // İkinci bir efekt ya da parıltı yok; düşük harekette çizgi sabit.
   // Maintain an early readable edge without increasing the floor wash.
   const src=o.src,early=mobileEarly&&!calm&&o.shape==='circle'&&o.own==='e'&&src?.rar===0&&
    !src.boss&&!src.elite&&!src.guard&&!src.mid&&!src.lord&&!src.summon&&!src.pvp&&!src.dummy10;
   w.edge.material.opacity=calm?WARN_GROUND390.edge:.165+.020*k;
   if(early)w.edge.material.opacity=Math.max(w.edge.material.opacity,.225);
   o.fill.material.opacity=calm?.060:.045+(WARN_GROUND390.fill-.045)*k;
  }
  return ret;
 };
}
