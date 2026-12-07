/* ===== x99 · Canlı Beden: anatomik parça kütüphanesi (V6-02) + kasaba halkının bedeni (V6-03) =====
   Beden Anayasası (docs/fikir/BEDEN_ANAYASA.md) adım 1: kutu/küp/düz silindir yok. Kasaba halkı ve isimli NPC'ler 04_rig'in
   4 kafa boylu kutu kuklasıydı (kalça .62, baş .4 m: "satranç piyonu"). Burada ~7,5 kafa boylu bir beden kurulur:
   kalça eklemi .88, diz .48, omuz 1,42, çene 1,50, tepe 1,73 m (kök ölçeği her sakinde ayrıca oynar).
   - loft99: halka halka (elips + ön/arka şişkinlik + merkez kayması) gövde üreten tek çekirdek. Gövde, boyun, uzuvlar, baş,
     el, ayak, tunik eteği, pelerin, saç, sakal hep bundan çıkar. Geometriler önbellekte (anahtar = ölçü); örnek başına yeni
     geometri yok, 60 FPS kuralı: LOW 8, MID 10, HIGH 12 dilim.
   - Eklemler: kol omuz→dirsek→bilek, bacak kalça→diz→ayak bileği gerçek grup (r.elbowL/R, r.kneeL/R); animasyon dizini ve
     dirseğini büker (r.knee10 bilerek yok: o bayrak kahramanın sınıf sistemine ait).
   - Malzeme: rig'in KENDİ malzemeleri (gövde rengi, ten, koyu, göz, çizme, omuzluk, miğfer, kukuleta, pelerin). fps17 birleştirmesi
     önce çözülür (unsk17), beden kurulur, yeniden birleştirilir (sk17): çizim çağrısı malzeme sayısı kadar kalır.
   - Kimler: rig 'hum', göz rengi 0x222222 (sivil), kahraman değil. Düşmanlar V6-10'da kendi arketipleriyle.
   Kapatma: SET.bd99=false (yeni kurulanlarda). Ölçüm: python3 tools/beden.py, yakın çekim --foto. */
