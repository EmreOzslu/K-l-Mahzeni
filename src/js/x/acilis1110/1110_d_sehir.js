/* 1110 · Kül Kalesi'nin yeni omurgası: Liman → Şehir Kapısı → Ana Yokuş → Kuyu Meydanı → kuzey tepede Konsey sarayı.
   Altı ana bina, görev kapıları ve sakinlerin ev numaraları (h0…h16) aynı kalır; yalnız dış mahalle evleri sokağa hizalanır.
   Parçalar tools/blender/acilis/{kasaba,saray}.py'den gelir. Tüm kent TEK malzeme (doku dizisi) ve 26 m'lik öbeklerle çizilir: görünen öbek başına bir çağrı.
   Fener ışığı kurulurken köşelere işlenir, yeni dinamik ışık yoktur. Oyuncunun önündeki kitle yumuşak bir pencereyle açılır. */
const KENT1110={hazir:0,feda:0,nesne:[],U:null,L:[],su:null};
const SOKAK1110=[/* x1,z1,x2,z2,yarı genişlik */[30,33,34,48,3.4],[34,48,34,64,3.2],[34,64,97,64,3],[66,64,66,79,3.4],[55,79.4,101,79.4,3.3],[78,63,78,34,2.6],[60,26,99,26,3.2],[66,33,98,33,1.4],[66,22.6,98,22.6,1.4],[12,64,34,64,2],[12.5,64,12.5,84,1.7],[61,11.9,99,11.9,1.3],[62,12,62,34,1.6]];
/* tür, x, z, yön (0 güneye, 1 doğuya, -1 batıya bakar); ilk 17 satır sakinlerin evleri (h0…h16) */
const EV1110=[['ev_a',65.8,17.1,0],['ev_b',73,17.1,0],['ev_c',79.9,17.1,0],['ev_d',86.8,17.1,0],['ev_e',94.2,17.1,0],['ev_f',71.2,43.4,1],['ev_b',85,42.2,-1],['ev_d',7.6,69.4,1],['ev_f',7.6,76.6,1],
 ['ev_c',42.3,57,0],['ev_b',49.2,57,0],['ev_e',56.6,57,0],['ev_a',63.6,57,0],['ev_f',70.3,57,0],['ev_d',85.6,57,0],['ev_c',92.5,57,0],['ev_e',82.6,72,0],
 ['ev_b',75.2,72,0],['ev_a',89.8,72,0],['ev_f',96.4,72,0],['ev_a',43,78.9,-1],['ev_b',43,86,-1],['ev_c',7.6,84,1],['ev_b',66.2,7,0],['ev_f',73.4,7,0],['ev_e',80.4,7,0],['ev_d',87.8,7,0],['ev_a',95,7,0],['ev_f',98.4,57,0]];
const OLCU1110={ev_a:[6.2,6.6],ev_b:[7,6.8],ev_c:[5.6,6.6],ev_d:[7,6.8],ev_e:[6.6,6.6],ev_f:[6,6.4],depo:[11,6]};
/* ---------- ızgara, kapılar, sakin durakları ---------- */
function izgara1110(z){const W=z.W,H=z.H,g=z.grid,kapa=(x0,y0,x1,y1)=>{for(let y=Math.max(0,Math.floor(y0));y<Math.min(H,Math.ceil(y1));y++)for(let x=Math.max(0,Math.floor(x0));x<Math.min(W,Math.ceil(x1));x++){const i=y*W+x;g[i]=1;z.bld.add(i);z.pil.delete(i);}},
  ac=(x0,y0,x1,y1)=>{for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*W+x;g[i]=0;z.bld.delete(i);z.pil.delete(i);}};KENT1110.kapa=kapa;
 /* eski evlerin ayak izi (45_town3 ile aynı hesap) */
 HOUSES3.forEach(([x,y,w,h])=>{const cx=x+w/2,cz=y+h/2,ry=Math.atan2(30-cx,26-cz),ca=Math.cos(ry),sa=Math.sin(ry),hw=w/2+.45,hh=h/2+.45,rad=Math.ceil(Math.hypot(hw,hh));
  for(let i=Math.max(2,Math.floor(cx-rad));i<=Math.min(W-3,Math.ceil(cx+rad));i++)for(let j=Math.max(2,Math.floor(cz-rad));j<=Math.min(H-3,Math.ceil(cz+rad));j++){const dx=i+.5-cx,dz=j+.5-cz;if(Math.abs(dx*ca-dz*sa)<=hw&&Math.abs(dx*sa+dz*ca)<=hh){g[j*W+i]=0;z.bld.delete(j*W+i);}}});
 z.houses=z.houses.filter(h=>!h.n3);
 EV1110.forEach(([t,x,zz,y],i)=>{const o=OLCU1110[t],w=y?o[1]:o[0],h=y?o[0]:o[1];kapa(x-w/2+.25,zz-h/2+.25,x+w/2-.25,zz+h/2-.25);const r={x:x-w/2,y:zz-h/2,w,h,cx:x,cz:zz,ry:0,n3:1,ev1110:1};z.houses.push(r);if(i<17)HOUSES3[i]=[r.x,r.y,w,h];});
 {const r={x:50.6,y:69,w:11,h:6,cx:56.1,cz:72,ry:0,n3:1,ev1110:1};kapa(50.8,69.2,61.4,74.8);z.houses.push(r);}
 /* eski iç sur → yeni sur, iki şehir kapısı */
 ac(2,50,60,52);ac(58,2,60,50);kapa(2,50,26,52);kapa(42,50,60,52);kapa(25.8,49,31,53);kapa(37,49,42.2,53);kapa(58,2,60,18);kapa(58,34,60,50);kapa(57,17.6,61,23);kapa(57,29,61,34.4);
 /* dış sur görünüşü (güney kenarı alçak taş kalır) */kapa(0,0,W,2);kapa(0,0,2,H);kapa(W-2,0,W,83);
 /* liman havuzu */kapa(56,83,W,H);
 for(const e of ESYA1110)if(e[5])kapa(e[1]-e[5],e[2]-(e[0]==='tezgah'?0:e[6]),e[1]+e[5],e[2]+e[6]);}
