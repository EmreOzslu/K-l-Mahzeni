/* 914 · Atmosfer: bulut gölgeleri ve havanın sesi (gece 8/10).
 1) Kasabada ve açık hava diyarında zeminden yavaşça geçen bulut gölgeleri: oyuncuyu izleyen tek düzlem, 64×64 gürültü dokusundan iki katman,
    çarpımsal karışım (yalnız zemini karartır, binalar önünde kalır). Yağışta gök kapalı: gölge yumuşar.
 2) 902'nin havasına ses: yağmur (bant geçiren gürültü), fırtınada derin uğultu, karda ıslıklı rüzgâr (yavaş salınan alçak geçiren), korda boğuk uğultu.
    Zindanda boğuk (tavan altı), kasabada açık. Tek gürültü tamponu, 2 süzgeç, yavaş geçişler; ses ayarı ve efekt düzeyine uyar.
 Bütçe: +1 çizim, kare başı new/DOM yok. Kapatma: ?c914=0 (bulut ?c914b=0, ses ?c914s=0). */
const ATM914=(()=>{
 const off=/[?&]c914=0/.test(location.search),offB=off||/[?&]c914b=0/.test(location.search),offS=off||/[?&]c914s=0/.test(location.search);
 const S={m:null,U:null,a:null,k:'-',err:0,amt:0};
 function tex(){const n=64,d=new Uint8Array(n*n*4);const h=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
  const v=(x,y,f)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),w=yf*yf*(3-2*yf),m=f;const a=h(xi%m,yi%m),b=h((xi+1)%m,yi%m),c=h(xi%m,(yi+1)%m),e=h((xi+1)%m,(yi+1)%m);return a+(b-a)*u+(c-a)*w+(a-b-c+e)*u*w;};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const q=v(x/16,y/16,4)*.6+v(x/8,y/8,8)*.3+v(x/4,y/4,16)*.1;const i=(y*n+x)*4;d[i]=d[i+1]=d[i+2]=Math.round(q*255);d[i+3]=255;}
  const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t;}
 function mk(){if(S.m)return;const U={tN:{value:tex()},T:{value:0},k:{value:0},C:{value:new THREE.Vector3()}};S.U=U;
  const g=new THREE.PlaneGeometry(90,90);g.rotateX(-Math.PI/2);
  const m=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,premultipliedAlpha:true,blending:THREE.MultiplyBlending,toneMapped:false,fog:false,
   vertexShader:'varying vec2 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:`uniform sampler2D tN;uniform float T,k;uniform vec3 C;varying vec2 vW;void main(){vec2 a=vW/38.+vec2(T*.011,T*.006),b=vW/23.+vec2(-T*.007,T*.013);
float n=texture2D(tN,a).r*.65+texture2D(tN,b).r*.35;float sh=smoothstep(.5,.66,n);float fade=1.-smoothstep(30.,44.,length(vW-C.xz));
gl_FragColor=vec4(vec3(1.-sh*k*fade),1.);}`});
  S.m=new THREE.Mesh(g,m);S.m.frustumCulled=false;S.m.renderOrder=1;S.m.visible=false;scene.add(S.m);}
 function outdoor(){const z=Z;if(!z)return false;if(z.kind==='town')return true;try{return z.kind==='dungeon'&&ACTS[z.act]&&ACTS[z.act].outdoor;}catch(e){return false;}}
 /* ---- ses ---- */
 function au(){const c=AU&&AU.ctx;if(!c)return null;if(S.a)return S.a;try{const len=c.sampleRate*2;let g0=S.gur;if(!g0||g0.c!==c){const b=c.createBuffer(1,len,c.sampleRate);g0=S.gur={c,b,d:b.getChannelData(0),i:0,l:0};}
   /* iki saniyelik gürültü yirmi kareye bölünür */if(g0.i<len){const d=g0.d;let l=g0.l,i=g0.i;for(const n=Math.min(len,i+4410);i<n;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=w*.6+l*3;}g0.i=i;g0.l=l;return null;}const b=g0.b;
   const src=c.createBufferSource();src.buffer=b;src.loop=true;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1600;bp.Q.value=.6;
   const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5000;const g=c.createGain();g.gain.value=0;src.connect(bp);bp.connect(lp);lp.connect(g);g.connect(AU.sfx10||AU.out);src.start();
   S.a={c,src,bp,lp,g};}catch(e){S.a=null;}return S.a;}
 const P0={'':[0,1600,.6,5000],yagmur:[.16,1700,.55,5200],firtina:[.26,900,.4,3200],kar:[.07,420,1.6,900],kul:[.06,260,.9,600]};
 function sound(k,dt){if(offS)return;if(!SET.sound){if(S.a)S.a.g.gain.value=0;return;}const A=au();if(!A)return;const p=P0[k]||P0[''],c=A.c.currentTime;
  const indoor=Z&&Z.kind==='dungeon'&&!outdoor();const vol=p[0]*(indoor?.55:1);let f=p[1];if(k==='kar'){S.amt+=dt;f=p[1]*(1+.45*Math.sin(S.amt*.37)+.2*Math.sin(S.amt*1.3));}
  A.g.gain.setTargetAtTime(vol,c,.8);A.bp.frequency.setTargetAtTime(f,c,k==='kar'?.3:.6);A.bp.Q.setTargetAtTime(p[2],c,.6);A.lp.frequency.setTargetAtTime(indoor?Math.min(p[3],1100):p[3],c,.6);}
 if(!off)XTICK.push(dt=>{try{const w=typeof GOK902!=='undefined'&&GOK902.on()?GOK902.S.k:'';
  if(!offB&&SET.q!=='low'){const o=outdoor();if(o){mk();S.m.visible=true;S.U.T.value=(S.U.T.value+dt)%10000;S.U.C.value.set(P.x,0,P.z);S.m.position.set(Math.round(P.x),.06,Math.round(P.z));
   const tk=w==='yagmur'||w==='firtina'||w==='kar'?.12:.3;S.U.k.value+=(tk-S.U.k.value)*Math.min(1,dt);}else if(S.m)S.m.visible=false;}
  sound(MODE914(w),dt);}catch(e){if(++S.err<3)console.warn('atm914',e);}});
 function MODE914(w){return P0[w]?w:'';}
 return {S};
})();
