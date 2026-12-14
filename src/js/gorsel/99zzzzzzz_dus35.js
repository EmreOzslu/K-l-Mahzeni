/* ================= V1-06 · Düşman gövdeleri: kutu piyon yerine prosedürel anatomi =================
 Kahraman katmanlı bir kitle çiziliyor; düşmanlar 04_rig'in düz kutularıyla kalmıştı. Bu modül fps17 BİRLEŞTİRMESİNDEN ÖNCE
 (dosya adı sırası: cls17 < dus35 < fps17) her düşman rig'ini yükseltir:
  • Kutular → yuvarlatılmış (pahlı) kutu; uzuvlar uca doğru incelir. Baş küresi düşük çokgenli küreyle değil aynı kalır.
  • Anatomi: boyun, omuz (deltoid), el, ayak burnu, çene/ağız, köprücük; kambur pozlarda omurga çıkıntısı.
  • Türe özel parçalar (aşağıda K35.T): zombi yırtık gömlek + açık kaburga, ifrit sırt dikeni + pençe + kuyruk, dev omuz/göbek,
    boğulmuş yosun, imp kanat + kuyruk, leş yiyen uzun kol + pençe, şişkin ceset irin kesesi, iskelet kavisli kaburga + pelvis +
    çene, cübbeli kukuleta + geniş yen + ip kemer + katmanlı etek, canavar boyun + burun + kulak + iki eklemli bacak, hayalet yırtık
    şeritler + uzun pençe, golem kor çatlakları.
  • Her doğuşta boy ±%8, en ±%10, baş ±%7 sapması (aynı türden kalabalık klon gibi durmasın; 488'de genişledi).
 Yeni parçalar rig'in MEVCUT malzemelerini kullanır → fps17 malzeme başına tek SkinnedMesh'e birleştirir (çizim çağrısı artmaz).
 Hareketli parçalar (kanat, kuyruk, şerit) kendi gruplarına bağlı: grup döner, mesh değişmez (heal17 birleştirmeyi bozmaz).
 Kapatma: SET.dus35=false. Kahraman (o.hero), sınıf rig'leri, LOW kalitede uzuv yuvarlama yerine yalnız anatomi. */
const K35={t:null,G:{},T:{},rn:Math.random};
function rbox35(r,tp){/* birim pahlı kutu (2×2×2 bölüt): köşe/kenar köşeleri iç kutuya göre r yarıçapında yuvarlanır; tp: üst geniş/alt dar incelme */
 const g=new THREE.BoxGeometry(1,1,1,2,2,2),P=g.attributes.position,N=g.attributes.normal,v=new THREE.Vector3(),c=new THREE.Vector3(),n=new THREE.Vector3(),h=.5-r;
 for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);c.set(Math.max(-h,Math.min(h,v.x)),Math.max(-h,Math.min(h,v.y)),Math.max(-h,Math.min(h,v.z)));n.subVectors(v,c);
  if(n.lengthSq()>1e-8){n.normalize();v.copy(c).addScaledVector(n,r);N.setXYZ(i,n.x,n.y,n.z);}
  if(tp){const k=1+tp*v.y;v.x*=k;v.z*=k;}P.setXYZ(i,v.x,v.y,v.z);}
 g.computeBoundingSphere();g.dispose=function(){};return g;}
function g35(k){const G=K35.G;if(G[k])return G[k];let g;
 if(k==='rb')g=rbox35(.2,0);else if(k==='tp')g=rbox35(.22,.26);else if(k==='sph')g=new THREE.SphereGeometry(1,7,5);else if(k==='cyl')g=new THREE.CylinderGeometry(1,1,1,6);
 else if(k==='cone')g=new THREE.ConeGeometry(1,1,6);else if(k==='rib')g=new THREE.TorusGeometry(1,.09,4,10,Math.PI*1.25);else if(k==='wing')g=wingGeo35();
 else if(k==='tat')g=tatGeo35();else if(k==='coneO')g=new THREE.ConeGeometry(1,1,12,1,true);
 else if(k==='torso'){const pts=[[0,-.31],[.19,-.31],[.215,-.22],[.2,-.08],[.215,.04],[.262,.17],[.272,.25],[.235,.3],[.12,.325],[0,.33]].map(([x,y])=>new THREE.Vector2(x,y));g=new THREE.LatheGeometry(pts,8);g.scale(1,1,.92);}
 g.dispose=function(){};return G[k]=g;}
