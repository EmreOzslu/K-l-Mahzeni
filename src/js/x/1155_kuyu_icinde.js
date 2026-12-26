/* 1155 · Kuyunun içinde (Emre, 26 Ara: "bir kuyu içerisinde olduğumuzu, iniş yapacağımızı hissettiren, daha ferah")
   1) Kuyu duvarı : haritanın çevresinde aşağı daralan, basamaklı dev taş huni; üstünde kıvrılarak inen yol ve ocak ışıkları. Tek çizim.
   2) Gökyüzü ışığı: kata girdiğin yerde yukarıdaki kuyu ağzından düşen solgun ışık. 1. katta geniş, 50. katta iğne deliği kadar.
   3) İniş kuyusu  : inişin altında demir ızgaralı açık boşluk; duvarı, döner merdiveni ve alttaki katın ışığı görünür. Zemin delinmez:
      derinlik gölgelendiricide bakış ışınından hesaplanır, yürüme ve çarpışma değişmez.
   4) Ferahlık     : dar yerler biraz daha açılır (46'nın genişletme eşiği) ve duvar dibi süslerinin %40'ı konmaz (kırılabilirler kalır).
   Işık kaynağı, kare başı ayırma ve oynanış etkisi yok. LOW'da yalnız 4 çalışır. Kapatma: SET.kuyu1155=false ya da ?c1155=0 (yeni katta) */
