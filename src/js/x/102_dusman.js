/* ================= V6-10 · Düşman morfolojisi: üç arketip beden (Anayasa adım 5) =================
   Sorun: 'hum' ve 'robe' düşmanları aynı kutu gövdenin renk/ölçek kopyasıydı (zombi = iblis = dev, yalnız renk ve büyüklük farkı).
   Çözüm: her tür bir ARKETİPE bağlı; V6 anatomisi (99_beden body99) arketip oranlarıyla kurulur, türün kendi imza parçaları eklenir.
     ağır/kambur  (AGIR):  geniş omuz, göbek, kalın kısa bacak, uzun kalın kol, küçük baş öne-aşağı, kambur sırt.
                           Vuruş: uzun hazırlık (geri yaslanır, kollar başın üstünde, çöker) → ağır iniş (öne devrilir) → yavaş toparlanma.
     çevik/eğik   (CEVIK): dar bel, uzun ince bacak, ince uzun kol, öne eğik gövde, dizler hep kırık (sinsi çömelme).
                           Vuruş: kısa hazırlık (çömelip burulur, kollar geride) → atılma (gövde öne fırlar) → geri sekme.
     menzilli/dengeli (DENGE): dik, dengeli oran, cüppe yere kadar. Büyü/atış: geri yaslanıp kolları açar → itme → geri adım.
   Pozların vuruş anı oyunun hasar anıyla (e.hitAt, öntanımlı 0,55) çakışır: okunan an = hasar anı.
   Bütçe (BEDEN_ANAYASA, düşman ≤ 8 çç, ≤ 3000 üçgen): düşman bedeni 6 dilimle kurulur (düşükte 5), parçalar bedenin kendi malzemelerini kullanır
   (fps17 malzeme başına tek ağa birleştirir); yalnız kelp/yosun ve kanat çift yüzlü ortak malzeme. Ayak oturtma (V6-09) düşmanda kapalı. */
const AR10={t:null,err:0,hold:0,
 /* arketip temel oranları */
 A:{agir:{bald:1,len:.2,w:1.3,belly:.1,arm:1.12,armR:1.28,leg:.86,legR:1.24,head:.86,neck:-.04,hz:.05,hunch:.38,crouch:.06},
    cevik:{bald:1,len:.15,w:.86,belly:0,arm:1.14,armR:.8,leg:1.08,legR:.8,head:.94,neck:-.01,hz:.04,hunch:.24,crouch:.3},
    denge:{bald:1,w:.96,belly:0,arm:1,armR:.92,leg:1.02,legR:.9,head:1,neck:0,hz:0,hunch:-.02,crouch:0,long:1}},
 /* tür → arketip + imza (x: imza listesi, o: oran düzeltmesi) */
 T:{zombie:{a:'agir',o:{bare:1,w:1.02,belly:0,armR:1,len:.12},x:['rag','rib'],g:'m'},
    brute:{a:'agir',o:{bare:1,w:1.5,head:.76,armR:1.5,belly:.14,len:.26},x:['spike','strap'],g:'m'},
    smelter:{a:'agir',o:{w:1.38},x:['apron','mask'],g:'m'},
    bomber:{a:'agir',o:{bare:1,belly:.1,w:1.2,head:.8,gut:1.25},x:['gut','pus'],g:'m'},
    leech:{a:'agir',o:{bare:1,belly:.08,head:.8,arm:1.05,gut:1},x:['gut','pus','slime'],g:'m'},
    drowned:{a:'agir',o:{bare:1,w:1.12,belly:.04},x:['kelp','barn'],g:'m'},
    spore:{a:'agir',o:{bare:1,w:1.14,belly:.06,gut:.85},x:['gut','sacs','pus'],g:'m'},
    fiend:{a:'cevik',o:{bare:1,bareT:1,},x:['horn','tail','claw'],g:'m'},
    imp:{a:'cevik',o:{bare:1,bareT:1,head:1.32,leg:.82,arm:1.02},x:['horn','tail','claw','ear'],g:'m'},
    ghoul:{a:'cevik',o:{bare:1,bareT:1,w:.8,arm:1.3,hunch:.5,crouch:.42},x:['claw','rib'],g:'m'},
    flagell:{a:'cevik',o:{bare:1,bareT:1,w:.92},x:['hood','strap','spike'],g:'m'},
    caster:{a:'denge',o:{},x:['hood','bone'],g:'m'},
    shade:{a:'denge',o:{w:.9},x:['veil'],g:'m'},
    necro:{a:'denge',o:{hunch:.1},x:['hood','skulls'],g:'m'},
    cultist:{a:'denge',o:{},x:['hood','strap'],g:'m'},
    inquis:{a:'denge',o:{w:1.04},x:['chain'],g:'m'},
    angel:{a:'denge',o:{leg:1.12,w:1.08,long:0,len:.42},x:['wings'],g:'m'}}};
