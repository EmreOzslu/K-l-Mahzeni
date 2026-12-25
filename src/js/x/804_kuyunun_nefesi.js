/* 804 · Kuyunun Nefesi: kasabada "aşağıdaki nefes" diye anlatılan şey artık mahzende duyulur ve görülür.
 Kuyu içine çeker: fenerler titreyip kısılır, ışık aşağı akar, dip kızarır. Bir an karanlık ve sessizlik. Sonra verir: alevler geri harlar,
 külün üstünden sıcak bir akıntı geçer ve aşağı inen yola doğru akar; arkasında külde taranmış izini bırakır. Yolu bilmeyen oyuncu külün aktığı yöne bakar.
 İlk nefes kata girdikten az sonra, sonrakiler dakikada bir dolayında. Kapı bekçisiyle dövüşte gelmez. Kapatma: ?c804=0 */
const NEFES804=(()=>{
 const off=/[?&]c804=0\b/.test(location.search)||KG800.off,N=MOBILE?110:170;
 const S={z:null,t:20,ev:0,e:0,k:1,n:0,yol:null,tut:.9,L:0};
 const on=()=>!off&&!LOW&&KG800.on();if(!PERSIST.includes('nef804'))PERSIST.push('nef804');
 /* karanlık: yalnız kahramanın çevresindeki daire kalır; akıntı geçen yer bir an parlar */
 if(!off)KG800.ekle('son',`if(d800[1].z>.001){float q8=smoothstep(2.2,8.2,hd+n678(w6.xz*.7+d800[0].y*.4)*1.6);c6*=mix(1.,mix(.86,.10,q8),d800[1].z);}`);
 /* ---- akıntı: tek çizim, kül lifleri ve kor taneleri yol boyunca süzülür ---- */
 let M=null,A=null,B=null;const Q=[];
 function kur(){
  const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);
  A=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);B=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);A.setUsage(THREE.DynamicDrawUsage);B.setUsage(THREE.DynamicDrawUsage);g.setAttribute('a1',A);g.setAttribute('a2',B);g.instanceCount=0;
  M=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,fog:false,side:THREE.DoubleSide,
   vertexShader:`attribute vec4 a1,a2;varying vec2 v;varying vec2 k;void main(){v=position.xy*2.;k=a2.zw;float c=cos(a1.w),s=sin(a1.w);vec2 q=vec2(position.x*a2.x,position.y*a2.y);
 vec4 w=vec4(a1.x+q.x*c-q.y*s,a1.y+position.y*a2.y*.35,a1.z+q.x*s+q.y*c,1.);gl_Position=projectionMatrix*viewMatrix*w;}`,
   fragmentShader:`varying vec2 v;varying vec2 k;void main(){float q=v.x*.5+.5,a=q*q*(1.-q)*6.75*(1.-smoothstep(.0,1.,abs(v.y)/(.25+.75*q)));a*=k.x;vec3 c=k.y>.5?vec3(1.,.42,.10)*2.2:vec3(.66,.60,.53);gl_FragColor=vec4(c*a,k.y>.5?a*.2:a*.75);
#include <encodings_fragment>
}`}));M.frustumCulled=false;M.renderOrder=7;M.name='nefes804';M.userData.keep12=1;M.castShadow=false;}
 /* çıkışa giden yol, en çok 30 birim; eşit aralıklı noktalar */
 /* genişleyen arama: kapalı parmaklığın arkasını da bilir (akıntı aradan geçer) */
 function ara(z,gx,gz){const W=z.W,H=z.H,N=W*H,K=new Set(z.gate557||[]),f=new Int32Array(N).fill(-1),Y=new Int32Array(N),a=(P.z|0)*W+(P.x|0),b=(gz|0)*W+(gx|0),ac=k=>z.grid[k]===0||k===b||K.has(k);let i=0,n=1;Y[0]=a;f[a]=a;
  while(i<n&&f[b]<0){const k=Y[i++],x=k%W,y=k/W|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+dx,Q=y+dy;if(X<0||Q<0||X>=W||Q>=H)continue;const m=Q*W+X;if(f[m]>=0||!ac(m)||dx&&dy&&(!ac(y*W+X)||!ac(Q*W+x)))continue;f[m]=k;Y[n++]=m;}}
  if(f[b]<0)return null;const O=[];for(let k=b;k!==a;k=f[k])O.push({x:k%W+.5,z:(k/W|0)+.5});return O.reverse();}
 function yol(){
  const z=Z,h=z.exitIt||z.fl557&&{x:z.fl557.exit[0],z:z.fl557.exit[1]}||z.exitRoom&&{x:z.exitRoom.cx+.5,z:z.exitRoom.cy+.5};if(!h)return null;
  const p=ara(z,h.x,h.z);if(!p)return null;
  const O=[];let x=P.x,y=P.z,L=0;for(const q of p){const d=Math.hypot(q.x-x,q.z-y),n=Math.max(1,Math.ceil(d/.5));for(let i=1;i<=n&&L<34;i++){O.push([x+(q.x-x)*i/n,y+(q.z-y)*i/n]);L+=d/n;}x=q.x;y=q.z;if(L>=34)break;}
  /* köşeleri yumuşat */
  for(let r=0;r<9;r++)for(let i=1;i<O.length-1;i++){O[i][0]=(O[i-1][0]+O[i][0]*2+O[i+1][0])/4;O[i][1]=(O[i-1][1]+O[i][1]*2+O[i+1][1])/4;}
  return O.length>5?O:null;}
 function akit(dt){
  const O=S.yol;if(!M)return;let n=0;const a=A.array,b=B.array;
  if(O&&S.ev===3&&S.e<3.4&&Q.length<N){S.dog=(S.dog||0)+dt*N*.5;while(S.dog>1&&Q.length<N){S.dog--;Q.push({s:-1+Math.random()*3,v:7+Math.random()*6,y:.06+Math.pow(Math.random(),2)*1.1,o:(Math.random()-.5)*2.2,f:Math.random()*6.28,l:.9+Math.random()*2.4,w:.035+Math.random()*.10,k:Math.random()<.2?1:0,t:0});}}
  for(let i=Q.length-1;i>=0;i--){const q=Q[i];q.t+=dt;q.s+=q.v*dt*2;if(!O||q.s>=O.length-2||q.t>3.6){Q.splice(i,1);continue;}
   const j=Math.max(0,q.s|0),f=Math.max(0,q.s-j),p=O[j],r=O[j+1],dx=r[0]-p[0],dz=r[1]-p[1],m=Math.hypot(dx,dz)||1,u=q.o+Math.sin(q.t*3.1+q.f)*.35,x=p[0]+dx*f-dz/m*u,z=p[1]+dz*f+dx/m*u,al=Math.min(1,q.t*3)*Math.min(1,(O.length-2-q.s)/12)*Math.min(1,(3.6-q.t)*2),o=n*4;
   a[o]=x;a[o+1]=KG800.D[3]+q.y+Math.sin(q.t*2.3+q.f)*.12;a[o+2]=z;a[o+3]=Math.atan2(dz,dx)+Math.cos(q.t*3.1+q.f)*.14;b[o]=q.k?.22:q.l;b[o+1]=q.k?.075:q.w;b[o+2]=al*(q.k?.95:.5);b[o+3]=q.k;n++;}
  M.geometry.instanceCount=n;M.visible=n>0;if(n){A.needsUpdate=B.needsUpdate=true;if(M.parent!==scene)scene.add(M);}
 }
 /* ---- ses: çekiş, sessizlik, veriş ---- */
 let NB=null;
 const cik=()=>AU.sfx10||AU.m;
 function gur(c){if(NB&&NB.sampleRate===c.sampleRate)return NB;const n=c.sampleRate*3,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let p=0;for(let i=0;i<n;i++){p=p*.94+(Math.random()*2-1)*.06;d[i]=p*5;}return NB=b;}
 function hava(sure,f0,f1,g,cek){const c=AU.ctx;if(!c||!SET.sound||!cik())return;const t=c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),h=c.createBiquadFilter(),v=c.createGain();s.buffer=gur(c);s.loop=true;f.type='bandpass';f.Q.value=1.1;h.type='highpass';h.frequency.value=70;
  f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+sure*.92);v.gain.setValueAtTime(.0001,t);
  if(cek){v.gain.exponentialRampToValueAtTime(g*.35,t+sure*.4);v.gain.exponentialRampToValueAtTime(g,t+sure*.95);v.gain.linearRampToValueAtTime(.0001,t+sure+.05);}
  else{v.gain.exponentialRampToValueAtTime(g,t+sure*.12);v.gain.exponentialRampToValueAtTime(g*.4,t+sure*.5);v.gain.exponentialRampToValueAtTime(.0002,t+sure);}
  s.connect(f);f.connect(h);h.connect(v);v.connect(cik());if(AU.rvg)v.connect(AU.rvg);s.start(t);s.stop(t+sure+.2);}
 /* gırtlak: birbirine sürten alçak sesler, biçim süzgeçli; insan sesi değil ama canlı */
 function bogaz(sure,hz,g){const c=AU.ctx;if(!c||!SET.sound||!cik())return;const t=c.currentTime,v=c.createGain(),f=c.createBiquadFilter(),f2=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(130,t);f.frequency.linearRampToValueAtTime(360,t+sure*.3);f.frequency.linearRampToValueAtTime(110,t+sure);f2.type='peaking';f2.frequency.value=240;f2.gain.value=8;f2.Q.value=3;
  v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+sure*.25);v.gain.exponentialRampToValueAtTime(.0002,t+sure);
  for(const[m,d]of[[1,0],[1.006,.1],[1.5,.05],[2.01,.02],[.5,0]]){const o=c.createOscillator();o.type=m<1?'sine':'sawtooth';o.frequency.setValueAtTime(hz*m*.92,t+d);o.frequency.linearRampToValueAtTime(hz*m,t+sure*.3);o.frequency.linearRampToValueAtTime(hz*m*.8,t+sure);const q=c.createGain();q.gain.value=m<1?.9:.22/m;o.connect(q);q.connect(f);o.start(t);o.stop(t+sure+.1);}
  const l=c.createOscillator(),lg=c.createGain();l.frequency.value=17;lg.gain.value=g*.4;l.connect(lg);lg.connect(v.gain);l.start(t+sure*.1);l.stop(t+sure*.7);
  f.connect(f2);f2.connect(v);v.connect(cik());if(AU.rvg)v.connect(AU.rvg);}
 function kis(ac){try{if(typeof BGMG!=='undefined'&&BGMG&&AU.ctx&&SET.sound){if(ac)BGMG.gain.setTargetAtTime(.035,AU.ctx.currentTime,.9);else setBgmVol();}}catch(e){}}
 /* ---- döngü ---- */
 const kapali=()=>{const e=document.getElementById('kmWellLoad297');return e&&e.getClientRects().length>0;};
 const boss=()=>Z.enemies.some(e=>e.boss&&!e.dead&&(e.aggro||e.act||Math.hypot(e.x-P.x,e.z-P.z)<13));
 const uygun=()=>MODE==='play'&&!P.dead&&!Z.cut&&!boss()&&!(typeof IN27!=='undefined'&&IN27.on)&&!(typeof SHIP176!=='undefined'&&SHIP176.active);
 /* nefesin karanlığında 839'un devi doğrulur: gözleri ancak ışık çekilince fark edilir */
 function dogur(){try{const a=DIP839.sec();if(!a)return 0;DIP839.dogrul(a);DIP839.S.vur=2;return 1;}catch(e){return 0;}}
 function basla(){S.yu=0;S.ev=1;S.e=0;S.n++;S.yol=null;S.dip=typeof DIP839!=='undefined'&&DIP839.hazir&&!DIP839.S.a&&Z.uc832&&(S.n===1||S.n%2===0)?dogur():0;S.tut=S.dip?3.1:.9;hava(3.3,150,1150,.5,1);kis(1);}
 function ver(){S.ev=3;S.e=0;S.yol=yol();S.dog=0;hava(4.6,900,130,.75,0);bogaz(4.4,S.dip?41:49,.34);shake(.16);
  if(!P.nef804){P.nef804=1;after(1.6,()=>{if(Z===S.z)msg(T16('Kuyu soludu. Kül, aşağı inen yola doğru aktı.','The well breathed. The ash ran toward the way down.'));});}}
 const yum=x=>x<0?0:x>1?1:x*x*(3-2*x);
 KG800.kare('804',dt=>{
  const D=KG800.D;if(!on()||!KG800.mahzen(Z)){S.k=1;D[2]=D[6]=0;if(S.ev){S.ev=0;kis(0);KG800.dip(1);KG800.isik(1);}if(M)M.visible=false;return;}
  if(!M)kur();if(S.z!==Z){S.z=Z;S.t=(Z.floor|0)<=1?17:26;S.ev=0;S.n=0;Q.length=0;S.yol=null;S.k=1;kis(0);}
  if(!S.ev){D[2]=0;/* 815 patron girişinde lambaları kendi süresince kısar */if(S.d815>0&&performance.now()-S.d815t<220){S.k=1-.88*S.d815;D[6]=S.d815*.9;KG800.isik(S.k);const C=CEHRE678.D;for(let i=0;i<8;i++)C[(i<4?16+i:26+i)*4+3]*=S.k;akit(dt);return;}D[6]=0;S.k=1;KG800.dip(1);KG800.isik(1);/* kapali() yerleşim ölçer (kare başı ~7 ms): yalnız süre dolunca sorulur */if(uygun()&&(S.t-=dt)<=0){if(kapali())S.t=1;else basla();}akit(dt);return;}
  S.e+=dt;const ti=.86+.14*Math.sin(S.e*23+Math.sin(S.e*7)*3);
  if(S.ev===1){const f=yum(S.e/3.3);S.k=1+(.10-1)*f*(1-.0)*(f<.9?ti:1);D[2]=f*1.7;D[6]=f*(f<.9?.94+.06*ti:1);if(S.e>=3.3){S.ev=2;S.e=0;}}
  else if(S.ev===2){S.k=.10;D[2]=1.7+.2*Math.sin(S.e*2);D[6]=1;if(S.e>=S.tut)ver();}
  else{const f=S.e/4.6;S.k=f<.08&&!S.yu?.1+f/.08*1.2:1+.3*Math.pow(Math.max(0,1-(f-.08)/.5),2);D[2]=1.7*Math.pow(1-Math.min(1,f*1.3),2);D[6]=S.yu?0:Math.max(0,1-f/.1);
   /* akıntının geçtiği yerde kül taranır */
   if(S.yol){const j=Math.min(S.yol.length-4,S.e*13|0);while((S.j||0)<j){const i=S.j||0;S.j=i+3;const a=S.yol[i],b=S.yol[i+3];if(a&&b){const an=-Math.atan2(b[1]-a[1],b[0]-a[0]),nx=-(b[1]-a[1])/1.5,nz=(b[0]-a[0])/1.5,o=(Math.random()-.5)*1.5;KG800.iz((a[0]+b[0])/2+nx*o,(a[1]+b[1])/2+nz*o,2.3,.26+Math.random()*.3,an,3,.42);}}}
   if(S.e>2)kis(0);if(f>=1){S.ev=0;S.j=0;S.k=1;S.t=S.kis?26:58+Math.random()*34;S.kis=0;}}
  /* fener kutuları 678'in dizisinde; bu kare için ölç */
  KG800.isik(Math.min(1.35,S.k));if(!(typeof SON807!=='undefined'&&SON807.S.t>=0))KG800.dip(1+D[2]*.75);
  const C=CEHRE678.D;for(let i=0;i<8;i++){const o=(i<4?16+i:26+i)*4+3;C[o]*=S.k;}
  akit(dt);
 });
 /* halelerin ve gerçek ışıkların kısılması */
 let ob=1;XTICK.push(()=>{const g=CEHRE678.S.g;if(!g||S.k===ob&&S.k===1)return;ob=S.k;for(const o of g.children){const m=o.material;if(m.o804==null)m.o804=m.opacity;m.opacity=m.o804*Math.min(1.5,S.k);}});
 if(!off){const _u=updateLights;updateLights=function(){const r=_u.apply(this,arguments);if(S.k!==1&&on()&&Z===S.z)for(const l of LP)l.intensity*=S.k;return r;};}
 /* 904'ün zemin ışık havuzları da nefesle kısılır */
 if(!off){const _r=render;render=function(){const q=S.k!==1&&typeof HAVUZ904!=='undefined'?HAVUZ904.S.nt:null;if(!q)return _r.apply(this,arguments);const v=q.value;q.value=v*S.k;try{return _r.apply(this,arguments);}finally{q.value=v;}};}
 return {S,on,dis815(k){S.d815=k;S.d815t=performance.now();},isit(){if(!on())return;if(!M)kur();if(M.parent!==scene)scene.add(M);M.visible=true;},basla(){if(!S.ev)basla();},/* patron düşünce kuyu kendiliğinden verir */ver807(){if(S.ev||!on()||S.z!==Z||!M)return;S.dip=0;S.k=1;S.n++;S.yu=1;ver();},bogaz,hava,yol,k:()=>S.k};
})();
