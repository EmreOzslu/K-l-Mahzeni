/* 698 · Canlı menü: Mahzen Salonu. Arkada ışığı önceden hesaplanmış durağan bir tablo (assets/ui/salon698.webp: tonozlu taş salon, bordo sancaklar, loş fenerler),
   önünde seçili kahraman canlı durur: nefes alır, pelerini dalgalanır. Boş yere basıp sürükleyince döner, bırakınca yavaşça yüzünü bize çevirir. Fare ya da parmak kaydıkça salon hafifçe kayar.
   Aynı resim CSS zemininde de vardır (99_zz213_esik.css); ikisi aynı kırpmayı kullanır, tuval gelince resim zıplamaz. Kırpma değişirse ikisi birlikte değişir (ODAK).
   Kendi küçük çizicisi vardır (oyun sahnesine dokunmaz), oyun başlayınca bütünüyle kapanır. Düşük kalitede yalnız resim kalır.
   Kapatma: SET.menu698=false ya da ?c698=0. */
const MENU698=(()=>{
 const T=THREE,off=/[?&]c698=0\b/.test(location.search),S={r:null,err:0,t:0,cls:'',rar:0,px:0,py:0,mx:0,my:0,n:0,hazir:0,ms:0,dn:0,dv:0,tut:0,bek:9,hx:.2,hs:.2},st=$('#startO');
 const on=()=>!off&&!S.err&&!LOW&&SET.menu698!==false&&st;
 const acik=()=>MODE==='title'&&!st.classList.contains('hide')&&!document.hidden;
 const GL=`uniform float t;const vec3 AY=vec3(.236,.165,-.958);
  float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){return n1(p)*.5+n1(p*2.1+3.)*.27+n1(p*4.3+7.)*.15+n1(p*8.7)*.08;}`;
 const VW=`varying vec3 w;`,GV=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,U={t:{value:0}};
 const FEN=new T.Vector3(2.02,1.6,.18);
 /* fener ve ay ışığı: kahraman, kaya, direk */
 const IS=`uniform vec3 fen;uniform vec4 avc;uniform float ti;`;
 /* kahramanın ışığı: renkler eşyanın kendi rengi kalsın diye anahtar ışık yansızdır; fener ve ay yalnız kenarda sıcak iz bırakır. pr pürüz, mt metallik */
 const TN=`vec3 stud(vec3 R,float pr){float k=mix(.12,.6,pr);return mix(vec3(.05,.045,.045),vec3(.26,.3,.37),smoothstep(-.35,.75,R.y))+vec3(1.15,1.08,.98)*smoothstep(.93-k,.99,dot(R,normalize(vec3(-.55,.6,.62))))*(1.-.62*pr)+vec3(.3,.38,.5)*smoothstep(.9-k,1.,dot(R,normalize(vec3(.88,.25,.35))))*(1.-.6*pr);}
  float ggx(vec3 N,vec3 V,vec3 L,float a){vec3 H=normalize(L+V);float h=max(0.,dot(N,H)),a2=a*a,d=h*h*(a2-1.)+1.;return a2/(3.1416*d*d)*max(0.,dot(N,L))*.25;}
  vec3 ten(vec3 al,vec3 N,vec3 w,float pr,float mt){al*=1.12/(1.+1.1*max(al.r,max(al.g,al.b)));/* yaldız ve gümüş patlamaz */pr=clamp(pr,.3,1.);vec3 V=normalize(cameraPosition-w),K=normalize(vec3(-.55,.55,.75)),D=normalize(vec3(.85,.18,.5)),A=normalize(AY),q=fen-w;float d2=dot(q,q),nv=max(0.,dot(N,V)),a=pr*pr;q=normalize(q);
   vec3 F=mix(vec3(.04),al,mt);F+=(max(vec3(1.-pr),F)-F)*pow(1.-nv,5.)*.6;vec3 fr=vec3(1.,.66,.36)*ti*.55/(.5+d2);
   vec3 c=al*(1.-.8*mt)*(vec3(1.32,1.25,1.15)*pow(max(0.,dot(N,K)*.8+.2),1.35)+vec3(.24,.29,.37)*max(0.,dot(N,D))+mix(vec3(.075,.068,.066),vec3(.13,.14,.17),N.y*.5+.5)+fr*max(0.,dot(N,q)));
   c+=F*(vec3(1.25,1.18,1.08)*min(4.,ggx(N,V,K,a))+vec3(.35,.42,.52)*min(3.,ggx(N,V,D,a))+fr*min(3.,ggx(N,V,q,a)));c+=F*stud(reflect(-V,N),pr)*mix(.35,1.,mt);
   /* ay arkadan: ince, sıcak kenar */c+=(al*.7+.05)*vec3(1.,.66,.4)*pow(1.-nv,3.5)*max(0.,dot(N,A)*.6+.5)*.75;
   vec3 e=avc.xyz-w;float e2=dot(e,e);e=normalize(e);c+=al*(max(0.,dot(N,e))*.85+.1)*vec3(.3,.8,1.4)*avc.w*.55/(.09+e2);return c;}`;
 const AVC=new T.Vector4(0,0,0,0);
 let RESIM=null;/* yüklenmeden tuval kurulmaz, o ana dek CSS zemini görünür */
 const mal=(o)=>new T.ShaderMaterial(Object.assign({},o,{uniforms:Object.assign({t:U.t,fen:{value:FEN},avc:{value:AVC},ti:S.ti||(S.ti={value:1})},o.uniforms||{})}));
 /* kahraman */
 function kahraman(cls,eq,yeni,ns){const E=KG170.C[cls],V=POZ688.v&&POZ688.v[cls];if(!E||!E.g||!V)return null;const s=clone170(E.g.scene),by={},pt={};s.traverse(o=>{if(o.isBone)by[o.name]=o;if(o.isMesh){let n=o.name,q=o;while(q&&!/^(kg|yg)_/.test(n)){q=q.parent;n=q?q.name:'';}if(n)pt[n]=o;}});
  const kf=s.children.filter(o=>o.isMesh&&o.name.startsWith('kafes_'));giydir(cls,pt,kf,eq,yeni);if(ns&&ns.on&&pt.kg_base&&typeof NISAN705!=='undefined'&&NISAN705.on())try{NISAN705.dik(ns.on,cls,pt.kg_base.skeleton);}catch(e){console.warn('698 nişan',e);}V.n.forEach((n,i)=>by[n]&&by[n].quaternion.fromArray(V.q[i]));s.position.set(...V.p);
  const sil=[];s.traverse(o=>{if(!o.isMesh)return;if(!(o.layers.mask&1)||!o.visible){sil.push(o);return;}if(o.material&&o.material.isShaderMaterial)return;const m=o.material,x=m&&m.map,nis=o.name==='nisan705'/* nişan: köşe boyası çarpı doku */,rk=nis||!!o.userData.boya183||!x&&!!o.geometry.attributes.color;o.material=mal({defines:rk?{RENK:1}:{},side:T.DoubleSide,uniforms:{m0:{value:x||null},ton:{value:nis?m.color:new T.Color(1,1,1)}},vertexShader:VW+`\n#include <common>\n#include <skinning_pars_vertex>\n#ifdef RENK\nattribute vec4 color;varying vec3 rk;\n#endif\nvarying vec3 n;varying vec2 v;void main(){v=uv;\n#ifdef RENK\nrk=color.rgb;\n#endif\nvec3 objectNormal=normal;\n#include <skinbase_vertex>\n#include <skinnormal_vertex>\nvec3 transformed=position;\n#include <skinning_vertex>\nn=normalize(mat3(modelMatrix)*objectNormal);vec4 p=modelMatrix*vec4(transformed,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader:GL+IS+TN+VW+`uniform sampler2D m0;varying vec3 n;varying vec2 v;${rk?'varying vec3 rk;uniform vec3 ton;':''}void main(){vec4 a=${nis?'vec4(rk*texture2D(m0,v).rgb*ton,1.)':rk?'vec4(rk,1.)':x?'texture2D(m0,v)':'vec4(.2,.16,.13,1.)'};if(a.a<.4)discard;vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);gl_FragColor=vec4(ten(min(a.rgb,vec3(.7)),N,w,${nis?'.6,.15':rk?'.42,.35':'.68,0.'}),1.);}`});});
  for(const o of sil)o.parent.remove(o);const g=new T.Group();g.add(s);
  /* silah: 695'in ocağından, eldeki silahın kendisi (türü, nadirliği, tohumu) */
  const el=eq.weapon;if(typeof SILAH695!=='undefined'&&el){const nr=el.unid?Math.min(2,el.rar|0):el.rar|0,w=SILAH695.yap(el.m,cls,nr,SILAH695.tohum(el))||SILAH695.yap(cls==='cadi'?'staff':'great',cls,nr,SILAH695.tohum(el));if(w){w.traverse(o=>{if(!o.isMesh)return;const is=o.name==='isik695';o.material=mal({side:T.DoubleSide,vertexShader:VW+`attribute vec3 color;varying vec3 n,k;void main(){k=color;n=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:GL+IS+TN+VW+`varying vec3 n,k;void main(){vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);gl_FragColor=vec4(${is?'k*(.8+.15*sin(t*2.6))':eq===ORNEK?/* kayıtsız gösteri kılıcı koyu çelik; oyuncunun kendi silahı kendi renginde */'ten(k.b>k.r*1.15?vec3(.95,1.,1.08)*dot(k,vec3(.3,.55,.15))*.55:k,N,w,.38,.3)':'ten(mix(k,vec3(dot(k,vec3(.3,.59,.11))),.22),N,w,.38,.3)'},1.);}`});});const tu=new T.Group(),mz=el.m==='spear'&&cls==='sovalye';tu.position.set(...V.s);tu.quaternion.fromArray(V.e);if(mz)POZ688.mizrak(tu,1);tu.add(w);g.add(tu);{const q=POZ688.oturt(g,tu,w,cls,mz,1);g.userData.ust=q.isEmpty()?0:q.max.y;}by.hand_r.attach(tu);/* silah elle birlikte salınır */}}
  if(cls==='cadi')g.add(firtina(V.k,eq));
  g.updateMatrixWorld(true);const q=new T.Vector3(),L=by.upperarm_l.getWorldPosition(q.clone()),R=by.upperarm_r.getWorldPosition(q.clone());S.boy=by.head.getWorldPosition(q.clone()).y;canlan(g,by,cls,V);
  /* pelerin: omuzdan etek ucuna, rüzgâr sağdan sola yalar */
  const rar=eq.armor?Math.max(0,Math.min(6,eq.armor.rar|0)):0,t=PELERIN694.doku(cls,rar),NX=26,NY=44,p=new T.PlaneGeometry(1,1,NX,NY),W=Math.abs(L.x-R.x),oy=(L.y+R.y)/2+.05;p.translate(.5,-.5,0);
  const PM=mal({side:T.DoubleSide,uniforms:{m0:{value:t.m},m1:{value:t.e},ek:{value:t.e?1:0},oz:{value:new T.Vector4(W*1.02,oy,(L.z+R.z)/2,cls==='cadi'?1.3:1.42)}},vertexShader:VW+`uniform float t;uniform vec4 oz;varying vec2 v;vec3 kum(vec2 u){float s=u.y,x=u.x-.5,r=t*1.25,kt=sin(x*26.+sin(s*3.+t*.7)*1.1)*.03*s;float en=oz.x*(1.+s*.85+.12*sin(r+s*4.));float dl=(sin(r*1.7-s*5.2+x*2.4)*.085+sin(r*2.9-s*9.+x*5.)*.035)*s*s;float sv=(.34+.2*sin(r*.8)+.09*sin(r*2.1+1.))*pow(s,1.6);
     return vec3(x*en+sv*.62+dl*.5,oz.y+.05*(1.-4.*x*x)*(1.-s)-s*oz.w*(1.-.13*s*(.6+.4*sin(r*.8))),oz.z-.13-.07*(1.-4.*x*x)-s*.2-sv*.35+dl+kt);}
    varying vec3 n;void main(){v=uv;vec2 u=vec2(position.x,-position.y);vec3 a=kum(u),b=kum(u+vec2(.012,0.)),c=kum(u+vec2(0.,.012));n=normalize(mat3(modelMatrix)*cross(b-a,a-c));vec4 p=modelMatrix*vec4(a,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
   fragmentShader:GL+IS+TN+VW+`uniform sampler2D m0,m1;uniform float ek;varying vec2 v;varying vec3 n;void main(){vec4 a=texture2D(m0,v);if(a.a<.5)discard;vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;vec3 c=ten(a.rgb*1.15,N,w,.86,0.);/* ay kumaşın içinden sızar */c+=a.rgb*vec3(1.3,.7,.35)*pow(max(0.,dot(-N,normalize(AY))),2.)*.12;if(ek>.5)c+=texture2D(m1,v).rgb*(.24+.08*sin(t*2.3+v.y*6.));gl_FragColor=vec4(c,1.);}`});
  const pm=new T.Mesh(p,PM);pm.frustumCulled=false;g.add(pm);g.traverse(o=>{o.frustumCulled=false;});return g;}
 function kur(){const cv=S.cv=document.createElement('canvas');cv.id='cv698';cv.setAttribute('aria-hidden','true');st.insertBefore(cv,st.firstChild);
  const r=S.r=new T.WebGLRenderer({canvas:cv,antialias:false,alpha:false,powerPreference:'high-performance',stencil:false});r.debug.checkShaderErrors=/[?&]c698=2/.test(location.search);r.autoClear=true;const g=r.getContext();if(!r.capabilities.isWebGL2||!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float')))throw Error('hdr yok');
  if(!S.ti)S.ti={value:1};S.s=new T.Scene();S.c=new T.PerspectiveCamera(36,1,.1,40);r.setClearColor(0,0);S.bg=new T.Texture(RESIM);S.bg.minFilter=T.LinearFilter;S.bg.generateMipmaps=false;S.bg.needsUpdate=true;
  S.rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true});S.rt.samples=MOBILE?2:4;
  S.ps=new T.Scene();S.pc=new T.OrthographicCamera(-1,1,1,-1,0,1);S.pm=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{a:{value:S.rt.texture},bg:{value:S.bg},kp:{value:new T.Vector4(1,1,0,0)},ay:{value:new T.Vector4(.7,.05,1.8,1)},t:U.t,ac:{value:0}},vertexShader:GV,fragmentShader:`uniform sampler2D a,bg;uniform vec4 kp,ay;uniform float t,ac;varying vec2 v;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
   vec3 b(float l,float s){vec2 e=s*exp2(l)/vec2(textureSize(a,0));vec3 c=vec3(0.);for(int i=0;i<4;i++){float q=float(i)*1.5708+.78;c+=textureLod(a,v+e*vec2(cos(q),sin(q)),l).rgb;}return c*.25;}
   void main(){vec4 q=texture2D(a,v);float A=clamp(q.a,0.,1.);vec3 c=q.rgb/max(A,.004),z=texture2D(bg,v*kp.xy+kp.zw).rgb;
    /* ayak altı: dar koyu temas, sağa düşen yumuşak gölge */vec2 e=(v-ay.xy)*vec2(ay.z,1.);z*=1.-ac*ay.w*(1.-(1.-.62*smoothstep(1.,.15,length(e/vec2(.205,.022))))*(1.-.35*smoothstep(1.,.1,length((e-vec2(.053,-.004))/vec2(.35,.035)))));
    c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.88)*.84;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
    /* yalnız çok parlak yerlerin (asanın küresi) dar halesi */vec3 g=max(vec3(0.),b(3.,.7)-.5)*.10+max(vec3(0.),b(4.,.7)-.3)*.10;
    c=mix(z,c,A*ac)+g*ac;c+=(h(v*913.+fract(t))-.5)*.012;gl_FragColor=vec4(c,1.);}`});S.ps.add(new T.Mesh(new T.PlaneGeometry(2,2),S.pm));boyut();st.classList.add('m698');
  S.ac=0;}
 function boyut(){const w=innerWidth,h=innerHeight,k=Math.min(devicePixelRatio||1,MOBILE?1.25:1.5,Math.sqrt(2.3e6/(w*h)))*(S.kis||1);S.w=w;S.h=h;kadraj();S.r.setPixelRatio(k);S.r.setSize(w,h,false);S.rt.setSize(w*k|0,h*k|0);S.c.aspect=w/h;S.c.updateProjectionMatrix();}
 function kap(){if(!S.r)return;const r=S.r;S.r=null;try{for(const s of [S.s,S.ps])s.traverse(o=>{if(o.material&&o.material.isShaderMaterial)o.material.dispose();});S.rt.dispose();S.bg.dispose();r.dispose();r.forceContextLoss();}catch(e){}S.cv.remove();S.s=S.kh=null;S.ti=null;S.cls=S.tkm='';}
 /* sahnedeki kahraman kayıttaki takımını giyer; kayıt yoksa sınıfın gösteri takımı */
 const ORNEK={armor:{kind:'gear',rar:4,il:30,base:'Kül'},helm:null,gloves:{kind:'gear',rar:4,il:30,base:'Kül'},boots:{kind:'gear',rar:4,il:30,base:'Kül'},belt:{kind:'gear',rar:3,il:30,base:'Kül'},weapon:{kind:'gear',rar:4,il:30,base:'Kül',m:'great'}};
 const anahtar=(cls,eq,ns)=>{let k=cls;for(const y of ['weapon',...ZIRH689.YUVA]){const i=eq[y];k+='|'+(i?[i.id,i.base||i.name,i.il,i.unid?'?':i.rar,i.m,i.kmStarter225,i.k1074,i.mcls].join():'');}const o=ns&&ns.on;return o?k+'|'+[o.bas,o.omuz,o.bel].join():k;};
 function kayit(){let d=null;try{d=loadSave();}catch(e){}const cls=d&&(d.cls==='cadi'||d.cls==='sovalye')?d.cls:'sovalye',eq=d?d.eq||{}:ORNEK,ns=d&&d.cls===cls?d.ns705:null;return[cls,eq,anahtar(cls,eq,ns),ns];}
 function bak(){const [cls,eq,k,ns]=kayit();if(S.cls===cls&&S.tkm===k)return;const ayni=S.cls===cls;S.cls=cls;S.tkm=k;const im=S.r;
  const koy=()=>{if(S.r!==im||!S.r||S.tkm!==k)return;try{const g=kahraman(cls,eq,koy,ns);if(!g)return;if(S.kh){S.s.remove(S.kh);S.kh.traverse(o=>{if(o.material&&o.material.isShaderMaterial)o.material.dispose();});}S.kh=g;const b=1.86/(S.boy*1.09);g.scale.setScalar(b);g.position.set(1.12,AYAK,-.02);g.rotation.y=ON+S.dn;S.s.add(g);if(!ayni){S.khT=S.t;S.gir=1;}if(!g.userData.fir)AVC.w=0;}catch(e){console.warn('m698 kahraman',e);}};
  giyin(cls,eq,koy);}
 const giyin=(cls,eq,koy)=>{load170(cls,()=>{if(ZIRH689.on()&&ZIRH689.YUVA.some(y=>eq[y])&&!ZIRH689.yukle(cls,koy)&&ZIRH689.C[cls]&&ZIRH689.C[cls].st===1)return;/* takım inince koy çağrılır */koy();});};
 /* takım: 170/686 çıplak yuvayı, 689 plakaları seçer; ışık menünün kendi ışığıdır */
 const ilk=a=>!a||a.kmStarter225===1||(!a.kind&&!a.id&&a.il===1&&a.rar===0);
 function giydir(cls,pt,kf,eq,yeni){look170(pt,kf,eq,false);
  /* tabanın kendi modeli varsa (183) plaka yerine o giyilir */const oz=giysi183(cls,eq,pt.kg_armor,pt.kg_helm,yeni);for(const y in oz){const m=pt['kg_'+y];m.geometry=oz[y][y];m.visible=true;m.layers.set(0);m.userData.boya183=1;if(y==='armor')for(const k of kf)k.visible=false;}
  const Z=ZIRH689,tam=Z.on()&&Z.C[cls]&&Z.C[cls].st===2;if(!tam||!pt.yg_base)return;
  const bas=eq.armor&&!ilk(eq.armor)?eq.armor:eq.helm||eq.boots||eq.gloves||eq.belt,ai=bas?Z.ozet(String(bas.base||bas.name||'')+(bas.il|0))%3:0,b=pt.yg_base;
  /* mitik ve ilahi gövdeyle miğfer kendi suretini giyer (1074); gövde sureti eldiven, çizme ve kemeri de kapsar */
  const KT=typeof KUTSAL1074!=='undefined'&&KUTSAL1074&&KUTSAL1074.on()?KUTSAL1074:null,ku={};if(KT)for(const y of['armor','helm']){const it=eq[y];if(!it||oz[y]||KT.secilmis(it)||(y==='armor'&&ilk(it)))continue;const k=KT.kod(it,cls),e=k&&KT.yukle(k,yeni);if(e)ku[y]=e;}
  const tak=(g,m,ad)=>{const o=new T.SkinnedMesh(g,m);o.name=ad;o.position.copy(b.position);o.quaternion.copy(b.quaternion);o.scale.copy(b.scale);o.bind(b.skeleton,b.bindMatrix);b.parent.add(o);return o;};
  for(const y of Z.YUVA){const it=eq[y];if(!it||oz[y]||(y==='armor'&&ilk(it)))continue;if(y==='helm'?ku.helm:ku.armor){if(pt['kg_'+y])pt['kg_'+y].visible=false;if(y==='armor')for(const k of kf)k.visible=false;continue;}const rar=it.unid?0:Math.max(0,Math.min(6,it.rar|0)),g=Z.geo(cls,y,rar,Z.ozet(String(it.base||it.name||y)+(it.il|0))&1);if(!g)continue;
   tak(g,plaka(cls,rar,ai),'plaka698');if(pt['kg_'+y])pt['kg_'+y].visible=false;
   if(y==='armor'){for(const k of kf)k.visible=false;pt.yg_govde.visible=pt.yg_etek.visible=true;}if(y==='gloves')pt.yg_eldiven.visible=true;if(y==='boots')pt.yg_cizme.visible=true;if(y==='helm'&&pt.yg_topuz)pt.yg_topuz.visible=pt.yg_sac.visible=true;}
  for(const y in ku){tak(ku[y].g,suret(ku[y]),'suret698');tak(KT.aura(ku[y],b.skeleton).g,hare(KT.aura(ku[y],b.skeleton).m),'hare698').renderOrder=6;}
  if(ku.armor){pt.yg_govde.visible=pt.yg_etek.visible=false;pt.yg_eldiven.visible=pt.yg_cizme.visible=true;}if(ku.helm&&pt.yg_topuz)pt.yg_topuz.visible=!ku.helm.P.sacsiz;}
 /* 1074'ün boyası, menünün ışığı */
 function suret(e){return mal({side:T.DoubleSide,uniforms:Object.assign(KUTSAL1074.uni(e),{t74:U.t}),vertexShader:VW+`\n#include <common>\n#include <skinning_pars_vertex>\nattribute vec4 color;uniform float t;varying vec3 n;varying vec4 vRenk74;varying vec3 vYer74;varying vec2 vUv74;void main(){vRenk74=color;vYer74=position;vUv74=uv;vec3 objectNormal=normal;\n#include <skinbase_vertex>\n#include <skinnormal_vertex>\nvec3 transformed=position;transformed.z+=color.a*.03*sin(t*1.7+position.x*11.+position.y*5.);transformed.x+=color.a*.018*sin(t*1.3+position.y*6.);\n#include <skinning_vertex>\nn=normalize(mat3(modelMatrix)*objectNormal);vec4 p=modelMatrix*vec4(transformed,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
   fragmentShader:GL+IS+TN+VW+`uniform sampler2D doku74,oyma74;uniform vec3 pal74[8],oymaR74,desen74;uniform vec4 a74,b74;uniform float c74;varying vec3 n;varying vec4 vRenk74;varying vec3 vYer74;varying vec2 vUv74;
    void main(){vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.),vNormal=N,vViewPosition=normalize(cameraPosition-w),dol7=vec3(0.);vec4 diffuseColor=vec4(1.);int ma7=0;float iz7=0.,yu7=0.,pr7=.5,mt7=0.,yan7=0.;`+KUTSAL1074.FC+`
     vec3 sx=dFdx(w),sy=dFdy(w),a1=cross(sy,N),a2=cross(N,sx);float dt=dot(sx,a1);N=normalize(abs(dt)*N-sign(dt)*(dFdx(yu7)*a1+dFdy(yu7)*a2)*.0011);vec3 c=ten(diffuseColor.rgb,N,w,pr7,mt7)+dol7*.05;
     if(ma7==5)c+=pal74[5]*b74.z*.3*(.7+.3*sin(t*1.6+vYer74.y*7.-vYer74.x*3.));else if(ma7==4)c+=ren7*c74*(.35+.65*yan7)*.45;gl_FragColor=vec4(c,1.);}`});}
 function hare(m){return mal({vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:Object.assign({},m.uniforms,{t74:U.t,guc74:{value:.3}})});}
 function plaka(cls,rar,ai){const Z=ZIRH689,q=Z.BOYA[cls][rar],c=h=>({value:Z.renk(h)});
  return mal({side:T.DoubleSide,uniforms:{doku689:Z.doku,metal689:c(q.m[ai]),kenar689:c(q.k[ai]),kumas689:c(q.b[ai]),deri689:c(q.d),isik689:c(q.i),p689:{value:new T.Vector4(...q.p)}},vertexShader:VW+`\n#include <common>\n#include <skinning_pars_vertex>\nattribute vec4 color;uniform float t;varying vec3 n;varying vec4 vRenk689;varying vec3 vYer689;varying vec2 vUv689;void main(){vRenk689=color;vYer689=position;vUv689=uv;vec3 objectNormal=normal;\n#include <skinbase_vertex>\n#include <skinnormal_vertex>\nvec3 transformed=position;transformed.z+=color.a*.03*sin(t*1.7+position.x*11.+position.y*5.);transformed.x+=color.a*.018*sin(t*1.3+position.y*6.);\n#include <skinning_vertex>\nn=normalize(mat3(modelMatrix)*objectNormal);vec4 p=modelMatrix*vec4(transformed,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
   fragmentShader:GL+IS+TN+VW+`uniform sampler2D doku689;uniform vec3 metal689,kenar689,kumas689,deri689,isik689;uniform vec4 p689;varying vec3 n;varying vec4 vRenk689;varying vec3 vYer689;varying vec2 vUv689;
    void main(){vec4 diffuseColor=vec4(1.);float iz6=0.,yu6=0.,pr6=.5,mt6=0.;int ma6=0;`+Z.FC+`
     vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.),sx=dFdx(w),sy=dFdy(w),a1=cross(sy,N),a2=cross(N,sx);float dt=dot(sx,a1);N=normalize(abs(dt)*N-sign(dt)*(dFdx(yu6)*a1+dFdy(yu6)*a2)*.0011);
     vec3 c=ten(diffuseColor.rgb,N,w,pr6,mt6);
     float na=.62+.38*sin(t*1.6+vYer689.y*7.-vYer689.x*3.);if(ma6==5)c+=isik689*(.2+.3*p689.z)*(.55+.45*na);else if(ma6==4)c+=isik689*(.12+.2*p689.z*na);else if(ma6==0)c+=isik689*iz6*max(0.,p689.z-.12)*.18*na;gl_FragColor=vec4(c,1.);}`});}
 /* avuçta dönen fırtına: çekirdek, şimşek kolları, ince halka; ışığı elbiseye ve yüze vurur */
 function firtina(k){const m=new T.Mesh(new T.PlaneGeometry(1,1),mal({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;vec4 c=viewMatrix*modelMatrix*vec4(0.,0.,0.,1.);c.xy+=position.xy*.42;gl_Position=projectionMatrix*c;}`,
   fragmentShader:GL+`varying vec2 v;uniform vec4 avc;void main(){float r=length(v),a=atan(v.y,v.x),g=0.;for(int i=0;i<5;i++){float f=float(i),h=floor(t*(7.+f*1.7)+f*9.),y=a-f*1.2566-t*.35-(h1(vec2(h,f))-.5)*1.1,k=(n1(vec2(r*11.+h*3.,f*7.))-.5)*1.3*r+(n1(vec2(r*27.+h,f))-.5)*.35*r;y=mod(y+k+3.1416,6.2832)-3.1416;g+=smoothstep(.055,.0,abs(y)*r)*smoothstep(.92,.25,r)*step(.32,h1(vec2(h,f+4.)));}
    float s=fb(vec2(a*1.6+t*1.2,r*5.-t*2.)),b=exp(-r*r*46.)*2.6+exp(-r*r*9.)*.42*(.6+.8*s)+smoothstep(.05,.0,abs(r-.42-.03*sin(a*3.+t*3.)))*.2*s;vec3 c=(vec3(.3,.85,1.6)*(b+g*1.25)+vec3(1.)*exp(-r*r*130.)*1.6)*avc.w*1.1*smoothstep(1.,.8,r);float k=clamp(max(c.r,max(c.g,c.b)),.002,1.);gl_FragColor=vec4(c/k,k);/* saydam zeminde (çanta) kare iz bırakmaz */}`}));m.position.set(...k);m.renderOrder=4;m.name='firtina698';return m;}
 /* Duruş artık heykel değil: bel ağırlık değiştirir, göğüs nefes alır, omuz ve boş el gecikmeyle izler. Açılar gövde uzayında, küçük; ayak yerinden oynamaz.
    Duruşun kendisi 688'deki ortak veridir: çanta portresi de aynısını çizer. */
 function canlan(g,by,cls,V){const u=g.userData,al=n=>({b:by[n],q:by[n].quaternion.clone()});u.gog=by.spine_03||null;u.bas=by.head;u.bq=by.head.quaternion.clone();u.cls=cls;u.can={b1:al('spine_01'),b2:al('spine_03'),kl:al('clavicle_l'),kr:al('clavicle_r'),ul:al('upperarm_l'),dl:al('lowerarm_l'),el:al('hand_l')};
  u.fir=null;u.fk=new T.Vector3(...V.k).applyMatrix4(new T.Matrix4().copy(by.hand_l.matrixWorld).invert());}
 function cevir(e,x,y,z){qe.set(x,y,z);qa.setFromEuler(qe);e.b.parent.getWorldQuaternion(qb);qb.premultiply(qg);qc.copy(qb).invert();e.b.quaternion.copy(qc.multiply(qa).multiply(qb).multiply(e.q));}
 function salin(g){const u=g.userData,c=u.can;if(!c)return;const t=S.t,ne=Math.sin(t*1.35),ag=Math.sin(t*.47)+.35*Math.sin(t*.83+1),cd=u.cls==='cadi',jest=Math.pow(Math.max(0,Math.sin(t*.42-1.2)),6);
  g.getWorldQuaternion(qg).invert();
  cevir(c.b1,.008*ne,.03*ag*(cd?1.5:1),(cd?.022:.012)*ag);cevir(c.b2,-.014*ne-(cd?.03:.045)*jest,-.022*ag+(cd?.05:0)*jest,-(cd?.026:.012)*ag);
  if(cd){/* boş el fırtınayı tartar; ara sıra yükseltip parlatır */const s=Math.sin(t*1.1-.6);cevir(c.kl,0,0,.02*ne+.05*jest);cevir(c.ul,-.05*s-.16*jest,.04*Math.sin(t*.6),.03*s+.12*jest);cevir(c.dl,-.04*Math.sin(t*1.1-1.1)-.14*jest,0,0);cevir(c.el,.05*Math.sin(t*1.1-1.7),.08*Math.sin(t*.7),.05*Math.sin(t*.9));
   const f=u.fir||(u.fir=g.getObjectByName('firtina698'));if(f){f.position.copy(u.fk);c.el.b.updateWorldMatrix(true,false);f.position.applyMatrix4(c.el.b.matrixWorld);AVC.set(f.position.x,f.position.y,f.position.z,.16*(.82+.18*Math.sin(t*9.)*Math.sin(t*5.3)+.75*jest));g.worldToLocal(f.position);}}
  else{cevir(c.kl,0,0,.012*ne+.03*jest);cevir(c.kr,0,0,-.012*ne-.03*jest);}
  u.jest=jest;}
 /* çevirme: S.dn sapma (rad), S.dv hız. Sürüklerken doğrudan, bırakınca savrulur, dört saniye sonra yüzünü döner */
 const ON=-.2,TAM=Math.PI*2,EY=new T.Vector3(0,1,0),EX=new T.Vector3(1,0,0),qa=new T.Quaternion(),qb=new T.Quaternion(),qc=new T.Quaternion(),qg=new T.Quaternion(),qe=new T.Euler();
 const bosmu=e=>S.kh&&acik()&&!e.target.closest('button,a,input,select,label,.fr5l,.v996,.modal,#accO');
 const birak=()=>{if(!S.tut)return;S.tut=0;S.bek=0;st.classList.remove('tut698');};
 st.addEventListener('pointerdown',e=>{if(S.tut||e.button>0||!bosmu(e))return;S.tut=1;S.tid=e.pointerId;S.tx=e.clientX;S.dv=0;S.dk=1;st.classList.add('tut698');});
 addEventListener('pointermove',e=>{if(!S.tut||e.pointerId!==S.tid)return;const d=(e.clientX-S.tx)*Math.min(.012,5.5/innerWidth);S.tx=e.clientX;S.dn+=d;S.dv=S.dv*.6+d*24;},{passive:true});
 for(const k of ['pointerup','pointercancel','blur'])addEventListener(k,birak);
 function don(dt){const g=S.kh;if(!g)return;S.gir=Math.max(0,(S.gir||0)-dt*1.1);
  if(!S.tut){S.bek+=dt;S.dn+=S.dv*dt;S.dv*=Math.exp(-dt*2.6);if(S.bek>4){S.dn-=Math.round(S.dn/TAM)*TAM;S.dn*=Math.exp(-dt*1.7);}}else S.dv*=Math.exp(-dt*6);
  const k=S.gir*S.gir*(3-2*S.gir);g.rotation.y=ON+S.dn-k*1.5;
  /* nefes ve bakış: baş imleci az izler, arkası dönükken izlemez */kafa(g,S.dn-k*1.5);}
 function kafa(g,dn){salin(g);const u=g.userData,ne=Math.sin(S.t*1.35);if(u.gog)u.gog.scale.setScalar(1+.007*ne);
  if(u.bas&&u.bas.parent){const y=Math.max(0,Math.cos(dn));qa.setFromAxisAngle(EY,(S.px*.34+.05*Math.sin(S.t*.4)+(u.cls==='cadi'?.16:-.12)*(u.jest||0))*y);qb.setFromAxisAngle(EX,(S.py*.13+.015*ne)*y);qa.multiply(qb);
   u.bas.parent.getWorldQuaternion(qb);g.getWorldQuaternion(qc);qb.premultiply(qc.invert());/* üst kemik, gövde uzayında */qc.copy(qb).invert();u.bas.quaternion.copy(qc.multiply(qa).multiply(qb).multiply(u.bq));}}
 /* ---- çanta: aynı kahraman, aynı ışık, aynı duruş; oyunun kendi çizicisiyle küçük hedefe çizilir (ikinci WebGL bağlamı açılmaz), beklemeden okunur.
    Panel açıkken yaşar, kapanınca durur. Hedef ve tamponlar bir kez ayrılır, kare başına yeni nesne yok. Yarım hassasiyetli hedef yoksa null döner: eski yol (688) çizer. */
 const B={g:null,k:'',ist:'',s:null,c:null,W:0,H:0,rt:null,cik:null,pbo:null,cit:null,im:null,px:null,cv:null,kos:0,t:0,bk:0,ms:0,n:0,yok:off?1:0};
 function cKur(){const g=renderer.getContext();if(!renderer.capabilities.isWebGL2||!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float'))){B.yok=1;return false;}
  B.s=new T.Scene();B.c=new T.PerspectiveCamera(20,1,.1,40);if(!S.ti)S.ti={value:1};
  const y=new T.Mesh(new T.PlaneGeometry(1.7,1.1),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(0.,0.,0.,.8*pow(max(0.,1.-length(v)),1.4));}`}));y.rotation.x=-Math.PI/2;y.position.set(1.12,.004,0);B.s.add(y);
  B.ps=new T.Scene();B.pc=new T.OrthographicCamera(-1,1,1,-1,0,1);B.pm=new T.ShaderMaterial({depthTest:false,depthWrite:false,blending:T.NoBlending,uniforms:{a:{value:null}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.x,-position.y,0.,1.);}`,side:T.DoubleSide,fragmentShader:`uniform sampler2D a;varying vec2 v;
   vec3 b(float l){vec2 e=.7*exp2(l)/vec2(textureSize(a,0));vec3 c=vec3(0.);for(int i=0;i<4;i++){float q=float(i)*1.5708+.78;c+=textureLod(a,v+e*vec2(cos(q),sin(q)),l).rgb;}return c*.25;}
   void main(){vec4 t=texture2D(a,v);vec3 g=max(vec3(0.),b(2.)-.35)*.3+max(vec3(0.),b(3.)-.2)*.3+max(vec3(0.),b(4.)-.12)*.25,c=t.rgb+g;float k=max(c.r,max(c.g,c.b)),A=clamp(max(t.a,k*1.3),0.,1.);c/=max(A,.004);
    float lu=dot(c,vec3(.3,.59,.11));c*=mix(vec3(.93,.99,1.1),vec3(1.03,1.,.96),smoothstep(.015,.3,lu))*1.3;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);A*=smoothstep(0.,.05,v.x)*smoothstep(1.,.95,v.x)*smoothstep(1.,.97,v.y);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),A);}`});B.ps.add(new T.Mesh(new T.PlaneGeometry(2,2),B.pm));
  renderer.domElement.addEventListener('webglcontextrestored',()=>{B.pbo=B.cit=null;B.W=0;});return true;}
 function cBoy(w,h){const a=Math.max(.62,Math.min(1.02,w/h)),H=Math.min(LOW?480:MOBILE?640:880,Math.max(120,Math.round(h*Math.min(2,devicePixelRatio||1)))),W=Math.round(H*a);if(W===B.W&&H===B.H)return;
  const g=renderer.getContext();if(B.cit){g.deleteSync(B.cit);B.cit=null;}if(B.pbo)g.deleteBuffer(B.pbo);if(B.rt){B.rt.dispose();B.cik.dispose();}B.W=W;B.H=H;
  B.rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true});B.rt.samples=LOW?0:MOBILE?2:4;B.cik=new T.WebGLRenderTarget(W,H,{depthBuffer:false});B.pm.uniforms.a.value=B.rt.texture;
  B.im=new ImageData(W,H);B.px=new Uint8Array(B.im.data.buffer);B.pbo=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,B.pbo);g.bufferData(g.PIXEL_PACK_BUFFER,B.px.length,g.STREAM_READ);g.bindBuffer(g.PIXEL_PACK_BUFFER,null);}
 /* kuşam değiştiyse yeni kahraman kurulur; eskisi yenisi hazır olana dek durur */
 function cGiy(){const cls=P.cls,eq=P.eq||{},ns=P.ns705,k=anahtar(cls,eq,ns);if(k===B.ist)return;B.ist=k;
  const koy=()=>{if(B.ist!==k||!P||P.cls!==cls)return;try{const g=kahraman(cls,eq,koy,ns);if(!g)return;const e=B.g;B.b=1.86/(S.boy*1.09);g.scale.setScalar(B.b);g.position.set(1.12,0,-.02);B.g=g;B.k=k;B.s.add(g);if(!g.getObjectByName('firtina698'))AVC.w=0;
    if(e){B.s.remove(e);B.at=()=>e.traverse(o=>{if(o.material&&o.material.isShaderMaterial)o.material.dispose();});}/* eskisi yeni kare çizilince bırakılır: programlar yeniden derlenmez */B.taze=1;cBasla();}catch(x){console.warn('698 çanta',x);B.yok=1;}};
  giyin(cls,eq,koy);}
 function cCiz(aci){const g=B.g,c=B.c,r=renderer,boy=(P.cls==='cadi'?1.72:1.84)*B.b,ust=Math.max(boy*1.07,Math.min(boy*1.3,(g.userData.ust||0)*B.b+.05)),alt=-.07*boy;U.t.value=S.t;g.rotation.y=ON-aci;kafa(g,-aci);
  c.position.set(0,1.12,4.75);c.aspect=B.W/B.H;c.fov=Math.atan((ust-alt)*.53/4.9)*360/Math.PI;c.lookAt(1.12,(ust+alt)/2,-.02);c.updateProjectionMatrix();
  const o=r.getRenderTarget(),st=r.getScissorTest(),ac=r.autoClear,cc=r.getClearColor(cR),ca=r.getClearAlpha(),sh=r.shadowMap.autoUpdate,gl=r.getContext();
  try{r.shadowMap.autoUpdate=false;r.setScissorTest(false);r.autoClear=true;r.setClearColor(0,0);r.setRenderTarget(B.rt);r.render(B.s,c);r.setRenderTarget(B.cik);r.render(B.ps,B.pc);
   gl.bindBuffer(gl.PIXEL_PACK_BUFFER,B.pbo);gl.readPixels(0,0,B.W,B.H,gl.RGBA,gl.UNSIGNED_BYTE,0);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);B.cit=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();}
  finally{r.shadowMap.autoUpdate=sh;r.setRenderTarget(o);r.setScissorTest(st);r.autoClear=ac;r.setClearColor(cc,ca);}
  if(B.at){B.at();B.at=null;}}
 const cR=new T.Color(),durgun=matchMedia('(prefers-reduced-motion:reduce)');
 /* okunan kare hazırsa tuvale basılır; hazır değilse sonraki kareye kalır */
 function cAl(){const gl=renderer.getContext();if(!B.cit||gl.isContextLost()||gl.clientWaitSync(B.cit,0,0)===gl.TIMEOUT_EXPIRED)return;gl.deleteSync(B.cit);B.cit=null;gl.bindBuffer(gl.PIXEL_PACK_BUFFER,B.pbo);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,B.px);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);
  const cv=B.cv;if(!cv)return;if(cv.width!==B.W||cv.height!==B.H){cv.width=B.W;cv.height=B.H;}(B.x=B.x&&B.x.canvas===cv?B.x:cv.getContext('2d')).putImageData(B.im,0,0);if(!B.n++)cv.classList.add('c698');}
 function cBasla(){if(B.kos||!B.cv)return;B.kos=1;B.t=B.bk=0;requestAnimationFrame(cKare);}
 function cKare(now){const cv=B.cv,d=cv&&cv.parentElement;if(PANEL!=='inv'||MODE!=='play'||!P||!cv.isConnected||!d||B.yok){B.kos=0;return;}requestAnimationFrame(cKare);if(document.hidden||GFX69.lost)return;
  try{if(B.cit){cAl();if(B.cit)return;}
   if(now>=B.bk){B.bk=now+250;cGiy();const w=d.clientWidth,h=d.clientHeight;if(!w||!h)return;const e=B.W+'x'+B.H;cBoy(w,h);if(e!==B.W+'x'+B.H)B.taze=1;}
   if(!B.g||!B.W)return;const aci=Y673.aci||0,sabit=LOW||durgun.matches;if(sabit&&!B.taze&&aci===B.aci)return;
   /* menüyle aynı akıcılık gerekmez: 30, telefonda 20 kare; ortak oyunda dünya da aktığı için 12. Ağır cihaz kendini seyreltir */const ara=Math.max(NET.on?80:MOBILE?48:32,B.ms*4);if(!B.taze&&now-B.t<ara-4)return;
   const t0=performance.now();S.t+=B.t?Math.min(.1,(now-B.t)/1000):0;B.t=now;S.px+=(S.mx-S.px)*.12;S.py+=(S.my-S.py)*.12;B.aci=aci;const ilk=B.taze;B.taze=0;cCiz(aci);if(!ilk)B.ms+=(performance.now()-t0-B.ms)*.1;Y673.cizim++;Y673.ms=B.ms;}
  catch(x){console.warn('698 çanta',x);B.yok=1;B.kos=0;cv.classList.remove('c698');Y673.anahtar='';if(PANEL==='inv')renderPanel();}}
 /* true: menü sistemi çiziyor · null: bu cihazda çizemez, eski yol */
 function canta(cv){if(B.yok||!P||!KG170.C[P.cls]||!(POZ688.v&&POZ688.v[P.cls]))return null;if(!B.s&&!cKur())return null;B.cv=cv;B.bk=0;B.taze=1;const d=cv.parentElement,r=POZ688.kademe();if(d){d.style.setProperty('--nadir',r?RARC[r]:'#c99a62');d.dataset.kademe=r;}cBasla();return true;}
 /* yükleme kartının altında bir kez: ilk çanta açılışı derleme beklemesin (995 çağırır) */
 function cIsit(){if(B.yok||!P||!(POZ688.v&&POZ688.v[P.cls]))return false;if(!B.s&&!cKur())return false;cGiy();if(!B.g)return true;if(!B.W)cBoy(300,440);if(!B.cit)cCiz(0);return true;}
 /* kadraj: kahraman menü ile kadronun ortasındaki boşlukta durur */
 function kadraj(){const l=st.querySelector('.fr5l'),v=st.querySelector('.v996'),a=l?l.getBoundingClientRect():null,b=v&&v.offsetWidth?v.getBoundingClientRect():null,w=innerWidth,dik=w<innerHeight;const L=a&&a.width&&!dik?a.right:0,R=b&&!dik?b.left:w;S.hx=Math.max(-.2,Math.min(.62,((L+R)/2/w)*2-1));}
 const HX=1.12,AYAK=.008,ODAK=[.56,.3],TAB=16/9,ayk=new T.Vector3();let son=0,yv=0;
 /* tablonun kırpması (CSS'teki 'cover' ile aynı) ve ayak gölgesinin yeri; giriş hareketinde ve imleçle en çok %2 oynar */
 function tablo(gi){const a=S.c.aspect,z=1-.035*(1-gi),x=Math.min(1,a/TAB)*z,y=Math.min(1,TAB/a)*z,u=S.pm.uniforms;u.kp.value.set(x,y,(1-x)*ODAK[0]+S.px*.006*(1-gi),(1-y)*ODAK[1]-S.py*.004*(1-gi));ayk.set(HX,AYAK,-.02).project(S.c);u.ay.value.set(ayk.x*.5+.5,ayk.y*.5+.5,a,S.kh?1:0);}
 function kare(now){requestAnimationFrame(kare);if(!on())return;if(!acik()){if(S.r&&MODE!=='title'&&MODE!=='create')kap();return;}
  if(MOBILE&&now-son<15)return;const dt=Math.min(.05,(now-son)/1000);son=now;
  try{if(!S.r){if(typeof loadSave!=='function'||!document.fonts)return;if(!RESIM){RESIM=new Image();RESIM.onerror=()=>{S.err=1;};RESIM.src='assets/ui/salon698.webp';}if(!RESIM.complete||!RESIM.naturalWidth)return;kur();S.t=0;}
   if((yv-=dt)<=0){yv=1;bak();kadraj();if(S.w!==innerWidth||S.h!==innerHeight)boyut();}
   const t0=performance.now();S.t+=dt;U.t.value=S.t;S.ac=Math.min(1,S.ac+dt*.9);S.pm.uniforms.ac.value=S.ac*S.ac*(3-2*S.ac);S.px+=(S.mx-S.px)*Math.min(1,dt*2.2);S.py+=(S.my-S.py)*Math.min(1,dt*2.2);
   S.ti.value=.94+.05*Math.sin(S.t*3.1)+.03*Math.sin(S.t*7.3);
   const c=S.c,gi=Math.exp(-S.t*.55);c.position.set(S.px*.3+.07*Math.sin(S.t*.21),1.12-S.py*.14+.03*Math.sin(S.t*.33)+gi*.9,4.75+gi*2.6);{const a=Math.atan2(HX-c.position.x,c.position.z)-Math.atan((S.hs+=(S.hx-S.hs)*Math.min(1,dt*3))*c.aspect*.3249);c.lookAt(c.position.x+Math.sin(a)*10,1.55+S.py*.05-gi*.6,c.position.z-Math.cos(a)*10);}don(dt);c.updateMatrixWorld();tablo(gi);
   S.r.setRenderTarget(S.rt);S.r.render(S.s,c);S.r.setRenderTarget(null);S.r.render(S.ps,S.pc);S.n++;S.ms+=(performance.now()-t0-S.ms)*.05;
   /* yavaş cihaz: önce çözünürlük iner, yetmezse sahne yarı hızda akar */S.or=(S.or||16)+((dt*1000)-(S.or||16))*.03;if(S.n>90&&S.or>26&&(S.kis||1)>.55){S.kis=(S.kis||1)*.8;S.or=16;S.n=30;boyut();}
  }catch(e){S.err=1;console.warn('m698',e);st.classList.remove('m698');try{kap();}catch(_){}}}
 addEventListener('pointermove',e=>{S.mx=e.clientX/innerWidth*2-1;S.my=e.clientY/innerHeight*2-1;},{passive:true});
 {const c=document.createElement('style');c.textContent=`html body #panel#panel#panel #pBody .doll5>.hero673.c698{animation:none}#cv698{position:absolute;inset:0;width:100%;height:100%;display:block}html body #startO.fr5.m698{background:#050303}html body #startO.fr5.m698::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,#05060acc,#05060a80 28%,transparent 48%)}#startO.m698{touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}#startO.m698.tut698,#startO.m698.tut698 *{cursor:grabbing!important}#startO.m698 .fr5w{z-index:1}#startO.fr5.m698 .fr5w::after{box-shadow:none}#startO.m698 .fr5ash{display:none!important}`;document.head.appendChild(c);}
 /* menü örtüyken arkadaki kasaba her kare çizilmez (yüklemenin ısınması için 12 karede bir); ısınma menünün ilk 12 karesinden sonra başlar, menüyü bekletmez */
 {const r=render;let k=0;render=function(){if(MODE==='title'&&on()&&acik()&&(S.n<12||++k%12))return;return r.apply(this,arguments);};}
 if(!off)requestAnimationFrame(kare);
 return {S,B,on,kap,bak,kare,kadraj,canta,isit:cIsit};
})();