const KUYU1155=(()=>{
 const AK=acik710(1155),on=()=>AK&&SET.kuyu1155!==false,S={z:null,g:null,err:null,n:0,sus:0},dus=h=>{S.err=S.err||String(h&&h.stack||h).slice(0,300);console.warn('c1155',h);};
 /* diyar başına: derinin sisi, taş, ocak */
 const TON={mahzen:[[.032,.017,.009],[.10,.075,.052],[1.2,.5,.15]],bahce:[[.04,.036,.017],[.07,.068,.046],[1,.56,.16]],buz:[[.046,.042,.038],[.085,.082,.076],[1.1,.6,.26]],kor:[[.07,.018,.006],[.085,.046,.032],[1.5,.36,.07]],bosluk:[[.047,.03,.036],[.075,.06,.07],[1.05,.45,.26]]};
 const U={t:{value:0},sis:{value:new THREE.Color()},tas:{value:new THREE.Color()},pen:{value:new THREE.Color()},alt:{value:new THREE.Color()},orta:{value:new THREE.Vector4()},R:{value:3.3},guc:{value:1}};
 const GL=`uniform float t,R,guc;uniform vec3 sis,tas,pen,alt;uniform vec4 orta;varying vec3 w;varying vec2 uv1;
  float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
  /* taş örgü: u boyunca, y yükseklik; .4..1 */
  float orgu(vec2 q){float s=floor(q.y);vec2 f=vec2(fract(q.x+mod(s,2.)*.5),fract(q.y));float d=min(min(f.x,1.-f.x)*1.6,min(f.y,1.-f.y));return (.45+.55*smoothstep(.02,.13,d))*(.68+.45*h1(vec2(floor(q.x+mod(s,2.)*.5),s)));}`;
 const VS=`varying vec3 w;varying vec2 uv1;void main(){uv1=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`;
 let M=null;
 function malz(){if(M)return;M={};
  M.huni=new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,side:THREE.DoubleSide,fragmentShader:GL+`void main(){vec3 N=normalize(cross(dFdx(w),dFdy(w)));if(N.y<0.)N=-N;vec2 d=w.xz-orta.xy;float a=atan(d.y/orta.w,d.x/orta.z),L=a*(orta.z+orta.w)*.5,dik=smoothstep(.75,.45,N.y);
    vec3 c=tas*(.30+.85*max(0.,dot(N,normalize(vec3(-.25,.6,.75)))));c*=.78;c*=mix(.55+.6*n1(w.xz*.8)*(.6+.4*n1(w.xz*3.1)),orgu(vec2(L*.68,w.y*1.75))*(.55+.75*n1(vec2(L*1.3,w.y*1.6))),dik)*(.6+.6*n1(vec2(L*.23,w.y*.4)));
    /* kemerler: dik yüzde koyu nişler, bazısında ocak */vec2 g=vec2(L*.17,0.),i=floor(g);float fx=(fract(g.x)-.5)*5.9,yy=uv1.y*4.-1.7,k=h1(i+floor(uv1.x+.5)),ke=smoothstep(.10,-.10,max(abs(fx)-.85,(yy>0.?length(vec2(fx,yy*1.2))-.85:-1.)))*dik*step(.12,uv1.y);
    c=mix(c,tas*.10,ke*.9);float oc=step(.66,k)*(.75+.25*sin(t*(2.+k*3.)+k*40.));c+=pen*oc*ke*exp(-(fx*fx+(yy+.6)*(yy+.6))*2.2)*.9;c+=pen*oc*dik*exp(-(fx*fx+(yy+.3)*(yy+.3))*.32)*.07;
    /* kıvrılarak inen yol */float s=fract(a*.31831*2.+w.y*.115),yol=smoothstep(.0,.03,s)*smoothstep(.13,.10,s)*dik;c=mix(c,tas*(.55+.5*step(.5,fract(L*.9))),yol*.8);c+=pen*yol*.05;
    float q=clamp((-w.y-1.)/25.,0.,1.),n=n1(w.xz*.07+vec2(t*.05,t*.03))*.6+n1(w.xz*.19-t*.05)*.4;q=clamp(q+(n-.5)*.3*smoothstep(.05,.4,q),0.,1.);c=mix(c,sis*(.8+n*.7),q*q*(3.-2.*q)*.86);gl_FragColor=vec4(c,1.);}`});
  /* iniş kuyusu: diskin her noktasından bakış ışını silindire yürütülür */
  M.inis=new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,transparent:true,depthWrite:false,fragmentShader:GL+`void main(){vec2 p=(uv1-.5)*2.;float r=length(p);if(r>1.)discard;p*=R*1.16;r*=1.16;p.y=-p.y;vec3 rd=normalize(w-cameraPosition);vec3 c;
    if(r>1.){float a=atan(p.y,p.x);c=tas*2.1*orgu(vec2(a*3.2,(r-1.)*6.2+.02))*(.8+.35*n1(p*4.));c*=smoothstep(1.,1.03,r);}
    else{float A=dot(rd.xz,rd.xz),B=dot(p,rd.xz),C=dot(p,p)-R*R,k=(-B+sqrt(max(0.,B*B-A*C)))/max(A,1e-4),y=rd.y*k,D=-7.5;
     if(y<D){vec2 q=p+rd.xz*(D/rd.y);float n=n1(q*1.6+t*.12);c=alt*(1.5+1.2*n)*(1.25-.45*length(q)/R);}
     else{vec2 q=p+rd.xz*k;float a=atan(q.y,q.x),e=exp((D-y)*.42),s=fract(a*.159155+y*.27),ba=step(s,.16);c=tas*orgu(vec2(a*2.6,y*1.5))*(.42*exp(y*.9)+.03);c+=alt*orgu(vec2(a*2.6,y*1.5))*e*1.25;
      /* döner merdiven: basamak üstü alttan ışık, altı gölge */float bs=.6+.4*step(.5,fract(a*5.1));c=mix(c,(tas*1.1*exp(y*.45)+alt*e*1.9+alt*.10)*bs,ba);c*=1.-.8*smoothstep(.16,.18,s)*smoothstep(.36,.18,s);}
     c=c*c*3.4/(1.+c*1.6);/* karşıtlık: üst karanlık, dip kor gibi */
     /* demir ızgara */vec2 g=abs(fract(p*.78+.5)-.5);float b=min(g.x,g.y);float iz=smoothstep(.075,.055,b);c=mix(c*smoothstep(.03,.10,b),vec3(.008,.007,.007),iz);c*=smoothstep(1.,.95,r)*.75+.25;}
    gl_FragColor=vec4(c,smoothstep(1.16,1.12,r)*guc);}`});
  M.gok=new THREE.ShaderMaterial({uniforms:U,vertexShader:`varying vec3 w,nr;varying vec2 uv1;void main(){uv1=uv;nr=normal;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fragmentShader:GL+`varying vec3 nr;void main(){vec2 bk=normalize(w.xz-cameraPosition.xz);float ke=abs(dot(normalize(nr.xz),bk));ke=ke*ke*ke;/* kenarda erir */float y=uv1.y,s=.5+.5*n1(vec2(uv1.x*26.,t*.05))*n1(vec2(uv1.x*9.+3.,t*.08));float f=smoothstep(1.,.45,y)*smoothstep(0.,.12,y);gl_FragColor=vec4(vec3(.62,.72,.86)*f*s*ke*.10*guc,1.);}`});
  M.leke=new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fragmentShader:GL+`void main(){vec2 p=(uv1-.5)*2.;float r=length(p)+(n1(p*3.+t*.04)-.5)*.10;float f=smoothstep(1.,.72,r);gl_FragColor=vec4(vec3(.62,.72,.86)*f*(.55+.45*n1(p*5.))*.17*guc,1.);}`});}
 /* huni kesiti: [haritanın kenarından uzaklık, yükseklik]; ikişer ikişer dik yüz + basamak */
 const KES=[[13,-1.4],[11,-6],[6.5,-6.3],[5,-11],[0,-11.4],[-2,-16.5],[-8,-17],[-11,-23],[-17,-23.5],[-22,-31]];
 function huniG(z){const N=88,p=[],u=[],cx=z.W/2,cz=z.H/2,rx=k=>Math.max(4,cx*1.06+k),rz=k=>Math.max(4,cz*1.06+k),nk=(j,i)=>{const a=i/N*Math.PI*2,q=KES[j],c=Math.cos(a),s=Math.sin(a),e=Math.pow(Math.pow(Math.abs(c),5)+Math.pow(Math.abs(s),5),-.2);/* yuvarlatılmış dikdörtgen: harita köşesi duvara girmez */return[cx+c*e*rx(q[0]),q[1],cz+s*e*rz(q[0])];};
  for(let j=0;j<KES.length-1;j++)for(let i=0;i<N;i++){const a=nk(j,i),b=nk(j,i+1),c=nk(j+1,i+1),d=nk(j+1,i);p.push(...a,...b,...c,...a,...c,...d);u.push(j,1,j,1,j,0,j,1,j,0,j,0);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));return g;}
 function kur(z){malz();S.z=z;const g=S.g=new THREE.Group();g.name='kuyu1155';const f=z.ff||z.floor||1,k=clamp((f-1)/49,0,1);
  let t=TON.mahzen;try{const pr=CEHRE678.profil(z);t=TON[Object.keys(CEHRE678.PR).find(q=>CEHRE678.PR[q]===pr)]||t;}catch(e){}
  U.sis.value.setRGB(...t[0]);U.tas.value.setRGB(...t[1]);U.pen.value.setRGB(...t[2]);U.alt.value.setRGB(...t[2]).multiplyScalar(.55);U.orta.value.set(z.W/2,z.H/2,z.W/2+6,z.H/2+6);U.guc.value=1;
  const ek=(geo,m,x,y,q,ro)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,q);o.renderOrder=ro;o.castShadow=o.receiveShadow=false;o.userData.keep12=1;o.userData.terFixed285=1;o.userData.own=1;g.add(o);return o;};
  g.userData.terFixed285=1;
  if(!z.kay972&&!z.lordArena){const h=ek(huniG(z),M.huni,0,0,0,1);h.frustumCulled=false;S.huni=h;}
  const yer=(x,q)=>{try{return typeof gY10==='function'?gY10(x,q)||0:0;}catch(e){return 0;}};
  const E=z.exitIt;if(E&&E.x!=null&&!z.boss){const o=ek(new THREE.PlaneGeometry(2,2),M.inis,E.x,yer(E.x,E.z)+.03,E.z,-1);o.rotation.x=-Math.PI/2;o.scale.setScalar(U.R.value*1.16);S.inis=o;}
  const s=z.start;if(s){const r=lerp(3.3,.55,Math.pow(k,.7)),y=yer(s.x,s.z);const l=ek(new THREE.PlaneGeometry(2,2),M.leke,s.x,y+.05,s.z,2);l.rotation.x=-Math.PI/2;l.scale.setScalar(r*1.15);const c=ek(new THREE.CylinderGeometry(r*.62,r,9,28,1,true),M.gok,s.x+.0,y+4.5,s.z,4);S.gok=c;S.r=r;}
  z.group.add(g);S.n++;}
 const uy=z=>z&&z.kind==='dungeon'&&z.W&&z.grid&&z.group&&!z.world&&!z.pvp&&!z.train&&!z.prolog10;
 if(AK){
  XTICK.push(dt=>{if(S.err||!uy(Z)||LOW||!on())return;try{if(S.z!==Z)kur(Z);U.t.value+=dt;if(U.t.value>3000)U.t.value=0;}catch(h){dus(h);if(S.g)S.g.visible=false;}});
  /* ---- ferahlık ---- */
  if(typeof GEN46!=='undefined'&&SET.kuyu1155!==false){GEN46.min=.25;GEN46.tgt=.31;}
  let D=null,n=0;const KAL={urn:1,barrel:1,crate:1};
  {const _p=propMesh;propMesh=function(kind,z,x,y){if(D&&D===z&&!KAL[kind]&&(n=(n+3)%10)<4){S.sus++;const g=new THREE.Group();g.position.set(x,0,y);g.visible=false;return g;}return _p.apply(this,arguments);};}
  {const _d=decorate;decorate=function(z){const e=D;if(on()&&z&&z.kind==='dungeon'&&!z.boss&&!z.hand557){D=z;n=(z.seed|0)%10;if(n<0)n+=10;}try{return _d.apply(this,arguments);}finally{D=e;}};}
 }
 return{AK,on,S,U,KES,huniG};
})();
