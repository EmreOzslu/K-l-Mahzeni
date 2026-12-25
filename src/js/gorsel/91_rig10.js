/* ================= ALFA 1.0.6 · İnsansı iskelet: diz/dirsek eklemleri, yırtmaçlı çok panelli cübbe + bacak itme çözücüsü,
   yay-sönümleyici kumaş (pelerin/etek), sönümlü poz harmanlama, insansı koşu/bekleme, sınıf duruşları, 3'lü kombo, üst gövde ayrışması.
   Eski düğüm adları (armL/armR/legL/legR/chest/hips/head) aynen korunur; yeniler takma ad olarak eklenir:
   thighL/R=legL/R, kneeL/R(=shinL/R), upperArmL/R=armL/R, elbowL/R(=forearmL/R), pelvis=hips, waist=chest. ================= */
const GEO_CACHE10=new Map(),MAT_CACHE10=new Map();
const _v10=new THREE.Vector3(),_m10=new THREE.Matrix4(),_b10=new THREE.Box3();
/* --- uzvu eklemden ikiye böl: eklemin altındaki parçalar (ve kesişen birleşik geometrinin alt üçgenleri) yeni eklem grubuna geçer --- */
function splitGeo10(geo,mat,J){const key=geo.uuid+'|'+J.toFixed(3)+'|'+mat.elements.join(',');let c=GEO_CACHE10.get(key);if(c)return c;
 const P=geo.attributes.position,N=geo.attributes.normal,U=geo.attributes.uv;const n=P.count/3;const up=[],lo=[];
 for(let t=0;t<n;t++){let cy=0;for(let k=0;k<3;k++){_v10.fromBufferAttribute(P,t*3+k).applyMatrix4(mat);cy+=_v10.y;}(cy/3<J?lo:up).push(t);}
 const mk=L=>{const g=new THREE.BufferGeometry();const p=new Float32Array(L.length*9),nn=N?new Float32Array(L.length*9):null,uu=U?new Float32Array(L.length*6):null;
  L.forEach((t,i)=>{p.set(P.array.subarray(t*9,t*9+9),i*9);if(nn)nn.set(N.array.subarray(t*9,t*9+9),i*9);if(uu)uu.set(U.array.subarray(t*6,t*6+6),i*6);});
  g.setAttribute('position',new THREE.BufferAttribute(p,3));if(nn)g.setAttribute('normal',new THREE.BufferAttribute(nn,3));if(uu)g.setAttribute('uv',new THREE.BufferAttribute(uu,2));g.computeBoundingSphere();return g;};
 c={up:up.length?mk(up):null,lo:lo.length?mk(lo):null};GEO_CACHE10.set(key,c);return c;}
function splitLimb10(G,J){const K=new THREE.Group();K.position.y=J;K.userData.joint10=1;
 for(const c of G.children.slice()){if(c.userData.joint10)continue;
  if(!c.isMesh){if(c.position.y<J){G.remove(c);c.position.y-=J;K.add(c);}continue;}
  c.updateMatrix();const g=c.geometry;if(!g.boundingBox)g.computeBoundingBox();_b10.copy(g.boundingBox).applyMatrix4(c.matrix);
  if(_b10.max.y<=J+.015){G.remove(c);c.position.y-=J;K.add(c);continue;}if(_b10.min.y>=J-.015)continue;
  if(!g.index&&g.attributes.position.count%3===0&&c.userData.hero){const s=splitGeo10(g,c.matrix,J);if(s.lo){const m2=new THREE.Mesh(s.lo,c.material);m2.position.copy(c.position);m2.quaternion.copy(c.quaternion);m2.scale.copy(c.scale);m2.position.y-=J;m2.visible=c.visible;m2.castShadow=c.castShadow;m2.userData.ol=c.userData.ol;m2.userData.hero=c.userData.hero;K.add(m2);}if(s.up)c.geometry=s.up;else c.visible=false;}
  else if((_b10.min.y+_b10.max.y)/2<J){G.remove(c);c.position.y-=J;K.add(c);}}
 G.add(K);return K;}
