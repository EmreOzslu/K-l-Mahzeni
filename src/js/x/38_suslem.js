/* ================= SÜSLEM38 · Eşya süslemeleri ×6: eşya × sınıf × 48 yükseliş yolu, nadirlikle destanlaşır (prosedürel) =================
 Her kuşanılı eşya (miğfer, zırh, eldiven, çizme, kemer, silah) kimliğinden 6 süsleme stilinden birini alır.
 Stil = sınıfın kendi 6 motifinden biri (şövalye: haç/aslan/zambak/defne/perçin/yıldız · cadı: rün/yıldız/hilal/göz/elmas/mum ·
 avcı: tüy/diş/yaprak/ok ucu/pençe/boncuk · rahip: kafatası/mum/kemik/zincir/haç/göz · arbaletçi: dişli/cıvata/perçin/zincir/fener/elmas ·
 bekçi: fener/zincir/perçin/haç/dişli/diş · rahibe: zambak/yıldız/defne/mum/çan/elmas · dansçı: kurdele/çan/hilal/elmas/tüy/yıldız).
 Yükseliş yolu seçiliyse (48 yol) yolun rengi ışıltıya, elementi vurguya geçer (ateş alevi, buz kristali, şimşek, çelik diken,
 boşluk küresi); yolun sırası vurgu sayısını ve dizilimini, ilahlık ise miğferde vurgu tacını ekler.
 Nadirlik merdiveni: 0 yalın · 1 perçin/tek motif · 2 iki motif + ek plaka · 3 üç motif + parlayan rün · 4 dört motif + altın işleme
 + taş, motifler büyür · 5 (mitik) altı motif + başın arkasında dönen hale + silahta dönen rün halkası.
 Parçalar malzeme başına birleştirilir (çelik, altın, ışıltı, taş: ≤4 çağrı/grup), heroBuild içinde fps17'den önce; hale ve
 silah halkası yalnız grup döndürür. Kapatma: SET.suslem38=false. */
