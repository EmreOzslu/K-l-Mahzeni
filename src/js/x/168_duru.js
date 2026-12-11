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
/* 2) dinlenme pozu: kollar dimdik ve ayna simetrik duruyordu (04_rig animRig hız 0'da kol 0, dirsek düz) → dirsek 15–20° bükük, kol hafif önde,
 rig başına küçük asimetri, göğüs ve baş hafif önde. Elinde/kolunda bir şey (silah, kalkan, yay, iki elli) olan kol dokunulmaz. Klibin ALTINDA kalır: klip baskınsa klip görünür.
 4) bakış zinciri: NPC bakışına (99_canli: baş .75, göğüs .22) kalça eklenir; kahraman boşta dururken 5 m içindeki önündeki NPC'ye baş/göğüs/kalça kademeli döner.
 Ofsetler her kare geri alınıp yeniden eklenir (temel animRig mutlak ya da göreli yazsa da birikmez). */
const TWO168={bow:1,xbow:1,staff:1,wand:1};
function off168(r,o,ax,v){if(!o||!v)return;o[ax]+=v;r.L168.push(o,ax,v);}
function undo168(r){const L=r.L168;if(!L)return;for(let i=L.length-3;i>=0;i-=3)L[i][L[i+1]]-=L[i+2];L.length=0;}
function rest168(r,dt,s,me){const st=r.rp168||(r.rp168={w:0,m:0,v:Math.random()});const sp=s.spd||0,act=!!(s.act||r.vA||r.roll10);
 const k=1-Math.exp(-dt*4);st.w+=((!act&&sp<.3?1:0)-st.w)*k;st.m+=((act?0:1)-st.m)*k;if(st.m<.01)return;const w=st.w,m=st.m,v=st.v;
 const wp=r.weapon,two=!!(wp&&(TWO168[r.wm10]||(typeof TWOH10!=='undefined'&&TWOH10[r.wm10])));
 const freeR=!(wp&&(two||wp.parent===r.handR))&&!r.holdStaff&&!r.tool,freeL=!(wp&&(two||wp.parent===r.handL))&&!r.shield&&!r.tool;
 if(freeL){off168(r,r.elbowL&&r.elbowL.rotation,'x',-(.26+.1*v)*m);off168(r,r.armL&&r.armL.rotation,'x',-.08*w);off168(r,r.armL&&r.armL.rotation,'z',.05*w);}
 if(freeR){off168(r,r.elbowR&&r.elbowR.rotation,'x',-(.36-.1*v)*m);off168(r,r.armR&&r.armR.rotation,'x',-.05*w);off168(r,r.armR&&r.armR.rotation,'z',-.03*w);}
 off168(r,r.chest&&r.chest.rotation,'x',.04*w);off168(r,r.head&&r.head.rotation,'x',.06*w);}
function gazeChain168(r){const g=r.gz99;if(g&&Math.abs(g.a)>.002&&r.hips)off168(r,r.hips.rotation,'y',g.a*.08);}
function heroGaze168(r,dt,s){const st=r.hg168||(r.hg168={a:0,t:0,x:0,z:0,on:0});st.t-=dt;
 if(st.t<=0){st.t=.35;st.on=0;if((s.spd||0)<.15&&!s.act&&Z&&Z.anim){let bd=25;const px=r.root.position.x,pz=r.root.position.z;
   for(const a of Z.anim){const o=a.r;if(!o||o===r||!o.root||!(o.b99||o.hero)||o.foe10)continue;const dx=o.root.position.x-px,dz=o.root.position.z-pz,d=dx*dx+dz*dz;if(d<bd){bd=d;st.x=o.root.position.x;st.z=o.root.position.z;st.on=1;}}}}
 let tg=0;if(st.on&&(s.spd||0)<.15&&!s.act){const y=r.yaw.matrixWorld.elements;tg=angDiff(Math.atan2(st.x-r.root.position.x,st.z-r.root.position.z),Math.atan2(y[8],y[10]));if(Math.abs(tg)>1.25)tg=0;else tg=clamp(tg,-.9,.9);}
 st.a+=(tg-st.a)*(1-Math.exp(-dt*(tg?2.6:1.4)));if(Math.abs(st.a)<.002)return;
 off168(r,r.head&&r.head.rotation,'y',st.a*.6);off168(r,r.chest&&r.chest.rotation,'y',st.a*.2);off168(r,r.hips&&r.hips.rotation,'y',st.a*.07);}
