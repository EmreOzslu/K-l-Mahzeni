/* ================= V6-11 · Patron aksesuar sistemi =================
   Anayasa adım 5: patronda 20'ye kadar aksesuar (zincir, mühür, kanca, fener, asma kilit, sancak, dişli, şişe, tılsım, çan, mum…) silueti boğmadan,
   doğru kemiğe bağlı. Parçalar kemik gruplarına eklenir; fps17 (sk17) aynı malzemeli parçaları kemik indeksli TEK ağa birleştirir.
   Patron başına en çok 2 yeni malzeme (metal, vurgu); ışıyan parçalar gözün malzemesini paylaşır → ek çizim çağrısı ≤ 3. 3–5 parça kendi menteşesinde sallanır (sarkaç + hareket gecikmesi).
   Ölçüler patronun ölçeksiz (sc öncesi) kemik-yerel uzayında: göğüs 0 = kalça hizası, omuz ≈ .55, baş ≈ .76. LOW'da sallanma yok. */
const PB99={M:{}};
function pmat99(id,k,col,o){const key=id+'|'+k;return PB99.M[key]||(PB99.M[key]=k==='glow'?new THREE.MeshBasicMaterial({color:col}):new THREE.MeshLambertMaterial(Object.assign({color:col},o||{})));}
/* ---- geometri yardımcıları (önbellekli; anahtar parametrelerden) ---- */
const PG99={
 tube(key,pts,r,n,rs){return geo99('pt-'+key,()=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2]))),n||12,r,rs||4,false));},
 /* zincir: yol boyunca halkalar (her halka 90° döner); sarkma için ara noktalar yol üstünde verilir */
 chain(key,pts,lr){return geo99('pc-'+key,()=>{const C=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2]))),L=C.getLength(),n=Math.max(2,Math.floor(L/(lr*2.05)));
   const T=new THREE.TorusGeometry(lr,lr*.34,3,4),G=[],M=[],up=new THREE.Vector3(0,0,1),q=new THREE.Quaternion(),q2=new THREE.Quaternion(),X=new THREE.Vector3(1,0,0);
   for(let i=0;i<=n;i++){const u=i/n,p=C.getPointAt(u),t=C.getTangentAt(u);q.setFromUnitVectors(X,t);q2.setFromAxisAngle(X,i%2?Math.PI/2:0);q.multiply(q2);
    const m=new THREE.Matrix4().compose(p,q,new THREE.Vector3(1.25,1,1));G.push(T);M.push(m);}return mergeGeos99(G,M);});},
 ball(key,r,s){return geo99('pb-'+key,()=>{const R=[];const n=s||6;for(let i=0;i<=n;i++){const a=Math.PI*i/n;R.push([Math.cos(a)*r,Math.max(.001,Math.sin(a)*r),Math.max(.001,Math.sin(a)*r)]);}return loft99(R,n+2);});},
 disc(key,r,t,s){return geo99('pd-'+key,()=>loft99([[t/2,r,r],[-t/2,r,r]],s||10));},
 cone(key,r,h,s){return geo99('pk-'+key,()=>loft99([[h,.002,.002],[0,r,r]],s||6));},
 /* serit: aşağı sarkan, ucu yırtık bant (iki yüzlü malzemeyle) */
 strip(key,w,len,n){return geo99('ps-'+key,()=>{const g=new THREE.PlaneGeometry(w,len,2,n||4);g.translate(0,-len/2,0);const p=g.attributes.position;
   for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i);if(y<-len*.97)p.setY(i,y+((Math.abs(x*97)%3)-1)*len*.08);p.setZ(i,Math.sin(y*9+x*13)*.012-y*y*.05);}g.computeVertexNormals();return g;});},
 gear(key,r,th,n){return geo99('pg-'+key,()=>{const S=new THREE.Shape();const N=n*2;for(let i=0;i<=N*2;i++){const a=i/(N*2)*Math.PI*2,rr=(Math.floor(i/2)%2)?r:r*.8;const x=Math.cos(a)*rr,y=Math.sin(a)*rr;i?S.lineTo(x,y):S.moveTo(x,y);}
   const h=new THREE.Path();h.absarc(0,0,r*.3,0,Math.PI*2,true);S.holes.push(h);const g=new THREE.ExtrudeGeometry(S,{depth:th,bevelEnabled:false,curveSegments:4});g.translate(0,0,-th/2);return g;});},
 skull(key,s){return geo99('pz-'+key,()=>mergeGeos99([loft99([[.11,.002,.002],[.09,.07,.075],[.03,.095,.1],[-.03,.085,.095,.01],[-.07,.06,.07,.02],[-.08,.002,.002,.02]],8),
   loft99([[-.06,.05,.05,.03],[-.11,.04,.045,.04],[-.12,.002,.002,.04]],6)],[new THREE.Matrix4().makeScale(s,s,s),new THREE.Matrix4().makeScale(s,s,s)]));},
 bottle(key,r,h){return geo99('pf-'+key,()=>loft99([[h,.004,.004],[h*.98,r*.35,r*.35],[h*.72,r*.32,r*.32],[h*.6,r,r],[h*.1,r,r],[0,r*.85,r*.85],[-.002,.002,.002]],7));},
 candle(key,r,h){return geo99('pn-'+key,()=>loft99([[h,r*.8,r*.8],[h*.92,r,r],[0,r,r],[-.002,.002,.002]],6));},
 book(key,w,h,t){return geo99('pq-'+key,()=>{const g=loft99([[h/2,w*.71,t*.71],[-h/2,w*.71,t*.71]],4);g.rotateY(Math.PI/4);return g;});},
 lock(key,s){return geo99('pl-'+key,()=>mergeGeos99([loft99([[.0,.05,.022],[-.08,.05,.022]],8),new THREE.TorusGeometry(.03,.008,4,8,Math.PI)],[new THREE.Matrix4().makeScale(s,s,s),new THREE.Matrix4().makeScale(s,s,s)]));},
 anchor(key,s){return geo99('pa-'+key,()=>{const sh=new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0,0,0),new THREE.Vector3(0,-.36,0)),2,.016,4,false);
   const arm=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.13,-.24,0],[-.1,-.34,0],[0,-.38,0],[.1,-.34,0],[.13,-.24,0]].map(p=>new THREE.Vector3(...p))),8,.014,4,false);
   const ring=new THREE.TorusGeometry(.035,.009,4,8);ring.translate(0,.03,0);const bar=new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(-.08,-.06,0),new THREE.Vector3(.08,-.06,0)),1,.012,4,false);
   const S=new THREE.Matrix4().makeScale(s,s,s);return mergeGeos99([sh,arm,ring,bar],[S,S,S,S]);});}
};
/* parça ve menteşe */
function pp99(r,g,m,par,p,rot,sc){const o=new THREE.Mesh(g,m);o.position.set(p[0],p[1],p[2]);if(rot)o.rotation.set(rot[0],rot[1],rot[2]);if(sc)o.scale.setScalar(sc);o.userData.acc=1;o.userData.sock=1;o.userData.pb99=1;o.userData.noOl=1;o.castShadow=r.cs99!=null?r.cs99:true;o.receiveShadow=!!r.rs99;par.add(o);r.pb99n=(r.pb99n||0)+1;return o;}
function piv99(r,par,p,amp,name){const g=new THREE.Group();g.position.set(p[0],p[1],p[2]);g.userData.sock99=name||'sarkac';par.add(g);(r.bsw99||(r.bsw99=[])).push({g,amp:amp||.12,ph:Math.random()*6.28,x:0,xv:0,z:0,zv:0});return g;}
/* soketleri: kemik grubunda bağlantı noktası (beden.py soketsiz aksesuar aramaz diye kök gruplar da işaretli) */
/* taban malzeme: gövdedeki parçaların en çok köşe taşıyan GERÇEK malzemesi (r.mats dokulu kopya olabilir → ayrı çizim çağrısı) */
function baseM99(r){const c=new Map();(r.body||r.root).traverse(m=>{if(!m.isMesh||m.isSkinnedMesh||m.userData.pb99||!m.material||Array.isArray(m.material)||m.material.isMeshBasicMaterial||m.material.transparent)return;const n=m.geometry&&m.geometry.attributes.position?m.geometry.attributes.position.count:0;c.set(m.material,(c.get(m.material)||0)+n);});let b=null,bn=-1;for(const[m,n]of c)if(n>bn){b=m;bn=n;}return b||r.mats[0];}
function bsock99(r){for(const k of ['chest','head','hips','armL','armR','handL','handR','legL','legR'])if(r[k]&&r[k].userData)r[k].userData.sock99=r[k].userData.sock99||k;}
/* ---- patron tanımları ---- */
const PBD99={
 king(r){const id='king',I=pmat99(id,'met',0x3e3a36),A=pmat99(id,'acc',0x5c1612,{side:THREE.DoubleSide}),Gw=r.eye||pmat99(id,'glow',0xffffff),B=baseM99(r)||I,c=r.chest;
  /* boyunda kordonlu mezar mührü (ışıyan taşlı) */pp99(r,PG99.tube('k-neck',[[-.13,.6,.05],[-.06,.5,.13],[0,.45,.15],[.06,.5,.13],[.13,.6,.05]],.008,10,3),I,c,[0,0,0]);
  pp99(r,PG99.disc('k-seal',.06,.018),I,c,[0,.4,.16],[Math.PI/2,0,0]);pp99(r,PG99.disc('k-gem',.022,.024,6),Gw,c,[0,.4,.17],[Math.PI/2,0,0]);
  /* göğsü çapraz saran pranga zinciri ve üstünde üç tılsım */pp99(r,PG99.chain('k-diag',[[-.22,.55,.06],[-.08,.36,.16],[.06,.18,.15],[.2,.04,.1]],.024),I,c,[0,0,0]);
  for(let i=0;i<3;i++)pp99(r,PG99.cone('k-tal',.025,.06,4),Gw,c,[-.12+i*.11,.3-i*.11,.17],[Math.PI,0,0]);
  /* belde demir kuşak (zincir yerine bant: üçgen bütçesi) */pp99(r,geo99('k-belt',()=>loft99([[.03,.215,.15],[0,.222,.156],[-.03,.215,.15]],12,{open:1})),I,c,[0,.02,0]);
  /* bileklerde kelepçe, solda kırık zincir sarkar */for(const s of [-1,1]){const a=r[s<0?'armL':'armR'];if(!a)continue;pp99(r,geo99('k-cuff',()=>new THREE.TorusGeometry(.055,.016,3,8)),I,a,[0,-.5,0],[Math.PI/2,0,0]);}
  if(r.armL){const p=piv99(r,r.armL,[0,-.53,0],.22,'kelepce');pp99(r,PG99.chain('k-brk',[[0,0,0],[.01,-.1,0],[0,-.22,.01]],.018),I,p,[0,0,0]);}
  /* sol omuzda kafatası omuzluk */pp99(r,PG99.skull('k-sk',1),B,c,[-.27,.58,0],[0,-.6,0]);pp99(r,PG99.disc('k-eye',.012,.01,5),Gw,c,[-.25,.585,.085],[Math.PI/2,0,0]);
  /* sırtta yırtık sancak: direk + iki menteşeli bez */pp99(r,PG99.tube('k-pole',[[0,0,0],[0,1.25,0]],.014,2),I,c,[.12,-.05,-.17]);pp99(r,PG99.tube('k-xb',[[-.2,0,0],[.2,0,0]],.01,1),I,c,[.12,1.12,-.17]);
  {const p=piv99(r,c,[.12,1.11,-.18],.1,'sancak');pp99(r,PG99.strip('k-ban',.38,.62,5),A,p,[0,0,0]);}
  /* kalçadan önde ve arkada kefen şeritleri */for(const [z,n] of [[.15,'on'],[-.15,'arka']]){const p=piv99(r,c,[0,-.02,z],.16,'kefen-'+n);pp99(r,PG99.strip('k-sh',.17,.5,4),A,p,[0,0,0],z<0?[0,Math.PI,0]:null);}},
 nun(r){const id='nun',I=pmat99(id,'met',0x48524a),A=pmat99(id,'acc',0x2c4834,{side:THREE.DoubleSide}),Gw=r.eye||pmat99(id,'glow',0xffffff),c=r.chest;
  /* başın üstünde kırık hale (sallanır) */if(r.head){const p=piv99(r,r.head,[0,.27,-.02],.05,'hale');pp99(r,geo99('n-halo',()=>new THREE.TorusGeometry(.17,.013,4,18,Math.PI*1.65)),Gw,p,[0,0,0],[Math.PI/2-.25,0,.6]);}
  /* belde çapa zinciri ve önde sarkan çapa */pp99(r,PG99.chain('n-belt',Array.from({length:13},(_,i)=>{const a=i/12*Math.PI*2;return [Math.sin(a)*.26,.08+Math.cos(a)*.03,Math.cos(a)*.2];}),.024),I,c,[0,0,0]);
  {const p=piv99(r,c,[.05,.06,.21],.14,'capa');pp99(r,PG99.chain('n-ac',[[0,0,0],[0,-.08,.01],[0,-.16,0]],.02),I,p,[0,0,0]);pp99(r,PG99.anchor('n-an',1),I,p,[0,-.18,0]);}
  /* boyundan bele tespih, ucunda ışıyan çan */const bp=[[-.1,.6,.08],[-.06,.44,.17],[0,.32,.2],[.05,.42,.17],[.1,.6,.08]];pp99(r,PG99.tube('n-ros',bp,.006,10,3),I,c,[0,0,0]);
  for(let i=0;i<9;i++){const C=new THREE.CatmullRomCurve3(bp.map(p=>new THREE.Vector3(...p))).getPointAt(i/8);pp99(r,PG99.ball('n-bd',.017,4),I,c,[C.x,C.y,C.z]);}
  {const p=piv99(r,c,[0,.31,.21],.1,'can');pp99(r,PG99.cone('n-bell',.04,.07,8),Gw,p,[0,-.08,0]);}
  /* omuzlarda midye kabuğu kümeleri */for(const s of [-1,1])for(let i=0;i<4;i++)pp99(r,PG99.cone('n-bar',.03,.045,5),I,c,[s*(.26+i%2*.05),.55+(i>>1)*.04,-.03+i*.03],[0,0,s*.5]);
  /* kollardan sarkan yosun/deniz otu (iki menteşe) */for(const s of [-1,1]){const a=r[s<0?'armL':'armR'];if(!a)continue;const p=piv99(r,a,[0,-.35,0],.2,'yosun');for(let i=0;i<3;i++)pp99(r,PG99.tube('n-kelp'+i,[[0,0,0],[.02*i,-.12,.02],[-.02,-.3,.04*i],[.03,-.45-i*.05,0]],.012,8,3),A,p,[(i-1)*.03,0,0]);}
  /* kalçada zincirli fener */{const p=piv99(r,c,[-.22,.05,.08],.16,'fener');pp99(r,PG99.chain('n-lc',[[0,0,0],[0,-.1,0]],.014),I,p,[0,0,0]);pp99(r,ACC99.fener(),I,p,[0,-.15,0],null,1.6);pp99(r,ACC99.cam(),Gw,p,[0,-.15,0],null,1.6);}},
 kok(r){const id='kok',A=pmat99(id,'acc',0x3f5e2c),Gw=r.eye||pmat99(id,'glow',0xffffff),B=baseM99(r),c=r.chest;
  /* omuz ve gövde üstünde yosun öbekleri */for(let i=0;i<7;i++){const s=i%2?1:-1;pp99(r,PG99.ball('o-moss',.09,4),A,c,[s*(.28+(i%3)*.08),.68+(i%2)*.03,-.12+i*.04],[0,i,0],.7+(i%3)*.25);}
  /* sol omuz ve göğüste ışıyan mantar kümeleri */for(let i=0;i<5;i++){const x=-.36+i*.05,y=.72+(i%2)*.02;pp99(r,PG99.candle('o-stem',.014,.08),B,c,[x,y,.12-i*.04]);pp99(r,PG99.ball('o-cap',.045,4),Gw,c,[x,y+.08,.12-i*.04],null,.6+(i%3)*.3);}
  /* kollardan sarkan sarmaşıklar (iki menteşe) ve önkola dolanan kökler */for(const s of [-1,1]){const a=r[s<0?'armL':'armR'];if(!a)continue;
   pp99(r,PG99.tube('o-wrap',Array.from({length:9},(_,i)=>{const t=i/8;return [Math.sin(t*14)*.13,-.35-t*.5,Math.cos(t*14)*.13];}),.022,24,4),B,a,[0,0,0]);
   const p=piv99(r,a,[0,-.3,.05],.18,'sarmasik');for(let i=0;i<2;i++)pp99(r,PG99.tube('o-vine'+i,[[0,0,0],[.03,-.2,.03*i],[-.02,-.45,.02],[.02,-.62-i*.08,0]],.014,8,3),A,p,[(i-.5)*.08,0,0]);}
  /* boynuzlardan sarkan kuş kafatası tılsımı */if(r.head){const p=piv99(r,r.head,[.16,.18,.05],.14,'tilsim');pp99(r,PG99.tube('o-str',[[0,0,0],[0,-.18,0]],.005,1,3),A,p,[0,0,0]);pp99(r,PG99.skull('o-bird',.45),B,p,[0,-.21,0]);pp99(r,PG99.cone('o-beak',.015,.08,4),B,p,[0,-.24,.05],[Math.PI/2,0,0]);}
  /* gövde altından sarkan kök saçakları */{const p=piv99(r,c,[0,.02,.27],.12,'kok');for(let i=0;i<4;i++)pp99(r,PG99.tube('o-root'+i,[[0,0,0],[.02,-.15,.02],[-.02,-.32-i*.04,.03]],.02,6,4),B,p,[(i-1.5)*.12,0,0]);}},
 smith(r){const id='smith',I=pmat99(id,'met',0x3a3634),Br=pmat99(id,'acc',0x9a7a3a),Gw=r.eye||pmat99(id,'glow',0xffffff),B=baseM99(r),c=r.chest;
  /* göğüste deri önlük (menteşeli) */{const p=piv99(r,c,[0,.5,.3],.06,'onluk');pp99(r,geo99('s-apr',()=>loft99([[0,.3,.06,-.04],[-.4,.34,.08,-.04],[-.95,.3,.07,-.02]],8,{arc:Math.PI*.7,a0:-Math.PI*.35,open:1})),B,p,[0,0,0]);}
  /* çapraz zincirler ve ortada asma kilit */pp99(r,PG99.chain('s-x1',[[-.45,.7,.2],[-.2,.45,.32],[.05,.3,.32]],.03),I,c,[0,0,0]);pp99(r,PG99.chain('s-x2',[[.45,.7,.2],[.2,.45,.32],[-.05,.3,.32]],.03),I,c,[0,0,0]);
  pp99(r,PG99.lock('s-lk',1.6),Br,c,[0,.3,.34]);
  /* sol omuzda iç içe dişliler */pp99(r,PG99.gear('s-g1',.13,.04,9),Br,c,[-.42,.78,.05],[0,Math.PI/2,.2]);pp99(r,PG99.gear('s-g2',.08,.04,7),Br,c,[-.44,.7,.2],[0,Math.PI/2,.5]);
  /* göğüste ocak ızgarası (ışıyan) */for(let i=0;i<3;i++)pp99(r,PG99.tube('s-grl',[[-.08,0,0],[.08,0,0]],.012,1,4),Gw,c,[0,.55-i*.04,.3]);
  /* belden sarkan maşa, kancalı zincirler, şişeler */{const p=piv99(r,c,[.3,.02,.24],.14,'masa');pp99(r,PG99.tube('s-tg1',[[0,0,0],[.02,-.3,0],[.06,-.55,0]],.014,4,4),I,p,[0,0,0]);pp99(r,PG99.tube('s-tg2',[[0,0,0],[-.02,-.3,0],[-.06,-.55,0]],.014,4,4),I,p,[0,0,0]);}
  for(const [x,n] of [[-.3,'kanca1'],[-.12,'kanca2']]){const p=piv99(r,c,[x,0,.27],.15,n);pp99(r,PG99.chain('s-hc'+n,[[0,0,0],[0,-.12,.01],[0,-.24,0]],.022),I,p,[0,0,0]);pp99(r,geo99('s-hook',()=>new THREE.TorusGeometry(.05,.012,4,8,Math.PI*1.3)),I,p,[0,-.3,0],[0,0,Math.PI*.85]);}
  for(let i=0;i<3;i++)pp99(r,PG99.bottle('s-bt',.04,.14),Gw,c,[.12+i*.07,-.05,.28],[0,0,(i-1)*.15]);},
 bishop(r){const id='bishop',Au=pmat99(id,'met',0xb08a3e),Rd=pmat99(id,'acc',0x6e1422,{side:THREE.DoubleSide}),Gw=r.eye||pmat99(id,'glow',0xffffff),c=r.chest;
  /* başın arkasında güneş ışını hale (siluetin imzası) */if(r.head)for(let i=0;i<9;i++){const a=(i/8-.5)*Math.PI*1.1;pp99(r,PG99.cone('b-ray',.02,.34-(i%2)*.12,4),Au,r.head,[Math.sin(a)*.2,.08+Math.cos(a)*.2,-.12],[0,0,-a]);}
  /* göğüste mühürler ve kurdeleler */for(let i=0;i<3;i++){pp99(r,PG99.disc('b-seal',.045,.016),Rd,c,[-.12+i*.12,.42-(i%2)*.06,.2],[Math.PI/2,0,0]);pp99(r,PG99.strip('b-rib',.04,.18,2),Rd,c,[-.12+i*.12,.38-(i%2)*.06,.21]);}
  /* çapraz mühür zinciri */pp99(r,PG99.chain('b-ch',[[-.25,.56,.1],[-.1,.4,.21],[.1,.22,.21],[.24,.06,.15]],.018),Au,c,[0,0,0]);
  /* omuzlarda mumluk ve alevler */for(const s of [-1,1])for(let i=0;i<2;i++){const x=s*(.3+i*.06),z=-.02+i*.05;pp99(r,PG99.disc('b-dish',.045,.01),Au,c,[x,.62,z]);pp99(r,PG99.candle('b-cd',.018,.09+i*.03),Rd,c,[x,.62,z]);pp99(r,PG99.cone('b-fl',.012,.04,4),Gw,c,[x,.72+i*.03,z]);}
  /* sol elde zincirli buhurdan (sallanır) */if(r.handL){const p=piv99(r,r.handL,[0,-.04,0],.2,'buhurdan');pp99(r,PG99.chain('b-cc',[[0,0,0],[0,-.15,.01],[0,-.3,0]],.014),Au,p,[0,0,0]);pp99(r,PG99.ball('b-cen',.07,6),Au,p,[0,-.37,0]);pp99(r,PG99.ball('b-emb',.045,4),Gw,p,[0,-.37,0]);}
  /* belde zincirli kitap ve dua şeritleri */{const p=piv99(r,c,[.22,.02,.12],.12,'kitap');pp99(r,PG99.chain('b-bc',[[0,0,0],[0,-.1,.01]],.014),Au,p,[0,0,0]);pp99(r,PG99.book('b-bk',.09,.13,.035),Rd,p,[0,-.18,0]);}
  for(const [x,n] of [[-.12,'serit1'],[.02,'serit2']]){const p=piv99(r,c,[x,.0,.22],.14,n);pp99(r,PG99.strip('b-pr',.06,.55,4),Rd,p,[0,0,0]);pp99(r,PG99.disc('b-ps',.028,.012),Au,p,[0,-.02,.01],[Math.PI/2,0,0]);}}
};
function bossAcc99(r,id){if(!r||r.pb99||r.gm||!PBD99[id])return;const sk=!!r.sk17;if(sk&&typeof unsk17==='function')unsk17(r);r.pb99=id;bsock99(r);{let s=null;(r.chest||r.body).traverse(m=>{if(s===null&&m.isMesh&&!m.isSkinnedMesh&&m.material&&!m.material.isMeshBasicMaterial){s=m;}});r.cs99=s?s.castShadow:true;r.rs99=s?s.receiveShadow:false;}PBD99[id](r);
 r.root.updateMatrixWorld(true);if(typeof sk17==='function'){r.sk17=null;sk17(r);if(typeof warmRig17==='function'&&MODE==='play')warmRig17(r);}}
