/* ===== x154 · Hacimsel ışık ve toz (V1-16) =====
   Zindan: geçit/duvar açıklığına yönelen ≤8 hacimsel huzme ve taş üstünde kırık pencere izdüşümü (iki InstancedMesh).
   Tek Points içinde yukarı süzülen toz ve ayak hizasında kayan alçak sis (≤192 örnek), zeminin gerçek yüksekliğine bağlı.
   Gerçek ışık yok, kare başına new yok; LOW/FX kapalı ve FGOV>=3'te gizli, FGOV>=2/reduced-motion'da parçacıklar kapalı.
   Kale pencereleri ve kaynak oyun ızgarası değişmez; seed'e bağlı görsel yerleşim bölgeyle kalkar. */
const LT154={cap:8,dust:24,mat:{},geo:{},tex:{},t:0,pulse:[],dm:null,uT:{value:0}};
var WN154=WN154||[];/* kale pencereleri (var: kale bu modülden önce kurulur, TDZ olmasın): [x,y,z,nx,nz] (kale21 win() doldurur) */
function lxTex154(k){if(LT154.tex[k])return LT154.tex[k];const c=document.createElement('canvas'),g=c.getContext('2d');
 if(k==='b'){c.width=32;c.height=128;const im=g.createImageData(32,128);
  for(let y=0;y<128;y++){const v=y/127;/* v=0 üstteki açıklık, v=1 zemin */
   const fv=Math.min(1,v*13)*(.94-.46*v)*Math.min(1,(1-v)*6);
   for(let x=0;x<32;x++){const u=Math.abs(x/31-.5)*2,fu=Math.pow(Math.max(0,1-u*u),1.85);
    const stria=.78+.22*Math.cos((u*.8+v*.065)*Math.PI*2),a=Math.max(0,Math.min(1,fu*fv*stria));const o=(y*32+x)*4;im.data[o]=im.data[o+1]=im.data[o+2]=255;im.data[o+3]=a*255;}}
  g.putImageData(im,0,0);}
 else{c.width=c.height=64;const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64);}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return LT154.tex[k]=t;}
function lxMat154(k){if(LT154.mat[k])return LT154.mat[k];
 const o={map:lxTex154(k==='h'?'p':k),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:true};
 if(k==='b'){o.color=0x86a8b6;o.opacity=.18;}else if(k==='p'){o.color=0x86a8b6;o.opacity=.25;o.polygonOffset=true;o.polygonOffsetFactor=-4;o.polygonOffsetUnits=-4;}
 else{o.color=0xffa850;o.opacity=.6;}
 const m=new THREE.MeshBasicMaterial(o);
 if(k==='p'){/* Kırık kemerli pencerenin gölgesi. Kale halesinin ortak radial dokusu değiştirilmez. */
  m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   #ifdef USE_MAP
    vec2 q154=vUv*2.-1.;float bars154=smoothstep(.025,.085,abs(q154.y))*
     smoothstep(.022,.07,abs(abs(q154.x)-.30));
    float lintel154=smoothstep(.018,.08,abs(q154.x+.52-.20*q154.y*q154.y));
    diffuseColor.a*=.45+.55*bars154*lintel154;
   #endif`);};
  m.customProgramCacheKey=()=> '154_stone_projection_v2';}
 return LT154.mat[k]=m;}
/* İki çapraz, tek geçişli düzlem. İkisi aynı üst/alt ekseni paylaşır; UV her yüzün kendi dört köşesindedir. */
function lxBeamGeo154(){if(LT154.geo.b)return LT154.geo.b;const P=[],U=[],I=[];
 for(const a of[0,Math.PI/2]){const ca=Math.cos(a),sa=Math.sin(a);
  const V=[[-.86,0,0,0],[.86,0,1,0],[.30,1,1,1],[-.30,1,0,1]];
  for(let side=0;side<2;side++){const b=P.length/3;for(const[w,y,u,v]of V){P.push(w*ca-1.50*y,y,-w*sa);U.push(u,v);}
   if(side===0)I.push(b,b+1,b+2,b,b+2,b+3);else I.push(b,b+2,b+1,b,b+3,b+2);}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);return LT154.geo.b=g;}
