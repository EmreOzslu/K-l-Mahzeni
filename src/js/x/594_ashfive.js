/* AshEngine III. Presentation is disposable. Conditions use the current dungeon
   clock and existing combat fields, never the save or reward generator. */
const ASH594=(()=>{
 const active=()=>MODE==='play'&&Z?.kind==='dungeon'&&P&&!P.dead&&SET.ash594!==false;
 const calm=()=>KOR182.reduce.matches||SET.nf12;
 const detail=()=>!LOW&&FGOV.lv<2&&FX13.on&&!calm();
 const solo=()=>active()&&!NET.on&&!NET.cosm&&!Z.pvp;
 const crowd=()=>Z.enemies.length>30||FGOV.lv>0;
 // A sustained surge can reach the existing governor's next band before
 // the periodic sampler catches up. It owns recovery and the CSS HUD.
 let previous=0,slow=0,adjusted=0;
 XTICK.push(()=>{
  const now=performance.now(),ms=now-previous;previous=now;
  if(FGOV.sahip||!active()||document.hidden||wake10.native||GFX69.lost||now<FGOV.grace||
     Z.enemies.length<30||FGOV.lv>=FG_PR.length-1||now<adjusted||ms>900||
     ms<(SET.bat?54:33)){slow=0;return;}
  if(++slow<5)return;
  slow=0;adjusted=now+2300;
  FGOV.lv=Math.min(FG_PR.length-1,FGOV.lv+(ms>80?2:1));
  FGOV.lockUp=now+6000;FGOV.good=FGOV.bad=0;queueQuality69();
 });
 // Avoid layout-triggering viewport reads on empty frames. A pending sprite
 // still needs a final cleanup pass even when the damage list just emptied.
 const numbers=updateDN;
 updateDN=function(dt){
  if(!DNS.length&&!DN12.act.length)return;
  return numbers.apply(this,arguments);
 };
 // Skip only the visual sample. AI, collisions, status timers and bars remain
 // on the simulation clock. Never thin boss tells or first-load frames.
 const gm=gmEnemy,view=new THREE.Matrix4(),point=new THREE.Vector3();
 let frame=-1;
 const stats={skip:0,far:0,full:0};
 gmEnemy=function(e,dt,mv){
  const r=e.rig;
  if(!active()||!r||e.dead||e.ally||e.pvp!=null||e.boss||e.lord||e.act||e.charging||e.rise||e.flash>0||e.hurt>0||
     !crowd()||!(dt>0)||(!r.gm&&!r.kmen544&&e.gmTry==null)){
   if(r)r.lag594=0;
   return gm.apply(this,arguments);
  }
  const dx=e.x-P.x,dz=e.z-P.z,d2=dx*dx+dz*dz;
  if(d2>36){
   if(frame!==last){frame=last;view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);}
   const size=e.d.sc||1;
   point.set(e.x,1.1*size,e.z).applyMatrix4(view);
   if(Math.abs(point.x)>1+.44*size||Math.abs(point.y)>1+.78*size){
    r.lag594=0;stats.skip++;return true;
   }
   if(d2>72&&!(r.lodC5&&LOD5.mob&&!r.gm)&&e.ail.stunned<=0&&e.ail.frozen<=0){
    const elapsed=(r.lag594||0)+dt;
    if(elapsed<(d2>169?.086:.049)){r.lag594=elapsed;stats.far++;return true;}
    dt=Math.min(elapsed,.1);
   }
  }
  stats.full++;r.lag594=0;
  return gm.call(this,e,dt,mv);
 };

 const mist=[.62,.73,.79],frost=[.57,.89,1],coal=[1,.34,.08],sand=[.48,.39,.27];
 let zone,player,nextFx=0,nextFinish=0,ownerTime=-1,seenBoss=new WeakSet();
 const marks=new WeakMap(),burning=new WeakMap();
 const embers=Array.from({length:4},()=>({end:-1}));
 let emberIndex=0,nextEmber=0;
 const palettes=[0xc0ddec,0xffcf98,0xa0c7ca];
 function reset(){
  if(zone===Z&&player===P&&T>=ownerTime){ownerTime=T;return;}
  zone=Z;player=P;ownerTime=T;nextFx=nextFinish=0;
  for(const p of patches)p.end=-1;
  for(const b of embers){b.end=-1;b.prop=null;}
  nextEmber=0;
 }
 function burst(x,y,z,color,n,up,spread,gravity){
  if(!FX13.on||calm()||fxLv110()===0)return;
  const count=Math.min(n,LOW||crowd()?5:14);
  if((PN.sparkCount||0)+count>PN.n*.045)return;
  PN.sparkCount=(PN.sparkCount||0)+count;
  for(let i=0;i<count;i++){
   const a=i*2.4,v=spread*(.5+i/count);
   PN.emit(x,y,z,Math.cos(a)*v,up*(.52+i/count),Math.sin(a)*v,.33+i*.012,
    color===mist?.28:.065,color,gravity,1.3,color===mist?1.9:0,color===mist?.33:.85);
  }
 }
 // One draw for the entire field. Flat rings follow water. Vertical quads
 // use a soft noise profile for air shafts, dust and drifting steam.
 const patches=Array.from({length:14},()=>({end:-1}));
 let index=0,field;
 function mark(x,z,r,life,kind){
  const p=patches[index++%patches.length];
  p.x=x;p.z=z;p.r=r;p.end=T+life;p.life=life;p.kind=kind;
 }
 function create(){
  const g=new THREE.PlaneGeometry(1,1,2,7);
  g.setAttribute('state',new THREE.InstancedBufferAttribute(new Float32Array(24*2),2));
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,
   uniforms:{clock:{value:0},tint:{value:new THREE.Color()}},
   vertexShader:`uniform float clock;attribute vec2 state;varying vec2 v,tag;
   void main(){
    tag=state;v=uv*2.-1.;vec3 p=position;
    if(state.x>4.5&&state.x<7.5){
     float freeEnd=state.x>6.5?uv.y:1.-uv.y;
     float wind=clock*1.7+instanceMatrix[3].x;
     p.x+=freeEnd*(.12*sin(wind)+.035*sin(wind*2.+uv.y*7.));
     p.z+=freeEnd*.05*cos(wind+uv.y*9.);
    }
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
   }`,
   fragmentShader:`uniform float clock;uniform vec3 tint;varying vec2 v,tag;
   void main(){
    float k=tag.x,t=clock,rad=length(v),alpha=tag.y;
    vec3 col=tint;
    if(k>7.5){
     col=vec3(.035,.03,.025);alpha*=.35*(1.-smoothstep(.12,1.,rad));
    }else if(k>6.5){
     float blade=abs(fract(v.x*2.+v.y*.37)-.5);
     alpha*=.72*(1.-smoothstep(.02,.23,blade+.1*v.y));
     col=mix(vec3(.06,.11,.08),vec3(.36,.44,.19),v.y*.5+.5);
    }else if(k>5.5){
     float link=length(vec2(v.x,(fract(v.y*4.)-.5)*2.));
     alpha*=.8*(1.-smoothstep(.13,.25,abs(link-.68)));
     col=vec3(.27,.23,.2)+.09*v.x;
    }else if(k>4.5){
     if(v.y<-.88+.2*abs(v.x)+.07*sin(v.x*24.))discard;
     float trim=step(.83,abs(v.x))+step(abs(abs(v.x)+abs(v.y)-.47),.045);
     col=mix(vec3(.23,.058,.035),vec3(.62,.41,.16),trim)*(.87+.13*sin(v.x*10.+clock));
     alpha*=.89;
    }else if(k<.5){
     float q=v.x+.24*v.y+.045*sin(t*.78+v.y*3.);
     alpha*=.086*exp(-q*q*6.)*(1.-v.y*v.y)*(.78+.22*sin(18.*q+t*.42));
    }else if(k<1.5){
     float wave=sin(rad*24.-t*3.+sin(v.x*6.+t));
     col=vec3(.28,.64,.75);alpha*=.23*(1.-smoothstep(.42,1.,rad))*(.46+.54*wave*wave);
    }else if(k<2.5){
     col=vec3(.77,.87,.91);alpha*=.28*(1.-smoothstep(.1,1.,rad))*(.75+.25*sin(v.y*9.-t*4.+v.x*4.));
    }else{
     col=k<3.5?vec3(.22,.16,.12):vec3(.42,.75,.94);
     alpha*=.22*(1.-smoothstep(.25,1.,rad))*(.6+.4*cos(atan(v.y,v.x)*9.+rad*4.));
    }
    gl_FragColor=vec4(col,alpha);
   }`});
  field=new THREE.InstancedMesh(g,mat,24);
  field.name='Ash594';field.frustumCulled=false;field.renderOrder=-4;
  field.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(field);
 }
 const o=new THREE.Object3D();
 function plane(x,y,z,w,h,kind,a){
  if(field.count>=24)return;
  o.position.set(x,y,z);o.scale.set(w,h,1);
  o.rotation.x=kind===0||kind===2||(kind>=5&&kind<8)?0:-Math.PI/2;o.updateMatrix();
  field.geometry.attributes.state.setXY(field.count,kind,a);
  field.setMatrixAt(field.count++,o.matrix);
 }
 function world(){
  if(field)field.visible=false;
  if(!active())return;
  reset();
  if(!detail()||crowd())return;
  if(!field)create();
  field.count=0;
  const u=field.material.uniforms;u.clock.value=T;
  u.tint.value.setHex(palettes[(Z.floor||P.floor||0)%3]);
  // Stretched contact shadows opposite the strongest nearby pooled spell.
  const light=DL[DL.length-1];
  if(light&&light.i>0){
   let shadows=0;
   for(const e of Z.enemies){
    if(!valid(e)||e.boss)continue;
    const x=e.x-light.x,z=e.z-light.z,d=Math.hypot(x,z);
    if(d>.05&&d<4){
     plane(e.x+x*.105,.026,e.z+z*.105,e.r*3.6,e.r*2.45,8,(1-d*.25)*light.t/light.max);
     if(++shadows>=4)break;
    }
   }
  }
  for(const p of patches){
   if(T>=p.end)continue;
   const a=(p.end-T)/p.life,steam=p.kind===2;
   plane(p.x,steam?.55+1-a:.031,p.z,p.r*(1.4-a*.5),p.r, p.kind,a);
  }
  for(const h of Z.hz82||[]){
   if(h.k==='water'&&!h.used&&Math.hypot(h.x-P.x,h.z-P.z)<12)plane(h.x,.033,h.z,h.r*2,h.r*2,1,1);

  }
  if(T>=nextEmber){
   for(const b of embers)if(b.end>T&&!b.prop.dead){
    burst(b.prop.x,.35,b.prop.z,coal,4,2,.48,1);nextEmber=T+.13;break;
   }
  }
  let n=0;
  for(const room of Z.rooms||[]){
   const x=room.cx+1,z=room.cy-.7,d=Math.hypot(x-P.x,z-P.z);
   if(d<12){
    plane(x,2.5,z,3.7,5,0,Math.min(1,(12-d)*.4));
    // Only against a solid rear wall. Doorways and the play lane stay clear.
    const bx=room.cx+.5,bz=room.cy-room.h*.5+1;
    if(!blocked(bx,bz,.08)&&blocked(bx,bz-.92,.08)){
     plane(bx,1.9,bz,.71,1.84,5,1);
     plane(bx+.54,2.1,bz,.09,1.62,6,1);
     plane(bx-.62,.19,bz,.59,.38,7,1);
    }
    if(++n===3)break;
   }
  }
  field.visible=field.count>0;
  field.instanceMatrix.needsUpdate=field.geometry.attributes.state.needsUpdate=true;
 }
 XTICK.push(world);
 function valid(e){return e&&!e.dead&&!e.ally&&!e.gone&&!e.rise&&e.ail&&e.pvp==null;}
 function wet(e,h){return (e.x-h.x)**2+(e.z-h.z)**2<=(h.r+e.r)**2;}
 // Only a real impact can carry a condition across a pool. No synthetic
 // dealHit recursion, reward roll, damage multiplier or remote writes.
 function conduct(e,h){
  if(!wet(e,h)||h.used||h.zap||burning.get(h)>T)return;
  burning.set(h,T+1.35);
  let count=0;
  for(const other of Z.enemies){
   if(other===e||!valid(other)||!wet(other,h)||!losClear(e.x,e.z,other.x,other.z))continue;
   other.ail.shock=Math.max(other.ail.shock,1.4);
   if(detail()&&(PN.sparkCount||0)+8<PN.n*.045){
    PN.sparkCount=(PN.sparkCount||0)+8;
    for(let j=0;j<8;j++){
     const f=(j+.5)/8;
     PN.emit(lerp(e.x,other.x,f),.66+.095*Math.sin(j*4),lerp(e.z,other.z,f),0,.31,0,.15,.091,frost,0,0,0,.94);
    }
   }
   if(++count===3)break;
  }
 }
 function impact(e,s,n,crit,o){
  if(!solo()||!s?.sk||!e?.ail||!(n>0)||s.cosm||s.call||o?.fin436||e.ally||e.pvp!=null||
     (s.key?.[0]!==P.cls[0])||!(o?.cue262||o?.local272||s.sk===SKILLS.c_zincir))return;
  reset();
  const el=s.sk.el,prev=DUEL586.current(e)?.el;
  const heavy=s.key==='s_ezici'||s.key==='s_yarma'&&s.combo===2;
  const steam=el==='fire'&&(prev==='cold'||e.ail.frozen>0)||el==='cold'&&(prev==='fire'||e.ail.ign>0);
  const shatter=heavy&&e.ail.frozen>0;
  if(el==='light'){
   const pool=hzNear82(e.x,e.z,'water');if(pool)conduct(e,pool);
  }
  if(el==='fire'){
   for(const b of Z.brk){
    if(!b.dead&&(b.kind==='crate'||b.kind==='barrel')&&(b.x-e.x)**2+(b.z-e.z)**2<2.25){
     if(!(burning.get(b)>T)){
      const ember=embers[emberIndex++%embers.length];
      ember.prop=b;ember.end=T+1.65;burning.set(b,ember.end);
      mark(b.x,b.z,.9,2.1,3);
     }
     break;
    }
   }
  }
  if(valid(e)&&!e.boss&&!e.lord){
   if(steam)e.ail.cslow=Math.max(e.ail.cslow||0,1.4);
   if(shatter){e.ail.frozen=0;e.ail.stunned=Math.max(e.ail.stunned,.52);}
   if(heavy&&!e.act&&!e.charging&&!isPuppet(e)){
    const mass=clamp((e.d.sc||1)*(e.rar>=2?1.34:1),.75,2);
    const force=clamp(1.44/mass,.72,1.8);
    e.kb[0]*=force;e.kb[1]*=force;
    if(mass<1.14){
     e.ail.stunned=Math.max(e.ail.stunned,.39);
     const len=Math.hypot(e.kb[0],e.kb[1]);
     if(len>.1){
      const b=checks[checkCursor++%checks.length];
      b.e=e;b.zone=Z;b.x=e.kb[0]/len;b.z=e.kb[1]/len;b.end=T+.24;
     }
    }
   }
  }
  if(!detail()||T<nextFx)return;
  if((steam||shatter||pinnacle())&&DL.length<5)addLight(e.x,1,e.z,steam||shatter||el==='cold'?0x84ccff:el==='light'?0xb597ff:0xff8032,1.35,.14);
  nextFx=T+.085;
  if(steam){mark(e.x,e.z,1.9,1.1,2);burst(e.x,.5,e.z,mist,9,1.45,.91,.3);}
  else if(shatter){mark(e.x,e.z,1.7,1.35,4);burst(e.x,.85,e.z,frost,14,2.5,3,11);}
  else if(heavy||el==='fire'||el==='cold'){
   mark(e.x,e.z,heavy?1.8:1.25,1.8,el==='cold'?4:3);
   burst(e.x,.13,e.z,heavy?sand:el==='cold'?frost:coal,8,heavy?1.35:2,1.8,heavy?7:2);
  }
 }
 ON.add('hit',impact,15,'elements594');
 // Gameplay collision checks remain active at low quality and reduced motion.
 const checks=Array.from({length:24},()=>({e:null})),rebounds=new WeakMap();
 let checkCursor=0;
 function wall(){
  for(const b of checks){
   const e=b.e;if(!e)continue;
   if(T>b.end||b.zone!==Z||!solo()||!valid(e)||e.act||e.charging||e.ail.frozen>0||
      e.kb[0]*b.x+e.kb[1]*b.z<=0){b.e=b.zone=null;continue;}
   if(!blocked(e.x+b.x*.21,e.z+b.z*.21,e.r))continue;
   rebounds.set(e,T+.42);e.kb[0]=e.kb[1]=0;
   e.ail.stunned=Math.max(.42,e.ail.stunned);
   burst(e.x,.64,e.z,sand,8,1.45,1.3,5);
   b.e=b.zone=null;
  }
 }
 XTICK.push(wall);
 ON.add('kill',e=>{
  if(!solo()||!e||e.ally||e.owner||e.summon||e.pvp!=null||e.dummy10||!detail())return;
  reset();if(T<nextFinish||Math.hypot(e.x-P.x,e.z-P.z)>9)return;
  const final=!Z.enemies.some(x=>x!==e&&valid(x)&&Math.hypot(P.x-x.x,P.z-x.z)<11);
  if(!final&&!e.boss&&e.rar<2)return;
  nextFinish=T+2.4;
  const big=e.boss||e.d.sc>1.25,caster=e.d.rig==='caster'||e.d.bow;
  burst(e.x,big?.25:1,e.z,caster?frost:big?sand:coal,14,caster?2.6:1.8,big?3:1.8,big?8:3);
  mark(e.x,e.z,big?2.7:1.55,2,caster?4:3);
  if(final&&!e.boss&&!Z.tele.some(t=>t.own==='e'))slowmo(.135);
 },-70,'finish594');
 // Equipment is evaluated per slot. No level override on a starter sword.
 function pinnacle(){return tier(P.eq?.weapon)>=4&&P.eq.weapon.rar>=3;}
 function tier(it){
  if(!it||it.kind!=='gear'||it.unid||!(it.il>=10))return 0;
  return it.il>=100?5:it.il>=75?4:it.il>=50?3:it.il>=25?2:1;
 }
 const matrix=new THREE.Matrix4(),color=new THREE.Color(),anchor=new THREE.Vector3();
 let crystal,metal;
 const release=disposeRig;
 disposeRig=function(r){
  const mesh=r?.kg170?.regalia594?.mesh;
  if(mesh){mesh.parent?.remove(mesh);mesh.dispose?.();}
  return release.apply(this,arguments);
 };
 function attach(K,r){
  if(!crystal){
   crystal=new THREE.OctahedronGeometry(1);
   metal=new THREE.MeshPhongMaterial({shininess:39,specular:0x696054});
  }
  const mesh=new THREE.InstancedMesh(crystal,metal,16);
  mesh.name='Ascension594';mesh.frustumCulled=false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  r.yaw.add(mesh);
  const bone=n=>K.bones.find(v=>v.n===n)?.b;
  return K.regalia594={mesh,head:bone('head'),spine:bone('spine_03'),hand:bone('hand_l')};
 }
 function part(mesh,x,y,z,w,h,d,angle,col){
  o.position.set(anchor.x+x,anchor.y+y,anchor.z+z);o.scale.set(w,h,d);
  o.rotation.set(0,0,angle);o.updateMatrix();
  mesh.setMatrixAt(mesh.count,o.matrix);mesh.setColorAt(mesh.count++,color.setHex(col));
 }
 // Only lift the rendered rig. The hand and focus settle together at the
 // same height before the recovery ends. No invulnerability or move input.
 const lift=new THREE.Vector3();
 function floatCast(K,p){
  const sk=p.actSk;
  if(!p.act||p.cls!=='cadi'||!detail()||p.hurt>0||p.dashS||p.roll>0||p.jump||p.leap||
     !gate180(p,p.rig)||!(p.actDur>.15)||!(sk===SKILLS.c_yildirim||sk===SKILLS.c_kar||
     sk===SKILLS.c_atesyag||sk===SKILLS.c_goktasi||sk===SKILLS.c_sifir))return;
  const t=unit180(p.actT/p.actDur);
  const height=(pinnacle()?.38:.255)*ease180(t/.39)*(1-ease180((t-.54)/.43));
  matrix.copy(K.s.parent.matrixWorld).invert();
  const a=matrix.elements;
  K.s.position.add(lift.set(a[4],a[5],a[6]).multiplyScalar(height));
  K.s.updateWorldMatrix(false,true);
 }
 function dress(r,K,p){
  let a=K.regalia594;
  if(a)a.mesh.visible=false;
  if(!active()||!K.s.visible||r.gm||p.riding||VK72.preview||VK72.cur||
    (p.cls!=='cadi'&&p.cls!=='sovalye'))return;
  floatCast(K,p);
  const armor=tier(p.eq.armor),helm=tier(p.eq.helm),weapon=tier(p.eq.weapon);
  if(!(armor||helm||weapon))return;
  if(!a)a=attach(K,r);
  if(!a.head||!a.spine||!a.hand)return;
  const m=a.mesh,mage=p.cls==='cadi',rare=p.eq.weapon?.rar>=3,live=!calm()&&!LOW;
  const gem=mage?0x76eaff:0xff9a46,trim=mage?0x999ed4:0xc4965b;
  const k=live&&p.act&&p.actDur>0?Math.sin(Math.PI*unit180(p.actT/p.actDur)):0;
  const wave=live?Math.sin(T*3)*.025:0;
  matrix.copy(r.yaw.matrixWorld).invert();m.count=0;
  anchor.setFromMatrixPosition(a.spine.matrixWorld).applyMatrix4(matrix);
  if(armor)for(let side=-1;side<=1;side+=2){
   const span=.155+.026*armor;
   part(m,side*span,.025,-.045,.05+.016*armor,mage?.06+.025*armor:.066,.097,-side*.49,armor===1?0x784829:trim);
   if(armor>=3)part(m,side*(span+.055),.023+wave,-.095,.042,.105+.018*armor,.049,-side*(.59+k*.27),armor>=4?gem:trim);
   if(armor===5)part(m,side*.26,-.11,-.15,.036,.225,.061,side*(.36+wave+k*.2),trim);
  }
  anchor.setFromMatrixPosition(a.head.matrixWorld).applyMatrix4(matrix);
  if(helm>=2)for(let side=-1;side<=1;side+=2){
   part(m,.133*side,.073,-.015,.033,.048+.024*helm,.064,-side*(mage?.61:.21),helm>=4?gem:trim);
  }
  if(helm===5)part(m,0,.205+(mage?wave:0),.032,.042,.089,.049,0,gem);
  anchor.setFromMatrixPosition(a.hand.matrixWorld).applyMatrix4(matrix);
  if(weapon){
   const n=rare?weapon+1:weapon;
   for(let j=0;j<n;j++){
    const angle=j*Math.PI*2/n+(live&&rare?T*(mage?2.7:1.7):0);
    const radius=(mage?.104:.073)+(rare?.046:0)+k*.042;
    part(m,Math.cos(angle)*radius,Math.sin(angle)*radius,0,.019,.03+.007*weapon,.022,angle,weapon>=4||rare?gem:trim);
   }
  }
  m.visible=m.count>0;
  if(m.visible)m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true;
 }
 function entrance(dt){
  if(!active()||calm()||!(dt>0)||CAM7.zone!==Z)return;
  for(const e of Z.enemies){
   if(!e.boss||!e.aggro||e.dead||Math.hypot(e.x-P.x,e.z-P.z)>11)continue;
   if(!seenBoss.has(e)){
    seenBoss.add(e);marks.set(e,T);
    burst(e.x,.2,e.z,sand,12,.96,2.9,3);
   }
   const u=(T-marks.get(e))/1.55;
   if(u>0&&u<1&&!e.act&&!e.charging){
    CAM7.m+=Math.max(0,1.19-CAM7.m)*Math.sin(Math.PI*u)*Math.min(1,dt*4);
   }
   break;
  }
 }
 XTICK.push(entrance);
 return {dress,tier,stats,world,wall,impact,conduct,active,pinnacle,rebounded:e=>rebounds.get(e)>T};
})();