function who168(r){if(!r||!r.root||r.foe10||!r.kneeL)return 0;if(typeof P!=='undefined'&&P&&r===P.rig)return 2;return r.b99?1:0;}
{const _ar=animRig;animRig=function(r,dt,s){const k=who168(r);if(!k)return _ar.apply(this,arguments);
 if(k===1)kGeri168(r);undo168(r);const res=_ar.apply(this,arguments);if(!dt)return res;if(!r.L168)r.L168=[];s=s||{};
 try{const near=k===2||(r.root.visible&&!r.lod99&&typeof P!=='undefined'&&P&&(()=>{const e=r.root.matrixWorld.elements;return Math.abs(P.x-e[12])+Math.abs(P.z-e[14])<24;})());
  if(near){rest168(r,dt,s,k===2);{const rp=r.rp168,G=k===2?(typeof klip125!=='undefined'?klip125.G:0):(r.k168?r.k168.G:0);if(rp)contra168(r,rp.w*(1-(LOW?0:G)));}if(k===1){gazeChain168(r);if(!LOW)kUygula168(r,dt,s);}else if(!LOW&&MODE!=='create')heroGaze168(r,dt,s);}}
 catch(e){if(!r.err168){r.err168=1;console.warn('duru168',e);}}
 return res;};}
/* 3) ağırlık ve zemin: (a) klip zayıfken (LOW ya da klip kapalı) stance12'nin ağırlık tarafına (st12.w) bağlı güçlü kontrapost: kalça eğimi toplam ~7°, kalça kayması ~5 cm,
 bacaklar dünyada dik kalsın diye ters dönüş, serbest bacağın dizi kırık; göğüs ve baş karşı eğim. (b) zemin: 99_canli plant99 yalnız gömülmeyi düzeltip
 katmanlardan ve klipten ÖNCE çalışıyordu → en dış sarmalayıcıda (klipten sonra) en alçak taban köşesi her iki yönde zemine oturtulur (yukarı en çok 22 cm,
 aşağı en çok 6 cm; havada kalan kukla ayağı biter). Takla/zıplama/binek/ölümde dokunulmaz. */
function contra168(r,w){const st=r.st12;if(!st||!r.hips||w<.01)return;const wv=st.w*w,fL=Math.max(0,wv),fR=Math.max(0,-wv);
 off168(r,r.hips.rotation,'z',wv*.06);off168(r,r.hips.position,'x',wv*.025);off168(r,r.legL&&r.legL.rotation,'z',-wv*.06);off168(r,r.legR&&r.legR.rotation,'z',-wv*.06);
 off168(r,r.kneeR&&r.kneeR.rotation,'x',fL*.22);off168(r,r.legR&&r.legR.rotation,'x',-fL*.08);off168(r,r.kneeL&&r.kneeL.rotation,'x',fR*.22);off168(r,r.legL&&r.legL.rotation,'x',-fR*.08);
 off168(r,r.chest&&r.chest.rotation,'z',-wv*.07);off168(r,r.head&&r.head.rotation,'z',wv*.03);}
const PL168={v:new THREE.Vector3()};
function plant168(r,dt,me){const st=r.fp99;if(!st||!st.S||!r.yaw)return;const B=r.yaw;
 if(me&&(P.roll>0||P.dead||P.riding||P.jump))return;if(r.roll10)return;
 const b0=B.position.y;B.position.y=0;r.root.updateWorldMatrix(true,false);const ry=r.root.matrixWorld.elements[13];let mn=1e9;
 for(let k=0;k<8;k++){const s=st.S[k];if(k===0||k===4)s[0].updateWorldMatrix(true,true);const y=PL168.v.copy(s[1]).applyMatrix4(s[0].matrixWorld).y-ry;if(y<mn)mn=y;}
 const tg=mn<-.005?Math.min(.22,-mn):mn>.008?-Math.min(.06,mn):0;const o=r.pl168==null?b0:r.pl168;r.pl168=o+(tg-o)*(1-Math.exp(-dt*(Math.abs(tg)>Math.abs(o)?18:6)));B.position.y=r.pl168;}
setTimeout(()=>{const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);const k=who168(r);if(!k||!dt||SET.fp99===false)return res;
 try{if(k===1){const e=r.root.matrixWorld.elements;if(!r.root.visible||r.lod99||!P||Math.abs(P.x-e[12])+Math.abs(P.z-e[14])>16)return res;}plant168(r,dt,k===2);}catch(e){if(!r.err168p){r.err168p=1;console.warn('plant168',e);}}return res;};},0);
