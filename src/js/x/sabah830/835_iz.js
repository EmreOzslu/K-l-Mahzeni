/* 835 · Zemin hatırlar: yerdeki kül örtüsü ayağının altında ezilir, takla ve devrilen beden kürer, patlama yerinde kızgın çatlaklı krater bırakıp soğur.
   Yöntem: oyuncuyu izleyen 28 m'lik halka doku (512², R ezik · G ısı · B is). Kare başına tek küçük geçiş, en çok 1 örnekli çizim; zemin gölgelendiricisi onu dünya konumundan okur.
   Kül ~70 sn'de geri dolar, köz ~4 sn'de söner. WebGL2 yoksa ya da LOW'da kurulmaz. Kapatma: ?d835=0 */
const IZ835=(()=>{const API={dur:0};
 const AK=SB830.acik(835)&&!LOW&&renderer.capabilities.isWebGL2,B=28,N=512,CAP=64;
 const U={t:{value:null},n:{value:null},p:{value:new Float32Array(4)}},H=new WeakSet(),L=[],S={z:null,cx:0,cz:0,ar:0,ag:0,ab:0,sol:0,n:0};
 let rt=null,sc=null,cm=null,dam=null,sol=null,a0=null,a1=null;const ay={x:0,z:0,yan:1};
 function kur(){rt=new THREE.WebGLRenderTarget(N,N,{depthBuffer:false,stencilBuffer:false,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,generateMipmaps:false});
  U.t.value=rt.texture;U.n.value=SB830.gurultu();sc=new THREE.Scene();cm=new THREE.Camera();const kar=new THREE.PlaneGeometry(2,2);
  sol=new THREE.Mesh(kar,new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Vector3()}},depthTest:false,depthWrite:false,transparent:true,blending:THREE.CustomBlending,blendEquation:THREE.ReverseSubtractEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,0.);}'}));sol.frustumCulled=false;sol.renderOrder=0;
  const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',kar.attributes.position);g.setIndex(kar.index);a0=new THREE.InstancedBufferAttribute(new Float32Array(CAP*4),4);a1=new THREE.InstancedBufferAttribute(new Float32Array(CAP*4),4);a0.setUsage(THREE.DynamicDrawUsage);a1.setUsage(THREE.DynamicDrawUsage);g.setAttribute('a0',a0);g.setAttribute('a1',a1);
  dam=new THREE.Mesh(g,new THREE.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,blending:THREE.CustomBlending,blendEquation:THREE.MaxEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,
   vertexShader:`attribute vec4 a0,a1;varying vec2 q;varying vec3 c;varying float k;void main(){q=position.xy;c=a1.rgb;k=a1.w;float s=sin(a0.w),o=cos(a0.w);vec2 v=vec2(q.x*(k>0.?k:1.),q.y)*a0.z;v=vec2(v.x*o+v.y*s,-v.x*s+v.y*o);gl_Position=vec4((a0.xy+v)/${B}.*2.-1.,0.,1.);}`,
   /* k<0: patlama, kenarı dağınık yıldız; k>0: ayak ya da gövde izi */
   fragmentShader:'varying vec2 q;varying vec3 c;varying float k;void main(){float r=length(q);if(k<0.){float a=atan(q.y,q.x);r*=1.+.16*sin(a*5.+k*9.)+.10*sin(a*11.-k*5.)+.06*sin(a*23.+k);}float f=1.-smoothstep(k<0.?.45:.55,1.,r);gl_FragColor=vec4(c.r*f,c.g*f*f,c.b*(1.-smoothstep(.2,.9,r)),1.);}'}));dam.frustumCulled=false;dam.renderOrder=1;sc.add(sol,dam);}
 const damga=(x,z,r,R,G,Bs,rot,k)=>{if(!AK||!S.z||Z!==S.z||L.length>=CAP-4||Math.abs(x-P.x)>13.5||Math.abs(z-P.z)>13.5)return;const u=((x%B)+B)%B,v=((z%B)+B)%B;
  for(const a of[0,u<r?B:u>B-r?-B:0])for(const b of[0,v<r?B:v>B-r?-B:0]){if(L.length>=CAP)return;L.push([u+a,v+b,r,rot||0,R,G,Bs,k==null?1:k]);if(b===0&&!(v<r||v>B-r))break;}};
 function zemin(z){const M=actMats(z.act);for(const m of M.floor){if(!m||H.has(m)||!WUV12.has(m))continue;H.add(m);const o=m.onBeforeCompile,k=m.customProgramCacheKey;
   m.onBeforeCompile=function(s,r){o.call(this,s,r);if(!s.fragmentShader.includes('varying vec2 vW12;')||s.fragmentShader.includes('uT835;'))return;s.uniforms.uT835=U.t;s.uniforms.uN835=U.n;s.uniforms.uP835=U.p;
    s.fragmentShader='uniform sampler2D uT835,uN835;uniform vec4 uP835;vec4 k835=vec4(0.);float c835=0.;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 if(uP835.z>0.){vec2 p8=vW12-uP835.xy;float m8=1.-smoothstep(11.,13.4,max(abs(p8.x),abs(p8.y)));k835=texture2D(uT835,vW12/${B}.)*m8;vec4 n8=texture2D(uN835,vW12*.052),f8=texture2D(uN835,vW12*.29);
  float g8=texture2D(uGAO12,vW12/uGS12).r;float kul=smoothstep(.40,.86,n8.r*.72+f8.g*.24+g8*.42)*uP835.z;
  float r9=texture2D(uT835,(vW12-normalize(p8+.001)*.085)/${B}.).r*m8;float ke=(k835.r-r9)*(.25+kul);
  vec3 kr=vec3(.235,.222,.208)*(.62+.62*f8.g)*(.8+.4*f8.a);diffuseColor.rgb=mix(diffuseColor.rgb,kr,kul*(1.-.94*k835.r)*.84);
  diffuseColor.rgb*=clamp(1.+ke*1.7,.45,1.8)*(1.-.24*k835.r*(1.-kul));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.011,.010),k835.b*.88);c835=f8.b;}`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 if(k835.g>.004){float i8=k835.g,y8=smoothstep(.30,.80,c835+i8*.25);totalEmissiveRadiance+=vec3(1.,.27,.045)*(i8*(.10+1.75*y8*i8))+vec3(1.,.72,.34)*pow(i8,5.)*y8*1.2;}`);};
   m.customProgramCacheKey=function(){return(k?k.call(this):'')+'|k835';};m.needsUpdate=true;}}
 const gec=()=>AK&&SB830.on()&&MODE==='play'&&Z&&Z.kind==='dungeon'&&SB830.zindan(Z)&&P;
 function sil(x,w,y,h){if(w<=0||h<=0)return;rt.scissorTest=true;rt.scissor.set(x,y,w,h);renderer.setRenderTarget(rt);renderer.clear(true,false,false);}
 function serit(a,b,yatay){/* dünya aralığı [a,b) yeni girdi: halkada sil */const px=N/B;let i=Math.floor(a*px),j=Math.ceil(b*px);if(j-i>=N){sil(0,N,0,N);return;}i=((i%N)+N)%N;const w=Math.ceil((b-a)*px)+1,k=Math.min(w,N-i);if(yatay){sil(i,k,0,N);sil(0,w-k,0,N);}else{sil(0,N,i,k);sil(0,N,0,w-k);}}
 function gecis(){const z=Z;if(!rt)kur();if(z!==S.z){S.z=z;zemin(z);S.cx=1e6;L.length=0;ay.x=P.x;ay.z=P.z;}
  U.p.value[0]=P.x;U.p.value[1]=P.z;U.p.value[2]=API.dur?0:1;
  const eski=renderer.getRenderTarget(),ac=renderer.autoClear;let deg=0;const cc=renderer.getClearColor(_c),ca=renderer.getClearAlpha();
  const dx=P.x-S.cx,dz=P.z-S.cz;if(Math.abs(dx)>1||Math.abs(dz)>1){renderer.setClearColor(0,0);if(Math.abs(dx)>B/2||Math.abs(dz)>B/2)sil(0,N,0,N);else{if(dx)dx>0?serit(S.cx+B/2,P.x+B/2,1):serit(P.x-B/2,S.cx-B/2,1);if(dz)dz>0?serit(S.cz+B/2,P.z+B/2,0):serit(P.z-B/2,S.cz-B/2,0);}S.cx=P.x;S.cz=P.z;renderer.setClearColor(cc,ca);deg=1;}
  const fr=Math.floor(S.ar),fg=Math.floor(S.ag),fb=Math.floor(S.ab),n=L.length;if(n||fr||fg>=6||fb){S.ar-=fr;S.ag-=fg;S.ab-=fb;sol.material.uniforms.c.value.set(fr/255,fg/255,fb/255);sol.visible=!!(fr||fg||fb);
   for(let i=0;i<n;i++){const o=L[i];a0.setXYZW(i,o[0],o[1],o[2],o[3]);a1.setXYZW(i,o[4],o[5],o[6],o[7]);}dam.geometry.instanceCount=n;dam.visible=n>0;if(n){a0.needsUpdate=a1.needsUpdate=true;}L.length=0;
   renderer.autoClear=false;rt.scissorTest=false;renderer.setRenderTarget(rt);renderer.render(sc,cm);renderer.autoClear=ac;deg=1;S.n++;}
  if(deg)renderer.setRenderTarget(eski);}
 const _c=new THREE.Color();
 if(AK){
  XTICK.push(dt=>{if(!gec())return;S.ar+=dt*3.6;S.ag+=dt*62;S.ab+=dt*9;/* 255 birim: ezik ~70 sn, ısı ~4 sn, is ~28 sn */
   const d=Math.hypot(P.x-ay.x,P.z-ay.z),yuv=P.roll>0||P.dashS||P.leap;if(d>(yuv?.22:.40)&&!P.dead){const a=Math.atan2(P.x-ay.x,P.z-ay.z);ay.yan*=-1;if(d<3){if(yuv)damga(P.x,P.z,.46,.95,0,0,a,1);else damga(P.x+Math.cos(a)*.13*ay.yan,P.z-Math.sin(a)*.13*ay.yan,.27,.9,0,0,a,.58);}ay.x=P.x;ay.z=P.z;}
   let n=0;for(const e of Z.enemies){if(e.dead||e.gone||e.rise||n>14)continue;if(e.ix835==null){e.ix835=e.x;e.iz835=e.z;continue;}const u=e.x-e.ix835,v=e.z-e.iz835,q=u*u+v*v,k=e.d&&e.d.sc||1;if(q<.2*k)continue;e.ix835=e.x;e.iz835=e.z;if(q>9)continue;n++;e.iy835=-(e.iy835||1);const a=Math.atan2(u,v);damga(e.x+Math.cos(a)*.13*k*e.iy835,e.z-Math.sin(a)*.13*k*e.iy835,(e.boss?.62:.25)*k,.8,0,0,a,.7);}
  });
  {const _r=render;render=function(){if(gec())try{gecis();}catch(e){if(!S.err){S.err=1;console.warn('835',e);}}else if(S.z&&Z!==S.z)S.z=null;return _r.apply(this,arguments);};}
  {const _d=decal;decal=function(t,x,z,b){const r=_d.apply(this,arguments);if(t===TEX.scorch&&S.z&&!(arguments[6]>900))damga(x,z,Math.min(3.2,b*.5),1,.85,.8,0,-1-Math.random());return r;};}
  {const _e=explode;explode=function(p){const r=_e.apply(this,arguments);if(S.z&&p){const fx=p.s&&p.s.sk&&p.s.sk.el,k=Math.min(2.6,(p.expl||1.4)*1.05);damga(p.x,p.z,k,1,fx==='cold'?0:.95,fx==='cold'?0:.85,0,-1-Math.random());}return r;};}
  {const _f=flashFx;flashFx=function(x,y,z,c,r){const v=_f.apply(this,arguments);if(S.z&&r>.9&&y<1.7){_c.set(c||0xffffff);const s=_c.r>.6&&_c.b<.45?Math.min(.7,.25+r*.2):0;damga(x,z,Math.min(1.9,r*.62),.85,s,s*.7,0,-1-Math.random());}return v;};}
  ON.add('kill',(e,s,i)=>{if(e&&S.z){const k=e.d&&e.d.sc||1;damga(e.x,e.z,(e.boss?1.8:.62)*k,1,0,0,Math.random()*6,.7);}},-60,'iz835');
 }
 return Object.assign(API,{S,damga,U,zemin});
})();
