/* 1095b · İzlerin yüzeyi. Kahramanın deri ağlarının (kg_, yg_) malzemesine tek eklenti: iz listesi gövdenin dinlenme duruşundaki yere göre okunur, bu yüzden her pozda aynı yerde kalır ve doku dikişinde bölünmez.
     Yeni ağ, doku, çizim ve ışık yok; iz yokken döngüye girilmez. Değerler yalnız iz, kan ya da pas değişince yazılır.
     Malzeme bütün kahramanlarda ortaktır: ortak inişte ve oyun dışında liste boşalır (başkasının zırhında senin izin görünmesin). */
const YUZEY1095=(()=>{
 const N=12,I=IZ1095,U={uA95:{value:Array.from({length:N},()=>new THREE.Vector4())},uB95:{value:Array.from({length:N},()=>new THREE.Vector4())},uN95:{value:0},uK95:{value:new THREE.Vector3()}},G=new WeakSet(),S={say:0,k:'',err:null};
 const BAS=`varying vec3 vH95;uniform vec4 uA95[${N}];uniform vec4 uB95[${N}];uniform int uN95;uniform vec3 uK95;
 float h95=0.0,met95=0.0,koyu95=0.0,is95=0.0,kan95=0.0,pas95=0.0,par95=0.0;
 float hs95(vec3 p){p=fract(p*.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float no95(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);return mix(mix(mix(hs95(i),hs95(i+vec3(1,0,0)),f.x),mix(hs95(i+vec3(0,1,0)),hs95(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs95(i+vec3(0,0,1)),hs95(i+vec3(1,0,1)),f.x),mix(hs95(i+vec3(0,1,1)),hs95(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void iz95(){for(int i=0;i<${N};i++){if(i>=uN95)break;vec4 a=uA95[i],b=uB95[i];vec3 d=vH95-a.xyz;float r=a.w,q=length(d);if(q>r*1.7)continue;
  /* yüzey düzlemi: yatay yön gövdenin çevresi, dikey y */vec2 n2=normalize(a.xz+vec2(0.0001,.02));vec2 p=vec2(d.x*n2.y-d.z*n2.x,d.y);float s=sin(b.y),c=cos(b.y);vec2 w=vec2(p.x*c-p.y*s,p.x*s+p.y*c);float pr=no95(vH95*70.0)-.5;
  if(b.x<.5){float u=abs(w.y+pr*.006+w.x*w.x*1.2)/(r*.11),k=smoothstep(1.0,.5,abs(w.x)/(r*1.25));float o=(1.0-smoothstep(.5,1.0,u))*k;h95-=o*r*.10;koyu95=max(koyu95,o*.80);par95=max(par95,(smoothstep(.9,1.3,u)-smoothstep(1.3,2.2,u))*k*.75);}
  else if(b.x<1.5){float u=q/r*(1.0+pr*.25),o=1.0-smoothstep(0.0,1.0,u);h95-=o*o*r*.62;koyu95=max(koyu95,o*.55);par95=max(par95,(smoothstep(.72,.92,u)-smoothstep(.95,1.2,u))*.55);}
  else if(b.x<2.5){float u=q/(r*1.5)+pr*.5;is95=max(is95,(1.0-smoothstep(.25,1.0,u))*.92);}
  else if(b.x<3.5){float u=q/(r*.42);float o=1.0-smoothstep(.75,1.0,u);h95-=o*r*.3;koyu95=max(koyu95,o*.95);par95=max(par95,(smoothstep(.95,1.15,u)-smoothstep(1.4,2.1,u))*.7);}
  else{vec2 e=abs(w)-vec2(r*.92,r*.70);float u=max(e.x,e.y)/r;float o=1.0-smoothstep(-.03,.03,u);h95+=o*r*.10;met95=max(met95,o);koyu95=max(koyu95,(1.0-smoothstep(.0,.10,abs(u)))*.65);vec2 m=abs(w)-vec2(r*.70,r*.48);float t=length(m)/(r*.15);float y=(1.0-smoothstep(.7,1.0,t))*o;h95+=y*r*.10;par95=max(par95,y*.9);koyu95=max(koyu95,(smoothstep(.9,1.05,t)-smoothstep(1.05,1.5,t))*o*.5);}}
  if(uK95.x+uK95.y>.01){float n=no95(vH95*vec3(19.0,11.0,19.0))*.50+no95(vH95*52.0)*.34+no95(vH95*120.0)*.16,yk=smoothstep(1.55,.55,vH95.y)*.10+smoothstep(.42,.60,abs(vH95.x))*.16;kan95=smoothstep(0.0,.07,n+yk-(1.0-uK95.x*.46));float ku=smoothstep(0.0,.10,n+yk-(1.0-uK95.y*1.02));par95=max(par95-kan95,0.0);ku95=ku*(1.0-kan95);}
  if(uK95.z>.01){float n=no95(vH95*vec3(24.0,17.0,24.0)+7.0)*.6+no95(vH95*83.0)*.4;pas95=smoothstep(0.0,.16,n-(1.0-uK95.z*.60));}}`.replace('float h95=0.0,','float ku95=0.0,h95=0.0,');
 /* renk metal payı bilindikten sonra yazılır: pas yalnız metalde, sıyrığın parlağı deride kendi renginin açığı */
 const YUZ=`#include <metalnessmap_fragment>
 if(uN95>0||uK95.x+uK95.y+uK95.z>.01){iz95();float me95=smoothstep(.22,.60,metalnessFactor),y95=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),yz95=vH95.y>1.575?.12:1.0;pas95*=me95*yz95;ku95*=mix(1.0,.5,1.0-yz95);kan95*=yz95;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.150,.062,.026)*(.5+y95*1.6),pas95*.88);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.150,.138,.122),met95*.92);
  diffuseColor.rgb*=1.0-koyu95;diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb*1.7+.012,vec3(.40,.375,.33),max(me95,met95)),par95*.7);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.010,.009,.008),is95);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.010,.007),ku95*.80);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.0035,.0035),kan95*.94);
  roughnessFactor=mix(roughnessFactor,.95,max(max(pas95,is95),ku95*.8));roughnessFactor=mix(roughnessFactor,.40,kan95*.85);roughnessFactor=mix(roughnessFactor,.46,max(met95,par95*me95)*.7);
  metalnessFactor=mix(metalnessFactor,0.0,max(max(pas95,is95),max(kan95,ku95)));metalnessFactor=mix(metalnessFactor,.72,met95*.8);}`;
 /* yükseklikten normal: göçük gerçekten çukur görünür */
 const KAB=`#include <normal_fragment_maps>
 if(uN95>0){vec3 sx95=dFdx(-vViewPosition),sy95=dFdy(-vViewPosition),r1=cross(sy95,normal),r2=cross(normal,sx95);float de95=dot(sx95,r1);vec3 gr=sign(de95)*(dFdx(h95)*r1+dFdy(h95)*r2);normal=normalize(abs(de95)*normal-gr*1.6);}`;
 function tak(m){if(!m||G.has(m)||!m.isMeshStandardMaterial)return;G.add(m);const eski=m.onBeforeCompile,an=m.customProgramCacheKey;
  m.onBeforeCompile=function(sh,r){eski.call(this,sh,r);if(sh.vertexShader.includes('vH95')||/* 225 sarılmış malzemeyi kopyalar: iki kez eklenmesin */!sh.fragmentShader.includes('#include <metalnessmap_fragment>'))return;Object.assign(sh.uniforms,U);
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vH95;').replace('#include <begin_vertex>','#include <begin_vertex>\nvH95=position;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+BAS).replace('#include <metalnessmap_fragment>',YUZ).replace('#include <normal_fragment_maps>',KAB);};
  m.customProgramCacheKey=function(){const k=an.call(this);return k.includes('|95')?k:k+'|95';};m.needsUpdate=true;S.say++;}
 /* boyutlar metre: gövde 1,82 boyunda */
 const CAP=[.115,.10,.12,.11];
 function yaz(){const g=I.on()&&MODE==='play',L=g?I.izler().slice(0,N):[],a=g&&P.eq.armor,k=a&&a.kan95||[0,0];L.forEach(([,z],i)=>{const r=CAP[z[0]]*(.75+.45*z[5]);U.uA95.value[i].set(z[1],z[2],z[3],z[8]?.082:r);U.uB95.value[i].set(z[8]?4:z[0],z[8]?(z[4]%.5)-.25:z[4],z[5],0);});U.uN95.value=L.length;U.uK95.value.set(k[0],k[1],a&&a.pas95||0);}
 if(I.AK){
  const _l=look170;look170=function(pt){const r=_l.apply(this,arguments);try{for(const n in pt){const m=pt[n];if(m&&m.isSkinnedMesh&&/^(kg|yg)_/.test(n)&&!/sac|topuz/.test(n))tak(m.material);}}catch(e){if(!S.err)console.warn('1095 yüzey',S.err=e);}return r;};
  const _c=clone170;clone170=function(){const c=_c.apply(this,arguments);try{c.traverse(m=>{if(m.isSkinnedMesh&&/^(kg|yg)_/.test(m.name)&&!/sac|topuz/.test(m.name))tak(m.material);});}catch(e){if(!S.err)console.warn('1095 yüzey',S.err=e);}return c;};/* ilk çizimden önce: malzeme iki kez derlenmesin */
  I.S.degis=yaz;let t=0;XTICK.push(dt=>{if((t-=dt)>0)return;t=.5;yaz();});
 }
 return{U,S,yaz,tak};
})();
