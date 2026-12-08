/* ================= 1.0.7+ · Grafik: zemin/duvar/PBR dokularında 8× anizotropik filtre; Yüksek profilde bloom yoluna FXAA kenar yumuşatma
   (bloom ara katmanlarında tuvalin MSAA'sı işlemiyordu → masaüstünde testere kenarlar) ================= */
const GFX10={an:1,fx:null};
try{GFX10.an=Math.min(8,renderer.capabilities.getMaxAnisotropy?renderer.capabilities.getMaxAnisotropy():1);}catch(e){}
/* hedefle karşılaştır (üst sınırla değil): orta kalitede hedef 4 < an 16 iken her pbr() çağrısı 512² dokuyu mipmap'iyle yeniden yüklüyordu (doğuş başına ~12 ms takılma) */
function anis10(t){if(!t||!t.isTexture)return;const a=LOW?Math.min(2,GFX10.an):MID?Math.min(4,GFX10.an):GFX10.an;if(t.anisotropy!==a){t.anisotropy=a;if(t.image)t.needsUpdate=true;}}
function anisMat10(m){if(!m)return;for(const k of['map','bumpMap','normalMap','roughnessMap','emissiveMap','aoMap'])anis10(m[k]);}
{const _am=actMats;actMats=function(){const M=_am.apply(this,arguments);try{if(M&&!M.an10){M.an10=1;(M.floor||[]).forEach(anisMat10);anisMat10(M.wall);anisMat10(M.cap);}}catch(e){}return M;};}
if(typeof pbr==='function'){const _pb=pbr;pbr=function(){const t=_pb.apply(this,arguments);try{anis10(t);}catch(e){}return t;};}
/* FXAA (NVIDIA FXAA hafif sürüm) */
const FXAA10={uniforms:{tDiffuse:{value:null},resolution:{value:new THREE.Vector2(1/1024,1/768)}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
 fragmentShader:['uniform sampler2D tDiffuse;uniform vec2 resolution;varying vec2 vUv;',
 'void main(){vec2 r=resolution;vec3 L=vec3(.299,.587,.114);',
 'vec3 nw=texture2D(tDiffuse,vUv+vec2(-1.,-1.)*r).xyz,ne=texture2D(tDiffuse,vUv+vec2(1.,-1.)*r).xyz,sw=texture2D(tDiffuse,vUv+vec2(-1.,1.)*r).xyz,se=texture2D(tDiffuse,vUv+vec2(1.,1.)*r).xyz;vec4 mc=texture2D(tDiffuse,vUv);',
 'float lnw=dot(nw,L),lne=dot(ne,L),lsw=dot(sw,L),lse=dot(se,L),lm=dot(mc.xyz,L);float lmin=min(lm,min(min(lnw,lne),min(lsw,lse))),lmax=max(lm,max(max(lnw,lne),max(lsw,lse)));',
 'vec2 d=vec2(-((lnw+lne)-(lsw+lse)),(lnw+lsw)-(lne+lse));float red=max((lnw+lne+lsw+lse)*(.25*.125),1./128.);float rc=1./(min(abs(d.x),abs(d.y))+red);',
 'd=min(vec2(8.),max(vec2(-8.),d*rc))*r;vec3 a=.5*(texture2D(tDiffuse,vUv+d*(1./3.-.5)).xyz+texture2D(tDiffuse,vUv+d*(2./3.-.5)).xyz);',
 'vec3 b=a*.5+.25*(texture2D(tDiffuse,vUv-d*.5).xyz+texture2D(tDiffuse,vUv+d*.5).xyz);float lb=dot(b,L);gl_FragColor=vec4((lb<lmin||lb>lmax)?a:b,mc.a);}'].join('\n')};
function fxaaAdd10(){try{const c=composer||(typeof FGOV!=='undefined'&&FGOV.comp);if(!c||c.fx10||!THREE.ShaderPass)return;const p=new THREE.ShaderPass(FXAA10);c.addPass(p);c.fx10=p;GFX10.fx=p;fxaaRes10();}catch(e){console.warn('fxaa10',e);}}
function fxaaRes10(){if(!GFX10.fx)return;const pr=renderer.getPixelRatio();GFX10.fx.uniforms.resolution.value.set(1/Math.max(1,innerWidth*pr),1/Math.max(1,innerHeight*pr));}
if(typeof setupComposer==='function'){const _sc=setupComposer;setupComposer=function(){const r=_sc.apply(this,arguments);fxaaAdd10();return r;};}
fxaaAdd10();addEventListener('resize',()=>setTimeout(fxaaRes10,120));
{const _fa=fgApply;fgApply=function(){const r=_fa.apply(this,arguments);try{fxaaRes10();}catch(e){}return r;};}
