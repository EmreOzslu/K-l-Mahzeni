/* 1020 · Tür malzemesi (V10-GORSEL 7): düşman gövdesi zeminle aynı kahverengiydi. 760'ın doku karosu zaten neyin ne olduğunu biliyor (kemik, et, demir, deri, kumaş, pul);
   her malzeme kendi rengini ve parlaklığını alır: kemik fildişi, demir soğuk çelik üstünde pas, et mor ve kızıl çürük, deri ıslak koyu kızıl, kumaş küllü gri.
   Vuruş parlaması, buz ve seçkin rengi bozulmaz. three'nin onBuild kancasından tek blok: yeni malzeme, doku ve çizim yok.
   Kapatma: ?c1020=0 · __km1020(güç) */
const TURMAL1020=(()=>{
 const S={off:/[?&]c1020=0\b/.test(location.search)||LOW,n:0,U:{value:typeof MOBILE!=='undefined'&&MOBILE?.75:1}};if(S.off)return S;
 const A=`#include <color_fragment>
float m20=-1.,z20=1.,y20=0.,g20=0.,d20=1.;vec3 t20=vec3(1.);
#if defined( USE_UV ) && defined( B678 )
if(u20>0.){vec2 q=floor(vec2(vUv.x,1.-vUv.y)*4.);m20=clamp(q.x,0.,3.)+4.*clamp(q.y,0.,3.);float n=n678(vUv*37.),n2=n678(vUv*13.+7.);vec3 t=vec3(0.);
 if(m20<1.5||m20==11.||m20==15.){t=mix(vec3(.90,.94,.98),vec3(.98,.92,.90),n2);z20=1.05;d20=.78;}/* kumaş */
 else if(m20==2.){t=mix(vec3(1.30,1.24,1.0),vec3(1.12,.98,.72),n*.8);d20=1.38;}/* kemik */
 else if(m20==3.||m20==14.){t=mix(vec3(1.32,.72,.68),vec3(1.0,.82,.98),smoothstep(.35,.7,n2));z20=.6;d20=.80;}/* et */
 else if(m20==4.||m20==13.){t=mix(vec3(.90,.94,.96),vec3(1.0,.92,.86),n2);d20=.72;}/* kürk, saç: kül grisi */
 else if(m20==5.){t=vec3(.80,1.06,.62);z20=.72;d20=.8;}/* kabuk */
 else if(m20==7.){float p=smoothstep(.48,.72,n2*.6+n*.4);t=mix(vec3(.90,.97,1.03),vec3(1.30,.80,.52),p);z20=mix(.42,.95,p);y20=1.-p;d20=.9;}/* demir ve pas */
 else if(m20==8.){t=vec3(1.42,1.04,.50);z20=.5;y20=.7;}/* sırma */
 else if(m20==9.){t=mix(vec3(1.34,.70,.50),vec3(1.0,.62,.52),n2);z20=.55;d20=.74;}/* deri */
 else if(m20==10.){t=vec3(.60,1.06,.98);z20=.55;}/* pul */
 if(t.x>0.){float l=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),k=dot(t,vec3(.2126,.7152,.0722)),d=max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b),c=(d-min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b))/max(d,.001);
  /* zaten renkli olan (patronun kızılı, zehir yeşili) rengini korur */t20=t/k;g20=u20*(1.-smoothstep(.62,.92,c));diffuseColor.rgb=mix(diffuseColor.rgb,t20*l*d20,g20);}}
#endif`;
 const B=`if(m20>=0.){roughnessFactor*=z20;metalnessFactor=max(metalnessFactor,y20*.45);}
#include <lights_physical_fragment>`;
 /* 678'in alev derecelendirmesi her gövdeyi aynı toprak rengine boyar: malzeme rengi onun ardından, parlaklık değişmeden geri verilir */
 const C='if(g20>0.){float l=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(t20*l,gl_FragColor.rgb*t20,.35),min(1.,g20*1.25));}\n#include <encodings_fragment>';
 const M=THREE.Material.prototype,_b=M.onBuild;
 M.onBuild=function(o,p){_b.apply(this,arguments);if(!p||!p.skinning||!this.isMeshStandardMaterial||!this.customProgramCacheKey)return;if(String(this.customProgramCacheKey()).indexOf('yontu760')<0)return;
  const f=p.fragmentShader;if(!f.includes('#include <color_fragment>')||!f.includes('#include <lights_physical_fragment>'))return;p.uniforms.u20=S.U;
  p.fragmentShader='uniform float u20;\n'+f.replace('#include <color_fragment>',A).replace('#include <lights_physical_fragment>',B).replace('#include <encodings_fragment>',C);S.n++;};
 window.__km1020=v=>{if(v!=null)S.U.value=+v;return{n:S.n,guc:S.U.value};};
 return S;
})();
