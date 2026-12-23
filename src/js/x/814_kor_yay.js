/* 814 · Kor Yay: silahın geçtiği yer külde kalır. Her savuruş yerde gerçek boyunda bir yay açar: kül kenara süpürülür, taş kararır.
 Öfke zinciri ısındıkça yay da ısınır; ilk vuruş yalnız iz bırakır, dördüncüden sonra kenarı kızarır, zincir bitişi yere beyaz kor bir hilal çeker.
 Seri büyüdükçe ayak izlerin de közlenir: dövüş bittiğinde yerde kavganın haritası kalır, sonra soğur ve külle dolar.
 Bütün yaylar tek örnekli çizim; ışık yok, oynanış değişmez. Kapatma: ?c814=0 */
const YAY814=(()=>{
 const off=/[?&]c814=0\b/.test(location.search),S={n:0,x:0,z:0,y:1,isi:0};
 const on=()=>!off&&!LOW&&typeof IZ835!=='undefined'&&KG800.on()&&KG800.mahzen(Z);
 const zincir=()=>typeof ZINCIR436!=='undefined'&&ZINCIR436.S?ZINCIR436.S.n|0:0;
 const isi=big=>Math.min(1,Math.max(0,(zincir()-2)*.13)+Math.min(.35,(P.streak||0)*.025)+(big?.30:0));
 /* yirmi dört yaylık halka: yerde tek örnekli düzlem, hilal kutup koordinatında çizilir; ağzı kor, soğuyunca is, sonra külle dolar */
 const N=MOBILE?14:24;let M=null,A=null,B=null,i9=0;const U={t:{value:0}};
 function kur(){const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(2,2);g.index=q.index;g.setAttribute('position',q.attributes.position);A=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);B=new THREE.InstancedBufferAttribute(new Float32Array(N*4).fill(-99),4);g.setAttribute('a1',A);g.setAttribute('a2',B);g.instanceCount=N;
  const m=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,fog:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
   vertexShader:`attribute vec4 a1,a2;uniform float t;varying vec2 p;varying vec4 k;varying float y,h9;void main(){float q=t-a2.z;y=q;k=a2;h9=a1.w;p=position.xy*1.22;float s=sin(a1.w),c=cos(a1.w);vec2 w=vec2(p.x*c+p.y*s,-p.x*s+p.y*c)*a1.z;
 gl_Position=q>(a2.x>3.?22.:14.)?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(a1.x+w.x,a2.w+.045,a1.y+w.y,1.);}`,
   fragmentShader:`uniform float t;varying vec2 p;varying vec4 k;varying float y,h9;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
 void main(){float r=length(p),a=atan(p.x,p.y),u=a/(k.x*.5);if(abs(u)>1.)discard;float ac=y<.12?step(u*.5+.5,y/.12):1.;
 float z=n(vec2(a*7.+h9*3.,r*9.)),z2=n(vec2(a*23.,r*31.+h9));float g=(1.-u*u);float w=(.030+.115*g)*(.72+.55*z),d=r-(.90+.035*(z-.5));/* dış kenar keskin, iç kenar uzun ve lifli */
 float dis=1.-smoothstep(0.,.022,d),ic=smoothstep(-w*1.9,-w*.15,d+ (z2-.5)*.05),yz=dis*ic*ac*smoothstep(0.,.10,g);if(yz<.01)discard;
 float s=k.y*exp(-y*(k.x>3.?.42:.75))*(.75+.5*z2);float cek=1.-smoothstep(0.,.05,abs(d+.028+.03*(z-.5)));
 float sol=1.-smoothstep(k.x>3.?14.:8.,k.x>3.?21.:13.,y);vec3 o=vec3(1.,.27,.04)*(s*(.30+1.0*ic*z)+s*s*.5)*yz+vec3(1.,.74,.36)*cek*s*s*1.5*yz;float is=yz*(.40+.30*ic*z+.16*k.y)*sol;o+=vec3(.012,.010,.009)*is;gl_FragColor=vec4(o*min(1.,sol*2.),is);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`});if(typeof SB830!=='undefined'&&SB830.boya)SB830.boya(m);M=new THREE.Mesh(g,m);M.name='yay814';M.frustumCulled=false;M.renderOrder=3;M.userData.keep12=1;M.castShadow=false;}
 /* r yarıçap, a yay açısı, h ısı 0..1 */
 function yay(x,z,yon,r,a,h,k){if(!M)kur();if(M.parent!==scene)scene.add(M);S.n++;const i=i9=(i9+1)%N,o=i*4;A.array[o]=x;A.array[o+1]=z;A.array[o+2]=r;A.array[o+3]=yon;B.array[o]=a;B.array[o+1]=h;B.array[o+2]=U.t.value;B.array[o+3]=gY10(x,z)||0;A.needsUpdate=B.needsUpdate=true;
  const n=Math.round((MOBILE?5:11)*(.4+h)*(k||1));for(let j=0;j<n;j++){const q=yon+(Math.random()-.5)*a*.9,X=x+Math.sin(q)*r*.9,Y=z+Math.cos(q)*r*.9;if(Math.random()<h+.12)PA.emit(X,.08,Y,Math.sin(q)*(1+Math.random()*2.4),.7+Math.random()*2.2,Math.cos(q)*(1+Math.random()*2.4),.4+Math.random()*.5,.04+.03*h,[1,.45+.3*h,.12+.2*h],4,1.2,0);
   else PN.emit(X,.06,Y,Math.sin(q)*(1.4+Math.random()),.3+Math.random()*.6,Math.cos(q)*(1.4+Math.random()),.5+Math.random()*.4,.12+Math.random()*.12,[.33,.31,.28],.6,2,1.4,.34);}
  /* külü de süpürür */if(typeof IZ835!=='undefined')for(let j=-2;j<=2;j++){const q=yon+j*a*.17;IZ835.damga(x+Math.sin(q)*r*.84,z+Math.cos(q)*r*.84,.30,.8,0,0,q,.8);}}
 if(!off)KG800.kare('814',dt=>{if(S.z!==Z){S.z=Z;if(B){for(let i=0;i<N;i++)B.array[i*4+2]=-99;B.needsUpdate=true;}}U.t.value+=dt;if(M)M.visible=on();});
 if(!off){
  {const _a=ARCH.arc;ARCH.arc=function(s){const r=_a.apply(this,arguments);try{if(on()&&s&&s.p){const p=s.p,big=s.combo===2,R=p.r*Math.sqrt(s.area||1)*(big?1.2:1),h=isi(big);for(let i=0;i<Math.min(2,p.hits||1);i++)after(firstSkillImpact07(s)+i*.13,()=>{if(on()&&!P.dead){const[a,b]=fwd();yay(P.x,P.z,Math.atan2(a,b),R,Math.min(3.6,p.arc||1.6),h,big?1.45:1);}});}}catch(e){if(!S.err){S.err=1;console.warn('814',e);}}return r;};}
  /* kasırga: dönerken üst üste yarım halkalar */
  {const _w=ARCH.whirl;ARCH.whirl=function(s){const r=_w.apply(this,arguments);try{if(on()&&P.whirl){const w=P.whirl,h=Math.max(.25,isi(0)),R=w.r;for(let i=0;i<4;i++)after(.12+i*.24,()=>{if(P.whirl===w&&on())yay(P.x,P.z,i*2.4,R*(.92+.03*i),3,h,.8);});}}catch(e){}return r;};}
  /* zincir bitişi: tam hilal */
  if(typeof ZINCIR436!=='undefined'){let o=0;XTICK.push(()=>{const n=zincir();if(o>=ZINCIR436.NEED-1&&n===0&&on()){const a=P.face||0;yay(P.x,P.z,a,3.1,4.4,1,2);yay(P.x,P.z,a,2.2,3,.8,1.3);}o=n;});}
  /* közlenen adım */
  XTICK.push(()=>{if(!P||P.dead||!on())return;const s=P.streak||0,h=Math.min(.75,(s-5)*.05+(zincir()-4)*.08);if(h<=.05)return;if(Math.hypot(P.x-S.x,P.z-S.z)<.42)return;const a=Math.atan2(P.x-S.x,P.z-S.z);S.x=P.x;S.z=P.z;S.y*=-1;IZ835.damga(P.x+Math.cos(a)*.13*S.y,P.z-Math.sin(a)*.13*S.y,.24,.9,h,h*.6,a,.62);});
 }
 return {S,yay,isi,isit(){if(!off&&!M){kur();scene.add(M);}}};
})();