function arkOf10(t){const T=AR10.T[t];if(!T)return null;const B=AR10.A[T.a];return Object.assign({},B,T.o,{arch:T.a});}
/* --- imza parçaları (kemik-yerel, ölçeksiz; malzemeler bedenin kendi malzemeleri) --- */
function hornG10(sd){return geo99('e-horn'+sd,()=>loft99([[0,.024,.024,0,1,1,0],[.05,.019,.019,0,1,1,sd*.014],[.1,.012,.012,.01,1,1,sd*.036],[.14,.003,.003,.03,1,1,sd*.062]],5));}
function feat10(r,x,o,B){const{M,S,D}=B,E=r.eyeM99||r.eye,met=typeof metal99==='function'?metal99():D;
 const hornM=r.pm99&&r.pm99.find(m=>m.color&&m.color.getHex()===0x2a1a10)||D;
 const P=(g,m,par,p,rot)=>{const q=part99(g,m,par,p[0],p[1],p[2]);if(rot)q.rotation.set(rot[0],rot[1],rot[2]);q.userData.acc=1;q.userData.sock=1;q.userData.noOl=1;return q;};
 const dbl=(id,col)=>pmat99('e10'+id,'k',col,{side:THREE.DoubleSide});
 for(const f of x){
  if(f==='horn'){P(hornG10(1),hornM,r.head,[.055,.07,-.005],[0,0,-.35]);P(hornG10(-1),hornM,r.head,[-.055,.07,-.005],[0,0,.35]);}
  else if(f==='ear'){const g=geo99('e-ear',()=>loft99([[0,.018,.006],[.06,.01,.004],[.09,.002,.002]],4));P(g,S,r.head,[.085,.0,-.01],[0,0,-1.25]);P(g,S,r.head,[-.085,.0,-.01],[0,0,1.25]);}
  else if(f==='tail'){P(PG99.tube('e-tail',[[0,.02,-.08],[0,-.08,-.2],[0,-.3,-.27],[.06,-.5,-.2],[.12,-.56,-.08]],.018,10,4),S,r.hips,[0,0,0]);}
  else if(f==='claw'){const g=PG99.cone('e-claw',.009,.07,4);for(const H of [r.handL,r.handR])if(H)for(let i=-1;i<=1;i++)P(g,hornM,H,[i*.018,-.02,.02],[Math.PI-.5,0,i*.15]);}
  else if(f==='rib'){const g=geo99('e-rib',()=>loft99([[.006,.003,.003],[0,.11,.085,.02],[-.006,.003,.003]],7,{arc:Math.PI*.9,a0:-Math.PI*.45,open:1}));for(let i=0;i<3;i++)P(g,S,r.chest,[0,.42-i*.06,.008],[.1,0,0]);}
  else if(f==='rag'){const g=PG99.strip('e-rag',.07,.26,3);const m=dbl('rag'+M.color.getHex(),M.color.getHex());for(let i=0;i<5;i++){const a=-1+i*.5;P(g,m,r.chest,[Math.sin(a)*.17*B.w,.06,Math.cos(a)*.13],[.1,a,0]);}}
  else if(f==='spike'){const g=PG99.cone('e-spk',.022,.09,5);for(const sd of[-1,1])for(let i=0;i<3;i++)P(g,met,r.chest,[sd*(.16+i*.035)*B.w,.56-i*.02,-.03+i*.01],[0,0,-sd*(.5+i*.25)]);}
  else if(f==='strap'){P(PG99.tube('e-str'+q99(B.w),[[-.17*B.w,.55,.06],[-.05,.38,.14],[.08,.22,.13],[.17*B.w,.12,.06]],.014,8,4),D,r.chest,[0,0,0]);}
  else if(f==='apron'){P(geo99('e-apr'+q99(B.w),()=>loft99([[.38,.13*B.w,.12,.01],[.1,.17*B.w,.15,.02],[-.32,.19*B.w,.16,.04]],6,{arc:Math.PI*.85,a0:-Math.PI*.425,open:1})),D,r.chest,[0,0,0]);}
  else if(f==='mask'){P(geo99('e-msk',()=>loft99([[.05,.085,.098,-.004],[-.04,.09,.104,-.004]],6,{arc:Math.PI*.9,a0:-Math.PI*.45,open:1})),met,r.head,[0,0,0]);
   P(geo99('e-mskE',()=>loft99([[.004,.035,.003],[-.004,.035,.003]],4)),E,r.head,[0,.015,.106]);}
  else if(f==='gut'){/* şişkin karın: göbeğin önünde basık elipsoit, bedenin kendi kumaşı */const G=B.gut||1;const q=P(PG99.ball('e-gut',.2,6),M,r.chest,[0,.2,.07+.03*G]);q.scale.set(1.05*B.w*G,1.0*G,.9*G);}
  else if(f==='pus'){const g=PG99.ball('e-pus3',.028,3);const L=[[.1,.3,.13],[-.08,.2,.16],[.02,.12,.18],[-.13,.38,.08],[.14,.16,.1]],gz=B.gut?.1*B.gut:0;for(const p of L)P(g,E,r.chest,[p[0]*B.w*(1+gz),p[1],p[2]+B.belly*.6+gz*1.1]);}
  else if(f==='slime'){const g=PG99.cone('e-slm',.016,.12,4);for(const p of[[.08,.12],[-.05,.05],[.12,.02]])P(g,S,r.chest,[p[0]*B.w,p[1],.17+B.belly*.6],[Math.PI,0,0]);}
  else if(f==='sacs'){const g=PG99.ball('e-sac4',.085,4),g2=PG99.ball('e-sac24',.06,4);P(g,M,r.chest,[.07,.45,-.17]);P(g2,M,r.chest,[-.09,.36,-.16]);P(g2,M,r.head,[.05,.08,-.04]);
   const sp=PG99.ball('e-spt',.016,3);for(const p of[[.1,.5,-.24],[-.12,.4,-.21],[.02,.36,-.24]])P(sp,E,r.chest,p);}
  else if(f==='kelp'){const g=PG99.strip('e-klp',.05,.4,4);const m=dbl('klp',0x2a4a30);for(const p of[[.16,.55,.02,.2],[-.15,.56,-.04,-.2],[.05,.58,-.12,.4]])P(g,m,r.chest,[p[0]*B.w,p[1],p[2]],[.15,p[3],0]);P(PG99.strip('e-klh',.04,.26,3),m,r.head,[.04,.07,-.05],[.3,.4,0]);}
  else if(f==='barn'){const g=PG99.ball('e-brn',.02,3);for(const p of[[.12,.48,.1],[.16,.4,.04],[-.1,.3,.13],[.0,.52,-.12]])P(g,S,r.chest,[p[0]*B.w,p[1],p[2]]);}
  else if(f==='hood'){P(LIB99.kukuleta(),M,r.head,[0,-.005,0]);}
  else if(f==='veil'){P(geo99('e-veil',()=>loft99([[0,.11,.12,0],[-.14,.12,.13,.01]],6,{arc:Math.PI*.8,a0:-Math.PI*.4,open:1})),M,r.head,[0,.0,.0]);}
  else if(f==='bone'){const g=PG99.cone('e-bsp',.02,.11,4);for(const sd of[-1,1])for(let i=0;i<2;i++)P(g,S,r.chest,[sd*(.15+i*.04)*B.w,.56,-.02-i*.03],[-.2,0,-sd*(.35+i*.3)]);}
  else if(f==='skulls'){const g=PG99.skull('e-skl',.045);for(let i=0;i<3;i++){const a=-.9+i*.9;P(g,S,r.chest,[Math.sin(a)*.18*B.w,.06,Math.cos(a)*.13+.01]);}}
  else if(f==='chain'){P(PG99.chain('e-chn'+q99(B.w),[[-.17*B.w,.55,.07],[0,.36,.15],[.17*B.w,.55,.07]],.014),met,r.chest,[0,0,0]);}
  else if(f==='wings'){const g=PG99.strip('e-wng',.11,.78,4);const m=dbl('wng',0x17121a);for(const sd of[-1,1])for(let i=0;i<4;i++)P(g,m,r.chest,[sd*.07,.56-i*.02,-.13],[-.25-i*.12,sd*(.5+i*.08),sd*(.55+i*.32)]);}
 }}