/* kanat zarı: 4 parmaklı yelpaze, iki yüzlü (BackSide gerektirmeden) */
function wingGeo35(){const p=[],ix=[];const F=[[0,0],[.55,.42],[.95,.1],[1.05,-.28],[.7,-.5],[.36,-.36]];p.push(0,0,0);for(const [x,y] of F.slice(1))p.push(x,y,0);
 for(let i=1;i<F.length-1;i++)ix.push(0,i,i+1);return dbl35(p,ix);}
/* yırtık kumaş şeridi: dişli alt uç, kalın değil (ince kutu yerine 2 yüzlü zikzak) */
function tatGeo35(){const p=[],ix=[];const W=.5,S=4;for(let i=0;i<=S;i++){const x=-W+i*2*W/S;p.push(x,0,0,x,-(.75+((i*7)%3)*.12),0);}
 for(let i=0;i<S;i++){const a=i*2,b=a+1,c=a+2,d=a+3;ix.push(a,b,c,c,b,d);}return dbl35(p,ix);}
function dbl35(p,ix){/* ön yüz + ayrı köşeli arka yüz (normaller birbirini sıfırlamasın) */const n=p.length/3,P2=p.concat(p),I2=ix.slice();for(let i=0;i<ix.length;i+=3)I2.push(ix[i]+n,ix[i+2]+n,ix[i+1]+n);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P2,3));g.setIndex(I2);g.computeVertexNormals();return g;}
function add35(g,m,par,x,y,z,sx,sy,sz,rx,ry,rz){const o=new THREE.Mesh(typeof g==='string'?g35(g):g,m);o.position.set(x,y,z);o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);if(rx||ry||rz)o.rotation.set(rx||0,ry||0,rz||0);par.add(o);return o;}
function grp35(par,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);par.add(g);return g;}
/* insansı ortak anatomi */
function anat35(r,o,M,S,D){const ch=r.chest,hd=r.head,tw=o.rig==='skel'?.6:1,hum=o.rig==='hum';if(!ch||!hd)return;
 if(o.rig!=='skel'){add35('cyl',S,ch,0,.66,0,.07,.16,.07);/* boyun */
  add35('sph',hum?M:M,ch,0,.5,.02,.24*tw,.11,.15);/* köprücük/omuz kuşağı */
  add35('rb',S,hd,0,-.11,.1,.13,.07,.1);/* çene */
  add35('rb',D,hd,0,-.075,.165,.075,.018,.02);/* ağız yarığı */
  add35('rb',S,hd,0,.065,.155,.16,.03,.035);}/* kaş kemeri */
 for(const [a,sd] of [[r.armL,-1],[r.armR,1]]){if(!a)continue;add35('sph',M,a,sd*.008,-.045,0,.082,.1,.085);/* deltoid: kola gömülü, uzunlamasına (top eklem kukla gibi duruyordu) */}
 for(const l of [r.legL,r.legR]){if(!l)continue;add35('sph',M,l,0,-.33,.025,.066,.06,.06);/* diz */add35('rb',D,l,0,-.63,.12,.11,.06,.09);/* ayak burnu */}}