const BD99={G:new Map(),hint:null,n:0,err:0};
function seg99(){if(BD99.segO)return BD99.segO;return typeof LOW!=='undefined'&&LOW?8:(typeof HIGH!=='undefined'&&HIGH?12:10);}
/* uzuv/boyun dilimi: en az 8 (yakın plan); düşman bedeninde (BD99.segO) onun değeri — kalabalık bütçesi (V6-10) */
function sgL99(){return BD99.segO?BD99.segO:Math.max(8,seg99());}
function h99(a,b){const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x);}
/* halka: [y, rx, rz, cz, ön şişkinlik, arka şişkinlik, cx]; a=0 önde (+z). Kapaklar uçtaki halkanın ortasına yelpaze. */
function loft99(R,seg,o){o=o||{};const n=R.length,arc=o.arc||Math.PI*2,a0=o.a0||-arc/2,closed=arc>=6.28;
 const S=closed?seg:seg+1,pos=[],uv=[],idx=[];
 for(let i=0;i<n;i++){const[y,rx,rz,cz,f,b,cx]=R[i];for(let j=0;j<S;j++){const a=a0+arc*j/seg,s=Math.sin(a),c=Math.cos(a);
  const z=c*rz*(c>0?(f||1):(b||1));pos.push((cx||0)+s*rx,y,(cz||0)+z);uv.push(j/seg,i/(n-1));}}
 for(let i=0;i<n-1;i++)for(let j=0;j<seg;j++){const a=i*S+j,b=i*S+(j+1)%S,c=(i+1)*S+j,d=(i+1)*S+(j+1)%S;if(o.flip)idx.push(a,b,c,b,d,c);else idx.push(a,c,b,b,c,d);}
 const cap=(i,up)=>{const[y,rx,rz,cz,,,cx]=R[i];if(rx<.002&&rz<.002)return;const k=pos.length/3;pos.push(cx||0,y,cz||0);uv.push(.5,i/(n-1));
  for(let j=0;j<seg;j++){const a=i*S+j,b=i*S+(j+1)%S;if(up!==!!o.flip)idx.push(k,b,a);else idx.push(k,a,b);}};
 if(closed&&!o.open){cap(0,false);cap(n-1,true);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 g.setIndex(idx);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();return g;}
function geo99(key,mk){let g=BD99.G.get(key);if(!g){g=mk();g.dispose=function(){};BD99.G.set(key,g);BD99.n++;}return g;}
const q99=v=>Math.round(v*200)/200;
/* --- parça kütüphanesi (V6-02): ölçüler metre, kök yerel; uzuvlar eklemden aşağı (-y) uzanır --- */
const LIB99={
 /* gövde: kasık → kalça (kaba et arkada) → bel (bel çukuru öne) → kaburga → göğüs (ön şişkin) → geniş omuz → trapez → boyun */
 torso(w,belly,fem){const s=seg99()+(BD99.segO?2:4);return geo99('t'+q99(w)+'|'+q99(belly)+'|'+(fem?1:0)+'|'+s,()=>{const sh=fem?.9:1,hp=fem?1.1:1,bl=1+belly;
  return loft99([[-.09,.02,.02,0],[-.075,.1*hp,.08,-.004],[-.03,.155*hp,.11,-.01,1,1.18],[.03,.17*hp,.118,-.008,1,1.15],[.1,.158*(fem?1.02:1),.108,.004,1.02*bl,1.02],
   [.17,.142*(fem?.92:1),.098,.014,1.04*bl,.98],[.24,.152*w,.104,.012,1.05*(1+belly*.6),1],[.31,.172*w,.112,.004,1.1,1],[.38,.19*w*sh,.12,-.006,fem?1.2:1.12,1.04],
   [.45,.205*w*sh,.114,-.016,1.06,1.06],[.51,.206*w*sh,.1,-.022,1,1.08],[.555,.17*w*sh,.084,-.024],[.585,.11,.07,-.016],[.6,.074,.062,-.01],[.602,.05,.044,-.01]],s);});},
 /* boyun (ten): yakadan çene altına, hafif öne eğik; ön tarafı çene hattının içinde kalır */
 neck(){const s=sgL99();return geo99('nk|'+s,()=>loft99([[.55,.054,.05,-.014],[.6,.05,.047,-.01],[.65,.046,.044,-.004],[.7,.043,.042,.002],[.74,.04,.04,.004]],s));},
 /* uzuv: başta yuvarlak kapak (omuz başı/kalça), kas şişkinliği, eklemde boğum, uca incelme. L uzunluk, r kalınlık */
 limb(kind,L,r){const s=sgL99();return geo99('l'+kind+'|'+q99(L)+'|'+q99(r)+'|'+s,()=>{const P={
   ua:[[.07,.62,.6],[.03,.9,.9],[0,1,1],[-.12,1.08,1.06,.004,1.06],[-.38,.88,.92,.008,1.12],[-.72,.74,.78,.004],[-.92,.68,.7],[-1,.66,.66]],
   fa:[[0,.7,.68],[-.06,.76,.74],[-.22,.8,.72,.004,1.04],[-.6,.56,.52],[-.9,.44,.36],[-1,.42,.32]],
   th:[[.05,.6,.58],[0,.98,.96],[-.08,1,1,0,1,1.08],[-.35,.9,.92,.006],[-.72,.72,.74,.004],[-.9,.64,.68,.01,1.1],[-1,.6,.62,.006,1.08]],
   sh:[[.03,.8,.8],[0,.92,.94,.006,1.1],[-.1,.94,1,-.004,1,1.16],[-.3,.98,1.04,-.01,1,1.26],[-.55,.78,.82,-.006,1,1.1],[-.85,.56,.58],[-1,.52,.54]]}[kind];
  return loft99(P.map(([t,a,b,c,f,bk])=>[t*L,a*r,b*r,(c||0)*L*2,f,bk]),s);});},
 /* el: bilekten aşağı; avuç, parmak eklemleri hafif öne kıvrık, ayrı başparmak */
 hand(r,sd){const s=Math.max(6,seg99()-3);return geo99('h'+q99(r)+'|'+sd+'|'+s,()=>{const k=r/.04;
  const palm=loft99([[.01,.022*k,.017*k],[0,.026*k,.02*k],[-.03,.036*k,.019*k,.002],[-.065,.04*k,.017*k,.006],[-.1,.037*k,.015*k,.014],[-.13,.03*k,.013*k,.022],[-.15,.015*k,.009*k,.026],[-.156,.003,.003,.026]],s);
  const th=loft99([[0,.012*k,.012*k],[-.025,.013*k,.012*k,.004],[-.05,.01*k,.009*k,.012],[-.062,.002,.002,.016]],5);
  const m=new THREE.Matrix4().makeRotationZ(sd*.55).setPosition(sd*.026*k,-.022,.008);const G=mergeGeos99([palm,th],[null,m]);palm.dispose();th.dispose();return G;});},
 /* ayak: topuk, kemer, üst ayak, parmak tabanı, burun; tabanı y=0, bilek ekseni üstte (y=h) */
 foot(w,boot){const s=Math.max(6,seg99()-2);return geo99('f'+q99(w)+'|'+(boot?1:0)+'|'+s,()=>{const k=w/.05,b=boot?1.12:1;
  const g=loft99([[-.07,.004*k,.006],[-.062,.03*k*b,.03,.032],[-.04,.04*k*b,.046,.046],[0,.043*k*b,.054,.05],[.05,.047*k*b,.042,.04],[.1,.052*k*b,.028,.028],[.14,.05*k*b,.021,.021],[.17,.04*k*b,.016,.016],[.19,.016*k,.009,.012]].map(([z,hw,hh,cy])=>[z,hw,hh,cy]),s);
  /* loft y ekseninde kuruldu: (x, y=boy, z=yükseklik) → (x, z, y) */
  const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),z=p.getZ(i);p.setXYZ(i,p.getX(i),Math.max(0,z),y);}
  g.index.array.reverse();g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();return g;});},
 /* baş: elipsoit ızgara + analitik yüz (V6-02): kaş kemeri, göz çukuru, elmacık, burun, ağız, çene, ense; kulaklar birleşik.
    kabuk: 0 ten, 1 kısa saç, 2 uzun saç, 3 sakal, 4 miğfer. Kabuklar aynı yüzeyden dışa/içe itilir: başa tam oturur, havada durmaz. */
 head(fem,sh){sh=sh||0;/* düşman (BD99.headN, V6-10): kel, kalabalık, 6–10 m kamera: 14 dilim yeter (600 → 280 üçgen) */const nu=BD99.headN||((typeof LOW!=='undefined'&&LOW)?14:(typeof HIGH!=='undefined'&&HIGH)?22:18),nv=nu-4;return geo99('hd'+(fem?1:0)+'|'+sh+'|'+nu,()=>{
  const B=(x,c,w)=>Math.exp(-((x-c)/w)*((x-c)/w)),SS=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
  const pos=[],uv=[],idx=[],cols=nu+1,ON=[];
  for(let j=0;j<=nv;j++){const v=j/nv,ph=v*Math.PI-Math.PI/2;for(let i=0;i<=nu;i++){const u=i/nu,a=u*Math.PI*2;
   let X=Math.cos(ph)*Math.sin(a)*.074*(fem?.96:1),Y=Math.sin(ph)*.12+.01,Z=Math.cos(ph)*Math.cos(a)*.094;
   if(Y<-.01){const t=Math.min(1,(-.01-Y)/.11);X*=1-(fem?.46:.38)*t*t;if(Z>0)Z=Z*(1-.12*t)+.016*t;else Z*=1-.5*t;}
   if(Z<0&&Y>-.03)Z*=1+.1*B(Y,.04,.06);if(Y>.09)Y=.09+(Y-.09)*.85;
   const f=SS(.03,.075,Z);if(f>0){X*=1-.07*B(Y,0,.06)*f;
    Z+=f*(.007*B(Y,.04,.012)*B(X,0,.06)-.007*B(Y,.017,.011)*(B(X,.031,.013)+B(X,-.031,.013))+.004*B(Y,-.01,.02)*(B(X,.05,.02)+B(X,-.05,.02))
     +(fem?.017:.022)*B(X,0,.0095)*Math.pow(Math.min(1,Math.max(0,(.032-Y)/.054)),1.3)*(Y>-.024?1:B(Y,-.024,.006))-.004*B(Y,-.053,.006)*B(X,0,.026)+.006*B(Y,-.09,.016)*B(X,0,.026));}
   if(sh){const r=Math.hypot(X,Y-.01,Z)||1;let on;
    if(sh===1)on=Z<=0?Y>-.055:Y>.05-.065*(1-Z/.094);else if(sh===2)on=Z<=0?Y>-.15:Y>.046-.07*(1-Z/.094);
    else if(sh===3)on=Z>.01&&Y<-.022&&!(Y>-.066&&Y<-.04&&Math.abs(X)<.024)||(Y<-.01&&Y>-.08&&Math.abs(X)>.052&&Z>-.01);else on=Y>.03;
    ON.push(on?1:0);const d=on?(sh===4?.013:sh===3?.009:.007):-.016;X+=X/r*d;Y+=(Y-.01)/r*d;Z+=Z/r*d;if(sh===2&&on&&Z<0&&Y<-.02)Z-=.022*Math.min(1,(-.02-Y)/.1);}
   pos.push(X,Y,Z);uv.push(u,v);}}
  /* kabukta içeride kalan (hiç görünmeyecek) dörtgenler atılır: üçgen bütçesi */
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*cols+i,b=a+1,c=a+cols,d=c+1;if(sh&&!(ON[a]|ON[b]|ON[c]|ON[d]))continue;idx.push(a,b,c,b,d,c);}
  let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  if(!sh){const ear=loft99([[.022,.004,.007],[.012,.009,.017],[-.008,.009,.017],[-.024,.004,.008]],6);const T=new THREE.Matrix4();
   const G=mergeGeos99([g,ear,ear],[null,T.clone().makeTranslation(-.071,.004,-.006),T.clone().makeTranslation(.071,.004,-.006)]);g.dispose();ear.dispose();g=G;}
  g.computeBoundingBox();g.computeBoundingSphere();return g;});},
 /* tunik/elbise eteği: kemerden aşağı, etekte açılır; len: kemerden etek ucuna */
 skirt(w,len,fl){const s=seg99()+2;return geo99('sk'+q99(w)+'|'+q99(len)+'|'+q99(fl)+'|'+s,()=>loft99([[0,.168*w,.114,.006],[-len*.25,.18*w+fl*.2,.126+fl*.15,.004],[-len*.6,.19*w+fl*.6,.136+fl*.45,0],[-len,.2*w+fl,.148+fl*.8,-.004],[-len-.012,.198*w+fl,.146+fl*.8,-.004]],s,{open:1}));},
 /* pelerin: omuzdan aşağı, sırtta açık yay, etekte geniş; çift yüzlü malzemeyle çizilir */
 cape(len){const s=seg99()+2;return geo99('cp'+q99(len)+'|'+s,()=>loft99([[0,.2,.1,-.02],[-.06,.23,.12,-.03],[-len*.4,.25,.15,-.06],[-len*.8,.28,.18,-.08],[-len,.3,.2,-.09]],s,{arc:Math.PI*1.3,a0:Math.PI-Math.PI*.65,open:1}));},
 /* kemer: bele oturan bant (tokası ayrı küçük parça) */
 /* iki kemikli pelerin: üst yarı (omuz → %45) ve alt yarı ayrı gruplarda salınır (V6-06); alt yarı kendi menteşesinde (z −.0625) başlar */
 cape2(len){const s=seg99()+2,sp=-len*.45,cz=-.0625;return [geo99('cpa'+q99(len)+'|'+s,()=>loft99([[0,.2,.1,-.02],[-.06,.23,.12,-.03],[-len*.4,.25,.15,-.06],[sp,.254,.154,cz]],s,{arc:Math.PI*1.3,a0:Math.PI-Math.PI*.65,open:1})),
  geo99('cpb'+q99(len)+'|'+s,()=>loft99([[0,.254,.154,0],[-len*.8-sp,.28,.18,-.08-cz],[-len-sp,.3,.2,-.09-cz]],s,{arc:Math.PI*1.3,a0:Math.PI-Math.PI*.65,open:1}))];},
 belt(w){const s=seg99()+2;return geo99('bt'+q99(w)+'|'+s,()=>loft99([[.03,.166*w,.116,.008],[0,.17*w,.12,.008],[-.03,.168*w,.118,.008]],s,{open:1}));},
 kukuleta(){const s=seg99()+2;return geo99('kk|'+s,()=>loft99([[-.15,.11,.1,-.02],[-.1,.104,.12,-.01,.6,1.15],[-.04,.096,.124,-.008,.55,1.18],[.03,.094,.122,-.01,.6,1.16],[.09,.086,.112,-.018,.8,1.12],[.13,.06,.082,-.024],[.15,.02,.03,-.03],[.155,.002,.002,-.03]],s,{open:1}));}
};
/* indeksli parçaları tek indekssiz geometride birleştirir (mergeGeos6 ile aynı öznitelikler) */
function mergeGeos99(gs,ms){const L=gs.map((g,i)=>{const x=g.index?g.toNonIndexed():g.clone();if(ms[i])x.applyMatrix4(ms[i]);return x;});let n=0;for(const x of L)n+=x.attributes.position.count;
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);let o=0;for(const x of L){const c=x.attributes.position.count;pos.set(x.attributes.position.array,o*3);nor.set(x.attributes.normal.array,o*3);if(x.attributes.uv)uv.set(x.attributes.uv.array,o*2);o+=c;x.dispose();}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));G.computeBoundingBox();G.computeBoundingSphere();return G;}
function part99(g,m,par,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.userData.b99=1;par.add(o);return o;}
/* --- kasaba bedeni (V6-03) --- */
function civ99(o){return !!(o&&o.rig==='hum'&&!o.hero&&(o.eye===0x222222||o.eye===0xe8e0ff&&o.hood!=null)&&!(typeof SET!=='undefined'&&SET.bd99===false));}
function mat99(r,pred){for(const m of (r.pm99||[]))if(m&&pred(m))return m;for(const m of r.mats)if(m&&pred(m))return m;return null;}
function body99(r,o){
 const hint=BD99.hint||{},k=hint.k!=null?hint.k:Math.floor(h99((o.col||0)%997,(o.skin||0)%991)*97),fem=hint.g==='f'||(hint.g==null&&k%3===1);
 /* V6-10: düşman arketipi oranları (o.ark10: w gövde, belly, arm/armR kol boy/kalınlık, leg/legR bacak, head, neck, hz, long, len) */const A=o.ark10||null;
 const w=(A?A.w:1)*(fem?.92:1)*(.94+h99(k,3)*.16),belly=A&&A.belly!=null?A.belly:(!fem&&k%4===0?.06+h99(k,5)*.08:0),LL=A?A.leg:1;
 /* eski beden TAMAMEN sökülür (04_rig kutuları, sonraki modüllerin pahlı kopyaları, küre kafa/şapka); kalanlar: silah ve elde tutulanlar,
    muska, yay, gölge diski. Omuzluk, miğfer, kukuleta, pelerin, taç tanımdan (o) yeniden kurulur. */
 const keep=new Set();const kp=x=>{if(x)x.traverse(y=>keep.add(y));};kp(r.weapon);kp(r.handL);kp(r.handR);
 const old=[];r.root.traverse(m=>{if(!m.isMesh||keep.has(m)||m.userData.b99||m.material===blobMat||m.parent===r.root)return;if(m.geometry===RG.oct||m.geometry===RG.bow)return;old.push(m);});
 /* malzemeler parçaların GERÇEK malzemelerinden, renge göre (r.mats dokulu kopyalarla değiştirilmiş olabilir: ayrı çizim çağrısı olurdu) */
 r.pm99=[...new Set(old.map(m=>m.material).filter(m=>m&&!Array.isArray(m)&&m.color))];
 const byC=(c,ex)=>c==null?null:(r.pm99.find(m=>m.color.getHex()===c&&(!ex||ex(m)))||null);
 const M=byC(o.col,m=>!m.isMeshBasicMaterial&&m.side!==THREE.DoubleSide)||byC(o.col)||r.mats[0];
 const S=o.skin!=null?(byC(o.skin,m=>!m.isMeshBasicMaterial)||M):M;
 const D=byC(0x241a14,m=>!m.isMeshBasicMaterial)||mat99(r,m=>m.color&&m.color.getHex()===0x241a14)||M;
 const E=byC(o.eye,m=>m.isMeshBasicMaterial)||r.eye;
 const amu=r.chest.children.filter(c=>c.isMesh&&c.geometry===RG.oct);
 const helm=mat99(r,m=>o.helm!=null&&m.color&&m.color.getHex()===o.helm&&m!==M),hood=mat99(r,m=>o.hood!=null&&m.color&&m.color.getHex()===o.hood&&m.side===THREE.DoubleSide),
  cloak=mat99(r,m=>o.cloak!=null&&m.color&&m.color.getHex()===o.cloak&&m.side===THREE.DoubleSide),pads=mat99(r,m=>o.pads!=null&&m.color&&m.color.getHex()===o.pads&&m!==M&&m!==helm),
  boots=o.boots!=null?mat99(r,m=>m.color&&m.color.getHex()===o.boots):null;
 for(const m of old)if(m.parent)m.parent.remove(m);
 /* iskelet: kalça .88, omuz eklemi göğüs-yerel .54, baş .73 */
 const hy=.08+.8*LL;r.base.hipY=hy;r.hips.position.y=hy;r.b99=1;r.bd99={k,fem,w,kind:hint.kind||null,job:hint.job||null,M,S,D};
 const sx=.19*w*(fem?.92:1);r.armL.position.set(-sx,.535,0);r.armR.position.set(sx,.535,0);r.armL.rotation.z=.06;r.armR.rotation.z=-.06;
 r.head.position.set(0,.735+(A&&A.neck||0),.01+(A&&A.hz||0));if(A&&A.head)r.head.scale.setScalar(A.head);for(const a of amu){a.position.set(0,.43,.14*(1.1)*1);a.scale.setScalar(.03);}
 part99(LIB99.torso(w,belly,fem),A&&A.bareT?S:M,r.chest);
 /* kemer + toka */
 const bm=mat99(r,m=>o.beltC!=null&&m.color&&m.color.getHex()===o.beltC)||D;part99(LIB99.belt(w),bm,r.chest,0,.115,0);
 /* tunik/elbise: kadınlarda ve cübbelilerde uzun, işçide kısa; bekçide zırh eteği */
 const long=A&&A.long!=null?!!A.long:(fem||o.hood!=null&&k%2===0),len=A&&A.len?A.len:(long?.66*(A?LL:1):(hint.kind==='guard'||o.helm!=null?.34:.3));
 /* etek kendi menteşesinde (V6-06: yürüyüşte geriden gelir, dönüşte savrulur) */const skG=new THREE.Group();skG.position.set(0,.1,0);r.hips.add(skG);r.skirt99=skG;skG.userData.long99=long?1:0;
 part99(LIB99.skirt(w*(fem?1.06:1),len,long?.07:.035),long?M:(o.helm!=null?(pads||M):M),skG).userData.cl99=1;
 /* baş: kafatası, burun, kulak; gözler kaş kemerinin altında; saç/sakal koyu malzemeyle */
 part99(LIB99.head(fem),S,r.head);part99(LIB99.neck(),S,r.chest);
 const eyeG=geo99('ey',()=>loft99([[.007,.002,.002],[.004,.011,.006],[-.004,.011,.006],[-.007,.002,.002]],6));
 /* gözler kendi grubunda: fps17 ikisini o gruba bağlı tek ağa birleştirir (1 çağrı); grup ölçeklenince göz kırpar (V6-05) */const eg=new THREE.Group();eg.position.set(0,.017,.082);r.head.add(eg);r.eyes99=eg;r.eyeM99=E;part99(eyeG,E,eg,-.031,0,0);part99(eyeG,E,eg,.031,0,0);
 const capped=o.helm!=null||o.hood!=null||o.crown;
 if(!capped&&!(A&&A.bald)&&(fem||k%5!==0))part99(LIB99.head(fem,fem?2:1),D,r.head);/* kadınlar her zaman saçlı; erkeklerde %20 kel */
 if(!fem&&k%3===0&&o.helm==null&&!(A&&A.bald))part99(LIB99.head(fem,3),D,r.head);
 if(o.hood!=null)part99(LIB99.kukuleta(),hood||M,r.head,0,-.005,0);
 if(o.helm!=null){const hm=helm||M;part99(LIB99.head(fem,4),hm,r.head);const n=geo99('hn',()=>loft99([[.03,.006,.004],[-.035,.007,.005],[-.05,.003,.003]],5));part99(n,hm,r.head,0,.035,.112);}
 if(o.crown){const cm=mat99(r,m=>m.color&&m.color.getHex()===0xd4a030);if(cm)part99(geo99('cr|'+seg99(),()=>loft99([[.0,.084,.104,-.008],[.03,.088,.108,-.008]],seg99()+2,{open:1})),cm,r.head,0,.1,0);}
 if(o.cloak!=null){/* pelerin: iki kemikli yay zinciri (omuz menteşesi + orta menteşe) */const cm=cloak||M,CL=.98,[ga,gb]=LIB99.cape2(CL);const c1=new THREE.Group();c1.position.set(0,.56,-.01);r.chest.add(c1);part99(ga,cm,c1).userData.cl99=1;
  const c2=new THREE.Group();c2.position.set(0,-CL*.45,-.0625);c1.add(c2);part99(gb,cm,c2).userData.cl99=1;r.cape99=[c1,c2];}
 if(o.pads!=null){/* omuzluk: omuz başını saran kavisli plaka (dışa açık yay), iki kat */const pm=pads||M,g=geo99('pd|'+seg99(),()=>loft99([[.045,.02,.02],[.03,.06,.058],[0,.074,.07],[-.05,.078,.074],[-.085,.074,.07]],sgL99(),{arc:Math.PI*1.35,a0:Math.PI/2-Math.PI*.675,open:1}));
  const L=part99(g,pm,r.armL,0,.0,0);L.rotation.y=Math.PI;part99(g,pm,r.armR,0,.0,0);}
 /* kollar: omuz → dirsek (.29) → bilek (.25) → el */
 const ua=.29*(A?A.arm:1),fa=.25*(A?A.arm:1),ar=.058*w*(fem?.88:1)*(A?A.armR:1);
 const UM=A&&A.bare?S:M,LM=A&&A.bare?S:D;const arm=(A,sd)=>{part99(LIB99.limb('ua',ua,ar),UM,A);let E2=r[sd<0?'elbowL':'elbowR'];if(!E2){E2=new THREE.Group();A.add(E2);r[sd<0?'elbowL':'elbowR']=E2;}E2.position.set(0,-ua,0);
  part99(LIB99.limb('fa',fa,ar*.82),o.gloves!=null?(mat99(r,m=>m.color&&m.color.getHex()===o.gloves)||S):(o.helm!=null?M:S),E2);
  const H=r[sd<0?'handL':'handR'];if(H&&H.parent!==E2){H.parent.remove(H);E2.add(H);}if(H){H.position.set(0,-fa-.06,0);part99(LIB99.hand(ar*.68,sd),S,E2,0,-fa,0);}return E2;};
 arm(r.armL,-1);arm(r.armR,1);r.forearmL=r.elbowL;r.forearmR=r.elbowR;r.upperArmL=r.armL;r.upperArmR=r.armR;
 /* bacaklar: kalça eklemi → diz (.4) → ayak bileği (.4) → taban (.08) */
 const th=.4*LL,sh=.4*LL,lr=.096*(fem?.96:1)*(.96+w*.04)*(A?A.legR:1);
 const leg=(Lg,sd)=>{if(!Lg)return;Lg.position.set(sd*.092*w,0,0);part99(LIB99.limb('th',th,lr),LM,Lg);let K=r[sd<0?'kneeL':'kneeR'];if(!K){K=new THREE.Group();Lg.add(K);r[sd<0?'kneeL':'kneeR']=K;}K.position.set(0,-th,0);
  part99(LIB99.limb('sh',sh,lr*.62),boots||LM,K);part99(LIB99.foot(.05*(fem?.9:1),!!boots),boots||LM,K,0,-sh-.08,0);};
 if(!r.legL&&(o.rig==='hum'||A)){r.legL=new THREE.Group();r.hips.add(r.legL);r.legR=new THREE.Group();r.hips.add(r.legR);}
 leg(r.legL,-1);leg(r.legR,1);r.thighL=r.legL;r.thighR=r.legR;r.shinL=r.kneeL;r.shinR=r.kneeR;r.pelvis=r.hips;r.waist=r.chest;
 r.dus35=1;/* 40_dyz (eski kutu yükseltmesi) bu bedene dokunmasın */
 return r;}