/* 547 · İlk iki Mahzen: mevcut deri/kumaş siluetini doğuşta şekillendir.
   Orijinal rig ve birleştirme aynen yürür; oyun RNG'si ve çizim sayısı değişmez. */
const SHAPE547=new WeakMap();
let seed547=0x54700;
function earlyStock547(z,t){
 return z?.kind==='dungeon'&&z.act===0&&(z.floor===1||z.floor===2)&&!z.boss&&!z.world&&!z.kuyu&&!z.sea&&!z.train&&!z.pvp&&
  (t==='caster'||t==='brute');
}
function dressStock547(r,t){
 const hood=t==='caster',used=new WeakSet(),v=new THREE.Vector3(),inv=new THREE.Matrix4();
 const process=(group,cut,side=1)=>{
  if(!group||used.has(group))return;used.add(group);
  for(const o of group.children){
   if(!o.isMesh||!o.visible||o.isSkinnedMesh||o.isInstancedMesh||o===r.weapon||
     Array.isArray(o.material)||o.material?.isMeshBasicMaterial||!o.geometry?.attributes?.position)continue;
   o.updateMatrix();const m=o.matrix,src=o.geometry,
     key=cut+side+'|'+m.elements.map(x=>Math.round(x*500)).join(',');
   let store=SHAPE547.get(src);if(!store){store=new Map();SHAPE547.set(src,store);}
   let fitted=store.get(key);
   if(!fitted){
    fitted=src.clone();inv.copy(m).invert();const pos=fitted.attributes.position;
    for(let j=0;j<pos.count;j++){
     v.fromBufferAttribute(pos,j).applyMatrix4(m);
     const a=Math.atan2(v.z,v.x);
     if(cut==='hem'){
      // Belt-to-hem weight, vertical pleats, flattened scalloped trailing edge.
      const u=Math.max(0,Math.min(1,(-v.y+.02)/.63)),p=u*(.095*Math.cos(a*5+.4*u)+.062*Math.cos(a*3-.28));
      v.x*=.87+.12*u+p;v.z*=.77+.09*u+p;v.x+=.047*u*u;
      v.y+=u*u*(.053*Math.sin(a*3+.40)+.024*Math.sin(a*5+.9));v.z-=.045*u*u;
     }else if(cut==='stole'){
      const h=Math.max(0,Math.min(1,(v.y-.13)/.45));
      v.x*=.84+.19*h;v.z*=.91+.07*Math.cos(v.x*8);v.x+=.025*h*h;
     }else if(cut==='sleeve'){
      const u=Math.min(1,Math.abs(v.y)*1.9);
      v.x*=.84+.10*Math.sin(6*u)+.09*Math.cos(a*4+.6);
      v.z*=.76+.12*Math.cos(a*3+.2);v.x+=side*.032*u;
      v.y+=Math.min(.021,u*.035)*Math.sin(a*3);
     }else if(cut==='slab'){
      const u=Math.max(0,Math.min(1,(v.y+.09)/.72));
      v.x*=.90+.22*u;v.x+=.032*Math.sin(u*2.1);
      v.z*=.88+.11*Math.sin(a*2+.6)*u;v.z-=.030*u;
     }else{
      const u=Math.min(1,Math.abs(v.y)*2.65),bulk=.87+.19*Math.sin(u*3.1);
      v.x*=bulk*(1+.074*Math.cos(a*3+side*.7));v.z*=bulk*(.91+.10*Math.sin(a*2));
      v.x+=side*.022*Math.sin(u*2.8);
     }
     v.applyMatrix4(inv);pos.setXYZ(j,v.x,v.y,v.z);
    }
    fitted.computeVertexNormals();fitted.computeBoundingBox();fitted.computeBoundingSphere();
    fitted.name='stock547_'+cut;if(store.size<32){fitted.dispose=function(){};store.set(key,fitted);}else fitted.userData.own6=1;
   }
   o.geometry=fitted;
  }
 };
 if(hood)process(r.skirt99,'hem');
 process(r.hips,hood?'hem':'slab');process(r.chest,hood?'stole':'slab');
 for(const [side,suffix] of [[-1,'L'],[1,'R']]){
  for(const k of hood?['arm','elbow']:['arm','elbow','leg','knee'])process(r[k+suffix],hood?'sleeve':'sinew',side);
 }
 r.stock547=t;
}
function foe10(r,o,t){const A=arkOf10(t);if(!A||!r||!r.chest||!r.head||r.b99||r.gm||(typeof SET!=='undefined'&&SET.foe10===false))return 0;
 const sk=!!r.sk17;if(sk&&typeof unsk17==='function')unsk17(r);
 /* tür başına 4 beden çeşidi: birleşik geometri (fps17 G önbelleği) ve parça geometrileri tekrar kullanılır; doğuş ~2 ms ucuzlar, GPU belleği şişmez */
 let h=7;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;const k=(h%240)*4+((Math.random()*4)|0);BD99.hint={k,g:AR10.T[t].g,kind:'foe'};BD99.segO=typeof LOW!=="undefined"&&LOW?5:6;BD99.headN=14;
 try{body99(r,Object.assign({},o,{rig:'hum',ark10:A,hood:null,helm:null}));}finally{BD99.hint=null;BD99.segO=0;BD99.headN=0;}
 r.foe10=A.arch;r.ark10=A;r.base.chX=A.hunch;if(r.pose==='hunch')r.pose=null;
 if(typeof bsock99==='function')bsock99(r);/* imza parçaları kemiğe bağlı: kemik soket sayılır (tools/beden.py denetler) */
 feat10(r,AR10.T[t].x,o,Object.assign({w:A.w,belly:A.belly||0,gut:A.gut||0},r.bd99));
 if(AR10.early547)seeded(seed547++,()=>dressStock547(r,t));
 /* V6-08 aşınma sıradan düşmanda yok (101_malzeme rig08: kalabalık maliyeti) */
 r.root.updateMatrixWorld(true);if(typeof sk17==='function'){r.sk17=null;sk17(r);if(typeof warmRig17==='function'&&MODE==='play')warmRig17(r);}return 1;}
{const _s=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const had=AR10.early547;AR10.early547=earlyStock547(z,t);AR10.t=o&&o.boss?null:t;let e;try{e=_s.apply(this,arguments);}finally{AR10.t=null;AR10.early547=had;}if(e&&e.rig&&e.rig.foe10)e.rig.e10=e;return e;};}
/* eski beden birleştirilip ısıtılmasın: foe10 zaten söküp yeni bedeni birleştirir ve ısıtır (doğuş başına bir sk17 + bir warmRig17; savaş ölçümü: takılma kaynağı) */
{const _s=sk17;sk17=function(r){return AR10.hold?r:_s.apply(this,arguments);};const _w=warmRig17;warmRig17=function(r){if(!AR10.hold)return _w.apply(this,arguments);};}
{const _b=buildRig;buildRig=function(o){const t=AR10.t;if(!(t&&o&&(o.rig==='hum'||o.rig==='robe')&&arkOf10(t)&&!(typeof SET!=='undefined'&&SET.foe10===false)))return _b.apply(this,arguments);
 AR10.t=null;AR10.hold=1;let r;try{r=_b.apply(this,arguments);}finally{AR10.hold=0;}let ok=0;try{ok=foe10(r,o,t);}catch(e){if(!AR10.err++)console.warn('foe10',e);}
 if(!ok&&r&&r.root&&!r.sk17&&!r.gm){sk17(r);if(MODE==='play')warmRig17(r);}return r;};}