function lxFlat154(rot){const k=rot?'f':'q';if(!LT154.geo[k]){const g=new THREE.PlaneGeometry(1,1);if(rot)g.rotateX(-Math.PI/2);LT154.geo[k]=g;}return LT154.geo[k];}
function lxGy154(z,x,y){return typeof gY10==='function'?gY10(x,y,z):0;}
/* Işığın zemindeki tüm 4 köşesi + kenarları açık, düşük eğimli taş üzerinde olmalı. */
function lxFoot154(z,x,y,rot,s){const ca=Math.cos(rot),sa=Math.sin(rot),y0=lxGy154(z,x,y);let lo=y0,hi=y0;
 for(let a=-1;a<=1;a+=.5)for(let b=-1;b<=1;b+=.5){const X=x+(a*1.16*ca+b*.80*sa)*s,Y=y+(-a*1.16*sa+b*.80*ca)*s;
  if(cellAt(z,Math.floor(X),Math.floor(Y))!==0)return null;const h=lxGy154(z,X,Y);if(!Number.isFinite(h))return null;lo=Math.min(lo,h);hi=Math.max(hi,h);}
 return hi-lo<=.17?{y0,yp:hi+.025}:null;}
function lxBeamClear154(z,x,y,rot,s){const c=Math.cos(rot),sn=Math.sin(rot);
 for(let i=0;i<=5;i++){const h=i/5,w=(.86-.56*h)*s,along=-1.50*h*s;
  /* Kiriş ekseni boyunca hem x hem z çapraz yüzleri duvar/pilaster dışındadır. */
  for(const t of[-1,-.5,0,.5,1]){for(const a of[0,1]){const X=x+along*c+t*w*(a?sn:c),Y=y-along*sn+t*w*(a?c:-sn);
    if(cellAt(z,Math.floor(X),Math.floor(Y))!==0)return false;}}}return true;}
function lxRoom154(z,r,rng,start){let best=null,score=-Infinity;
 const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
 for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){
  if(cellAt(z,x,y)!==0)continue;
  for(const[nx,nz]of dirs){if(cellAt(z,x-nx,y-nz)!==1)continue;
   const s=.91+rng()*.13,rot=Math.atan2(-nz,nx),X=x+.5+nx*1.49*s,Y=y+.5+nz*1.49*s;
   const f=lxFoot154(z,X,Y,rot,s);if(!f||!lxBeamClear154(z,X,Y,rot,s))continue;
   const d=Math.hypot(X-r.cx-.5,Y-r.cy-.5),sd=start?Math.hypot(X-z.start.x,Y-z.start.z):0;
   const q=rng()+Math.min(4,d)*.035-(start?Math.abs(sd-3.3)*.36:0);
   if(q>score){score=q;best={x:X,y:Y,rot,s,b:.84+rng()*.16,y0:f.y0,yp:f.yp,wall:true};}}}
 /* Geniş mağarada duvar bulunamazsa ortadaki güvenli çatlak. */
 if(!best)for(let t=0;t<22;t++){const x=r.x+1.3+rng()*Math.max(0,r.w-2.6),y=r.y+1.3+rng()*Math.max(0,r.h-2.6),rot=rng()*6.283185,s=.9+rng()*.12,f=lxFoot154(z,x,y,rot,s);
  if(f&&lxBeamClear154(z,x,y,rot,s)){best={x,y,rot,s,b:.83+rng()*.17,y0:f.y0,yp:f.yp,wall:false};break;}}
 return best;}
