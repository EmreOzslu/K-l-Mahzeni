/* 1035 · Görünüm: kasaba ve mahzen için beşer ışık dili. 678'in bölge profilini ve yüzeylerin son adımındaki kontrast/pozlama/ikili tonu değiştirir; telefon ve bilgisayarda aynı yol, HUD etkilenmez.
   Yeni ışık, çizim, geçiş ya da doku yok; kare başına iş yok. Seçim: GORUNUM1035.SEC. Deneme: ?kasaba=k1..k5 · ?mahzen=m1..m5 · 0 = eski görünüm. LOW'da 678 gibi kapalı.
   g: [kontrast, orta nokta, pozlama, doygunluk] · go: gölgenin rengi · is: ışığın rengi · pay: gölge boyasının gücü · bo: bütün sahnenin tona çekilme payı · ko: canlı rengin (ateş, büyü, kan) korunma payı · hz: ateşin yerdeki ışık lekesinin çarpanı (904) · uc: uçurum dibinin [boyanma, parlaklık] payı · er: 1 ise ateş yalnız dibini boyar
   öbür harfler 678'in profil alanları. Mahzende diyarın kendi rengi KAL kadar korunur. */
const GORUNUM1035=(()=>{
 const L={
  k1:{hz:[.95,.82,.72],ad:['Kor ve Kurşun','Ember and Lead'],g:[1.4,.05,1.18,1.12],go:[.76,.98,1.2],is:[1.09,.99,.88],s:[.72,.98,1.16],h:[1.1,.97,.84],d:.95,m:[.030,.042,.052],mk:.2,w:1,u:.5,k:.18,T:[.84,1.0,1.12],ko:.85,bo:.42,pay:.7,er:1},
  k2:{hz:[.62,.64,.72],ad:['Ay Işığı','Moonlight'],g:[1.22,.05,1.2,.92],go:[.60,.88,1.40],is:[.98,1.01,1.05],s:[.42,.84,1.42],h:[1.1,.98,.84],d:.84,m:[.026,.046,.078],mk:.3,w:1,u:.4,k:.26,b:0xa9c4e6,T:[.66,.96,1.32],ko:.75,bo:.6,pay:.9,er:1},
  k3:{hz:[1.1,.74,.72],ad:['Sönen Akşam','Dying Dusk'],g:[1.16,.06,1.24,1.14],go:[1.10,.84,1.06],is:[1.2,.94,.8],s:[1.12,.84,1.06],h:[1.14,.95,.82],d:1,m:[.080,.050,.058],mk:.34,w:.8,u:.4,k:.3,b:0xe6b49a,T:[1.14,.93,.98],ko:.7,bo:.45,pay:.7,er:0},
  k4:{hz:[.5,.56,.66],ad:['Gravür','Engraving'],g:[1.62,.05,1.35,.3],go:[.97,1.0,1.03],is:[1.05,1.0,.93],s:[.97,1.0,1.03],h:[1.08,.98,.88],d:.6,m:[.040,.041,.042],mk:.26,w:1,u:.6,k:.2,T:[.98,1.0,1.02],ko:.2,bo:.85,pay:.8,er:1},
  k5:{hz:[.6,.66,.74],ad:['Berrak Kış','Clear Winter'],g:[.72,.1,1.75,1.1],go:[.86,1.0,1.16],is:[.98,1.0,1.03],s:[.9,1.0,1.1],h:[1.06,1.0,.92],d:1,m:[.072,.080,.090],mk:.1,w:.7,u:.15,k:.1,b:0xdfe8ee,T:[.92,1.0,1.08],ko:.5,bo:.35,pay:.4,er:1},
  m1:{hz:[1.0,.62,.36],uc:[.5,.35],ad:['Meşale Karası','Torch Black'],g:[1.75,.06,1.1,1.1],go:[.96,.98,1.04],is:[1.22,.9,.66],s:[.95,.98,1.05],h:[1.1,.97,.85],d:.98,m:[.018,.017,.018],mk:.18,w:.9,u:.85,k:.16,T:[.98,.99,1.02],ko:.95,bo:.3,pay:.6,er:1},
  m2:{hz:[.55,.52,.6],uc:[.85,.6],ad:['Soğuk Taş','Cold Stone'],g:[1.35,.055,1.25,1.05],go:[.58,.94,1.36],is:[1.04,.98,.94],s:[.58,.94,1.26],h:[1.1,.97,.84],d:.96,m:[.022,.040,.054],mk:.34,w:1,u:.55,k:.34,b:0xa8c8d4,T:[.76,1.0,1.18],ko:.7,bo:.7,pay:.85,er:1},
  m3:{hz:[.95,.4,.3],uc:[.9,.5],ad:['Kan ve Kor','Blood and Ember'],g:[1.45,.055,1.25,1.1],go:[1.42,.72,.72],is:[1.3,.82,.64],s:[1.26,.80,.80],h:[1.16,.93,.8],d:1.06,m:[.066,.022,.018],mk:.32,w:.7,u:.6,k:.36,b:0xe08a68,T:[1.24,.86,.80],ko:.45,bo:.7,pay:.8,er:0},
  m4:{hz:[.5,.66,.5],uc:[.85,.65],ad:['Yosunlu Derin','Mossy Deep'],g:[1.25,.055,1.3,1.0],go:[.62,1.14,1.02],is:[.94,1.06,.84],s:[.66,1.10,.98],h:[1.08,1.0,.84],d:.98,m:[.022,.054,.046],mk:.46,w:1,u:.5,k:.44,b:0xa4d4bc,T:[.80,1.10,1.0],ko:.5,bo:.7,pay:.85,er:1},
  m5:{hz:[.5,.56,.66],uc:[.6,.8],ad:['Berrak Taş','Clear Stone'],g:[.72,.1,1.8,1.05],go:[.94,1.0,1.08],is:[.99,1.0,1.03],s:[.97,1.0,1.03],h:[1.05,1.0,.92],d:1,m:[.050,.050,.050],mk:.12,w:.6,u:.2,k:.16,T:[1.0,1.0,1.0],ko:.45,bo:.55,pay:.4,er:1}};
 const par=n=>(new RegExp('[?&]'+n+'=([a-z0-9]+)').exec(location.search)||[])[1],SEC={kasaba:par('kasaba')||'',mahzen:par('mahzen')||''},KAL=.15;
 const G=new Float32Array(12),B=new Float32Array(12);/* G: gölgelendiricinin okuduğu, B: bölgenin değeri. Yalnız oyun sahnesi çizilirken açılır: envanter ve menü figürleri boyanmaz */
 const UST='uniform vec4 g35[3];\n',CAP='#include <encodings_fragment>',KOD=`
#ifdef TONE_MAPPING
if(g35[0].x>0.){const vec3 W5=vec3(.2126,.7152,.0722);vec3 l5=max(gl_FragColor.rgb,0.);float q5=max(1e-4,dot(l5,W5)),m5=max(l5.x,max(l5.y,l5.z)),d5=(m5-min(l5.x,min(l5.y,l5.z)))/(m5+.02)*smoothstep(.06,.4,m5);
 l5*=clamp(pow(q5/g35[0].y,g35[0].x-1.),.16,1.9)*g35[0].z;q5=dot(l5,W5);l5=mix(vec3(q5),l5,mix(g35[0].w,1.,d5*.7));
 vec3 t5=mix(g35[1].xyz,g35[2].xyz,smoothstep(.012,.17,q5));l5=mix(l5,q5*t5,g35[1].w*(1.-d5*g35[2].w)*(1.-smoothstep(.25,.8,q5)*.6))*t5;
 gl_FragColor.rgb=l5*(1.+l5*.12)/(1.+l5*.32);}
#endif
`;
 for(const k of['basic','lambert','phong','standard','physical','toon']){const m=THREE.ShaderLib[k];if(!m||!m.fragmentShader.includes(CAP))continue;m.uniforms.g35={value:G};m.fragmentShader=UST+m.fragmentShader.replace(CAP,KOD+CAP);}
 {const a=scene.onBeforeRender,b=scene.onAfterRender;scene.onBeforeRender=function(){a.apply(this,arguments);if(B[0]&&MODE==='play'&&CEHRE678.on())G.set(B);};scene.onAfterRender=function(){G[0]=0;b.apply(this,arguments);};}
 /* uçurumun dibi ve aşağıdaki şehir kendi gölgelendiricisini kullanır: renkleri bölgeye girerken bir kez çekilir */
 const T=new THREE.Color(),UC=new Map();let ucz=null;
 function ucurum(z,g){const L=[];if(typeof UCURUM692!=='undefined')for(const k of['sis','tas'])L.push(UCURUM692.U[k]);if(typeof UCR832!=='undefined')for(const k of['dip','koyu','sis'])if(UCR832.U)L.push(UCR832.U[k]);
  if(ucz!==z){ucz=z;UC.clear();}
  for(const u of L){const c=u&&u.value;if(!c||!c.isColor)continue;let o=UC.get(u);if(!o||c.r!==o.y.r||c.g!==o.y.g||c.b!==o.y.b)UC.set(u,o={a:c.clone(),y:c.clone()});
   if(g){const y=o.a.r*.3+o.a.g*.55+o.a.b*.15;T.setRGB(y*g.go[0],y*g.go[1],y*g.go[2]);c.copy(o.a).lerp(T,g.uc[0]).multiplyScalar(g.uc[1]);}else c.copy(o.a);o.y.copy(c);}}
 /* 678 bölgeye girerken çağırır: son adımın değerlerini yazar, karışmış profili döndürür */
 function uygula(z,p,D){B[0]=0;D[95]=0;const z0=z.kind==='dungeon',g=L[z.kind==='town'?SEC.kasaba:z0?SEC.mahzen:''];if(z0)ucurum(z,g);if(!g)return p;
  const r=z0?KAL:0,q=(a,b)=>a.map((v,i)=>v+((b?b[i]:v)-v)*r),n=(a,b)=>a+(b-a)*r;
  B.set(g.g,0);B.set(g.go,4);B[7]=g.bo;B.set(g.is,8);B[11]=g.ko;D[95]=g.er;
  return Object.assign({},p,{kok:p.kok||p,s:q(g.s,p.s),h:q(g.h,p.h),d:n(g.d,p.d),m:q(g.m,p.m),T:q(g.T,p.T),mk:n(g.mk,p.mk),w:n(g.w,p.w),u:n(g.u,p.u),k:n(g.k,p.k),b:g.b||p.b,pay:g.pay});}
 const hav=z=>L[z.kind==='town'?SEC.kasaba:z.kind==='dungeon'?SEC.mahzen:''];
 function havuz(z,c){const g=hav(z);if(g&&CEHRE678.on()){c.r*=g.hz[0];c.g*=g.hz[1];c.b*=g.hz[2];}}
 function sec(yer,k){SEC[yer]=L[k]?k:'';if(Z&&CEHRE678.S.z===Z&&CEHRE678.S.pr){CEHRE678.ortam(false);CEHRE678.gir(Z);CEHRE678.S.ent=0;if(HAVUZ904.S.m)HAVUZ904.build();}}
 return{L,SEC,uygula,havuz,sec,B};
})();