/* ---------- türe özel kitler ---------- */
K35.T={
 zombie(r,o,M,S,D){const ch=r.chest;const sg=grp35(ch,0,.06,.16);[-.14,-.02,.11].forEach((x,i)=>{add35('tat',M,sg,x,0,0,.26,.4,1,0,0,(i-1)*.12);});r.str35=(r.str35||[]).concat(sg);
  for(let i=0;i<3;i++)add35('rb',S,ch,.1,.24+i*.08,.17,.13,.022,.04,0,0,-.15);/* açık kaburga (sağ) */
  add35('sph',D,ch,.12,.33,.165,.09,.13,.02);r.head.rotation.z=.18;if(r.armL)r.armL.position.y-=.04;},
 drowned(r,o,M,S,D){K35.T.zombie(r,o,M,S,D);const g=mkMat(0x2a4a30);r.mats.push(g);[-1,1].forEach(sd=>{const s=grp35(r.chest,sd*.2,.58,.05);add35('tat',g,s,0,0,0,.16,.5,1,0,0,sd*.2);});add35('tat',g,r.head,0,.15,-.02,.3,.35,1,-.3);},
 fiend(r,o,M,S,D){for(let i=0;i<4;i++)add35('cone',D,r.chest,0,.2+i*.12,-.2+i*.01,.045,.16,.045,-1.1);
  for(const h of [r.handL,r.handR])if(h)for(let i=-1;i<=1;i++)add35('cone',D,h,i*.035,-.06,.02,.018,.12,.018,Math.PI);
  const t=grp35(r.hips,0,-.02,-.16);t.rotation.x=.9;add35('tp',M,t,0,-.25,0,.07,.5,.07);add35('cone',D,t,0,-.55,0,.06,.14,.06,Math.PI);r.tl35=t;},
 imp(r,o,M,S,D){K35.T.fiend(r,o,M,S,D);r.wing35=[-1,1].map(sd=>{const w=grp35(r.chest,sd*.12,.48,-.16);w.rotation.y=sd*.5;add35('wing',D,w,0,0,0,sd*.55,.55,1);return w;});
  [-1,1].forEach(sd=>add35('cone',S,r.head,sd*.19,.04,-.02,.035,.16,.05,0,0,-sd*1.3));},
 brute(r,o,M,S,D){[r.armL,r.armR].forEach(a=>{if(a){a.scale.set(1.35,1.15,1.35);add35('sph',M,a,0,-.04,0,.15,.12,.15);}});add35('sph',S,r.chest,0,.16,.1,.27,.24,.22);/* göbek */
  add35('sph',M,r.chest,0,.62,-.08,.18,.12,.14);/* ense kamburu */r.head.position.y-=.05;r.head.position.z+=.06;
  [-1,1].forEach(sd=>add35('cone',D,r.chest,sd*.33,.66,0,.04,.15,.04,0,0,-sd*.6));},
 ghoul(r,o,M,S,D){[r.armL,r.armR].forEach(a=>{if(a)a.scale.y=1.25;});for(const h of [r.handL,r.handR])if(h)for(let i=-1;i<=1;i++)add35('cone',D,h,i*.035,-.07,.02,.02,.16,.02,Math.PI);
  for(let i=0;i<4;i++)add35('sph',S,r.chest,0,.2+i*.11,-.17,.05,.04,.05);for(let i=0;i<3;i++)add35('rb',S,r.chest,-.1,.22+i*.08,.16,.12,.02,.04,0,0,.15);},
 bomber(r,o,M,S,D){const pu=new THREE.MeshLambertMaterial({color:0x9aa040,emissive:0x4a5010});r.mats.push(pu);for(let i=0;i<7;i++){const a=i*2.4,y=.12+(i%3)*.12;add35('sph',pu,r.chest,Math.cos(a)*.3,y,.08+Math.sin(a)*.26,.05+(i%2)*.025);}},
 spore(r,o,M,S,D){K35.T.bomber(r,o,M,S,D);},leech(r,o,M,S,D){K35.T.bomber(r,o,M,S,D);},
 smelter(r,o,M,S,D){add35('rb',D,r.chest,0,.22,.17,.36,.42,.04);/* önlük */add35('cyl',D,r.head,0,.17,0,.2,.08,.2);add35('rb',D,r.head,0,.05,.16,.22,.06,.05);},
 flagell(r,o,M,S,D){for(let i=0;i<5;i++)add35('rb',D,r.chest,(i-2)*.08,.3+((i*3)%4)*.06,-.18,.025,.2,.01,0,0,(i-2)*.25);/* sırt kırbaç izleri */},
 angel(r,o,M,S,D){const wm=mkMat(0x302a2a);r.mats.push(wm);r.wing35=[-1,1].map(sd=>{const w=grp35(r.chest,sd*.14,.5,-.18);w.rotation.y=sd*.35;add35('wing',wm,w,0,0,0,sd*1.1,1.05,1);return w;});},
 caster(r,o,M,S,D){K35.robe(r,o,M,S,D);},shade(r,o,M,S,D){K35.robe(r,o,M,S,D);},necro(r,o,M,S,D){K35.robe(r,o,M,S,D);add35('sph',S,r.chest,0,.42,.22,.05);for(let i=0;i<4;i++)add35('sph',S,r.chest,Math.cos(i*1.6)*.12,.4+Math.sin(i*1.6)*.05,.2,.025);},
 cultist(r,o,M,S,D){K35.robe(r,o,M,S,D);},inquis(r,o,M,S,D){K35.robe(r,o,M,S,D);add35('cone',D,r.head,0,.3,0,.2,.32,.2);},bishop(r,o,M,S,D){K35.robe(r,o,M,S,D);},
 golem(r,o,M,S,D){const E=r.eye;for(let i=0;i<6;i++)add35('rb',E,r.chest,(i%3-1)*.25,.25+((i*5)%4)*.11,.3,.02,.14+((i*3)%3)*.05,.01,0,0,(i%3-1)*.4);},
 treant(r,o,M,S,D){K35.T.golem(r,o,M,S,D);},gargoyle(r,o,M,S,D){K35.T.golem(r,o,M,S,D);r.wing35=[-1,1].map(sd=>{const w=grp35(r.chest,sd*.3,.6,-.3);w.rotation.y=sd*.4;add35('wing',M,w,0,0,0,sd*1.2,1,1);return w;});},
};
/* iskelet: kavisli kaburga, omurga diskleri, pelvis, kürek kemiği, çene; düz kaburga kutuları gizlenmez (iç destek) ama inceltilir */
K35.skel=function(r,o,M,S,D){const ch=r.chest;
 for(let i=0;i<4;i++){const s=.17-i*.012;add35('rib',M,ch,0,.18+i*.1,.0,s,s*.75,s*1.25,Math.PI/2,0,-Math.PI/8);}
 for(let i=0;i<5;i++)add35('cyl',M,ch,0,-.06+i*.13,-.06,.035,.035,.035);
 add35('rb',M,ch,0,-.05,0,.3,.1,.17);[-1,1].forEach(sd=>{add35('rb',M,ch,sd*.13,.48,-.11,.12,.14,.02,0,0,sd*.2);add35('cyl',M,ch,sd*.13,.57,.04,.018,.24,.018,0,0,Math.PI/2);});
 add35('rb',M,r.head,0,-.15,.07,.1,.04,.09);for(let i=-2;i<=2;i++)add35('rb',M,r.head,i*.025,-.115,.13,.015,.025,.01);
};
/* cübbe: kukuleta (yüz gölgede), geniş yen, ip kemer, ikinci etek katmanı, yırtık etek ucu */
K35.robe=function(r,o,M,S,D){const ch=r.chest,hd=r.head;
 add35('sph',M,hd,0,.04,-.03,.235,.25,.24);add35('sph',D,hd,0,-.01,.1,.15,.16,.1);/* kukuleta + gölge */
 add35('cone',M,hd,0,.24,-.12,.12,.2,.12,-.7);
 for(const a of [r.armL,r.armR])if(a)add35('coneO',M,a,0,-.42,0,.11,.3,.11);
 add35('cyl',D,ch,0,.04,0,.27,.05,.2);add35('rb',D,ch,.12,-.12,.16,.03,.22,.02);
 add35('coneO',M,r.hips,0,-.25,0,.5,.62,.48);
 const sg=grp35(r.hips,0,-.56,0);for(let i=0;i<6;i++){const a=i/6*6.283;add35('tat',M,sg,Math.sin(a)*.42,0,Math.cos(a)*.42,.42,.14,1,0,a,0);}r.str35=[sg];};