function lxChoose154(z){
 const rng=mulberry(((z.seed|0)^0x71e154)>>>0),R=[...new Set(z.rooms)].filter(r=>r.w>=5&&r.h>=5),L=[];
 const entry=R.find(r=>z.start&&z.start.x>=r.x&&z.start.x<r.x+r.w&&z.start.z>=r.y&&z.start.z<r.y+r.h);
 const n=Math.min(LT154.cap,Math.max(1,Math.round(R.length*.5)),R.length);
 if(entry){const i=R.indexOf(entry);R.splice(i,1);const o=lxRoom154(z,entry,rng,true);if(o)L.push(o);}
 for(let i=R.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[R[i],R[j]]=[R[j],R[i]];}
 for(const r of R){if(L.length>=n)break;const o=lxRoom154(z,r,rng,false);if(o)L.push(o);}
 return L;}
function lxTone154(z){const pal=[0xb1cce0,0x80c2b8,0xc6d9a7,0xf4aa77,0xbfa8df],p=z.biome5;
 return p&&p.amb==='snow'?0xb3d7f2:p&&p.amb==='ember'?0xedaf85:p&&p.amb==='sparkle'?0x9dcdea:pal[z.act|0]||pal[0];}
function lxDust154(){if(LT154.dm)return LT154.dm;const m=new THREE.PointsMaterial({size:.076,map:typeof softTex==='function'?softTex():null,color:0xb8d0d8,transparent:true,opacity:.48,depthWrite:false,blending:THREE.AdditiveBlending});
 m.onBeforeCompile=s=>{s.uniforms.uT=LT154.uT;
  s.vertexShader='uniform float uT;attribute vec4 aD;varying float vMist154;\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position;
   float ph=aD.x*6.283185,kind=step(aD.z,0.0),hand154=step(7.0,abs(aD.z)),short154=step(14.0,abs(aD.z)),ang=mod(abs(aD.z)-.001,7.0);
   vMist154=kind;vec2 ax=vec2(cos(ang),-sin(ang));vec2 cross154=vec2(-ax.y,ax.x);
   float h0=position.y-aD.w,h=mod(h0+uT*aD.y*.12,mix(2.55,mix(6.0,3.4,short154),hand154));
   vec2 drift=ax*(.11*sin(uT*.28+ph))+cross154*(.10*cos(uT*.23+ph));
   transformed.xz+=mix(ax*(-(h-h0)*.484*(1.-hand154))+drift,drift*1.5,kind);
   transformed.y=mix(aD.w+h,position.y+.025*sin(uT*.43+ph),kind);`)
   .replace('gl_PointSize = size;','gl_PointSize = size*mix(.84+.40*aD.y,9.0+2.2*aD.y,vMist154);');
  s.fragmentShader='varying float vMist154;\n'+s.fragmentShader.replace('#include <map_particle_fragment>',`#include <map_particle_fragment>
    float band154=1.-smoothstep(.04,.48,abs(gl_PointCoord.y-.5));
    diffuseColor.a*=mix(1.,.22*band154,vMist154);`);};
 m.customProgramCacheKey=()=> '154_ash_mist_dust_v2';return LT154.dm=m;}
function lxDress154(z){if(z?.hand557){lxDressHand154(z);return;}if(!z||z.lt154||z.kind!=='dungeon'||!z.rooms||!z.rooms.length||z.train||typeof THREE==='undefined'||LOW)return;z.lt154=1;
 const L=lxChoose154(z);if(!L.length)return;
 const tone=lxTone154(z);lxMat154('b').color.setHex(tone);lxMat154('p').color.setHex(tone);lxDust154().color.setHex(tone);
 const D=new THREE.Object3D(),C=new THREE.Color(),n=L.length;
 const bm=new THREE.InstancedMesh(lxBeamGeo154(),lxMat154('b'),n);bm.name='lt154b';const pm=new THREE.InstancedMesh(lxFlat154(1),lxMat154('p'),n);pm.name='lt154p';
 L.forEach((o,i)=>{D.position.set(o.x,o.y0,o.y);D.rotation.set(0,o.rot,0);D.scale.set(o.s,3.1,o.s);D.updateMatrix();bm.setMatrixAt(i,D.matrix);
  D.position.set(o.x,o.yp+i*.0004,o.y);D.rotation.set(0,o.rot,0);D.scale.set(2.32*o.s,1,1.60*o.s);D.updateMatrix();pm.setMatrixAt(i,D.matrix);
  C.setRGB(o.b,o.b,o.b);if(i%3===1)C.setRGB(o.b,o.b*.80,o.b*.64);pm.setColorAt(i,C);bm.setColorAt(i,C);});
 for(const m of[bm,pm]){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.frustumCulled=false;m.renderOrder=3;z.group.add(m);}
 const pt=lxAirPoints154(z,L,false);z.lt154n=n;z.air154={bm,pm,pt,tone};}
/* İlk iki mahzenin özel kafes ve ışığına dokunmadan, mevcut iki yüzlü geniş
   silindir yerine tek çağrıda dokulu huzme + izdüşüm. İkinci çağrı toz/sistir.
   Eski silindir LOW/FX kapalı/FGOV>=3 için aynen saklanır. */
function lxHandGeo154(){if(LT154.geo.hand)return LT154.geo.hand;const P=[],U=[],I=[];
 for(const a of[0,Math.PI/2]){const ca=Math.cos(a),sa=Math.sin(a),V=[[-1,0,0,0],[1,0,1,0],[.70,1,1,1],[-.70,1,0,1]];
  for(let side=0;side<2;side++){const b=P.length/3;for(const[w,y,u,v]of V){P.push(w*ca,y,-w*sa);U.push(u,v);}if(side)I.push(b,b+2,b+1,b,b+3,b+2);else I.push(b,b+1,b+2,b,b+2,b+3);}}
 const b=P.length/3;P.push(-.70,.0025,-.48,-.70,.0025,.48,.70,.0025,.48,.70,.0025,-.48);U.push(0,2,0,3,1,3,1,2);I.push(b,b+1,b+2,b,b+2,b+3);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);return LT154.geo.hand=g;}
function lxHandMat154(){if(LT154.mat.hand)return LT154.mat.hand;
 const ground=lxTex154('p'),m=new THREE.MeshBasicMaterial({map:lxTex154('b'),color:0xffffff,opacity:.25,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:true});
 m.onBeforeCompile=s=>{s.uniforms.uGround154={value:ground};s.fragmentShader='uniform sampler2D uGround154;\n'+s.fragmentShader.replace('#include <map_fragment>',`
  #ifdef USE_MAP
   if(vUv.y>1.5){vec2 uv154=vec2(vUv.x,vUv.y-2.);vec2 q154=uv154*2.-1.;
    float bars154=smoothstep(.025,.085,abs(q154.y))*smoothstep(.022,.07,abs(abs(q154.x)-.30));
    float lintel154=smoothstep(.018,.08,abs(q154.x+.52-.20*q154.y*q154.y));
    diffuseColor*=texture2D(uGround154,uv154);diffuseColor.a*=.50+.50*bars154*lintel154;
   }else {diffuseColor*=texture2D(map,vUv);}
  #endif`);};
 m.customProgramCacheKey=()=> '154_authored_shaft_gobo_v1';return LT154.mat.hand=m;}
function lxDressHand154(z){if(z.air154||LOW||!z.sh557?.length||typeof geo557!=='function'||typeof mats557!=='function')return;
 const old=z.group.children.filter(m=>m.geometry===geo557().shaft&&m.material===mats557().shaft),L=[];
 for(const a of z.sh557){if(L.length>=LT154.cap)break;const m=old.find(m=>Math.abs(m.position.x-a.x)<.01&&Math.abs(m.position.z-a.z)<.01);
  /* 596 ilk mahzendeki düz silindiri özellikle kaldırıp mevcut soğuk ışığı
     kafesin yanına taşıdı. O sanat kararını koru: dar, yumuşak huzme gerçek
     ışığın konumundan gelir; ikinci bir ışık veya eski silindir yaratılmaz. */
  const cold=!m&&z.hand557===1&&z.art596&&SET.kafes596!==false&&(z.lights||[]).find(l=>l.c===0x91c0dd&&Math.abs(l.x-a.x)<1.4&&Math.abs(l.z-a.z)<1.4);
  if(!m&&!cold)continue;const x=cold?cold.x:a.x,y=cold?cold.z:a.z,f=lxFoot154(z,x,y,0,cold?.95:1.45);if(!f)continue;
  L.push({x,y,rot:0,s:cold?.66:1,b:cold?.86:Math.max(.62,Math.min(1,a.i||1)),y0:f.y0,yp:f.yp,original:m,cold:!!cold});}
 if(!L.length)return;
 /* Kafes Ağzı: İlk Kamp / Çöken Kapı Evi / Kül Şapeli; Çıkrık Kuyusu:
    Zincir Galerisi / Günler Duvarı / Batı Mezarı. Odaya özgü üç küçük
    açıklık, gerçek taş ve duvarlara göre seçilir. Yeni ışık/kat nesnesi yok. */
 const keys=z.hand557===1?['c','e','f']:['b','c','e1'],colors=z.hand557===1?[0xc6d8e3,0xb5c7dc,0xf1c998]:[0xa8c8d3,0xd8c49e,0xbcb6d9],rng=mulberry(((z.seed|0)^0x154a57)>>>0);
 for(let i=0;i<keys.length;i++){const r=z.rooms.find(r=>r.k557===keys[i]);if(!r)continue;const o=lxRoom154(z,r,rng,false);if(!o)continue;
  if(!lxFoot154(z,o.x,o.y,o.rot,.85))continue;L.push({...o,s:.56,b:.94,extra:true,height:i===2?4.35:3.85,tint:colors[i]});}
 seeded(((z.seed|0)^0x154557)>>>0,()=>{const tone=L.some(o=>o.cold)?0x91c0dd:0xffd8a8,D=new THREE.Object3D(),C=new THREE.Color(),n=L.length,bm=new THREE.InstancedMesh(lxHandGeo154(),lxHandMat154(),n);
 bm.name='lt154hand';bm.frustumCulled=false;bm.renderOrder=3;L.forEach((o,i)=>{D.position.set(o.x,o.y0,o.y);D.rotation.set(0,o.rot,0);D.scale.set(2.4*o.s,o.height||12,2.4*o.s);D.updateMatrix();bm.setMatrixAt(i,D.matrix);C.setHex(o.tint||tone).multiplyScalar(o.b);bm.setColorAt(i,C);});
 bm.instanceMatrix.needsUpdate=true;bm.instanceColor.needsUpdate=true;z.group.add(bm);
 const pt=lxAirPoints154(z,L,true),original=L.map(o=>o.original).filter(Boolean);z.lt154n=n;z.air154={bm,pm:bm,pt,tone,hand:true,cold:L.some(o=>o.cold),original};
 const enabled=FX13.on&&FGOV.lv<3;bm.visible=enabled;pt.visible=enabled&&FGOV.lv<2&&!SET.nf12&&!KOR182.reduce.matches;for(const o of original)o.visible=!enabled;});}
function lxAirPoints154(z,L,hand){
 /* Aynı tek Points çağrısı: 18 ince kül zerresi ve 6 geniş, alçak sis lifi/huzme. */
 const N=L.length*LT154.dust,pos=new Float32Array(N*3),ad=new Float32Array(N*4),rng=mulberry(((z.seed|0)^0x2d154)>>>0);let k=0;
 L.forEach(o=>{const c=Math.cos(o.rot),s=Math.sin(o.rot),ang=(o.rot+6.283185307)%6.283185307+.001+(o.extra?14:hand?7:0);
  for(let j=0;j<LT154.dust;j++){const fog=j>=LT154.dust-6,h=fog?0:rng()*(o.extra?3.4:hand?6:2.55),w=(rng()-.5)*(fog?1.1:hand?1.8:.7)*o.s;
   const lx=fog?(rng()-.5)*1.35*o.s:hand?(rng()-.5)*1.8:-h*.484+(.5-rng())*.40*o.s,lz=w;
   const x=o.x+lx*c+lz*s,y=o.y-lx*s+lz*c,y0=fog?lxGy154(z,x,y):o.y0;
   pos[k*3]=x;pos[k*3+1]=y0+(fog?.13+rng()*.09:h);pos[k*3+2]=y;
   ad[k*4]=rng();ad[k*4+1]=.4+rng()*.9;ad[k*4+2]=fog?-ang:ang;ad[k*4+3]=y0;k++;}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aD',new THREE.BufferAttribute(ad,4));
 const pt=new THREE.Points(g,lxDust154());pt.name='lt154air';pt.userData.terFixed285=1;pt.frustumCulled=false;pt.renderOrder=4;z.group.add(pt);
 return pt;}
function lxHalo154(z){if(!z||z.hl154||z.kind!=='town'||LOW||typeof THREE==='undefined')return;z.hl154=1;
 const L=[];
 for(const h of z.houses||[]){if(!h.n3)continue;const cx=h.cx!=null?h.cx:h.x+h.w/2,cz=h.cz!=null?h.cz:h.y+h.h/2,ry=h.ry!=null?h.ry:Math.atan2(30-cx,26-cz),sn=Math.sin(ry),cs=Math.cos(ry),w=h.w,d=h.h;
  for(const kx of[-1,1]){const lx=kx*Math.min(w/2-1.15,2.5),lz=d/2+.5;L.push([cx+lx*cs+lz*sn,2.81,cz-lx*sn+lz*cs,ry,1]);}}
 for(const o of WN154)L.push([o[0],o[1],o[2],Math.atan2(o[3],o[4]),.8]);
 WN154.length=0;if(!L.length)return;
const m=new THREE.InstancedMesh(lxFlat154(0),lxMat154('h'),L.length);m.name='hl154';const D=new THREE.Object3D(),C=new THREE.Color();
 L.forEach((o,i)=>{D.position.set(o[0],o[1],o[2]);D.rotation.set(0,o[3],0);D.scale.set(2.8*o[4],2.2*o[4],1);D.updateMatrix();m.setMatrixAt(i,D.matrix);const j=.7+((i*37)%10)/33;C.setRGB(j,j*.97,j*.9);m.setColorAt(i,C);});
 m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.frustumCulled=false;m.renderOrder=3;z.group.add(m);z.hl154n=L.length;}
{const _ef=enterFloor;enterFloor=function(){const b=Z;const r=_ef.apply(this,arguments);try{if(Z!==b&&Z&&Z.kind==='dungeon')lxDress154(Z);}catch(e){console.warn('lt154',e);}return r;};}
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{if(z&&z.kind==='town')lxHalo154(z);else if(z&&z.kind==='dungeon')lxDress154(z);}catch(e){console.warn('lt154',e);}return r;};}
XTICK.push(dt=>{const air=Z&&Z.air154;if(!air)return;
 const enabled=!LOW&&FGOV.lv<3&&FX13.on,quiet=SET.nf12||KOR182.reduce.matches;
 air.pt.visible=enabled&&!quiet&&FGOV.lv<2;
 air.bm.visible=air.pm.visible=enabled;if(air.hand)for(const o of air.original)o.visible=!enabled;
 if(!enabled)return;
 if(LT154.zone!==Z){LT154.zone=Z;if(!air.hand){air.bm.material.color.setHex(air.tone);air.pm.material.color.setHex(air.tone);}air.pt.material.color.setHex(air.tone);}
 if(!quiet)LT154.t+=dt;
 LT154.uT.value=LT154.t;
 const a=Math.sin(LT154.t*.53)+.28*Math.sin(LT154.t*1.37);
 air.bm.material.opacity=(air.cold?.255:air.hand?.29:.235)+.024*a;if(!air.hand)air.pm.material.opacity=.275+.016*a;});