/* fps17'nin birleştirmesi buildRig'in içinde yapılır: çöz → beden kur → yeniden birleştir */
{const _br=buildRig;buildRig=function(o){const r=_br.apply(this,arguments);try{if(r&&civ99(o)&&r.chest&&r.head&&!r.b99){const sk=!!r.sk17;if(sk&&typeof unsk17==='function')unsk17(r);
  body99(r,o);r.root.updateMatrixWorld(true);if(typeof sk17==='function'){r.sk17=null;sk17(r);if(typeof warmRig17==='function'&&MODE==='play')warmRig17(r);}}}catch(e){if(!BD99.err++)console.warn('beden99',e);}return r;};}
/* kale halkı: kimin kurulduğunu (cinsiyet, iş, tohum) bedene bildir; grup birleştirmesi (merge29) yeni bedeni bozmasın (fps17 zaten birleştirir) */
if(typeof rig29==='function'){const _r=rig29;rig29=function(o){BD99.hint=o?{k:o.k,g:o.g,kind:o.kind,job:o.job}:null;try{return _r.apply(this,arguments);}finally{BD99.hint=null;}};}
if(typeof merge29==='function'){const _m=merge29;merge29=function(g){if(g&&g.children&&g.children.some(c=>c.userData&&c.userData.b99))return;return _m.apply(this,arguments);};}
/* yürürken diz ve dirsek bükülür (bacak öne giderken diz kırılır); duruşta hafif kırık dirsek. Kare başına tahsis yok */
{const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);if(r&&r.b99&&r.kneeL&&r.kneeR){const a=Math.min(1,Math.max(0,(s&&s.spd||0)/2.4)),ph=r.ph||0;
  const kl=Math.max(0,Math.sin(ph+1.2))*.75*a+.04,kr=Math.max(0,Math.sin(ph+Math.PI+1.2))*.75*a+.04;r.kneeL.rotation.x=kl;r.kneeR.rotation.x=kr;
  if(r.elbowL&&r.elbowR&&!(s&&s.act)){r.elbowL.rotation.x=-(.16+Math.max(0,-r.armL.rotation.x)*.35);r.elbowR.rotation.x=-(.16+Math.max(0,-r.armR.rotation.x)*.35);}}return res;};}
