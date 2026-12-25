/* 832 · Uçurum: mahzen boşlukta asılı durur. Duvarların dışı aşağı iner, kırık kayaya dönüşür; dipte bölgenin rengiyle akan kor/su/kül denizi,
   arada sis katmanı, karanlıktan yükselen dev sütunlar, yarım köprüler ve duvarlardan karanlığa inen zincirler. Kamera yürüdükçe katmanlar gerçek derinlikle kayar.
   Eski düz boşluk örtüsü (vmask14) gizlenir. Çizim: etek 1–4 parça, dip 1, sis 1, sütun 1, zincir 1, kıvılcım 1. Yeni ışık yok; LOW'da kurulmaz. Kapatma: ?d832=0 */
const UCR832=(()=>{
 const AK=SB830.acik(832),{mat}=SB830,DIP=-15,VS='varying vec3 w;varying vec2 g;uniform vec2 boy;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}';
 const U={t:SB830.zaman,n:{value:null},dip:{value:new THREE.Color()},koyu:{value:new THREE.Color()},sis:{value:new THREE.Color()},kiv:{value:new THREE.Color()},pl:{value:new THREE.Vector2()},gz:{value:new THREE.Vector4(0,0,0,0)},boy:{value:new THREE.Vector2(1,1)},tq:{value:0}};/* tq: 1086 turkuaz anı */
 let mDip=null,mSis=null,mKiv=null,mKaya=null,mKayaV=null,etekG=null,sutunG=null,kopruG=null,halkaG=null,tasM=null,demirM=null;
 function malzeme(){if(mDip)return;U.n.value=SB830.gurultu();
  /* dip: üç hızda akan sırt gürültüsü; koyu kabuk arasında kor damarları. gz: dipteki devin gözü (839) */
  mDip=new THREE.ShaderMaterial({uniforms:U,depthWrite:true,fog:false,vertexShader:VS,fragmentShader:`uniform sampler2D n;uniform float t;uniform vec3 dip,koyu,sis;uniform float tq;uniform vec2 pl;varying vec3 w;
#define DIP mix(dip,vec3(.03,.62,.50),tq)
   void main(){vec2 q=w.xz;float a=texture2D(n,q*.011+vec2(t*.0016,-t*.0011)).r;vec2 k=q+vec2(a,texture2D(n,q*.013-t*.001).g)*7.;
    float r=texture2D(n,k*.021+vec2(-t*.0032,t*.0021)).b,r2=texture2D(n,k*.058+vec2(t*.005,t*.003)).b;
    float d=pow(clamp(r*1.06,0.,1.),7.)*1.25+pow(clamp(r2,0.,1.),9.)*.55*smoothstep(.25,.75,a);
    float nab=.8+.2*sin(t*.5+a*9.);float alan=smoothstep(.22,.72,a);
    vec3 c=koyu*(.8+1.1*a)+DIP*d*nab*(.22+1.15*alan)+DIP*alan*alan*(.030+.05*tq);c+=mix(vec3(1.,.72,.36),vec3(.3,1.,.85),tq)*pow(d*alan,2.)*.45;
    float u=length(q-pl);c*=mix(1.,.4,smoothstep(20.,50.,u));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`});
  SB830.boya(mDip);mSis=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,fog:false,vertexShader:VS,fragmentShader:`uniform sampler2D n;uniform float t;uniform vec3 dip,sis;uniform float tq;uniform vec2 pl;varying vec3 w;
   void main(){vec2 q=w.xz;float a=texture2D(n,q*.017+vec2(t*.0045,t*.002)).r,b=texture2D(n,q*.041+vec2(-t*.006,t*.0035)).g;float d=smoothstep(.42,.95,a*.7+b*.45);
    float u=length(q-pl);d*=1.-smoothstep(20.,44.,u);vec3 c=mix(sis*1.5,mix(dip*.12,vec3(.01,.16,.13),tq),smoothstep(.45,1.,a)*.6);gl_FragColor=vec4(c,d*.6);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`});
  /* kaya, sütun, kemer, zincir: tek ucuz gölgelendirici. Dipten kor, üstten soğuk hava, oyuncunun meşalesi yakınsa sıcak kenar; ışık döngüsü ve doku bombalama yok */
  mKaya=SB830.boya(new THREE.ShaderMaterial({uniforms:U,fog:false,vertexShader:`varying vec3 w,k,c;void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;k=mat3(modelMatrix)*mat3(instanceMatrix)*normal;c=vec3(1.);
#ifdef USE_COLOR
 c*=color;
#endif
#ifdef USE_INSTANCING_COLOR
 c*=instanceColor;
#endif
 gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`uniform sampler2D n;uniform vec3 dip,sis;uniform vec4 gz;varying vec3 w,k,c;
   void main(){vec3 N=normalize(k);vec2 q=abs(N.y)>.6?w.xz:vec2(w.x+w.z,w.y*1.3);vec4 a=texture2D(n,q*.105),b=texture2D(n,q*.43);float dz=smoothstep(.0,.16,abs(fract(w.y*.85+a.r*.55)-.5));vec3 t=c*vec3(.205,.182,.162)*(.35+.6*a.g+.55*b.r)*(.45+.55*dz)*(1.-.5*smoothstep(.72,.98,b.b));
    float h=clamp(-w.y/13.,0.,1.),alt=.5-.5*N.y;vec3 l=dip*(alt*(.08+.95*h)+.06*h)+vec3(.085,.105,.145)*(.35+.65*(1.-h))*(.55+.45*N.y+.25*N.z);
    vec3 d=vec3(gz.x,1.6,gz.y)-w;float m=dot(d,d);l+=vec3(1.,.68,.44)*(max(0.,dot(N,normalize(d)))+.10)*.8/(1.+m*.10);vec3 o=t*l*1.55;o=mix(o,sis*.8+dip*.05,smoothstep(.5,1.1,h)*.7);gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`}));
  /* kıvılcım: konum köşe gölgelendiricisinde; dipten yükselir, zeminin altındayken taş örter */
  mKiv=new THREE.ShaderMaterial({uniforms:Object.assign({o:PA.mat.uniforms.scale},U),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`attribute vec4 a;uniform float t,o;uniform vec2 pl;varying float v;
   void main(){float h=fract(a.y+t*(.018+.03*a.w));vec3 p=vec3(0.);p.xz=mod(a.xz*44.-pl+vec2(sin(t*.4+a.w*40.),cos(t*.31+a.w*23.))*1.4*h,44.)-22.+pl;p.y=mix(-13.,4.2,h);
    v=smoothstep(0.,.12,h)*(1.-smoothstep(.72,1.,h))*(.55+.45*sin(t*(5.+a.w*7.)+a.w*50.));vec4 m=viewMatrix*vec4(p,1.);gl_PointSize=(.022+.034*a.w*a.w)*o/-m.z;gl_Position=projectionMatrix*m;}`,
   fragmentShader:'uniform vec3 kiv;varying float v;void main(){float r=length(gl_PointCoord-.5)*2.;float c=pow(max(0.,1.-r),1.6)*v;if(c<.02)discard;gl_FragColor=vec4(mix(kiv,vec3(1.,.9,.7),c*.5),c);}'});}
 /* asılı kaya eteği: üstü hücre kadar, altı daralan ve kırılan taş (üç kat halka) */
 function etekGeo(){if(etekG)return etekG;const r=SB830.rasgele(831),K=[[0,1,0],[-.18,1.05,.03],[-.42,1.02,.09],[-.68,.88,.16],[-.88,.62,.24],[-1,.26,.12]],B=10,V=[],I=[];
  K.forEach(([y,s,j])=>{for(let i=0;i<B;i++){const a=(i+.5)/B*Math.PI*2,q=Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),kr=s*.5/(y>-.2?q:Math.pow(q,.4))+(r()-.5)*j*1.2;V.push(Math.cos(a)*kr,y+(y<0&&y>-1?(r()-.5)*j*.7:0),Math.sin(a)*kr);}});
  for(let k=0;k<K.length-1;k++)for(let i=0;i<B;i++){const a=k*B+i,b=k*B+(i+1)%B,c=a+B,d=b+B;I.push(a,b,c,b,d,c);}
  let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setIndex(I);g=g.toNonIndexed();g.computeVertexNormals();g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));g.computeBoundingSphere();return etekG=g;}
 const kaya=()=>{malzeme();return mKaya;};
 /* dev sütun: kaide, yivli gövde, başlık, kırık tepe */
 function sutunGeo(){if(sutunG)return sutunG;const Y=new SB830.Yigin(),c=new THREE.CylinderGeometry(1,1,1,8,1),b=new THREE.BoxGeometry(1,1,1),T=0xffffff,D=0xb8b0a8;
  Y.ekle(b,mat(0,-.02,0,1.9,.5,1.9),D);Y.ekle(b,mat(0,-.45,0,1.6,.4,1.6),T);Y.ekle(c,mat(0,-.8,0,.92,.35,.92),D);Y.ekle(c,mat(0,-6.9,0,.7,12,.7),T);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;Y.ekle(b,mat(Math.cos(a)*.62,-6.9,Math.sin(a)*.62,.34,12,.34,0,-a,0),D);}
  for(const y of[-3.4,-6.6,-10])Y.ekle(c,mat(0,y,0,.86,.28,.86),D);return sutunG=Y.geo();}
 function kopruGeo(){if(kopruG)return kopruG;const Y=new SB830.Yigin(),b=new THREE.BoxGeometry(1,1,1),r=SB830.rasgele(77);
  /* sivri kemer: 9 taş; sağ yarının ucu kopuk */
  for(let i=0;i<13;i++){const k=i/12,x=(k-.5),h=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(x)*2,1.7)))*.34;if(i===8||i===9)continue;Y.ekle(b,mat(x,h-.36,0,.09,.13+r()*.03,1,0,0,-Math.sign(x)*Math.pow(Math.abs(x)*2,1.2)*.75),i%2?0xffffff:0xcac2ba);if(i<8||i>10)Y.ekle(b,mat(x,.03,0,.087,.075,1.1+r()*.1),0xd8d0c6);}
  return kopruG=Y.geo();}
 function halkaGeo(){if(halkaG)return halkaG;const Y=new SB830.Yigin(),t=new THREE.TorusGeometry(.17,.05,4,8);for(let i=0;i<4;i++)Y.ekle(t,mat(0,-i*.25-.125,0,.72,1.05,1,0,i%2?Math.PI/2:0,0),0xffffff);return halkaG=Y.geo();}
 function kur(z){if(!AK||!SB830.on()||LOW||!SB830.zindan(z)||z.uc832)return;
  /* çift katlarda aşağıda 692'nin gotik şehri var: uçuruma atma ve ışık rengi aynı, kor denizi kurulmaz */if(typeof UCURUM692!=='undefined'&&UCURUM692.sehir(z)){z.uc832=new THREE.Color(SB830.pal(z).dip);z.sehir692=1;return;}malzeme();
  const W=z.W,H=z.H,g=z.grid,p=SB830.pal(z),r=SB830.rasgele((z.seed||z.id||1)*31+7),M=actMats(z.act);z.uc832=new THREE.Color(p.dip);
  for(const o of z.group.children)if(o.userData.vm14)o.visible=false;
  const ac=(x,y)=>{const c=x<0||y<0||x>=W||y>=H?1:g[y*W+x];return c===0||c===2;},yakin=(x,y,n)=>{for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)if(ac(x+a,y+b))return true;return false;};
  const E=[],kenar=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(ac(x,y)||!yakin(x,y,1))continue;if(!yakin(x-1,y,1)||!yakin(x+1,y,1)||!yakin(x,y-1,1)||!yakin(x,y+1,1)){E.push([x,y]);if(!ac(x,y+1)&&!yakin(x,y+1,1))kenar.push([x,y]);}}
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),v=new THREE.Vector3(),c=new THREE.Color(),up=new THREE.Vector3(0,1,0);
  if(E.length){const im=new THREE.InstancedMesh(etekGeo(),mKaya,E.length);im.name='etek832';im.renderOrder=40;im.userData.fine12=1;E.forEach(([x,y],i)=>{const h=3.4+Math.pow(hash2(x>>2,y>>2,z.id+3),1.5)*5.5+hash2(x>>1,y>>1,z.id+5)*2.6+r()*.9;v.set(x+.5,.02,y+.5);q.setFromAxisAngle(up,(r()*4|0)*Math.PI/2);s.set(1.08+r()*.16,h,1.08+r()*.16);m4.compose(v,q,s);im.setMatrixAt(i,m4);const b=.42+r()*.2;c.setRGB(b,b*.97,b*.95);im.setColorAt(i,c);});z.group.add(im);}
  const zemin=(m,y,ad,ro)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(W+90,H+90),m);o.name=ad;o.rotation.x=-Math.PI/2;o.position.set(W/2,y,H/2);o.matrixAutoUpdate=false;o.updateMatrix();o.renderOrder=ro;z.group.add(o);return o;};
  /* 767'nin yıldızlı diyarında kendi göğü kalır */const gok=z.ds767&&z.ds767.D&&z.ds767.D.c==='s';if(gok)z.gok832=1;else{zemin(mDip,DIP,'dip832',60);/* saydamsızların en sonunda: zeminin örttüğü yerde gölgelendirici hiç çalışmaz */zemin(mSis,-6.2,'sis832',1);}
  /* sütunlar ve kemerler: açık alana en az 3 hücre uzak boşlukta */
  if(!tasM){tasM=mKaya.clone();tasM.uniforms=U;tasM.vertexColors=true;SB830.boya(tasM);demirM=tasM;}
  const bos=[];for(let y=-6;y<H+6;y+=2)for(let x=-6;x<W+6;x+=2)if(!yakin(x,y,3))bos.push([x+r(),y+r()]);
  const SU=[],KO=[];for(let t=0;t<bos.length*2&&SU.length<46;t++){const b=bos[Math.floor(r()*bos.length)];if(SU.some(o=>Math.hypot(o[0]-b[0],o[1]-b[1])<5.2))continue;SU.push([b[0],b[1],-1.1-r()*6.2,.85+r()*.75]);}
  for(let i=0;i<SU.length&&KO.length<14;i++)for(let j=i+1;j<SU.length;j++){const a=SU[i],b=SU[j],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<11&&d>5&&Math.abs(a[2]-b[2])<1.8&&r()<.55){let ok=true;for(let k=.2;k<.9;k+=.2)if(yakin(Math.floor(lerp(a[0],b[0],k)),Math.floor(lerp(a[1],b[1],k)),1))ok=false;if(ok){KO.push([a,b,d]);break;}}}
  const inst=(geo,m,n,ad)=>{const im=new THREE.InstancedMesh(geo,m,Math.max(1,n));im.name=ad;im.count=n;im.renderOrder=41;im.userData.fine12=1;z.group.add(im);return im;};
  if(SU.length){const im=inst(sutunGeo(),tasM,SU.length,'sutun832');SU.forEach(([x,y,h,k],i)=>{v.set(x,h,y);q.setFromEuler(new THREE.Euler((r()-.5)*.09,r()*3,(r()-.5)*.09));s.set(k,1.1,k);m4.compose(v,q,s);im.setMatrixAt(i,m4);const b=.7+r()*.4;c.setRGB(b,b,b);im.setColorAt(i,c);});}
  if(KO.length){const im=inst(kopruGeo(),tasM,KO.length,'kemer832');KO.forEach(([a,b,d],i)=>{v.set((a[0]+b[0])/2,Math.min(a[2],b[2])-.1,(a[1]+b[1])/2);q.setFromAxisAngle(up,-Math.atan2(b[1]-a[1],b[0]-a[0]));s.set(d,4.2,1.1);m4.compose(v,q,s);im.setMatrixAt(i,m4);c.setRGB(.85,.85,.85);im.setColorAt(i,c);});}
  /* zincirler: kuzey ve yan dış duvarlardan karanlığa iner */
  const ZN=[];for(const[x,y]of E){if(ZN.length>=26)break;if(hash2(x,y,z.id+9)<.045){const dx=!yakin(x-1,y,1)?-1:!yakin(x+1,y,1)?1:0,dy=!yakin(x,y-1,1)?-1:!yakin(x,y+1,1)?1:0;ZN.push([x+.5+dx*.62,y+.5+(dx?0:dy*.62),.55+r()*.5,8+(r()*6|0)]);}}
  if(ZN.length){let n=0;ZN.forEach(o=>n+=o[3]);const im=inst(halkaGeo(),demirM,n,'zincir832');let k=0;ZN.forEach(([x,y,h,l])=>{const e=(r()-.5)*.09,f=(r()-.5)*.09;for(let j=0;j<l;j++){v.set(x+e*j,h-j,y+f*j);q.setFromEuler(new THREE.Euler(f,r()*.3,-e));s.set(1,1,1);m4.compose(v,q,s);im.setMatrixAt(k,m4);const b=1-j/l*.35;c.setRGB(b,b,b);im.setColorAt(k++,c);}});}
  const n=MOBILE?110:200,a=new Float32Array(n*4);for(let i=0;i<n*4;i++)a[i]=r();const kg=new THREE.BufferGeometry();kg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));kg.setAttribute('a',new THREE.BufferAttribute(a,4));
  const kp=new THREE.Points(kg,mKiv);kp.name='kivilcim832';kp.frustumCulled=false;kp.renderOrder=4;z.group.add(kp);}
 function renk(z){const p=SB830.pal(z);U.dip.value.setHex(p.dip);U.koyu.value.setHex(p.koyu).convertSRGBToLinear().multiplyScalar(1.5);U.sis.value.setHex(p.sis).convertSRGBToLinear().multiplyScalar(1.7);U.kiv.value.setHex(p.kiv);}
 if(AK){const _bt=buildTiles;buildTiles=function(z){const x=_bt.apply(this,arguments);try{kur(z);}catch(e){console.warn('832',e);}return x;};
  const _sz=switchZone;switchZone=function(z){const x=_sz.apply(this,arguments);try{if(z&&z.uc832)renk(z);}catch(e){console.warn('832',e);}return x;};
  /* 34'ün y −2,4 düzlemi ve 671'in çizgi sütunları uçurumun üstünü örter: ilk saniyelerde sonradan eklenirler, bulununca gizlenir */
  let tz=null,tn=0,tt=0;XTICK.push(dt=>{if(!Z||!Z.uc832)return;U.pl.value.set(cam.x,cam.z);U.gz.value.set(P.x,P.z,0,0);if(tz!==Z){tz=Z;tn=14;tt=0;}if(tn>0&&(tt-=dt)<=0){tt=.25;tn--;for(const o of Z.group.children)if(o.visible&&(o.userData.vd34||o.userData.vm14||o.userData.terFixed285&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.position.y<-2&&!Z.gok832&&!(Z.ds767&&o.material.blending===THREE.AdditiveBlending)||o.name==='bosluk671'))o.visible=false;}});}
 return{U,DIP,kur,etek:etekGeo,kaya};
})();
