/* 1023 · Patronun gölgesi önce gelir (V10-GORSEL2 4): mühürlü mahzende patron doğmadan 1,6 sn boyunca gölgesi karşı duvardan sana doğru uzanıp arenayı kaplar; patron belirince gölge ayağına çekilir.
   Bölge patronunda sen yaklaştıkça gölgesi sana uzanır. Her patronun gölgesi kendi hareketini yapar: kol kaldırır, kanat açar, yılan gibi kıvrılır, ikiye ayrılır, zincir savurur.
   Faz değişince gölge arenayı yeniden kaplar ve biçim değiştirir: 2. fazda ikinci kol çifti ve boynuz, 3. fazda diken taç. Sonrasında patronun gerçek siluet gölgesi (1017) her fazda uzar.
   Karanlık arenada gölge tek başına görünmez: patronun arkasından sıcak bir ışık süpürür, gölge onun içinde belirir. İki çizim (önce ışık, sonra gölge), yalnız gösteri sürerken; saldırı uyarıları üstünde kalır. Oynanışa ve süreye dokunmaz. LOW'da kapalı. Kapatma: ?c1023=0 · __km1023() */
const PATRONGOLGE1023=(()=>{
 const S={off:/[?&]c1023=0\b/.test(location.search)||LOW,z:null,e:null,op:0,len:2,fx:0,fz:0,dx:0,dz:1,ph:1,ft:0,tur:0,hal:'',err:null,n:0,t:0};
 const faz=e=>{const k=e.hp/(e.max||e.hpMax||e.hp||1);return k<.22?3:k<.5?2:1;};/* kat lordunda ph2/ph3 baştan kapalıdır (hep 1), o yüzden can okunur */
 S.uz=e=>S.off||S.err||!e.boss?1:[1.2,1.55,1.9][faz(e)-1]*(S.e===e&&S.ft>0?1.25:1);if(S.off)return S;
 const U={A:{value:new THREE.Vector4(0,0,0,1)},B:{value:new THREE.Vector4(8,6,0,0)},K:{value:new THREE.Vector4(0,1,0,.03)},R:{value:new THREE.Vector4(0,0,10,1)}};
 const m=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,fog:false,toneMapped:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendSrc:THREE.DstColorFactor,blendDst:THREE.SrcAlphaFactor,blendEquation:THREE.AddEquation,
  /* A: ayak x z, yön x z · B: boy, -, güç, zaman · K: hareket türü, faz, -, zemin y · R: arena x z yarıçap, ışık gücü */
  vertexShader:`uniform vec4 K,R;varying vec2 w;void main(){w=R.xy+vec2(position.x,position.y*2.-1.)*R.z;vec4 c=viewMatrix*vec4(w.x,K.w,w.y,1.);gl_Position=projectionMatrix*c;c.xyz*=1.-.09/length(c.xyz);vec4 o=projectionMatrix*c;gl_Position.z=o.z/o.w*gl_Position.w;}`,
  fragmentShader:`uniform vec4 A,B,K,R;varying vec2 w;
float h23(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n23(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h23(i),h23(i+vec2(1.,0.)),f.x),mix(h23(i+vec2(0.,1.)),h23(i+vec2(1.,1.)),f.x),f.y);}
float kap(vec2 p,vec2 a,vec2 b,float r,float s){vec2 d=b-a,e=p-a;float h=clamp(dot(e,d)/dot(d,d),0.,1.);return length(e-d*h)-mix(r,s,h);}
float bir(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float govde(vec2 p){float t=B.w,k=K.x,f=K.y;
 if(k>1.5&&k<2.5)p.x+=.055*sin(p.y*8.-t*3.2)*smoothstep(.05,.9,p.y);else p.x+=.018*sin(p.y*3.-t*1.4)*p.y;
 float s=p.x<0.?-1.:1.,x=abs(p.x);vec2 a=vec2(x,p.y);
 float d=kap(a,vec2(0.,.0),vec2(0.,.52),.165+.02*sin(p.x*60.+t),.095);/* etek */
 d=bir(d,kap(a,vec2(0.,.56),vec2(0.,.70),.115,.13),.08);d=bir(d,length(a-vec2(.145,.735))-.062,.06);d=bir(d,length(p-vec2(.0,.875))-.066,.03);
 /* boynuz */d=min(d,kap(a,vec2(.045,.92),vec2(.115,1.0),.020,.010));d=min(d,kap(a,vec2(.115,1.0),vec2(.085,1.075),.010,.002));
 /* kollar: türüne göre */float y=k<.5?.62+.30*sin(t*1.5):k<1.5?.55:k>3.5&&s>0.?.86+.1*sin(t*3.):.50+.05*sin(t*2.+s);vec2 el=vec2(.30+.03*sin(t*1.7+s),y);
 vec2 di=vec2(.26,mix(.70,el.y,.45));d=bir(d,min(kap(a,vec2(.15,.735),di,.045,.032),kap(a,di,el,.032,.020)),.03);
 for(int i=0;i<3;i++){float o=float(i)-1.;d=min(d,kap(a,el,el+vec2(.035+.02*o*o,.045*o+(el.y>.7?.05:-.05)),.010,.002));}/* pençe */
 if(k>.5&&k<1.5){float g=.62+.38*sin(t*1.8),u=.72+.24*g;d=min(d,max(kap(a,vec2(.1,.70),vec2(.44*g+.1,u),.10,.012),-(length(a-vec2(.30*g+.12,.50))-.15)));}/* kanat */
 if(k>3.5&&s>0.){for(int i=0;i<6;i++){float j=float(i);vec2 c=el+vec2(.045*j,.05*sin(t*4.-j*.8)+.02*j);d=min(d,abs(length(a-c)-.018)-.007);}}/* zincir */
 if(f>1.5){vec2 e2=vec2(.34,.34+.07*sin(t*2.6));d=bir(d,min(kap(a,vec2(.12,.62),vec2(.25,.46),.036,.026),kap(a,vec2(.25,.46),e2,.026,.008)),.03);d=min(d,kap(a,vec2(.03,.93),vec2(.055,1.10),.014,.002));}
 if(f>2.5){float an=atan(p.x,p.y-.875),r=length(p-vec2(0.,.875));d=min(d,r-.075-.075*pow(abs(cos(an*4.5+sin(t)*.3)),6.)*step(-.6,cos(an)));}
 return d;}
void main(){float ic=1.-smoothstep(R.z-1.4,R.z-.1,distance(w,R.xy));if(ic<.01)discard;
 vec2 g=w-A.xy;float ile=dot(g,A.zw),yan=dot(g,vec2(-A.w,A.z));vec2 p=vec2(yan,ile)/B.x;float a=0.;
 if(p.y>-.06&&p.y<1.2&&abs(p.x)<.95){float d=govde(p);if(K.x>2.5&&K.x<3.5){float o=.17+.05*sin(B.w*1.3);d=min(d,min(govde(p*1.12+vec2(o,0.)),govde(p*1.12-vec2(o,0.)))+.02);}
  float e=.004+.016*clamp(p.y,0.,1.);a=(1.-smoothstep(-e*.6,e,d))*smoothstep(-.03,.05,p.y)*(1.-.12*clamp(p.y,0.,1.));}
 /* ışık zemini ÇARPAR (sis değil: taşın dokusu ve vitray deseni açılır): patronun arkasındaki kapıdan yelpaze gibi açılır, uzakta söner; taş dokusu kırar */
 float u=max(0.,ile+3.),ac=1.-smoothstep(.55,1.25,abs(yan)/(u*.95+1.2)),l=ac*smoothstep(-3.,-.5,ile)/(1.+u*u*.006)*(.62+.38*n23(w*1.7))*(.72+.28*n23(w*7.3))*(.95+.05*sin(B.w*11.));
 l*=ic*B.z*(1.-a*.97);
#ifdef TABAN
 float k=n23(w*3.1)*.6+n23(w*9.)*.4;gl_FragColor=vec4(vec3(1.,.62,.30)*l*(R.w>3.?.030:.10)*(.35+1.3*k*k),1.);
#else
 gl_FragColor=vec4(vec3(1.,.70,.38)*l*R.w,1.-ic*B.z*a*.90);
#endif
}`});m.name='patron1023';
 const g=new THREE.PlaneGeometry(2,1);g.translate(0,.5,0);const o=S.m=new THREE.Mesh(g,m);o.name='patron1023';o.frustumCulled=false;o.matrixAutoUpdate=false;o.renderOrder=2.48;o.visible=false;o.userData.keep12=1;o.raycast=()=>{};o.onBeforeRender=()=>{U.R.value.w=renderer.getRenderTarget()?6.5:1.5;};scene.add(o);
 /* karanlık taşta çarpmak yetmez: önce ince bir ışık tabanı eklenir */const m2=m.clone();m2.uniforms=U;m2.defines={TABAN:1};m2.blendSrc=m2.blendDst=THREE.OneFactor;const o2=new THREE.Mesh(g,m2);o2.name='patron1023b';o2.frustumCulled=false;o2.matrixAutoUpdate=false;o2.renderOrder=2.47;o2.raycast=()=>{};o2.userData.keep12=1;o2.onBeforeRender=o.onBeforeRender;o.add(o2);
 /* hareket türü: 0 kol kaldırır · 1 kanat · 2 kıvrılır · 3 üçe ayrılır · 4 zincir */
 const TUR={king:0,smith:4,nun:2,kok:2,bishop:1,halka:1,cagri:0,hucum:0,golge:3,yagmur:0,zincir:4,ayna:3,zehir:2};
 const turu=(z,e)=>{const l=z.lordArena&&z.lord&&z.lord.L;if(l&&TUR[l.k]!=null)return TUR[l.k];const k=e&&e.t||'';if(TUR[k]!=null)return TUR[k];let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)%5;};
 const yum=v=>v<=0?0:v>=1?1:v*v*(3-2*v);
 function yon(x,z,k){const d=Math.hypot(x,z);if(d<.3)return;x/=d;z/=d;S.dx+=(x-S.dx)*k;S.dz+=(z-S.dz)*k;const n=Math.hypot(S.dx,S.dz)||1;S.dx/=n;S.dz/=n;}
 XTICK.push(dt=>{if(S.err)return;try{const z=Z;
  if(!z||!P||!z.group||MODE!=='play'){o.visible=false;return;}if(S.z!==z){S.z=z;S.e=null;S.op=0;S.ph=1;S.ft=0;S.hal='';S.yd=0;}
  const a=z.arena;let e=z.lordArena?z.lord&&z.lord.e:z.bossE;if(e&&(e.dead||e.gone||!e.rig))e=null;
  if(!a||!e&&!z.lordArena||SET.patron1023===false||(FGOV.lv|0)>=6){o.visible=false;S.op=0;return;}
  const now=performance.now(),pd=Math.hypot(P.x-a.x,P.z-a.z);let h=0,L=S.len,hiz=6;S.t+=dt;
  if(e&&S.e!==e){S.e=e;S.ph=faz(e);S.tur=turu(z,e);if(S.hal==='gel')S.hal='cekil',S.ct=.9;}
  const ph=e?faz(e):1;if(e&&ph>S.ph){S.ph=ph;S.ft=2.4;S.n++;}
  if(!e&&z.lordArena&&(z.lordWait||z.lordAt57>0)&&z.lord&&!z.lord.dead&&pd<a.r+9){/* patron daha yok: gölge karşı duvardan gelir */
   if(S.hal!=='gel'){S.hal='gel';S.tur=turu(z,null);const d=pd||1;S.dx=(P.x-a.x)/d;S.dz=(P.z-a.z)/d;S.len=2.5;S.op=0;}
   const s=z.lordAt57>0?yum(1-(z.lordAt57-now)/1600):0;yon(P.x-a.x,P.z-a.z,Math.min(1,dt*1.5));S.fx=a.x-S.dx*a.r*(.92-.25*s);S.fz=a.z-S.dz*a.r*(.92-.25*s);h=.42+.56*s;L=Math.max(5,(Math.hypot(P.x-S.fx,P.z-S.fz)-.8)*(.42+.58*s));/* baş ayağının dibinde durur: biçim kadrajda okunur */hiz=5;}
  else if(S.hal==='cekil'){S.ct-=dt;const k=Math.min(1,dt*5);S.fx+=(e?e.x-S.fx:0)*k;S.fz+=(e?e.z-S.fz:0)*k;L=2;h=S.ct>.35?.7:0;hiz=4.5;if(S.ct<=0)S.hal='';}
  else if(e&&S.ft>0){S.ft-=dt;const s=Math.min(1,(2.4-S.ft)/.55)*Math.min(1,S.ft/.7);S.fx=e.x;S.fz=e.z;yon(P.x-e.x,P.z-e.z,Math.min(1,dt*2));h=.95*yum(s);L=2+Math.max(6,Math.min(a.r*1.5,Math.hypot(P.x-e.x,P.z-e.z)+1.5))*yum(s);hiz=9;}
  else if(e&&!z.lordArena&&!z.bossCard57){const q=Math.hypot(P.x-e.x,P.z-e.z);if(q<a.r+11){const s=yum((a.r+11-q)/9);if(S.hal!=='yaklas'){S.hal='yaklas';S.dx=(P.x-e.x)/(q||1);S.dz=(P.z-e.z)/(q||1);}S.fx=e.x;S.fz=e.z;yon(P.x-e.x,P.z-e.z,Math.min(1,dt*2));h=.85*s;L=2+Math.max(4,q-3)*s;}}
  else if(S.hal==='yaklas'){S.hal='cekil';S.ct=.9;}
  S.op+=(h-S.op)*Math.min(1,dt*hiz);S.len+=(L-S.len)*Math.min(1,dt*hiz);
  o.visible=S.op>.015;if(!o.visible)return;const y=typeof gY10==='function'&&z.h10?gY10(a.x,a.z):0;
  U.A.value.set(S.fx,S.fz,S.dx,S.dz);U.B.value.set(S.len,0,S.op,S.t);U.K.value.set(S.tur,S.ph,0,y+.035);U.R.value.x=a.x;U.R.value.y=a.z;U.R.value.z=a.r;
 }catch(x){S.err=String(x&&x.stack||x);o.visible=false;console.warn('1023',x);}});
 window.__km1023=()=>({hal:S.hal,op:+S.op.toFixed(2),boy:+S.len.toFixed(1),tur:S.tur,faz:S.ph,n:S.n,err:S.err});
 return S;
})();