/* açılışta (bu modül yüklenmeden) kurulmuş kasaba iskeletleri: tanımı parçalarından çıkarıp aynı bedeni kur */
function spec99(r){const o={rig:'hum',eye:0x222222};const hx=m=>m&&m.color?m.color.getHex():null;if(!r.chest||!r.head)return null;
 const cnt=new Map();for(const c of r.chest.children)if(c.isMesh&&c.material&&c.material.color&&!c.material.isMeshBasicMaterial&&c.material.side!==THREE.DoubleSide&&hx(c.material)!==0x241a14)cnt.set(c.material,(cnt.get(c.material)||0)+(c.geometry===RG.torso?9:1));
 let best=null,bn=0;for(const[m,n]of cnt)if(n>bn){bn=n;best=m;}if(!best)return null;o.col=hx(best);
 for(const c of r.head.children){if(!c.isMesh||!c.material||c.material.isMeshBasicMaterial)continue;const m=c.material;
  if(m.side===THREE.DoubleSide)o.hood=hx(m);else if(c.scale.x>=.195&&(m.metalness||0)>.3)o.helm=hx(m);else if(c.geometry===RG.cyl)o.crown=1;else if(o.skin==null&&Math.abs(c.position.y)<.01)o.skin=hx(m);}
 for(const c of r.chest.children){if(!c.isMesh)continue;if(c.geometry===RG.coneO)o.cloak=hx(c.material);else if(c.geometry===RG.sph&&c.position.y>.5)o.pads=hx(c.material);}
 return o;}
