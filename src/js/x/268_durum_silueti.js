/* An effect on the enemy means the status is active, not merely that the attack used
   that element. One streamed mesh for nearby foes, depth-tested against the room. */
// Hoisted deliberately: the original boot switches to town before the x modules run.
var AIL283=(()=>{
 const max=12,geo=new THREE.BufferGeometry(),count=max*24*3;
 const pp=new THREE.BufferAttribute(new Float32Array(count*3),3).setUsage(THREE.DynamicDrawUsage);
 const cc=new THREE.BufferAttribute(new Float32Array(count*3),3).setUsage(THREE.DynamicDrawUsage);
 geo.setAttribute('position',pp);geo.setAttribute('color',cc);geo.setDrawRange(0,0);
 const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,
  opacity:.74,depthWrite:false,side:THREE.FrontSide,polygonOffset:true,polygonOffsetFactor:-.5}));
 m.name='ail283-enemy-status';m.frustumCulled=false;m.visible=false;m.renderOrder=14;
 scene.add(m);
 const near=new Array(max),distances=new Float32Array(max);
 const colors=[0x8ccfe8,0x4a809d,0xbce3ee,0x9e83c9,0xd6b7ee,0xfa9a49,0x9c4129].map(c=>new THREE.Color(c));

 let n=0,rx=1,rz=0,x=0,y=0,z=0;
 function vertex(u,v,w,c){pp.setXYZ(n,x+u*rx+w*rz,y+v,z+u*rz-w*rx);cc.setXYZ(n++,c.r,c.g,c.b);}
 function tri(a,b,c,d,e,f,g,h,i,col){
  // Coplanar local x points to camera right, local y up. Winding follows that plane.
  const c0=colors[col];vertex(a,b,c,c0);
  if((d-a)*(h-b)-(e-b)*(g-a)>0){vertex(d,e,f,c0);vertex(g,h,i,c0);}
  else{vertex(g,h,i,c0);vertex(d,e,f,c0);}
 }
 function rune(p,hh,wide,v,w,j,k){
  tri(p-wide,v,w,p,v-.04,w,p+.045,v+hh,w,j);
  tri(p,v-.04,w,p+wide,v,w,p+.045,v+hh,w,k);
 }
 function arc(a,b,c,d,w,r){
  const k=(d-b)*.015/(Math.hypot(c-a,d-b)||1);
  const l=(c-a)*.015/(Math.hypot(c-a,d-b)||1);
  tri(a-k,b+l,w,a+k,b-l,w,c-k,d+l,w,r);tri(a+k,b-l,w,c+k,d-l,w,c-k,d+l,w,r);
 }
 function clear(){if(m.visible){m.visible=false;geo.setDrawRange(0,0);}}
 function update(){
  n=0;const quality=fxLv110();
  if(MODE!=='play'||!P||P.dead||!Z?.enemies||Z.kind==='town'||quality===0||!FX13.on){
   clear();return;
  }
  const limit=LOW||quality===1?6:max;
  let total=0;
  for(const e of Z.enemies){
   const a=e.ail,root=e.rig?.root;
   if(!a||e.dead||e.ally||e.pvp!=null||!root?.visible||!root.parent||root.position.y<-.4||
      !(a.frozen>0||a.ign>0||a.shock>0))continue;
   const dx=e.x-P.x,dz=e.z-P.z,dd=dx*dx+dz*dz;
   if(!Number.isFinite(dd)||dd>196)continue;
   let i=total;
   if(i>=limit){if(dd>=distances[limit-1])continue;i=limit-1;}
   else total++;
   while(i>0&&dd<distances[i-1]){near[i]=near[i-1];distances[i]=distances[i-1];i--;}
   near[i]=e;distances[i]=dd;
  }
  const calm=KOR182.reduce.matches||SET.nf12;
  for(let j=0;j<total;j++){
   const e=near[j],a=e.ail,at=e.rig.root.position;
   x=at.x;y=at.y;z=at.z;
   const dx=camera.position.x-x,dz=camera.position.z-z,d=Math.hypot(dx,dz);
   rx=d>.001?dz/d:1;rz=d>.001?-dx/d:0;
   const r=clamp(e.r||.3,.25,1.18),h=clamp((e.d?.sc||1)*1.08,.57,2.46);
   if(a.frozen>0){
    // Three offset upright ice wedges lock the feet; never a warning disc.
    const w=r*.73;
    rune(-r*.85,h*.57,w*.41,.035,-r*.22,0,1);
    rune(r*.76,h*.49,w*.44,.065,-r*.19,1,0);
    rune(-r*.14,h*.31,w*.43,.025,-r*.81,0,1);
   }
   if(a.shock>0){
    // One small angular spark at chest height, staggered endpoints rather than a flash.
    const f=calm?0:Math.floor(T*7+e.x*2.5+e.z*.17);
    const s=Math.floor(f%2)===0?1:-1,dr=Math.sin(f*1.47)*.065,w=-r*.52;
    arc(-r*1.15,h*(.80+dr),-r*.43,h*(1.04-dr),w,3);
    arc(-r*.43,h*(1.04-dr),r*.16,h*.83,w,4);
    arc(r*.16,h*.83,r*.98,h*(.95+s*.12+dr),w,3);
    if(!LOW)arc(-r*.43,h*(1.04-dr),-r*.22,h*1.16,w,3);
   }
   if(a.ign>0){
    // Broken upward embers behind shoulders, not orange circles below feet.
    const base=calm?.48:(T*.91+(e.x+e.z)*.21)%1;
    for(let i=0;i<(LOW?3:5);i++){
     const f=(base+i*.297+1)%1,u=(i%2?-1:1)*r*(1.02-.29*f),
       v=h*(.40+f*.95),w=r*.071,hh=h*(.075-.021*f);
     tri(u-w,v,-r*.36,u+w,v-.028,-r*.36,u+w*.19,v+hh,-r*.36,i%2?6:5);
    }
   }
   near[j]=null;
  }
  m.visible=n>0;geo.setDrawRange(0,n);
  if(n){
   pp.updateRange.offset=cc.updateRange.offset=0;
   pp.updateRange.count=cc.updateRange.count=n*3;pp.needsUpdate=cc.needsUpdate=true;
  }
 }
 return {update,clear};
})();
