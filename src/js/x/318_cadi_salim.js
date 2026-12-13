/* 318 · Üç ayrı salım. 307'nin 13 pozu, giriş, hedef, mana ve temas saati korunur.
   C10 önkol devri, C02 açık→dar hat, C09 tek kısa düğüm. Görsel referans;
   alınmış klip, geometri ya da kare başına yeni efekt yok. */
{
 const accepted=new WeakSet(),parts=['hips','chest','head','armR','armL','elbowR','elbowL','handR','handL'];
 const point=new THREE.Vector3(),finger=new THREE.Vector3();
 function school(sk){
  return sk===SKILLS.c_atestopu?1:sk===SKILLS.c_buzmizrak?2:sk===SKILLS.c_zincir?3:0;
 }
 function clear(r){
  const q=r?.cast318;if(!q?.on)return;
  q.on=false;q.bones[0].position.copy(q.hip);
  for(let j=0;j<q.bones.length;j++)q.bones[j].quaternion.copy(q.base[j]);
 }
 function init(r){
  const bones=parts.map(k=>r[k]);if(bones.some(o=>!o))return;
  return r.cast318={bones,base:bones.map(b=>b.quaternion.clone()),hip:r.hips.position.clone(),
   feet:[new THREE.Vector3(),new THREE.Vector3()]};
 }
 function pulse(t,a,b,c,d){return ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));}
 function pose(r,p){
  if(p?.cls!=='cadi'||p.rig!==r||!p.act||p.act==='rollstrike'||MODE!=='play'||Z?.kind!=='dungeon'||
   p.dead||p.hurt>0||p.riding||p.roll>0||r.roll10||p.jump||p.leap||p.whirl||p.dashS||p.ail?.frozen||
   r.gm||!r.full268?.on||CHG10.on||SET.nf12||SET.motion180===false||KOR182.reduce.matches||
   p.actContactStamp07!==p.actStamp||r.m215?.showStamp!==p.actStamp||!(p.actContact07>0)||!(p.actDur>0))return;
  const k=school(p.actSk);if(!k)return;
  const t=FLUID269.sample(TEMAS272.phase(p)/p.actDur,r.m215.showContact);
  if(!(t>-1&&t<1))return;
  const q=r.cast318||init(r);if(!q||q.on)return;
  if(q.stamp!==p.actStamp||q.zone!==Z){
   q.stamp=p.actStamp;q.zone=Z;q.anchored=false;q.step=false;q.x=p.x;q.z=p.z;q.yaw=r.yaw.rotation.y;
  }
  if(p.moving>.15||Math.abs(p.x-q.x)+Math.abs(p.z-q.z)>.035||Math.abs(angDiff(q.yaw,r.yaw.rotation.y))>.085)q.step=true;
  q.on=true;q.t=t;q.hip.copy(r.hips.position);
  for(let j=0;j<q.bones.length;j++)q.base[j].copy(q.bones[j].quaternion);
  const w=1-.38*ease180((p.moving||0)/2.8),wind=w*pulse(t,-1,-.56,-.46,-.03);
  // Pelvis leads; arms carry the release a little longer. Electricity cuts off first.
  const drive=w*pulse(t,-.56,-.09,.06,k===3?.39:.61);
  const send=w*pulse(t,-.41,.018,k===2?.28:.105,k===3?.38:k===2?.73:.58);
  const rest=w*pulse(t,.075,k===3?.30:.43,.50,.97),lag=w*pulse(t,-.11,.16,.23,.81);
  const a=r.hips.rotation,c=r.chest.rotation,h=r.head.rotation;
  const A=r.armR.rotation,B=r.armL.rotation,E=r.elbowR.rotation,F=r.elbowL.rotation;
  const R=r.handR.rotation,L=r.handL.rotation;
  const pitch=k===1?.118*drive-.066*wind:k===2?.066*send-.094*wind:.071*wind-.118*send;
  const turn=k===1?.16*wind-.104*send:k===2?.14*send-.07*rest:.133*send-.146*rest;
  const tilt=(k===1?-.084:k===2?.047:.106)*send;
  if(!q.step){
   r.hips.position.y-=(k===1?.044:k===2?.027:.014)*drive;
   a.y+=k===1?.111*wind-.083*drive:k===2?.081*drive:.048*(drive-wind);
   a.z+=(k===1?-.047:k===3?.052:.019)*drive;
  }
  c.x+=pitch;c.y+=turn;c.z+=tilt;
  h.x-=.72*pitch-.048*lag;h.y-=.72*turn+.057*lag;h.z-=.57*tilt;
  if(k===1){
   // Ateş: açık avuç çıkar, gövde ilerler; öbür el gardı geri alır.
   A.z+=.24*wind+.23*send;A.x-=.28*wind-.09*send;
   B.x+=.58*send-.24*rest;B.z-=.35*send+.15*wind;
   E.x-=.21*wind+.28*rest;F.x-=.45*wind+.24*rest;
   R.x+=.35*send-.18*wind;L.z-=.23*send-.19*rest;
  }else if(k===2){
   // Buz: iki yana aç, tek eksende tut; önce destek dirseği geri gelir.
   A.z+=.42*wind+.10*send;B.z-=.41*wind+.085*send;
   A.x-=.16*send;B.x-=.24*send-.33*rest;
   E.x-=.14*wind;F.x-=.41*rest;
   R.x+=.21*send;L.y+=.23*send-.19*rest;
  }else{
   // Zincir: kısa, dik bir düğüm. Sıçrayış başına yeni poz yok.
   A.x-=.33*send-.26*rest;A.z+=.20*wind-.10*rest;
   B.x+=.15*wind+.35*rest;B.z-=.13*send+.22*rest;
   E.x-=.24*wind+.42*rest;F.x-=.28*send+.24*rest;
   R.z-=.21*send-.18*rest;L.x-=.25*wind-.22*send;
  }
 }
 function settle(r,K,p){
  const q=r?.cast318;if(!q?.on||p?.rig!==r||q.stamp!==p.actStamp||!K)return;
  // Retargeting swaps GLB sides. Anchor the visual line to the real focus palm.
  const wire=r.wire318,grip=K.grip?.R;
  if(wire&&(wire.stamp!==q.stamp||wire.mesh.parent!==scene))r.wire318=null;
  if(wire?.stamp===q.stamp&&wire.mesh.parent===scene&&grip?.[4]){
   point.setFromMatrixPosition(grip[4].matrixWorld);
   if(grip[5])point.lerp(finger.setFromMatrixPosition(grip[5].matrixWorld),.55);
   if(grip[6]&&grip[7]){
    point.lerp(finger.setFromMatrixPosition(grip[6].matrixWorld),1/7);
    point.lerp(finger.setFromMatrixPosition(grip[7].matrixWorld),1/8);
   }
   wire.a.setXYZ(0,point.x,point.y,point.z);wire.a.needsUpdate=true;
  }
  if(q.step||q.t>.82)return;
  if(q.rig!==K){
   q.rig=K;q.anchored=false;
   q.legs=K.motion180?.legs||[leg180(K,'l'),leg180(K,'r')];
  }
  const legs=q.legs;if(!legs[0]||!legs[1])return;
  if(!q.anchored){
   if(q.t>.08)return;
   q.anchored=true;
   for(let i=0;i<2;i++)q.feet[i].setFromMatrixPosition(legs[i].f.matrixWorld);
  }
  const w=pulse(q.t,-.93,-.40,.38,.82);
  if(w>.001)for(let i=0;i<2;i++)solveLeg180(legs[i],q.feet[i],w,.18);
 }
 const undo=ACRO281.undo,apply=ACRO281.apply,stance=applyStance180;
 ACRO281.undo=function(r){clear(r);return undo.apply(this,arguments);};
 ACRO281.apply=function(r,p){const y=apply.apply(this,arguments);pose(r,p);return y;};
 applyStance180=function(r,K,p=P){const y=stance.apply(this,arguments);settle(r,K,p);return y;};

 // Pets, procs and network echoes can reference the same SKILLS row.
 // Match only the exact skill instance accepted by the local useSkill.
 const begin=TEMAS272.begin,chain=ARCH.chain;
 TEMAS272.begin=function(s){
  const y=begin.apply(this,arguments);
  if(P?.cls==='cadi'&&school(s.sk)&&P.actSk===s.sk&&!s.cosm&&Z?.kind==='dungeon')accepted.add(s);
  return y;
 };
 ARCH.chain=function(s){
  const start=fxl.length,y=chain.apply(this,arguments);
  if(!accepted.has(s)||s.sk!==SKILLS.c_zincir||P?.actSk!==s.sk||!P.rig||fxl.length<start+2)return y;
  // The native fork and its short bright core share one line buffer.
  // FX13 may have appended a sprite. Ignore the old effects and any other origin.
  for(let i=fxl.length-2;i>=start;i--){
   const m=fxl[i].mesh;
   if(!m?.isLineSegments||m.geometry!==fxl[i+1].mesh?.geometry)continue;
   const a=m.geometry.attributes.position;
   if(a?.count>=2&&Math.abs(a.getX(0)-P.x)<.001&&Math.abs(a.getY(0)-1.2)<.001&&Math.abs(a.getZ(0)-P.z)<.001){
    P.rig.wire318={stamp:P.actStamp,mesh:m,a};break;
   }
  }
  return y;
 };

 // Use the capped 282 plane, shader material, clock and projected direction.
 // Fire Remnant 328–364: a compact hot front, a broken, cooling wake.
 const fire=`
  varying vec2 vUv;
  uniform float age,seed;
  #include <fog_pars_fragment>
  float h318(vec2 p){
   vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
  }
  float n318(vec2 p){
   vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
   return mix(mix(h318(a),h318(a+vec2(1.,0.)),b.x),
              mix(h318(a+vec2(0.,1.)),h318(a+1.),b.x),b.y);
  }
  void main(){
   float x=vUv.x*2.-1.,y=vUv.y-.21,t=age*8.;
   vec2 w=vec2(3.8*x+seed,5.*y-t);
   float a=n318(w),b=n318(w*2.37+vec2(a,-t*.45));
   float turbulence=.68*a+.32*b;
   float curl=x+(a-.5)*(.16+.61*max(0.,y));
   float head=length(vec2(curl,y*4.18));
   float front=1.-smoothstep(.29,.76,head-.29*(turbulence-.5));
   float taper=1.-smoothstep(.01,.77,y);
   float jet=(1.-smoothstep(.13,.82,abs(curl)+y*.34))*
     smoothstep(-.10,.12,y)*taper;
   float flame=max(front,jet*(.38+1.54*turbulence));
   float alpha=smoothstep(.08,.65,flame)*(.88+.12*turbulence);
   if(alpha<.014)discard;
   float hot=clamp(front*.82+jet*.55+.44*(turbulence-.48),0.,1.);
   vec3 col=mix(vec3(.44,.021,.004),vec3(1.,.15,.009),smoothstep(.01,.55,hot));
   col=mix(col,vec3(1.,.72,.16),smoothstep(.51,.88,hot));
   col=mix(col,vec3(1.,.94,.67),1.-smoothstep(.00,.42,head));
   gl_FragColor=vec4(col,alpha);
   #include <tonemapping_fragment>
   #include <encodings_fragment>
   #include <fog_fragment>
  }`;
 function orient(p){
  const m=p.fire282;
  if(m&&m.material.fragmentShader===fire)m.position.set(0,-.21*m.scale.y,0).applyQuaternion(m.quaternion);
 }
 const trail=SPELL282.trail,track=SPELL282.track;
 SPELL282.trail=function(p){
  const y=trail.apply(this,arguments);
  if(p.own!=='p'||!accepted.has(p.s)||!p.m?.children?.[1])return y;
  const core=p.m.children[0],aura=p.m.children[1];
  if(p.kind==='fireball'&&p.s.sk===SKILLS.c_atestopu&&p.fire282){
   // Keep the real head, remove only the hard additive disc. No extra draw.
   core.scale.set(.071,.071,.09);aura.visible=false;
   p.fire282.scale.set(.33,1.31,1);p.fire282.material.fragmentShader=fire;orient(p);
  }else if(p.kind==='ice'&&p.s.sk===SKILLS.c_buzmizrak){
   aura.scale.set(.132,.132,.39);aura.material.opacity=.27;aura.material.side=THREE.FrontSide;
   core.material.color.setHex(0xb8e8ff);
  }
  return y;
 };
 SPELL282.track=function(p){const y=track.apply(this,arguments);orient(p);return y;};
}
