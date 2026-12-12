/* 254 · Ağır tutuş ve doğrulanmış bitiriş. Sadece yerel çizim/ses;
   silah sınıfı, isabet anı, menzil, girdi ve hasar değişmez. */
const EPIC266=(()=>{
 const styles={
  blade:{a:1.22,r:1.25,w:.27,h:.29,side:1,size:1.06,col:[0x7d3822,0xd58b57,0xf0bf82],life:.25},
  axe:{a:1.05,r:1.18,w:.34,h:.53,side:-1,size:1.04,col:[0x77452d,0xbd884f,0xe9bd7f],life:.24},
  mass:{a:.88,r:1.28,w:.29,h:.09,side:1,size:1.00,col:[0x664736,0xc4905d,0xdcbc89],life:.28},
  sickle:{a:1.35,r:1.26,w:.235,h:.40,side:-1,size:1.09,col:[0x682432,0xb85e69,0xe5a29b],life:.27},
  point:{a:.48,r:1.34,w:.185,h:.18,side:1,size:.90,col:[0x6f442b,0xc99a58,0xeac88e],life:.22}
 };
 const moves={sovalye:'s_yarma',bekci:'z_savur',rahip:'r_kesik',rahibe:'m_durtus'},hands={
  sovalye:[-.125,-.127,-.125],bekci:[.193,.208,.225]
 };
 const cached={},casts=new WeakMap(),active=new Set(),brace267=new Set(['sovalye','rahibe','bekci','rahip']);
 function hand(r){
  if(!P||r!==P.rig||MODE!=='play'||(Z?.kind!=='dungeon'&&Z?.kind!=='town')||P.dead||P.riding||P.jump||
     P.roll>0||P.dashS||P.leap||r.roll10||!r.weapon?.visible||r.weapon.parent!==r.handR)return null;
  const it=P.eq?.weapon,m=r.wm10,kit=r.weapon.kor182?.kit,list=hands[P.cls];
  if(!it||!list||m!==(P.cls==='sovalye'?'sword':'flail'))return null;
  const n=EXTRA247[P.cls].indexOf(it.base);
  if(n>=0&&kit?.base===it.base)return list[n];
  if(P.cls!=='sovalye')return null;
  if(kit?.km224)return -.115;
  const part=r.weapon.children.find(x=>x.userData.glb);
  const model=part?.children[0]?.children[0]?.name;
  return model==='antique_katana_01'?-.116:model==='wooden_handle_saber'?-.108:-.100;
 }
 function type(m){return m==='sword'||m==='great'?'blade':m==='axe'?'axe':m==='hammer'||m==='mace'||m==='flail'?'mass':m==='scythe'?'sickle':m==='spear'?'point':null;}
 function geometry(key,steps){
  const id=key+':'+steps;if(cached[id])return cached[id];
  const f=styles[key],pts=[],rgb=[],cs=f.col.map(c=>new THREE.Color(c));
  function vertex(t,l,dir){
   const a=(t-.53)*f.a*2,arch=Math.max(0,Math.sin(t*Math.PI))**.62;
   const radial=f.r-f.w*arch*l,side=f.side,flat=key==='point'?.34:1;
   const x=Math.sin(a)*radial*side*flat,z=Math.cos(a)*radial-(key==='point'?.32:.77);
   const y=key==='mass'?.04+.12*arch*(1-l):.10+f.h*t+.16*arch*(1-l);
   if(key==='point'){
    // Two jaws converge along the thrust. Preserve a clear opening inside
    // the stroke instead of another flattened horizontal slash.
    const w=.23*Math.pow(arch,.52),d=l<.3?.39*l:l*.66;
    pts.push((l===0?1:l<.3?.79:0)*w*dir,.05+t*.19+d*.13,-.66+t*2.18);
   }else pts.push(x,y,z);
   const c=cs[l===0?1:l<.3?2:0],strength=.45+.55*arch;
   rgb.push(c.r*strength,c.g*strength,c.b*strength);
  }
  for(const d of key==='point'?[-1,1]:[1])for(let i=0;i<steps;i++)for(const [a,b] of [[0,.18],[.18,1]]){
   const t=i/steps,u=(i+1)/steps;
   vertex(t,a,d);vertex(t,b,d);vertex(u,b,d);vertex(t,a,d);vertex(u,b,d);vertex(u,a,d);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));return cached[id]=g;
 }
 function present(e,q,o){
  for(const m of active)if(!m.parent){active.delete(m);m.material.dispose();}
  if(SET.nf12||KOR182.reduce.matches||!FX13.on||fxLv110()===0||!(+SET.impact>0)||
     e.rig?.root?.visible===false||active.size>=(LOW||MID?1:2))return;
  const f=styles[q.type],dx=e.x-o.fx,dz=e.z-o.fz,k=Math.hypot(dx,dz)||1,ux=dx/k,uz=dz/k;
  const a=new THREE.Mesh(geometry(q.type,LOW?8:MID?12:20),new THREE.MeshBasicMaterial({
   vertexColors:true,transparent:true,opacity:q.fin?.90:.72,side:THREE.DoubleSide,depthWrite:false
  }));
  a.name=(q.fin?'epic266:':'impact267:')+q.type;
  const yaw=Math.atan2(ux,uz),start=q.fin?.92:.73,spread=q.fin?.52:.37,life=q.fin?f.life*1.13:f.life*.81;
  a.position.set(e.x-ux*.33,q.type==='mass'?.20:q.type==='point'?.58:.65,e.z-uz*.33);
  a.rotation.y=yaw;a.scale.set(start*f.size,start*f.size,start*f.size*(q.type==='point'?1.37:1));
  if(q.type==='point')a.scale.x*=q.fin?1.34:1.00;
  a.renderOrder=5;active.add(a);
  a.material.addEventListener('dispose',()=>active.delete(a));
  addFx(a,life,(m,t)=>{
   const g=f.size*(start+spread*easeOut(t));
   m.scale.set(g*(q.type==='point'&&q.fin?1.34:1),g,g*(q.type==='point'?1.37:1));
   if(q.type!=='point')m.rotation.y=yaw+f.side*(q.fin?.32:.20)*easeOut(t);
   m.material.opacity=(q.fin?.94:.76)*(1-t*t)*Math.min(1,(1-t)*5);
  });
 }
 return {
  hand,
  accept(s,idx){
   if(idx!==0||MODE!=='play'||Z?.kind!=='dungeon'||P.dead||NET.cosm||
      P.act==='rollstrike'||moves[P.cls]!==s.key)return;
   const w=P.eq?.weapon,m=w?.m,k=type(m),step=s.combo??(P.cls==='rahibe'?cue262.stage(P):0);
   if(!k||!brace267.has(P.cls))return;
   casts.set(s,{w,type:k,fin:step>=2,p:P,z:Z,stamp:P.actStamp,done:false});
  },
  hit(e,s,o){
   const q=casts.get(s);
   if(!q||q.done||!o?.cue262||P!==q.p||Z!==q.z||P.eq?.weapon!==q.w||P.dead||
      P.actStamp!==q.stamp||P.actSk!==s.sk||P.roll>0||e.pvp!=null||
      !Number.isFinite(o.fx)||!Number.isFinite(o.fz))return;
   q.done=true;if(!TRACE271.will(s))try{present(e,q,o);}catch(_){}
  },
  strong:s=>{const q=casts.get(s);return !!(q?.done&&q.fin);},
  weighted:s=>!!casts.get(s)?.done,
  weight(r,c,phase,contact,step){
   if(LOW||SET.nf12||KOR182.reduce.matches||!P.eq?.weapon)return;
   const m=r.wm10,extra=hand(r)!==null;
   if(!extra&&!(c==='sovalye'&&(m==='great'||m==='axe'||m==='hammer')||
       c==='rahip'&&m==='scythe'||c==='rahibe'&&m==='spear'))return;
   const fin=step>=2,late=(phase-contact)/Math.max(.15,1-contact),pre=phase/Math.max(.10,contact);
   const coil=phase<contact?Math.sin(Math.PI*unit180(pre))**2:0;
   const drive=phase>=contact?Math.sin(Math.PI*unit180(late/.86))**1.3:0;
   const w=fin?1:.70,thrust=m==='spear',yaw=r.chest.rotation.y;
   // Keep the physical contact point in the authored frame. Compression
   // loads the back shoulder; the opposite shoulder drives past contact.
   const pitch=w*(drive*(thrust?.28:.31)-coil*(thrust?.115:.166));
   r.chest.rotation.x+=pitch;r.head.rotation.x-=pitch*.67;
   r.chest.rotation.y+=clamp(yaw,-.70,.70)*w*(coil*.30+drive*.28);
   r.hips.rotation.y-=clamp(yaw,-.57,.57)*w*coil*.20;
   r.armR.rotation.x-=w*(coil*.20+drive*(thrust?.245:.19));
   if(thrust)r.armL.rotation.x-=w*(coil*.11+drive*.18);
  }
 };
})();
