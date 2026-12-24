/* 1022 · Malzeme farkı (V10-GORSEL2 8): metal, deri, kumaş, ıslak et ateşe aynı cevabı veriyordu, hepsi tek kilden gibiydi.
   Metal   koyu taban, üstünde sert ışıltı      Deri/kemik  geniş, sönük        Kumaş/kürk  ışığı emer, yalnız kıyısı seçilir      Islak et/pul  lif boyunca kopuk çizgi parlar
   Vurgu elindeki fenerden ve 678'in en yakın ateşlerinden gelir, o yüzden meşalenin yanından geçerken zırhın üstünde yürür. Düşmanda malzemeyi 760 karosu (1020'nin m20'si), kahramanda ve silahta metal/pürüz haritası söyler.
   three'nin onBuild kancasından tek blok; yeni malzeme, doku, ışık ve çizim yok. Kademe düştükçe söner, LOW'da yok. Kapatma: ?c1022=0 · __km1022(güç) */
const MALISIK1022=(()=>{
 const S={off:/[?&]c1022=0\b/.test(location.search)||LOW,n:0,g:1,U:{value:new THREE.Vector2(0,1)}};if(S.off)return S;
 const T=MOBILE?4:8;
 const BLOK=v=>`#ifdef B678
if(d678[3].x>0.&&u22.x>0.){float s22=0.,e22=20.,m22=0.,y22=1.;/* vurgu gücü, keskinlik, metal, emme */
${v?` if(m20==7.||m20==8.){s22=8.*mix(.35,1.,y20);e22=27.;m22=1.;y22=.62;}else if(m20==10.){s22=5.;e22=26.;y22=.72;}else if(m20==3.||m20==14.){float c=smoothstep(.45,.75,n678(vUv*vec2(70.,16.)));s22=4.5*c;e22=17.;y22=.84;}
 else if(m20==9.){s22=.7;e22=7.;y22=.74;}else if(m20==2.){s22=.8;e22=9.;}else if(m20==4.||m20==13.)y22=.40;else if(m20==5.||m20==6.||m20==12.){s22=.4;e22=8.;y22=.95;}/* kabuk, taş, kor kumaş değildir */else if(m20>=0.)y22=.55;`:` float r=clamp(roughnessFactor,0.,1.);m22=smoothstep(.10,.45,metalnessFactor);s22=mix(.8*(1.-r),7.,m22);e22=mix(7.,mix(44.,22.,r),m22);y22=mix(mix(1.,.78,smoothstep(.6,.95,r)),.72,m22);`}
 vec3 v22=-vViewPosition,V22=normalize(vViewPosition),w22=vec3(dot(d678[0].xyz,v22)+d678[0].w,dot(d678[1].xyz,v22)+d678[1].w,dot(d678[2].xyz,v22)+d678[2].w),k22=vec3(0.);
 if(s22>.02){for(int i=-1;i<${T};i++){vec4 l=i<0?vec4(d678[3].z+.8,d678[7].z+2.6,d678[3].w+1.4,.8):i<4?d678[16+i]:d678[26+i];if(l.w<=0.)continue;vec3 q=l.xyz-w22;q.y+=.9;float d=dot(q,q),b=1.-d/144.;if(b<=0.)continue;
   vec3 L=normalize(q.x*d678[0].xyz+q.y*d678[1].xyz+q.z*d678[2].xyz),H=normalize(L+V22);float n=max(0.,dot(normal,H));k22+=(i<0?vec3(1.,.80,.56):i<4?d678[20+i].xyz:d678[30+i].xyz)*(pow(n,e22)*l.w*b*b/(.8+d*.12));}
  k22*=s22;k22=k22/(1.+max(k22.x,max(k22.y,k22.z)));}
 float a22=1.-max(0.,dot(normal,V22));a22*=a22*a22;
 gl_FragColor.rgb=gl_FragColor.rgb*mix(1.,mix(y22,1.,a22),u22.x)+k22*mix(vec3(.8),mix(vec3(1.),diffuseColor.rgb/max(.02,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))),.3)*1.1,m22)*u22.x;}
#endif
#include <encodings_fragment>`;
 const M=THREE.Material.prototype,_b=M.onBuild;
 M.onBuild=function(o,p){_b.apply(this,arguments);if(!p||!this.isMeshStandardMaterial)return;const f=p.fragmentShader;if(!f.includes('#include <encodings_fragment>')||!f.includes('#include <normal_fragment_begin>')||!f.includes('#include <metalnessmap_fragment>'))return;
  p.uniforms.u22=S.U;p.fragmentShader='uniform vec2 u22;\n'+f.replace('#include <encodings_fragment>',BLOK(f.includes('float m20=')));S.n++;};
 XTICK.push(dt=>{const h=(FGOV.lv|0)>=4?0:S.g*(MOBILE?.85:1),u=S.U.value;u.x+=(h-u.x)*Math.min(1,dt*3);});
 /* Kat lordunun bütün gövdesi öğesinin renginde ışıyordu (tek renk kil). Işıma kısılır; öğe rengi halka, göz ve gölge ışığında kalır */
 {const _l=lordSpawn;lordSpawn=function(z){const v=_l.apply(this,arguments);try{const l=z&&z.lord,e=l&&l.e;if(e&&e.rig&&!e.m1022){e.m1022=1;e.rig.root.traverse(m=>{const t=m.material;if(t&&t.emissive&&!m.userData.own&&t.emissiveIntensity===.35&&t.emissive.getHex()===new THREE.Color(l.L.c).getHex())t.emissiveIntensity=.06;});}}catch(x){console.warn('1022',x);}return v;};}
 window.__km1022=v=>{if(v!=null){S.g=+v;S.U.value.x=+v;}return{n:S.n,guc:+S.U.value.x.toFixed(2)};};
 return S;
})();