/* parça, x, z, yön°, ölçek, engel yarı en, yarı boy */
const ESYA1110=[['vinc',97,80.2,0,1,1,1],['depo',56.1,72,0,1],['sandik3',60.8,76.2,10,1,.6,.5],['fici3',52.9,76.4,0,1,.6,.5],['sandik3',98.6,76.6,-14,1,.6,.5],['fici3',93.4,81.2,20,1,.6,.5],['araba',62.6,69,14,1,.7,1.2],['sandal',61,85.2,78,1],['sandal',66.4,86.6,96,1],['araba',90.6,62.2,82,1,1.2,.7],
 ['fici3',46,61.2,0,1,.5,.4],['sandik3',66.9,61.1,0,1,.5,.4],['bank',36.4,72.6,180,1,.7,.2],['bank',22.4,62.2,0,1,.7,.2],['agac',48.4,66,70,.85,.4,.4],['agac',35.2,82.4,140,1.15,.4,.4],['agac',13.4,87.6,220,1,.4,.4],['agac',20.6,85.4,40,1.1,.4,.4],['agac',28.4,80.6,190,.9,.4,.4],['agac',63.6,44.8,20,1,.4,.4],['agac',97.2,41.8,120,1.1,.4,.4],['agac',94.8,36.8,300,.9,.4,.4],
 ['camasir',49,71.8,0,1],['camasir',66.4,47.6,90,1],['camasir',92.4,45.6,0,1],['sandik3',74.9,37.6,90,1,.4,.5],['fici3',81.2,38,0,1,.5,.4],['araba',64.6,30.2,170,1,.7,1.2],['fici3',63.6,20.4,0,1,.4,.4],
 ['tezgah',67,33,0,1,1.2,.4],['tezgah',71.6,23,0,1,1.2,.4],['tezgah',76.2,33,0,1,1.2,.4],['tezgah',80.8,23,0,1,1.2,.4],['tezgah',85.4,33,0,1,1.2,.4],['tezgah',90,23,0,1,1.2,.4],
 ['flama',34,56,0,1],['flama',34,61.2,0,1.05],['flama',66,70.4,0,1],['flama',66,74.6,0,1.05],['flama',78,52,0,.9],['flama',72,27.4,90,1.25],['flama',84,27.4,90,1.25],
 ['baba_',58.6,82.1,0,1.15],['baba_',63,82.1,0,1.15],['baba_',71,82.1,0,1.15],['baba_',76.4,82.1,0,1.15],['baba_',92.2,82.1,0,1.15],['baba_',98,82.1,0,1.15]];
const DIREK1110=[[31.4,54.4,90],[38,58.6,-90],[31.3,61.6,90],[40.2,67.2,180],[47.8,60.8,0],[53,67.2,180],[60.2,60.8,0],[62.2,67,180],[70,67.2,180],[74.2,60.8,0],[81.4,60.8,0],[89.2,60.8,0],[95.6,67.2,180],[62.2,76.2,90],[70.2,76,0],[79,75.9,0],[86.2,75.9,0],[93.2,75.9,0],[100.4,79,-90],[54.4,78,90],[74.6,48.4,90],[81.6,39,-90],[63.4,23.4,90],[63.4,34.8,90],[74.6,36.2,0],[82.6,20.9,0],[99.6,24,-90],[99.6,33,-90],[69.4,11,0],[84,11,0],[12.2,66.4,0],[11.4,80.2,90],[34.6,75.6,-90],[26,39.4,90],[35.6,38.4,-90],[28.8,46.4,90],[38.6,45.6,-90]];
/* ---------- tek malzeme ---------- */
const TAS1110=[/* ad: doku, renk, uv, kabartma, puruz, metal */['tas','nw_stone_1',0xb4b8b8,.34,1.1,.92,0],['siva','nf_sand_0',0xc3bba6,.30,.5,.95,0],['ahsap','em_wood',0x6b5a4c,.55,1,.86,0],['arduvaz','nr_slate_0',0x8b9aa6,.46,1.35,.62,0],['demir','rusty_metal_02',0x5c6266,.7,.7,.55,.55],['cam',null,0xffa23e,1,0,.4,0],['boya','old_planks_02',0x4f7f80,.8,.8,.7,0],
 ['tente','rough_linen',0xa2443a,1.1,.7,.95,0],['bez','rough_linen',0x85775c,1.1,.7,.95,0],['ip','hessian_230',0xa08c68,2,.8,1,0],['pirinc','rusty_metal_02',0xc79a4e,1,.3,.4,.8],['sancak','rough_linen',0x2f8086,1.2,.7,.95,0],['kiremit','nw_brick_0',0xb0664a,1.2,.6,.9,0],['kaya','em_cliff',0x6d7274,.12,1.2,.95,0]];