/* --- eklem kapakları: büküldüğünde aralık görünmesin --- */
function capMat10(col){const k='cap|'+col;let m=MAT_CACHE10.get(k);if(!m){m=mkMat(col,{m:.6,r:.45});MAT_CACHE10.set(k,m);}return m;}
function clothMat10(base){const k=base.uuid;let m=MAT_CACHE10.get(k);if(!m){m=base.clone();m.side=THREE.DoubleSide;MAT_CACHE10.set(k,m);}return m;}
/* --- yırtmaçlı 4 panelli cübbe eteği: her panel iki segment (üst + gecikmeli alt) --- */
function trapGeo10(wT,wB,h){const k='trap|'+wT+'|'+wB+'|'+h;let g=GEO_CACHE10.get(k);if(g)return g;g=new THREE.PlaneGeometry(1,h,3,4);const P=g.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i),t=(h/2-y)/h;P.setX(i,P.getX(i)*(wT+(wB-wT)*t));}g.translate(0,-h/2,0);g.computeVertexNormals();GEO_CACHE10.set(k,g);return g;}
function robePanels10(r){const sk=r.skirt;if(!sk||!r.hips)return;sk.visible=false;const M=clothMat10(sk.material);const L=r.base.hipY-.06;const h1=L*.5,h2=L*.5;
 const defs=[['f',0,.27,.34,.06],['b',Math.PI,.31,.4,.08],['l',-Math.PI/2,.19,.3,.1],['r',Math.PI/2,.19,.3,.1]];r.panels10=[];
 for(const[id,a,wT,wB,fl]of defs){const g=new THREE.Group();g.rotation.order='YXZ';g.position.set(Math.sin(a)*.2,.02,Math.cos(a)*.17);g.rotation.y=a;r.hips.add(g);
  const up=new THREE.Mesh(trapGeo10(wT,wT+(wB-wT)*.5,h1),M);up.userData.ol=1;g.add(up);const j=new THREE.Group();j.position.y=-h1;g.add(j);const lo=new THREE.Mesh(trapGeo10(wT+(wB-wT)*.5,wB,h2),M);lo.userData.ol=1;j.add(lo);
  r.panels10.push({id,g,j,fl,a:-fl,v:0,a2:0,v2:0});}}
/* --- iskelet kur --- */
{const _br=buildRig;buildRig=function(o){const r=_br(o);try{if(o&&o.hero&&o.rig==='hum'&&r.legL&&r.armL&&!r.knee10){
  r.kneeL=splitLimb10(r.legL,-.32);r.kneeR=splitLimb10(r.legR,-.32);r.elbowL=splitLimb10(r.armL,-.3);r.elbowR=splitLimb10(r.armR,-.3);
  r.thighL=r.legL;r.thighR=r.legR;r.shinL=r.kneeL;r.shinR=r.kneeR;r.upperArmL=r.armL;r.upperArmR=r.armR;r.forearmL=r.elbowL;r.forearmR=r.elbowR;r.pelvis=r.hips;r.waist=r.chest;r.knee10=1;
  const cm=capMat10(o.pads!=null?o.pads:0x6a6a72);const sph=GEO_CACHE10.get('sph')||(GEO_CACHE10.set('sph',new THREE.SphereGeometry(1,12,8)),GEO_CACHE10.get('sph'));
  for(const K of[r.kneeL,r.kneeR]){const c=new THREE.Mesh(sph,cm);c.scale.set(.075,.07,.08);c.position.set(0,0,.02);K.add(c);}
  for(const E of[r.elbowL,r.elbowR]){const c=new THREE.Mesh(sph,cm);c.scale.set(.06,.06,.065);E.add(c);}
  /* kapağı 168 her oyuncuda sonradan büyütür: baştan birleştirilirse heal17 bütün bedeni ilk saniyelerde söküp yeniden kuruyordu (tek karede 12-18 ms).
     Ağ oyununda başkasının kapağı değişmez, birleşik kalsın */
  if(typeof NET==='undefined'||!NET.on)for(const J of[r.kneeL,r.kneeR,r.elbowL,r.elbowR])for(const c of J.children)if(c.geometry===sph)c.userData.dyn17=1;
  if(r.skirt)robePanels10(r);
  r.ax10={};r.cb10=0;r.T10=Math.random()*9;}}catch(e){console.warn('rig10',e);}return r;};}
/* --- sınıf bekleme duruşları (ekle-üstüne; harmanlanır) --- */
const STANCE10={sovalye:{aR:-.38,aL:-.32,aLz:.14,eR:.55,eL:.6,kn:.2,ch:.07},cadi:{aL:-.5,eL:.75,aR:-.12,eR:.3,kn:.14,ch:.02},avci:{aR:-.22,eR:.45,aL:-.18,eL:.5,kn:.32,ch:.14},
 rahip:{aR:-.62,eR:1.15,aRz:-.12,aL:-.1,eL:.35,kn:.16,ch:.05},arbalet:{kn:.2,ch:.04,eL:.2,eR:.2},bekci:{aR:-.3,eR:.5,aL:-.25,eL:.5,kn:.2,ch:.06},rahibe:{aL:-.35,eL:.6,kn:.14,ch:.02}};
