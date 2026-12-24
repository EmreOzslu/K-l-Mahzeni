/* 1017 · Siluet gölgesi (V10-GORSEL 1, 2, 5): kahramanın, düşmanın ve patronun kendi gövdesi, silahı ve pelerini en yakın iki ateşten yere yatar;
   ayak dibine de yumuşak temas koyuluğu iner. Gövde, animasyonuyla aynı karede, oyuncunun çevresini kaplayan tek küçük dokuya basılır (kırmızı ve yeşil iki ışık,
   mavi uca doğru yumuşama, alfa temas); sonra zemine tek çarpma çizimiyle serilir. Boyalı ışık havuzlarından (904) SONRA çizildiği için onları da keser.
   Üst üste binen gövdeler en koyuyu alır, iki kat kararmaz. Duvar ardındaki ateş gölge düşürmez, gölge duvarı geçmez, uçuruma düşmez.
   Sıradan düşman tür başına tek çizim (1011'in kemik dokusu), kahraman ve patron parça başına tek. Yeni ışık yok, gölge haritası yok, kare başına new yok.
   Kalite kademesi düştükçe önce ikinci ışık, sonra uzaktaki gövdeler bırakılır; kahramanın gölgesi hep kalır. LOW'da kapalı. Kapatma: SET.siluet1017=false ya da ?c1017=0 · __km1017() */