K35.beast=function(r,o,M,S,D){const tr=r.hips,hd=r.head;if(!tr||!hd)return;
 add35('rb',M,tr,0,.74,.42,.26,.24,.26,-.5);/* boyun */add35('sph',M,tr,0,.66,-.36,.2,.18,.2);/* sağrı */add35('sph',M,tr,0,.7,.26,.23,.21,.24);/* göğüs */
 add35('tp',S,hd,0,-.06,.4,.14,.11,.24,Math.PI/2);/* burun ucu */add35('rb',D,hd,0,-.02,.53,.07,.05,.04);
 add35('rb',S,hd,0,-.14,.3,.13,.04,.2);/* alt çene */for(const sd of [-1,1]){add35('cone',D,hd,sd*.05,-.13,.42,.014,.06,.014,Math.PI);}
 for(const sd of [-1,1])add35('cone',M,hd,sd*.1,.17,0,.06,.15,.04,0,0,-sd*.25);
 if(r.legs4)r.legs4.forEach((l,i)=>{add35('sph',M,l,0,-.06,0,.1,.12,.12);add35('sph',M,l,0,-.3,i<2?.03:-.03,.07);add35('rb',D,l,0,-.48,.06,.12,.05,.13);});
 for(let i=0;i<4;i++)add35('cone',D,tr,0,.85-i*.02,.2-i*.16,.03,.11,.03,-.3);};