const SL38={on:()=>!(typeof SET!=='undefined'&&SET.suslem38===false),m:new THREE.Matrix4(),q:new THREE.Quaternion(),e:new THREE.Euler(),v:new THREE.Vector3(),one:new THREE.Vector3(1,1,1)};
/* ---------- motifler: O={S:çelik,G:altın,L:ışıltı,J:taş}, yerel: +z öne bakar, s = boy ---------- */
const MT38={
 cross:(O,H,s)=>{O.G.push(PT(H.box,0,0,0,0,0,0,s*.25,s*1.2,s*.2),PT(H.box,0,s*.2,0,0,0,0,s*.85,s*.25,s*.2));},
 lion:(O,H,s)=>{O.G.push(PT(H.sph,0,0,s*.05,0,0,0,s*.42,s*.42,s*.3));for(let i=0;i<8;i++){const a=i/8*6.283;O.S.push(PT(H.cone,Math.cos(a)*s*.45,Math.sin(a)*s*.45,0,0,0,a-Math.PI/2,s*.12,s*.35,s*.08));}},
 fleur:(O,H,s)=>{O.G.push(PT(H.cone,0,s*.35,0,0,0,0,s*.18,s*.8,s*.12),PT(H.cone,-s*.28,s*.15,0,0,0,.7,s*.13,s*.55,s*.1),PT(H.cone,s*.28,s*.15,0,0,0,-.7,s*.13,s*.55,s*.1),PT(H.box,0,-s*.12,0,0,0,0,s*.6,s*.12,s*.12));},
 laurel:(O,H,s)=>{for(let i=0;i<5;i++)for(const sd of[-1,1]){const a=-1.1+i*.45;O.G.push(PT(H.sph,sd*Math.cos(a)*s*.5,Math.sin(a)*s*.5,0,0,0,sd*(a+.6),s*.1,s*.2,s*.05));}},
 stud:(O,H,s)=>{O.S.push(PT(H.sph,0,0,0,0,0,0,s*.3,s*.3,s*.22),PT(H.sph,-s*.5,0,0,0,0,0,s*.18,s*.18,s*.14),PT(H.sph,s*.5,0,0,0,0,0,s*.18,s*.18,s*.14));},
 star:(O,H,s)=>{O.G.push(PT(H.sph,0,0,0,0,0,0,s*.18,s*.18,s*.12));for(let i=0;i<5;i++){const a=i/5*6.283;O.G.push(PT(H.cone,Math.sin(a)*s*.32,Math.cos(a)*s*.32,0,0,0,-a,s*.12,s*.4,s*.06));}},
 rune:(O,H,s)=>{O.L.push(PT(H.torT,0,0,0,0,0,0,s*.5,s*.5,s*.5),PT(H.box,0,0,0,0,0,.4,s*.07,s*.6,s*.04),PT(H.box,0,s*.12,0,0,0,-.9,s*.06,s*.35,s*.04));},
 crescent:(O,H,s)=>{for(let i=0;i<7;i++){const a=-1.3+i*.43,k=1-Math.abs(i-3)/4;O.L.push(PT(H.sph,Math.sin(a)*s*.5,Math.cos(a)*s*.5,0,0,0,0,s*.12*k+.004,s*.12*k+.004,s*.06));}},
 eye:(O,H,s)=>{O.J.push(PT(H.sph,0,0,s*.04,0,0,0,s*.22,s*.22,s*.14));O.G.push(PT(H.torT,0,0,0,0,0,0,s*.45,s*.28,s*.5));},
 diamond:(O,H,s)=>{O.J.push(PT(H.cone,0,s*.22,0,0,0,0,s*.25,s*.45,s*.12),PT(H.cone,0,-s*.22,0,Math.PI,0,0,s*.25,s*.45,s*.12));O.G.push(PT(H.torT,0,0,0,Math.PI/2,0,0,s*.27,s*.27,s*.4));},
 candle:(O,H,s)=>{O.S.push(PT(H.cyl,0,0,0,0,0,0,s*.12,s*.6,s*.12));O.L.push(PT(H.cone,0,s*.42,0,0,0,0,s*.09,s*.25,s*.09));},
 feather:(O,H,s)=>{O.G.push(PT(H.cone,0,s*.2,0,0,0,.25,s*.22,s*1.3,s*.05));O.S.push(PT(H.cyl,0,s*.1,s*.03,0,0,.25,s*.02,s*1.2,s*.02));},
 fang:(O,H,s)=>{O.S.push(PT(H.cone,0,-s*.2,0,Math.PI,0,0,s*.16,s*.8,s*.14));},
 leaf:(O,H,s)=>{O.G.push(PT(H.sph,0,0,0,0,0,.3,s*.26,s*.55,s*.06));},
 arrow:(O,H,s)=>{O.S.push(PT(H.cone,0,s*.25,0,0,0,0,s*.25,s*.5,s*.06),PT(H.box,0,-s*.2,0,0,0,0,s*.06,s*.5,s*.05));},
 claw:(O,H,s)=>{for(let i=-1;i<=1;i++)O.S.push(PT(H.cone,i*s*.22,-s*.15,0,Math.PI,0,i*.25,s*.08,s*.6,s*.07));},
 bead:(O,H,s)=>{for(let i=0;i<5;i++)O.J.push(PT(H.sph,(i-2)*s*.22,-Math.abs(i-2)*s*.08,0,0,0,0,s*.1,s*.1,s*.1));},
 skull:(O,H,s)=>{O.S.push(PT(H.sph,0,s*.06,0,0,0,0,s*.32,s*.3,s*.26),PT(H.box,0,-s*.2,s*.02,0,0,0,s*.3,s*.14,s*.2));O.J.push(PT(H.sph,-s*.11,s*.05,s*.22,0,0,0,s*.07),PT(H.sph,s*.11,s*.05,s*.22,0,0,0,s*.07));},
 bone:(O,H,s)=>{O.S.push(PT(H.cyl,0,0,0,0,0,Math.PI/2,s*.07,s*.9,s*.07));for(const x of[-1,1])for(const y of[-1,1])O.S.push(PT(H.sph,x*s*.45,y*s*.07,0,0,0,0,s*.1));},
 chain:(O,H,s)=>{for(let i=0;i<3;i++)O.S.push(PT(H.torT,0,(i-1)*s*.28,0,0,i%2?Math.PI/2:0,0,s*.13,s*.18,s*.6));},
 gear:(O,H,s)=>{O.G.push(PT(H.cyl,0,0,0,Math.PI/2,0,0,s*.32,s*.1,s*.32));for(let i=0;i<8;i++){const a=i/8*6.283;O.G.push(PT(H.box,Math.cos(a)*s*.38,Math.sin(a)*s*.38,0,0,0,a,s*.12,s*.1,s*.09));}O.S.push(PT(H.sph,0,0,s*.05,0,0,0,s*.1));},
 lantern:(O,H,s)=>{O.G.push(PT(H.box,0,0,0,0,0,0,s*.35,s*.45,s*.35),PT(H.cone,0,s*.32,0,0,0,0,s*.25,s*.2,s*.25));O.L.push(PT(H.sph,0,0,0,0,0,0,s*.2));},
 bell:(O,H,s)=>{O.G.push(PT(H.cone,0,0,0,0,0,0,s*.3,s*.45,s*.3),PT(H.sph,0,-s*.25,0,0,0,0,s*.07));},
 ribbon:(O,H,s)=>{O.L.push(PT(H.box,-s*.15,-s*.2,0,0,0,.35,s*.12,s*.8,s*.02),PT(H.box,s*.15,-s*.2,0,0,0,-.35,s*.12,s*.8,s*.02));O.G.push(PT(H.sph,0,s*.15,0,0,0,0,s*.14));}};
