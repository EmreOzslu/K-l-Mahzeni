/* 1019 · Ön duvar (V10-GORSEL 13): kameraya yakın duvarın üstü simsiyah bir banttı, çünkü duvarın tepesi bütün ateşlerden yukarıda kalır ve hiç ışık almaz.
   Artık odaya bakan kenarı içerideki ateşlerin rengini alır, taşı okunur; kahraman dibine gelince önündeki duvar yumuşakça alçalıp kesite iner, uzaklaşınca geri kalkar.
   Yöntem: 990'ın duvar malzemesine three'nin onBuild kancasından iki küçük blok; yeni malzeme, çizim, ışık ve kare başına iş yok (tek vec4). Oynanış ızgarası değişmez.
   Kapatma: ?c1019=0 · __km1019(ışık, kesit) */
const DUVAR1019=(()=>{
 const S={off:/[?&]c1019=0\b/.test(location.search)||LOW,n:0,z:null,g:null,err:null};if(S.off)return S;
 const bosT=new THREE.DataTexture(new Uint8Array([0]),1,1,THREE.RedFormat);bosT.needsUpdate=true;
 const U={u19p:{value:new THREE.Vector4(0,0,0,.62)},u19k:{value:new THREE.Vector4(0,1,1,1)},u19t:{value:bosT}};S.U=U;
 const VS=`#ifdef USE_INSTANCING
 if(u19p.z>.001){vec4 o19=instanceMatrix[3];vec2 d19=o19.xz-u19p.xy,k19=u19k.xy;float a19=dot(d19,k19),b19=abs(d19.x*k19.y-d19.y*k19.x),s19=u19p.z*smoothstep(.15,.85,a19)*(1.-smoothstep(2.6,3.9,a19))*(1.-smoothstep(1.7,3.4,b19));
  float y19=(instanceMatrix*vec4(transformed,1.)).y;if(s19>.001&&y19>u19p.w&&abs(instanceMatrix[1].y)>.01)transformed.y-=(y19-u19p.w)*.94*s19/instanceMatrix[1].y;}
#endif
#include <project_vertex>`;
 /* 671'in parlaklık tavanı ve 678'in "ışık almayan kararır" adımı önce biter; kenar ışığı en sona, ekran doğrusalına eklenir */
 const FS=`#ifdef B678
 if(d678[3].x>0.&&u19k.z>0.){vec3 y19=vec3(viewMatrix[1].x,viewMatrix[1].y,viewMatrix[1].z);float t19=smoothstep(.35,.8,dot(geometryNormal,y19));
  float c19=texture2D(u19t,w990.xz*u19t2).r,e19=smoothstep(.06,.5,c19);vec3 L19=vec3(0.);
  for(int i=0;i<4;i++){vec4 l=d678[16+i];if(l.w>0.){vec2 q=l.xz-w990.xz;float d=dot(q,q)+.8,b=max(0.,1.-d/110.);L19+=d678[20+i].xyz*(l.w*b*b/(.7+d*.14));}l=d678[30+i];if(l.w>0.){vec2 q=l.xz-w990.xz;float d=dot(q,q)+.8,b=max(0.,1.-d/110.);L19+=d678[34+i].xyz*(l.w*b*b/(.7+d*.14));}}
  float a19=dot(diffuseColor.rgb,vec3(.3,.59,.11));a19=a19/(a19+.12);/* taşın deseni kalır, kurumu bastırılır */
  vec3 r19=(L19*(.02+.34*e19)+vec3(.030,.025,.020)+vec3(.040,.031,.021)*e19)*t19+(vec3(.016,.014,.012)+L19*.03)*(1.-t19)*smoothstep(-.4,1.2,w990.y);
  r19*=a19*1.6*u19k.z;r19=r19/(1.+1.6*max(r19.x,max(r19.y,r19.z)));gl_FragColor.rgb=max(gl_FragColor.rgb,gl_FragColor.rgb*.4+r19);
 }
#endif
#include <encodings_fragment>`;
 const M=THREE.Material.prototype,_b=M.onBuild;
 M.onBuild=function(o,p){_b.apply(this,arguments);if(!p||p.skinning||!this.userData.y990||!this.customProgramCacheKey)return;if(!/\|d990/.test(this.customProgramCacheKey()))return;
  const v=p.vertexShader,f=p.fragmentShader;if(!v.includes('#include <project_vertex>')||!f.includes('#include <encodings_fragment>')||!f.includes('#include <color_fragment>'))return;
  p.uniforms.u19p=U.u19p;p.uniforms.u19k=U.u19k;p.uniforms.u19t=U.u19t;p.uniforms.u19t2=U2;
  p.vertexShader='uniform vec4 u19p,u19k;\n'+v.replace('#include <project_vertex>',VS);p.fragmentShader='uniform vec4 u19k;uniform sampler2D u19t;uniform vec2 u19t2;\n'+f.replace('#include <encodings_fragment>',FS);S.n++;};
 const U2={value:new THREE.Vector2(1,1)};
 function doku(z){S.z=z;S.g=z.grid;const w=z.W,h=z.H,d=new Uint8Array(w*h);if(!z.grid)return;for(let i=0;i<w*h;i++){const v=z.grid[i];d[i]=v===0||v===2?255:0;}const t=new THREE.DataTexture(d,w,h,THREE.RedFormat);t.unpackAlignment=1;t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;if(U.u19t.value!==bosT)U.u19t.value.dispose();U.u19t.value=t;U2.value.set(1/w,1/h);}
 S.kes=1;const K=new THREE.Vector3();
 XTICK.push(dt=>{if(S.err)return;try{if(!Z||!P)return;if(S.z!==Z||S.g!==Z.grid)doku(Z);const p=U.u19p.value,k=U.u19k.value;K.setFromMatrixColumn(camera.matrixWorld,2);const l=Math.hypot(K.x,K.z)||1;k.x=K.x/l;k.y=K.z/l;const h=Z.kind==='dungeon'&&MODE==='play'?S.kes:0;
  p.x=P.x;p.y=P.z;p.z+=(h-p.z)*Math.min(1,dt*4);p.w=.62+(typeof gY10==='function'&&Z.h10?gY10(P.x,P.z):0);}catch(x){S.err=String(x.stack||x);U.u19p.value.z=0;console.warn('1019',x);}});
 window.__km1019=(a,b)=>{if(a!=null)U.u19k.value.z=+a;if(b!=null)S.kes=+b;return{n:S.n,isik:U.u19k.value.z,kesit:U.u19p.value.toArray().map(v=>+v.toFixed(2)),err:S.err};};
 return S;
})();