K35.wraith=function(r,o,M,S,D){const sg=grp35(r.hips,0,-.5,0);for(let i=0;i<7;i++){const a=i/7*6.283;add35('tat',M,sg,Math.sin(a)*.36,0,Math.cos(a)*.36,.36,.55,1,0,a,0);}r.str35=[sg];
 add35('sph',M,r.head,0,.05,-.03,.23,.25,.24);for(const h of [r.handL,r.handR])if(h)for(let i=-1;i<=1;i++)add35('cone',M,h,i*.03,-.08,.02,.014,.2,.014,Math.PI);
 [r.armL,r.armR].forEach(a=>{if(a)a.scale.y=1.2;});};
/* kurulum anında geometri seçimi: 76_r1 parçaları grup başına birleştirdiğinden sonradan değiştirilemez; doğum sırasında mesh() sarılır.
   uzun-ince kutu → incelen uzuv; diğer kutular → pahlı; gövde silindiri → torna gövde; iskelette yassı kaburga kutuları inceltilir (kavisli kaburga eklenir) */
function mesh35(g,m,par,x,y,z,sx,sy,sz){if(g===RG.box){const yy=sy==null?sx:sy;if(K35.rig==='skel'){if(yy<.05&&sx>.2)sx*=.3;else if(yy>sx*1.6&&yy>.2){sx*=.55;if(sz!=null)sz*=.55;}}g=yy>sx*1.6&&yy>.2?g35('tp'):g35('rb');}
 else if(g===RG.torso&&K35.rig!=='skel')g=g35('torso');return K35.mesh(g,m,par,x,y,z,sx,sy,sz);}
{const _se=spawnEnemy;spawnEnemy=function(z,t){K35.t=t;const d=ENEMY[t]||(typeof BOSS!=='undefined'&&BOSS[t]);K35.rig=d&&d.rig;let al=0;if(z&&z.enemies&&typeof P!=='undefined'&&P)for(const q of z.enemies)if(!q.dead&&q.hp>0&&Math.abs(q.x-P.x)+Math.abs(q.z-P.z)<22)al++;/* kalabalık LOD: oyuncu çevresinde 24+ canlı düşmanda yeni doğan sade piyon kalır (savaş sahnesinde üçgen/kare korunur) */
 const on=!(typeof SET!=='undefined'&&SET.dus35===false)&&K35.mesh==null&&al<24;if(al>=24)K35.t=null;
 if(on){K35.mesh=mesh;mesh=mesh35;}try{return _se.apply(this,arguments);}finally{if(on){mesh=K35.mesh;K35.mesh=null;}K35.t=null;K35.rig=null;}};}
{const _br=buildRig;buildRig=function(o){const r=_br.apply(this,arguments);
 try{if(!r||!o||o.hero||o.cls||!r.chest||K35.t==null||(typeof SET!=='undefined'&&SET.dus35===false)||r.dus35)return r;r.dus35=1;const t=K35.t;
  /* malzemeleri parçaların GERÇEK malzemelerinden seç (r.mats dokulu sürümlerle değiştirilmiş eski kopyaları tutabilir: ayrı çizim çağrısı olurdu) */
  const top=g=>{const c=new Map();let best=null,bn=0;if(g)for(const ch of g.children){if(!ch.isMesh||!ch.material||Array.isArray(ch.material)||ch.material.transparent||!ch.material.color)continue;const n=(c.get(ch.material)||0)+1;c.set(ch.material,n);if(n>bn){bn=n;best=ch.material;}}return best;};
  let dk=null;r.root.traverse(m=>{if(!dk&&m.isMesh&&m.material&&m.material.color&&!m.material.transparent&&m.material.color.getHex()===0x241a14)dk=m.material;});
  const big=g=>{let best=null,bv=0;if(g)for(const ch of g.children){if(!ch.isMesh||!ch.material||Array.isArray(ch.material)||ch.material.transparent||ch.material.isMeshBasicMaterial||!ch.material.color)continue;const gg=ch.geometry;if(!gg.boundingBox)gg.computeBoundingBox();const bb=gg.boundingBox,v=Math.abs((bb.max.x-bb.min.x)*(bb.max.y-bb.min.y)*(bb.max.z-bb.min.z)*ch.scale.x*ch.scale.y*ch.scale.z);/* birleşmiş (m6) parçalar ölçek 1: hacim geometriden */if(v>bv){bv=v;best=ch.material;}}return best;};
  /* ten: kafanın EN BÜYÜK parçası (sıklıkla seçince iki göz kutusu kazanıyordu: çene/kaş göz renginde parlıyordu) */
  const M=big(r.chest)||top(r.chest)||top(r.armL)||r.mats[0],S=o.skin!=null?(big(r.head)||M):M,D=dk||r.mats.find(m=>m.color&&m.color.getHex()===0x241a14)||M;
  if(o.rig==='hum'||o.rig==='skel')anat35(r,o,M,S,D);
  if(o.rig==='skel')K35.skel(r,o,M,S,D);else if(o.rig==='beast')K35.beast(r,o,M,S,D);else if(o.rig==='wraith')K35.wraith(r,o,M,S,D);
  const f=K35.T[t]||(o.rig==='robe'?K35.robe:null);if(f)f(r,o,M,S,D);
  /* kit parçalarını grup+malzeme başına yeniden birleştir (76_r1): çizim çağrısı piyon düzeyinde kalır */
  if(typeof mergeRig6==='function'&&SET.merge6!==false)mergeRig6(r);
  /* kalabalık klon olmasın (slop #7): boy ±%8, en/derinlik boydan bağımsız ±%10, baş ±%7 (malzemeler paylaşımlı: renk oynatılmaz) */
  const k=.92+Math.random()*.16,w=k*(.9+Math.random()*.2);r.body.scale.set(r.body.scale.x*w,r.body.scale.y*k,r.body.scale.z*w);if(r.head)r.head.scale.multiplyScalar(.93+Math.random()*.14);
 }catch(e){console.warn('dus35',e);}return r;};}
/* ikincil hareket: kanat çırpma, kuyruk, kumaş şeritleri (yalnız grup rotasyonu; mesh sabit → birleştirme bozulmaz) */
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);if(!r.dus35||!dt)return;try{const T=s.T||0,ph=r.ph||0,sp=clamp((s.spd||0)/2.4,0,1);
  if(r.wing35){const f=Math.sin(T*(7+sp*5)+ph)*.45+.15;r.wing35[0].rotation.y=.5+f;r.wing35[1].rotation.y=-.5-f;}
  if(r.tl35){r.tl35.rotation.y=Math.sin(T*3.2+ph)*.45;r.tl35.rotation.x=.9+Math.sin(T*2.1)*.12;}
  if(r.str35){for(let i=0;i<r.str35.length;i++){r.str35[i].rotation.x=-.12*sp+Math.sin(T*3.4+i*1.3)*.06+(s.hurt||0)*.2;r.str35[i].rotation.z=Math.sin(T*2.3+i)*.05;}}
 }catch(e){}};}
