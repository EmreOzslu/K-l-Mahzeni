/* 834 · Mahzen mimarisi: boşluğa bakan kuzey ve yan duvarlar 5 metrelik gotik cepheye döner. Payanda, sivri kemerli kurşunlu cam, kör nişte kukuletalı nöbetçi, uzun duvarda gül pencere, kırık tepe.
   Camdan içeri renkli ışık huzmesi iner, desenini yere düşürür. Serbest sütunlar kaide, demet gövde ve başlık alır. Yalnız kameranın arkasını görmediği yönlere kurulur, oynanışı ve görüşü örtmez.
   Çizim: cephe 3, payanda 1, cam 1, huzme 1, sütun 1 (hepsi örnekli). Yeni ışık yok. LOW'da kurulmaz. Kapatma: ?d834=0 */
const MIM834=(()=>{
 const AK=SB830.acik(834),{mat}=SB830,G={};let mC=null,mH=null;
 const kemer=(p,w,a,b,c)=>{p.moveTo(-w,a);p.lineTo(w,a);p.lineTo(w,b);p.quadraticCurveTo(w*.96,b+(c-b)*.62,0,c);p.quadraticCurveTo(-w*.96,b+(c-b)*.62,-w,b);p.closePath();return p;};
 const kutu=new THREE.BoxGeometry(1,1,1),sil=new THREE.CylinderGeometry(1,1,1,8,1),kon=new THREE.ConeGeometry(1,1,4),kure=new THREE.SphereGeometry(1,8,6);
 const eks=(sh,d,seg)=>new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:seg||5});
 function tepe(sh,k,y){/* kırık üst kenar */const r=SB830.rasgele(41+k);sh.moveTo(-1.5,0);sh.lineTo(1.5,0);if(!k){sh.lineTo(1.5,y);sh.lineTo(-1.5,y);}else{const N=9;for(let i=0;i<=N;i++){const x=1.5-3*i/N,h=y-(k===2?1.5:.55)*Math.pow(Math.sin(i/N*3.1),1.4)*(.75+.5*r())-(i%2)*.16;sh.lineTo(x,h);}}sh.closePath();return sh;}
 function geo(){if(G.p)return G;const W=0xffffff,D=0xbfb6ac,K=0x8d857c;
  const cerceve=()=>{const s=kemer(new THREE.Shape(),1.02,1.28,3.1,4.62);s.holes.push(kemer(new THREE.Path(),.8,1.5,3.1,4.36));return eks(s,.2);};
  const cephe=(k,delik)=>{const Y=new SB830.Yigin(),s=tepe(new THREE.Shape(),k,5);if(delik)s.holes.push(kemer(new THREE.Path(),.8,1.5,3.1,4.36));Y.ekle(eks(s,.42),mat(0,0,-.42,1,1,1),W);
   Y.ekle(cerceve(),mat(0,0,0,1,1,1),D);Y.ekle(kutu,mat(0,1.36,.14,2.2,.16,.5),D);Y.ekle(kutu,mat(0,1.2,.08,1.9,.18,.34),K);
   for(const x of[-1.12,1.12]){Y.ekle(sil,mat(x,2.2,.12,.075,1.8,.075),D);Y.ekle(kutu,mat(x,3.16,.12,.24,.14,.24),D);}
   if(k!==2){Y.ekle(kutu,mat(0,5.02-(k?.45:0),.06,k?1:3,.2,.72),D);if(!k)for(let i=0;i<5;i++)Y.ekle(kutu,mat(-1.2+i*.6,4.82,.1,.22,.2,.4),K);}
   if(delik){Y.ekle(kutu,mat(0,2.75,-.16,.09,2.9,.12),K);Y.ekle(kutu,mat(0,3.1,-.16,1.6,.08,.12),K);Y.ekle(new THREE.TorusGeometry(.33,.05,4,10),mat(0,3.62,-.14,1,1,1),K);}
   return Y;};
  G.pen=cephe(0,1).geo();
  {/* kırık bölme: pencere yerinden kopmuş, tepesi yıkık; ardı boşluk */const s=new THREE.Shape([[-1.5,0],[1.5,0],[1.5,4.3],[1.32,4.12],[1.2,4.36],[1.02,3.7],[.86,3.62],[.8,3.05],[.8,1.62],[.42,1.5],[.2,1.66],[-.3,1.44],[-.62,1.6],[-.8,1.5],[-.8,2.5],[-.95,2.62],[-1.02,3.05],[-1.24,3.1],[-1.36,3.5],[-1.5,3.42]].map(a=>new THREE.Vector2(...a))),Y=new SB830.Yigin();
   Y.ekle(eks(s,.42),mat(0,0,-.42,1,1,1),W);Y.ekle(kutu,mat(-.2,1.3,.14,1.5,.2,.5,0,0,.05),D);Y.ekle(sil,mat(1.12,2.1,.12,.075,1.6,.075),D);Y.ekle(sil,mat(-1.12,1.75,.12,.075,.9,.075),D);
   for(const[x,y,z,b,a]of[[-.5,1.52,.3,.3,.4],[.35,1.5,.36,.22,1.1],[.95,1.46,.42,.26,.2],[-1.1,1.5,.4,.34,.9]])Y.ekle(kutu,mat(x,y,z,b,b*.7,b*.9,a,a*2,a*.6),K);G.kir=Y.geo();}
  {const Y=cephe(1,0);/* kör niş: kukuletalı nöbetçi, elleri kılıç kabzasında */
   Y.ekle(kutu,mat(0,2.8,.012,1.5,2.6,.02),0x2a2622);Y.ekle(kutu,mat(0,1.5,.2,1.1,.22,.42),K);
   Y.ekle(new THREE.CylinderGeometry(.24,.46,1.75,7),mat(0,2.45,.2,1,1,.7),D);Y.ekle(kure,mat(0,3.18,.2,.36,.22,.24),D);Y.ekle(new THREE.ConeGeometry(.27,.62,7),mat(0,3.62,.17,1,1,1,-.12),W);Y.ekle(kure,mat(0,3.44,.27,.13,.17,.12),0x14100e);
   for(const x of[-1,1])Y.ekle(sil,mat(x*.2,2.95,.36,.075,.62,.075,.2,0,x*.55),D);Y.ekle(kutu,mat(0,2.2,.46,.07,1.4,.04),K);Y.ekle(kutu,mat(0,2.86,.46,.36,.06,.07),K);G.nis=Y.geo();}
  {const Y=new SB830.Yigin();/* payanda: kaide, gövde, iki basamak, sivri külah */
   Y.ekle(kutu,mat(0,.2,.08,.86,.5,1.02),D);Y.ekle(kutu,mat(0,1.7,.02,.6,2.8,.84),W);Y.ekle(kutu,mat(0,3.1,.02,.74,.16,.98),D);Y.ekle(kutu,mat(0,4.2,-.05,.5,2.1,.66),W);Y.ekle(kutu,mat(0,5.3,-.05,.66,.18,.82),D);
   Y.ekle(kon,mat(0,5.86,-.05,.44,1,.52,0,Math.PI/4,0),W);for(const x of[-1,1])Y.ekle(sil,mat(x*.26,1.75,.44,.06,2.7,.06),D);G.pay=Y.geo();}
  {const Y=new SB830.Yigin();/* demet sütun: 2,6 m'lik eski gövdenin çevresi */
   Y.ekle(kutu,mat(0,.14,0,1.12,.34,1.12),D);Y.ekle(kutu,mat(0,.38,0,.98,.14,.98),W);for(const a of[0,1,2,3]){const x=a&1?.4:-.4,z=a&2?.4:-.4;Y.ekle(sil,mat(x,1.4,z,.13,2,.13),W);Y.ekle(sil,mat(x,2.36,z,.18,.12,.18),D);}
   Y.ekle(kutu,mat(0,2.5,0,1.08,.2,1.08),D);Y.ekle(kutu,mat(0,2.68,0,1.26,.18,1.26),W);G.sut=Y.geo();}
  {const s=kemer(new THREE.Shape(),.8,1.5,3.1,4.36);G.cam=new THREE.ShapeGeometry(s,5);G.p=1;}
  /* huzme: üstü pencerede, altı yerde biten iki eğik yüz + yerdeki desen. y=0 cam düzlemi değil yer; uv.x yatay, uv.y derinlik, uv2 hangi yüz */
  {const P=[],U=[],Q=(a,b,c,d,k)=>{for(const[v,u]of[[a,[0,0]],[b,[1,0]],[c,[1,1]],[a,[0,0]],[c,[1,1]],[d,[0,1]]]){P.push(...v);U.push(u[0],u[1],k);}};
   Q([-.78,4.1,.1],[.78,4.1,.1],[1.25,.05,4.4],[-1.25,.05,4.4],0);Q([-.8,1.7,.1],[.8,1.7,.1],[1.12,.05,1.9],[-1.12,.05,1.9],0);Q([-1.02,.07,1.15],[1.02,.07,1.15],[1.32,.07,4.9],[-1.32,.07,4.9],1);
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('q',new THREE.Float32BufferAttribute(U,3));G.huz=g;}
  return G;}
 const RENK='vec3 camRenk(vec2 h,float s){float k=fract(sin(dot(h,vec2(12.98,78.2))+s*7.3)*43758.5);vec3 c=mix(vec3(1.,.42,.10),vec3(1.,.70,.26),step(.42,k));c=mix(c,vec3(.80,.09,.05),step(.66,k));c=mix(c,vec3(.10,.72,.62),step(.86,k));return c;}';
 function malz(){if(mC)return;const u={t:SB830.zaman,n:{value:SB830.gurultu()}};
  mC=new THREE.ShaderMaterial({uniforms:u,side:THREE.DoubleSide,vertexShader:'attribute float s;varying vec2 v;varying float r;void main(){v=position.xy;r=s;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}',
   fragmentShader:`uniform float t;uniform sampler2D n;varying vec2 v;varying float r;${RENK}
   void main(){vec2 p=v*vec2(1.,.8)*3.1;p=mat2(.707,.707,-.707,.707)*p;vec2 h=floor(p),f=fract(p);float d=min(min(f.x,1.-f.x),min(f.y,1.-f.y));float o=length(v-vec2(0.,3.62));
    vec3 c=camRenk(h,r);if(o<.30){c=mix(vec3(1.,.82,.45),vec3(.9,.12,.05),step(.16,o));d=min(d+.2,abs(o-.16)*3.);}
    float b=texture2D(n,v*.11+vec2(t*.013+r,-t*.02)).r,g=.42+.95*smoothstep(.2,.85,b);g*=.62+.38*smoothstep(1.4,3.6,v.y);float kir=texture2D(n,v*.37+r).g;g*=.55+.6*kir;
    c*=g*1.5;c=mix(vec3(.012,.01,.009),c,smoothstep(.035,.095,d));if(fract(sin(dot(h,vec2(41.3,17.7))+r*3.)*917.)<.07)c=vec3(.02,.013,.012);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`});
  SB830.boya(mC);mH=new THREE.ShaderMaterial({uniforms:{...u,dv:typeof UD1036==='undefined'?{value:1}:UD1036},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,vertexShader:'attribute float s;attribute vec3 q;varying vec3 v;varying vec3 w;varying float r;void main(){v=q;r=s;vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
   fragmentShader:`uniform float t,dv;uniform sampler2D n;varying vec3 v,w;varying float r;${RENK}
   void main(){float x=(v.x-.5)*2.,y=v.y,b=texture2D(n,vec2(t*.013+r,r*3.1-t*.02)).r;float g=.55+.75*b;
    if(v.z<.5){float to=texture2D(n,vec2(v.x*.55+r*3.,y*.16-t*.012)).r,iz=.5+.5*sin(x*9.+r*11.+to*3.);float a=(1.-smoothstep(.55,1.,abs(x)))*(1.-y)*(1.-y*.55)*(.35+.65*to)*(.6+.4*iz);gl_FragColor=vec4(vec3(1.,.56,.24)*a*g*.17,1.);}
    else{vec2 p=vec2(x*.8,1.5+y*2.9);float hw=.8*(1.-smoothstep(.52,1.02,y)*.9);if(abs(p.x)>hw+.06)discard;float ic=1.-smoothstep(hw-.10,hw+.05,abs(p.x));vec2 k=p*vec2(1.,.8)*3.1;k=mat2(.707,.707,-.707,.707)*k;vec2 h=floor(k),f=fract(k);float d=min(min(f.x,1.-f.x),min(f.y,1.-f.y));
     vec3 c=camRenk(h,r)*(.35+.65*smoothstep(.02,.2,d))*(1.-.75*(1.-smoothstep(.04,.10,abs(p.x))));gl_FragColor=vec4(c*ic*g*dv*smoothstep(0.,.06,y)*(.31-.16*y)*(.6+.5*texture2D(n,w.xz*.21).g),1.);}}`});}
 /* payanda duvarın dış yüzünde, uçurum tarafında: kaya gölgelendiricisinin ucuz hâli yeter */
 let mT=null;const tas=M=>{if(typeof UCR832==='undefined'||!SB830.acik(832))return M.wall;if(!mT){const k=UCR832.kaya();mT=k.clone();mT.uniforms=k.uniforms;mT.vertexColors=true;SB830.boya(mT);}return mT;};
 function kur(z){if(!AK||!SB830.on()||LOW||!SB830.zindan(z)||z.mim834)return;z.mim834=1;z.pen834=[];z.dolu834=new Set();geo();malz();
  const W=z.W,H=z.H,g=z.grid,r=SB830.rasgele((z.seed||z.id||1)*17+834),M=actMats(z.act);
  const h=(x,y)=>x<0||y<0||x>=W||y>=H?1:g[y*W+x],ac=(x,y)=>{const c=h(x,y);return c===0||c===2;};
  const YON=[[0,-1,0],[-1,0,Math.PI/2],[1,0,-Math.PI/2]],P={pen:[],kir:[],nis:[],pay:[],cam:[],huz:[],sut:[]};let cephe=0;
  const uygun=(x,y,dx,dy)=>{/* duvar hücresi, içi zemin, arkası en az 5 hücre boş */if(h(x,y)!==1||h(x-dx,y-dy)!==0||z.pil&&z.pil.has(y*W+x))return false;const tx=dy?1:0,ty=dx?1:0;/* yan cephe kameranın önüne düşmesin: kuzeyinde yürünen yer varsa kurulmaz */if(dx)for(let k=1;k<=7;k++)if(ac(x,y-k)||ac(x+dx,y-k))return false;for(let k=1;k<=(dy?6:4);k++)for(let j=-1;j<=1;j++)if(ac(x+dx*k+tx*j,y+dy*k+ty*j))return false;return true;};
  for(const[dx,dy,ry]of YON){const di=dy?W:H,cz=dy?H:W;for(let b=1;b<cz-1;b++){let a=0;while(a<di){const X=i=>dy?i:b,Y=i=>dy?b:i;if(!uygun(X(a),Y(a),dx,dy)){a++;continue;}let e=a;while(e<di&&uygun(X(e),Y(e),dx,dy))e++;const n=e-a;
    if(n>=3){const bay=Math.floor(n/3),kay=(n-bay*3)/2;for(let i=0;i<bay;i++){const m=a+kay+i*3+1.5,cx=dy?m:b+.5+dx*.02,cy=dy?b+.5+dy*.02:m;const t=r();
       const tur=bay===1?(t<.6?'pen':t<.85?'nis':'kir'):bay>2&&i===(bay>>1)?'pen':t<.44?'pen':t<.76?'nis':'kir';let der=0;const ix=Math.floor(cx),iy=Math.floor(cy);while(der<6&&h(ix-dx*(der+1),iy-dy*(der+1))===0&&h(ix-dx*(der+1)+(dy?1:0),iy-dy*(der+1)+(dx?1:0))===0)der++;
       const o=[cx,cy,ry,.97+r()*.1,r()*10];P[tur].push(o);cephe++;for(let q=0;q<3;q++)z.dolu834.add(dy?b*W+a+Math.floor(kay)+i*3+q:(a+Math.floor(kay)+i*3+q)*W+b);if(tur!=='nis'){z.pen834.push({x:cx,z:cy,dx,dz:dy,i:tur==='pen'?P.cam.length:-1,kirik:tur==='kir'?1:0});if(tur==='pen')P.cam.push(o);if(der>=3)P.huz.push([...o,Math.min(1,der/4.6)]);}
       if(i===0)P.pay.push([dy?a+kay:cx,dy?cy:a+kay,ry,1,0]);P.pay.push([dy?a+kay+i*3+3:cx,dy?cy:a+kay+i*3+3,ry,1,0]);}}
    a=e;}}}
  if(z.pil)for(const i of z.pil){const x=i%W,y=(i/W)|0;P.sut.push([x+.5,y+.5,0,1,0]);}
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),v=new THREE.Vector3(),up=new THREE.Vector3(0,1,0),c=new THREE.Color();
  const koy=(ad,L,ma,ek)=>{if(!L.length)return;let ge=G[ad];if(ek){ge=ge.clone();ge.setAttribute('s',new THREE.InstancedBufferAttribute(new Float32Array(L.map(o=>o[4])),1));}const im=new THREE.InstancedMesh(ge,ma,L.length);im.name=ad+'834';
   L.forEach((o,k)=>{q.setFromAxisAngle(up,o[2]);/* yerel +z odaya bakar; cephe duvar hücresinin arka yarısında */v.set(o[0],ad==='sut'?0:0,o[1]);s.set(1,ad==='pay'&&o[2]?.68:/* yan payanda kameraya yakın: külahı alçak */ad==='pay'||ad==='sut'?1:o[3],ad==='huz'?o[5]:1);if(ad==='cam'){const f=-.2;v.x+=Math.sin(o[2])*f;v.z+=Math.cos(o[2])*f;}m4.compose(v,q,s);im.setMatrixAt(k,m4);if(!ek){const b=ad==='sut'?.75+r()*.15:.62+r()*.16;c.setRGB(b,b*.97,b*.94);im.setColorAt(k,c);}});
   if(ek){im.frustumCulled=false;im.userData.keep12=1;im.renderOrder=ad==='huz'?3:0;im.instanceColor=null;}else im.userData.fine12=1;z.group.add(im);};
  /* duvar üstleri simsiyah kalmasın: örnek rengi açılır, oyulmuş taş tonu */
  if(z.kind==='dungeon')for(const o of z.group.children)if(o.isInstancedMesh&&o.material===M.cap&&o.instanceColor&&!o.userData.ka834){o.userData.ka834=1;const a=o.instanceColor.array;for(let i=0;i<a.length;i++)a[i]=Math.min(1.35,a[i]*2.1+.05);o.instanceColor.needsUpdate=true;}
  koy('pen',P.pen,M.wall);koy('kir',P.kir,M.wall);koy('nis',P.nis,M.wall);koy('pay',P.pay,tas(M));koy('sut',P.sut,M.wall);koy('cam',P.cam,mC,1);koy('huz',P.huz,mH,1);z.mim834={cephe,pen:P.cam.length,huz:P.huz.length,sut:P.sut.length};}
 if(AK){const _bt=buildTiles;buildTiles=function(z){const x=_bt.apply(this,arguments);try{kur(z);}catch(e){console.warn('834',e);}return x;};}
 return{kur};
})();
