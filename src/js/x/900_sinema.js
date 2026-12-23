/* 900 · Sinematik görüntü (gece 1/10): mevcut tek son işlem geçişine (138 keskinlik/netlik) eklenen renk derecelendirmesi.
 Ek geçiş, ek çizim, ek hedef yok: aynı parça gölgelendiricide birkaç işlem. Diyarın kendi alev ve gök rengi gölgeye/ışığa ton verir,
 hafif S eğrisi, orta tonda doygunluk, yumuşak kenar kararması ve çok ince film tanesi. Kasabada sıcak ışık, serin gölge.
 Kapatma: Ayarlar > Görüntü > Sinematik ton, ya da ?c900=0. */
const SIN900=(()=>{
 const off=/[?&]c900=0/.test(location.search);
 const U={ex:{value:1},tod:{value:new THREE.Vector3(1,1,1)},gr:{value:0},tSh:{value:new THREE.Vector3(1,1,1)},tHi:{value:new THREE.Vector3(1,1,1)},vig:{value:0},gT:{value:0}};
 const S={z:null,mats:new Set(),err:0};
 const DEC='uniform float ex;uniform vec3 tod;uniform float gr;uniform vec3 tSh;uniform vec3 tHi;uniform float vig;uniform float gT;\n';
 const COD=`if(gr>0.){float L9=dot(o,vec3(.2126,.7152,.0722));
o*=mix(vec3(1.),tSh,(1.-smoothstep(0.,.55,L9))*gr)*mix(vec3(1.),tHi,smoothstep(.4,1.,L9)*gr);
o=mix(o,o*o*(3.-2.*o),.22*gr);L9=dot(o,vec3(.2126,.7152,.0722));o=mix(vec3(L9),o,1.+.1*gr*4.*L9*(1.-L9));
o*=tod*ex;vec2 q9=(vUv-.5)*vec2(1.,.82);o*=mix(1.,smoothstep(.98,.28,length(q9)),vig);
o+=(fract(sin(dot(mod(gl_FragCoord.xy,256.)+gT*7.,vec2(12.9898,78.233)))*43758.5453)-.5)*.016*gr;}
`;
 const on=()=>!off&&SET.sin900!==0;
 function patch(m,u){try{if(!m||S.mats.has(m)||typeof m.fragmentShader!=='string')return;let f=m.fragmentShader;
  if(f.indexOf('gl_FragColor=vec4(clamp(o,0.,1.),1.);')<0)return;
  f=DEC+f.replace('gl_FragColor=vec4(clamp(o,0.,1.),1.);',COD+'gl_FragColor=vec4(clamp(o,0.,1.),1.);');
  for(const k in U)u[k]=U[k];m.fragmentShader=f;m.needsUpdate=true;S.mats.add(m);}catch(e){S.err++;}}
 function hx(c){const r=((c>>16)&255)/255,g=((c>>8)&255)/255,b=(c&255)/255,mx=Math.max(r,g,b,.001);return [r/mx,g/mx,b/mx];}
 function tone(){const z=Z;S.z=z;let sh=[.93,.97,1.07],hi=[1.07,1,.88];
  try{if(z&&z.kind==='dungeon'&&typeof ACTS!=='undefined'){const a=ACTS[z.act]||ACTS[0];if(a){const s=hx(a.hemi?a.hemi[0]:0x4a546e),f=hx(a.flame||0xff8a2a);
   sh=s.map(v=>1+(v*1.1-1)*.3);hi=f.map(v=>1+(v*1.08-1)*.18);}}}catch(e){}
  U.tSh.value.set(sh[0],sh[1],sh[2]);U.tHi.value.set(hi[0],hi[1],hi[2]);}
 function sync(){const c=typeof composer!=='undefined'&&composer;if(c&&c.cas138&&c.cas138.material)patch(c.cas138.material,c.cas138.uniforms);
  if(typeof KL138!=='undefined'&&KL138.qm)patch(KL138.qm,KL138.qm.uniforms);
  const o=on();U.gr.value=o?.62:0;U.vig.value=o?(MOBILE?.28:.36):0;if(Z!==S.z)tone();U.gT.value=(U.gT.value+.37)%17;}
 if(!off){const _rn=render;render=function(){try{sync();}catch(e){S.err++;}return _rn.apply(this,arguments);};
  const _sh=setHTML;setHTML=function(){let h=_sh.apply(this,arguments);try{const T=typeof t27==='function'?t27:(a,b)=>a;
   const row=`<div class="li"><span>${T('Sinematik ton','Cinematic grade')}</span><button class="btn sm" data-sin900="1">${SET.sin900===0?T('Kapalı','Off'):T('Açık','On')}</button></div><div class="aciklama132">${T('Diyarın ışığına göre renk, yumuşak kenar ve ince film tanesi. Ek maliyeti yok denecek kadar az.','Biome-aware color, soft vignette and fine film grain. Near-zero cost.')}</div>`;
   h=h.includes('<!-- Emre 2026-12-10')?h.replace('<!-- Emre 2026-12-10',row+'<!-- Emre 2026-12-10'):h;}catch(e){}return h;};
  document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-sin900]');if(!t)return;SET.sin900=SET.sin900===0?1:0;try{saveSet();}catch(_){}
   const T=typeof t27==='function'?t27:(a,b)=>a;t.textContent=SET.sin900===0?T('Kapalı','Off'):T('Açık','On');},true);}
 return {U,S,on,tone};
})();
