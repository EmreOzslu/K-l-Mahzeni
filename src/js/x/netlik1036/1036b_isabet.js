/* 1036b · İsabet parıltısı ve ayak gölgesi (Emre, 27 Ara: "vurduğumuz yerde hafif efekt çıksın, aldığımız darbede de").
   Vuruş   silahın değdiği noktada (1149'un bulduğu gerçek temas) savurma yönünde ince bir çizgi ve küçük halka, 0,22 sn. Element renginde, kritikte biraz büyük
   Darbe   kahramanın, vuranın geldiği yanında kızıl parıltı ve birkaç kıvılcım
   Gölge   dövüşen düşmanların ayağının altı yumuşakça koyulaşır; kahramanınki 678 gölgelendiricisinde
   İkisi de birer çizim; ışık yok, kare başına nesne yok. Kapatma: ?c1036=0 */
const ISABET1036=(()=>{
 const S={n:0,al:0,err:null};if(!acik710(1036)||typeof CEHRE678==='undefined')return S;
 const N=10,M=MOBILE||LOW?10:20,OM=.22,Q=Array.from({length:N},()=>({t:9})),REN={phys:[1,.86,.62],fire:[1,.46,.12],cold:[.5,.82,1],light:[.72,.68,1],al:[1,.20,.10]};
 let PM=null,GM=null,A,B,C,no=0,son=0,ga=0;const m4=new THREE.Matrix4();
 function kur(){const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(2,2);g.index=q.index;g.attributes.position=q.attributes.position;
  const at=(ad,n)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(N*n),n);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(ad,a);return a;};A=at('a',4);B=at('b',4);C=at('c',3);
  const gu=composer?'1.25':'.55';/* bileştiricisiz çizim ekran uzayında toplar, daha parlak çıkar */
  PM=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,
   vertexShader:'attribute vec4 a,b;attribute vec3 c;varying vec2 v;varying vec4 k;void main(){v=position.xy;k=vec4(c,a.w);vec4 p=viewMatrix*vec4(a.xyz,1.);p.xyz+=normalize(-p.xyz)*.45;vec2 d=(viewMatrix*vec4(b.xyz,0.)).xy;d=length(d)>.05?normalize(d):vec2(.7,.7);p.xy+=(d*position.x+vec2(-d.y,d.x)*position.y)*b.w;gl_Position=a.w>=1.?vec4(2.,2.,2.,1.):projectionMatrix*p;}',
   fragmentShader:'varying vec2 v;varying vec4 k;void main(){float t=k.w,r=length(v),s=1.-t;float x=max(0.,1.-abs(v.x)/(.35+.6*sqrt(t))),c=x*x*exp(-v.y*v.y*(110.+500.*t))*1.3;float o=.22+.5*sqrt(t),h=exp(-(r-o)*(r-o)*170.)*.32,g=exp(-r*r*16.)*.5*s;float f=(c+h+g)*s*s*(1.-smoothstep(.8,1.,r));if(f<.004)discard;gl_FragColor=vec4(mix(k.rgb,vec3(1.,.97,.9),c*s*.6)*f*'+gu+',1.);}'}));
  PM.frustumCulled=false;PM.renderOrder=8;PM.name='isabet1036';PM.userData.noOl=1;for(let i=0;i<N;i++)A.array[i*4+3]=1;
  GM=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;void main(){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(.008,.009,.014,.46*(1.-smoothstep(.2,1.,r)));}'}),M);
  GM.frustumCulled=false;GM.renderOrder=0;GM.name='ayak1036';GM.userData.noOl=1;GM.count=0;}
 function cik(x,y,z,dx,dy,dz,boy,r){if(!PM)kur();const i=no++%N,q=Q[i];q.t=0;A.setXYZW(i,x,y,z,0);B.setXYZW(i,dx,dy,dz,boy);C.setXYZ(i,r[0],r[1],r[2]);A.needsUpdate=B.needsUpdate=C.needsUpdate=true;}
 const el=s=>{let b='phys',t=0;for(const k in s.pk||{})if(s.pk[k]>t){t=s.pk[k];b=k;}return b;},ac=()=>!!Z&&!!P&&Z.kind!=='town'&&MODE==='play';
 ON.add('hit',(e,s,d,cr)=>{if(!ac()||!e||!s||s.cosm||!(d>0)||T-son<.045)return;son=T;S.n++;const D=typeof DARBE1149!=='undefined'?DARBE1149.S:null,l=Math.hypot(e.x-P.x,e.z-P.z)||1,dx=(e.x-P.x)/l,dz=(e.z-P.z)/l,b=e.d&&e.d.sc||1;let x=e.x-dx*.3*b,y=1.05*b,z=e.z-dz*.3*b;
  if(D&&D.te===e){x=D.tx;y=D.ty;z=D.tz;}if(D)D.te=null;const u=Math.random()<.5?1:-1;cik(x,y,z,-dz*u,.35+Math.random()*.5,dx*u,(cr?.78:.52)*Math.min(1.5,b)*(SET.nf12?.7:1),REN[el(s)]||REN.phys);},-3,'isabet1036');
 ON.add('hurtSon',(src,k)=>{if(!ac()||!(k>0)||T-ga<.12)return;ga=T;S.al++;let dx=Math.sin(P.face||0),dz=Math.cos(P.face||0);if(src&&isFinite(src.x)&&isFinite(src.z)){const l=Math.hypot(src.x-P.x,src.z-P.z);if(l>.05){dx=(src.x-P.x)/l;dz=(src.z-P.z)/l;}}
  const y=(P.rig&&P.rig.root?P.rig.root.position.y:0)+1.0+Math.random()*.3,x=P.x+dx*.32,z=P.z+dz*.32;cik(x,y,z,-dz,.5,dx,(k>ST.maxHp*.12?.8:.56)*(SET.nf12?.7:1),REN.al);if(!SET.nf12)sparks(x,y,z,[[1,.34,.16]],3,2.2,.24,.045,6);},0,'isabet1036');
 XTICK.push(dt=>{if(S.err)return;try{const a=ac()&&Z.kind==='dungeon';if(!a){if(PM)PM.visible=GM.visible=false;return;}if(!PM)kur();if(PM.parent!==scene)scene.add(PM,GM);
  let v=0;for(let i=0;i<N;i++){const q=Q[i];if(q.t>=OM)continue;q.t+=dt;A.array[i*4+3]=Math.min(1,q.t/OM);v=1;}PM.visible=!!v;if(v)A.needsUpdate=true;
  let n=0;for(const e of Z.enemies){if(n>=M)break;if(e.dead||e.gone||!e.aggro||!e.rig||!e.rig.root.visible||Math.abs(e.x-P.x)>13||Math.abs(e.z-P.z)>10)continue;const r=1.15*(e.d&&e.d.sc||1);m4.makeScale(r,1,r);m4.setPosition(e.x,(typeof gY10==='function'?gY10(e.x,e.z)||0:0)+.05,e.z);GM.setMatrixAt(n++,m4);}
  GM.count=n;GM.visible=n>0;if(n)GM.instanceMatrix.needsUpdate=true;
 }catch(e){S.err=String(e&&e.stack||e);console.warn('1036b',e);}});
 return S;
})();