function sm10(r,k,target,rate,dt){const a=r.ax10;const cur=a[k]==null?target:a[k];const v=cur+(target-cur)*(1-Math.exp(-rate*dt));a[k]=v;return v;}
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);if(!r.knee10||!dt)return;try{
 const T=(r.T10+=dt),a=clamp((s.spd||0)/2.4,0,1),ph=r.ph||0,sw=Math.sin(ph),cw=Math.cos(ph),act=!!s.act,idle=act?0:Math.max(0,1-a/.3);
 const cls=r.cls10||(r.cls10=(r.root.userData.cls10)||'');const st=STANCE10[cls]||STANCE10.sovalye;const local=typeof P!=='undefined'&&r===P.rig;
 /* 3'lü kombo: sağ kesik → sol ters kesik → ağır çapraz (yalnız temel saldırı) */
 if(local&&act&&P.actSk&&P.load&&P.actSk===SKILLS[P.load[0]]&&P.actStamp!==r.cbS10){const now=performance.now();r.cb10=now-(r.cbT10||0)<900?(r.cb10+1)%3:0;r.cbT10=now;r.cbS10=P.actStamp;}
 if(local&&act&&r.cbS10===P.actStamp&&r.cb10){const t=clamp(s.actT/s.actDur,0,1);if(r.cb10===1){r.chest.rotation.y*=-1;r.armR.rotation.z=.35;}else{const k=t<.35?t/.35:1-(t-.35)/.65;r.chest.rotation.x+=.35*k-.1;r.armL.rotation.x=r.armR.rotation.x;r.armL.rotation.z=.2;}}
 /* diz: salınım fazında 45–65°, basmada esneme; bekleme 8–12° */
 const kL=a*(.12+1.0*Math.max(0,-cw))+idle*(st.kn||.16)+.03,kR=a*(.12+1.0*Math.max(0,cw))+idle*(st.kn||.16)*.7+.03;
 const atkK=act?.12:0;
 /* dirsek: koşuda ritmik bükülü, saldırıda açılır */
 const eL=act?.15:(a*(.55+.3*Math.max(0,sw))+idle*(st.eL||.3)+.12),eR=act?.12:(a*(.55+.3*Math.max(0,-sw))+idle*(st.eR||.3)+.12);
 /* sınıf duruşu (bekleme) ve nefes */
 if(idle>0){r.armR.rotation.x+=(st.aR||0)*idle;r.armL.rotation.x+=(st.aL||0)*idle;r.armL.rotation.z+=(st.aLz||0)*idle;r.armR.rotation.z+=(st.aRz||0)*idle;r.chest.rotation.x+=(st.ch||0)*idle+Math.sin(T*1.9)*.018*idle;
  r.armL.rotation.x+=Math.sin(T*1.9+.6)*.025*idle;r.armR.rotation.x+=Math.sin(T*1.9+1)*.02*idle;r.head.rotation.y=Math.sin(T*.31)*.16*idle+Math.sin(T*.13)*.06;r.head.rotation.x+=Math.sin(T*.47)*.04*idle;
  r.hips.rotation.z=Math.sin(T*.5)*.025*idle;}
 else{r.head.rotation.y=0;r.hips.rotation.z=0;}/* kalça yan açısı her kare sıfırdan: sonraki katmanlar (+=) birikmesin */
 /* kontrapost + öne eğilme: kalça ve göğüs zıt döner */
 r.hips.rotation.y=sw*.13*a;r.chest.rotation.y+=-sw*.2*a;r.chest.rotation.x+=a*.06;
 /* üst gövde ayrışması: koşarken atış/büyü → bacaklar koşu yönünde, gövde hedefte */
 if(local&&act&&a>.25&&typeof INP!=='undefined'&&INP.mv&&(Math.abs(INP.mv.x)+Math.abs(INP.mv.z))>.2){const md=Math.atan2(INP.mv.x,INP.mv.z);const d=clamp(angDiff(md,P.face||0),-1.3,1.3);r.hips.rotation.y+=d;r.chest.rotation.y-=d;}
 /* sönümlü harmanlama: tüm eklemler hedefe yumuşak; saldırıda daha hızlı (kırbaç kalır, sıçrama gider) */
 const R1=act?34:20;
 r.armL.rotation.x=sm10(r,'aLx',r.armL.rotation.x,R1,dt);r.armR.rotation.x=sm10(r,'aRx',r.armR.rotation.x,R1,dt);r.armL.rotation.z=sm10(r,'aLz',r.armL.rotation.z,R1,dt);r.armR.rotation.z=sm10(r,'aRz',r.armR.rotation.z,R1,dt);
 r.legL.rotation.x=sm10(r,'lL',r.legL.rotation.x,24,dt);r.legR.rotation.x=sm10(r,'lR',r.legR.rotation.x,24,dt);
 r.chest.rotation.x=sm10(r,'cx',r.chest.rotation.x,R1,dt);r.chest.rotation.y=sm10(r,'cy',r.chest.rotation.y,R1,dt);r.chest.rotation.z=sm10(r,'cz',r.chest.rotation.z,R1,dt);
 r.hips.rotation.y=sm10(r,'hy',r.hips.rotation.y,14,dt);
 r.kneeL.rotation.x=sm10(r,'kL',kL+atkK,22,dt);r.kneeR.rotation.x=sm10(r,'kR',kR+atkK,22,dt);r.elbowL.rotation.x=-sm10(r,'eL',eL,18,dt);r.elbowR.rotation.x=-sm10(r,'eR',eR,18,dt);
 /* bükük dizle ayak zemine otursun: kalçayı diz bükümüne göre indir */
 const drop=.32*(1-Math.cos(Math.min(kL,kR)))*.9;r.hips.position.y-=drop;
 clothStep10(r,dt,a);}catch(e){if(!r.err10){r.err10=1;console.warn('anim10',e);}}};}