/* --- arketip duruşu ve vuruş evreleri (animRig'in ardından; kare başına tahsis yok) --- */
const ss10d=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
{const _a=animRig;animRig=function(r,dt,s){const res=_a.apply(this,arguments);const A=r&&r.ark10;if(!A||!s)return res;
 try{const hb=r.base.chX;let cr=A.crouch;
  if(s.act){const t=Math.min(1,Math.max(0,s.actT/(s.actDur||1))),h=r.e10&&r.e10.hitAt>0&&r.e10.hitAt<1?r.e10.hitAt:.55;
   const w0=h-.1,w1=h+.08,ac=s.act,melee=ac==='swing'||ac==='claw'||ac==='slam'||ac==='leap'||ac==='rollstrike';
   if(A.arch==='agir'&&melee){/* hazırlık: geri yaslan, kollar başın üstünde, çök → iniş: öne devril → yavaş toparlanma */
    let ch,aa,by,fw,tw;if(t<w0){const e=ss10d(t/w0);ch=hb-.45*e;aa=-.15-2.75*e;by=-.05*e;fw=-.04*e;tw=.3*e;}
    else if(t<w1){const e=(t-w0)/(w1-w0),k=e*e;ch=hb-.45+(1.0)*k;aa=-2.9+3.25*k;by=-.05-.07*k;fw=-.04+.2*k;tw=.3-.5*k;}
    else{const e=ss10d((t-w1)/(1-w1));ch=hb+.55-.55*e;aa=.35-.5*e;by=-.12+.12*e;fw=.16-.16*e;tw=-.2+.2*e;}
    r.chest.rotation.x=ch;r.chest.rotation.y=tw;r.armR.rotation.x=aa;if(ac!=='swing')r.armL.rotation.x=aa;r.body.position.y+=by;r.body.position.z=fw;cr+=-by*2;}
   else if(A.arch==='cevik'&&melee){/* hazırlık: çömel, burul, kollar geride → atıl → geri sek */
    let ch,aa,fw,tw,kc;if(t<w0){const e=ss10d(t/w0);ch=hb+.2*e;aa=-.1+.75*e;fw=-.05*e;tw=-.45*e;kc=.35*e;}
    else if(t<w1){const e=ss10d((t-w0)/(w1-w0));ch=hb+.2+.25*e;aa=.65-3.15*e;fw=-.05+.43*e;tw=-.45+.75*e;kc=.35-.3*e;}/* gövde öne eğik: kol gövdeye göre -2,5 → dünyada ileri uzanır */
    else{const e=ss10d((t-w1)/(1-w1));ch=hb+.45-.45*e;aa=-2.5+2.4*e;fw=.38-.44*e+.06*e*e;tw=.3-.3*e;kc=.05;}
    r.chest.rotation.x=ch;r.chest.rotation.y=tw;r.armL.rotation.x=aa;r.armR.rotation.x=aa*(ac==='swing'?1.1:.92);r.body.position.z=fw;cr+=kc;}
   else if(A.arch==='denge'&&(ac==='cast'||ac==='shoot')){/* geri yaslan, kolları aç → it → geri adım */
    let ch,fw;if(t<w0){const e=ss10d(t/w0);ch=hb-.24*e;fw=-.03*e;}else if(t<w1){const e=ss10d((t-w0)/(w1-w0));ch=hb-.24+.4*e;fw=-.03+.1*e;}else{const e=ss10d((t-w1)/(1-w1));ch=hb+.16-.16*e;fw=.07-.15*e+.08*e*e;}
    r.chest.rotation.x=ch;r.body.position.z=fw;}
  }else if(A.arch==='agir'){/* kollar öne sarkık, ağır nefes */r.armL.rotation.x+=-.12;r.armR.rotation.x+=-.12;}
  if(cr>0&&r.kneeL&&r.kneeR&&r.legL&&r.legR){/* kırık diz: kalça iner, uyluk öne, diz geri — ayak yerde kalır */
   r.legL.rotation.x-=cr;r.legR.rotation.x-=cr;r.kneeL.rotation.x+=cr*2;r.kneeR.rotation.x+=cr*2;r.hips.position.y-=(r.base.hipY-.08)*(1-Math.cos(cr));r.chest.rotation.x+=cr*.4;}
 }catch(e){if(!AR10.err++)console.warn('foe10 anim',e);}return res;};}
