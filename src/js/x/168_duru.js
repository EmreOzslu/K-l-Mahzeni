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
 aşağı en çok 8,5 cm; havada kalan kukla ayağı biter). Takla/zıplama/binek/ölümde dokunulmaz. */
function contra168(r,w){const st=r.st12;if(!st||!r.hips||w<.01)return;const wv=st.w*w,fL=Math.max(0,wv),fR=Math.max(0,-wv);
 /* kalça z/x, göğüs z, baş z burada YOK: aynı eksenleri stance12 (off12, izleyici tabanlı) yazıyor; iki yazar üst üste binince off12 bizim ekimizi taban sanıp
    her kare yutuyordu → NPC başı 57°, kalçası 27° yana birikiyor, kahraman kalçası yana kayıyordu (Emre: "NPC'ler yan yatıyor", 2026-12-11) */
 off168(r,r.legL&&r.legL.rotation,'z',-wv*.06);off168(r,r.legR&&r.legR.rotation,'z',-wv*.06);
 off168(r,r.kneeR&&r.kneeR.rotation,'x',fL*.22);off168(r,r.legR&&r.legR.rotation,'x',-fL*.08);off168(r,r.kneeL&&r.kneeL.rotation,'x',fR*.22);off168(r,r.legL&&r.legL.rotation,'x',-fR*.08);
}
const PL168={v:new THREE.Vector3()};
/* kahramanın GÖRÜNEN tabanı: st.S gizli eski ayaklardan çıkar, deri gövde (686) onlardan 7–8 cm kalındır → şövalye dışındaki sınıflar yere gömülüyordu.
   Giyili deri ağların ayak/parmak kemiğine bağlı köşelerinden bağlanma pozunda taban dikdörtgeni alınır (kemik-yerel, ayak başına 4 nokta); kuşam değişince yenilenir. */
function taban168(r,dt){const D=r.tb168||(r.tb168={t:0,k:'',S:null});if((D.t-=dt)>0)return D.S;D.t=.5;
 const L=[];let k='';r.root.traverseVisible(o=>{if(o.isSkinnedMesh&&o.userData.h76&&o.skeleton&&o.layers.mask&1){L.push(o);k+=o.id+',';}});
 if(k===D.k)return D.S;D.k=k;D.S=null;const V=PL168.v,M=new THREE.Matrix4(),Y={};
 for(const o of L){const g=o.geometry.attributes,pa=g.position,si=g.skinIndex,sw=g.skinWeight,B=o.skeleton.bones,I=o.skeleton.boneInverses;if(!si||!sw)continue;
  const yan=B.map(b=>{let q=b;for(let i=0;q&&q.isBone&&i<4;i++,q=q.parent)if(/foot|ayak/i.test(q.name))return q;return null;}),n=pa.count;
  for(let i=0;i<n;i++){let j=0,w=-1;for(let c=0;c<4;c++){const x=sw.array[i*sw.itemSize+c];if(x>w){w=x;j=si.array[i*si.itemSize+c];}}const f=yan[j];if(!f)continue;
   V.fromBufferAttribute(pa,i).applyMatrix4(o.bindMatrix);const q=Y[f.uuid]||(Y[f.uuid]={b:f,I:I[B.indexOf(f)],P:[],mn:1e9});q.P.push(V.x,V.y,V.z);if(V.y<q.mn)q.mn=V.y;}}
 const A=Object.values(Y).filter(q=>q.I&&q.P.length>30);if(A.length!==2)return null;const S=[];
 for(const q of A){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<q.P.length;i+=3){if(q.P[i+1]>q.mn+.02)continue;x0=Math.min(x0,q.P[i]);x1=Math.max(x1,q.P[i]);z0=Math.min(z0,q.P[i+2]);z1=Math.max(z1,q.P[i+2]);}
  for(const x of[x0,x1])for(const z of[z0,z1])S.push([q.b,new THREE.Vector3(x,q.mn,z).applyMatrix4(q.I)]);}
 return D.S=S;}
