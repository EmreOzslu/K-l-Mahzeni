/* ================= V1-03 · Hazır animasyon: tools/retarget.py klipleri (assets/anim/q_idle,q_walk,q_run.json) oyuncunun rig'ine duruma bağlı bağlanır =================
   Şövalye (P.cls==='sovalye') için varsayılan AÇIK (SET.klip===false ile kapanır); diğer sınıflar yalnız ?klip=hepsi. Hata ayıklama: ?klip=q_walk / klip125.oynat('q_run') tek klibi zorlar.
   Katman animRig'in EN DIŞ sarmalayıcısıdır (kur() tüm betikler yüklenince kurulur): önce önceki karenin prosedürel eklem dönüşü geri konur, prosedürel çalışır, sonra klip ağırlıkla harmanlanır.
   Saldırı/yetenek/takla/ölüm/binek/görsel anim/GLB'de ağırlık yumuşakça 0'a iner, prosedürel devralır. Silah tutuşu: yay/arbalet/asa/iki elli silahta kollar klipte hiç ezilmez, tek elli silahta savaş duruşu (g15.cb) kadar geri çekilir.
   Kare başına tahsis yok: kuaterniyon/Euler önceden ayrılmış. */
const klip125={on:false,hepsi:false,ad:null,hook:false,K:{},ok:0,wI:1,wW:0,wR:0,G:0,u:0,tI:0,r:null,
 P:['hips','chest','head','armL','elbowL','armR','elbowR','legL','kneeL','legR','kneeR'],
 /* ayar: kol açıklığı üst sınırı (rad, dışa), dirsek/diz tek eksen aralığı, hız eşikleri */
 C:{armZ:-.23,elMax:2.3,knMax:2.0,vW:2.0,vR:4.2,s0:.25,s1:1.4,r0:2.9,r1:3.9},
 yukle(){const K=klip125;for(const ad of['q_idle','q_walk','q_run']){if(K.K[ad]||K.K['_'+ad])continue;K.K['_'+ad]=1;
  fetch('assets/anim/'+ad+'.json').then(r=>r.json()).then(j=>{const V={};for(const k of j.parca)V[k]=Float32Array.from(j.veri[k],c=>c/j.olcek);j.V=V;
   /* ileri bacak sallanışının en uç anı = faz 0 (yürüme/koşu ayakları hizalansın) */
   const a=V.legL;let m=0,b=1e9;for(let i=0;i<j.kare;i++){let g=2*Math.atan2(a[i*4],a[i*4+3]);if(g>Math.PI)g-=2*Math.PI;if(g<b){b=g;m=i;}}j.p0=m/j.kare;
   K.K[ad]=j;K.ok=(K.K.q_idle&&K.K.q_walk&&K.K.q_run)?1:0;}).catch(e=>console.warn('klip125',e));}},
 oynat(ad){const K=klip125;K.ad=ad;K.on=true;K.yukle();K.kur();},
 durdur(){const K=klip125;K.on=false;K.ad=null;},
 kur(){const K=klip125;if(K.hook)return;K.hook=true;K.q=[new THREE.Quaternion()];K.sv=K.P.map(()=>new THREE.Quaternion());K.A=new THREE.Quaternion();K.B=new THREE.Quaternion();K.Z=new THREE.Quaternion();K.has=false;
  const _ar=animRig;animRig=function(r,dt,s){const isP=typeof P!=='undefined'&&P&&r===P.rig&&!r.gm;if(!isP||!K.hook)return _ar.apply(this,arguments);
   if(K.r===r&&K.has)K.geri(r);K.has=false;
   const res=_ar.apply(this,arguments);if(!dt||!K.ok||!r.knee10)return res;K.uygula(r,dt,s);return res;};},
 geri(r){const K=klip125,ps=K.P;for(let p=0;p<ps.length;p++){const g=r[ps[p]];if(g)g.quaternion.copy(K.sv[p]);}},
 /* örnek: klip ad, normalleştirilmiş zaman fr∈[0,1) → hedef kuaterniyon (K.A) */
 ornek(j,p,fr,out){const n=j.kare,f=fr*n,i0=Math.floor(f),u=f-i0,i=i0%n,k=(i+1)%n,a=j.V[p],K=klip125;out.set(a[i*4],a[i*4+1],a[i*4+2],a[i*4+3]);K.B.set(a[k*4],a[k*4+1],a[k*4+2],a[k*4+3]);out.slerp(K.B,u);},
 // Serbest yürüyüş: kol açıklığı, dinlenme dirseği, salınım, asimetri;
 // duruş/adım eğimi, öndeki omuz, göğüs dönüşünün korunan payı.
 city:{sovalye:[.19,.34,.37,.052,-.062,.038, .115,.48],bekci:[.23,.32,.33,-.058,.024,.078,-.106,.53],
  avci:[.14,.46,.44,.067,.069,.098, .165,.62],arbalet:[.16,.39,.36,-.047,.021,.063,-.073,.38],
  cadi:[.15,.31,.24,.098,-.106,-.022,.095,.35],rahip:[.18,.42,.28,-.088,.093,.096,-.126,.42],
  rahibe:[.14,.36,.31,.058,-.069,.025,.132,.49],dansci:[.21,.33,.49,-.10,-.082,.011,-.19,.73]},
 street(r,p){
  const u=1-this.armI,run=this.wR,phase=Math.cos(this.u*6.28318530718);
  const swing=p[2]*(.71*u+.29*run)*phase,drift=p[3]*this.armI;
  const bend=p[1]+.075*u+.48*run,back=.13+.23*run;
  const ch=r.chest.rotation,hd=r.head.rotation;
  // Beklemede klibin kalça dönüşünü karşılayan göğüs payını koru.
  const dx=(p[4]*this.armI+p[5]*u-.084*run)*this.G;
  const dy=(p[6]*(1-.58*u)-(1-p[7])*(ch.y+r.hips.rotation.y))*this.G;
  ch.x+=dx;ch.y+=dy;hd.x-=dx*.69;hd.y-=dy*.81;
  for(let i=0;i<2;i++){
   const arm=(i?r.armL:r.armR).rotation,elb=(i?r.elbowL:r.elbowR).rotation;
   const side=i?-1:1,a=side*(swing+drift),w=this.G;
   // GLB'de pozitif X sağda; -Y yönündeki sağ kolu +Z dışarı açar.
   arm.z=lerp(arm.z,side*(p[0]+.035*run),.92*w);
   arm.x=lerp(arm.x,back-a,.82*w);
   elb.x=lerp(elb.x,-bend-.28*a,.82*w);
  }
 },
 // Tam kilide yaklaşan dizde kademeli esneme. Bükülmenin yaklaşık
 // yarısını uyluğa ters ver; 180'in destek ayağı çözücüsü sonda kalır.
 flex(leg,knee){
  const a=knee.rotation.x;if(a>=.24||a<0)return;
  const t=1-a/.24,add=.12*t*t*this.G;
  knee.rotation.x+=add;leg.rotation.x-=.5*add;
 },
 uygula(r,dt,s){const K=klip125,C=K.C,sp=Math.max(0,s.spd||0);dt=Math.min(dt,.05);
  if(K.r!==r){K.r=r;K.G=0;K.armI=K.wI=1;K.wW=K.wR=0;}
  /* kapı: klip ne zaman devrede */
  let ok=K.ad?1:(typeof SET!=='undefined'&&SET.klip===false?0:(K.hepsi||P.cls==='sovalye')?1:0);
  if(ok&&(s.act||P.roll>0||P.dead||P.riding||r.roll10||r.vA||P.act))ok=0;
  K.G+=((ok?1:0)-K.G)*(1-Math.exp(-dt/(ok?.14:.06)));
  /* durum ağırlıkları (hedef) → ~0,15 sn'de oturan yumuşatma */
  let tI,tW,tR;if(K.ad){tI=K.ad==='q_idle'?1:0;tW=K.ad==='q_walk'?1:0;tR=K.ad==='q_run'?1:0;}
  else{let m=Math.min(1,Math.max(0,(sp-C.s0)/(C.s1-C.s0))),q=Math.min(1,Math.max(0,(sp-C.r0)/(C.r1-C.r0)));m=m*m*(3-2*m);q=q*q*(3-2*q);tI=1-m;tW=m*(1-q);tR=m*q;}
  const k=1-Math.exp(-dt/.05);K.wI+=(tI-K.wI)*k;K.wW+=(tW-K.wW)*k;K.wR+=(tR-K.wR)*k;
  if(K.G<.003){K.armI=K.wI;return;}
  const Q=K.K,jI=Q.q_idle,jW=Q.q_walk,jR=Q.q_run,sw=K.wW+K.wR;
  /* faz: yürüme/koşu tek ortak döngü fazı; hız = harekete orantılı */
  K.tI=(K.tI+dt)%jI.sure;
  if(sw>.01){const rw=Math.min(1.6,Math.max(.55,sp/C.vW))/jW.sure,rr=Math.min(1.5,Math.max(.6,sp/C.vR))/jR.sure;K.u=(K.u+dt*(K.wW*rw+K.wR*rr)/sw)%1;}
  const grip=r.wm10,two=grip==='bow'||grip==='xbow'||grip==='staff'||grip==='wand'||(typeof TWOH10!=='undefined'&&TWOH10[grip])||(typeof GRIP15!=='undefined'&&GRIP15.two&&GRIP15.two[grip]);
  // Elde eşya kalmadığında, yay/asa IK'sı şehir yürüyüşünü kilitlemesin.
  const body=ok&&!K.ad&&r.kg170&&gate180(P,r)&&!r.ev215?.left&&!(s.hurt>0)&&!CHG10.on;
  const town=body&&Z?.kind==='town'&&(!r.weapon||r.weapon.parent===r.chest)&&
    (!r.weaponL10?.visible||r.weaponL10.parent===r.chest)&&K.city[P.cls];
  const cb=r.g15?r.g15.cb:0,armW=town?1:r.weapon&&two?0:(r.weapon&&r.g15?1-Math.min(1,cb*1.2):1);
  /* Şövalye: duruş değişirken serbest kolları yumuşat, adım saatini kaydırma.
     Saldırı, tutuş IK’sı ve iki elde eski ağırlıklar aynen kalır. */
  const free=town||ok&&!K.ad&&P.cls==='sovalye'&&r.kg170&&!two&&cb<.01&&gate180(P,r);
  K.armI=free?K.armI+(K.wI-K.armI)*(1-Math.exp(-dt*30)):K.wI;
  const ps=K.P,A=K.A,ratio=free&&sw>.002?(1-K.armI)/sw:1;
  for(let p=0;p<ps.length;p++){const nm=ps[p],g=r[nm];if(!g)continue;K.sv[p].copy(g.quaternion);
   const arm=nm.charCodeAt(0)===97||nm.charCodeAt(0)===101;/* armX / elbowX */
   const w=K.G*(arm?armW:1);if(w<.003)continue;
   const ease=arm&&free,wI=ease?K.armI:K.wI,wW=ease?K.wW*ratio:K.wW,wR=ease?K.wR*ratio:K.wR;
   /* harman: boşta → yürü → koş (ağırlık sıralı slerp) */
   let have=false,acc=0;
   if(wI>.002){K.ornek(jI,nm,K.tI/jI.sure,A);have=true;acc=wI;}
   if(wW>.002){const o=have?K.q[0]:A;K.ornek(jW,nm,(K.u+jW.p0)%1,o);if(have){acc+=wW;A.slerp(o,wW/acc);}else{have=true;acc=wW;}}
   if(wR>.002){const o=have?K.q[0]:A;K.ornek(jR,nm,(K.u+jR.p0)%1,o);if(have){acc+=wR;A.slerp(o,wR/acc);}else{have=true;acc=wR;}}
   if(!have)continue;
   /* biçim sınırları */
   if(nm.charCodeAt(0)===101||nm==='kneeL'||nm==='kneeR'){/* dirsek/diz: yalnız x ekseni, tek yönde */
    let a=2*Math.atan2(A.x,A.w);if(a>Math.PI)a-=6.2832;else if(a<-Math.PI)a+=6.2832;
    if(nm.charCodeAt(0)===101){if(a>0)a=0;else if(a<-C.elMax)a=-C.elMax;}else{if(a<0)a=0;else if(a>C.knMax)a=C.knMax;}
    A.set(Math.sin(a/2),0,0,Math.cos(a/2));}
   else if(nm==='armL'||nm==='armR'){/* kol: dışa açıklığı sıkıştır (R: z<0 dışa, L: z>0 dışa) */
    /* kol yönü d=A·(0,-1,0): dışa x bileşeni sınırı aşarsa z ekseninde geri çevir (R omuzu x>0) */
    const vx=2*(A.w*A.z-A.x*A.y),sg=nm==='armR'?1:-1,ex=vx*sg-C.armZ;
    if(ex>0){const h=-sg*ex*.5;K.Z.set(0,0,Math.sin(h),Math.cos(h));A.premultiply(K.Z);}}
   g.quaternion.slerp(A,w);}
  if(body&&(town||Z?.kind==='dungeon')){
   if(town)K.street(r,town);
   K.flex(r.legL,r.kneeL);K.flex(r.legR,r.kneeR);
  }
  K.has=true;}};
{try{const q=new URLSearchParams(location.search).get('klip');
 if(q==='hepsi')klip125.hepsi=true;else if(q)klip125.ad=q;}catch(e){}
 /* hep yükle; tüm betikler yüklendikten sonra (en dış sarmalayıcı) kur */
 setTimeout(()=>{const K=klip125;K.yukle();K.kur();if(K.ad)K.on=true;},0);}
