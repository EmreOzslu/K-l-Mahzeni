/* 214 • İki elle taşıma. Prosedürel pozun ardından görünen GLB'nin avuçları
   kullanılır. Oyun verisine ve kemik boyuna dokunmaz. */
let basicGrip267=()=>{};
;(function(){
 const draw=u170, V=Array.from({length:16},()=>new THREE.Vector3()),
       inv=new THREE.Matrix4(), turn=new THREE.Quaternion();
 function pos(v,o){return v.setFromMatrixPosition(o.matrixWorld);}
 // Bazı savuruşlarda aktarılmış kol kuaterniyonları birim değil.
 // Döndürmeden önce gerçek avuç merkezini koruyarak eksenleri düzelt.
 function rigid(g){
  const low=g[3],up=low.parent;
  const local=pos(V[6],g[2]).applyMatrix4(inv.copy(low.matrixWorld).invert());
  up.quaternion.normalize();low.quaternion.normalize();
  up.updateWorldMatrix(false,true);
  g[2].position.copy(local).applyMatrix4(low.matrixWorld).applyMatrix4(inv.copy(g[1].matrixWorld).invert());
  g[2].updateWorldMatrix(false,true);
 }
 function reach(g,shoulder){
  pos(shoulder,g[3].parent);
  const e=pos(V[6],g[3]);
  return shoulder.distanceTo(e)+e.distanceTo(pos(V[7],g[2]))-.012;
 }
 function aim(j,from,to){
  inv.copy(j.parent.matrixWorld).invert();
  j.quaternion.premultiply(turn.setFromUnitVectors(from.transformDirection(inv),to.transformDirection(inv)));
  j.updateWorldMatrix(false,true);
 }
 function solve(r,g,A,goal,side,poleHint=null){
  const low=g[3],up=low.parent,E=pos(V[6],low),palm=pos(V[7],g[2]);
  const a=A.distanceTo(E),b=E.distanceTo(palm),axis=V[8].subVectors(goal,A);
  const d=axis.length();
  if(!(d>.01&&a>.08&&b>.08))return;
  axis.multiplyScalar(1/d);
  const len=clamp(d,Math.abs(a-b)+.01,a+b-.01),x=(len*len+a*a-b*b)/(2*len);
  // Göğse göre hafif dışarı ve aşağı: kol düzleşirken dirsek ters dönmesin.
  const pole=V[9];
  if(poleHint)pole.copy(poleHint);else pole.set(side*.50,-.90,-.50).transformDirection(r.chest.matrixWorld);
  pole.addScaledVector(axis,-pole.dot(axis));
  if(pole.lengthSq()<1e-5)return;
  const bend=pole.setLength(Math.sqrt(Math.max(0,a*a-x*x))).addScaledVector(axis,x);
  const local=V[10].copy(palm).applyMatrix4(inv.copy(low.matrixWorld).invert());
  const from=V[11],to=V[12];
  aim(up,from.subVectors(E,A),to.copy(bend));
  pos(E,low);
  aim(low,from.copy(local).applyMatrix4(low.matrixWorld).sub(E),to.copy(axis).multiplyScalar(len).sub(bend));
  // Ekipman bağları: 170'in çizim sonrası geri aldığı aynı geçici gruplar.
  g[1].position.copy(E).applyMatrix4(inv.copy(g[0].matrixWorld).invert());
  g[1].updateWorldMatrix(false,false);
  g[2].position.copy(local).applyMatrix4(low.matrixWorld).applyMatrix4(inv.copy(g[1].matrixWorld).invert());
  g[2].updateWorldMatrix(false,true);
 }
 // İthal modellerin ekseni tüm model kutusunun ortasıdır, avuç kesiti değil.
 // Yalnız doğrulanmış GLB kopyası: geç yükleme ve kuşanma sırası bağımsız.
 const centers={
  wooden_axe:[0,.098],wooden_axe_02:[0,.104],wooden_axe_03:[.001,.062],hatchet:[0,.056],
  antique_katana_01:[.004,0],wooden_handle_saber:[0,-.006],machete:[0,.008],
  ornate_medieval_dagger:[-.029,0],cross_pein_hammer:[-.012,.006],ornate_war_hammer:[-.009,0]
 };
 function center(W,m){
  if(W.kor182||W.center214||!WGLB[m])return;
  for(const a of W.children){
   if(!a.userData.glb)continue;
   const n=a.children[0]?.children[0]?.name,d=centers[n];
   W.center214=true;
   if(!d||VK72.over['glb:'+n]||!WGLB[m].some(x=>x[0]===n))return;
   a.position.x-=d[0];a.position.y-=n==='machete'&&m==='dagger'?.005:d[1];
   a.updateWorldMatrix(false,true);return;
  }
 }
 // Kapalı parmakların oluşturduğu ekseni tutuşa döndür. Dik kesişimi
 // yumuşat; bileği asla ters döndürme veya avucu koldan ayırma.
 const correction=new THREE.Quaternion();
 function wrist(g,W,bow,support=false){
  if(!g?.[7]||!g[6]||!g[5]||!W?.visible||(!support&&W.parent!==g[2]))return;
  const hand=g[4],p=V[0],q=V[1];
  inv.copy(hand.parent.matrixWorld).invert();
  pos(p,g[6]).sub(pos(V[2],g[7])).transformDirection(inv);
  q.set(0,bow?1:0,bow?0:1).transformDirection(W.matrixWorld).transformDirection(inv);
  const dot=p.dot(q);
  if(dot<0)q.negate();
  turn.setFromUnitVectors(p,q);
  correction.identity().rotateTowards(turn,.53*clamp(Math.abs(dot)*4,0,1));
  const cache=g.wrist214||(g.wrist214={q:correction.clone(),t:last});
  const dt=(last-cache.t)*.001;
  if(dt<0||dt>.14)cache.q.copy(correction);
  else if(dt>0)cache.q.slerp(correction,1-Math.exp(-dt*24));
  cache.t=last;
  hand.quaternion.premultiply(cache.q).normalize();hand.updateWorldMatrix(false,true);
  // Aynı merkez tanımı: x170 bilek + orta parmak + kıvrılan iki eklem.
  pos(p,hand).lerp(pos(q,g[5]),.55).lerp(pos(q,g[6]),1/7).lerp(pos(q,g[7]),1/8);
  g[2].position.copy(p).applyMatrix4(inv.copy(g[1].matrixWorld).invert());
  g[2].updateWorldMatrix(false,true);
 }
 // İki kollu çözüm dirseği indirirken avuç hattını da çevirir.
 // Dirsek-avuç doğrusu çevresindeki serbest ekseni kullan: kemik boyu,
 // bilek bükümü, iki avuç merkezi ve eşyanın dünya pozu değişmeden kalsın.
 function swivel(g,W,weight){
  if(!g[6]||!g[7])return;
  const low=g[3],axis=V[0],p=V[1],q=V[2],v=V[3];
  inv.copy(low.parent.matrixWorld).invert();
  pos(axis,g[2]).sub(pos(v,low)).transformDirection(inv);
  pos(p,g[6]).sub(pos(v,g[7])).transformDirection(inv);
  q.set(0,0,1).transformDirection(W.matrixWorld).transformDirection(inv);
  const a=p.dot(q),c=axis.dot(p)*axis.dot(q),b=v.crossVectors(p,q).dot(axis);
  // Döndürülmüş nokta çarpımı c+(a−c)cos(u)+b sin(u).
  // Neredeyse dikken iki yön arasında kare kare ters dönmesin.
  const limit=.61,sgn=a<0?-1:1;
  const want=clamp(Math.atan2(b*sgn,(a-c)*sgn),-limit,limit);
  const strength=clamp((Math.abs(a)-.012)*10,0,1)*clamp(Math.hypot(a-c,b)*6,0,1);
  const target=want*strength*weight;
  const state=g.roll214||(g.roll214={v:target,t:last});
  const dt=(last-state.t)*.001;
  if(dt<0||dt>.14)state.v=target;
  else if(dt>0)state.v+=clamp((target-state.v)*(1-Math.exp(-dt*25)),-6.25*dt,6.25*dt);
  state.t=last;
  if(Math.abs(state.v)<.001)return;
  low.quaternion.premultiply(turn.setFromAxisAngle(axis,state.v)).normalize();
  low.updateWorldMatrix(false,true);
 }
 function book(r){
  const b=r.book2;
  if(!b?.visible||b.parent!==r.handL||b.held214)return;
  // Kitabın kapağını avuca oturt, arka kenarı parmakların içinde tut.
  b.position.set(0,-.032,.059).applyQuaternion(b.quaternion);
  b.updateWorldMatrix(false,true);b.held214=true;
 }
 // Özel yaylar klasik RG.bow parçası taşımadığından 79'un kirişi yok.
 // İki uç sanatçı modeline sabit; orta nokta çizimde görülen eli izler.
 const tips={'Kuzgun Yayı':[.54,-.034,.58],'Gölge Yayı':[.625,-.074,.61],
  'Kemik Yay':[.59,-.046,0],'Fırtına Yayı':[.623,-.012,0]};
 const stockTip298=[.588,0,0,-.588],bowQ298=new THREE.Quaternion(),bowAim298=new THREE.Quaternion(),bowParent298=new THREE.Quaternion(),bowE298=new THREE.Euler(0,0,0,'YXZ');
 const bowV298=Array.from({length:9},()=>new THREE.Vector3()),bowPhase341=new Float64Array(6);
 let arrowMat298;
 function string214(w,d){
  const x=d[1]*Math.sin(d[2]),z=d[1]*Math.cos(d[2])+(d[3]||0);
  const geo=new THREE.BufferGeometry(),a=new THREE.Float32BufferAttribute([x,-d[0],z,x,0,z,x,d[0],z],3);
  geo.setAttribute('position',a.setUsage(THREE.DynamicDrawUsage));
  const mat=new THREE.LineBasicMaterial({color:0xc4b595,transparent:true,opacity:.82,depthWrite:false});
  mat.addEventListener('dispose',()=>geo.dispose());
  const line=new THREE.Line(geo,mat);line.frustumCulled=false;w.add(line);
  arrowMat298||=new THREE.MeshBasicMaterial({color:0xd9c5a0});
  const arrow=new THREE.Mesh(RG.box,arrowMat298.clone());arrow.scale.set(.013,.013,.69);
  arrow.visible=false;arrow.frustumCulled=false;w.add(arrow);
  return w.string214={a,x,z,drawn:false,arrow,line};
 }
 // 224'ün yayları kirişi kendisi kurar (ok ve çizgi alanı yok): eksik ok bir kez eklenir.
 function fill298(w,s){
  arrowMat298||=new THREE.MeshBasicMaterial({color:0xd9c5a0});
  const arrow=new THREE.Mesh(RG.box,arrowMat298.clone());arrow.scale.set(.013,.013,.69);
  arrow.visible=false;arrow.frustumCulled=false;w.add(arrow);
  s.arrow=arrow;s.line||=w.getObjectByName('kiris224')||null;return s;
 }
 function resetBow298(s){
  if(!s)return;
  if(s.arrow)s.arrow.visible=false;
  if(s.drawn){s.a.setXYZ(1,s.x,0,s.z);s.a.needsUpdate=true;s.drawn=false;}
 }
 function bow214(r,w,R,L){
  if(P.cls!=='avci')return;
  let s=w.string214;
  if(!s){
   const model=tips[w.kor182?.kit?.base];let stock=null;
   if(!model)for(const o of w.children)if(o.visible&&o.geometry===RG.bow){stock=o;break;}
   if(!model&&!stock)return;
   if(stock){
    // Center the wood, not the cord plane, in the left palm.
    stock.position.z=-.588;stock.scale.setScalar(1.4);
    if(BW79.b===stock)BW79.s1.visible=BW79.s2.visible=BW79.arrow.visible=false;
   }
   s=string214(w,model||stockTip298);
  }else if(!s.arrow)fill298(w,s);
  if(s.line)s.line.visible=true;
  const staged=BOW341.ok(r,P),tagged=SKILLPOSE279.release(P.cls,P.actSk);
  const act=P.act&&P.actDur>0&&(staged||(tagged??shootAct10(P.act)));
  if(!act||P.hurt>.24||P.ail?.frozen||P.dashS||P.leap||SET.nf12||KOR182.reduce.matches){resetBow298(s);wrist(L,w,true);return;}
  const t=clamp(P.actT/P.actDur,0,1),fire=impact180(P);
  if(staged)BOW341.profile(t,fire,bowPhase341);
  const pre=staged?bowPhase341[0]:smooth(clamp(t/Math.max(.045,fire*.74),0,1));
  const after=clamp((t-fire)/Math.max(.09,1-fire),0,1);
  const keep=staged?bowPhase341[4]:1-smooth(clamp((after-.11)/.67,0,1)),weight=pre*keep;
  if(weight<=.001){resetBow298(s);wrist(L,w,true);return;}
  const spread=staged?bowPhase341[3]:Math.sin(Math.PI*clamp(after/.40,0,1)),rise=P.actSk?.a==='rain'?.19:0;
  rigid(R);rigid(L);
  const [ls,rs,left,right,frame,poleL,poleR,head,base]=bowV298;
  const span=reach(L,ls);reach(R,rs);
  if(span<.2)return;
  // Sol el yayı ileri taşır; sağ el okun kökünü çene yanına çeker.
  // İki kolun el hedefleri ve dirsek düzlemleri birbirinden bağımsız.
  r.yaw.getWorldQuaternion(bowQ298);
  const extension=staged?bowPhase341[1]:1;
  left.set(staged?-.36+extension*.105:-.28,(staged?-.39+extension*.53:.14)+rise,.95).normalize()
   .multiplyScalar(span*(staged?.74+.244*extension:.94)).applyQuaternion(bowQ298).add(ls);
  left.lerp(pos(base,r.handL),1-weight);
  poleL.set(staged?-.37:-.28,-.94,-.18).transformDirection(r.yaw.matrixWorld);
  solve(r,L,ls,left,-1,poleL);
  const K=r.kg170;
  if(!K.drawBlade279){
   K.original279??=new THREE.Quaternion();
   K.original279.copy(w.quaternion);K.drawBlade279=w;
  }
  bowAim298.setFromEuler(bowE298.set(-rise*.86-(staged?(1-extension)*.26:0),-.10,.11+spread*.14+(staged?(1-extension)*.31:0))).premultiply(bowQ298).
   premultiply(w.parent.getWorldQuaternion(bowParent298).invert());
  w.quaternion.slerp(bowAim298,weight);
  w.updateWorldMatrix(false,true);wrist(L,w,true);
  // Placement follows the actual head, including model scale and skeletal masks.
  K.bowHead298??=K.bones.find(o=>o.n==='head')?.b||r.head;
  pos(head,K.bowHead298);
  right.set(.166+spread*(staged?.083:.040),-.008+rise*.20-(staged?spread*.018:0),
   staged?.004-spread*.205:.030-spread*.115).applyQuaternion(bowQ298).add(head);
  frame.set(s.x,-.025,s.z-.15).applyMatrix4(w.matrixWorld);
  const pull=staged?bowPhase341[2]:smooth(clamp((t/fire-.18)/.73,0,1));
  frame.lerp(right,pull).lerp(pos(base,r.handR),1-weight);
  poleR.set(staged?1.0:.85,staged?.23:.34,staged?-.85:-.67).transformDirection(r.yaw.matrixWorld);
  solve(r,R,rs,frame,1,poleR);
  const c=V[5].set(s.x,0,s.z);
  // Snap the cord at the real launch cue; only the loose hand follows through.
  const snap=staged?bowPhase341[5]:1-smooth(clamp(after/.066,0,1));
  const strain=pre*snap;
  if(strain>0)c.lerp(pos(V[4],r.handR).applyMatrix4(inv.copy(w.matrixWorld).invert()),t<fire?1:snap);
  s.a.setXYZ(1,c.x,c.y,c.z);s.a.needsUpdate=true;s.drawn=strain>0;
  s.arrow.visible=t<fire&&pre>.76;
  if(s.arrow.visible){
   const axis=frame.set(0,.034,.045).sub(c),len=Math.max(.55,axis.length()+.16);
   axis.normalize();s.arrow.scale.z=len;
   s.arrow.position.copy(c).addScaledVector(axis,len*.5);
   s.arrow.quaternion.setFromUnitVectors(base.set(0,0,1),axis);
  }
 }
 // Short imported saber grip ends at -0.080. Let both palms land on solid
 // material, without replacing the original blade or moving its origin.
 let gripGeo267=null,pommelGeo267=null;
 function hilt267(W){
  if(W.kor182||W.hilt267)return;
  const part=W.children.find(x=>x.userData.glb);
  if(part?.children[0]?.children[0]?.name!=='wooden_handle_saber')return;
  gripGeo267||=new THREE.CylinderGeometry(.024,.033,.099,8);pommelGeo267||=new THREE.CylinderGeometry(.026,.034,.020,8);
  const sleeve=new THREE.Mesh(gripGeo267,mkMat(0x473128,{r:.88})),pommel=new THREE.Mesh(pommelGeo267,mkMat(0x5f5950,{m:.62,r:.43}));
  sleeve.rotation.x=pommel.rotation.x=Math.PI/2;
  sleeve.position.z=-.103;pommel.position.z=-.161;
  W.add(sleeve,pommel);W.hilt267=true;
 }
 const gripV267=Array.from({length:13},()=>new THREE.Vector3()),
       gripQ267=new THREE.Quaternion(),parentQ267=new THREE.Quaternion();
 function arm267(r,up,low,H,A,goal,side){
  const E=pos(V[1],low),H0=pos(V[2],H),D=V[4].subVectors(goal,A),d=D.length();
  const a=A.distanceTo(E),b=E.distanceTo(H0);
  if(!(a>.06&&b>.06&&d>.022))return;
  const len=clamp(d,Math.abs(a-b)+.005,a+b-.005),u=(len*len+a*a-b*b)/(2*len);
  D.multiplyScalar(1/d);
  const p=V[5].set(side*.65,-.94,-.35).transformDirection(r.chest.matrixWorld);
  p.addScaledVector(D,-p.dot(D));
  if(p.lengthSq()<1e-5)return;
  p.setLength(Math.sqrt(Math.max(0,a*a-u*u))).addScaledVector(D,u);
  const from=V[6],to=V[7];
  aim(up,from.subVectors(E,A),to.copy(p));
  // Use the measured elbow after the first rotation, not the ideal elbow.
  aim(low,from.copy(pos(V[8],H)).sub(pos(E,low)),to.copy(goal).sub(E));
 }
 function fallback267(r,z){
  const W=r.weapon,L=r.armL,R=r.armR,EL=r.elbowL,ER=r.elbowR,HL=r.handL,HR=r.handR;
  if(!L||!R||!EL||!ER||!HL||!HR||W.parent!==HR)return;
  r.root.updateWorldMatrix(false,true);
  const v=gripV267,A=pos(v[0],L),B=pos(v[1],R),G=pos(v[2],HR);
  const reach=(a,e,h)=>a.distanceTo(pos(v[6],e))+v[6].distanceTo(pos(v[7],h))-.012;
  const ls=reach(A,EL,HL),rs=reach(B,ER,HR);
  const delta=v[3].set(0,0,z).applyMatrix4(W.matrixWorld).sub(G);
  if(!(ls>.2&&rs>.2))return;
  W.getWorldQuaternion(gripQ267);
  for(let i=0;i<6;i++){
   const d=v[4].copy(G).add(delta).sub(A);
   G.add(v[5].copy(d).clampLength(0,ls).sub(d));
   G.sub(B).clampLength(0,rs).add(B);
  }
  arm267(r,R,ER,HR,B,G,1);
  W.quaternion.copy(HR.getWorldQuaternion(parentQ267).invert().multiply(gripQ267));
  W.updateWorldMatrix(false,true);
  const goal=v[8].set(0,0,z).applyMatrix4(W.matrixWorld);
  arm267(r,L,EL,HL,A,goal,-1);
 }

 // Paired palms travel along one authored arc in the actor's facing frame.
 // Rows are relative to shoulder midpoint: x,y,z, yaw, pitch and edge roll.
 const guard279=[.13,-.29,.34,-.46,-.91,-.26];
 const cuts279=[
  [[.38,-.10,.08,1.88,-.33,-1.04],[.04,-.16,.62,.03,.02,-1.36],[-.37,-.34,.19,-1.85,.26,-1.26]],
  [[-.34,-.39,.15,-1.71,.38,1.06],[-.04,-.20,.62,-.06,-.16,1.23],[.32,.08,.17,1.66,-.77,.83]],
  [[.13,.38,.01,.58,-1.93,-.24],[.02,-.12,.60,.04,.15,-.14],[-.22,-.45,.28,-.71,.86,-.55]]
 ];
 const pose279=new Float32Array(6),angles279=new THREE.Euler(0,0,0,'YXZ'),
  frame279=new THREE.Quaternion(),delta279=new THREE.Vector3();
 function blade279(r,W,right,left,grip){
  if(P.cls!=='sovalye'||(r.wm10!=='sword'&&r.wm10!=='great')||Z.kind!=='dungeon'||
     P.hurt>0||P.whirl||P.leap||P.dashS||SET.nf12||KOR182.reduce.matches||P.act&&!DUEL279.owns())return;
  const t=P.act?FLUID269.sample(TEMAS272.phase(P)/P.actDur,impact180(P)):1;
  const k=r.kg170,path=cuts279[Math.min(2,P.combo||0)];
  // If the player's attack speed cuts recovery short, the next wind-up
  // starts at the last rendered grip rather than snapping back to guard.
  const cache=k.cut279??={last:new Float32Array(guard279),start:new Float32Array(guard279)};
  if(cache.stamp!==P.actStamp){
   cache.start.set(cache.stamp+1===P.actStamp&&P.combo>0&&cache.weapon===W?cache.last:guard279);
   cache.stamp=P.actStamp;cache.weapon=W;
  }
  const a=t<-.31?cache.start:t<0?path[0]:t<.32?path[1]:path[2];
  const b=t<-.31?path[0]:t<0?path[1]:t<.32?path[2]:guard279;
  const u=t<-.31?ease180((t+1)/.69):t<0?(1+t/.31)**1.6:
    t<.32?1-(1-t/.32)**1.6:ease180((t-.32)/.68);
  for(let j=0;j<6;j++)pose279[j]=lerp(a[j],b[j],u);
  if(!P.act){
   const gait=clamp((P.moving||0)/3.5,0,1),sway=Math.sin(r.ph||0)*gait;
   pose279[0]+=.072*sway;pose279[1]+=.028*Math.sin(2.6*T)-.085*gait;
   pose279[3]+=.16*sway;pose279[4]+=.19*gait;
  }
  cache.last.set(pose279);
  r.yaw.getWorldQuaternion(frame279);
  delta279.set(pose279[0],pose279[1],pose279[2]).applyQuaternion(frame279);
  grip.lerpVectors(left,right,.5).add(delta279);
  if(!k.drawBlade279){
   k.original279??=new THREE.Quaternion();
   k.original279.copy(W.quaternion);k.drawBlade279=W;
  }
  W.quaternion.setFromEuler(angles279.set(pose279[4],pose279[3],pose279[5],'YXZ'))
   .premultiply(frame279).premultiply(W.parent.getWorldQuaternion(parentQ267).invert());
  W.updateWorldMatrix(false,true);
 }
 basicGrip267=function(r){
  if(!r||r.wm10!=='sword'||r.kg170?.s?.visible&&r.kg170.s.parent||VK72.cur||VK72.preview)return;
  const grip=EPIC266.hand(r);if(grip===null)return;
  hilt267(r.weapon);fallback267(r,grip);
 };
 u170=function(r){
  const result=draw.apply(this,arguments);
  const cord=r?.weapon?.string214;
  if(cord&&(!P?.act||P.rig!==r||MODE!=='play'||Z?.kind!=='dungeon'||P.dead||P.riding||P.jump||P.roll>0||r.roll10))resetBow298(cord);
  if(!P||P.rig!==r||MODE!=='play'||(Z?.kind!=='dungeon'&&Z?.kind!=='town')||!P.eq?.weapon||P.dead||P.riding||P.jump||P.roll>0||r.roll10)return result;
  // Şövalye mızrağı da iki elle (kalkan takılı değilse), rahibe mızrağıyla aynı destek noktası.
  const spear=(P.cls==='rahibe'||P.cls==='sovalye'&&!r.shield?.visible)&&r.wm10==='spear',cross=P.cls==='arbalet'&&r.wm10==='xbow';
  const m=r.wm10,knight=P.cls==='sovalye'&&(m==='great'||m==='axe'||m==='hammer');
  const named=EPIC266.hand(r),heavy=named!==null||knight||(P.cls==='rahip'&&m==='scythe');
  if(heavy&&(r.shield?.visible||r.book2?.visible||r.weaponL10?.visible))return result;
  const K=r.kg170,W=r.weapon,R=K?.grip?.R,L=K?.grip?.L;
  if(!W?.visible||VK72.cur||VK72.preview)return result;
  if(named!==null&&m==='sword')hilt267(W);
  if(!K?.s?.parent||!K.s.visible||!R?.[3]?.parent||!L?.[3]?.parent||!R[4]||!L[4]){
   return result;
  }
  if(Z.kind!=='dungeon'&&named===null)return result;
  center(W,m);
  if(P.cls==='rahip')book(r);
  if(m==='orb')return result;
  const bow=m==='bow';
  if(bow){if(W.parent===r.handL)bow214(r,W,R,L);return result;}
  wrist(R,W,false);
  if(m==='blades')wrist(L,r.weaponL10,false);
  // Cadının çifte değneğinde ikinci değnek de avuç eksenine otursun.
  if(r.weaponL498?.visible&&r.weaponL498.parent===r.handL)wrist(L,r.weaponL498,false);
  if(heavy||spear)wrist(L,W,false,true);
  if(!spear&&!cross&&!heavy||W.parent!==r.handR)return result;
  const t=P.act&&P.actDur>0?clamp(P.actT/P.actDur,0,1):0;
  // Atış sonrası kurma ve fırlatma sırasında serbest elin özgün hareketi geri gelir.
  const release=cross&&SKILLPOSE279.release(P.cls,P.actSk)!==false&&t>.60&&t<.95?Math.sin((t-.60)/.35*Math.PI):spear&&P.act==='sp_throw'?Math.sin(t*Math.PI):0;
  rigid(R);rigid(L);
  const right=V[0],left=V[1],radius=reach(R,right),span=reach(L,left);
  if(!(radius>.2&&span>.2))return result;
  // Kısa balta/çekiç sapının arkası avuçtan kısa. Bu modellerde ikinci
  // eli öne al. Yer Kıran ve tırpanların arka sargısı ise -0.21'e uzanır.
  const z=named??(spear?.34:cross?.27:m==='great'?-.12:m==='scythe'||W.kor182?.kit===KIT182.get('n_yar')?-.21:.18);
  const grip=pos(V[2],r.handR),guide=V[3].set(0,cross?-.025:0,z).applyMatrix4(W.matrixWorld);
  // En küçük gerekli taşıma: destek erişemezse iki avucu birlikte yaklaştır.
  if(heavy){
   blade279(r,W,right,left,grip);
   if(typeof GARD414!=='undefined')GARD414.blade(r,W,grip);
   guide.set(0,0,z).applyMatrix4(W.matrixWorld).sub(pos(V[15],r.handR)).add(grip);
  }
  const offset=V[4].subVectors(guide,left),move=V[5].copy(offset).clampLength(0,span).sub(offset);
  if(heavy){
   // Preserve the authored separation, projecting both palms together onto
   // the intersection of their reach volumes. The old single projection
   // could put the second palm out of reach again when the first was clamped.
   const between=V[13].subVectors(guide,grip),to=V[14];
   for(let i=0;i<4;i++){
    offset.copy(grip).add(between).sub(left);
    move.copy(offset).clampLength(0,span).sub(offset);
    grip.add(move);to.copy(grip).sub(right).clampLength(0,radius);grip.copy(right).add(to);
   }
   guide.copy(grip).add(between);
  }else{
   grip.addScaledVector(move,1-release).sub(right).clampLength(0,radius).add(right);
   guide.add(V[13].subVectors(grip,pos(V[14],r.handR))).lerp(pos(V[15],r.handL),release);
  }
  solve(r,R,right,grip,1);
  solve(r,L,left,guide,-1);
  swivel(R,W,1);swivel(L,W,1-release);
  return result;
 };
})();
