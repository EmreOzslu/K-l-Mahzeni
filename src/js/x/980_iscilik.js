/* 980 · İşçilik: mahzende birim küp, silindir ve küreden kurulu kalan ne varsa taş ustasının elinden geçer.
   nesne    sunak, dikilitaş, heykel, taş levha ve parlayan küreler oyma biçim alır (yer, çarpışma ve etkileşim aynı; yalnız geometri değişir)
   engel    kilitli odanın kırmızı saydam kutusu yerine tavandan inen demir parmaklık, dişlerinde kor rünler (499 çağırır)
   çıkış    kapı halkasının çevresine kaideli sivri taş kemer
   duvar    dokunun tekrarı büyük lekelerle kırılır, dibi nemli, üst kenarı aşınmış; ışık almayan yüz kapkara kalmaz (kendi dokusuyla dolgu)
   ateş     meşale ve mangalın dibinde is, üstünde ince duman (iki örnekli çizim)
   halka    yanında iş olmayan süs rünleri kalkar; yerde yalnız anlamı olan halka kalır
   Tarama yalnız sahneye nesne eklenince. Yeni ışık yok, kare başı new/DOM yok. Kapatma: ?c980=0 */
const ISCILIK980=(()=>{
 const AK=acik710(980),S={n:0,err:0,z:null,boy:-1,say:{},t:0,duman:null},G={},U={t:{value:0}};
 let P1=null;const q=()=>P1||(P1={b:new THREE.BoxGeometry(1,1,1),c:new THREE.CylinderGeometry(1,1,1,12),c8:new THREE.CylinderGeometry(1,1,1,8),k:new THREE.ConeGeometry(1,1,9),k4:new THREE.ConeGeometry(1,1,4),s:new THREE.SphereGeometry(1,12,9),d:new THREE.DodecahedronGeometry(1),o:new THREE.OctahedronGeometry(1),t:new THREE.TorusGeometry(1,.09,6,22),y:new THREE.TorusGeometry(1,.1,6,14,Math.PI)});
 const TS=0x3e3933,KO=0x292521,AC=0x524b43,DE=0x2c2926,BR=0x7a5a2c,KA=0x1a1614,PI=Math.PI;
 let mt=null;const mat=()=>mt||(mt=new THREE.MeshLambertMaterial({vertexColors:true,color:0xa29a90,emissive:0x0a0907}));
 const yap=(ad,f)=>G[ad]||(G[ad]=KIR718.paint(f(q())));
 /* sunak: birim küpe oturur (−.5…+.5), her ölçüye gerilir */
 const sunak=()=>yap('sunak',a=>{const L=[[a.b,0,-.43,0,1.12,.14,1.12,KO],[a.b,0,-.33,0,1,.07,1,TS],[a.b,0,.02,0,.8,.66,.8,TS],[a.b,0,.38,0,.94,.07,.94,KO],[a.b,0,.455,0,1.1,.09,1.1,AC]];
  for(const x of[-1,1])for(const z of[-1,1])L.push([a.c8,x*.4,.02,z*.4,.075,.66,.075,AC],[a.b,x*.4,-.27,z*.4,.2,.07,.2,KO],[a.b,x*.4,.32,z*.4,.2,.06,.2,KO]);
  for(let i=0;i<4;i++){const s=Math.sin(i*PI/2),c=Math.cos(i*PI/2),r=i*PI/2;L.push([a.b,s*.405,-.02,c*.405,.46,.5,.02,KA,0,0,r],[a.y,s*.41,.14,c*.41,.17,.2,.25,AC,0,0,r],[a.b,s*.415,-.06,c*.415,.05,.4,.03,AC,0,0,r],[a.o,s*.42,.2,c*.42,.05,.07,.03,BR,0,0,r]);}
  L.push([a.b,0,.505,0,.72,.012,.72,KA],[a.t,0,.51,0,.27,.27,.2,BR,1.5708]);return L;});
 const levha=()=>yap('levha',a=>[[a.b,-.25,0,-.22,.47,1,.53,TS,0,.02],[a.b,.26,.05,-.27,.45,.9,.43,AC,.03],[a.b,-.2,.03,.28,.56,.86,.4,KO,-.03,0,.05],[a.b,.31,-.06,.2,.34,.9,.46,TS,0,-.04],[a.d,.02,.1,.02,.06,.5,.05,KO],[a.d,.43,.1,.47,.07,.6,.06,AC]]);
 const dikili=()=>yap('dikili',a=>{const L=[[a.b,0,-.84,0,.62,.12,.62,KO],[a.b,0,-.73,0,.5,.1,.5,TS],[a.k4,0,.12,0,.36,2.4,.36,TS,0,0,PI/4],[a.b,0,-.36,0,.5,.05,.5,AC],[a.b,0,.18,0,.4,.05,.4,AC],[a.o,0,1.18,0,.1,.17,.1,BR]];
  for(let i=0;i<4;i++){const s=Math.sin(i*PI/2),c=Math.cos(i*PI/2),r=i*PI/2;L.push([a.b,s*.2,-.08,c*.2,.17,.42,.03,KA,0,0,r],[a.b,s*.215,-.08,c*.215,.03,.34,.03,BR,0,0,r],[a.k,s*.31,-.66,c*.31,.05,.26,.05,DE,-.35*c,.35*s]);}return L;});
 const taban=()=>yap('taban',a=>{const L=[[a.c8,0,-.32,0,.62,.36,.62,KO],[a.c8,0,.02,0,.54,.32,.54,TS],[a.c8,0,.34,0,.46,.32,.46,AC]];for(let i=0;i<8;i++){const t=(i+.5)*PI/4;L.push([a.b,Math.sin(t)*.56,-.02,Math.cos(t)*.56,.07,.5,.07,i%2?KO:AC,0,0,t]);}return L;});
 const sutun=()=>yap('sutun',a=>{const L=[[a.b,0,-.46,0,1,.08,1,KO],[a.b,0,-.40,0,.82,.05,.82,TS],[a.c8,0,.0,0,.27,.76,.27,TS],[a.c8,0,-.33,0,.36,.08,.36,AC],[a.c8,0,.36,0,.36,.06,.36,AC],[a.b,0,.43,0,.8,.08,.8,KO]];/* bitişik sütunlu kaide, üstünde dört pençe */
  for(let i=0;i<4;i++){const t=(i+.5)*PI/2,s=Math.sin(t),c=Math.cos(t);L.push([a.c8,s*.29,.0,c*.29,.07,.72,.07,AC],[a.k4,s*.42,.53,c*.42,.08,.16,.08,DE,c*-.35,s*.35]);}return L;});
 const heykel=()=>yap('heykel',a=>{const L=[[a.b,0,.07,0,.86,.14,.86,KO],[a.b,0,.2,0,.72,.14,.72,TS],[a.b,0,.31,0,.62,.08,.62,AC]];/* cübbe: on iki kıvrım, omuz, kukuleta, içi boş karanlık yüz, elleri kılıç kabzasında */
  for(let i=0;i<12;i++){const t=i/12*PI*2;L.push([a.k,Math.sin(t)*.17,.88,Math.cos(t)*.15,.105,1.14,.1,i%2?TS:KO,Math.cos(t)*-.1,Math.sin(t)*.1]);}
  L.push([a.c,0,.86,0,.2,1.02,.18,TS],[a.s,0,1.36,0,.3,.17,.2,TS],[a.k,0,1.66,-.02,.21,.46,.22,AC,-.1],[a.s,0,1.56,.0,.185,.2,.18,TS],[a.s,0,1.55,.085,.12,.145,.12,KA]);
  for(const x of[-1,1])L.push([a.c8,x*.2,1.18,.13,.07,.42,.07,TS,.62,0,x*-.5],[a.s,x*.045,1.02,.27,.055,.05,.055,AC]);
  L.push([a.b,0,.66,.28,.075,.66,.025,AC],[a.b,0,.99,.28,.3,.045,.05,BR],[a.c8,0,1.07,.28,.022,.15,.022,KO],[a.o,0,1.16,.28,.045,.05,.045,BR]);return L;});
 const kristal=()=>{if(G.kr)return G.kr;const o=q().o;G.kr=KIR718.paint([[o,0,0,0,.72,1.25,.72,0xffffff,0,0,.4],[o,.5,-.5,.2,.26,.5,.26,0xd8d8d8,.3,-.5],[o,-.45,-.45,-.25,.24,.46,.24,0xe8e8e8,-.3,.5],[o,.05,-.55,-.5,.2,.4,.2,0xc8c8c8,-.6]]);return G.kr;};
 const kemer=()=>yap('kemer',a=>{const L=[];for(const x of[-1,1]){L.push([a.b,x*1.12,.12,0,.62,.24,.7,KO],[a.b,x*1.12,.3,0,.5,.12,.56,TS],[a.b,x*1.12,.92,0,.32,1.14,.36,TS],[a.b,x*1.12,1.53,0,.46,.12,.5,AC]);for(const z of[-1,1])L.push([a.c8,x*1.0,.92,z*.19,.07,1.14,.07,AC],[a.c8,x*1.24,.92,z*.19,.07,1.14,.07,KO]);L.push([a.k4,x*1.36,1.95,0,.14,.72,.14,KO,0,0,PI/4]);
   for(let i=0;i<6;i++){const t=i/6,u=(i+.5)/6*1.18,X=x*(1.12-Math.sin(u)*1.2*.94),Y=1.6+Math.sin(u*1.12)*.98;L.push([a.b,X,Y,0,.36,.33,.4,i%2?TS:AC,0,x*(.25+t*.75)]);}}
  L.push([a.b,0,2.66,0,.3,.42,.48,AC],[a.o,0,2.66,.25,.12,.17,.06,BR],[a.k4,0,3.06,0,.15,.46,.15,KO,0,0,PI/4],[a.b,0,.035,0,2.1,.07,.9,KO]);return L;});
 const sbt=m=>{m.userData.keep12=1;m.userData.i980=1;return m;};
 /* ---------- nesneleri tanı ve giydir ---------- */
 function ek(ad){S.say[ad]=(S.say[ad]||0)+1;S.n++;}
 function giydir(g,M){const C=g.children;if(!C.length||g.userData.i980)return;g.userData.i980=1;
  if(C.length>=6&&C[1].geometry===RG.cone&&C[1].material===M.stone&&C[2].geometry===RG.sph&&C[0].geometry===RG.box){for(const c of C)c.visible=false;g.add(sbt(new THREE.Mesh(heykel(),mat())));ek('heykel');return;}
  if(g.userData.tor&&g.userData.sw){const k=g.userData.tor.geometry.parameters,s=k&&k.radius?k.radius/.8:1,m=sbt(new THREE.Mesh(kemer(),mat()));m.scale.setScalar(s*.98);g.add(m);ek('kemer');return;}
  for(const c of C){if(!c.isMesh||c.isInstancedMesh)continue;const s=c.scale,t=c.material===M.stoneD||c.material===M.stone;
   if(t&&c.geometry===RG.box&&s.y>.55&&s.y<1.2&&s.x>.6&&s.z>.5&&s.x<1.6){c.geometry=sunak();c.material=mat();ek('sunak');}
   else if(t&&c.geometry.type==='CylinderGeometry'&&c.geometry.parameters.radialSegments===4&&c.geometry.parameters.height>1.4){c.geometry=dikili();c.material=mat();c.rotation.y=0;ek('dikili');}
   else if(t&&c.geometry===RG.box&&s.y<.36&&s.x>.8&&s.x<1.3&&Math.abs(s.x-s.z)<.05&&c.position.y<.2){c.geometry=taban();c.material=mat();ek('taban');}
   else if(t&&c.geometry.type==='CylinderGeometry'&&c.geometry.parameters.radialSegments===6&&c.geometry.parameters.height>1.2){const p=c.geometry.parameters;c.scale.set(p.radiusBottom*2.1,p.height,p.radiusBottom*2.1);c.geometry=sutun();c.material=mat();ek('sutun');}
   else if(c.geometry===RG.sph&&s.x>.15&&s.x<.34&&C.length<5&&(c.material.isMeshBasicMaterial&&!c.material.map||c.material.emissive&&c.material.emissiveIntensity>1)){const e=(c.material.isMeshBasicMaterial?c.material.color:c.material.emissive).clone();
    c.geometry=kristal();c.material=new THREE.MeshLambertMaterial({color:e.clone().lerp(new THREE.Color(0xffffff),.12),emissive:e.multiplyScalar(.42),vertexColors:true});c.userData.dyn=1;ek('kristal');}}}
 function tek(m){if(m.userData.i980||m.isInstancedMesh)return;m.userData.i980=1;const s=m.scale,k=m.geometry.type;
  if(k==='BoxGeometry'&&m.material&&m.material.color&&m.material.color.getHex()===0x7a7068&&s.y<.3){m.geometry=levha();m.material=mat();ek('levha');return;}
  if(k==='PlaneGeometry'&&m.material.map===TEX.rune&&m.material.opacity<=.36&&!Z.inter.some(i=>dist(i.x,i.z,m.position.x,m.position.z)<1.6)&&!Z.anim.some(a=>a.o===m)){m.visible=false;ek('rün');}}
 function tara(z){const M=propMats();for(const o of z.group.children.slice()){if(o.userData.i980)continue;if(o.isGroup||o.type==='Group')giydir(o,M);else if(o.isMesh)tek(o);}}
 /* ---------- kilitli oda engeli ---------- */
 const demir=()=>yap('demir',a=>{/* 1 m'lik dilim: iki çubuk, kuşaklar, alt diş */const L=[];for(const x of[-.25,.25])L.push([a.c8,x,1.15,0,.04,2.3,.04,DE],[a.k4,x,-.05,0,.07,.24,.07,DE,PI],[a.o,x,2.36,0,.06,.12,.06,BR]);for(const y of[.42,1.15,1.88])L.push([a.b,0,y,0,1.02,.09,.07,DE],[a.o,-.25,y,.05,.06,.06,.04,BR],[a.o,.25,y,.05,.06,.06,.04,BR]);return L;});
 let mE=null;const korMat=()=>mE||(mE=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{t:U.t},vertexShader:'varying vec2 v;varying float w;void main(){v=uv;w=length(modelMatrix[0].xyz);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;varying float w;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(41.7,289.1)))*4371.5);}
  void main(){vec2 p=vec2(v.x*w*1.9,v.y*4.);vec2 i=floor(p),f=fract(p)-.5;float r=h(i);float a=abs(f.x),b=abs(f.y);float g=1.-smoothstep(.03,.07,min(abs(a-.16)+step(.32,b),r<.5?abs(f.y-f.x*(r-.25)*4.)+step(.2,a):abs(b-.16)+step(.16,a)));
   float dal=.45+.55*sin(t*2.6+i.y*1.3+r*6.);float ta=pow(1.-v.y,2.2)*(.35+.2*sin(t*7.+v.x*w*3.));float e=smoothstep(0.,.06,v.x)*smoothstep(1.,.94,v.x);
   gl_FragColor=vec4(vec3(1.,.27,.08)*(g*dal*.85*(1.-v.y*.5)+ta*.55)*e,1.);}`}));
 function engel(op){const g=new THREE.Group();for(const d of op){const w=Math.max(1.4,d.n+.6),n=Math.max(1,Math.round(w)),h=new THREE.Group();h.position.set(d.x,0,d.y);if(d.ox)h.rotation.y=PI/2;for(let i=0;i<n;i++){const m=new THREE.Mesh(demir(),mat());m.position.x=-w/2+(i+.5)*w/n;m.scale.x=w/n;h.add(m);}const k=new THREE.Mesh(new THREE.PlaneGeometry(1,1),korMat());k.scale.set(w,2.25,1);k.position.y=1.14;h.add(k);g.add(h);}
  g.position.y=2.6;g.userData.i980=1;S.engel={g,t:0,z:Z};return g;}
 /* ağır kapı sesi: taş gürlemesi + zincir tıkırtısı, inişte tok demir; yankı gönderimine de gider */
 let gurB=null;
 function gurle(in_){try{const c=AU.ctx;if(!c||!AU.on&&AU.on!==undefined)return;S.ses=(S.ses||0)+1;const t=c.currentTime,cik=c.createGain();cik.gain.value=.5;cik.connect(AU.sfx10||AU.m);const Y=typeof SES737!=='undefined'&&SES737.S&&SES737.S.gir;if(Y&&Z.kind==='dungeon')cik.connect(Y);
  if(!gurB){gurB=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=gurB.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){v=(v+(Math.random()*2-1)*.09)*.985;d[i]=v*2.2;}}
  const gr=(b,d,g,f)=>{const s=c.createBufferSource(),l=c.createBiquadFilter(),a=c.createGain();s.buffer=gurB;l.type='lowpass';l.frequency.value=f;a.gain.setValueAtTime(.0001,b);a.gain.linearRampToValueAtTime(g,b+d*.2);a.gain.exponentialRampToValueAtTime(.0001,b+d);s.connect(l);l.connect(a);a.connect(cik);s.start(b);s.stop(b+d+.02);};
  const vur=(b,f,g,d)=>{for(const k of[1,2.76,5.4]){const o=c.createOscillator(),a=c.createGain();o.type='triangle';o.frequency.setValueAtTime(f*k,b);o.frequency.exponentialRampToValueAtTime(f*k*.86,b+d);a.gain.setValueAtTime(g/k,b);a.gain.exponentialRampToValueAtTime(.0001,b+d/Math.sqrt(k));o.connect(a);a.connect(cik);o.start(b);o.stop(b+d+.02);}};
  if(in_){gr(t,.32,.5,900);vur(t+.24,58,.8,.7);gr(t+.24,.6,.9,260);}else{gr(t,1.1,.8,340);for(let i=0;i<7;i++)vur(t+.06+i*.12,210+(i&1)*34,.09,.1);vur(t+.98,72,.4,.45);}setTimeout(()=>{try{cik.disconnect();}catch(e){}},2600);}catch(e){S.err++;}}
 /* ---------- duvar ve zemin ---------- */
 function yuzey(m,duvar){if(!m||m.userData.y980||!m.map||m.isShaderMaterial)return;m.userData.y980=1;
  /* dolgu: yüzeyin kendi dokusu kadar ışır; ışık almayan yüz kapkara kalmaz */const E9='#include <emissivemap_fragment>',DO=duvar===2?'totalEmissiveRadiance+=vec3(.20,.18,.16)*(.45+.9*h980(w980.xz*2.3)*h980(w980.xz*.7+3.));':'totalEmissiveRadiance+=diffuseColor.rgb*vec3('+(duvar?'.46,.42,.38':'.13,.125,.12')+');';
  if(!duvar){const e=m.onBeforeCompile,ka=m.customProgramCacheKey?m.customProgramCacheKey():'';m.customProgramCacheKey=()=>ka+'|z980';m.onBeforeCompile=function(s,r){e&&e.call(this,s,r);s.fragmentShader=s.fragmentShader.replace(E9,E9+'\n'+DO);};}
  if(duvar){const e=m.onBeforeCompile,ka=m.customProgramCacheKey?m.customProgramCacheKey():'';m.customProgramCacheKey=()=>ka+'|d980'+duvar;m.onBeforeCompile=function(s,r){e&&e.call(this,s,r);s.fragmentShader=s.fragmentShader.replace(E9,E9+'\n'+DO);const a='#include <project_vertex>',b='#include <color_fragment>';if(!s.vertexShader.includes(a)||!s.fragmentShader.includes(b))return;
   s.vertexShader='varying vec3 w980;\n'+s.vertexShader.replace(a,a+'\n{vec4 q9=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nq9=instanceMatrix*q9;\n#endif\nw980=(modelMatrix*q9).xyz;}');
   s.fragmentShader='varying vec3 w980;\nfloat h980(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 k=fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1.,0.),vec2(12.9,78.2)),dot(i+vec2(0.,1.),vec2(12.9,78.2)),dot(i+1.,vec2(12.9,78.2))))*43758.5);return mix(mix(k.x,k.y,f.x),mix(k.z,k.w,f.x),f.y);}\n'+s.fragmentShader.replace(b,b+`
   {float u9=w980.x+w980.z,l9=h980(vec2(u9*.31,w980.y*.42)),k9=h980(vec2(u9*2.7,w980.y*2.3));diffuseColor.rgb*=.80+.42*l9;float n9=(1.-smoothstep(.05,.55+l9*.6,w980.y));diffuseColor.rgb*=mix(vec3(1.),vec3(.55,.62,.56),n9*.75);float a9=smoothstep(2.15,2.55,w980.y+k9*.35)*step(w980.y,3.4);diffuseColor.rgb*=1.+a9*.30;}`);};}
  m.needsUpdate=true;}
 /* ---------- is ve duman ---------- */
 let mI=null,mD=null;function atesler(z){const L=z.lights.filter(l=>l.fl&&l.y>1&&l.y<1.8).slice(0,48);S.duman=null;if(!L.length||LOW)return;
  if(!mI){mI=new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,vertexShader:'varying vec2 v;varying float r;void main(){v=uv*2.-1.;r=instanceMatrix[3].x*3.1+instanceMatrix[3].z;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;varying float r;void main(){float a=atan(v.y,v.x),d=length(v)*(1.+.16*sin(a*3.+r)+.09*sin(a*7.+r*2.));gl_FragColor=vec4(.02,.016,.013,.62*(1.-smoothstep(.12,.95,d)));}'});
   mD=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:U.t},vertexShader:'varying vec2 v;varying float r;uniform float t;void main(){v=uv;vec4 c=viewMatrix*modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);r=fract(instanceMatrix[3].x*.37+instanceMatrix[3].z*.61);float e=uv.y;vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);c.xyz+=up*e*2.1;c.x+=position.x*(.22+e*.62)+sin(t*.8+e*3.+r*6.)*.16*e;gl_Position=projectionMatrix*c;}',
    fragmentShader:'varying vec2 v;varying float r;uniform float t;float h(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 k=fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1.,0.),vec2(12.9,78.2)),dot(i+vec2(0.,1.),vec2(12.9,78.2)),dot(i+1.,vec2(12.9,78.2))))*43758.5);return mix(mix(k.x,k.y,f.x),mix(k.z,k.w,f.x),f.y);}void main(){float n=h(vec2(v.x*2.2+r*9.,v.y*3.-t*.75))*.65+h(vec2(v.x*5.,v.y*7.-t*1.5+r*5.))*.35;float a=smoothstep(.34,.8,n)*(1.-abs(v.x-.5)*2.)*smoothstep(0.,.18,v.y)*(1.-v.y);gl_FragColor=vec4(mix(vec3(.42,.25,.12),vec3(.13,.12,.12),smoothstep(0.,.4,v.y)),a*.40);}'});}
  const kur=(ma,f)=>{const m=new THREE.InstancedMesh(FXG.plane,ma,L.length);m.frustumCulled=false;sbt(m);const x=new THREE.Matrix4();L.forEach((l,i)=>{f(x,l,i);m.setMatrixAt(i,x);});z.group.add(m);return m;};
  const a=kur(mI,(x,l,i)=>{const s=1.5+(i%3)*.3;x.makeRotationX(-PI/2);x.scale(new THREE.Vector3(s,s,1));x.setPosition(l.x,.022,l.z);}),b=kur(mD,(x,l)=>{x.makeTranslation(l.x,l.y+.1,l.z);});a.name='is980';b.name='duman980';b.renderOrder=4;S.duman=b;}
 /* ---------- dükkânlar: arka duvarda ve kirişte mesleğin eşyası (yerden yüksek, yolu kapatmaz) ---------- */
 const AH=0x4a321e,PR=0xc0a068,DM=0x77736c,KZ=0xff7a2a;
 const DUK={
  demir:(a,L,w)=>{for(let i=0;i<4;i++){const x=-w/2+1.3+i*(w-2.6)/3;L.push([a.b,x,1.95,.06,1.5,.09,.08,AH]);if(i&1){for(let j=0;j<3;j++){const u=x-.45+j*.45;L.push([a.b,u,1.45,.12,.07,.8,.025,DM],[a.k4,u,1.0,.12,.05,.16,.02,DM,PI],[a.b,u,1.86,.12,.24,.05,.05,BR],[a.c8,u,2.0,.12,.022,.22,.022,AH]);}}else{for(let j=0;j<3;j++){const u=x-.45+j*.45;L.push([a.t,u,1.68,.12,.13,.15,.3,DM]);}L.push([a.b,x-.2,1.25,.12,.04,.5,.04,DM,0,.12],[a.b,x-.1,1.25,.12,.04,.5,.04,DM,0,-.12],[a.b,x+.35,1.2,.12,.05,.55,.05,AH],[a.b,x+.35,1.48,.12,.26,.15,.14,DM]);}}
   for(let i=0;i<14;i++)L.push([a.t,-w/2+.7,2.6-i*.1,.5,.05,.07,.3,DM,0,0,i&1?PI/2:0]);},
  simya:(a,L,w)=>{L.push([a.b,0,2.35,.35,w-1.2,.08,.08,AH]);for(let i=0;i<11;i++){const x=-w/2+1.1+i*(w-2.2)/10,h=.35+(i*7%4)*.09,c=[0x5a6a30,0x7a4a5a,0x8a7a3a,0x3e5a40][i%4];L.push([a.k,x,2.28-h/2,.35,.12,h,.12,c],[a.c8,x,2.3,.35,.03,.09,.03,PR]);for(let j=0;j<3;j++)L.push([a.s,x+(j-1)*.07,2.05-h/2,.35,.045,.05,.045,c]);}
   for(let i=0;i<5;i++){const x=-w/2+1.8+i*(w-3.6)/4;L.push([a.b,x,1.42,.1,1.1,.05,.24,AH]);for(let j=0;j<4;j++){const c=[0x4ad08a,0xb060e0,0xe0a030,0x4a90e0,0xd04a4a][(i*3+j)%5];L.push([a.s,x-.4+j*.26,1.54,.12,.09,.1,.09,c],[a.c8,x-.4+j*.26,1.67,.12,.03,.12,.03,0xc8d8d0],[a.c8,x-.4+j*.26,1.74,.12,.038,.04,.038,AH]);}}},
  han:(a,L,w)=>{L.push([a.b,0,2.4,.4,w-2,.09,.09,AH]);for(let i=0;i<9;i++){const x=-w/2+1.6+i*(w-3.2)/8;if(i%3===0)L.push([a.s,x,1.98,.4,.15,.22,.13,0x8a3e2a],[a.c8,x,2.25,.4,.025,.24,.025,PR]);else if(i%3===1)for(let j=0;j<4;j++)L.push([a.s,x+(j&1?.06:-.06),2.26-j*.1,.4,.06,.07,.06,0xd8c8a0]);else L.push([a.c,x,2.02,.4,.17,.05,.17,DM,PI/2],[a.b,x,2.28,.4,.03,.26,.025,DM]);}
   for(const x of[-w/2+1,w/2-1])L.push([a.c,x,1.75,.16,.3,.1,.3,AH,PI/2],[a.c,x,1.75,.22,.2,.04,.2,0x8a2a1c,PI/2],[a.s,x,1.75,.26,.05,.05,.03,BR]);},
  muhur:(a,L,w)=>{for(let i=0;i<5;i++){const x=-w/2+1.3+i*(w-2.6)/4;L.push([a.c8,x,2.35,.12,.04,.74,.04,AH,0,PI/2],[a.b,x,1.75,.1,.6,1.15,.02,i&1?0x3a2446:0xb8a47c],[a.c,x,1.72,.12,.17,.02,.17,i&1?0xb48aff:0x8a1a14,PI/2],[a.o,x,1.72,.14,.09,.12,.02,i&1?0xe8dcff:0xd0a03e]);if(!(i&1))for(let j=0;j<4;j++)L.push([a.b,x,2.18-j*.08,.115,.42,.014,.01,0x5a4630]);}},
  carsi:(a,L,w)=>{for(let i=0;i<5;i++){const x=-w/2+1.3+i*(w-2.6)/4,c=[0x7a2a24,0x2a4a6a,0x8a6a2a,0x3e5a34,0x5a2e56][i];L.push([a.c8,x,2.3,.16,.05,1.1,.05,AH,0,PI/2],[a.b,x,1.8,.14,.85,1,.03,c],[a.b,x,1.36,.16,.85,.07,.03,0xc8a860],[a.b,x,2.18,.16,.85,.05,.03,0xc8a860]);for(let j=0;j<3;j++)L.push([a.o,x-.26+j*.26,1.8,.165,.09,.16,.015,0xc8a860]);}},
  talim:(a,L,w)=>{for(let i=0;i<5;i++){const x=-w/2+1.3+i*(w-2.6)/4;if(i&1){L.push([a.c,x,1.7,.12,.46,.08,.46,0xb09860,PI/2],[a.c,x,1.7,.15,.34,.06,.34,0x9a2a20,PI/2],[a.c,x,1.7,.18,.22,.05,.22,0xd8cba4,PI/2],[a.c,x,1.7,.2,.1,.05,.1,0x9a2a20,PI/2],[a.c8,x+.12,1.78,.42,.014,.5,.014,AH,PI/2]);}else L.push([a.c,x,1.7,.12,.38,.07,.38,[0x34485a,0x5a2a24,0x3e4a30][i/2],PI/2],[a.t,x,1.7,.15,.38,.38,.5,DM],[a.s,x,1.7,.16,.1,.1,.07,BR],[a.b,x,1.7,.1,1.2,.05,.03,DM,0,.78],[a.b,x,1.7,.1,1.2,.05,.03,DM,0,-.78]);}}};
 function dukkan(){if(S.duk===Z||typeof KB21==='undefined'||!Z.k21)return;S.duk=Z;for(const b of KB21){const f=DUK[b.id];if(!f)continue;const w=b.r[2]-b.r[0],L=[];f(q(),L,w);const m=sbt(new THREE.Mesh(KIR718.paint(L),mat()));m.name='dukkan980';m.userData.k21=1;/* 21'in eski meydan temizliği dokunmasın */m.position.set((b.r[0]+b.r[2])/2,0,b.r[1]+1.02);Z.group.add(m);ek('dukkan');}}
 const mah=z=>z&&z.group&&z.kind==='dungeon';
 if(AK)XTICK.push(dt=>{U.t.value=(U.t.value+dt)%600;if(S.err>3||!Z)return;if(!mah(Z)){if(Z.k21&&S.duk!==Z)try{dukkan();}catch(e){S.err++;console.warn('980',e);}return;}
  if(S.engel&&S.engel.t<1){const e=S.engel;if(!e.t)gurle(1);e.t=Math.min(1,e.t+dt*4.2);e.g.position.y=2.6*(1-e.t*e.t);if(e.t===1){for(const h of e.g.children)PA.emit(h.position.x,.1,h.position.z,0,.6,0,.5,.12,[.5,.45,.4],-.5,.5,.2,.6);}}
  /* 499 engeli sahneden alınca birden yok olmaz: gürleyerek tavana çekilir (geçiş hemen açıktır, yalnız görüntü) */
  if(S.engel&&S.engel.t>=1){const e=S.engel;if(!e.g.parent&&!e.c){if(e.z!==Z||!Z.group)S.engel=null;else{e.c=.001;Z.group.add(e.g);gurle(0);}}else if(e.c){e.c+=dt*1.1;e.g.position.y=2.7*Math.min(1,e.c)**1.6;if(e.c>=1||e.z!==Z){if(e.g.parent)e.g.parent.remove(e.g);S.engel=null;}}}
  if((S.t-=dt)>0)return;S.t=.35;try{if(S.z!==Z){S.z=Z;S.boy=-1;if(!Z.a980){Z.a980=1;const M=actMats(Z.act);yuzey(M.wall,1);yuzey(M.cap,2);for(const f of M.floor||[])yuzey(f,0);atesler(Z);}}
   if(S.duman)S.duman.visible=(typeof FGOV==='undefined'||FGOV.lv<2);const n=Z.group.children.length;if(n!==S.boy){tara(Z);S.boy=Z.group.children.length;}}catch(e){S.err++;console.warn('980',e);}});
 return{AK,S,engel,gurle,yuzey,tara,G,U};
})();