function plant168(r,dt,me){const st=r.fp99;if(!st||!st.S||!r.yaw)return;const B=r.yaw,S=me&&taban168(r,dt)||st.S;
 if(me&&(P.roll>0||P.dead||P.riding||P.jump||P.leap))return;if(r.roll10)return;
 const b0=B.position.y;B.position.y=0;r.root.updateWorldMatrix(true,false);const ry=r.root.matrixWorld.elements[13];let mn=1e9;
 for(let k=0;k<8;k++){const s=S[k];if(k===0||k===4)s[0].updateWorldMatrix(true,true);const y=PL168.v.copy(s[1]).applyMatrix4(s[0].matrixWorld).y-ry;if(y<mn)mn=y;}
 const tg=mn<-.003?Math.min(.22,-mn):mn>.005?-Math.min(.085,mn):0;const o=r.pl168==null?b0:r.pl168;r.pl168=o+(tg-o)*(1-Math.exp(-dt*(tg>o?26:12)));B.position.y=r.pl168;}
setTimeout(()=>{const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);const k=who168(r);if(!k||!dt||SET.fp99===false)return res;
 try{if(k===1){const e=r.root.matrixWorld.elements;if(!r.root.visible||r.lod99||!P||Math.abs(P.x-e[12])+Math.abs(P.z-e[14])>16)return res;}plant168(r,dt,k===2);}catch(e){if(!r.err168p){r.err168p=1;console.warn('plant168',e);}}return res;};},0);
/* 5a) eklem kapağı: 91_rig10 dirsek/diz küresi `pads` renginde (çoğu sınıfta gri metal) ve uzuvdan ince → kukla bilyesi. Kapak, eklemin iki yanındaki
 giysi katmanlarından (userData.ol) en geniş olanın malzemesini alır ve o katmanın kalınlığına (%92) büyütülür: büküldüğünde kumaş/zırh devamı gibi kapanır.
 Giysi imzası (çocuk sayısı) değişince yeniden hesaplanır; 1.2 sn'de bir, yalnız yakındaki rigler. SET.kap168===false eski hâline döndürür. */
function capFit168(cap,par,ch,jy){let best=null,bw=0,bx=0,bz=0;const cz=cap.position.z;
 const t=(m,oy)=>{if(!m.isMesh||!m.visible||m===cap||!m.userData.ol||!m.geometry||!m.material)return;const A=m.geometry.attributes&&m.geometry.attributes.position;if(!A)return;
  const px=m.position.x,py=m.position.y+oy,pz=m.position.z-cz;let rx=0,rz=0,n=0;
  const B=THREE.BufferAttribute.prototype,raw=A.array,sz=A.itemSize;
  if(raw instanceof Float32Array&&!A.normalized&&!A.isInterleavedBufferAttribute&&sz>=3&&A.getX===B.getX&&A.getY===B.getY&&A.getZ===B.getZ){
   for(let i=0,c=A.count,j=0;i<c;i++,j+=sz){const y=raw[j+1]+py;if(y>.06||y<-.06)continue;n++;const x=Math.abs(raw[j]+px),z=Math.abs(raw[j+2]+pz);if(x>rx)rx=x;if(z>rz)rz=z;}
  }else for(let i=0,c=A.count;i<c;i++){const y=A.getY(i)+py;if(y>.06||y<-.06)continue;n++;
   const x=Math.abs(A.getX(i)+px),z=Math.abs(A.getZ(i)+pz);if(x>rx)rx=x;if(z>rz)rz=z;}if(n<6)return;if(rx*rz>bw){bw=rx*rz;best=m;bx=rx;bz=rz;}};
 for(const m of par.children)t(m,-jy);for(const m of ch.children)t(m,0);
 const u=cap.userData;if(!u.o168)u.o168=[cap.material,cap.scale.clone()];if(!best){cap.material=u.o168[0];cap.scale.copy(u.o168[1]);return;}
 const rx=Math.max(.045,Math.min(.085,bx*.78)),rz=Math.max(.045,Math.min(.09,bz*.78));cap.material=best.material;cap.scale.set(rx,(rx+rz)*.5,rz);}
function caps168(r,dt){if(!r.knee10)return;if((r.c168t=(r.c168t||0)-dt)>0)return;r.c168t=1.2;
 if(!r.c168){r.c168=[];const sph=typeof GEO_CACHE10!=='undefined'&&GEO_CACHE10.get('sph');for(const[par,ch]of[[r.legL,r.kneeL],[r.legR,r.kneeR],[r.armL,r.elbowL],[r.armR,r.elbowR]]){if(!par||!ch)continue;
  const cap=ch.children.find(c=>c.isMesh&&c.geometry===sph&&Math.abs(c.position.y)<.01);if(cap)r.c168.push([cap,par,ch]);}}
 const off=SET.kap168===false;for(const c of r.c168){const[cap,par,ch]=c;if(off){if(cap.userData.o168){cap.material=cap.userData.o168[0];cap.scale.copy(cap.userData.o168[1]);}c[3]='';continue;}
  const sig=par.children.length+'/'+ch.children.length+'/'+(r.root.userData.gs||'');if(c[3]===sig)continue;c[3]=sig;capFit168(cap,par,ch,ch.position.y);}}