const CLM38={sovalye:['cross','lion','fleur','laurel','stud','star'],cadi:['rune','star','crescent','eye','diamond','candle'],avci:['feather','fang','leaf','arrow','claw','bead'],
 rahip:['skull','candle','bone','chain','cross','eye'],arbalet:['gear','arrow','stud','chain','lantern','diamond'],bekci:['lantern','chain','stud','cross','gear','fang'],
 rahibe:['fleur','star','laurel','candle','bell','diamond'],dansci:['ribbon','bell','crescent','diamond','feather','star']};
/* yol elementi vurgusu */
const EL38={
 fire:(O,H,s)=>{for(let i=-1;i<=1;i++)O.L.push(PT(H.cone,i*s*.22,s*.25+(i?0:s*.12),0,0,0,-i*.25,s*.13,s*.55+(i?0:s*.2),s*.1));},
 cold:(O,H,s)=>{for(let i=0;i<4;i++){const a=-.7+i*.47;O.J.push(PT(H.cone,Math.sin(a)*s*.2,s*.2+Math.cos(a)*s*.15,0,0,0,-a,s*.08,s*.5+(i%2)*s*.2,s*.08));}},
 light:(O,H,s)=>{O.L.push(PT(H.box,-s*.08,s*.3,0,0,0,.6,s*.07,s*.35,s*.04),PT(H.box,s*.06,s*.05,0,0,0,-.6,s*.07,s*.35,s*.04),PT(H.box,-s*.05,-s*.2,0,0,0,.6,s*.07,s*.3,s*.04));},
 phys:(O,H,s)=>{for(let i=-1;i<=1;i++)O.S.push(PT(H.cone,i*s*.28,s*.2,0,0,0,-i*.35,s*.09,s*.5,s*.09));},
 void:(O,H,s)=>{O.J.push(PT(H.sph,0,s*.1,0,0,0,0,s*.22));O.L.push(PT(H.torT,0,s*.1,0,.5,0,0,s*.38,s*.38,s*.6));}};
function put38(dst,src,x,y,z,rx,ry,rz){const M=SL38.m;SL38.e.set(rx||0,ry||0,rz||0);SL38.q.setFromEuler(SL38.e);SL38.v.set(x,y,z);M.compose(SL38.v,SL38.q,SL38.one);
 for(const k in src)for(const p of src[k]){p.m.premultiply(M);dst[k].push(p);}}
function O38(){return{S:[],G:[],L:[],J:[]};}
/* eşya → motif listesi (anchor: [x,y,z,rx,ry,rz]) */
function deco38(dst,H,an,rar,sty,cls,yol,big){if(rar<=0)return;const set=CLM38[cls]||CLM38.sovalye,n=Math.min(an.length,rar>=5?6:rar);const s=(big||.05)*(.9+.22*rar);
 for(let i=0;i<n;i++){const a=an[i],O=O38();const name=rar===1?'stud':set[(sty+i)%6];MT38[name](O,H,s);
  if(rar>=4&&i===0){O.G.push(PT(H.torT,0,0,-s*.05,0,0,0,s*.62,s*.62,s*.35));O.J.push(PT(H.sph,0,0,s*.1,0,0,0,s*.12));}/* altın çerçeve + taş */
  put38(dst,O,a[0],a[1],a[2],a[3],a[4],a[5]);}
 if(yol&&rar>=2){const k=Math.min(an.length,1+(yol.i%3)+(rar>=4?1:0)),f=EL38[yol.el]||EL38.phys;for(let i=0;i<k;i++){const a=an[(i*2+(yol.i>=3?1:0))%an.length],O=O38();f(O,H,s*.9);put38(dst,O,a[0]+(i%2?.02:-.02),a[1]+s*.6,a[2],a[3],a[4],a[5]);}}}
