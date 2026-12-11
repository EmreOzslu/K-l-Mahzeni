/* ===== x168 · Duruş: kukla hissini gidermek (kahraman + kasaba halkı; düşmanlar dokunulmaz) =====
 1) Hazır klip (125_klip q_idle/q_walk/q_run) tüm sınıflara varsayılan açık (SET.klip===false kapatır) ve kasaba halkına (r.b99, düşman değil) rig başına ayrı fazla bağlanır.
 NPC katmanı oyuncununkiyle aynı yöntem: önceki karenin klip öncesi eklem dönüşü geri konur, prosedürel (duruş/bakış) çalışır, klip ağırlıkla harmanlanır.
 Baş klipte yarı ağırlıkta kalır ki bakış (99_canli) okunsun. 24 m ötesi, görünmeyen ve lod99 rig atlanır; kare başına tahsis yok. LOW: NPC klibi kapalı. */
const D168={P:['hips','chest','head','armL','elbowL','armR','elbowR','legL','kneeL','legR','kneeR'],A:new THREE.Quaternion(),B:new THREE.Quaternion(),O:new THREE.Quaternion(),Z:new THREE.Quaternion()};
try{klip125.hepsi=true;}catch(e){}
function npcOk168(r){return r&&r.b99&&!r.foe10&&r.kneeL&&r.legL&&r!==(typeof P!=='undefined'&&P?P.rig:null);}
function kGeri168(r){const st=r.k168;if(!st||!st.has)return;const ps=D168.P;for(let p=0;p<ps.length;p++){const g=r[ps[p]];if(g)g.quaternion.copy(st.sv[p]);}st.has=false;}
function kUygula168(r,dt,s){const K=klip125;if(!K||!K.ok)return;const C=K.C,Q=K.K,jI=Q.q_idle,jW=Q.q_walk,jR=Q.q_run;
 const st=r.k168||(r.k168={tI:Math.random()*jI.sure,u:Math.random(),wI:1,wW:0,wR:0,G:0,has:false,sv:D168.P.map(()=>new THREE.Quaternion()),sp:.85+Math.random()*.3});
 dt=Math.min(dt,.05);const sp=Math.max(0,s.spd||0),ok=!(s.act||r.vA||r.roll10);st.G+=((ok?1:0)-st.G)*(1-Math.exp(-dt/(ok?.18:.06)));if(st.G<.003)return;
 let m=Math.min(1,Math.max(0,(sp-C.s0)/(C.s1-C.s0))),q=Math.min(1,Math.max(0,(sp-C.r0)/(C.r1-C.r0)));m=m*m*(3-2*m);q=q*q*(3-2*q);
 const k=1-Math.exp(-dt/.08);st.wI+=((1-m)-st.wI)*k;st.wW+=(m*(1-q)-st.wW)*k;st.wR+=(m*q-st.wR)*k;
 st.tI=(st.tI+dt*st.sp)%jI.sure;const sw=st.wW+st.wR;
 if(sw>.01){const rw=Math.min(1.6,Math.max(.55,sp/C.vW))/jW.sure,rr=Math.min(1.5,Math.max(.6,sp/C.vR))/jR.sure;st.u=(st.u+dt*(st.wW*rw+st.wR*rr)/sw)%1;}
 const ps=D168.P,A=D168.A,O=D168.O,wI=st.wI,wW=st.wW,wR=st.wR,busy=!!(r.weapon||r.tool||r.holdStaff);
 for(let p=0;p<ps.length;p++){const nm=ps[p],g=r[nm];if(!g)continue;st.sv[p].copy(g.quaternion);
  const c0=nm.charCodeAt(0),arm=c0===97||c0===101;let w=st.G*(nm==='head'?.5:arm&&busy?.35:1);if(w<.003)continue;
  let have=false,acc=0;
  if(wI>.002){K.ornek(jI,nm,st.tI/jI.sure,A);have=true;acc=wI;}
  if(wW>.002){const o=have?O:A;K.ornek(jW,nm,(st.u+jW.p0)%1,o);if(have){acc+=wW;A.slerp(o,wW/acc);}else{have=true;acc=wW;}}
  if(wR>.002){const o=have?O:A;K.ornek(jR,nm,(st.u+jR.p0)%1,o);if(have){acc+=wR;A.slerp(o,wR/acc);}else{have=true;acc=wR;}}
  if(!have)continue;
  if(c0===101||nm==='kneeL'||nm==='kneeR'){let a=2*Math.atan2(A.x,A.w);if(a>Math.PI)a-=6.2832;else if(a<-Math.PI)a+=6.2832;
   if(c0===101){if(a>0)a=0;else if(a<-C.elMax)a=-C.elMax;}else{if(a<0)a=0;else if(a>C.knMax)a=C.knMax;}A.set(Math.sin(a/2),0,0,Math.cos(a/2));}
  else if(nm==='armL'||nm==='armR'){const vx=2*(A.w*A.z-A.x*A.y),sg=nm==='armR'?1:-1,ex=vx*sg-C.armZ;if(ex>0){const h=-sg*ex*.5;D168.Z.set(0,0,Math.sin(h),Math.cos(h));A.premultiply(D168.Z);}}
  g.quaternion.slerp(A,w);}
 st.has=true;}
{const _ar=animRig;animRig=function(r,dt,s){if(LOW||!npcOk168(r))return _ar.apply(this,arguments);
 kGeri168(r);const res=_ar.apply(this,arguments);
 try{if(dt&&r.root&&r.root.visible&&!r.lod99&&typeof P!=='undefined'&&P){const e=r.root.matrixWorld.elements;if(Math.abs(P.x-e[12])+Math.abs(P.z-e[14])<24)kUygula168(r,dt,s||{});}}catch(e){if(!r.err168){r.err168=1;console.warn('duru168',e);}}
 return res;};}
