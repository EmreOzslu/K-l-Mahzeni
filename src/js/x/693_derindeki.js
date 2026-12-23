/* 693 · Derindeki: uçurum şehrinin sokakları arasında dolaşan, mahzenden büyük bir varlık.
   Arada bir uzaktan gelir, kulelerin arasından mahzenin altına kayar, sırtındaki yaralar kor gibi yanar, gözü oyuncuyu izler.
   Geçerken zemin inler, tavandan toz dökülür, uçurumdaki pencereler söner. Dövüşe karışmaz, hasar vermez.
   Tek örgü, tek çizim: gövde halkaları köşe gölgelendiricide yol eğrisine dizilir (kare başına iki sayı yazılır). 692 kapalıysa yok.
   Kapatma: SET.derindeki693=false ya da ?c693=0. */
const DERINDEKI693=(()=>{
 const off=/[?&]c693=0\b/.test(location.search),S={m:null,t:-1,cd:rr0(38,60),z:null,err:0,n:0,dur:26};
 function rr0(a,b){return a+Math.random()*(b-a);}
 const on=()=>!off&&!LOW&&SET.derindeki693!==false&&UCURUM692.on()&&FGOV.lv<3;
 const U={s:{value:0},t:UCURUM692.U.t,sis:UCURUM692.U.sis,tas:UCURUM692.U.tas,pen:UCURUM692.U.pen,a:{value:new THREE.Vector4()},b:{value:new THREE.Vector4()},g:{value:new THREE.Vector4()}};
 function kur(){
  /* u boyunca halkalar: x=açı, y=u, z=uzuv türü (0 gövde, 1 yüzgeç/kaburga, 2 göz) */
  const N=72,R=14,p=[],q=[],ix=[];for(let i=0;i<=N;i++)for(let j=0;j<=R;j++){p.push(j/R*Math.PI*2,i/N,0);q.push(0,0);}
  for(let i=0;i<N;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=a+R+1;ix.push(a,b,a+1,b,b+1,a+1);}
  /* kaburga yelkenleri ve yan kanatlar: üçgen dilimler (kök iki köşe, uç bir köşe) */
  const uc=(u,ac,by,ge)=>{const k=p.length/3;p.push(ac,u-ge,1,ac,u+ge,1,ac,u+ge*1.8,1);q.push(0,0,0,0,by,1);ix.push(k,k+1,k+2);};
  for(let i=0;i<26;i++){const u=.16+i/26*.74,b=1.2+2.2*Math.sin(i/26*Math.PI);uc(u,Math.PI/2,b,.011);for(const s of [0,Math.PI]){uc(u,s+(s?-.5:.5),b*.75,.006);if(i%9===3)for(let k=0;k<5;k++)uc(u+k*.012,s,6.5-k*1.1,.012);}}
  /* boynuzlar */for(const s of [.75,Math.PI-.75]){uc(.055,s,4.6,.012);uc(.075,s+.25*(s<1.5?-1:1),3,.01);}
  /* göz: her yanda bir küre dilimi */for(const s of [.42,Math.PI-.42]){const k=p.length/3;p.push(s,.036,2);q.push(0,0);for(let i=0;i<=10;i++){p.push(s,.036,2);q.push(Math.cos(i*.6283),Math.sin(i*.6283));}for(let i=0;i<10;i++)ix.push(k,k+1+i,k+2+i);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('q',new THREE.Float32BufferAttribute(q,2));g.setIndex(ix);
  const m=new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,vertexShader:`attribute vec2 q;uniform float s,t;uniform vec4 a,b;varying vec3 w,k;varying float tp;
    /* yol: a=(başlangıç x,z, yön x,z) b=(boy, derinlik, kıvrım, evre) */
    vec3 yol(float d){float x=d*.045+b.w;vec2 o=a.xy+a.zw*d,y=vec2(-a.w,a.z);o+=y*(sin(x*1.3)*b.z+sin(x*2.9+1.)*b.z*.28);return vec3(o.x,b.y+sin(x*1.9)*2.2+sin(d*.16-t*1.1)*.5,o.y);}
    void main(){float u=clamp(position.y,0.,1.),d=s-u*b.x;vec3 c=yol(d),f=normalize(yol(d+.6)-yol(d-.6)),r=normalize(cross(f,vec3(0,1,0))),up=cross(r,f);
     float kn=mix(smoothstep(0.,.05,u)*.75+.35,1.,smoothstep(.05,.14,u));float R=3.*kn*(1.-smoothstep(.16,1.,u)*.93)*(1.+.22*exp(-pow((u-.05)*26.,2.)));
     vec3 n=r*cos(position.x)+up*sin(position.x);vec3 e=c+(r*cos(position.x)*1.12+up*sin(position.x)*.82)*R*(position.y<=0.?.1:1.);
     if(position.z>.5&&position.z<1.5){e+=n*q.x*(1.+.12*sin(t*2.+u*30.))-f*q.y*q.x*.55;}
     if(position.z>1.5){e+=n*.12+(f*q.x*.62+up*q.y*.42);}
     k=vec3(position.x,u,q.y);tp=position.z;if(tp>1.5)k=vec3(q,length(q));w=e;gl_Position=projectionMatrix*viewMatrix*vec4(e,1.);}`,
   fragmentShader:UCURUM692.GL+`varying vec3 w,k;varying float tp;uniform vec4 g;void main(){vec3 N=normalize(cross(dFdx(w),dFdy(w)));if(N.y<0.)N=-N;vec3 c;
     if(tp>1.5){/* göz: dar bebek oyuncuya kayar */vec2 e=k.xy-g.xy*.3;float r=length(k.xy),b=smoothstep(.2,.08,abs(e.x)+max(0.,abs(e.y)-.5)*.5);c=mix(vec3(1.7,.62,.12),vec3(1.9,1.2,.5),smoothstep(.7,.1,r))*(1.-b)*smoothstep(1.02,.8,r)*g.z*1.1;gl_FragColor=vec4(c,1.);return;}
     float pul=n1(vec2(k.x*5.,k.y*90.))*.6+n1(vec2(k.x*13.,k.y*230.))*.4,si=smoothstep(.55,1.,sin(k.x));
     c=tas*(.10+.5*max(0.,dot(N,normalize(vec3(-.3,.7,.5)))))*(.45+.8*pul)+sis*.5*pow(1.-abs(N.y),2.);
     if(tp<.5){/* sırttaki yarıklar: baştan kuyruğa akan kor */float y=n1(vec2(k.x*2.6+4.,k.y*34.)),z=smoothstep(.055,.0,abs(y-.5))*si*smoothstep(.06,.14,k.y)*smoothstep(1.,.75,k.y),n=.35+.65*pow(.5+.5*sin(k.y*26.-t*2.6),3.);c+=vec3(1.5,.42,.07)*z*n*.9;c+=vec3(1.5,.42,.07)*.05*si*n;}
     else c=mix(c,vec3(.6,.13,.02),.25*k.z*(.5+.5*sin(k.y*26.-t*2.6)));
     gl_FragColor=vec4(derin(c,w+vec3(0.,5.,0.)),1.);}`});
  const o=S.m=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=2;o.name='derindeki693';o.userData.keep12=1;o.userData.terFixed285=1;o.visible=false;scene.add(o);
 }
 /* derindeki nokta kameradan bakınca harita boşluğundan mı görünüyor */
 const bos=(x,z)=>{const cz=P.z+15,X=Math.floor(P.x+(x-P.x)*.6),Y=Math.floor(cz+(z-cz)*.6);for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)if(cellAt(Z,X+i,Y+j)===0)return 0;return 1;};
 function basla(){
  if(!S.m)kur();S.t=0;S.n++;const boy=62;let en=-1;/* yedi aday yoldan, boşluğu en çok gören seçilir */
  for(let i=0;i<7;i++){const sg=Math.random()<.5?1:-1,ac=rr0(-.5,.7),dx=Math.cos(ac)*sg,dz=Math.sin(ac),kx=rr0(-9,9),kz=rr0(-17,-3);let p=0;for(let k=-3;k<=3;k++)p+=bos(P.x+kx+dx*k*4,P.z+kz+dz*k*4);if(p>en){en=p;U.a.value.set(P.x+kx-dx*46,P.z+kz-dz*46,dx,dz);}}
  U.b.value.set(boy,-9.4,5.5,rr0(0,6));S.dur=27;S.ses=0;
  if(typeof ses693==='function')ses693();
 }
 /* derin inilti: yalnız mevcut ses düğümleri, dosya yok */
 function ses693(){try{const A=typeof AC!=='undefined'&&AC;if(!A||A.state!=='running'||SET.sound===false)return;const n=A.currentTime,G=A.createGain(),F=A.createBiquadFilter();F.type='lowpass';F.frequency.value=190;G.gain.setValueAtTime(0,n);G.gain.linearRampToValueAtTime(.22,n+3);G.gain.linearRampToValueAtTime(.12,n+7);G.gain.linearRampToValueAtTime(0,n+11);F.connect(G);G.connect(typeof MG!=='undefined'&&MG?MG:A.destination);for(const [f,h] of [[41,33],[62.5,47],[83,71]]){const o=A.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f,n);o.frequency.linearRampToValueAtTime(h,n+10);o.connect(F);o.start(n);o.stop(n+11.2);}}catch(_){}}
 XTICK.push(dt=>{if(S.err)return;const uy=on()&&Z&&Z.kind==='dungeon'&&UCURUM692.S.z===Z&&!UCURUM692.S.err;
  if(!uy){if(S.m)S.m.visible=false;S.t=-1;return;}
  try{if(S.z!==Z){S.z=Z;S.t=-1;if(S.m)S.m.visible=false;S.cd=Z.boss?rr0(14,22):rr0(22,46);}
   if(S.t<0){S.cd-=dt;if(S.cd<=0)basla();return;}
   S.t+=dt;const k=S.t/S.dur;if(k>=1){S.t=-1;S.m.visible=false;S.cd=rr0(75,130);return;}
   S.m.visible=true;U.s.value=k*154;const bx=U.a.value.x+U.a.value.z*U.s.value,bz=U.a.value.y+U.a.value.w*U.s.value,d=Math.hypot(bx-P.x,bz-P.z);
   const kp=(S.t*.31)%1;U.g.value.set(Math.max(-1,Math.min(1,(P.x-bx)*.12)),0,kp<.04?.1:1,0);
   /* baş yaklaşırken: titreme ve toz (dövüşte rahatsız etmeyecek kadar) */
   if(d<20){cam.shake=Math.max(cam.shake,.035*(1-d/20));S.ses-=dt;if(S.ses<=0&&typeof PN!=='undefined'){S.ses=.16;const a=Math.random()*6.28,r=2+Math.random()*7;PN.emit(P.x+Math.cos(a)*r,5.5,P.z+Math.sin(a)*r,0,-2.2,0,1.5,.07,[.32,.26,.2],-1.5,.5,.4,.2);}}
  }catch(e){S.err=1;console.warn('c693',e);if(S.m)S.m.visible=false;}});
 return {S,U,basla,on};
})();