/* --- kumaş çözücü (sıfır tahsis): etek panelleri bacak itmesiyle, pelerin yay-sönümleyici + dönüş ataleti + sıçrama --- */
function clothStep10(r,dt,a){const far=typeof P!=='undefined'&&P&&r!==P.rig&&r.root&&(Math.abs(r.root.position.x-P.x)+Math.abs(r.root.position.z-P.z))>18;if(far){r.fz10=(r.fz10||0)+1;if(r.fz10%3)return;dt*=3;}
 const yw=r.yaw?r.yaw.rotation.y:0;const dyaw=angDiff(yw,r.yw10==null?yw:r.yw10);r.yw10=yw;const av=clamp(dyaw/Math.max(dt,.001),-8,8);
 const py=r.root.position.y,vy=(py-(r.py10==null?py:r.py10))/Math.max(dt,.001);r.py10=py;const T=r.T10;
 if(r.panels10){const lL=r.legL.rotation.x,lR=r.legR.rotation.x,kb=Math.max(r.kneeL.rotation.x,r.kneeR.rotation.x)*.45;const legF=Math.min(lL,lR),legB=Math.max(lL,lR)+kb;
  for(const p of r.panels10){let tgt=-p.fl,flut=Math.sin(T*2.1+p.fl*40)*.025+Math.sin(T*3.7+p.fl*17)*.015;
   if(p.id==='f')tgt=-p.fl-a*.05;else if(p.id==='b')tgt=-p.fl-a*.28;else tgt=-p.fl-a*.22-Math.abs(av)*.04+(p.id==='l'?av:-av)*.03;
   tgt+=clamp(vy,-3,3)*-.04+flut;
   /* yay-sönümleyici */p.v+=(tgt-p.a)*90*dt;p.v*=Math.exp(-11*dt);p.a+=p.v*dt;
   /* bacak itmesi: kumaş asla bacağın içinden geçmez */if(p.id==='f')p.a=Math.min(p.a,Math.min(-p.fl,legF-.14));else if(p.id==='b')p.a=Math.min(p.a,Math.min(-p.fl,-legB-.14));
   p.g.rotation.x=p.a;/* alt segment: gecikmeli takip */const t2=clamp(-p.v*.06,-.35,.35)+flut*.8;p.v2+=(t2-p.a2)*60*dt;p.v2*=Math.exp(-9*dt);p.a2+=p.v2*dt;p.a2=Math.min(p.a2,.05);p.j.rotation.x=p.a2;}}
 if(r.cape){if(r.cs10==null){r.cs10=0;r.cv10=0;r.cr10=0;}const tgt=a*.9+Math.abs(av)*.06+clamp(vy,-4,4)*-.08;r.cv10+=(tgt-r.cs10)*55*dt;r.cv10*=Math.exp(-7*dt);r.cs10+=r.cv10*dt;r.capeV=clamp(r.cs10,-.15,1.35);
  r.cr10+=(clamp(-av*.05,-.4,.4)-r.cr10)*(1-Math.exp(-6*dt));r.cape.rotation.y=r.cr10;r.cape.rotation.x=Math.max(.05,.05+clamp(-vy*.05,-.1,.25));}}