function retro99(r){if(!r||r.b99||!r.head||!r.chest||r.hero||r.gm)return 0;if(!r.head.children.some(c=>c.isMesh&&c.material&&c.material.isMeshBasicMaterial&&c.material.color&&(c.material.color.getHex()===0x222222||c.material.color.getHex()===0xe8e0ff)))return 0;
 const o=spec99(r);if(!o)return 0;try{if(r.sk17&&typeof unsk17==='function')unsk17(r);body99(r,o);r.root.updateMatrixWorld(true);if(typeof sk17==='function'){r.sk17=null;sk17(r);}return 1;}catch(e){if(!BD99.err++)console.warn('beden99 retro',e);return 0;}}
function retroZ99(z){let n=0;if(!z)return 0;for(const a of (z.anim||[])){const r=a&&(a.r||a.rig);n+=retro99(r);}
 if(z===TOWN&&typeof TL10!=='undefined'){for(const o of TL10.act)if(o.rig)n+=retro99(o.rig);for(const k in (TL10.qg||{}))n+=retro99(TL10.qg[k].rig);}return n;}
try{if(typeof TOWN!=='undefined'&&TOWN)BD99.retro=retroZ99(TOWN);}catch(e){console.warn('beden99 açılış',e);}
/* --- V6-15 · uzak LOD: göz (tek başına bir çizim çağrısı) 14 m ötede kapanır; 30 m ötede beden hiç çizilmez (kalabalık sistemleri
   kendi görünürlüğünü yönetiyorsa ona dokunulmaz: yalnız göz ve bizim gizlediğimiz kök). Yarım saniyede bir, en çok 64 iskelet; kare başına tahsis yok --- */