const SILUET1017=(()=>{
 const S={off:/[?&]c1017=0\b/.test(location.search),n:0,grup:0,tek:0,err:null,z:null,cx:1e9,cz:1e9,ms:0};
 if(S.off||typeof renderer==='undefined'||!renderer||!renderer.capabilities.isWebGL2||LOW)return S;
 const EN=34,PX=MOBILE?448:704,KAP=48,YOK=new THREE.Vector4();
 const on=()=>!LOW&&SET.siluet1017!==false&&MODE==='play'&&!!Z&&!!P&&!!P.rig&&!!Z.group;
 const RT=new THREE.WebGLRenderTarget(PX,PX,{depthBuffer:false,stencilBuffer:false,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter});RT.texture.name='siluet1017';
 const SG=new THREE.Scene(),KAM=new THREE.OrthographicCamera(-1,1,1,-1,0,1);SG.matrixWorldAutoUpdate=SG.autoUpdate=false;KAM.matrixAutoUpdate=false;
 const U={C:{value:new THREE.Vector4(0,0,2/EN,1)}};
 /* iL: ışık x, etkin yükseklik, z, koyuluk · iG: zemin y, boy, gölge tavanı (m), kanal (0,1 ışık · 2 temas) */
 const GOV=`uniform vec4 C;attribute vec4 iL;attribute vec4 iG;varying vec4 vK;
void yatir(vec3 w){float h=max(0.,w.y-iG.x);vec2 p=w.xz;
 if(iG.w>1.5){vK=vec4(0.,0.,0.,iL.w*(1.-smoothstep(.03,.62,h)));}
 else{vec2 d=p-iL.xz;float l=length(d)+1e-4,k=l*h/max(.35,iL.y-h*.72);k=iG.z*(1.-exp(-k/iG.z));p+=d/l*k;float u=clamp(h/iG.y,0.,1.),a=iL.w*(1.-u*u*.35);vK=iG.w<.5?vec4(a,0.,u,0.):vec4(0.,a,u,0.);}
 gl_Position=iL.w<.01?vec4(2.,2.,2.,1.):vec4((p-C.xy)*C.z,0.,1.);}
`;
 const mal=(vs,u,ad)=>{const m=new THREE.ShaderMaterial({uniforms:Object.assign({C:U.C},u),vertexShader:vs,fragmentShader:'varying vec4 vK;void main(){gl_FragColor=vK;}',side:THREE.DoubleSide,depthTest:false,depthWrite:false,transparent:true,fog:false,toneMapped:false,
  blending:THREE.CustomBlending,blendEquation:THREE.MaxEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor});m.name=ad;return m;};
 const TEKV=GOV+`#include <common>
#include <skinning_pars_vertex>
void main(){vec3 transformed=position;
#ifdef USE_SKINNING
#include <skinbase_vertex>
#include <skinning_vertex>
#endif
yatir((modelMatrix*vec4(transformed,1.)).xyz);}`;
 const MD=mal(TEKV,{},'siluet1017d'),MK=mal(TEKV,{},'siluet1017k');
 let MT=null;/* toplu: kemikler 1011'in dokusundan, doğrudan dünya uzayında */
 const toplu=()=>MT||(MT=mal(GOV+`uniform highp sampler2D u1011;attribute float iB;attribute vec4 skinIndex,skinWeight;
mat4 km(float i){int k=(int(i+.5)+int(iB+.5))*4;ivec2 q=ivec2(k%256,k/256);return mat4(texelFetch(u1011,q,0),texelFetch(u1011,q+ivec2(1,0),0),texelFetch(u1011,q+ivec2(2,0),0),texelFetch(u1011,q+ivec2(3,0),0));}
void main(){vec4 p=vec4(position,1.);yatir((km(skinIndex.x)*p*skinWeight.x+km(skinIndex.y)*p*skinWeight.y+km(skinIndex.z)*p*skinWeight.z+km(skinIndex.w)*p*skinWeight.w).xyz);}`,{u1011:TOPLU1011.U},'siluet1017t'));
 const oz=(n,w)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(n*w),w);a.setUsage(THREE.DynamicDrawUsage);return a;};
 function geo(g,kemik,A){const o=new THREE.InstancedBufferGeometry();for(const k of kemik?['position','skinIndex','skinWeight']:['position'])if(g.attributes[k])o.setAttribute(k,g.attributes[k]);if(g.index)o.setIndex(g.index);for(const k in A)o.setAttribute(k,A[k]);o.instanceCount=0;o.dispose=()=>{};return o;}
 const bos=o=>{SG.remove(o);THREE.BufferGeometry.prototype.dispose.call(o.geometry);};
 const sabit=o=>{o.frustumCulled=false;o.matrixAutoUpdate=false;o.matrixWorldNeedsUpdate=false;o.updateMatrixWorld=()=>{};return o;};
 /* ---- gövdeler ---- */
 const L=[],BD=[],W=new Float32Array(16),GOVDE=new WeakMap();let tT=0,hT=0,kare=0;
 const zemin=v=>v===0||v===2,duvar=(x,z)=>{const g=Z.grid;if(!g)return false;const i=Math.floor(x),j=Math.floor(z);return i<0||j<0||i>=Z.W||j>=Z.H||!zemin(g[j*Z.W+i]);};
 const yG=(x,z)=>typeof gY10==='function'&&Z.h10?gY10(x,z):0;
 function gor(x,z,X,Y){const dx=X-x,dz=Y-z,l=Math.hypot(dx,dz),n=Math.ceil(l/.4);for(let i=1;i<n;i++){const t=i/n;if(duvar(x+dx*t,z+dz*t))return t*l>.75?false:false;}return true;}
 function kayit(e){let b=GOVDE.get(e);if(!b){b={e,L:[],P:[],lt:0,s:[{l:null,a:0,h:0,c:1},{l:null,a:0,h:0,c:1}],iL:oz(3,4),iG:oz(3,4),q:0,var:0,k:-1};GOVDE.set(e,b);}return b;}
 const yakin=(a,b)=>a.g17-b.g17;
 function tara(){L.length=BD.length=0;const px=P.x,pz=P.z;
  for(const l of Z.lights||[]){if(!isFinite(l.x)||!isFinite(l.z)||l.kem)continue;const q=(l.x-px)**2+(l.z-pz)**2;if(q<330){l.g17=q;L.push(l);}}L.sort(yakin);if(L.length>14)L.length=14;
  const lv=FGOV.lv,mx=lv>=5?1:lv>=3?5:MOBILE?8:14;const ek=e=>{if(!e||!e.rig||!e.rig.root||e.gone)return;const q=(e.x-px)**2+(e.z-pz)**2;if(q<(e.boss?300:196)){e.g17=e===P?-1:e.boss?q*.2:q;BD.push(e);}};
  ek(P);for(const e of Z.enemies||[])if(!e.rise)ek(e);for(const e of Z.allies||[])ek(e);if(Z.kind==='town')for(const e of Z.npcs||[])ek(e);BD.sort(yakin);if(BD.length>mx)BD.length=mx;}
 const uz=e=>e.boss&&typeof PATRONGOLGE1023!=='undefined'?PATRONGOLGE1023.uz(e):1;/* patronun gölgesi her fazda uzar */
 const boyu=e=>e===P?1.85:Math.max(1,Math.min(5,(e.d&&e.d.quad?1.25:1.8)*(e.rig.root.scale.x||1)));
 /* saniyede 10: hangi iki ateş, ne kadar koyu, gölge nereye kadar */
 function hedef(b){const e=b.e,x=e.x,z=e.z;let top=.2,n=L.length;for(let i=0;i<n;i++){const l=L[i],d=(l.x-x)**2+(l.z-z)**2,q=1-d/144;W[i]=q>0?Math.min(1.5,.5+(l.i||1)*.35)*q*q/(.55+d*.26):0;}
  for(let i=0;i<n;i++)if(W[i]>.02){if(!gor(L[i].x,L[i].z,x,z))W[i]=0;else top+=W[i];}
  let a=-1,c=-1,u=0;for(let i=0;i<n;i++){if(a<0||W[i]>W[a]){if(c>=0)u=Math.max(u,W[c]);c=a;a=i;}else if(c<0||W[i]>W[c]){if(c>=0)u=Math.max(u,W[c]);c=i;}else u=Math.max(u,W[i]);}
  if(FGOV.lv>=3)c=-1;const T=[a,c];for(const s of b.s)s.v=-1;
  for(const s of b.s)for(let k=0;k<2;k++)if(T[k]>=0&&s.l===L[T[k]]){s.v=T[k];T[k]=-1;}
  for(const s of b.s)if(s.v<0&&s.a<.03)for(let k=0;k<2;k++)if(T[k]>=0){s.l=L[T[k]];s.v=T[k];T[k]=-1;s.a=0;s.yeni=1;break;}
  for(const s of b.s){if(s.v<0){s.h=0;continue;}const l=s.l,w=W[s.v];s.h=w>.03?(s.v===a?Math.min(.97,.5+(w-u*.6)/top*1.5):Math.min(.7,Math.max(0,(w-u*.8)/W[a])*.8)):0;/* baskın ateşin gölgesi net, ikincisi eşlikçi */
   let dx=x-l.x,dz=z-l.z;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d;let t=.3;const ust=Math.min(4.6,boyu(e)*1.9)*uz(e);while(t<ust&&!duvar(x+dx*t,z+dz*t))t+=.22;s.ch=Math.max(.3,t-(t<ust?.12:0));if(s.yeni){s.c=s.ch;s.yeni=0;}}}
 function yaz(b,dt){const e=b.e,r=e===P&&e.rig.root?e.rig.root.position:e,x=e.x,z=e.z,g=yG(x,z),boy=boyu(e),A=b.iL.array,G=b.iG.array;
  const yuk=e===P?Math.max(0,r.y-g):Math.max(0,(e.rig.root.position.y||0)-g),sol=(e.dead?Math.max(0,1-(+e.dead||0)*.5):1)*(e.g17>130?Math.max(0,(196-e.g17)/66):1),k=Math.min(1,dt*7);b.var=0;
  for(let i=0;i<2;i++){const s=b.s[i],o=i*4;s.a+=(s.h-s.a)*k;s.c+=((s.ch||1)-s.c)*k;const l=s.l;if(!l){A[o+3]=0;continue;}
   let dx=x-l.x,dz=z-l.z,d=Math.hypot(dx,dz)||.01,lx=l.x,lz=l.z;if(d<1){lx=x-dx/d;lz=z-dz/d;}/* ateşin dibinde gölge dağılmasın */
   A[o]=lx;A[o+1]=Math.max(boy*.8,Math.max((l.y||1.6)+.5-g*0,boy*1.22,2.5)/uz(e));A[o+2]=lz;A[o+3]=s.a*sol*Math.min(1,d*1.4)/(1+yuk*.8);if(A[o+3]>.01)b.var=1;G[o]=g;G[o+1]=boy;G[o+2]=Math.max(.2,s.c);G[o+3]=i;}
  A[8]=x;A[9]=1;A[10]=z;A[11]=.82*sol/(1+yuk*3);G[8]=g;G[9]=boy;G[10]=1;G[11]=2;b.iL.needsUpdate=b.iG.needsUpdate=true;}
 /* kahraman, patron, yoldaş, kasabalı: görünen parçaları */
 const say=g=>g.attributes.position?g.attributes.position.count:0;
 function parcalar(b){const e=b.e,L2=[];const gez=o=>{if(!o.visible)return;const m=o.material;if(o.isMesh&&!o.isInstancedMesh&&m&&!Array.isArray(m)&&!m.isShaderMaterial&&!m.isMeshBasicMaterial&&m.blending===1&&(m.opacity>.55)&&say(o.geometry)>45&&!o.userData.ol)L2.push(o);for(const c of o.children)gez(c);};gez(e.rig.root);
  if(e===P&&typeof PELERIN694!=='undefined'&&PELERIN694.S&&PELERIN694.S.m&&PELERIN694.S.m.visible&&!L2.includes(PELERIN694.S.m))L2.push(PELERIN694.S.m);
  if(L2.length>18){L2.sort((x,y)=>say(y.geometry)-say(x.geometry));L2.length=18;}
  for(let i=b.P.length;i--;){const p=b.P[i];if(!L2.includes(p.src)||p.g!==p.src.geometry||p.sk!==(p.src.skeleton||null)){bos(p.o);b.P.splice(i,1);}}
  for(const o of L2)if(!b.P.some(p=>p.src===o)){const kem=o.isSkinnedMesh&&!!o.geometry.attributes.skinIndex,G=geo(o.geometry,kem,{iL:b.iL,iG:b.iG});const m=sabit(kem?new THREE.SkinnedMesh(G,MK):new THREE.Mesh(G,MD));m.matrixWorld=o.matrixWorld;if(kem){m.skeleton=o.skeleton;m.bindMode='detached';m.bindMatrix=o.bindMatrix;m.bindMatrixInverse=o.bindMatrixInverse;}G.instanceCount=3;m.visible=false;SG.add(m);b.P.push({src:o,g:o.geometry,sk:o.skeleton||null,o:m});}}
 const AGL=new Map();
 function toplam(){if(typeof TOPLU1011==='undefined'||!TOPLU1011.GR||!TOPLU1011.on)return;
  for(const[k,o]of AGL)if(!TOPLU1011.GR.has(k)){bos(o);AGL.delete(k);}else o.visible=false;
  for(const G of TOPLU1011.GR.values()){const Q=G.L;if(!Q.length)continue;let o=AGL.get(G.k);
   if(!o){o=sabit(new THREE.Mesh(geo(G.geo,1,{iB:oz(KAP,1),iL:oz(KAP,4),iG:oz(KAP,4)}),toplu()));SG.add(o);AGL.set(G.k,o);}
   const a=o.geometry.attributes,B=a.iB.array,A=a.iL.array,D=a.iG.array;let n=0;
   for(let j=0;j<Q.length;j+=4){const b=Q[j].b17;if(!b||b.k!==kare)continue;b.k=-1;/* çizildi */for(let i=0;i<3&&n<KAP;i++){if(b.iL.array[i*4+3]<.01)continue;B[n]=Q[j+2];for(let c=0;c<4;c++){A[n*4+c]=b.iL.array[i*4+c];D[n*4+c]=b.iG.array[i*4+c];}n++;}}
   o.geometry.instanceCount=n;o.visible=n>0;if(n){a.iB.needsUpdate=a.iL.needsUpdate=a.iG.needsUpdate=true;S.grup++;S.n+=n;}}}
 /* ---- zemine serme: yalnız zemin hücreleri, arazinin yüksekliğini izler ---- */
 const N=EN+1,yp=new Float32Array(N*N*12),ix=new Uint16Array(N*N*6),yg=new THREE.BufferGeometry();yg.setAttribute('position',new THREE.BufferAttribute(yp,3).setUsage(THREE.DynamicDrawUsage));yg.setIndex(new THREE.BufferAttribute(ix,1));
 for(let i=0;i<N*N;i++)ix.set([i*4,i*4+2,i*4+1,i*4+1,i*4+2,i*4+3],i*6);
 const UY={t:{value:RT.texture},C:U.C,g:{value:1},k:{value:1}};
 const ym=new THREE.ShaderMaterial({uniforms:UY,transparent:true,depthWrite:false,fog:false,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.ZeroFactor,blendDst:THREE.SrcColorFactor,blendEquation:THREE.AddEquation,
  vertexShader:'uniform vec4 C;varying vec2 v;void main(){vec4 q=viewMatrix*vec4(position,1.);v=(position.xz-C.xy)*C.z;gl_Position=projectionMatrix*q;/* derinlik 9 cm öne: döşemenin pürüzü gölgeyi delmesin */q.xyz*=1.-.09/length(q.xyz);vec4 o=projectionMatrix*q;gl_Position.z=o.z/o.w*gl_Position.w;}',
  fragmentShader:`uniform sampler2D t;uniform float g,k;varying vec2 v;
void main(){vec2 u=v*.5+.5;vec4 a=textureLod(t,u,3.);if(max(max(a.r,a.g),a.a)<.004)discard;
 float s=.85/float(textureSize(t,0).x),l=.1+min(1.,textureLod(t,u,2.).b)*1.7;vec2 e=vec2(s,s*.5)*exp2(l);
 vec4 b=(textureLod(t,u+e,l)+textureLod(t,u-e,l)+textureLod(t,u+vec2(-e.y,e.x),l)+textureLod(t,u+vec2(e.y,-e.x),l))*.25;
 float c=.78*max(b.a,a.a*.9),q=(1.-min(1.,b.r))*(1.-min(1.,b.g))*(1.-c),r=max(abs(v.x),abs(v.y));q=mix(1.,q*(.25+.75*q),k*(1.-smoothstep(.86,1.,r)));
 gl_FragColor=vec4(pow(mix(vec3(.085,.068,.066),vec3(1.),q),vec3(g)),1.);}`});ym.name='zemin1017';
 const YER=new THREE.Mesh(yg,ym);YER.name='siluet1017';YER.frustumCulled=false;YER.matrixAutoUpdate=false;YER.renderOrder=2.5;YER.visible=false;YER.userData.keep12=1;YER.raycast=()=>{};yg.setDrawRange(0,0);scene.add(YER);
 YER.onBeforeRender=()=>{UY.g.value=renderer.getRenderTarget()?1:.4545;};
 function ser(){S.z=Z;S.h=Z.h10;S.cx=Math.round(P.x);S.cz=Math.round(P.z);U.C.value.x=S.cx;U.C.value.y=S.cz;let n=0;const h=EN/2,g=Z.grid;
  for(let j=-h;j<h;j++)for(let i=-h;i<h;i++){const x=S.cx+i,z=S.cz+j;if(g&&(x<0||z<0||x>=Z.W||z>=Z.H||!zemin(g[z*Z.W+x])))continue;const o=n*12;for(let c=0;c<4;c++){const X=x+(c&1),Y=z+(c>>1);yp[o+c*3]=X;yp[o+c*3+1]=yG(x+((c&1)?.98:.02),z+((c>>1)?.98:.02))+.03;yp[o+c*3+2]=Y;}n++;}
  yg.attributes.position.needsUpdate=true;yg.setDrawRange(0,n*6);}
 /* saldırı uyarısı, tehlike alanı ve ayak halkası gölgenin üstünde kalır: okunurluk önce gelir */
 const UST=2.6,yuk=o=>{const m=o.material&&(Array.isArray(o.material)?o.material[0]:o.material);if(m&&m.transparent&&o.renderOrder<UST)o.renderOrder+=UST;},yukselt=L=>{if(L)for(const t of L)if(t&&t.g&&t.g.traverse&&!t.g.userData.u17){t.g.userData.u17=1;t.g.traverse(yuk);}};
 function halkalar(){for(const o of scene.children)if(o.name==='iz772'){if(o.renderOrder<UST)o.renderOrder+=UST;}else if(o.isInstancedMesh&&o.renderOrder<UST&&o.geometry&&/^(Circle|Ring)/.test(o.geometry.type))yuk(o);for(const e of Z.enemies||[])if(e.rig&&e.rig.root)for(const o of e.rig.root.children)if(o.isMesh&&o.renderOrder<UST&&/^(Circle|Ring)/.test(o.geometry.type))yuk(o);}
 const CR=new THREE.Color();let ic=0;
 function ciz(){kare++;const t0=performance.now(),dt=Math.min(.1,(t0-(S.son||t0))/1000);S.son=t0;S.n=S.grup=S.tek=0;
  if(S.z!==Z||S.h!==Z.h10||Math.abs(P.x-S.cx)>4||Math.abs(P.z-S.cz)>4)ser();
  tT-=dt;if(tT<=0||S.tz!==Z){tT=.2;S.tz=Z;tara();for(const e of BD){const b=kayit(e);if(e.rig.y760)e.rig.y760.b17=b;}halkalar();}yukselt(Z.tele);yukselt(Z.hazards);
  hT-=dt;const yen=hT<=0;if(yen)hT=.1;
  for(const e of BD){const b=kayit(e);if(!e.rig||!e.rig.root.visible||e.gone){b.k=-2;continue;}if(yen||b.z!==Z){b.z=Z;hedef(b);}yaz(b,dt);b.k=kare;}
  toplam();let but=FGOV.lv>=3?18:MOBILE?26:44;for(const c of S.acik||[])c.visible=false;const AC=S.acik||(S.acik=[]);AC.length=0;
  for(const e of BD){const b=kayit(e);if(b.k!==kare)continue;const y=e.rig.y760;if(y&&!e.boss&&!e.dead&&e!==P&&!y.material.transparent)continue;/* ekran dışında */
   if((b.lt-=dt)<=0||b.kok!==e.rig.root){b.lt=.4+Math.random()*.2;b.kok=e.rig.root;parcalar(b);}
   if(b.P.length>but)continue;but-=b.P.length;for(const p of b.P){const o=p.o;let s=p.src,g=s.visible;if(!g||s.geometry!==p.g){if(s.geometry!==p.g)b.lt=0;continue;}o.visible=true;AC.push(o);}S.tek+=b.P.length;}
  const rt=renderer.getRenderTarget(),ac=renderer.autoClear,al=renderer.getClearAlpha();renderer.getClearColor(CR);
  renderer.setRenderTarget(RT);renderer.setClearColor(0,0);renderer.autoClear=true;
  try{renderer.render(SG,KAM);}finally{renderer.setRenderTarget(rt);renderer.setClearColor(CR,al);renderer.autoClear=ac;}
  YER.visible=true;S.ms=S.ms*.95+(performance.now()-t0)*.05;}
 {const b=scene.onBeforeRender;scene.onBeforeRender=function(r,s,kam){const o=b.apply(this,arguments);if(ic)return o;if(kam!==camera||S.err||!on()){if(YER.visible)YER.visible=false;return o;}
   ic=1;try{ciz();}catch(x){YER.visible=false;S.err=String(x&&x.stack||x);console.warn('1017',x);}finally{ic=0;}return o;};}
 S.RT=RT;S.yer=YER;S.SG=SG;S.BD=BD;S.kayit=kayit;
 window.__km1017=v=>{if(v!=null)SET.siluet1017=!!v;return{on:on(),n:S.n,grup:S.grup,tek:S.tek,govde:BD.length,isik:L.length,ms:+S.ms.toFixed(2),err:S.err};};
 return S;
})();