/* bağla: spawnEnemy (buildRig patron kimliğini taşımaz) */
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&o&&o.boss&&SET.pb99!==false&&e.rig)bossAcc99(e.rig,t);}catch(er){if(!PB99.err){PB99.err=1;console.warn('patron99',er);}}return e;};}
/* sarkaç: boşta yavaş salınım + gövde hareketinin gecikmesi */
{const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);if(!r||!dt||!r.bsw99||LOW)return res;try{dt=Math.min(dt,.05);const T=performance.now()/1000,e=r.root.matrixWorld.elements;
  const st=r.bsw99s||(r.bsw99s={px:e[12],pz:e[14],y:r.yaw?r.yaw.rotation.y:0});const vx=(e[12]-st.px)/dt,vz=(e[14]-st.pz)/dt;st.px=e[12];st.pz=e[14];const yw=r.yaw?r.yaw.rotation.y:0,yr=angDiff(yw,st.y)/dt;st.y=yw;
  const sp=Math.min(6,Math.hypot(vx,vz)),act=s&&s.act?.5:0;
  for(const w of r.bsw99){const tx=clamp(sp*.06+act*.3,0,.6)+Math.sin(T*1.6+w.ph)*w.amp,tz=clamp(-yr*.08,-.5,.5)+Math.sin(T*1.25+w.ph*1.3)*w.amp*.7;
   w.xv+=((tx-w.x)*28-w.xv*4.5)*dt;w.x+=w.xv*dt;w.zv+=((tz-w.z)*28-w.zv*4.5)*dt;w.z+=w.zv*dt;w.g.rotation.x=w.x;w.g.rotation.z=w.z;}}catch(e){r.bsw99=null;}return res;};}
