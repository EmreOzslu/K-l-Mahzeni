/* 1024 · Mühür Sütunu gerçekten sütun: patronu koruyan "kulsutun" eski kutu golem gövdesiyle, neredeyse siyah (#2a2a34) çiziliyordu; ekranda biçimsiz kara leke gibiydi.
   Artık 760'ın yontusu: basamaklı kaide, kırık tepeli dikilitaş, demir kuşak, yere çakılı zincirler, dört yüzünde turkuaz mühür ve rün. Tek ağ, tek çizim; yeni malzeme ve doku yok.
   Yalnız görüntü: can, vuruş alanı ve yer aynı. Kapatma: ?c1024=0 */
const SUTUN1024=(()=>{
 const S={off:/[?&]c1024=0\b/.test(location.search)||typeof YONTU760==='undefined',n:0};if(S.off)return S;
 const Y7=YONTU760,PI=Math.PI,ID='kulsutun',RUN=[0x00d8b8,0x10ffe0];
 Y7.tarif([ID],{sk:{hy:.62,ox:.52,oy:.66,hd:.86,ua:.38,fa:.40,lx:.19,th:.30},ayak:.72,durus:{},yap(Y){
  /* köşe alfası 1.02: yalnız bu gövdenin imi (ötekiler en çok 1; opak malzemede görünmez), aşağıda okunur */Y.sey(1.02);Y.k('body').m('tas',0x6f675b,0xb9ac93);
  /* kaide */Y.kutu(0,.07,0,.50,.07,.50,{ry:.06});Y.kutu(0,.20,0,.40,.07,.40,{ry:-.03});Y.kutu(0,.32,0,.33,.06,.33,{ust:.9});
  /* gövde: iki parça, üstteki hafif kaymış; arada çatlak */Y.kutu(0,.80,0,.255,.44,.255,{ust:.90,n:3});Y.kutu(.018,1.50,-.012,.222,.27,.222,{ust:.88,ry:.10,n:3});
  /* kırık tepe */Y.kaya(.02,1.80,0,.17,.13,.17,{puruz:.35});Y.kaya(-.09,1.90,.05,.085,.14,.08,{rz:.25});Y.kaya(.11,1.86,-.05,.07,.10,.07,{rz:-.4});
  /* dökülen taş */for(const[x,z,s]of[[.50,.34,.10],[-.52,.22,.085],[-.30,-.52,.11],[.36,-.50,.07],[.10,.58,.06]])Y.kaya(x,s*.5,z,s,s*.75,s,{az:1,ry:x*5});
  /* demir kuşak ve halkalar */Y.m('demir',0x5d544a,0xb09a78,-.8);Y.kutu(0,1.225,0,.262,.045,.262);Y.kutu(0,.41,0,.285,.03,.285);
  for(let i=0;i<4;i++){const a=PI/4+i*PI/2,c=Math.sin(a),s=Math.cos(a);Y.halka(c*.36,1.21,s*.36,.052,.014,{ry:a});Y.zincir([[c*.36,1.16,s*.36],[c*.47,.72,s*.47],[c*.66,.05,s*.66]],.034,{n:11});Y.boru([[c*.66,.16,s*.66],[c*.68,-.02,s*.68]],[.03,.018],{n:5,s:1});}
  /* mühür: dört yüzde halka, içinde rün; aşağı akan çizik */
  for(let i=0;i<4;i++){const a=i*PI/2,X=Math.cos(a),Z=-Math.sin(a),nx=Math.sin(a),nz=Math.cos(a),P=(u,y,d)=>[X*u+nx*d,y,Z*u+nz*d],R=(L,w)=>Y.boru(L,w,{n:4,s:L.length-1,tk:.6});
   Y.m('lav',...RUN,5);Y.halka(...P(0,.90,.243),.135,.019,{ry:a,n:16,k:4});
   R([P(0,1.00,.244),P(0,.66,.252)],.018);R([P(-.075,.95,.244),P(0,.88,.246),P(.075,.95,.244)],.016);R([P(-.06,.83,.247),P(.06,.83,.247)],.016);
   R([P(0,.66,.252),P(-.04,.58,.255),P(.03,.51,.257),P(0,.46,.258)],.014);
   R([P(-.05,1.60,.214),P(.05,1.50,.219),P(-.05,1.40,.222)],.017);R([P(0,1.68,.212),P(0,1.34,.224)],.013);}
  Y.m('lav',...RUN,5);Y.top(.01,1.78,0,.10,.07,.10,{n:7,m:4,ton:1});
 }});
 const _ap=BESTIARY635.apply;BESTIARY635.apply=function(e,t){if((t===ID||e&&e.t===ID)&&Y7.ac()&&e&&e.rig){if(e.rig.p760===ID)return false;if(Y7.tak(e,ID)){S.n++;return true;}}return _ap.apply(this,arguments);};
 /* 678 her gövdeyi toprak tonuna çeker, turkuaz griye dönerdi: rünün rengi (yalnız ışıma 5) o adımdan sonra geri verilir, yavaşça nefes alır */
 const M=THREE.Material.prototype,_b=M.onBuild;
 M.onBuild=function(o,p){_b.apply(this,arguments);if(!p||!p.skinning||!this.isMeshStandardMaterial||!this.customProgramCacheKey||String(this.customProgramCacheKey()).indexOf('yontu760')<0)return;/* vG760'ı 760'ın kendi kancası bundan sonra tanımlar */const f=p.fragmentShader;if(!f.includes('#include <encodings_fragment>'))return;
  p.fragmentShader=f.replace('#include <encodings_fragment>',`if(vG760>4.5){float n24=.8;
#ifdef B678
 n24+=.2*sin(d678[3].y*1.7);
#endif
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.03,.72,.60)*n24,.88);}
#ifdef USE_COLOR_ALPHA
 else if(vColor.a>1.01)gl_FragColor.rgb+=(diffuseColor.rgb+.012)*vec3(.54,.66,.58)*(1.-smoothstep(.0,.10,dot(gl_FragColor.rgb,vec3(.3,.59,.11))));/* mührün ışığı taşa vurur: karanlık arenada da okunur, aydınlıkta payı yok */
#endif
#include <encodings_fragment>`);};
 return S;
})();
