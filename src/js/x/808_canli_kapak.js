/* 808 · Canlı Kapak: açılış ekranındaki tablo durağan resim değil artık. Şövalyenin pelerini rüzgârda dalgalanır, ışık hüzmesi süzülür, sis kemerlerin arasından geçer,
 lav akar, uzak pencereler titrer, köz yükselir; parmağın, fare ya da telefonun eğimi derinliği oynatır. Biraz beklersen kemerin arkasındaki sisten bir şey doğrulur ve gözlerini açar.
 Resim oyunun kendi kapağı (assets/ui/esik.webp); derinlik ve hareket maskesi elle çizildi, aşağıda gömülü (r yakınlık, g pelerin, b ateş).
 Kendi küçük çizicisi vardır; başlık ekranı kapanınca bellekten bırakılır. Açılamazsa altta eski resim durur. Kapatma: ?c808=0 */
const KAPAK808=(()=>{
 const off=/[?&]c808=0\b/.test(location.search)||LOW,S={c:null,g:null,n:0,t:0,sil:0,dal:0,px:0,py:0,hx:0,hy:0,u:null,v0:9,fps:0};
 const MASKE='data:image/webp;base64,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';
 const FS=`precision highp float;uniform sampler2D K,M;uniform vec2 R,p;uniform float t,gz,ey,dal;varying vec2 v;
float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.03+7.)*.28+n(p*4.1+3.)*.15+n(p*8.3)*.07;}
float sg(vec2 p,vec2 a,vec2 b,float r,float q){vec2 u=p-a,w=b-a;float k=clamp(dot(u,w)/dot(w,w),0.,1.);return length(u-w*k)-mix(r,q,k);}
void main(){
 vec2 I=vec2(1881.,836.);float s=max(R.x/I.x,R.y/I.y);vec2 fr=R/(I*s),uv=(1.-fr)*vec2(.42,.5)+fr*v;
 uv=(uv-vec2(.62,.42))*(1.-.035-.42*dal*dal)+vec2(.62,.42)+vec2(sin(t*.11)*.0025,cos(t*.09)*.002);
 vec2 q=uv,P=p*vec2(.0125,.009);for(int i=0;i<3;i++)q=uv+P*(texture2D(M,q).r-.42);
 vec3 m=texture2D(M,q).rgb;float uz=1.-smoothstep(.12,.55,m.r);
 /* lavın üstünde titreyen hava */
 float si=smoothstep(.62,.8,q.x)*smoothstep(.45,.8,q.y)*(1.-smoothstep(.5,.8,m.r));q.x+=sin(q.y*190.+t*6.3)*sin(q.x*60.+t*2.1)*.0011*si;
 /* pelerin: omuzdan uca giden dalga, ara ara sertleşen rüzgâr */
 vec2 a=(q-vec2(.579,.348))*vec2(2.25,1.);float e=dot(a,vec2(.82,.57)),ru=.62+.38*sin(t*.41)+.22*sin(t*1.07+1.),f1=e*17.-t*3.3+sin(q.y*13.)*.9,f2=e*37.-t*5.9+q.y*21.;
 vec2 dk=vec2(-.57/2.25,.82)*(sin(f1)*.0135+sin(f2)*.0042)*m.g*ru+vec2(.82/2.25,.57)*sin(e*11.-t*2.1)*.006*m.g*ru;
 vec3 c=texture2D(K,q+dk).rgb;c*=1.+.20*m.g*ru*cos(f1+.6)*step(c.g*1.25,c.r);
 /* sisin içindeki: taçlı baş ve omuzlar, kemerle şövalyenin arasında */
 vec2 b=(q-vec2(.509,.335+.34*(1.-gz)))*vec2(2.25,1.);b.x+=sin(t*.5)*.002;vec2 w=vec2(abs(b.x),b.y);
 b+=(vec2(n(q*vec2(120.,54.)),n(q*vec2(120.,54.)+9.))-.5)*.011;b.x+=b.y*.10;w=vec2(abs(b.x),b.y);
 float d=length(vec2(b.x*(1.+max(0.,b.y)*6.),b.y*.62-.006))-.048;d=min(d,length((b-vec2(0.,.312))*vec2(.60,1.))-.238);d=min(d,length((w-vec2(.17,.20))*vec2(.8,1.))-.085);
 float yn=step(0.,b.x)*.012;d=min(d,sg(w,vec2(.018,-.050),vec2(.058+yn,-.100),.014,.009));d=min(d,sg(w,vec2(.058+yn,-.100),vec2(.047-yn,-.178+yn),.009,.0012));d=min(d,sg(w,vec2(.058+yn,-.100),vec2(.108,-.122-yn),.007,.001));d=min(d,sg(w,vec2(.040,-.028),vec2(.088+yn,-.050),.010,.001));d=min(d,sg(w,vec2(.012,-.062),vec2(.020-yn,-.118),.008,.001));
 float go=smoothstep(.006,-.006,d+(fb(q*vec2(34.,18.)+vec2(0.,t*.12))-.5)*.013)*uz*smoothstep(0.,.35,gz);
 c=mix(c,vec3(.005,.010,.012)+c*.06,go*(.95-.35*smoothstep(.05,.30,b.y)-.25*smoothstep(-.04,-.17,b.y)));
 /* sis: iki katman, uzakta */
 float s1=fb(q*vec2(6.,5.)+vec2(-t*.035,t*.008)),s2=fb(q*vec2(11.,8.)+vec2(-t*.075,-t*.012)+4.),yu=smoothstep(.02,.5,q.y);
 c+=vec3(.105,.165,.170)*uz*(smoothstep(.42,.82,s1)*.75*yu+smoothstep(.50,.9,s2)*.45*yu)*(1.-.7*smoothstep(.55,.95,q.y)*smoothstep(.66,.8,q.x));
 c+=vec3(.30,.10,.03)*uz*smoothstep(.45,.85,s2)*smoothstep(.58,.98,q.y)*smoothstep(.62,.80,q.x)*.55;
 /* gözler sisin önünde */
 vec2 E=vec2(w.x-.0235-p.x*.0*sign(b.x),b.y-.002);E=vec2(E.x+E.y*.35,E.y-E.x*.42);float ei=exp(-(E.x*E.x*9000.+E.y*E.y*mix(260000.,42000.,ey))),eh=exp(-(w.x*w.x*420.+(b.y-.004)*(b.y-.004)*1500.));
 c+=(vec3(1.,.42,.10)*(ei*1.5+eh*.13)+vec3(1.,.85,.55)*ei*ei*.9)*ey*uz;
 /* ışık hüzmesi */
 vec2 o=(q-vec2(.6715,.015))*vec2(2.25,1.);float L=length(o),an=atan(o.x,o.y),hu=n(vec2(an*15.+t*.10,t*.12))*.6+n(vec2(an*34.-t*.16,3.))*.4;
 c+=vec3(.30,.47,.45)*uz*smoothstep(.36,.9,hu)*smoothstep(.95,.05,L)*smoothstep(-1.25,-.95,an)*smoothstep(.42,.08,an)*.55*(.8+.2*sin(t*.7));
 c+=vec3(.35,.5,.47)*exp(-L*L*420.)*(.35+.12*sin(t*1.3));
 /* ateş: lav akar, pencereler titrer */
 float la=smoothstep(.55,.72,q.y),ak=n(vec2(q.x*95.,q.y*26.-t*1.25))*.6+n(vec2(q.x*40.+9.,q.y*60.-t*2.1))*.4,pe=.70+.75*n(floor(q*vec2(60.,26.))+vec2(t*1.9,t*.7));
 c*=1.+m.b*mix(pe-1.,(ak-.42)*1.9,la);c+=vec3(1.,.30,.05)*m.b*(la*.16*(1.+sin(t*1.7+q.x*20.)*.4)+.05);
 /* köz: üç derinlik */
 vec2 V=v*vec2(R.x/R.y,1.);
 for(int i=0;i<3;i++){float k=float(i);vec2 g=V*(4.6+k*3.1)+p*(.25-k*.07);g.y+=t*(.30+.13*k);g.x+=sin(t*.43+g.y*.8+k*2.)*.32-t*.10;vec2 id=floor(g),f=fract(g)-.5;float r=h(id+k*17.);if(r>.70){vec2 z=(vec2(h(id+3.),h(id+9.))-.5)*.6;float l=length(f-z),y=.012+.022*h(id+5.);
   float al=smoothstep(.25,.75,v.x+.12*(1.-v.y))*smoothstep(0.,.45,v.y)*(.45+.55*sin(t*(2.+r*5.)+r*40.));c+=vec3(1.,.42,.10)*(smoothstep(y,y*.2,l)*1.3+exp(-l*l*900.)*.22)*max(0.,al);}}
 /* sol karartma: yazıların arkası (eski görünümle aynı) */
 c=mix(c,vec3(.031,.035,.043),(1.-smoothstep(0.,1.,v.x/.53))*.93*(1.-dal));
 vec2 vg=v-.5;c*=1.-dot(vg,vg)*.35;gl_FragColor=vec4(c*(1.-dal*.2)+vec3(1.,.5,.2)*dal*dal*.25,1.);}`;
 function doku(g,im,b){const t=g.createTexture();g.activeTexture(g.TEXTURE0+b);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);}
 const resim=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u;});
 const acikMi=()=>{const o=document.getElementById('startO');return MODE==='title'&&o&&!o.classList.contains('hide');};
 async function kur(){
  if(S.c||S.kr)return;S.kr=1;
  try{const[K,M]=await Promise.all([resim(ASSET_BASE+'ui/esik.webp'),resim(MASKE)]);if(!acikMi()){S.kr=0;return;}
   const c=document.createElement('canvas');c.id='kapak808';c.setAttribute('aria-hidden','true');const g=c.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power',preserveDrawingBuffer:false});if(!g)throw Error('gl');
   const sh=(t,s)=>{const q=g.createShader(t);g.shaderSource(q,s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(q));return q;},pr=g.createProgram();
   g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));
   g.useProgram(pr);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(pr,0,'a');g.vertexAttribPointer(g.getAttribLocation(pr,'a'),2,g.FLOAT,false,0,0);
   doku(g,K,0);doku(g,M,1);const U={};for(const k of['K','M','R','p','t','gz','ey','dal'])U[k]=g.getUniformLocation(pr,k);g.uniform1i(U.K,0);g.uniform1i(U.M,1);
   S.c=c;S.g=g;S.u=U;S.t=S.v0=0;S.dal=0;S.sil=0;S.oran=1;S.yv=0;c.addEventListener('webglcontextlost',e=>{e.preventDefault();birak();});
   const o=document.getElementById('startO');o.insertBefore(c,o.firstChild);requestAnimationFrame(()=>c.classList.add('on'));S.n++;S.son=performance.now();tik();
  }catch(e){S.err=String(e&&e.message||e);console.warn('808',e);S.kr=1;return;}S.kr=0;}
 function birak(){const g=S.g;if(S.c&&S.c.parentNode)S.c.parentNode.removeChild(S.c);S.c=S.g=null;try{const x=g&&g.getExtension('WEBGL_lose_context');if(x)x.loseContext();}catch(e){}}
 const yum=x=>x<0?0:x>1?1:x*x*(3-2*x);
 function ciz(dt){const c=S.c,g=S.g,U=S.u;S.t+=dt;const t=S.t;
  const o=Math.min(devicePixelRatio||1,MOBILE?1.35:1.5)*S.oran,W=Math.max(2,Math.round(innerWidth*o)),H=Math.max(2,Math.round(innerHeight*o));if(c.width!==W||c.height!==H){c.width=W;c.height=H;g.viewport(0,0,W,H);}
  const k=Math.min(1,dt*2.6);S.px+=(S.hx-S.px)*k;S.py+=(S.hy-S.py)*k;
  /* varlık: ilk 7. saniyede, sonra 45 saniyede bir */
  const y=(t-7)%45,z=t<7?-1:y,gz=z<0?0:yum(z/4.2)*(1-yum((z-11)/4)),ey=z<0?0:yum((z-4.4)/.7)*(1-yum((z-10.2)/.5))*(z>7.4&&z<7.56?0:1);
  g.uniform2f(U.R,W,H);g.uniform2f(U.p,S.px+Math.sin(t*.23)*.35,S.py+Math.sin(t*.17)*.2);g.uniform1f(U.t,t);g.uniform1f(U.gz,gz);g.uniform1f(U.ey,ey);g.uniform1f(U.dal,S.dal);g.drawArrays(g.TRIANGLES,0,3);S.fps++;}
 function tik(){if(!S.c)return;const now=performance.now(),d=now-S.son;
  if(!acikMi()){/* başlık kapandı: tablo içine doğru dalıp erir */
   if(!S.sil){S.sil=now;const c=S.c;c.classList.add('git');document.body.appendChild(c);}
   const u=(now-S.sil)/650;S.dal=yum(u);S.c.style.opacity=String(1-yum((u-.25)/.75));if(u>=1){birak();return;}}
  else if(S.sil){S.sil=0;S.dal=0;S.c.style.opacity='';S.c.classList.remove('git');const o=document.getElementById('startO');o.insertBefore(S.c,o.firstChild);}
  if(d>=(MOBILE?30:22)&&!document.hidden){const a=Math.min(.1,d/1000);S.son=now;ciz(a);
   /* yavaş cihazda çözünürlük düşer; yine yetmezse eski resme döner */
   S.yv=S.yv*.94+(d>62?1:0)*.06;if(S.yv>.55&&S.t>1.5){S.yv=0;if(S.oran>.55)S.oran*=.72;else{S.off=1;birak();return;}}}
  requestAnimationFrame(tik);}
 if(!off){
  addEventListener('pointermove',e=>{if(!S.c)return;S.hx=(e.clientX/innerWidth-.5)*2;S.hy=(e.clientY/innerHeight-.5)*2;},{passive:true});
  addEventListener('deviceorientation',e=>{if(!S.c||e.gamma==null)return;const y=innerWidth>innerHeight,a=y?e.beta:e.gamma,b=y?e.gamma:e.beta;if(S.b0==null)S.b0=b;S.b0+=(b-S.b0)*.01;S.hx=Math.max(-1,Math.min(1,a/22));S.hy=Math.max(-1,Math.min(1,(b-S.b0)/22));},{passive:true});
  setInterval(()=>{if(!S.c&&!S.off&&!S.kr&&acikMi()&&!KOR182.reduce.matches&&!SET.nf12)kur();},300);
 }
 return {S,kur,birak,ciz};
})();
