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
 const cached={},casts=new WeakMap(),active=new Set();
 function hand(r){
  if(!P||r!==P.rig||MODE!=='play'||Z?.kind!=='dungeon'||P.dead||P.riding||P.jump||
     P.roll>0||P.dashS||P.leap||r.roll10||!r.kg170?.s?.visible||!r.weapon?.visible)return null;
  const it=P.eq?.weapon,list=hands[P.cls],style=P.cls==='sovalye'?'sword':'flail';
  if(!it||!list||it.uid||r.wm10!==style||r.weapon.kor182?.kit?.base!==it.base)return null;
  const n=EXTRA247[P.cls].indexOf(it.base);return n<0?null:list[n];
 }
 function type(m){return m==='sword'||m==='great'?'blade':m==='axe'?'axe':m==='hammer'||m==='mace'||m==='flail'?'mass':m==='scythe'?'sickle':m==='spear'?'point':null;}
 function geometry(key,steps){
  const id=key+':'+steps;if(cached[id])return cached[id];
  const f=styles[key],pts=[],rgb=[],cs=f.col.map(c=>new THREE.Color(c));
  function vertex(t,l){
   const a=(t-.53)*f.a*2,arch=Math.max(0,Math.sin(t*Math.PI))**.62;
   const radial=f.r-f.w*arch*l,side=f.side,flat=key==='point'?.34:1;
   const x=Math.sin(a)*radial*side*flat,z=Math.cos(a)*radial-(key==='point'?.32:.77);
   const y=key==='mass'?.04+.12*arch*(1-l):.10+f.h*t+.16*arch*(1-l);
   pts.push(x,y,z);
   const c=cs[l===0?1:l<.3?2:0],strength=.45+.55*arch;
   rgb.push(c.r*strength,c.g*strength,c.b*strength);
  }
  for(let i=0;i<steps;i++)for(const [a,b] of [[0,.18],[.18,1]]){
   const t=i/steps,u=(i+1)/steps;
   vertex(t,a);vertex(t,b);vertex(u,b);vertex(t,a);vertex(u,b);vertex(u,a);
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
   vertexColors:true,transparent:true,opacity:.86,side:THREE.DoubleSide,depthWrite:false
  }));
  a.name='epic266:'+q.type;a.position.set(e.x-ux*.24,q.type==='mass'?.19:.64,e.z-uz*.24);
  a.rotation.y=Math.atan2(ux,uz);a.scale.setScalar(f.size*.78);
  a.renderOrder=5;active.add(a);
  a.material.addEventListener('dispose',()=>active.delete(a));
  addFx(a,f.life,(m,t)=>{
   m.scale.setScalar(f.size*(.78+.44*easeOut(t)));
   m.rotation.y=Math.atan2(ux,uz)+f.side*.26*easeOut(t);
   m.material.opacity=.88*(1-t*t)*Math.min(1,(1-t)*5);
  });
 }
 return {
  hand,
  accept(s,idx){
   if(idx!==0||MODE!=='play'||Z?.kind!=='dungeon'||P.dead||NET.cosm||
      P.act==='rollstrike'||moves[P.cls]!==s.key)return;
   const w=P.eq?.weapon,m=w?.m,k=type(m),step=s.combo??(P.cls==='rahibe'?cue262.stage(P):0);
   if(!k||!(step>=2))return;
   casts.set(s,{w,type:k,p:P,z:Z,stamp:P.actStamp,done:false});
  },
  hit(e,s,o){
   const q=casts.get(s);
   if(!q||q.done||!o?.cue262||P!==q.p||Z!==q.z||P.eq?.weapon!==q.w||P.dead||
      P.actStamp!==q.stamp||P.actSk!==s.sk||P.roll>0||e.pvp!=null||
      !Number.isFinite(o.fx)||!Number.isFinite(o.fz))return;
   q.done=true;try{present(e,q,o);}catch(_){}
  },
  strong:s=>!!casts.get(s)?.done,
  weight(r,c,phase,contact,step){
   if(LOW||SET.nf12||KOR182.reduce.matches||!P.eq?.weapon)return;
   const m=r.wm10,extra=hand(r)!==null;
   if(!extra&&!(c==='sovalye'&&(m==='great'||m==='axe'||m==='hammer')||
       c==='rahip'&&m==='scythe'||c==='rahibe'&&m==='spear'))return;
   const fin=step>=2,late=(phase-contact)/Math.max(.15,1-contact),pre=phase/Math.max(.10,contact);
   const coil=phase<contact?Math.sin(Math.PI*unit180(pre))**2:0;
   const drive=phase>=contact?Math.sin(Math.PI*unit180(late/.86))**1.3:0;
   const w=fin?1:.35;
   const pitch=w*(drive*(m==='spear'?.10:.22)-coil*.096);
   r.chest.rotation.x+=pitch;r.head.rotation.x-=pitch*.55;
   const yaw=r.chest.rotation.y;
   r.chest.rotation.y+=clamp(yaw,-.65,.65)*w*(coil*.21+drive*.16);
   r.hips.rotation.y-=clamp(yaw,-.55,.55)*w*coil*.12;
   r.armR.rotation.x-=w*(coil*.135+drive*.072);
  }
 };
})();
