
/* 589 · Asa salımı: yükü elde değil odak ucunda göster. Görsel salım konumu
   mevcut çarpışma/hasar/pakete yazılmaz; eldeki modeli veya soketi değiştirmez. */
const ASA589=(()=>{
 const cache=new WeakMap(),arms=new WeakMap(),shots=new WeakMap();
 const v=Array.from({length:13},()=>new THREE.Vector3()),q=Array.from({length:5},()=>new THREE.Quaternion());
 const matrix=new THREE.Matrix4(),inv=new THREE.Matrix4(),bounds=new THREE.Box3();
 const tip=v[11],origin=v[12],bind={w:null,r:null,z:null,t:0,dx:0,dz:0,p:new THREE.Vector3()};
 let glow=null,drawing=false,weapon=null,lastFire=-Infinity,hot=0,flashRig=null,flashZone=null,fireKey='',fireAngle=0,fingerFlash=false,cell=-1;
 let castP=null,castZ=null,castStamp=-1,castKey='';
 let key='',load=0,present=0,kick=0,weight=0;
 const S='c_kivilcim',F='c_atestopu';
 const sat=k=>Math.max(0,Math.min(1,k));
 const smooth=k=>{const t=sat(k);return t*t*(3-2*t);};
 const isKey=k=>k===S||k===F;
 // ON.skill follows a successful useSkill, before the delayed shot. A
 // discarded hold, keyboard charge or unrelated cast cannot claim it.
 ON.add('skill',i=>{
  const q=AIMO.grab;
  if(!q?.staff||q.i!==i||q.p!==P||q.zone!==Z||q.cancel||CHG10.fire||
     !isKey(q.key)||P.actSk!==SKILLS[q.key])return;
  castP=P;castZ=Z;castStamp=P.actStamp;castKey=q.key;
 },-42,'focusRelease589');
 function item(r){
  if(SET.asa589===false||SET.nf12||KOR182.reduce.matches||!r||
    MODE!=='play'||Z?.kind!=='dungeon'||P?.rig!==r||P.cls!=='cadi'||!P.eq?.weapon||
    P.dead||P.riding||P.hurt>0||P.roll>0||P.dashS||P.jump||P.leap||P.whirl||P.ail?.frozen||
    r.gm||r.roll10||r.kgw||VK72.cur||VK72.preview||!r.root.visible||!r.weapon?.visible)return null;
  return r.wm10==='staff'||r.wm10==='wand'||r.wm10==='orb'?r.weapon:null;
 }
 function focus(r){
  if(!item(r)||CHG10.on)return false; // Keep desktop's native held-fireball charge.
  const cast=P.act&&P.act!=='rollstrike'&&(P.actSk===SKILLS[S]?S:P.actSk===SKILLS[F]?F:'');
  const held=typeof AIM311!=='undefined'&&AIM311.staffCast?.();
  key=cast||(isKey(held?.key)?held.key:'');if(!key)return false;
  load=held?.key===key?sat(held.charge):0;
  let push=0,recoil=0;
  if(cast){
   const t=TEMAS272.phase(P),point=Math.min(.1,P.actDur*.27);
   // A short forward presentation meets the real release, then the elbow yields.
   push=smooth(t/Math.max(.035,point*.77))*(1-smooth((t-point-.05)/(cast===F?.18:.12)));
   recoil=smooth((t-point)/.055)*(1-smooth((t-point-.065)/(cast===F?.18:.115)));
  }
  present=.36*load+.64*push;kick=recoil*(key===F?.94:.66);
  weight=Math.max(smooth(load*2)*.72,push,recoil);
  return weight>.001||!!cast;
 }
 function tipOf(w,m){
  const model=w.children.find(o=>o.visible&&o.name.startsWith('km-look531-'))||
              w.children.find(o=>o.visible&&o.userData.glb)||
              w.children.find(o=>o.visible&&o.userData.silah72)||
              w.children.find(o=>o.visible&&o.layers.isEnabled(0)&&!o.userData.sk17);
  let c=cache.get(w);
  if(c&&c.model===model&&c.m===m)return c.p;
  // Only measure when equipping/changing a mesh. Keep the focus on the
  // shaft centreline, just past its visible crown, not on a stray prong.
  w.updateWorldMatrix(true,true);inv.copy(w.matrixWorld).invert();bounds.makeEmpty();
  const read=o=>{
   if(!o.isMesh||!o.geometry?.attributes?.position||o.userData.sk17||!o.layers.isEnabled(0))return;
   if(o.material?.transparent&&o.material.opacity<.62)return;
   const a=o.geometry.attributes.position,step=Math.max(1,Math.floor(a.count/360));
   matrix.multiplyMatrices(inv,o.matrixWorld);
   for(let i=0;i<a.count;i+=step)bounds.expandByPoint(v[10].fromBufferAttribute(a,i).applyMatrix4(matrix));
  };
  if(model&&!model.isMesh)model.traverseVisible(read);
  else w.traverseVisible(read);
  const p=new THREE.Vector3(0,m==='orb'?.05:0,m==='staff'?1.18:m==='wand'?.55:.12);
  if(!bounds.isEmpty()&&bounds.max.z>.095&&bounds.max.z<2.65){
   if(m==='orb')bounds.getCenter(p);
   else p.z=bounds.max.z+.018;
  }
  cache.set(w,{model,m,p});
  return p;
 }
 function aimBone(node,from,to,a){
  if(!node?.parent)return;
  node.parent.getWorldQuaternion(q[1]).invert();
  from.normalize().applyQuaternion(q[1]);to.normalize().applyQuaternion(q[1]);
  q[2].setFromUnitVectors(from,to).multiply(node.quaternion);
  node.quaternion.slerp(q[2],a);node.updateWorldMatrix(false,true);
 }
 function arm(up,el,hand,sign,main){
  if(!up||!el||!hand)return;
  const root=v[0].setFromMatrixPosition(up.matrixWorld),mid=v[1].setFromMatrixPosition(el.matrixWorld),end=v[2].setFromMatrixPosition(hand.matrixWorld);
  const a=root.distanceTo(mid),b=mid.distanceTo(end),l=a+b;if(l<.15)return;
  const d=v[3].set(sign*(main?.10:.12),main?-.38+.23*present-.024*kick:-.41+.16*present,main?.37+.43*present-.15*kick:.30+.17*present).applyQuaternion(q[0]);
  const n=Math.min(l*.925,Math.max(Math.abs(a-b)+.006,d.length()*l));
  d.normalize();
  const bend=v[4].set(sign*.57,-.78,-.29).applyQuaternion(q[0]);bend.addScaledVector(d,-bend.dot(d)).normalize();
  const along=(a*a-b*b+n*n)/(2*n);
  const elbow=v[5].copy(root).addScaledVector(d,along).addScaledVector(bend,Math.sqrt(Math.max(0,a*a-along*along)));
  const target=v[6].copy(root).addScaledVector(d,n);
  const mixing=weight*(main?.94:.46);
  aimBone(up,v[7].subVectors(mid,root),v[8].subVectors(elbow,root),mixing);
  mid.setFromMatrixPosition(el.matrixWorld);end.setFromMatrixPosition(hand.matrixWorld);
  aimBone(el,v[7].subVectors(end,mid),v[8].subVectors(target,mid),mixing);
 }
 function bonePose(r,K){
  if(!drawing||!focus(r)||!K.s.visible||SET.motion180===false)return;
  let b=arms.get(K);
  if(!b){
   const find=n=>K.bones.find(e=>e.n===n)?.b;
   b={upperR:find('upperarm_l'),upperL:find('upperarm_r'),chest:find('spine_03'),head:find('head')};arms.set(K,b);
  }
  const R=K.grip?.R,L=K.grip?.L,orb=r.wm10==='orb',sign=orb?-1:1,amp=weight;
  // Shoulders initiate the cast, not the wrist. No spine root/hip/leg edits.
  if(b.chest){
   b.chest.rotateX((.13*present-.115*kick)*amp);
   b.chest.rotateY(sign*(-.11*present+.075*kick)*amp);
   if(b.head)b.head.rotateY(sign*(.077*present-.05*kick)*amp);
   b.chest.updateWorldMatrix(false,true);
  }
  r.yaw.getWorldQuaternion(q[0]);
  if(R)arm(b.upperR,R[3],R[4],1,!orb);
  if(L)arm(b.upperL,L[3],L[4],-1,orb);
 }
 function fallback(r){
  if(!r||r.kg170||!focus(r)||SET.motion180===false)return;
  const orb=r.wm10==='orb',a=orb?r.armL:r.armR,e=orb?r.elbowL:r.elbowR;
  if(!a||!e)return;
  a.rotation.x+=( -.57-.49*present+.25*kick-a.rotation.x)*weight;
  a.rotation.z+=( (orb?-.12:.12)-a.rotation.z)*weight;
  e.rotation.x+=( -.72+.17*present-.30*kick-e.rotation.x)*weight;
 }
 function source(r){
  const w=item(r);if(!w)return null;
  const m=r.wm10,f=focus(r),age=T-lastFire;
  const flash=flashRig===r&&flashZone===Z&&age>=0?sat(1-age/(fireKey===F?.25:.18)):0;
  if(!f&&!flash)return null; // No matrix/mesh work at idle.
  w.updateWorldMatrix(true,false);
  if(f&&weight>.001&&!CHG10.on&&SET.motion180!==false&&w.parent&&m!=='orb'){
   r.yaw.getWorldQuaternion(q[0]);w.parent.getWorldQuaternion(q[1]);
   q[2].copy(q[1]).multiply(w.quaternion);
   v[0].set(0,0,1).applyQuaternion(q[2]);
   v[1].set(.062*(1-present),m==='staff'?.81-.47*present+.13*kick:.24+.14*kick,.69+.34*present).normalize().applyQuaternion(q[0]);
   q[3].setFromUnitVectors(v[0],v[1]).multiply(q[2]).premultiply(q[1].invert());
   q[4].copy(w.quaternion);weapon=w;w.quaternion.slerp(q[3],weight*.98);
   w.updateWorldMatrix(false,false);
  }
  tip.copy(tipOf(w,m)).applyMatrix4(w.matrixWorld);
  origin.setFromMatrixPosition(w.matrixWorld);
  if(!Number.isFinite(tip.lengthSq())||tip.distanceToSquared(origin)>8||
     Math.hypot(tip.x-P.x,tip.z-P.z)>2.5)return null;
  bind.w=w;bind.r=r;bind.z=Z;bind.t=T;bind.dx=P.x;bind.dz=P.z;bind.p.copy(tip);
  if(!FX13.on||fxLv110()===0||CHG10.on)return w;
  const heat=(f?load:0),value=Math.max(heat*.66,flash*(.40+.55*hot));
  if(value<.015)return w;
  if(!glow){
   // One atlas, one existing focus sprite. Build keeps its quiet coal;
   // a real quick release is a needle, a late held release a split seal.
   const canvas=document.createElement('canvas');canvas.width=256;canvas.height=64;
   const ctx=canvas.getContext('2d'),data=ctx.createImageData(256,64);
   for(let j=0;j<64;j++)for(let i=0;i<192;i++){
    const type=i>>6,x=((i&63)-31.5)/31.5,y=(j-31.5)/31.5,d=Math.hypot(x,y),a=Math.atan2(y,x);
    let alpha=0;
    if(type===0){
     const ring=Math.max(0,1-Math.abs(d-.47-.076*Math.sin(a*3)-.041*Math.cos(a*5))*14)*.34;
     alpha=Math.exp(-27*d*d)*.96+Math.exp(-9*d*d)*.35+
      ring*(.72+.28*Math.sin(a*3+d*19))*(.76+.24*Math.cos(a*7-d*21));
    }else if(type===1){
     const taper=Math.max(.16,.62-.48*Math.abs(x)),s=(y-.07*x)/taper;
     alpha=Math.exp(-x*x*5.6-s*s*27)*.90+Math.exp(-x*x*3.7-s*s*11)*.22;
    }else{
     const r=Math.hypot(x*.90,y*1.04),edge=r-.53-.023*Math.sin(4*a);
     const gap=smooth((Math.abs(Math.cos(a-.20))-.34)/.22);
     const shell=Math.exp(-edge*edge*730)*gap;
     const core=Math.exp(-x*x*27-y*y*59)*.89;
     const inner=Math.exp(-((r-.40)**2)*390)*gap*.24;
     alpha=core+shell*.86+inner+Math.exp(-d*d*7)*.11;
    }
    const k=(j*256+i)*4;data.data[k]=data.data[k+1]=data.data[k+2]=255;
    data.data[k+3]=Math.round(255*sat(alpha*smooth((1-d)/.22)));
   }
   ctx.putImageData(data,0,0);
   const atlas=new THREE.CanvasTexture(canvas);atlas.repeat.x=.25;
   atlas.generateMipmaps=false;atlas.minFilter=THREE.LinearFilter;
   const mat=new THREE.SpriteMaterial({map:atlas,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
   glow=new THREE.Sprite(mat);glow.name='staff-focus589';scene.add(glow);
  }
  const beat=fingerFlash&&flash>.06&&flash*(.40+.55*hot)>=heat*.47;
  const seal=beat&&hot>=.88,look=seal?2:beat?1:0;
  const fire=(beat||flash>heat*.5?fireKey:key)===F;
  if(cell!==look){cell=look;glow.material.map.offset.x=cell*.25;}
  glow.material.color.setHex(fire?0xff9e57:0xa9d2ff);
  glow.material.opacity=Math.min(.93,value+.12*Math.max(heat,flash));
  glow.material.rotation=beat?fireAngle+(seal?.18:0):fire?-.22+heat*.42:.34+heat*.8;
  const size=(fire?.35:.31)+value*(fire?.73:.56);
  if(seal)glow.scale.set(size*1.12,size*1.02,1);
  else if(beat)glow.scale.set(size*1.56,size*.74,1);
  else glow.scale.set(size,size*(fire?1.29:1),1);
  glow.position.copy(tip);
  glow.visible=true;
  return w;
 }
 function released(o){
  if(o?.own!=='p'||o.s?.cosm||o.s?.call||!o.m||CHG10.fire||!FX13.on||fxLv110()===0||
    !(o.kind==='bolt'&&o.s?.sk===SKILLS[S]||o.kind==='fireball'&&o.s?.sk===SKILLS[F]))return;
  const r=P?.rig,w=item(r);if(!w)return;
  const k=o.kind==='fireball'?F:S;
  const stage=typeof AIM311!=='undefined'?sat(AIM311.staffShotStage?.(k)||0):0;
  if(bind.w!==w||bind.r!==r||bind.z!==Z||T-bind.t>.18)return;
  const x=bind.p.x+P.x-bind.dx-o.x,y=bind.p.y-(o.y||1),z=bind.p.z+P.z-bind.dz-o.z;
  if(x*x+y*y+z*z>7||x*x+y*y+z*z<.00002)return;
  const sx=o.x+x,sy=(o.y||1)+y,sz=o.z+z;
  shots.set(o,{x,y,z,sx,sy,sz,age:0,life:k===F?.132:.105});
  o.m.position.set(sx,sy,sz);
  if(stage>0)o.m.scale.multiplyScalar(1+stage*(k===F?.26:.23));
  // A visual angle only: match the real shot on screen without
  // writing aim, damage, P.actStamp, o.ang or the held-shot cadence.
  fingerFlash=castP===P&&castZ===Z&&castStamp===P.actStamp&&castKey===k;
  if(fingerFlash){
   const a=v[9].set(sx,sy,sz).project(camera);
   const b=v[10].set(sx+Math.sin(o.ang),sy,sz+Math.cos(o.ang)).project(camera);
   const ang=Math.atan2((b.y-a.y)*VP03.h,(b.x-a.x)*VP03.w);
   fireAngle=Number.isFinite(ang)?ang:0;
  }
  lastFire=T;hot=stage;flashZone=Z;flashRig=r;fireKey=k;
 }
 function track(o,dt){
  const s=shots.get(o);if(!s)return;
  const first=s.age===0;s.age+=dt;
  // Stock updates movement in the same tick as spawn; actually draw launch
  // at the crown once before converging to the unchanged simulation path.
  if(first){o.m.position.set(s.sx,s.sy,s.sz);return;}
  if(s.age>=s.life){shots.delete(o);return;}
  const f=1-smooth(s.age/s.life);
  o.m.position.set(o.x+s.x*f,(o.y||1)+s.y*f,o.z+s.z*f);
 }
 const stockRig=animRig;animRig=function(r){
  const out=stockRig.apply(this,arguments);
  if(P?.rig===r&&P?.cls==='cadi')fallback(r);
  return out;
 };
 const draw=renderer.render;
 renderer.render=function(sc){
  if(sc!==scene)return draw.apply(this,arguments);
  if(glow)glow.visible=false;
  const r=P?.rig;
  drawing=true;
  try{
   // Procedural and GLB-failure render fallback. GLB source below is sampled
   // after the native render retarget has applied its exact hand mounting.
   if(r&&!r.kg170)source(r);
   return draw.apply(this,arguments);
  }finally{
   if(weapon){weapon.quaternion.copy(q[4]);weapon=null;}
   if(glow)glow.visible=false;
   drawing=false;
  }
 };
 const native170=u170;u170=function(r){
  const result=native170.apply(this,arguments);
  if(drawing&&r?.kg170&&r===P?.rig&&P.cls==='cadi')source(r);
  return result;
 };
 const shot=spawnProj;spawnProj=function(o){const out=shot.apply(this,arguments);released(o);return out;};
 const tracer=SPELL282.track;SPELL282.track=function(o,dt){track(o,dt);return tracer.apply(this,arguments);};
 return {bonePose,uses(r){return drawing&&SET.motion180!==false&&focus(r);},
  ownsFocus(r){return drawing&&FX13.on&&fxLv110()>0&&focus(r);}};
})();
/* 589 · Fırtına Cadısı. Mocap üstüne hazırlık ve karşı ağırlık.
   Hareketi salım karesinde klibe geri ver, gerçek mermi çıkışı sabit kalsın. */
const STORM589=(()=>{
 // gövde dönüşü, eğim, dış kol, salım sonrası geri tepme, element
 const forms=new Map();
 function form(id,y,x,arm,returnX,element){
  if(SKILLS[id])forms.set(SKILLS[id],{y,x,arm,returnX,element});
 }
 form('c_kivilcim',.32,-.10,.21,-.11,0);
 form('c_zincir',-.44,-.13,.47,-.17,0);
 form('c_yildirim',.18,-.35,.63,.30,0);
 form('c_tesla',-.28,.21,.39,.16,0);
 form('c_yorunge',.48,-.08,.49,-.10,0);
 form('c_atestopu',.51,-.22,.32,.32,1);
 form('c_goktasi',-.26,-.34,.58,.37,1);
 form('c_alevduvar',-.49,.22,.37,-.24,1);
 form('c_ejder',.19,-.28,.20,.33,1);
 form('c_atesyag',.33,-.24,.47,.24,1);
 form('c_buzhalka',-.16,.31,-.46,-.22,2);
 form('c_buzmizrak',.42,-.12,.14,.18,2);
 form('c_buzkalkan',-.23,.18,-.39,-.15,2);
 form('c_kar',.29,-.23,.48,.21,2);
 form('c_sifir',.12,.37,-.55,-.25,2);
 const colors=[[.46,.78,1],[1,.36,.07],[.54,.96,1]];
 const point=new THREE.Vector3(),axis=new THREE.Vector3(),rot=new THREE.Quaternion(),inverse=new THREE.Quaternion();
 function turn(b,x,y,z){
  const angle=Math.hypot(x,y,z);
  if(angle<.0001)return;
  b.parent.getWorldQuaternion(inverse).invert();
  axis.set(x,y,z).multiplyScalar(1/angle).applyQuaternion(inverse);
  b.quaternion.premultiply(rot.setFromAxisAngle(axis,angle));
 }
 function pulse(K,m,f,a){
  if(a<.21||a>=1||!FX13.on||fxLv110()===0||T<m.next||PN.sparkCount>PN.n*.032)return;
  m.next=T+.046;
  // Pre-existing particle pool. Both wrists trace a converging spiral,
  // rising ember or falling frost. No point light or floor overlay.
  for(let i=0;i<2;i++){
   const hand=K.grip?.[i?'L':'R']?.[4];
   if(!hand)continue;
   point.setFromMatrixPosition(hand.matrixWorld);
   const phi=a*10+Math.PI*i,r=.23*(1-a)+.04;
   const x=r*Math.cos(phi),z=r*Math.sin(phi),k=f.element;
   PN.emit(point.x+x,point.y,point.z+z,-x*6,k===1?.86:k===2?-.56:.16,-z*6,.14,k===1?.095:.066,colors[k],0,1,0,.84);
   PN.sparkCount=(PN.sparkCount||0)+1;
  }
 }
 const allowed=()=>MODE==='play'&&Z?.kind==='dungeon'&&!LOW&&!SET.nf12&&!KOR182.reduce.matches&&SET.storm589!==false;
 function pose(r,K,p){
  if(!p.act||!allowed()||!gate180(p,r)||p.hurt>0||r.gm||!K.s.visible||K!==r.kg170||
     p.act==='rollstrike'||CHG10.on||VK72.cur||VK72.preview||!(p.actDur>.14))return;
  const f=forms.get(p.actSk),knight=p.cls==='sovalye'&&p.actSk===SKILLS.s_yarma;
  if(!knight&&(!f||p.cls!=='cadi'))return;
  if(!K.storm589){
   const find=n=>K.bones.find(v=>v.n===n)?.b;
   K.storm589={spine:find('spine_01'),chest:find('spine_03'),head:find('head'),arm:find('upperarm_r'),next:0};
  }
  const m=K.storm589;
  if(!m.spine||!m.chest||!m.head||!m.arm)return;
  const at=p.actContactStamp07===p.actStamp&&p.actContact07>0?p.actContact07:p.actDur*.45;
  const t=TEMAS272.phase(p),a=t/at,b=(t-at)/Math.max(.04,p.actDur-at);
  const charge=ease180(a/.66)*(1-ease180((a-.64)/.36));
  const follow=ease180(b/.25)*(1-ease180((b-.27)/.73));
  const yaw=r.yaw.rotation.y,c=Math.cos(yaw),s=Math.sin(yaw);
  let twist,lean,spread=0;
  if(knight){
   // A different path back to guard on each cut, following the landing on C.
   const step=p.combo;
   const settle=step===2?ease180((b-.08)/.28)*(1-ease180((b-.38)/.62)):follow;
   twist=(step===1?-.18:step===2?.23:.14)*settle;
   lean=(step===2?.17:step===1?-.09:.065)*settle;
  }else{
   const snap=f.element===0?ease180(b/.10)*(1-ease180((b-.12)/.43)):follow;
   twist=f.y*(charge-.51*snap);
   lean=f.x*charge+f.returnX*snap;
   spread=f.arm*(charge-(f.element===2?1.15:.63)*snap);
  }
  // Rare endgame focus: a wider wind-up, never stretch the release clock.
  if(ASH594.active()&&ASH594.pinnacle()){
   twist*=1.23;lean*=1.15;spread*=1.22;
  }
  turn(m.spine,c*lean*.45,twist*.42,-s*lean*.45);
  turn(m.chest,c*lean*.55,twist*.58,-s*lean*.55);
  turn(m.head,-c*lean*.65,-twist*.75,s*lean*.65);
  if(!knight)turn(m.arm,s*spread,0,c*spread);
  m.spine.updateWorldMatrix(true,true);
  if(!knight)pulse(K,m,f,a);
 }
 // Bound the number of reactions during chain hits. Never alter AI, collision,
 // enemy position or a boss windup. Restore transforms even on a failed draw.
 const slots=Array.from({length:12},()=>({base:new THREE.Euler()}));
 let cursor=0,until=-1;
 // A chain has no cue262 on its individual links. Only the actual player
 // cast is eligible, never a secondary chain spawned by an item.
 const chains=new WeakSet(),start=TEMAS272.begin;
 TEMAS272.begin=function(skill){
  const result=start.apply(this,arguments);
  if(P?.cls==='cadi'&&skill.sk===SKILLS.c_zincir&&!skill.cosm&&P.actSk===skill.sk)chains.add(skill);
  return result;
 };
 ON.add('hit',(e,skill,dmg,crit,o)=>{
  if(!allowed()||!(dmg>0)||!P||P.dead||!e?.rig?.yaw||e.dead||e.boss||e.lord||e.ally||e.pvp!=null||
     skill?.cosm||skill?.call||o?.fin436||NET.cosm||NET.on||(!o?.cue262&&!chains.has(skill)))return;
  const f=forms.get(skill?.sk),cut=skill?.key==='s_yarma',heavy=skill?.key==='s_ezici'||cut&&skill.combo===2;
  if(!(f&&P.cls==='cadi'||(cut||heavy)&&P.cls==='sovalye'))return;
  let m;
  for(const item of slots)if(item.e===e){m=item;break;}
  if(!m)m=slots[cursor++%slots.length];
  m.e=e;m.zone=Z;m.t=T;m.kind=f?f.element:3;
  m.side=cut?(skill.combo===1?-1:1):0;
  m.angle=Math.atan2(e.x-P.x,e.z-P.z);
  m.power=(heavy?.32:f?.element===1?.245:.155)*(crit?1.14:1);
  m.life=heavy?.34:m.kind===0?.195:.27;
  m.fall=ASH594.active()&&heavy&&!e.act&&!e.charging&&e.rar<2&&(e.d.sc||1)<1.14;
  if(m.fall)m.life=.52;
  until=Math.max(until,T+m.life);
 },-21,'storm589');
 function before(){
  for(const m of slots){
   const e=m.e;if(!e)continue;
   const age=(T-m.t)/m.life;
   if(age<0||age>=1||m.zone!==Z||e.dead||e.gone||!e.rig?.yaw){m.e=m.zone=null;continue;}
   if(e.charging||e.act||e.ail?.frozen>0)continue;
   const node=e.rig.yaw,angle=m.angle-node.rotation.y;
   m.base.copy(node.rotation);m.node=node;
   const w=m.power*(1-ease180(age))*ease180(age/.12);
   const shock=m.kind===0?Math.sin(age*17)*.82:0;
   const fold=m.fall?(ASH594.rebounded(e)?.49:.85)*ease180(age/.36)*(1-ease180((age-.43)/.57)):0;
   node.rotateX(Math.cos(angle)*(w+fold));
   node.rotateZ(-Math.sin(angle)*(w+fold)+shock*w);
   node.rotateY((m.side*1.35+shock)*w);
  }
 }
 function restore(){
  for(const m of slots)if(m.node){m.node.rotation.copy(m.base);m.node=null;}
 }
 const draw=renderer.render;
 renderer.render=function(sc,cam){
  if(sc!==scene||until<0)return draw.apply(this,arguments);
  if(T>until||!allowed()){
   for(const m of slots)m.e=m.zone=null;
   until=-1;
   return draw.apply(this,arguments);
  }
  try{before();return draw.apply(this,arguments);}finally{restore();}
 };
 return {pose,before,restore};
})();
{
 const prev589=applyStance180;
 applyStance180=function(r,K,p=P){
  const out=prev589.apply(this,arguments);
  if(p===P&&p?.rig===r&&K?.bones){
   if(!ASA589.uses(r))STORM589.pose(r,K,p);
   ASA589.bonePose(r,K);
   ASH594.dress(r,K,p);
  }
  return out;
 };
}