function kentMat1110(){if(KENT1110.mat)return KENT1110.mat;const N=TAS1110.length,ad=[...new Set(TAS1110.map(t=>t[1]).filter(Boolean))],B=LOW?256:512,lin=h=>{const c=new THREE.Color().setHex(h).convertSRGBToLinear();return c;};
 const dizi=(bos)=>{const d=new Uint8Array(B*B*4*ad.length);for(let i=0;i<d.length;i+=4){d[i]=bos[0];d[i+1]=bos[1];d[i+2]=bos[2];d[i+3]=255;}const t=new THREE.DataArrayTexture(d,B,B,ad.length);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=LOW?1:4;t.needsUpdate=true;return t;};
 const U=KENT1110.U={uD:{value:dizi([128,124,118])},uN:{value:LOW?null:dizi([128,128,255])},uR:{value:TAS1110.map(t=>{const c=lin(t[2]);return new THREE.Vector4(c.r,c.g,c.b,t[5]);})},uS:{value:TAS1110.map(t=>new THREE.Vector4(t[1]?ad.indexOf(t[1]):-1,t[3],LOW?0:t[4],t[6]))},uK:{value:new THREE.Vector4(0,0,0,0)},uG:{value:1},uSn:{value:0}};
 KENT1110.dokular=async()=>{const cv=document.createElement('canvas');cv.width=cv.height=B;const x=cv.getContext('2d',{willReadFrequently:true});const al=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s;});
  for(const [ek,t] of [['diff',U.uD.value],['nor',U.uN.value]]){if(!t)continue;for(let k=0;k<ad.length;k++){const im=await al('assets/tex/'+ad[k]+'_'+ek+'.webp');if(!im)continue;x.setTransform(1,0,0,1,0,0);if(ad[k]==='em_wood'){x.translate(B,0);x.rotate(Math.PI/2);}x.drawImage(im,0,0,B,B);t.image.data.set(x.getImageData(0,0,B,B).data,k*B*B*4);await 0;}t.needsUpdate=true;}};
 const m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.9,metalness:0});m.name='kent1110';if(!LOW)try{const g=gokyuzu1110(renderer);m.envMap=g.env;m.envMapIntensity=.85;g.kure.geometry.dispose();g.kure.material.dispose();KENT1110.gok=g;}catch(e){}
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aK;varying vec2 vU1;varying vec2 vK1;varying vec3 vW1;varying vec3 vNW1;').replace('#include <begin_vertex>','#include <begin_vertex>\nvU1=uv;vK1=aK;vW1=(modelMatrix*vec4(position,1.)).xyz;vNW1=mat3(modelMatrix)*normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uD;${LOW?'':'uniform sampler2DArray uN;'}uniform vec4 uR[${N}];uniform vec4 uS[${N}];uniform vec4 uK;uniform float uG,uSn;varying vec2 vU1;varying vec2 vK1;varying vec3 vW1;varying vec3 vNW1;
vec4 kR,kS;float kI;float wt1=0.;float h1110(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float n1110(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1110(i),h1110(i+vec2(1,0)),f.x),mix(h1110(i+vec2(0,1)),h1110(i+1.),f.x),f.y);}`)
  .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
if(uK.w>0.){vec3 a=cameraPosition,ab=uK.xyz-a;float t=dot(vW1-a,ab)/dot(ab,ab);if(t>0.&&t<.97&&vW1.y>.5){float r=uK.w*mix(.42,1.,t),d=length(vW1-(a+ab*t));float k=max(smoothstep(r*.62,r,d),smoothstep(1.5,.7,vW1.y));k=max(k,smoothstep(.90,.97,t));
 vec2 q=mod(floor(gl_FragCoord.xy),4.);float b=fract(dot(q,vec2(.5,.25))+dot(floor(q*.5),vec2(.125,.0625))+.03);if(k<b+.02)discard;}}`)
  .replace('#include <color_fragment>',`int ki=int(vK1.x+.5);kR=uR[ki];kS=uS[ki];vec3 dk=vec3(1.);vec2 kuv=vU1*kS.y;if(kS.x>=0.){dk=pow(texture(uD,vec3(kuv,kS.x)).rgb,vec3(2.2));dk=mix(dk,vec3(dot(dk,vec3(.3,.59,.11))),.62)*3.1;}
 float leke=n1110(vW1.xz*.31+vW1.y*.23)*.6+n1110(vW1.zx*1.3+vW1.yy*.9)*.4;vec3 tb=kR.rgb*vColor.rgb*dk;vec3 nw=normalize(vNW1);
 float alt=smoothstep(1.7,.0,vW1.y)*(1.-step(4.5,abs(vK1.x-3.)+4.*step(5.5,vK1.x)));tb*=mix(1.,.62+.3*leke,alt);tb*=.80+.36*leke;if(kS.x>=0.&&nw.y>.35)tb=mix(tb,vec3(.030,.040,.030)*(.6+leke),.42*smoothstep(.56,.80,leke)*step(vK1.x,3.5));
 wt1=smoothstep(.55,.95,nw.y)*smoothstep(.42,.66,leke)*.8;tb*=mix(.86,.55,wt1);if(ki==5)tb=vec3(.02);diffuseColor.rgb=tb;`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(kR.w*(.78+.3*leke),.05,1.);roughnessFactor=mix(roughnessFactor,.10,wt1);').replace('#include <metalnessmap_fragment>','float metalnessFactor=kS.w;')
  .replace('#include <normal_fragment_maps>',LOW?'':`if(kS.z>0.&&kS.x>=0.){vec3 mN=texture(uN,vec3(kuv,kS.x)).xyz*2.-1.;mN.xy*=kS.z*(1.-wt1*.8);vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 st0=dFdx(vU1),st1=dFdy(vU1);vec3 q1p=cross(q1,normal),q0p=cross(normal,q0);vec3 T1=q1p*st0.x+q0p*st1.x,B1=q1p*st0.y+q0p*st1.y;float de=max(dot(T1,T1),dot(B1,B1));float sc=de==0.?0.:inversesqrt(de);normal=normalize(T1*(mN.x*sc)+B1*(mN.y*sc)+normal*mN.z);}`)
  .replace('#include <emissivemap_fragment>',`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.50,.17)*vK1.y*uG*(.4+.6*vColor.a);if(ki==5){float ic=.65+.35*smoothstep(0.,.5,fract(vU1.y*.9))+.18*n1110(vU1*7.);totalEmissiveRadiance+=mix(vec3(.62,.13,.018),vec3(1.05,.40,.085),ic-.3)*vColor.r*ic*uG;}`)
  .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=vColor.a;reflectedLight.indirectSpecular*=vColor.a*vColor.a;');};
 m.customProgramCacheKey=()=>'kent1110'+(LOW?1:0);return KENT1110.mat=m;}
