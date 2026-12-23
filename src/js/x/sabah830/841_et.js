/* 841 · Et ve kumaş: düşman gövdeleri alçı gibi soluk durmasın. Dokunun açık grisi koyulaşır, köşe renginin kendi tonu (kan, küf, kor, is) öne çıkar;
   parlayan yerler (göz, kor) aynen kalır. 772'nin gövde kancasına tek satır eklenir: ek çizim, ek doku yok. Kapatma: ?d841=0 */
const ET841=(()=>{
 const AK=SB830.acik(841),U={value:0},H=new WeakSet();
 if(AK){const _k=kenar628;kenar628=function(m){const r=_k.apply(this,arguments);if(!m||H.has(m)||!m.onBeforeCompile||!(m.isMeshStandardMaterial||m.isMeshPhongMaterial||m.isMeshLambertMaterial||m.isMeshToonMaterial))return r;H.add(m);
   const o=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=function(s,g){o.call(this,s,g);if(s.fragmentShader.includes('uE841;'))return;s.uniforms.uE841=U;
    s.fragmentShader='uniform float uE841;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n if(uE841>0.){vec3 e8=diffuseColor.rgb;float l8=dot(e8,vec3(.3,.59,.11));e8=max(vec3(0.),mix(vec3(l8),e8,2.1))*(.30+.85*l8);diffuseColor.rgb=mix(diffuseColor.rgb,e8,uE841);}');};
   m.onBeforeCompile.kr628=1;m.onBeforeCompile.y671=o.y671;m.customProgramCacheKey=function(){return(k?k.call(this):'')+'|e841';};m.needsUpdate=true;return r;};
  XTICK.push(()=>{U.value=SB830.on()&&Z&&Z.kind==='dungeon'?1:0;});}
 return{U};
})();