function mats38(rar,yol){const key=rar+'|'+(yol?yol.c+yol.el:'');const C=SL38.MC||(SL38.MC={});if(C[key])return C[key];const gc=yol&&rar>=2?yol.c:(rar>=5?0x3dffd0:rar>=4?0xffc860:rar>=3?0xff7a20:0x8f8fff);
 const R38={S:hMat('plate',0xb8b4ac),G:hMat('plate',rar>=5?0xe8d8a0:0xd4a35a,rar>=4?{e:0x4a3000,ei:.35}:null),L:new THREE.MeshBasicMaterial({color:gc}),J:new THREE.MeshBasicMaterial({color:rar>=5?0x3dffd0:yol?yol.c:RCOL[Math.max(1,rar)]})};return C[key]=R38;}
function flush38(r,par,dst,M){for(const k of['S','G','L','J']){if(!dst[k].length)continue;const me=new THREE.Mesh(mergeParts(dst[k]),M[k]);me.userData.ol=1;me.userData.hero=1;par.add(me);}}
const AN38={
 helm:[[0,.1,.215,0,0,0],[0,.27,.02,-1.4,0,0],[-.215,.06,0,0,-1.57,0],[.215,.06,0,0,1.57,0],[0,.1,-.21,0,3.14,0],[0,.2,-.14,-.8,3.14,0]],
 chest:[[0,.42,.265,0,0,0],[0,.22,.25,0,0,0],[0,.44,-.25,0,3.14,0],[.15,.5,.23,0,.4,0],[-.15,.5,.23,0,-.4,0],[0,.22,-.24,0,3.14,0]],
 belt:[[0,.03,.225,0,0,0],[.21,.0,.07,0,1.2,0],[-.21,.0,.07,0,-1.2,0],[0,.02,-.21,0,3.14,0]]};
function anArm38(sd){return{pau:[[sd*.06,.17,0,-1.2,0,sd*-.5],[sd*.14,.08,.07,0,sd*1.1,0],[sd*.14,.08,-.07,0,sd*2,0]],glove:[[0,-.44,.085,0,0,0],[0,-.63,.06,.4,0,0],[sd*.07,-.45,0,0,sd*1.57,0]]};}
const ANL38={boot:[[0,-.42,.1,0,0,0],[0,-.3,.1,0,0,0],[0,-.58,-.08,0,3.14,0],[.08,-.45,0,0,1.57,0],[-.08,-.45,0,0,-1.57,0]]};
function sty38(it){return it?((typeof h36==='function'?h36(it.base+'|'+(it.name||'')):0)+(it.id||0)*13)%6:0;}
{const _eq=eqLook;eqLook=function(){const o=_eq();try{if(SL38.on()&&P&&P.eq){const E=P.eq,f=s=>E[s]?[E[s].rar||0,sty38(E[s])]:null;
  const p=(typeof yolG18==='function'&&yolG18())||(typeof yolA18==='function'&&yolA18());
  o.orn38={cls:P.cls,yol:p?{c:p.c,el:p.el,i:p.i,god:!!(P.yol18&&P.yol18.g>=0)}:null,helm:f('helm'),armor:f('armor'),gloves:f('gloves'),boots:f('boots'),belt:f('belt')};}}catch(e){}return o;};}