/* ---------- parça → öbek ---------- */
function parcalar1110(gl){const S={};const ix={};TAS1110.forEach((t,i)=>ix[t[0]]=i);gl.scene.updateMatrixWorld(true);
 const ekle=(ad,o)=>{const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,c=g.attributes.color,i=g.index,k=ix[(o.material.name||'').replace(/\.\d+$/,'')]??0;(S[ad]=S[ad]||[]).push({p,n,u,c,i:i?i.array:null,k,nv:p.count,ni:i?i.count:p.count});};
 for(const o of gl.scene.children){const ad=o.name.replace(/\.\d+$/,'');o.traverse(m=>{if(m.isMesh)ekle(ad,m);});}return S;}
function obek1110(L,fen,ad){let nv=0,ni=0;for(const e of L)for(const q of e.s){nv+=q.nv;ni+=q.ni;}const P=new Float32Array(nv*3),N=new Int8Array(nv*4),Uv=new Float32Array(nv*2),C=new Uint8Array(nv*4),K=new Float32Array(nv*2),I=new Uint32Array(ni);let v=0,j=0;
 for(const e of L){const a=e.yon*Math.PI/180,c=Math.cos(a),s=Math.sin(a),k=e.k||1,kx=(e.kx||1)*k,ton=e.ton||1,F=fen.filter(f=>Math.abs(f[0]-e.x)<13&&Math.abs(f[2]-e.z)<13);
  for(const q of e.s){const yan=q.k===5;for(let i=0;i<q.nv;i++){const x=q.p.getX(i)*kx,y=q.p.getY(i)*k,z=q.p.getZ(i)*k,nx=q.n.getX(i),ny=q.n.getY(i),nz=q.n.getZ(i),X=e.x+x*c+z*s,Y=(e.y||0)+y,Z=e.z-x*s+z*c,NX=nx*c+nz*s,NZ=-nx*s+nz*c;let w=0;
    if(!yan)for(const f of F){const dx=f[0]-X,dy=f[1]-Y,dz=f[2]-Z,d2=dx*dx+dy*dy+dz*dz;if(d2>81)continue;const d=Math.sqrt(d2)+.001,l=(dx*NX+dy*ny+dz*NZ)/d;w+=f[3]*Math.max(0,l*.82+.18)/(d2+.55)*Math.max(0,1-d2/81);}
    const o=v+i;P[o*3]=X;P[o*3+1]=Y;P[o*3+2]=Z;N[o*4]=NX*127;N[o*4+1]=ny*127;N[o*4+2]=NZ*127;Uv[o*2]=q.u.getX(i);Uv[o*2+1]=q.u.getY(i);const kk=q.c?1:0;C[o*4]=kk?Math.min(255,q.c.getX(i)*255*(yan?(e.isik??1):ton)):255;C[o*4+1]=kk?Math.min(255,q.c.getY(i)*255*ton):255;C[o*4+2]=kk?Math.min(255,q.c.getZ(i)*255*ton):255;C[o*4+3]=kk&&q.c.itemSize>3?q.c.getW(i)*255:255;K[o*2]=q.k;K[o*2+1]=Math.min(3,w);}
   if(q.i)for(let i=0;i<q.ni;i++)I[j+i]=q.i[i]+v;else for(let i=0;i<q.ni;i++)I[j+i]=i+v;v+=q.nv;j+=q.ni;}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,4,true));G.setAttribute('uv',new THREE.BufferAttribute(Uv,2));G.setAttribute('color',new THREE.BufferAttribute(C,4,true));G.setAttribute('aK',new THREE.BufferAttribute(K,2));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();
 const m=new THREE.Mesh(G,kentMat1110());m.name='kent1110_'+ad;Object.assign(m.userData,{k21:1,keep12:1,dyn:1,dyn17:1,noCol149:1,kent1110:1});m.matrixAutoUpdate=false;m.receiveShadow=true;return m;}