/* sınıfı rig'e yaz (eqLook/başka kaynaklar) */
{const _br=buildRig;buildRig=function(o){const r=_br(o);try{if(o&&o.cls&&r.root)r.root.userData.cls10=o.cls;}catch(e){}return r;};}

/* ===== kodeks: formüller ve durum etkileri (wiki aramaya gerek kalmasın) ===== */
{const _cx=XP.codex;_cx.tabs.push(['fm10','Formüller']);const _h=_cx.html;_cx.html=function(){if((PTAB||'c')!=='fm10')return _h.apply(this,arguments);
 const lv=Z&&Z.alvl||P.lvl||1,arm=ST.armor||0,eva=ST.eva||0;const red=a=>Math.min(.85,arm/(arm+7*a+30));const ev=Math.min(.7,eva/(eva+90+22*lv));
 const hitR=[.05,.15,.3].map(f=>{const a=Math.round(ST.maxHp*f);return`<tr><td>${a} (${Math.round(f*100)}% can)</td><td>%${Math.round(red(a)*100)}</td></tr>`;}).join('');
 return `<div class="cdx10"><h3>Savunma</h3><p><b>Zırh</b> yalnız fiziksel darbeyi azaltır ve <i>darbe büyüdükçe etkisi düşer</i>: azaltma = zırh ÷ (zırh + 7×darbe + 30), en fazla %85. Bu yüzden zırh çok sayıda küçük vuruşa karşı güçlü, tek dev vuruşa karşı zayıftır.</p>
 <table class="tbl"><tr><th>Gelen fiziksel darbe</th><th>Şu anki zırhınla (${fmtN(arm)}) azaltma</th></tr>${hitR}</table>
 <p><b>Direnç</b> (ateş/soğuk/yıldırım) element hasarını doğrudan yüzde olarak keser: hasar × (1 − direnç/100). Eksik direnç bir elementte çok daha hızlı erimen demektir.</p>
 <p><b>Kaçınma</b> yalnız saldırı ve mermilerde işler (büyü alanlarında değil): şans = kaçınma ÷ (kaçınma + 90 + 22×bölge seviyesi), en fazla %70. Şu an: <b>%${Math.round(ev*100)}</b>.</p>
 <p><b>Enerji kalkanı</b> candan önce hasar emer; kırılınca halka ve uyarı çıkar. <b>Kalkan</b> (geçici) enerji kalkanından da önce emer.</p>
 <h3>Hasar</h3><p>Hasar = beceri tabanı × silah/hasar artışları (toplanır) × "daha fazla" çarpanları (çarpılır) × kritik (vurursa kritik çarpanı). Aynı türden "artırılmış" değerler birbirine eklenir; "daha fazla" yazanlar ayrı ayrı çarpılır, bu yüzden daha değerlidir.</p>
 <h3>Durum etkileri</h3><table class="tbl">
 <tr><td><b>Üşüme</b></td><td>Soğuk vuruş; hareket ve saldırı yavaşlar (~2 sn).</td></tr>
 <tr><td><b>Donma</b></td><td>Büyük soğuk darbede (canın %12'si+) %40 şansla bir an kıpırdayamazsın.</td></tr>
 <tr><td><b>Tutuşma</b></td><td>Ateş; 3 sn boyunca darbenin ~%12'si/sn yanma. Ekran sarsılmaz, can küresi kenarı nabız atar.</td></tr>
 <tr><td><b>Şok</b></td><td>Yıldırım; 3 sn boyunca alınan hasar +%15.</td></tr>
 <tr><td><b>Savunmasız / Duruş kırma</b></td><td>Ağır vuruşlar ve kombolar düşmanın duruşunu kırar: kısa sendeleme, sonraki darbeler daha çok hasar.</td></tr>
 <tr><td><b>Sersemleme</b></td><td>Düşman kısa süre saldıramaz; sersem düşmana %50 fazla hasar.</td></tr></table>
 <h3>Hız eksenleri</h3><p>Saldırı/büyü hızı ve bekleme süresi azaltma bir noktadan sonra azalan verim gösterir: animasyonlar görsel tavanla sınırlanır, aşırı yığmak yerine dengele.</p>
 <h3>Diyarlar</h3><p>250 kat = 50 diyar; harita tipi 5 katta bir değişir. Her diyarın 5. katı 2–3 kısımlı devasa haritadır; patron katlarında iki kısımlık yaklaşma yolu ve geniş arena vardır. Devasa katlarda aynı anda en fazla 90/120/150 düşman (grafik profiline göre) canlıdır, fazlası sen ilerledikçe uyanır.</p></div>`;};}