setTimeout(()=>{const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);if(!r.knee10||!dt)return res;const k=who168(r);if(!k)return res;
 try{if(k===1){const e=r.root.matrixWorld.elements;if(!r.root.visible||r.lod99||!P||Math.abs(P.x-e[12])+Math.abs(P.z-e[14])>24)return res;}caps168(r,dt);}catch(e){if(!r.err168c){r.err168c=1;console.warn('caps168',e);}}return res;};},0);
/* 5b) diz siperi: 37_imza şövalyede dizin 12 cm önüne tam küre (r 8 cm) koyuyordu → bacakta asılı top, kukla eklemi. imzaDef37 sarılır; S kemiğindeki
 r≥.07 küre, dize oturan yassı kubbe plakaya (poleyn: yarım küre, derinlik %50) çevrilir. Geometri önbelleği kurulmadan önce yüklenir. */
if(typeof imzaDef37==='function'){const _id=imzaDef37;imzaDef37=function(cls,a){return _id.call(this,cls,function(bk,g,col,p,r,gl){
 try{if(SET.kap168!==false&&bk&&bk[0]==='S'&&g&&g.type==='SphereGeometry'&&g.parameters&&g.parameters.radius>=.07){const R=g.parameters.radius;g.dispose();
  const d=new THREE.SphereGeometry(R*1.05,12,6,0,Math.PI*2,0,Math.PI/2);d.rotateX(Math.PI/2);d.scale(1.08,1.2,.5);return a(bk,d,col,[p[0],p[1]-.01,(p[2]||0)-.045],r,gl);}}catch(e){}
 return a.apply(this,arguments);});};}
/* 5c) boru uzuv: 99_beden kale halkının uzuvları gövdeye (kabarık omuz, tunik) göre ince ve neredeyse düz silindirdi; önden bakınca bacak çubuk gibi.
 LIB99.limb sarılır: baldır arka ve iç şişkinliği, uyluk önü (quadriceps), pazı ve ön kol üst şişkinliği belirginleşir; diz ve bilekte boğum; kalınlık
 kola %8, uyluğa %16, baldıra %22 eklenir. Köşe sayısı aynı (yalnız profil değişir) → FPS etkisi yok; önbellek anahtarı ayrı. SET.kas168===false eskisi. */
const KAS168={k:{ua:1.08,fa:1.08,th:1.16,sh:1.22},P:{
 ua:[[.07,.62,.6],[.03,.92,.9],[0,1.02,1],[-.12,1.12,1.06,.004,1.06],[-.36,.94,.98,.012,1.18],[-.62,.8,.84,.006,1.04],[-.84,.68,.7],[-.94,.66,.66],[-1,.7,.7]],
 fa:[[0,.72,.7],[-.06,.82,.76],[-.2,.9,.78,.004,1.08],[-.42,.72,.64,.002,1.02],[-.72,.52,.44],[-.92,.44,.36],[-1,.46,.36]],
 th:[[.05,.6,.58],[0,.98,.96],[-.08,1.02,1.02,0,1,1.08],[-.3,.96,.98,.012,1.1],[-.62,.8,.8,.008,1.04],[-.84,.66,.68,.01,1.08],[-.94,.64,.66,.008,1.1],[-1,.66,.64,.006,1.08]],
 sh:[[.03,.82,.82],[0,.95,.96,.006,1.1],[-.12,1.04,1.04,-.004,1,1.2],[-.28,1.1,1.08,-.012,1,1.34],[-.5,.86,.86,-.008,1,1.14],[-.74,.62,.62],[-.9,.52,.54],[-1,.56,.58]]}};
if(typeof LIB99!=='undefined'&&LIB99.limb){const _lb=LIB99.limb;LIB99.limb=function(kind,L,r){const P=KAS168.P[kind];if(!P||(typeof SET!=='undefined'&&SET.kas168===false))return _lb.apply(this,arguments);
 const s=sgL99(),R=r*KAS168.k[kind];return geo99('m168'+kind+'|'+q99(L)+'|'+q99(R)+'|'+s,()=>loft99(P.map(([t,a,b,c,f,bk])=>[t*L,a*R,b*R,(c||0)*L*2,f,bk]),s));};}