/* fenerler: [x,y,z,güç] — köşelere işlenen sıcak ışık ve yerdeki yansıma */
function fener1110(){const F=[];for(const [x,z,a] of DIREK1110){const r=a*Math.PI/180;F.push([x+.55*Math.sin(r),2.62,z+.55*Math.cos(r),5.2]);}
 for(const [t,x,z,y] of EV1110){const o=OLCU1110[t],r=y*Math.PI/2,fx=({ev_a:-.27,ev_b:1.13,ev_c:2.33,ev_d:3.03,ev_e:1.13,ev_f:-.07})[t],fz=o[1]/2+.3;F.push([x+fx*Math.cos(r)+fz*Math.sin(r),2.1,z-fx*Math.sin(r)+fz*Math.cos(r),2.1]);}
 for(const s of[-1,1]){F.push([34+s*4.35,3,52.9,6.5],[60.9,3,26+s*4.35,6.5],[56.1+s*2.1,2.4,75.3,3]);}F.push([78.2,2.05,79.6,3.4],[33,3,49,4],[35,3,49,4]);return F;}
async function kentKur1110(z){if(KENT1110.hazir||!z)return;KENT1110.hazir=1;
 const [ka,sa]=await Promise.all([OY1110.yukle('kasaba'),OY1110.yukle('saray')]);const S=parcalar1110(ka);KENT1110.S=S;const T=parcalar1110(sa).tepe;kentMat1110();
 const fen=KENT1110.L=fener1110(),D=[],h=(a,b)=>hash2(a|0,b|0,1110);
 const koy=(s,x,zz,yon,o)=>S[s]&&D.push(Object.assign({s:S[s],ad:s,x,z:zz,yon:yon||0},o));
 EV1110.forEach(([t,x,zz,y],i)=>koy(t,x,zz,y*90,{ton:.86+.26*h(i,3),isik:.75+.5*h(i,9)}));
 for(const e of ESYA1110)koy(e[0],e[1],e[2]+(e[0]==='tezgah'?.3:0),e[3],{k:e[4]});for(const d of DIREK1110)koy('direk',d[0],d[1],d[2]);
 const sur=(x0,z0,x1,z1,yon)=>{const B=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(B/6)),k=B/n/6;for(let i=0;i<n;i++)koy('sur',x0+(x1-x0)*(i+.5)/n,z0+(z1-z0)*(i+.5)/n,yon,{kx:k,ton:.92+.14*h(i,yon+x0)});};
 koy('kapi',34,51,0);koy('kapi',59,26,90);sur(2,51,26,51,0);sur(42,51,59,51,0);sur(59,2,59,18,90);sur(59,34,59,51,90);koy('kule',59,51,0);koy('kule',1.6,51,0);koy('kule',59,1.2,0);
 sur(2,1,102,1,0);sur(1,2,1,90,90);sur(103,2,103,83,90);for(const [x,zz] of[[1.2,1.2],[103,1.2],[103,80.6],[1.2,90.4],[30,.6]])if(x!==30)koy('kule',x,zz,0);
 for(let i=0;i<8;i++)koy('rihtim',58.9+i*5.8,82.7,0,{kx:.967});for(let i=0;i<2;i++)koy('rihtim',56,85.6+i*6,90);koy('masa',77,78.8,0);
 await new Promise(r=>setTimeout(r,0));
 const B=new Map();for(const d of D){const k=Math.floor(d.x/26)+','+Math.floor(d.z/26);(B.get(k)||B.set(k,[]).get(k)).push(d);}
 const G=new THREE.Group();G.name='kent1110';G.userData.k21=1;G.userData.keep12=1;G.userData.dyn=1;G.userData.noCol149=1;G.matrixAutoUpdate=false;
 for(const [k,L2] of B){G.add(obek1110(L2,fen,k));await new Promise(r=>setTimeout(r,0));}
 const sr=obek1110([{s:T,x:30,z:-1.2,yon:0,k:1,isik:1.1}],[[30-3.1,8,-3,5],[30+3.1,8,-3,5]],'saray');sr.name='saray1110';G.add(sr);
 G.add(yerIsik1110(fen));KENT1110.su=su1110(fen);G.add(KENT1110.su);KENT1110.grup=G;
 z.group.add(G);await KENT1110.dokular();KENT1110.hazir=2;
 for(const u of['kasaba','saray'])try{delete THREE.Cache.files['assets/kisi/'+u+'.glb'];}catch(e){}}
