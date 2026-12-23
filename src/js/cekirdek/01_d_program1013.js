/* 1013 · Aynı işi yapan gölgelendirici programları tek programda toplanır (V10-A4). Kapatma ?c1013=0
   three.js ön/arka/çift yüz ve saydam/opak için ayrı program derler; oysa r147'de üçü aynı normali verir (gl_FrontFacing hep okunur) ve opaklık bir sayıdır.
   tools/build.py three.min.js'e iki çağrı ekler: KM1013(malzeme, parametreler) anahtar hesaplanmadan önce, opak1013 değeri malzemeye bağlanırken yazılır. */
{const S={on:!/[?&]c1013=0\b/.test(location.search),yon:0,opak:0};
 const ISIKLI={lambert:1,phong:1,physical:1,toon:1},DUZ={basic:1,sprite:1,points:1,dashed:1},YUZ=/DOUBLE_SIDED|FLIP_SIDED|faceDirection|<(?:normal_|clearcoat_|defaultnormal_)/,OPK=/OPAQUE|<output_fragment>/;
 const MET=new Map(),bak=s=>{let v=MET.get(s);if(v===undefined){v=(YUZ.test(s)?1:0)|(OPK.test(s)?2:0);MET.set(s,v);}return v;};
 self.KM1013=S.on&&typeof THREE!=='undefined'&&THREE.ShaderLib?function(m,p){
  const id=p.shaderID;
  if(ISIKLI[id]){if(!p.vertexTangents&&!(p.flipSided&&p.shadowMapEnabled)){if(!p.doubleSided){p.doubleSided=true;p.flipSided=false;S.yon++;}}}
  else if(DUZ[id]){if(!p.envMap&&(p.doubleSided||p.flipSided)){p.doubleSided=p.flipSided=false;S.yon++;}}
  else if(!id&&(m.isShaderMaterial||m.isRawShaderMaterial)){const b=bak(m.vertexShader)|bak(m.fragmentShader);if(!(b&1))p.doubleSided=p.flipSided=false;if(!(b&2))p.opaque=false;}
  if((ISIKLI[id]||DUZ[id])&&!p.transmission){p.opak1013=p.opaque?1:0;p.opaque=false;S.opak++;}
  return p;}:function(m,p){return p;};
 if(S.on&&typeof THREE!=='undefined'&&THREE.ShaderLib)for(const k in THREE.ShaderLib){const L=THREE.ShaderLib[k];if(!L||!L.fragmentShader||!L.fragmentShader.includes('#include <output_fragment>')||!L.uniforms)continue;
  L.uniforms.opak1013={value:0};L.fragmentShader='uniform float opak1013;\n'+L.fragmentShader.replace('#include <output_fragment>','diffuseColor.a=mix(diffuseColor.a,1.,opak1013);\n#include <output_fragment>');}
 self.__km1013=()=>S;}
