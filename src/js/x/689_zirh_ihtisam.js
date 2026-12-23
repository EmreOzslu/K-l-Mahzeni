/* 689 · Zırh ihtişamı: şövalye ile cadının giydiği zırh, miğfer, eldiven, çizme ve kemer yeni bedene oturan plaka takımlarıyla çizilir.
   Parçalar nadirliğe göre birikir (Normal sade demir → İlahi oymalı, taşlı, kor damarlı). Model: assets/hero/<sınıf>_zirh.glb ·
   tools/blender/taban/zirh. Eski kg_* ağları `visible` kalır, yalnız katmandan çıkar: 540/546/553/388 onları ölçü olarak okuyor.
   Eşya, istatistik ve kayıt değişmez. Kapatma: SET.zirh689=false ya da ?zirh689=0 */
const ZIRH689=(()=>{
 const T=THREE,YOL={sovalye:'assets/hero/sovalye_zirh.glb',cadi:'assets/hero/cadi_zirh.glb'},YUVA=['armor','helm','gloves','boots','belt'],C={},geoC=new Map(),matC=new Map();
 const off=/[?&]zirh689=0/.test(location.search),on=()=>!off&&SET.zirh689!==false;
 const saat={value:0},sal={value:new T.Vector3()},doku={value:null};
 /* kademe boyası · m plaka, k kenar, b kumaş (3 aile), d deri, i ışık; p: pürüz, işleme, ışıma, aşınma */
 const BOYA={
  sovalye:[
   {m:[0x5f5b57,0x66584c,0x565d60],k:[0x4c4844,0x57483a,0x4a4f52],b:[0x4a4038,0x3f4238,0x51392f],d:0x3b2a1e,i:0x000000,p:[.62,.0,0,1]},
   {m:[0x77818c,0x7f7b76,0x6c7b80],k:[0xa7b0b8,0xa89a86,0x98a8ab],b:[0x2f4468,0x5a2a2a,0x35513f],d:0x46301f,i:0x6f86ff,p:[.46,.25,0,.6]},
   {m:[0x8f979d,0x9a9184,0x7d8d92],k:[0xb98a45,0xc0a060,0xa9743a],b:[0x7a1f1c,0x2b3f66,0x5c4a1e],d:0x4b301c,i:0xffd95a,p:[.36,.65,0,.4]},
   {m:[0x2f2d33,0x3a2b27,0x263038],k:[0xd79a3a,0xd9ab58,0xc98436],b:[0x6a0d10,0x5a1c0e,0x3f1220],d:0x3a2114,i:0xff7a1e,p:[.32,.95,.15,.25]},
   {m:[0x4a1518,0x1f2f4a,0x3a3320],k:[0xe2b45a,0xe6c477,0xd9a94e],b:[0x141114,0x5c1012,0x26304a],d:0x2c1a12,i:0xffb648,p:[.26,1.,.3,.15]},
   {m:[0x1a2026,0x201b2b,0x14262a],k:[0xc9c2ae,0xd8c08a,0xa9c4c0],b:[0x0f3b3c,0x23264a,0x3a1030],d:0x1f1a18,i:0x35ffd2,p:[.22,1.,1.1,.05]},
   {m:[0x17120f,0xa39b8c,0x3a0c0a],k:[0xf0bf55,0xf2c65e,0xffd27a],b:[0x6e0a0c,0x5c0a10,0x1b1213],d:0x24140d,i:0xff4a1a,p:[.18,1.,1.6,0]}],
  cadi:[
   {m:[0x55575c,0x5c5450,0x4d5a5a],k:[0x4a4b50,0x564b40,0x455050],b:[0x3a4048,0x453a44,0x37463f],d:0x33271f,i:0x000000,p:[.64,0,0,1]},
   {m:[0x7a8696,0x867f8c,0x71898c],k:[0xa9b6c4,0xb3a7bd,0x9dbab8],b:[0x2b3a66,0x43306a,0x1f4e55],d:0x3a2a22,i:0x8f9bff,p:[.46,.25,0,.6]},
   {m:[0x8d9bab,0x9a90a5,0x7f9da0],k:[0xc7d0d6,0xcdb98a,0xb7ced0],b:[0x233f7a,0x4b2a72,0x0f5a5e],d:0x33241f,i:0xffe58a,p:[.36,.65,0,.4]},
   {m:[0x232b44,0x33254a,0x183840],k:[0xcfd8de,0xd9b566,0xa8d6d6],b:[0x1d2f78,0x4a1c6e,0x08585c],d:0x2a1d1c,i:0x58c8ff,p:[.3,.95,.2,.25]},
   {m:[0x1d3350,0x43204c,0x0e4446],k:[0xe6cf8c,0xe3e6ea,0xd7b25c],b:[0x12183a,0x2c0f3a,0x06302f],d:0x231818,i:0x8fe3ff,p:[.24,1.,.4,.15]},
   {m:[0x161a2c,0x1d1430,0x0b2226],k:[0xb9e6e2,0xcdd3ee,0xd4c48c],b:[0x0a3f4a,0x251a5c,0x0a4a3c],d:0x181416,i:0x35ffd2,p:[.2,1.,1.1,.05]},
   {m:[0x9fabba,0x11131f,0x8d84a8],k:[0xf4d684,0xbfe9ff,0xf0c860],b:[0x101a52,0x2a0f55,0x072c40],d:0x1d1718,i:0x7fd4ff,p:[.16,1.,1.7,0]}]};
 function yukle(cls,cb){
  const E=C[cls]||(C[cls]={st:0,cb:[],p:null});if(E.st===2)return true;if(cb&&!E.cb.includes(cb))E.cb.push(cb);if(E.st)return false;
  const L=glbLoader();if(!L)return false;E.st=1;
  const son=()=>{const q=E.cb;E.cb=[];for(const f of q)f();};
  if(!doku.value){const t=doku.value=new T.TextureLoader().load('assets/hero/zirh_doku.webp');t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=LOW?1:Math.min(4,GFX10.an||1);}
  L.load(YOL[cls],g=>{E.p={};g.scene.traverse(o=>{if(!o.isMesh)return;const q=o.name.split('_');(E.p[q[0]]||(E.p[q[0]]=[])).push({a:+q[1],b:+q[2],v:q[3]==null?-1:+q[3],g:o.geometry});});E.st=2;son();},null,e=>{E.st=3;E.cb=[];console.warn('689 glb',e);});
  return false;
 }
 /* aynı yuva+kademe+çeşit parçaları tek ağda: yuva başına tek çizim */
 function geo(cls,yuva,rar,v){
  const key=cls+yuva+rar+v;let g=geoC.get(key);if(g)return g;
  const L=(C[cls].p[yuva]||[]).filter(q=>rar>=q.a&&rar<=q.b&&(q.v<0||q.v===v));if(!L.length)return null;
  g=new T.BufferGeometry();
  for(const a of['position','normal','uv','color','skinIndex','skinWeight']){
   const s=L[0].g.attributes[a],n=L.reduce((t,q)=>t+q.g.attributes[a].count,0),d=new s.array.constructor(n*s.itemSize);let o=0;
   for(const q of L){const e=q.g.attributes[a],st=e.isInterleavedBufferAttribute?e.data.stride:e.itemSize,k=e.isInterleavedBufferAttribute?e.offset:0,src=e.isInterleavedBufferAttribute?e.data.array:e.array;
    for(let i=0;i<e.count;i++)for(let j=0;j<e.itemSize;j++)d[o++]=src[i*st+k+j];}
   g.setAttribute(a,new T.BufferAttribute(d,s.itemSize,s.normalized));
  }
  let n=0,o=0;for(const q of L)n+=q.g.index.count;const ix=new Uint32Array(n);let b=0;
  for(const q of L){const e=q.g.index.array;for(let i=0;i<e.length;i++)ix[o++]=e[i]+b;b+=q.g.attributes.position.count;}
  g.setIndex(new T.BufferAttribute(ix,1));g.computeBoundingSphere();geoC.set(key,g);return g;
 }
 const VS=`#include <begin_vertex>
vRenk689=color;vYer689=position;vUv689=uv;
if(color.a>.01){float s6=color.a;transformed+=lag689*s6*(1.+.3*sin(position.x*19.+position.y*7.));transformed.z+=s6*.012*sin(t689*1.7+position.x*11.+position.y*5.);transformed.x+=s6*.006*sin(t689*1.3+position.y*6.);}`;
 const FC=`#include <map_fragment>
int mal6=int(vRenk689.r*255./32.+.5);vec3 dk6=texture2D(doku689,vUv689*(mal6==2?9.:mal6==3?7.:4.1)).rgb;
vec3 lek6=texture2D(doku689,vUv689*1.7+.31).rgb;float is6=0.,yuk6=0.;pr6=p689.x;mt6=.92;
if(mal6==0){is6=smoothstep(.28,.62,dk6.r)*smoothstep(.12,.5,vRenk689.g)*p689.y*(.30+.70*smoothstep(.40,.60,texture2D(doku689,vUv689*.9+.17).g));float as6=smoothstep(.52,.80,dk6.g+.35*(lek6.g-.5))*p689.w;
 diffuseColor.rgb=metal689*(.72+.56*lek6.g);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.105,.055),as6*.55);diffuseColor.rgb=mix(diffuseColor.rgb,kenar689,is6);
 pr6=mix(p689.x+.26*(lek6.g-.42)+as6*.3,.24,is6);yuk6=is6*1.2+dk6.g*.55;}
else if(mal6==1){diffuseColor.rgb=kenar689*(.80+.4*lek6.g);pr6=mix(.27,.58,p689.w)+.2*(dk6.g-.45);mt6=.96;yuk6=dk6.g*.4;}
else if(mal6==2){float ser6=smoothstep(.30,.60,texture2D(doku689,vUv689*4.2).r)*smoothstep(.35,.95,vRenk689.a)*p689.y*step(.6,p689.y);diffuseColor.rgb=kumas689*(.55+.75*dk6.b)*(.75+.5*lek6.g);diffuseColor.rgb=mix(diffuseColor.rgb,kenar689*.8,ser6*.8);pr6=.88-.4*ser6;mt6=.5*ser6;yuk6=dk6.b*.8;}
else if(mal6==3){diffuseColor.rgb=deri689*(.6+.8*lek6.g);pr6=.72;mt6=.04;yuk6=dk6.g*.9;}
else if(mal6==4){diffuseColor.rgb=isik689*.35+.02;pr6=.08;mt6=.25;}
else{diffuseColor.rgb=isik689*.5+vec3(.02);pr6=.4;mt6=.0;}
diffuseColor.rgb*=mix(.42,1.,vRenk689.b);iz6=is6;ma6=mal6;yu6=yuk6;`;
 const FE=`#include <emissivemap_fragment>
{float na6=.62+.38*sin(t689*1.6+vYer689.y*7.-vYer689.x*3.);if(ma6==5)totalEmissiveRadiance+=isik689*(.5+p689.z)*(.55+.45*na6);else if(ma6==4)totalEmissiveRadiance+=isik689*(.20+.42*p689.z*na6)*(.35+.65*pow(max(0.,dot(normalize(vNormal),normalize(vViewPosition))),2.));
else if(ma6==0)totalEmissiveRadiance+=isik689*iz6*max(0.,p689.z-.12)*.85*na6;}`;
 const FN=`#include <normal_fragment_maps>
{vec3 sx6=dFdx(-vViewPosition),sy6=dFdy(-vViewPosition);float hx6=dFdx(yu6),hy6=dFdy(yu6);vec3 r16=cross(sy6,normal),r26=cross(normal,sx6);float dt6=dot(sx6,r16);normal=normalize(abs(dt6)*normal-sign(dt6)*(hx6*r16+hy6*r26)*.0011);}`;
 const renk=h=>new T.Color(h).convertSRGBToLinear();
 function malzeme(cls,rar,aile){
  const key=cls+rar+aile;let m=matC.get(key);if(m)return m;const b=BOYA[cls][rar],low=!!LOW;
  m=new T.MeshStandardMaterial({color:0xffffff,metalness:1,roughness:1,side:T.DoubleSide});m.name='zirh689 '+key;m.envMapIntensity=1.55;
  const u={metal689:{value:renk(b.m[aile])},kenar689:{value:renk(b.k[aile])},kumas689:{value:renk(b.b[aile])},deri689:{value:renk(b.d)},isik689:{value:renk(b.i)},p689:{value:new T.Vector4(...b.p)}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u,{t689:saat,lag689:sal,doku689:doku});
   const v='varying vec4 vRenk689;varying vec3 vYer689;varying vec2 vUv689;uniform float t689;\n';
   s.vertexShader='attribute vec4 color;uniform vec3 lag689;\n'+v+s.vertexShader.replace('#include <begin_vertex>',VS);
   s.fragmentShader='uniform sampler2D doku689;uniform vec3 metal689,kenar689,kumas689,deri689,isik689;uniform vec4 p689;\n'+v+s.fragmentShader.replace('#include <map_fragment>','float iz6=0.,yu6=0.,pr6=.5,mt6=0.;int ma6=0;\n'+FC)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(pr6,.06,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=mt6;').replace('#include <emissivemap_fragment>',FE);
   if(!low)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',FN);};
  m.customProgramCacheKey=()=>'zirh689'+(low?'L':'');matC.set(key,m);return m;
 }
 const ozet=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),0x01000193);return (h^h>>>13)>>>0;};
 /* adı, kitabı ya da atölye tasarımı olan parça kendi modelini korur */
 function ozel(r,K,it,yuva){
  if(yuva==='helm'&&typeof KMHELM540!=='undefined'&&KMHELM540.currentId(it))return true;
  if(yuva==='armor'||yuva==='helm'){if(K.kiyamet183&&K.kiyamet183[yuva])return true;const n=yuva==='armor'?'emanet520_sov-naos':r.kgc==='cadi'?'emanet520_cad-hilal':'emanet520_sov-can';if(K.s.getObjectByName(n)?.visible)return true;}
  return false;
 }
 const gizle=(o,h)=>{if(!o)return;if(h){if(!o.userData.gz689){o.userData.gz689=o.layers.mask||1;o.layers.mask=0;}else o.layers.mask=0;}else if(o.userData.gz689){o.layers.mask=o.userData.gz689;o.userData.gz689=0;}};
 function kur(r,K){
  const cls=r.kgc,pt=K.yb686,Z=K.zirh689||(K.zirh689={m:{},acik:{}});if(!YOL[cls]||!pt||!pt.yg_base)return;
  const E=MODE==='create'&&!r.net429?{}:r.net429?eqOf429(remOf429(r)):(P&&P.rig===r&&P.eq)||{};
  const ilk=a=>!a||a.kmStarter225===1||(!a.kind&&!a.id&&a.il===1&&a.rar===0);
  let gerek=false;for(const y of YUVA)if(E[y]&&!(y==='armor'&&ilk(E[y])))gerek=true;
  const hazir=on()&&gerek&&yukle(cls,()=>{if(r.kg170===K&&K.s.parent)eq170(r,K);});
  // renk ailesi gövde zırhından gelir: karışık kuşam da tek takım gibi durur
  const bas=E.armor&&!ilk(E.armor)?E.armor:E.helm||E.boots||E.gloves||E.belt,aile=bas?ozet(String(bas.base||bas.name||'')+(bas.il|0))%3:0;
  for(const y of YUVA){
   const it=E[y],a=!!(hazir&&it&&!(y==='armor'&&ilk(it))&&!ozel(r,K,it,y));let m=Z.m[y];Z.acik[y]=a;
   if(a){
    const rar=it.unid?0:Math.max(0,Math.min(6,it.rar|0)),h=ozet(String(it.base||it.name||y)+(it.il|0)),g=geo(cls,y,rar,h&1);
    if(g){if(!m){const b=pt.yg_base;m=Z.m[y]=new T.SkinnedMesh(g,malzeme(cls,rar,aile));m.name='zirh689_'+y;m.userData.ol=1;m.userData.h76=1;m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;m.position.copy(b.position);m.quaternion.copy(b.quaternion);m.scale.copy(b.scale);m.bind(b.skeleton,b.bindMatrix);b.parent.add(m);}
     m.geometry=g;m.material=malzeme(cls,rar,aile);m.visible=true;}
   }else if(m)m.visible=false;
   gizle(K.parts['kg_'+y],a);gizle(K.finish424&&K.finish424[y],a);if(K.forged223)gizle(K.forged223[y],a);
   if(y==='armor'){for(const k of K.kafes||[])gizle(k,a);gizle(K.panel213,a);if(K.forged223)gizle(K.forged223.cape,a);
    if(a){pt.yg_govde.visible=true;pt.yg_etek.visible=true;}}
  }
  // plaka takımı yeni bedenin kendi deri ve kumaşının üstüne biner
  if(Z.acik.gloves)pt.yg_eldiven.visible=true;if(Z.acik.boots)pt.yg_cizme.visible=true;if(Z.acik.helm&&pt.yg_topuz){pt.yg_topuz.visible=true;pt.yg_sac.visible=true;}
  K.s.traverse(o=>{if(o.isMesh&&(/^km223_/.test(o.name)||o.name==='Efsanevi kumaş · zırh ve miğfer'||o.name==='km_sirt_tokasi213'))gizle(o,/helm/.test(o.name)?Z.acik.helm:Z.acik.armor);});
 }
 {const once=eq170;eq170=function(r,K){const o=once.apply(this,arguments);if(K&&(r.kgc==='sovalye'||r.kgc==='cadi'))try{kur(r,K);}catch(e){if(!ZIRH689.err){ZIRH689.err=1;console.warn('689',e);}}return o;};}
 {const once=parca672;parca672=function(r,K){const o=once.apply(this,arguments),A=K&&K.zirh689&&K.zirh689.acik;if(A&&G672.ek&&(A.gloves||A.boots||A.belt))for(const m of G672.ek){const n=m.parent&&m.parent.name||'';gizle(m,/^lowerarm/.test(n)?A.gloves:/^calf/.test(n)?A.boots:A.belt);}return o;};}
 /* 628 cadıya otomatik koleksiyon başlığı seçiyordu (eski miğfer yetersizdi); artık takımın kendi tacı var. Elle seçilen görünüm korunur. */
 {const once=on628;on628=function(k){return k==='baslik'&&on()?false:once.apply(this,arguments);};}
 /* pelerin yaylı izi: uç, gövdeyi gecikmeyle kovalar (672 eteğiyle aynı yay) */
 const y={x:null,z:0,sx:0,sz:0,vx:0,vz:0},q=new T.Quaternion(),w=new T.Vector3();
 XTICK.push(dt=>{
  const r=P&&P.rig,m=r&&r.kg170&&r.kg170.zirh689&&r.kg170.zirh689.m.armor;if(!m||!m.visible&&!(r.kg170.kutsal1074&&r.kg170.kutsal1074.tam)||MODE!=='play')return;
  dt=Math.min(dt,.05);saat.value=(saat.value+dt)%6283;const x=P.x,z=P.z;if(y.x==null||Math.hypot(x-y.x,z-y.z)>1){y.sx=x;y.sz=z;y.vx=y.vz=0;}y.x=x;y.z=z;
  y.vx+=((x-y.sx)*140-y.vx*12)*dt;y.vz+=((z-y.sz)*140-y.vz*12)*dt;y.sx+=y.vx*dt;y.sz+=y.vz*dt;let lx=y.sx-x,lz=y.sz-z;const l=Math.hypot(lx,lz);if(l>.34){lx*=.34/l;lz*=.34/l;}
  w.set(lx,l*.30,lz).applyQuaternion(m.getWorldQuaternion(q).invert());m.getWorldScale(sal.value);const s=sal.value.x||1;sal.value.copy(w).divideScalar(s);
 });
 return {C,kur,geo,malzeme,saat,on,/* 698 menü aynı parçaları kendi ışığıyla çizer */yukle,gizle,sal,ozet,BOYA,renk,doku,YUVA,FC:FC.replace('#include <map_fragment>','')};
})();