/* fener altındaki ıslak taş: tek örnekli çağrı, toplamalı */
function yerIsik1110(F){const g=new THREE.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,uniforms:{uG:KENT1110.U.uG},vertexShader:'attribute float aG;varying vec2 u;varying float g;varying vec2 w;void main(){u=uv*2.-1.;g=aG;vec4 p=instanceMatrix*vec4(position,1.);w=p.xz;gl_Position=projectionMatrix*modelViewMatrix*p;}',
  fragmentShader:'uniform float uG;varying vec2 u;varying float g;varying vec2 w;float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){float d=length(u),a=pow(max(0.,1.-d),2.2);float t=n(w*2.6)*.55+n(w*7.)*.45;gl_FragColor=vec4(vec3(1.,.47,.15)*a*g*uG*(.35+.9*t*t),1.);}'});
 const M=new THREE.InstancedMesh(g,m,F.length),d=new THREE.Object3D(),a=new Float32Array(F.length);F.forEach((f,i)=>{d.position.set(f[0],.035,f[2]);d.scale.setScalar(4.4+f[3]*.95);d.updateMatrix();M.setMatrixAt(i,d.matrix);a[i]=.045+f[3]*.022;});g.setAttribute('aG',new THREE.InstancedBufferAttribute(a,1));M.frustumCulled=false;M.renderOrder=2;M.name='yerisik1110';return M;}
