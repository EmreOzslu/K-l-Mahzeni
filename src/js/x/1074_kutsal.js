/* 1074 · Kutsal kuşam: Mitik ve İlahi gövde zırhı ile başlık, 36 özgün modelden biriyle görünür (şövalye ve cadı).
   Model: assets/hero/kutsal/<KOD>.glb · üretim: tools/blender/kutsal (palet ve aura ayarı GLB'nin asset.extras alanında gelir).
   Gövde zırhı tam takımdır: eldiven, çizme ve kemer modelin içindedir, tek ağda çizilir. Etki, istatistik ve ganimet şansı değişmez.
   Aura modelden ayrı katmandır: tek çizim, GPU'da canlanır, gövdenin kemiklerine bağlı; FPS yöneticisi yalnız onun yoğunluğunu kısar.
   Kapatma: SET.kutsal1074=false ya da ?kutsal1074=0 · yalnız aura: SET.aura1074=false */
var KUTSAL1074=(()=>{
 const T=THREE,AD={
  DKA:['Küldüşümün Taçsız Serafı','Son Şafağın Taht Kıranı','Yanmamış İmparator'],DWA:['Ak Ocağın Baş Cadısı','Kızıl Uçlu Şafak Kâhini','Sönmez Kül Anası'],
  DKH:['Küldüşüm Serafı Miğferi','Son Şafak Büyük Miğferi','Yanmamış İmparator Miğferi'],DWH:['Ak Ocak Tacı','Şafak Kâhini Halesi','Sönmez Ana Başlığı'],
  MKA:['Zümrüt Ocak Devi','Yılan Dövmesi Bekçi','Yosun Taçlı Dev','Fırtına Zümrütü Kale','Yeşil Mezarın Hayaleti','Kor Zümrüt Hükümdar'],
  MWA:['Yeşim Fırtına Anası','Yeşil Ayna Kâhini','Kül Sarmaşığı Büyücüsü','Zümrüt Kor Cadısı','Hayalet Cam Kâhini','Derin Kuyu Hükümdarı'],
  MKH:['Yeşim Ocağı Miğferi','Yılan Taçlı Miğfer','Yosun Mezarı Miğferi','Zümrüt Fırtına Siperi','Hayalet Bekçi Maskesi','Kor Hükümdar Miğferi'],
  MWH:['Yeşim Fırtına Tacı','Ayna Kâhini Başlığı','Kül Sarmaşığı Kukuletası','Zümrüt Kor Kukuletası','Hayalet Cam Tacı','Derin Kuyu Tacı']};
 const SIRA=[];for(const a in AD)AD[a].forEach((_,i)=>SIRA.push(a[0]+'-'+a.slice(1)+'0'+(i+1)));
 const off=/[?&]kutsal1074=0\b/.test(location.search),on=()=>!off&&SET.kutsal1074!==false,SINIF={sovalye:'K',cadi:'W'};
 /* eşya → konsept kodu. Yeni düşende k1074 alanı, eskilerde eşyanın değişmeyen kimliği belirler */
 function kod(it,cls){
  const s=SINIF[cls];if(!s||!it||it.kind!=='gear'||it.unid||(it.rar!==5&&it.rar!==6)||(it.slot!=='armor'&&it.slot!=='helm'))return null;
  const a=(it.rar===6?'D':'M')+s+(it.slot==='armor'?'A':'H'),n=AD[a].length;
  return a[0]+'-'+a.slice(1)+'0'+(((it.k1074>0?it.k1074-1:ZIRH689.ozet(String(it.base||it.name)+(it.il|0)))%n)+1);
 }
 const ad=k=>k?AD[k[0]+k.slice(2,4)][k[5]-1]:'';
 /* --- model --- */
 const C=new Map(),oyma={value:null},t={value:0},guc={value:1},yel={value:new T.Vector3()};
 const lin=h=>new T.Color('#'+h).convertSRGBToLinear(),
  /* oyunun sıcak renk katmanı doygunluğu yer: palet bir tık doygun ve açık verilir */
  boya=h=>{const c=lin(h),l=c.r*.3+c.g*.59+c.b*.11,f=k=>Math.max(0,l+(c[k]-l)*1.12)*(1+.25*Math.max(0,.12-l)/.12);const r=f('r'),g=f('g'),b=f('b');const k=1-.38*Math.min(1,Math.max(0,l-.28)/.4);return c.setRGB(r*k,g*k,b*k);};
 function birlestir(L,D){
  const g=new T.BufferGeometry();
  for(const a of['position','normal','uv','color','skinIndex','skinWeight']){
   const s=L[0].attributes[a],d=new (s.isInterleavedBufferAttribute?s.data.array:s.array).constructor(L.reduce((q,e)=>q+e.attributes[a].count,0)*s.itemSize);let k=0;
   for(const q of L){const e=q.attributes[a],i6=e.isInterleavedBufferAttribute,st=i6?e.data.stride:e.itemSize,of=i6?e.offset:0,src=i6?e.data.array:e.array;for(let i=0;i<e.count;i++)for(let j=0;j<e.itemSize;j++)d[k++]=src[i*st+of+j];}
   g.setAttribute(a,new T.BufferAttribute(d,s.itemSize,s.normalized));
  }
  g.setIndex(dizin(L,D));g.computeBoundingSphere();return g;
 }
 function dizin(L,D){
  let n=0,m=0,b=0,o=0;for(const q of D)n+=q.index.count;for(const q of L)m+=q.attributes.position.count;const ix=m<65536?new Uint16Array(n):new Uint32Array(n);
  D.forEach((q,i)=>{const e=q.index.array;for(let j=0;j<e.length;j++)ix[o++]=e[j]+b;b+=L[i].attributes.position.count;});
  return new T.BufferAttribute(ix,1);
 }
 function yukle(k,cb){
  let e=C.get(k);if(e&&e.g)return e;if(!e)C.set(k,e={k,g:null,h:null,mat:null,P:null});
  if(!oyma.value)oyma.value=GORSEL744.doku('assets/hero/kutsal/oyma.webp',x=>{x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=LOW?1:Math.min(4,GFX10.an||1);});
  GORSEL744.iste('kutsal:'+k,(tm,no)=>{const L=glbLoader();if(L)L.load(GORSEL744.yol('assets/hero/kutsal/'+k+'.glb'),tm,null,no);else no(new Error('yükleyici'));},g=>{
   if(!e.g){const m={};g.scene.traverse(o=>{if(o.isMesh)m[o.name]=o.geometry;});const L=['armor','helm','gloves','boots','belt'].filter(y=>m[y]);
    e.P=g.asset.extras;const A=L.map(y=>m[y]);e.g=birlestir(A,A);e.h=new T.BufferGeometry();for(const a in e.g.attributes)e.h.setAttribute(a,e.g.attributes[a]);e.h.setIndex(dizin(A,L.map(y=>m[y+'_d'])));e.h.boundingSphere=e.g.boundingSphere;}
   cb&&cb();});
  return e.g?e:null;
 }
 /* zayıf cihaz: aynı köşeler, %42 üçgen */
 const geo=(e,hafif)=>hafif?e.h:e.g;
 const VS=`#include <begin_vertex>
vRenk74=color;vUv74=uv;vYer74=position;
if(color.a>.01){float s7=color.a;transformed+=lag74*s7*(1.+.3*sin(position.x*19.+position.y*7.));transformed.z+=s7*.012*sin(t74*1.7+position.x*11.+position.y*5.);transformed.x+=s7*.006*sin(t74*1.3+position.y*6.);}`;
 const FC=`#include <map_fragment>
int mal7=int(vRenk74.r*255./32.+.5);ma7=mal7;bool kum7=mal7==2||mal7==6;
vec3 dk7=texture2D(doku74,vUv74*(kum7?9.:mal7==3?7.:4.1)).rgb,ren7=vec3(0.);for(int i=0;i<8;i++)if(i==mal7)ren7=pal74[i];
pr7=mal7==0?a74.z:mal7==1?.26:mal7==2?.86:mal7==3?.62:mal7==6?.88:mal7==7?b74.y:.18;mt7=mal7==0?a74.w:mal7==1?1.:mal7==7?b74.x:0.;
if(mal7==0||mal7==2||mal7==7){iz7=clamp(dot(texture2D(oyma74,vUv74*a74.x).rgb,desen74)*2.2-.35,0.,1.)*vRenk74.g*(mal7==7?.8:1.);ren7=mix(ren7,oymaR74,iz7);mt7=mix(mt7,.95,iz7);pr7=mix(pr7,.30,iz7);}
if(mal7==4||mal7==5){float nv7=clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.);if(b74.w>0.)ren7=mix(ren7,.55+.45*cos(6.283*(nv7*1.3+vYer74.y*2.+vec3(0.,.33,.67))),.42);yan7=pow(nv7,2.);}
else{ren7*=1.-.28*a74.y+dk7.g*.5*a74.y;pr7+=-.12+.24*dk7.g;yu7=(kum7?dk7.b:dk7.g*.5)+iz7*1.3;if(kum7)ren7*=.62+.72*dk7.b;}

#ifdef B678
{float bu7=max(ren7.r,max(ren7.g,ren7.b));oz678=.8*smoothstep(.22,.55,(bu7-min(ren7.r,min(ren7.g,ren7.b)))/max(bu7,.002));}
#endif
float gl7=.14+.86*vRenk74.b;diffuseColor.rgb=ren7*gl7*gl7;dol7=ren7*gl7;`;
 const FE=`#include <emissivemap_fragment>
if(ma7==5)totalEmissiveRadiance+=pal74[5]*b74.z*guc74*(.62+.38*sin(t74*1.6+vYer74.y*7.-vYer74.x*3.));
else if(ma7==4)totalEmissiveRadiance+=ren7*c74*(.35+.65*yan7)*guc74;
/* dolgu ışığı: meşale turuncusunda suretin kendi rengi kaybolmasın */
else{float fr7=1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=dol7*(.07+.5*fr7*fr7*fr7)*(1.-.75*smoothstep(.15,.5,dol7.g));}`;
 const FN=`#include <normal_fragment_maps>
{vec3 sx7=dFdx(-vViewPosition),sy7=dFdy(-vViewPosition);float hx7=dFdx(yu7),hy7=dFdy(yu7);vec3 r17=cross(sy7,normal),r27=cross(normal,sx7);float dt7=dot(sx7,r17);normal=normalize(abs(dt7)*normal-sign(dt7)*(hx7*r17+hy7*r27)*.0011);}`;
 /* suretin boya kutusu: oyun malzemesi de menü (698) de buradan okur */
 function uni(e){const p=e.P,v=(a,b)=>a==null?b:a;
  return {pal74:{value:['plaka','kenar','kumas','deri','tas','kor','kumas2','plaka2'].map(a=>boya(p[a]))},oymaR74:{value:lin(p.oyma||p.kenar)},desen74:{value:new T.Vector3(p.desen===0|0,p.desen===1|0,p.desen===2|0)},
   a74:{value:new T.Vector4(v(p.oy,3.4),v(p.kir,1),v(p.pur,.34),v(p.met,1))},b74:{value:new T.Vector4(v(p.met2,1),v(p.pur2,.3),v(p.kisi,2.5)*.62,p.opal?1:0)},c74:{value:v(p.tisi,.5)*1.6},
   doku74:ZIRH689.doku,oyma74:oyma,t74:t,lag74:ZIRH689.sal,guc74:guc};
 }
 function malzeme(e){
  if(e.mat)return e.mat;const low=!!LOW,m=e.mat=new T.MeshStandardMaterial({color:0xffffff,metalness:1,roughness:1,side:T.DoubleSide});m.name='kutsal1074 '+e.k;m.envMapIntensity=1.5;const u=uni(e);
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);const y='varying vec4 vRenk74;varying vec2 vUv74;varying vec3 vYer74;uniform float t74;\n';
   s.vertexShader='attribute vec4 color;uniform vec3 lag74;\n'+y+s.vertexShader.replace('#include <begin_vertex>',VS);
   s.fragmentShader='uniform sampler2D doku74,oyma74;uniform vec3 pal74[8],oymaR74,desen74;uniform vec4 a74,b74;uniform float c74,guc74;\n'+y+s.fragmentShader.replace('#include <map_fragment>','int ma7=0;float iz7=0.,yu7=0.,pr7=.5,mt7=0.,yan7=0.;vec3 dol7=vec3(0.);\n'+FC)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(pr7,.06,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=mt7;').replace('#include <emissivemap_fragment>',FE);
   if(!low)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',FN);};
  m.customProgramCacheKey=()=>'kutsal1074'+(low?'L':'');return m;
 }
 /* --- aura: çapalar dinlenme duruşunda durur, kemikle taşınır; hareketin tamamı köşe gölgelendiricisinde --- */
 const TUR=['alev','sis','spor','simsek','kivilcim','prizma','damla'];
 const AV=`#include <common>
#include <skinning_pars_vertex>
attribute vec4 tohum;uniform float t74,tur;uniform vec3 yel74;varying vec2 vU;varying vec3 vK;
void main(){
 vec3 transformed=position,objectNormal=normal;
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <skinning_vertex>
 float o=length(modelMatrix[0].xyz),y=fract(t74*tohum.y+tohum.x),S=tohum.z*o,r=tohum.w,om=sin(3.1416*y);vec3 w=(modelMatrix*vec4(transformed,1.)).xyz,d=normalize(mat3(modelMatrix)*objectNormal),ust=vec3(0.,1.,0.);
 vec3 goz=cameraPosition-w,ax,yan;vec2 c=uv;float en,boy;vec3 kayma=yel74*(.25+y);
 if(tur<.5){ax=normalize(d+ust*.45+kayma*1.6+.22*vec3(sin(t74*1.9+r*40.),0.,cos(t74*1.6+r*31.)));w+=ax*y*S*.55+kayma*.3;boy=S*(.75+.75*om);en=boy*.46;w-=ax*boy*.22;}
 else if(tur<1.5){float q=t74*.5+r*6.283;w+=(d*.10+ust*(y-.3)*.32+vec3(cos(q),0.,sin(q))*.05)*o+kayma*.8;ax=normalize(ust+d*.7+vec3(sin(q),0.,cos(q))*.6);boy=S*(1.1+.9*y);en=boy*.55;w-=ax*boy*.5;}
 else if(tur<2.5){w+=(d*(.05+.10*y)+ust*y*.42+.05*vec3(sin(t74*.9+r*50.),0.,cos(t74*.7+r*37.)))*o+kayma;ax=ust;boy=S*(.16+.12*r);en=boy;}
 else if(tur<3.5){float k=floor(t74*8.+r*17.);om=step(.70,fract(sin(k*12.9898+r*78.233)*43758.5453));y=fract(k*.37+r);ax=normalize(cross(d,vec3(.31,.2,.9))+ust*(y-.5)*2.+d*.4);w+=d*.035*o;boy=S*(1.3+y);en=boy*.34;w-=ax*boy*.5;}
 else if(tur<4.5){w+=(d*(.04+.16*y)+ust*y*.62+.05*vec3(sin(t74*2.3+r*50.),0.,cos(t74*2.+r*37.))*y)*o+kayma;ax=normalize(ust+d*.4+kayma*3.);boy=S*(.30+.2*r);en=boy*.30;}
 else if(tur<5.5){float q=t74*.7+r*6.283;w+=(d*.09+vec3(cos(q),.6*sin(q*1.3),sin(q))*.05)*o+kayma*.5;ax=normalize(ust+.5*vec3(sin(q),0.,cos(q)));boy=S*(.32+.2*r);en=boy*.55*abs(cos(q*1.7));om=.6+.4*om;}
 else{w+=(d*(.05+.05*y)-ust*(y*y*.45-.03))*o+kayma*.6;ax=normalize(-ust*(.2+y)+d*.35);boy=S*(.26+.16*r);en=boy*.55;}
 yan=normalize(cross(ax,goz));w+=yan*c.x*en+ax*c.y*boy;vU=vec2(c.x*2.,c.y);vK=vec3(r,y,om);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`;
 const AF=`uniform float t74,tur,guc74,kat;uniform vec3 cek,uc;varying vec2 vU;varying vec3 vK;
float h7(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float g7(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h7(i),h7(i+vec2(1.,0.)),f.x),mix(h7(i+vec2(0.,1.)),h7(i+vec2(1.,1.)),f.x),f.y);}
void main(){
 vec2 p=vU;float x=abs(p.x),a,k,par=1.;vec3 c;
 if(tur<.5){float n=g7(vec2(p.x*1.7+vK.x*91.,p.y*2.6-t74*2.4+vK.x*37.)),e=.80*pow(sin(3.1416*pow(p.y*.96+.02,.62)),.8),q=abs(p.x+(n-.5)*1.3*p.y)/max(e,.02);a=smoothstep(1.,.15,q)*smoothstep(0.,.30,p.y)*smoothstep(1.,.35,p.y+(n-.5)*.7);k=smoothstep(.05,.58,p.y*.85+q*.42+(n-.5)*.35);par=1.+1.1*(1.-k);}
 else if(tur<1.5){float n=g7(vec2(p.x*2.1+vK.x*70.,p.y*3.-t74*.5))*.6+g7(vec2(p.x*4.3,p.y*6.-t74*.8+vK.x*50.))*.4;a=smoothstep(1.,.1,length(vec2(p.x,p.y*2.-1.)))*smoothstep(.34,.72,n)*.55;k=1.-n;}
 else if(tur<2.5){float q=length(vec2(p.x,p.y*2.-1.));a=smoothstep(1.,0.,q)*.45+smoothstep(.42,.2,q);k=smoothstep(.1,.8,q);}
 else if(tur<3.5){float z=(g7(vec2(p.y*6.+vK.x*90.,vK.y*50.))-.5)*1.5*sin(3.1416*p.y),q=abs(p.x-z);a=(smoothstep(.10,.02,q)+.32*smoothstep(.6,0.,q))*sin(3.1416*p.y);k=smoothstep(.03,.3,q);}
 else if(tur<4.5){a=smoothstep(1.,.1,x)*sin(3.1416*p.y);k=smoothstep(.8,.2,p.y);}
 else if(tur<5.5){float q=x+abs(p.y*2.-1.);a=step(q,1.)*(.28+.5*smoothstep(.72,1.,q)+.3*step(0.,p.x));k=.5+.5*sin(p.y*5.+vK.x*30.+t74);}
 else{float e=.85*sqrt(max(0.,1.-p.y))*smoothstep(0.,.5,p.y);a=smoothstep(e,e*.55,x)*.75+smoothstep(.22,0.,length(vec2(p.x+.2,p.y*2.-1.3)))*.6;k=x;}
 a*=vK.z*kat*guc74;if(a<.012)discard;c=mix(cek,uc,clamp(k,0.,1.));gl_FragColor=vec4(c*par,min(a,1.));
}`;
 const rnd=n=>{let s=n>>>0||1;return()=>{s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9>>>0;return((s^s>>>13)>>>0)/4294967296;};};
 /* biçim → çapa listesi [x,y,z, yön, ölçek, kemik ya da köşe]. cls: omuz ve baş yüksekliği gövdeden okunur */
 function capalar(e,sk){
  const P=e.P.aura,ilahi=e.k[0]==='D',bas=e.k[3]==='H',N=ilahi?(bas?84:170):(bas?34:64),O=[],q=rnd(ZIRH689.ozet(e.k)),g=e.g.attributes,pos=g.position.array,nor=g.normal,ji=g.skinIndex.array,jw=g.skinWeight.array,n=pos.length/3;
  const J={};sk.bones.forEach((b,i)=>J[b.name]=i);const dk=new T.Vector3(),yer=a=>dk.setFromMatrixPosition(M.copy(sk.boneInverses[J[a]]).invert()).toArray(),M=new T.Matrix4();
  const om=yer('upperarm_l'),ka=yer('head'),be=yer('pelvis'),oy=om[1],by=ka[1],gov=['pelvis','spine_01','spine_02','spine_03'].filter(a=>a in J).map(a=>[J[a],yer(a)[1]]);
  const govJ=y=>{let b=gov[0];for(const a of gov)if(Math.abs(a[1]-y)<Math.abs(b[1]-y))b=a;return b[0];},K=(x,y,z,d,s,j)=>O.push({p:[x,y,z],d,s,j});
  /* model yüzeyinden: seç(x,y,z) uyan rastgele köşeler */
  const yuzey=(m,s,sec)=>{for(let i=0,c=0;c<m&&i<m*60;i++){const a=q()*n|0,x=pos[a*3],y=pos[a*3+1],z=pos[a*3+2];if(sec&&!sec(x,y,z))continue;c++;O.push({p:[x,y,z],d:[nor.getX(a),nor.getY(a),nor.getZ(a)],s:s*(.75+.5*q()),v:a});}};
  const halka=(m,cx,cy,cz,r,s,j)=>{for(let i=0;i<m;i++){const a=(i+q()*.6)/m*6.2832;K(cx+Math.cos(a)*r,cy+Math.sin(a)*r,cz+(q()-.5)*.03,[Math.cos(a),Math.sin(a),-.12],s*(.8+.5*q()),j);}};
  /* kanat: kökten uca, tüyler dışa ve aşağı yelpazelenir */
  const kanat=(m,kx,ky,kz,ac,boy,s,j)=>{for(const y of[-1,1])for(let i=0;i<m;i++){const u=(i+.5*q())/m,a=ac+.42*Math.sin(u*2.6),l=boy*u,x=kx+Math.cos(a)*l,Y=ky+Math.sin(a)*l-u*u*boy*.12,f=a-.25-1.05*(1-u)*(i%2);K(y*x,Y,kz-.10*Math.sin(u*3.1),[y*Math.cos(f),Math.sin(f),-.1],s*(.7+.75*Math.sin(.5+u*2.2)),j);}};
  const sar=(m,r,y0,y1,tur_,s)=>{for(let i=0;i<m;i++){const u=i/m,a=u*tur_*6.2832+(i%2?3.1416:0),y=y0+(y1-y0)*u,R=r*(1.15-.35*u);K(Math.cos(a)*R,y,Math.sin(a)*R*.85,[-Math.sin(a)*.8+Math.cos(a)*.3,.55,Math.cos(a)*.8+Math.sin(a)*.3],s*(.8+.4*q()),govJ(y));}};
  const b=P.bicim,s1=J.spine_03,h1=J.head,by2=by+.10;
  if(b==='omuz'){yuzey(N*.7|0,.24,(x,y)=>Math.abs(x)>om[0]*.85&&y>oy-.06);yuzey(N*.3|0,.18,(x,y)=>y>be[1]);}
  else if(b==='yilan'){sar(N*.72|0,.30,be[1]-.35,oy+.05,2.2,.27);yuzey(N*.28|0,.22);}
  else if(b==='hale'){halka(N*.5|0,0,oy+.14,-.20,.42,.24,s1);yuzey(N*.5|0,.24);}
  else if(b==='govde')yuzey(N,.27,(x,y)=>y>be[1]-.55);
  else if(b==='bas')yuzey(N,.17,(x,y)=>y>by-.02);
  else if(b==='serafi'){kanat(24,.09,oy-.10,-.19,1.02,.86,.36,s1);kanat(24,.10,oy-.18,-.20,.36,.80,.36,s1);kanat(18,.09,oy-.28,-.19,-.42,.62,.30,s1);yuzey(N-132,.22,(x,y)=>y>be[1]);}
  else if(b==='kanat'){kanat(42,.09,oy-.12,-.20,.72,1.12,.40,s1);kanat(24,.09,oy-.22,-.20,.10,.76,.32,s1);yuzey(N-132,.22,(x,y)=>y>be[1]);}
  else if(b==='halka'){halka(96,0,oy-.02,-.24,.58,.30,s1);halka(44,0,oy-.02,-.24,.47,.18,s1);yuzey(N-140,.22,(x,y)=>y>be[1]);}
  else if(b==='serit'){sar(136,.46,be[1]-.70,oy+.18,1.6,.28);yuzey(N-136,.22,(x,y)=>y>be[1]-.4);}
  else if(b==='bashalka'){halka(40,0,by2+.05,-.10,.25,.19,h1);halka(18,0,by2+.05,-.10,.18,.11,h1);yuzey(N-58,.11,(x,y)=>y>by);}
  else if(b==='baskanat'){kanat(16,.10,by2+.02,-.02,.95,.36,.20,h1);kanat(9,.10,by2-.02,-.03,.40,.26,.16,h1);yuzey(N-50,.11,(x,y)=>y>by);}
  else{for(let i=0;i<48;i++){const a=(i+q()*.5)/48*6.2832,r=.105+.02*q();K(Math.cos(a)*r,by2+.10,Math.sin(a)*r+.005,[Math.cos(a)*.35,1,Math.sin(a)*.35],(.17+.10*Math.abs(Math.cos(a*2.5)))*(.8+.4*q()),h1);}yuzey(N-48,.11,(x,y)=>y>by);}
  /* karıştır: yoğunluk kısılınca biçim eksilmez, seyrelir */
  for(let i=O.length-1;i>0;i--){const a=q()*(i+1)|0,x=O[i];O[i]=O[a];O[a]=x;}
  const m=O.length,G=new T.BufferGeometry(),A={position:[3],normal:[3],uv:[2],tohum:[4],skinIndex:[4],skinWeight:[4]};for(const a in A)A[a][1]=new Float32Array(m*4*A[a][0]);const ix=new Uint16Array(m*6),hiz=[.75,.16,.13,1,.42,.10,.5][TUR.indexOf(P.tur)]||.3;
  O.forEach((o,i)=>{const f=q(),h=hiz*(.75+.5*q()),r=q();for(let c=0;c<4;c++){const v=i*4+c;A.position[1].set(o.p,v*3);A.normal[1].set(o.d,v*3);A.uv[1].set([c&1?.5:-.5,c>>1],v*2);A.tohum[1].set([f,h,o.s,r],v*4);
    if(o.v!=null)for(let k=0;k<4;k++){A.skinIndex[1][v*4+k]=ji[o.v*4+k];A.skinWeight[1][v*4+k]=jw[o.v*4+k]/255;}else{A.skinIndex[1][v*4]=o.j;A.skinWeight[1][v*4]=1;}}
   ix.set([i*4,i*4+1,i*4+3,i*4,i*4+3,i*4+2],i*6);});
  for(const a in A)G.setAttribute(a,new T.BufferAttribute(A[a][1],A[a][0]));G.setIndex(new T.BufferAttribute(ix,1));G.userData.n=m;return G;
 }
 /* uç rengi derinleşir: ak çekirdekle karışınca pembeye kaçmaz */
 const ucRenk=h=>{const c=new T.Color('#'+h),m=Math.max(c.r,c.g,c.b);return c.setRGB(c.r*c.r/m,c.g*c.g/m,c.b*c.b/m);};
 function aura(e,sk){
  if(e.a)return e.a;const p=e.P.aura,il=e.k[0]==='D';
  const m=new T.ShaderMaterial({name:'aura1074',vertexShader:AV,fragmentShader:AF,transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t74:t,guc74:guc,yel74:yel,tur:{value:Math.max(0,TUR.indexOf(p.tur))},cek:{value:new T.Color('#'+p.cek)},uc:{value:ucRenk(p.uc)},kat:{value:il?.42:.6}}});
  return e.a={g:capalar(e,sk),m};
 }
 /* --- kuşanma --- */
 const gizle=(o,h)=>ZIRH689.gizle(o,h),AK={r:null,U:null,lv:-1};
 const ag=(K,b,g,m,ad_)=>{const o=new T.SkinnedMesh(g,m);o.name=ad_;o.userData.ol=1;o.userData.h76=1;o.frustumCulled=false;o.position.copy(b.position);o.quaternion.copy(b.quaternion);o.scale.copy(b.scale);o.bind(b.skeleton,b.bindMatrix);b.parent.add(o);return o;};
 function kur(r,K){
  const cls=r.kgc,Z=K.zirh689,pt=K.yb686,b=pt&&pt.yg_base;if(!Z||!b||!SINIF[cls])return;const U=K.kutsal1074||(K.kutsal1074={m:{},a:{},k:{}});
  const E=on()&&!r.net429&&MODE!=='create'&&P&&P.rig===r&&P.eq||{},tekrar=()=>{if(r.kg170!==K||!K.s.parent)return;eq170(r,K);
   /* suret sonradan indi: çantadaki portre eski plakayla kalmasın */if(typeof Y673!=='undefined'&&Y673.cv&&P&&P.rig===r){Y673.anahtar='';clearTimeout(Y673.t);Y673.t=setTimeout(()=>{if(PANEL==='inv'&&P)try{hero673(Y673.cv);}catch(x){Y673.err=String(x);}},150);}};
  for(const y of['armor','helm']){
   const k=Z.acik[y]?kod(E[y],cls):null,e=k&&yukle(k,tekrar);U.k[y]=e?k:null;
   if(e){const g=geo(e,LOW),m=malzeme(e);if(!U.m[y]){U.m[y]=ag(K,b,g,m,'kutsal1074_'+y);U.m[y].castShadow=U.m[y].receiveShadow=true;}U.m[y].geometry=g;U.m[y].userData.k708=e.h;U.m[y].material=m;U.m[y].visible=true;
    const a=aura(e,b.skeleton);if(!U.a[y]){U.a[y]=ag(K,b,a.g,a.m,'aura1074_'+y);U.a[y].renderOrder=6;}U.a[y].geometry=a.g;U.a[y].material=a.m;U.a[y].visible=true;}
   else{if(U.m[y])U.m[y].visible=false;if(U.a[y])U.a[y].visible=false;}
  }
  const z=!!U.k.armor,h=!!U.k.helm;for(const y in Z.m)if(y==='helm'?h:z)Z.m[y].visible=false;U.tam=z;
  if(z){pt.yg_govde.visible=pt.yg_etek.visible=false;pt.yg_eldiven.visible=pt.yg_cizme.visible=true;}
  if(h&&pt.yg_topuz)pt.yg_topuz.visible=!C.get(U.k.helm).P.sacsiz;
  if(!r.net429&&P&&P.rig===r){AK.r=r;AK.U=U;AK.lv=-1;}
 }
 {const once=eq170;eq170=function(r,K){const o=once.apply(this,arguments);if(K&&SINIF[r.kgc])try{kur(r,K);}catch(e){if(!AK.err){AK.err=1;console.warn('1074',e);}}return o;};}
 {const once=parca672;parca672=function(r,K){const o=once.apply(this,arguments),U=K&&K.kutsal1074;if(U&&U.tam&&G672.ek)for(const m of G672.ek)gizle(m,true);return o;};}
 /* saat, rüzgâr, yoğunluk: kare başına yalnız birkaç sayı */
 let px=0,pz=0;
 XTICK.push(dt=>{
  const U=AK.U;if(!U||!P||P.rig!==AK.r||!(U.k.armor||U.k.helm))return;dt=Math.min(dt,.05);t.value=(t.value+dt)%3600;
  let vx=px-P.x,vz=pz-P.z;px=P.x;pz=P.z;if(Math.abs(vx)+Math.abs(vz)>1)vx=vz=0;const k=Math.min(1,dt*6),s=dt>0?.05/dt:0;yel.value.x+=(vx*s-yel.value.x)*k;yel.value.z+=(vz*s-yel.value.z)*k;
  const lv=SET.aura1074===false?9:LOW?3:FGOV.lv|0;
  if(lv!==AK.lv){AK.lv=lv;const o=lv>=9?0:lv>=3?.35:lv===2?.45:lv===1?.7:1;for(const y in U.a){const a=U.a[y];a.visible=!!U.k[y]&&o>0;a.geometry.setDrawRange(0,Math.round(a.geometry.userData.n*o)*6);}}
  /* ilahi suretin kendi kanadı ve halesi varken eski düz kanat ve hale üst üste binmez */
  if(lv<9){if(GOD.wings)GOD.wings.visible=!(U.k.armor&&U.k.armor[0]==='D');if(GOD.halo)GOD.halo.visible=!(U.k.helm&&U.k.helm[0]==='D');}
 });
 /* --- eşya: ad, resim, bilgi satırı --- */
 const isle=(it,on_)=>{if(it&&SINIF[it.mcls]&&(it.slot==='armor'||it.slot==='helm')){it.k1074=1+ZIRH689.ozet('k'+it.id+it.base+it.il)%(it.rar===6?3:6);it.name=on_+ad(kod(it,it.mcls));}return it;};
 if(!off){
  {const once=makeMythic;makeMythic=function(){return isle(once.apply(this,arguments),'');};}
  /* 44 düşük kademede ilahi yerine mitik verebilir: o, mitik adıyla kalır */
  {const once=makeDivine;makeDivine=function(){const it=once.apply(this,arguments);return it&&it.rar===6?isle(it,'İlahi · '):it;};}
 }
 const secilmis=it=>it.slot==='helm'&&typeof KMHELM540!=='undefined'&&KMHELM540.currentId(it);
 const goster=it=>{const k=on()&&it?kod(it,SINIF[it.mcls]&&!(P&&SINIF[P.cls])?it.mcls:P&&P.cls):null;return k&&!secilmis(it)?k:null;};
 {const once=tipHTML;tipHTML=function(it){let h=once.apply(this,arguments);const k=goster(it);if(k&&!String(it.name).includes(ad(k)))h+='<div class="bs" data-k1074="'+k+'">Suret · '+esc(ad(k))+'</div>';return h;};}
 function simge(it,sil){const k=goster(it),i=k?SIRA.indexOf(k):-1;if(i<0)return null;
  return GORSEL744.kare(GORSEL744.sayfa('assets/hero/kutsal/simge.webp',768,768),{x:i%6*128,y:(i/6|0)*128,w:128,h:128},sil,{cls:'gear541',ad:'kutsal:'+k,css:'filter:drop-shadow(0 0 3px '+(k[0]==='D'?'rgba(255,90,70,.55)':'rgba(60,230,160,.45)')+')'});}
 return {AD,SIRA,C,kod,ad,simge,on,yukle,AK,secilmis,uni,aura,FC:FC.replace('#include <map_fragment>','')};
})();
/* 744 bunu çizim anında çağırır */
function kutsalSimge1074(it,sil){return KUTSAL1074?KUTSAL1074.simge(it,sil):null;}
