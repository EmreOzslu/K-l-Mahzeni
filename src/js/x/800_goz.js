/* 800 · Göz: gece turunun ortak gölgelendirici eki. 678'in tek bloğuna (GOV) ve renk aşamasına parça takar; yeni geçiş, yeni gerçek ışık yok.
 KG800.ekle(yer,glsl): 'ust' bildirimler · 'renk' yüzey rengi (ışıktan önce, w8 dünya konumu) · 'son' 678 bloğunun sonu (c6, w6, hy, hd, kL, mL, N6, fg hazır).
 Veri: d800[24] vec4 (paylaşılan tampon) ve iki doku: g800 (kutup gölge haritası), k800 (kül örtüsü).
   0 x açık · y saat · z nefes (−1..1) · w ayak kotu   1 xz kahraman · zw nefesin aktığı yön   2 kül örtüsü penceresi   3 kül rengi · w miktar
   4..7 gölge ışıkları (x,y,z, güç)   8..23 modüllerin kendi verisi */
const KG800=(()=>{
 const off=/[?&]c800=0\b/.test(location.search),D=new Float32Array(24*4),P8={ust:[],renk:[],son:[]};
 /* r147 birörnek kopyalarken dokuyu da kopyalar; işareti kapalı doku başvuruyla geçer, çizici yine doku olarak bağlar */
 const bag=t=>{t.isTexture=false;return t;};
 const bos=(r,g,b,a)=>{const t=new THREE.DataTexture(new Uint8Array([r,g,b,a]),1,1,THREE.RGBAFormat);t.needsUpdate=true;return t;};
 const U={d:{value:D},g:{value:null},k:{value:null}};
 const AD=['lambert','phong','standard','physical','toon'],OZ={};
 const SON=' gl_FragColor.rgb=max(c6,vec3(0.));\n}',RENK='#include <color_fragment>';
 /* dokular küçük birer kutuda durur: içerik değişir, kutu aynı kalır */
 const kutu=(n,m,f)=>{const t=new THREE.DataTexture(new Uint8Array(n*m*4).fill(255),n,m,THREE.RGBAFormat);t.minFilter=t.magFilter=f;t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.needsUpdate=true;return bag(t);};
 const G=kutu(256,8,THREE.LinearFilter);
 let KT=null;
 function kur(){
  if(off||typeof CEHRE678==='undefined')return;
  for(const k of AD){const L=THREE.ShaderLib[k];if(!L||!L.fragmentShader)continue;const o=OZ[k]||(OZ[k]=L.fragmentShader);if(!o.includes(SON)||!o.includes(RENK))continue;
   L.uniforms.d800={value:D};L.uniforms.g800={value:G};if(KT)L.uniforms.k800={value:KT};
   const w8=`
#if !defined(FLAT_SHADED)&&!defined(USE_SKINNING)
if(d800[0].x>0.&&d678[3].x>0.){vec3 v8=-vViewPosition,w8=vec3(dot(d678[0].xyz,v8)+d678[0].w,dot(d678[1].xyz,v8)+d678[1].w,dot(d678[2].xyz,v8)+d678[2].w);float y8=dot(d678[1].xyz,normalize(vNormal)),h8=w8.y-d800[0].w;
${P8.renk.join('\n')}
}
#endif
`;
   L.fragmentShader='uniform vec4 d800[24];uniform sampler2D g800;'+(KT?'\n#define KUL803\nuniform sampler2D k800;':'')+'\n'+o.replace('float b678=0.;','float b678=0.;\n'+P8.ust.join('\n')+'\n').replace(RENK,RENK+(P8.renk.length?w8:'')).replace(SON,' if(d800[0].x>0.){\n'+P8.son.join('\n')+'\n }\n'+SON);}
 }
 const v4=(i,x,y,z,w)=>{i*=4;D[i]=x;D[i+1]=y;D[i+2]=z;D[i+3]=w;};
 const S={t:0,err:{}};
 const on=()=>!off&&CEHRE678.on();
 /* her modülün karesi: hata yalnız o modülü susturur */
 const ISI=[];
 XTICK.push(dt=>{const ac=on()&&Z&&P&&P.rig&&MODE==='play';D[0]=ac?1:0;if(!ac)return;S.t+=dt;D[1]=S.t;D[3]=typeof gY10==='function'?gY10(P.x,P.z)||0:0;D[4]=P.x;D[5]=P.z;
  for(const f of ISI){if(S.err[f.ad])continue;try{f.f(dt);}catch(e){S.err[f.ad]=String(e&&e.stack||e);console.warn(f.ad,e);}}});
 /* dungeon: gerçek mahzen katı (açık dünya, deniz, arena değil) */
 const mahzen=z=>!!(z&&z.kind==='dungeon'&&z.grid&&z.W&&!z.world&&!z.sea&&!z.pvp);
 /* sabah830 ile ortaklık. iz: 835'in kül örtüsünde uzun ya da yuvarlak iz. dip: uçurumun koru, sisi, kıvılcımı. isik: 833 alevleri ve 834 huzmeleri aynı nefesle kısılır */
 function iz(x,z,w,h,an,ne,k,isi){if(typeof IZ835==='undefined')return;const r=Math.max(.16,Math.min(w,h)*.5),L=Math.max(0,Math.max(w,h)*.5-r),n=Math.min(5,1+Math.ceil(L/(r*.9))),c=Math.cos(an||0),q=-Math.sin(an||0);
  for(let i=0;i<n;i++){const o=n<2?0:(i/(n-1)*2-1)*L;IZ835.damga(x+c*o,z+q*o,r,k==null?1:k,isi||0,(isi||0)*.8,0,n>1?1:ne===2?-1-Math.random():.8);}}
 const DP={z:null,k:1,a:null},IS={value:1};
 function dip(k){if(typeof UCR832==='undefined'||!Z||!Z.uc832)return;const u=UCR832.U;if(DP.z!==Z||DP.k===1){if(k===1&&DP.z===Z)return;if(DP.z!==Z&&DP.k!==1&&k===1){DP.z=Z;DP.k=1;return;}DP.z=Z;DP.a=[u.dip,u.koyu,u.sis,u.kiv].map(c=>c.value.clone());}
  DP.k=k;[u.dip,u.koyu,u.sis,u.kiv].forEach((c,i)=>c.value.copy(DP.a[i]).multiplyScalar(k));}
 const YM=new WeakSet();
 function isik(k){IS.value=k;if(k!==1)isikYama();}
 function isikYama(){if(!Z||!Z.group)return;for(const o of Z.group.children){if(!/83[34]$/.test(o.name||''))continue;const m=o.material;if(!m||!m.isShaderMaterial||YM.has(m)||m.blending===THREE.NormalBlending)continue;YM.add(m);const i=m.fragmentShader.lastIndexOf('}');if(i<0)continue;m.uniforms.s800=IS;m.fragmentShader='uniform float s800;\n'+m.fragmentShader.slice(0,i)+' gl_FragColor*=s800;}';m.needsUpdate=true;}}
 return {iz,dip,isik,isikYama,off,on,D,G,v4,S,mahzen,kare:(ad,f)=>ISI.push({ad,f}),ekle(y,g){P8[y].push(g);kur();},kul(t){KT=t;kur();},bag,OZ};
})();