/* liman suyu: koyu, küllü; rıhtım fenerleri suda uzar */
function su1110(F){const R=F.filter(f=>f[2]>74&&f[2]<83).slice(0,10);while(R.length<10)R.push([0,-9,0,0]);const g=new THREE.PlaneGeometry(320,260,1,1);g.rotateX(-Math.PI/2);g.translate(212,-1.15,82.6+130);
 const e=new THREE.PlaneGeometry(320,120);e.rotateX(-Math.PI/2);e.translate(264,-1.15,82.6-60);const n=x=>x.toNonIndexed(),a=n(g),b=n(e),q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute([...a.attributes.position.array,...b.attributes.position.array],3));
 const m=new THREE.ShaderMaterial({uniforms:{t:{value:0},uG:KENT1110.U.uG,F:{value:R.map(f=>new THREE.Vector4(f[0],f[1]+2.3,f[2],f[3]))},sis:{value:new THREE.Color(0x0c0c10)},sa:{value:28},sb:{value:49},gem:{value:new THREE.Vector4(0,0,0,0)},gun:{value:new THREE.Vector4(0,1,0,0)}},
  vertexShader:'varying vec3 P;void main(){vec4 w=modelMatrix*vec4(position,1.);P=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`uniform float t,uG,sa,sb;uniform vec4 F[10];uniform vec3 sis;uniform vec4 gem,gun;varying vec3 P;float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float y(vec2 p){p.y*=1.7;return n(p*.8+vec2(t*.23,t*.11))*.42+n(p*2.1-vec2(t*.41,-t*.29))*.30+n(p*5.3+vec2(-t*.7,t*.6))*.18+n(p*11.+vec2(t*.9,t*.8))*.10;}
  void main(){vec2 p=P.xz;float e=.07,a=y(p),dx=y(p+vec2(e,0.))-a,dz=y(p+vec2(0.,e))-a;vec3 N=normalize(vec3(-dx*.62,e*3.4,-dz*.62)),V=normalize(cameraPosition-P);float fr=.03+.97*pow(1.-max(dot(N,V),0.),5.);vec3 Rr=reflect(-V,N);
   vec3 c=mix(vec3(.006,.020,.025),vec3(.016,.046,.052),a);c+=vec3(.10,.17,.19)*fr*(.6+.8*smoothstep(-.2,.6,Rr.x));
   if(gun.w>0.){float gk=max(dot(normalize(vec3(Rr.x,Rr.y*.45,Rr.z)),gun.xyz),0.);c+=vec3(1.,.42,.16)*gun.w*fr*(pow(gk,9.)*.30+pow(gk,60.)*1.5);c+=vec3(.05,.085,.10)*gun.w*fr;}
   for(int i=0;i<10;i++){vec3 L=F[i].xyz-P;float d=length(L);c+=vec3(1.,.50,.18)*F[i].w*uG*(pow(max(dot(Rr,L/d),0.),60.)*.075/(d*.35+1.)+.0045/(d*d*.12+1.));}
   float ky=min(abs(p.y-82.7)+step(p.x,56.)*9.,abs(p.x-56.)+step(p.y,82.7)*9.);float kp=smoothstep(.55,.0,ky-.25*a)*smoothstep(.42,.62,n(p*2.2+t*.15));if(gem.w>0.){vec2 q=(p-gem.xy)/vec2(12.7,3.45);float g=length(q);kp=max(kp,smoothstep(.20,.0,abs(g-1.03-.10*a))*smoothstep(.40,.62,n(p*1.7-vec2(t*.4*gem.z,t*.1)))*.8);}
   c=mix(c,vec3(.16,.20,.20),kp*.55);float D=length(cameraPosition-P);c=mix(c,sis,smoothstep(sa,sb,D));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`});const o=new THREE.Mesh(q,m);o.name='su1110';o.frustumCulled=false;o.userData={k21:1,keep12:1,dyn:1,noCol149:1};return o;}
/* ---------- yerleşimi oyuna işle ---------- */
{const z=TOWN;if(z&&z.k21rb&&z.W===104&&!/[?&]c1110s=0/.test(location.search))try{
 /* zemin: sokaklar meydanla aynı sıcak taş; yosun yola taşmaz */
 {const _z=zw148;zw148=function(q){const t=_z.apply(this,arguments);if(q!==TOWN)return t;const d=t.image.data,W=q.W;for(let y=0;y<q.H;y++)for(let x=0;x<W;x++){const X=x+.5,Y=y+.5;let k=0;for(const [a,b,c,e,r] of SOKAK1110){const vx=c-a,vz=e-b,u=Math.min(1,Math.max(0,((X-a)*vx+(Y-b)*vz)/(vx*vx+vz*vz||1))),m=Math.hypot(X-a-vx*u,Y-b-vz*u)+(hash2(x,y,81)-.5)*.7;k=Math.max(k,1-Math.min(1,Math.max(0,(m-r+.6)/1.3)));}
   if(k>0){const i=(x+y*W)*4;d[i]=Math.max(d[i],150*k+40*k*hash2(x>>1,y>>1,82));d[i+1]*=1-.85*k;d[i+2]=d[i+2]*(1-k)+k*(70+60*hash2(x>>2,y>>2,83));d[i+3]=Math.min(255,d[i+3]*(1-.25*k));}}t.needsUpdate=true;return t;};}
 izgara1110(z);
 /* sakin durakları yeni sokaklara */
 if(typeof PATROL29!=='undefined'){const yaz=(a,b)=>{a.length=0;a.push(...b);};yaz(PATROL29[1],[[40,64],[98,64],[98,66.5],[66,66.5],[66,78],[56,78],[66,78],[66,64]]);yaz(PATROL29[2],[[62,25],[98,25],[98,30],[62,30]]);yaz(SWEEP29[1],[[33,55.5],[35.5,55.5],[34,64],[50,64],[44,67.5],[34,67],[11.5,64.5]]);yaz(SWEEP29[2],[[62,24.5],[79,25],[98,25],[97,35],[78,36.5],[63,36]]);
  yaz(FISH29,[[59.8,82.2],[62.2,82.2],[64.6,82.2]]);yaz(WASH29,[[93.8,82.2],[95.6,82.2]]);yaz(DOCK29,[[70,81.2],[72.4,81]]);}
 if(typeof YARDS3!=='undefined'){YARDS3.konut=[[69.9,13.2,'painted_wooden_bench',.48,0,1.65],[91.2,13.1,'planter_pot_clay',.48,0,.72]];YARDS3.rihtim=[[99.6,81.4,'wooden_crate_02',.66,.08,1.07],[53.4,80.6,'wine_barrel_01',.83,.1,.91],[54.5,81.3,'wooden_crate_02',.62,-.1,1.05]];}
 {const _h=hdoor29;hdoor29=function(i){const e=EV1110[i];if(!e||i>16)return _h.apply(this,arguments);const o=OLCU1110[e[0]],r=e[3]*Math.PI/2,kx=({ev_a:-1.4,ev_c:1.2,ev_d:1.9,ev_f:-1.2})[e[0]]||0,d=o[1]/2+1;return[e[1]+kx*Math.cos(r)+d*Math.sin(r),e[2]-kx*Math.sin(r)+d*Math.cos(r)];};}
 /* yolun ortasında kalan iki sakin */
 {const Y={gulbeyaz:[36.4,69.4],reis:[57.6,79.6]},S={};for(const k in NPC3){S[k]=NPC3[k];delete NPC3[k];}
  for(const k in Y){const N=S[k],i=z.inter.find(q=>q.kind==='npc3'&&q.label&&q.label.startsWith(N.n+' '));if(!i)continue;z.group.remove(i.g);z.inter=z.inter.filter(q=>q!==i);z.anim=z.anim.filter(a=>!(a.r&&a.r.root===i.g));z.labels=z.labels.filter(l=>l.t!==N.n);NPC3[k]=Object.assign({},N,{x:Y[k][0],y:Y[k][1]});}
  w6Npcs(z);for(const k in S)NPC3[k]=S[k];}
 /* eski dış mahalle gövdeleri, kanal şeridi ve deniz levhası kalkar; zemin + tuğla yeniden dizilir */
 for(const o of z.group.children.slice()){const u=o.userData||{},g=o.geometry;if(!o.isMesh||o.isInstancedMesh)continue;if(u.hr1110){z.group.remove(o);continue;}if(g&&g.type==='PlaneGeometry'&&o.position.x>=78&&o.position.z>=70&&g.parameters.width>=8){z.group.remove(o);g.dispose();}}
 for(const o of z.group.children.slice())if(o.isMesh&&!o.isInstancedMesh&&o.userData.k21&&o.geometry.attributes.position){const p=o.geometry.attributes.position;let ic=0;for(let i=0;i<p.count&&!ic;i+=3)if(p.getX(i)+o.position.x<60&&p.getZ(i)+o.position.z<52)ic=1;if(!ic){z.group.remove(o);o.geometry.dispose();}}
 const A=actMats('town'),M=new Set([].concat(A.floor||[],A.wall,A.cap).filter(Boolean));for(const o of z.group.children.slice())if((o.isInstancedMesh&&M.has(o.material))||(o.userData&&o.userData.fl148)){z.group.remove(o);}
 /* ev ve sur diplerinde döşeme açığı kalmasın: açık hücreye değen kapalı hücreler de taşlanır */
 {const W=z.W,g=z.grid,E=[];for(let y=1;y<83;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(g[i]&&z.bld.has(i)&&(x>=57||y>=48)){let k=0;for(let a=-1;a<2&&!k;a++)for(let b=-1;b<2;b++)if(!g[i+a+b*W]){k=1;break;}if(k)E.push(i);}}
  for(const i of E)g[i]=0;z.houses.push({x:56,y:83,w:48,h:9,n3:1,havuz:1});buildTiles(z);z.houses.pop();for(const i of E)g[i]=1;}
 z.lights=z.lights.filter(l=>!(l.c===0x3fe0cc&&l.z>82));
 /* pencere halesi: yeni evlerin gerçek pencereleri */
 {const _l=lxHalo154;lxHalo154=function(q){if(q!==TOWN)return _l.apply(this,arguments);const h=q.houses;q.houses=[];try{return _l.apply(this,arguments);}finally{q.houses=h;}};}
 /* eski düz saray cephesi (78) yerini gerçek tepeye bırakır */
 {const _b=build78;build78=function(q){const r=_b.apply(this,arguments);if(q===TOWN&&!q.s1110){q.s1110=1;for(const o of q.group.children)if(o.isMesh&&o.userData.f78&&o.geometry.attributes.position){const p=o.geometry.attributes.position;let n=0;for(let i=0;i<p.count;i++)if(p.getZ(i)<0){p.setXYZ(i,30,-60,20);n++;}if(n){p.needsUpdate=true;o.geometry.computeBoundingSphere();}}
   const l=q.labels.find(a=>a.t===T76('council'));if(l){l.x=30;l.z=3.4;l.y=7;}}return r;};}
 KENT1110.feda=1;
 const basla=()=>kentKur1110(TOWN).catch(e=>{console.warn('1110 kent',e);KENT1110.hazir=0;KENT1110.hata=(KENT1110.hata||0)+1;if(KENT1110.hata<4)setTimeout(basla,4000*KENT1110.hata);});KENT1110.basla=basla;setTimeout(basla,1200);
 ON.add('bolge',q=>{if(q===TOWN&&!KENT1110.hazir)basla();},0,'kent1110');
 /* boş yapı yerleri (720) taş döşemede düz gri levha gibi duruyordu: toprağa çekilir */
 let ars=0;const arsa=()=>{for(const m of(TOWN.group||scene).children)if(m.userData&&m.userData.insa720&&!m.userData.k1110){m.userData.k1110=1;const g=m.geometry,p=g.attributes.position,c=g.attributes.color;if(!c)continue;let en=0;for(let i=0;i<p.count;i++)en=Math.max(en,p.getY(i));if(en>1.5)continue;for(let i=0;i<p.count;i++){const k=p.getY(i)<.2?.34:.7;c.setXYZ(i,c.getX(i)*k,c.getY(i)*k*.92,c.getZ(i)*k*.8);}c.needsUpdate=true;}};
 /* geniş parçaların küresi kadraja hep değiyordu (saray 31 bin üçgen boşuna çiziliyordu): kutuyla sınanır; sinematikte hepsi açık */
 let ele=0,parca=null;const fr=new THREE.Frustum(),pm=new THREE.Matrix4();
 const eleme=()=>{if(!parca){parca=[];TOWN.group.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh&&/^(kent1110_|saray1110)/.test(m.name)){m.updateWorldMatrix(true,false);m.geometry.computeBoundingBox();parca.push([m,new THREE.Box3().copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld).expandByScalar(m.name==="saray1110"?.6:1.5)]);}});if(!parca.length)parca=null;return;}
  const hep=typeof IN27!=='undefined'&&IN27.on;if(!hep)fr.setFromProjectionMatrix(pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));for(const [m,b] of parca)m.visible=hep||fr.intersectsBox(b);};
 XTICK.push(dt=>{if(Z!==TOWN||!KENT1110.U)return;if((ars-=dt)<0){ars=2;arsa();}if((ele-=dt)<0||IN27.on){ele=.12;eleme();}const U=KENT1110.U,k=U.uK.value,i=typeof IN27!=='undefined'&&IN27.on;if(!i&&P)k.set(P.x,1.1,P.z,5.6);if(KENT1110.su){const u=KENT1110.su.material.uniforms;u.t.value+=dt;u.sis.value.copy(scene.fog.color);u.sa.value=scene.fog.near;u.sb.value=scene.fog.far;}
  const n=typeof GUN918!=='undefined'?GUN918.S.nt:1;U.uG.value=.72+.28*n;});
}catch(e){console.warn('1110 sehir',e);}}