const LOD99={t:0,v:new THREE.Vector3()};
function eyeSk99(r){if(r.eyeSk99!==undefined)return r.eyeSk99;let e=null;const m=r.eyeM99;if(m&&r.sk17)for(const s of r.sk17)if(s.material===m)e=s;if(r.sk17)r.eyeSk99=e;return e;}
/* LOD99.off: ölçüm/fotoğraf araçları (tools/beden.py) LOD'u kapatır; gizlenmiş bedenler geri açılır */
XTICK.push(dt=>{if((LOD99.t-=dt)>0)return;LOD99.t=.5;if(typeof FPS17==='undefined'||!P)return;const L=FPS17.rigs;let n=0;
 if(LOD99.off){for(const r of L)if(r&&r.lod99){r.root.visible=true;r.lod99=0;}return;}
 for(let i=0;i<L.length&&n<64;i++){const r=L[i];if(!r||!r.b99)continue;n++;r.root.getWorldPosition(LOD99.v);const d=Math.hypot(LOD99.v.x-P.x,LOD99.v.z-P.z);
  const e=eyeSk99(r);if(e)e.visible=d<14;const far=d>30;if(far&&r.root.visible){r.root.visible=false;r.lod99=1;}else if(!far&&r.lod99){r.root.visible=true;r.lod99=0;}}});