function orn38(r,o){const N=o.orn38,H=hg(),y=N.yol,c=N.cls;r.orn38=[];
 const one=(par,it,an,big)=>{if(!par||!it||it[0]<=0)return;const d=O38();deco38(d,H,an,it[0],it[1],c,y,big);flush38(r,par,d,mats38(it[0],y));};
 one(r.head,N.helm,AN38.helm,.05);one(r.chest,N.armor,AN38.chest,.06);one(r.chest,N.belt,AN38.belt,.045);
 [[r.armL,-1],[r.armR,1]].forEach(([a,sd])=>{const A=anArm38(sd);one(a,N.armor,A.pau,.05);one(a,N.gloves,A.glove,.04);});
 [r.legL,r.legR].forEach(l=>one(l,N.boots,ANL38.boot,.04));
 /* ilahlık: miğfer üstünde element tacı */
 if(y&&y.god&&r.head){const d=O38(),f=EL38[y.el]||EL38.phys;for(let i=0;i<7;i++){const a=i/7*6.283,O=O38();f(O,H,.06);put38(d,O,Math.sin(a)*.17,.26,Math.cos(a)*.17,0,a,0);}flush38(r,r.head,d,mats38(5,y));}
 /* mitik: başın arkasında dönen hale */
 const myth=[N.helm,N.armor,N.gloves,N.boots,N.belt].some(x=>x&&x[0]>=5);
 if(myth&&r.chest){const g=new THREE.Group();g.position.set(0,.98,-.2);r.chest.add(g);const d=O38(),col=y?y.c:0x3dffd0;
  d.L.push(PT(H.torT,0,0,0,0,0,0,.26,.26,.45));for(let i=0;i<12;i++){const a=i/12*6.283;d.G.push(PT(H.cone,Math.sin(a)*.3,Math.cos(a)*.3,0,0,0,-a,.018,.08,.012));}
  flush38(r,g,d,mats38(5,y));r.orn38.push(g);}}
{const _hb=heroBuild;heroBuild=function(r,o){const x=_hb.apply(this,arguments);try{if(o&&o.orn38&&SL38.on())orn38(r,o);}catch(e){console.warn('suslem38',e);}return x;};}
/* ---------- silah: kabza taşı, namlu rünleri, nadirlikle büyüyen koruma, mitikte dönen rün halkası ---------- */
function wOrn38(w,rar,sty,cls,yol){if(!w||rar<=0)return null;const H=hg(),bb=new THREE.Box3().setFromObject(w),len=Math.max(.3,bb.max.z),d=O38(),set=CLM38[cls]||CLM38.sovalye,s=.035*(1+.15*rar);
 /* kabza süsü: koruma üstünde motif */const O=O38();MT38[rar===1?'stud':set[sty%6]](O,H,s);put38(d,O,0,.05,Math.min(.22,len*.25),0,0,0);
 if(rar>=2)d.G.push(PT(H.torT,0,0,.02,0,0,0,.05,.05,.8));/* kabza bileziği */
 if(rar>=3){const n=rar>=4?5:3;for(let i=0;i<n;i++){const z=len*(.35+i*.5/n);d.L.push(PT(H.box,0,.012+(i%2?.006:-.006),z,0,0,i%2?.5:-.5,.012,.035,.03));}}/* namlu rünleri */
 if(rar>=4){d.J.push(PT(H.sph,0,0,-.04,0,0,0,.035));d.G.push(PT(H.cone,-.09,0,Math.min(.2,len*.22),0,0,1.57,.025,.1,.02),PT(H.cone,.09,0,Math.min(.2,len*.22),0,0,-1.57,.025,.1,.02));}/* kabza taşı + kanatlı koruma */
 if(yol&&rar>=3){const f=EL38[yol.el]||EL38.phys,O2=O38();f(O2,H,s*1.2);put38(d,O2,0,.03,len*.92,-1.57,0,0);}/* uçta element */
 const r0={mats:[]};flush38(r0,w,d,mats38(rar,yol));
 if(rar>=5){const g=new THREE.Group();g.position.set(0,0,len*.55);w.add(g);const d2=O38();d2.L.push(PT(H.torT,0,0,0,0,0,0,.09,.09,.5));for(let i=0;i<6;i++){const a=i/6*6.283;d2.J.push(PT(H.sph,Math.sin(a)*.09,Math.cos(a)*.09,0,0,0,0,.012));}flush38(r0,g,d2,mats38(5,yol));return g;}return null;}
{const _sw=setWeapon;setWeapon=function(r,m,col){const x=_sw.apply(this,arguments);try{if(SL38.on()&&r&&r===P.rig&&P.eq&&P.eq.weapon&&r.weapon){const it=P.eq.weapon,p=(typeof yolG18==='function'&&yolG18())||(typeof yolA18==='function'&&yolA18());
  const g=wOrn38(r.weapon,it.rar||0,sty38(it),P.cls,p?{c:p.c,el:p.el,i:p.i}:null);r.wOrn38=g;}}catch(e){console.warn('suslem38 w',e);}return x;};}
/* silah görünümü aynı nadirlikte başka silahla ve yol değişiminde de yenilensin */
{const _es=eqSig;eqSig=function(){const s=_es.apply(this,arguments);try{const E=P.eq;return s+'|o'+['weapon','gloves','boots','belt'].map(k=>E[k]?E[k].id:'').join('.');}catch(e){return s;}};}
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);if(!dt)return;if(r.orn38)for(const g of r.orn38)g.rotation.z+=dt*.6;if(r.wOrn38)r.wOrn38.rotation.z-=dt*1.8;};}
