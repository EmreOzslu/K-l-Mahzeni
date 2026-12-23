/* 692 · Uçurum şehri: mahzen boşlukta asılı durur, altında yaşayan gotik bir şehir uzanır.
   Eskiden harita dışı düz gri bir maskeydi (vm14); 671'in sütun taslağı da onun altında kalıyordu.
    kaya   haritanın dış kenarından aşağı inen kırık yalıyar (tek örgü, zemin/duvar izinden üretilir)
    şehir  kuleler, katedraller, kemerli köprüler; pencereler gölgelendiricide yanıp söner (üç örnekli çizim, yalnız görüşteki ~70 yapı)
    dip    en altta sokak ışıkları ve sürüklenen sis (tek düzlem)
   Işık kaynağı yok; hepsi kendi gölgelendiricisi. Yapı seçimi oyuncu 5 birim yürüdükçe yenilenir. LOW'da eski maske kalır.
   Kapatma: SET.ucurum692=false ya da ?c692=0 (yeni katta). */
const UCURUM692=(()=>{
 const off=/[?&]c692=0\b/.test(location.search),S={z:null,g:null,L:[],K:[],px:1e9,pz:0,err:0,n:0},MAXK=[34,22,30];
 const on=()=>!off&&!LOW&&SET.ucurum692!==false;
 /* diyar başına: sis (derinin rengi), taş, pencere */
 const TON={mahzen:[[.030,.0145,.006],[.058,.042,.028],[1.15,.45,.12]],bahce:[[.04,.036,.015],[.038,.036,.024],[.95,.52,.14]],buz:[[.046,.04,.034],[.048,.046,.042],[1.1,.56,.22]],kor:[[.066,.016,.005],[.045,.024,.017],[1.4,.32,.06]],bosluk:[[.047,.029,.034],[.04,.032,.038],[1,.42,.24]]};/* doğrusal renk */
 const U={t:{value:0},kx:{value:0},sis:{value:new THREE.Color()},tas:{value:new THREE.Color()},pen:{value:new THREE.Color()},gz:{value:new THREE.Vector4(0,0,0,0)}};
 const hx=(a,b)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
 /* ---------- örgü kurucu ---------- */
 class Or{constructor(){this.p=[];this.n=[];}
  uc(a,b,c){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;for(const q of [a,b,c]){this.p.push(...q);this.n.push(n[0]/l,n[1]/l,n[2]/l);}}
  d(a,b,c,d){this.uc(a,b,c);this.uc(a,c,d);}
  /* kesik prizma: altta (w,d) üstte (w2,d2) */
  ku(x,y0,y1,z,w,d,w2=w,d2=d,ust=1){const A=[[-w,y0,d],[w,y0,d],[w,y0,-d],[-w,y0,-d]].map(q=>[q[0]/2+x,q[1],q[2]/2+z]),B=[[-w2,y1,d2],[w2,y1,d2],[w2,y1,-d2],[-w2,y1,-d2]].map(q=>[q[0]/2+x,q[1],q[2]/2+z]);for(let i=0;i<4;i++){const j=(i+1)%4;this.d(A[i],A[j],B[j],B[i]);}if(ust&&w2>.01)this.d(B[0],B[1],B[2],B[3]);}
  si(x,y,z,w,h){this.ku(x,y,y+h,z,w,w,.02,.02,0);}
  /* beşik çatı, sırt z boyunca */
  ca(x,y,z,w,d,h){const a=[x-w/2,y,z+d/2],b=[x+w/2,y,z+d/2],c=[x+w/2,y,z-d/2],e=[x-w/2,y,z-d/2],s=[x,y+h,z+d/2],t=[x,y+h,z-d/2];this.d(b,c,t,s);this.d(e,a,s,t);this.uc(a,b,s);this.uc(c,e,t);}
  bit(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));return g;}}
 function kule(){const o=new Or();o.ku(0,-30,0,0,2.6,2.6);o.ku(0,0,.35,0,3.1,3.1);o.ku(0,.35,1.5,0,2.2,2.2);o.si(0,1.5,0,2.3,5.6);o.ku(0,-9.3,-8.8,0,3,3);
  for(const [x,z] of [[-1,-1],[1,-1],[1,1],[-1,1]]){o.ku(x*1.4,-30,-5,z*1.4,1,1);o.ku(x*1.4,-5,-.6,z*1.4,.9,.9,.55,.55);o.ku(x*1.42,-.6,1,z*1.42,.5,.5);o.si(x*1.42,1,z*1.42,.62,2);}
  for(const [x,z] of [[0,1.25],[0,-1.25],[1.25,0],[-1.25,0]]){o.ku(x*1.0,.35,1.6,z*1.0,.5,.5);o.si(x,1.6,z,.55,1);}return o.bit();}
 function katedral(){const o=new Or();o.ku(0,-30,0,0,3,9);o.ca(0,0,0,3.3,9.2,2.6);o.ku(0,-30,-2.6,0,5.6,8.2);o.ku(0,-2.6,-1.5,0,5.6,8.2,3,8.2);o.ku(0,-30,0,-1.2,8,2.6);
  {/* çapraz nef çatısı */const n=o.p.length;o.ca(0,0,0,2.8,8,2.2);for(let i=n;i<o.p.length;i+=3){const x=o.p[i],z=o.p[i+2];o.p[i]=z;o.p[i+2]=-x-1.2;const a=o.n[i],b=o.n[i+2];o.n[i]=b;o.n[i+2]=-a;}}
  o.ku(0,2,4,-1.2,1.1,1.1);o.si(0,4,-1.2,1.4,6);
  for(const x of [-1,1]){o.ku(x*2.1,-30,3,4.3,1.9,1.9);o.ku(x*2.1,3,3.3,4.3,2.2,2.2);o.si(x*2.1,3.3,4.3,1.9,4.2);for(const a of [-1,1])for(const b of [-1,1]){o.ku(x*2.1+a*.9,2.6,3.9,4.3+b*.9,.3,.3);o.si(x*2.1+a*.9,3.9,4.3+b*.9,.36,1.1);}
   for(let i=0;i<4;i++){const z=2.2-i*1.9;o.ku(x*3.4,-30,-2.2,z,.6,.5);o.ku(x*3.4,-2.2,-.9,z,.5,.4);o.si(x*3.4,-.9,z,.55,1.3);/* uçan payanda */o.d([x*3.2,-1.8,z+.12],[x*1.5,-.5,z+.12],[x*1.5,-.2,z+.12],[x*3.2,-1.4,z+.12]);o.d([x*3.2,-1.4,z+.12],[x*1.5,-.2,z+.12],[x*1.5,-.2,z-.12],[x*3.2,-1.4,z-.12]);o.d([x*1.5,-.2,z+.12],[x*3.2,-1.4,z+.12],[x*3.2,-1.4,z-.12],[x*1.5,-.2,z-.12]);}}return o.bit();}
 /* köprü: 1 birim uzunluk x'te ölçeklenir, dört kemer */
 function kopru(){const o=new Or(),N=4,w=.45;o.ku(0,-.45,0,0,1,1.5);o.ku(0,0,.32,.68,1,.14);o.ku(0,0,.32,-.68,1,.14);for(let i=0;i<=N;i++){const x=-.5+i/N;o.ku(x,-30,-.4,0,.036,1.3);o.ku(x,-.2,.75,.7,.02,.24);o.ku(x,-.2,.75,-.7,.02,.24);}
  for(let i=0;i<N;i++){const cx=-.5+(i+.5)/N,r=.5/N-.012;for(const s of [1,-1])for(let k=0;k<6;k++){const f=t=>[cx-r*Math.cos(t*Math.PI/6),-2.6+Math.pow(Math.sin(t*Math.PI/6),.8)*2,s*w],a=f(k),b=f(k+1),c=[b[0],-.4,s*w],d=[a[0],-.4,s*w];s>0?o.d(a,b,c,d):o.d(b,a,d,c);}}return o.bit();}
 const GL=`uniform float t;uniform vec3 sis,tas,pen;float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
  vec3 derin(vec3 c,vec3 w){float d=clamp((-w.y-3.)/23.,0.,1.),n=n1(w.xz*.09+vec2(t*.05,t*.03))*.6+n1(w.xz*.23-t*.06)*.4;d=clamp(d+(n-.5)*.34*smoothstep(.05,.4,d),0.,1.);return mix(c,sis*(.75+n*.6),d*d*(3.-2.*d));}`;
 let M=null,G=null,D=null;
 function malz(){if(M)return;
  M=new THREE.ShaderMaterial({uniforms:U,vertexShader:`attribute vec4 iv;varying vec3 w,l,n;varying vec4 v;void main(){v=iv;l=position;l.x*=instanceMatrix[0][0]>0.?length(instanceMatrix[0].xyz):1.;n=normal;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
   fragmentShader:GL+`varying vec3 w,l,n;varying vec4 v;void main(){vec3 N=normalize(n);float yan=1.-step(.5,abs(N.y)),u=abs(N.x)>abs(N.z)?l.z:l.x;
    float ta=n1(vec2(u*2.2,l.y*3.1)+v.x*9.)*.5+.5,ti=smoothstep(.0,.09,abs(fract(l.y*1.4)-.5))*.25+.75;
    vec3 c=tas*(.35+.55*max(0.,dot(N,normalize(vec3(-.35,.75,.55))))+.25*max(0.,N.z))*ta*mix(1.,ti,yan);
    if(yan>.5&&v.y>.0){/* kemerli pencereler */vec2 g=vec2(u*1.15+.5,l.y*.42),i=floor(g),f=fract(g)-vec2(.5,.45);float a=max(abs(f.x)*2.6,(f.y>.08?length(vec2(f.x*2.6,(f.y-.08)*2.2)):abs(f.y)*2.)),k=h1(i+v.x*17.+N.xz*3.),y=smoothstep(.62,.5,a);
      float li=step(1.-v.y,k)*(.55+.45*sin(t*(.5+k*1.7)+k*40.))*step(-24.,l.y);c=mix(c,tas*.12,y*.8);c+=pen*y*li*(.35+.65*h1(i.yx+3.))*.8;c+=pen*li*.07*smoothstep(1.6,.2,a);
      if(v.z>.5&&N.z>.5){/* gül pencere */vec2 r=vec2(l.x,l.y+.2);float q=length(r),A=atan(r.y,r.x);float z=smoothstep(1.02,.94,q)*(1.-smoothstep(.06,.0,abs(fract(A*1.9099)-.5)*q))*smoothstep(.03,.09,abs(q-.55));c+=pen*z*.75*(.8+.2*sin(t*.8+v.x));}}
    c+=pen*.05*smoothstep(-2.,-9.,w.y)*max(0.,-N.y*.2+.3);c+=sis*1.2*smoothstep(-7.,-20.,w.y)*(.3+max(0.,N.z)*.5+max(0.,-N.x)*.6);gl_FragColor=vec4(derin(c,w),1.);}`});
  G=[kule(),katedral(),kopru()];
  S.dip=new THREE.ShaderMaterial({uniforms:U,vertexShader:`varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
   fragmentShader:GL+`uniform float kx;varying vec3 w;void main(){vec2 p=w.xz+vec2(kx,0.);float n=n1(p*.07+t*.03)*.55+n1(p*.19-t*.04)*.45;vec3 c=sis*(.55+n*.85);
    vec2 g=p*.9,i=floor(g),f=fract(g)-.5-(vec2(h1(i),h1(i+9.))-.5)*.5;float sk=min(abs(fract(p.x*.12+n1(p*.05)*.8)-.5),abs(fract(p.y*.09+n1(p*.06+4.)*.8)-.5)),k=h1(i+31.);
    c+=pen*exp(-dot(f,f)*46.)*step(.52,k)*smoothstep(.16,.02,sk)*(.6+.4*sin(t*k*2.+k*50.))*.55;c+=pen*.05*smoothstep(.2,.0,sk)*(1.-n);gl_FragColor=vec4(c,1.);}`});
  S.kaya=new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,vertexShader:`varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
   fragmentShader:GL+`varying vec3 w;void main(){vec3 N=normalize(cross(dFdx(w),dFdy(w)));if(N.y<0.)N=-N;float a=n1(w.xz*1.7+w.y*.9)*.5+n1(vec2(w.x+w.z,w.y)*4.3)*.35+.3,k=smoothstep(.0,-9.,w.y);
    /* katmanlı kaya: yatay tabakalar, dikey çatlaklar; yüzey eğimi gürültüyle kırılır ki çokgen yüzü okunmasın */vec2 q=vec2((w.x+w.z)*.9,w.y*2.6+n1(w.xz*.8)*1.6);float ta=n1(q*vec2(.7,1.9)),ca=n1(vec2(q.x*3.1,q.y*.55)),yr=smoothstep(.10,.0,abs(fract(q.y*.62)-.5)-.40);
    N=normalize(N+vec3(n1(w.xy*3.3)-.5,(ta-.5)*1.3,n1(w.zy*3.3+7.)-.5)*1.15);a*=.45+1.1*ta;a*=mix(1.,.45,yr*.8)*(.6+.55*smoothstep(.25,.5,ca));
    vec3 c=tas*(.18+.7*max(0.,dot(N,normalize(vec3(-.3,.5,.75)))))*a*mix(.85,.4,k)+pen*.035*k*max(0.,N.z);/* üst dudağa fener ışığı vurur */c+=pen*tas*3.2*exp(min(0.,w.y)*.85)*(.25+max(0.,N.z))*a;gl_FragColor=vec4(derin(c,w+vec3(0.,2.5,0.)),1.);}`});
 }
 /* ---------- yalıyar: dolu izin dış kenarı ---------- */
 function kayaG(z){const W=z.W,H=z.H,g=z.grid,A=new Uint8Array((W+2)*(H+2)),ix=(x,y)=>(y+1)*(W+2)+x+1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=g[y*W+x];if(v===0){A[ix(x,y)]=1;continue;}if(v===2)continue;let k=0;for(let j=-1;j<2&&!k;j++)for(let i=-1;i<2;i++){const a=x+i,b=y+j;if(a>=0&&b>=0&&a<W&&b<H&&g[b*W+a]!==1){k=1;break;}}if(k)A[ix(x,y)]=1;}
  const R=[.15,-1.1,-3.2,-7,-15],p=[],ko=(x,y,r)=>{const s=r?[0,.5,.8,1,1.2][r]:0;let nx=0,ny=0;for(let j=-1;j<1;j++)for(let i=-1;i<1;i++)if(A[ix(x+i,y+j)]){nx-=i+.5;ny-=j+.5;}
    return [x+(hx(x*7+r,y*3)-.5)*s-nx*[0,.02,.3,.75,1.3][r],R[r]+(r?(hx(x+r*5,y*11)-.5)*(r*.8):0),y+(hx(x*3,y*5+r)-.5)*s-ny*[0,.02,.3,.75,1.3][r]];};
  const kn=(x0,y0,x1,y1)=>{for(let r=0;r<4;r++){const a=ko(x0,y0,r),b=ko(x1,y1,r),c=ko(x1,y1,r+1),d=ko(x0,y0,r+1);p.push(...a,...d,...c,...a,...c,...b);}};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(A[ix(x,y)]){if(y+1>=H||!A[ix(x,y+1)])kn(x,y+1,x+1,y+1);if(x+1>=W||!A[ix(x+1,y)])kn(x+1,y+1,x+1,y);if(x<1||!A[ix(x-1,y)])kn(x,y,x,y+1);/* arka kenar kameraya görünmez */}
  const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return q;}
 function plan(z){const M=z.kay972|0/* 972: şehir devin altından akar, M sütunda bir başa sarar */,mo=i=>M?((i%M)+M)%M:i,W=z.W,H=z.H,sd=(z.seed|0)%9973,Q=9.6,L=S.L=[],K=S.K=[],T=new Map();
  for(let j=-7;j<H/Q+3;j++)for(let i=-6;i<W/Q+6+M;i++){const I=mo(i),a=hx(I+sd,j*3+sd);if(a<.2)continue;const b=hx(I*5+sd,j+7),kat=b<.2,x=(i+.5)*Q+(hx(I,j+sd)-.5)*3.2,y=(j+.5)*Q+(hx(I+sd,j)-.5)*3.2,h=-(kat?11.5:10.4)-hx(I+3,j+sd)*8;
   const o={x,z:y,h,t:kat?1:0,s:kat?.95+b:.8+hx(I+1,j)*.55,r:kat?(b*40|0)%2*Math.PI/2:0,k:hx(I,j)*7,w:.2+hx(j,I+2)*.32};L.push(o);T.set(i+','+j,o);}
  for(const [k,o] of T){const [i,j]=k.split(',').map(Number);for(const [a,b] of [[1,0],[0,1]]){const q=T.get((i+a)+','+(j+b));if(!q||hx(mo(i)*9+a,j*7+sd)<.5)continue;const dx=q.x-o.x,dz=q.z-o.z;K.push({x:(o.x+q.x)/2,z:(o.z+q.z)/2,h:Math.min(o.h,q.h)-2.4-hx(mo(i),j*2)*2.5,l:Math.hypot(dx,dz),r:Math.atan2(-dz,dx),k:hx(mo(i),j)*7});}}}
 function kur(z){malz();S.z=z;S.px=1e9;const g=S.g=new THREE.Group();g.name='ucurum692';g.userData.terFixed285=1;
  const pr=CEHRE678.profil(z),t=TON[Object.keys(CEHRE678.PR).find(k=>CEHRE678.PR[k]===pr)]||TON.mahzen;U.sis.value.setRGB(...t[0]);U.tas.value.setRGB(...t[1]);U.pen.value.setRGB(...t[2]);
  const ek=o=>{o.frustumCulled=false;o.renderOrder=2;o.userData.keep12=1;o.userData.terFixed285=1;o.castShadow=o.receiveShadow=false;g.add(o);return o;};
  S.k=ek(new THREE.Mesh(kayaG(z),S.kaya));S.k.renderOrder=1;S.k.visible=!z.kay972;U.kx.value=0;plan(z);
  S.im=G.map((geo,i)=>{const q=geo.clone(),a=new THREE.InstancedBufferAttribute(new Float32Array(MAXK[i]*4),4);q.setAttribute('iv',a);const o=ek(new THREE.InstancedMesh(q,M,MAXK[i]));o.count=0;o.userData.iv=a;return o;});
  S.d=ek(new THREE.Mesh(new THREE.PlaneGeometry(190,150),S.dip));S.d.renderOrder=3;S.d.rotation.x=-Math.PI/2;z.group.add(g);
  /* eski örtüler */ort(z,false);}
 /* eski boşluk örtüleri: maske (vm14), 34'ün düzlemi (vd34), çukur dibi */
 function ort(z,v){for(const o of z.group.children){const u=o.userData;if(u.vm14||u.vd34||(u.terFixed285&&o.isMesh&&!o.isInstancedMesh&&o.position.y<-2&&o.geometry.type==='PlaneGeometry'))o.visible=v;}}/* yalnız dipteki düzlemler: 767'nin su, lav, korkuluk ve anıtları da aynı işareti taşır; hepsi gizlenince çift katlarda çukur boş, anıt görünmez kalıyordu */
 const m4=new THREE.Matrix4(),q4=new THREE.Quaternion(),v3=new THREE.Vector3(),s3=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0);
 function sec(){ort(Z,false);S.px=P.x;S.pz=P.z;const n=[0,0,0],lim=FGOV.lv>=3?.5:FGOV.lv>=2?.75:1,ko=(i,o,sx,sy)=>{if(n[i]>=MAXK[i]*lim)return;q4.setFromAxisAngle(Y,o.r);m4.compose(v3.set(o.x,o.h,o.z),q4,s3.set(sx,sy,sy));const k=n[i]++,I=S.im[i];I.setMatrixAt(k,m4);const a=I.userData.iv.array;a[k*4]=o.k;a[k*4+1]=i===2?0:o.w;a[k*4+2]=i===1?1:0;};
  const kx=Z.kay972?U.kx.value:0;S.kpx=kx;const ic=o=>{const dx=Math.abs(o.x-P.x-kx),dz=o.z-P.z,u=20-o.h-dz*.55;return dz<9&&dz>-52&&dx<u*.68+7;};
  /* yakından uzağa: sınır dolarsa ufuktakiler düşer */const sr=(a,b)=>b.z-a.z;for(const o of S.L.filter(ic).sort(sr))ko(o.t,o,o.s,o.s);for(const o of S.K.filter(ic).sort(sr))ko(2,o,o.l,1);
  S.im.forEach((I,i)=>{I.count=n[i];I.instanceMatrix.needsUpdate=true;I.userData.iv.needsUpdate=true;});S.n=n[0]+n[1]+n[2];S.d.position.set(P.x+kx,-29,P.z-30);}
 const uy=z=>z&&z.kind==='dungeon'&&z.W&&z.grid&&!z.world&&z.group&&(z.kay972||z.floor%2===0||!kor832(z));
 /* 832'nin kor denizi açıksa tek katlar onun, çift katlar şehrin */const kor832=z=>typeof UCR832!=='undefined'&&SB830.acik(832)&&SB830.on()&&SB830.zindan(z);
 {const _b=buildTiles;buildTiles=function(z){const r=_b.apply(this,arguments);if(on()&&uy(z))z.hh671=1;/* 671'in taslağı kurulmasın */return r;};}
 XTICK.push(dt=>{if(!uy(Z)||!on()||S.err)return;
  try{if(S.z!==Z)kur(Z);U.t.value+=dt;if(U.t.value>3000)U.t.value=0;const c=FGOV.lv;if(Z.kay972)S.g.position.x=-U.kx.value;if(S.lv!==c||Math.abs(P.x-S.px)+Math.abs(P.z-S.pz)>5||Z.kay972&&Math.abs(U.kx.value-S.kpx)>5){S.lv=c;sec();}
  }catch(e){S.err=1;console.warn('c692',e);if(S.g)S.g.visible=false;ort(Z,true);}});
 return {S,U,on,GL,sehir:z=>!!(on()&&!S.err&&uy(z)),orgu:()=>[kule(),katedral(),kopru()]};
})();
