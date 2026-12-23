/* 837 · Kül Kuyusu: kaledeki pembe tabak yerine gerçek bir ağız. Taş örgü boğaz karanlığa iner, duvarına dolanan basamaklar ve fenerler derinliği söyler,
   dipte dönen kor göğü nefes alır, ağızdan ısı sütunu ve sarmal kıvılcım yükselir. Etkileşim ve panel aynı. Çizim: boğaz, dip, basamak, sütun, kıvılcım = 5. Kapatma: ?d837=0 */
const KUY837=(()=>{
 const AK=SB830.acik(837),{mat}=SB830;let R=null;const U={t:SB830.zaman,n:{value:null},gz:{value:new THREE.Vector4(0,0,0,0)}};
 const NEFES='float nefes(float t){return .62+.38*pow(.5+.5*sin(t*.55),2.);}';
 function kur(z){if(!AK||!SB830.on()||LOW||!z||!z.k21||!z.group||R&&R.z===z)return;const cx=K21.cx,cz=K21.cz,g=new THREE.Group();g.name='kuyu837';g.position.set(cx,0,cz);g.userData.k21=1;U.n.value=SB830.gurultu();
  const boy=44,sil=new THREE.CylinderGeometry(3.52,3.1,boy,40,1,true);sil.translate(0,-boy/2+.35,0);
  const bog=new THREE.Mesh(sil,new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,fog:false,vertexShader:'varying vec3 p;varying vec2 u;void main(){p=position;u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform float t;uniform sampler2D n;varying vec3 p;varying vec2 u;${NEFES}
   void main(){float d=-p.y;/* sıra yüksekliği aşağı indikçe büyür: göz derinliği uzun okur */
    float s=d/.62,sr=floor(s),x=u.x*26.+mod(sr,2.)*.5+fract(sin(sr*7.1)*43.)*.3;vec2 f=vec2(fract(x),fract(s));vec2 id=vec2(floor(x),sr);float k=fract(sin(dot(id,vec2(12.9,78.2)))*43758.5);
    float dz=min(min(f.x,1.-f.x)*1.7,min(f.y,1.-f.y));float tas=smoothstep(.02,.13,dz);float b=texture2D(n,vec2(u.x*5.,d*.13)).r,c=texture2D(n,vec2(u.x*17.,d*.51)).g;
    float ust=(1.-smoothstep(.0,.13,f.y))*tas;vec3 r=mix(vec3(.34,.30,.26),vec3(.22,.19,.17),k)*(.45+.75*b)*(.6+.6*c)*(.22+.78*tas)*.42+ust*.02;
    float isik=exp(-d*.30);/* ağızdan inen gün ışığı */float kor=exp(-max(0.,34.-d)*.115)*nefes(t-d*.03);
    float dal=smoothstep(.5,1.,texture2D(n,vec2(u.x*3.+.1*sin(t*.2),d*.035+t*.035)).r);
    vec3 o=r*vec3(1.,.88,.74)*(isik*.52+.022)+r*vec3(1.,.42,.14)*(kor*6.+dal*1.1*smoothstep(1.,9.,d))+vec3(1.,.30,.05)*(1.-tas)*pow(kor,1.4)*.8;
    /* kızgın çatlaklar: derinlerde */float ct=smoothstep(.72,.96,texture2D(n,vec2(u.x*4.,d*.09+.3)).b)*smoothstep(4.,16.,d);o+=vec3(1.,.33,.06)*ct*(.35+.65*nefes(t-d*.05));
    gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`}));SB830.boya(bog.material);bog.renderOrder=1;g.add(bog);
  const dg=new THREE.CircleGeometry(3.5,40);dg.rotateX(-Math.PI/2);const dip=new THREE.Mesh(dg,new THREE.ShaderMaterial({uniforms:U,fog:false,vertexShader:'varying vec2 q;void main(){q=position.xz/3.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform float t;uniform sampler2D n;uniform vec4 gz;varying vec2 q;${NEFES}
   void main(){float r=length(q),a=atan(q.y,q.x)+2.6*log(r+.12)+t*.16;vec2 k=vec2(cos(a),sin(a))*r;float b=texture2D(n,k*.42+t*.006).r,c=texture2D(n,k*.9-t*.01).b;float m=exp(-r*1.5)*1.25;
    vec3 o=vec3(.16,.03,.008)+vec3(1.,.30,.05)*(pow(c,4.)*1.5+m*b)+vec3(1.,.75,.36)*pow(max(0.,m*b*1.5-.35),2.)*1.6;o*=nefes(t)*1.35;gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`}));SB830.boya(dip.material);dip.position.y=-21.5;g.add(dip);
  /* sarmal basamak + demir konsol + fener */
  const Y=new SB830.Yigin(),kb=new THREE.BoxGeometry(1,1,1),c=new THREE.Color(),r=SB830.rasgele(837),F=[];const NB=66;
  for(let i=0;i<NB;i++){const a=1.95+i*.19,y=-.35-i*.235,x=Math.sin(a),zz=Math.cos(a),is=Math.exp(y*.115);if(i===23||i===24||i===47)continue;const w=.80+r()*.12;c.setRGB(.062*is+.012,.050*is+.005,.040*is+.003).multiplyScalar(.75+r()*.4);Y.ekle(kb,mat(x*2.98,y,zz*2.98,.62,.17,w,0,a+Math.PI/2,(r()-.5)*.05),c);
   if(i%3===0){c.multiplyScalar(.5);Y.ekle(kb,mat(x*3.06,y-.26,zz*3.06,.12,.38,.62,0,a+Math.PI/2,0),c);}
   if(i%9===4){F.push([x*3.12,y+1.1,zz*3.12]);c.setRGB(.10,.075,.05);Y.ekle(kb,mat(x*3.3,y+1.22,zz*3.3,.05,.05,.4,0,a,0),c);Y.ekle(kb,mat(x*3.12,y+1.3,zz*3.12,.2,.05,.2,0,a,0),c);Y.ekle(kb,mat(x*3.12,y+.98,zz*3.12,.2,.05,.2,0,a,0),c);c.setRGB(.9,.42,.12);Y.ekle(kb,mat(x*3.12,y+1.14,zz*3.12,.13,.24,.13,0,a,0),c);}}
  /* ağzın içindeki kanca ve kopuk zincirler */
  const tr=new THREE.TorusGeometry(.12,.035,4,7);for(const[a,L]of[[2.6,14],[3.5,22],[4.3,9]])for(let j=0;j<L;j++){const s=Math.exp(-j*.045);c.setRGB(.022*s+.006,.017*s+.003,.013*s);Y.ekle(tr,mat(Math.sin(a)*3.2,-.1-j*.19,Math.cos(a)*3.2,.8,1.15,1,0,a+(j%2)*1.57,0),c);}
  const bs=new THREE.Mesh(Y.geo(),new THREE.MeshBasicMaterial({vertexColors:true,fog:false}));g.add(bs);
  /* ısı sütunu: iki iç içe açılan koni, yukarı akan gürültü */
  const kg=new THREE.CylinderGeometry(2.5,3.3,8.4,28,1,true);kg.translate(0,4.0,0);const kol=new THREE.Mesh(kg,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false,vertexShader:'varying vec2 u;varying float f;void main(){u=uv;vec3 nn=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);f=abs(dot(nn,normalize(m.xyz)));gl_Position=projectionMatrix*m;}',
   fragmentShader:`uniform float t;uniform sampler2D n;varying vec2 u;varying float f;${NEFES}
   void main(){float y=u.y;float a=texture2D(n,vec2(u.x*2.,y*.55-t*.07)).r,b=texture2D(n,vec2(u.x*5.+t*.01,y*1.1-t*.12)).g;float k=smoothstep(.30,.95,a*.75+b*.4)*pow(1.-y,1.7)*smoothstep(0.,.10,y+.02)*(.25+.75*f);gl_FragColor=vec4(vec3(1.,.40,.12)*k*.46*nefes(t),1.);}`}));kol.renderOrder=5;g.add(kol);
  const N=MOBILE?90:170,ka=new Float32Array(N*4);for(let i=0;i<N*4;i++)ka[i]=r();const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));pg.setAttribute('a',new THREE.BufferAttribute(ka,4));
  const kv=new THREE.Points(pg,new THREE.ShaderMaterial({uniforms:Object.assign({o:PA.mat.uniforms.scale},U),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,vertexShader:`attribute vec4 a;uniform float t,o;varying float v;void main(){float h=fract(a.x+t*(.035+.045*a.w));float y=mix(-17.,9.5,h),e=a.y*6.283+t*(.35+.4*a.z)+h*5.;float R=mix(1.1,2.9,a.z)*(1.-.35*smoothstep(.62,1.,h));vec3 p=vec3(cos(e)*R,y,sin(e)*R);v=smoothstep(0.,.15,h)*(1.-smoothstep(.75,1.,h))*(.6+.4*sin(t*8.*(.5+a.w)+a.y*60.));vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=max(1.5,(.03+.06*a.w*a.w)*o/-m.z);gl_Position=projectionMatrix*m;}`,
   fragmentShader:'varying float v;void main(){float r=length(gl_PointCoord-.5)*2.;float c=pow(max(0.,1.-r),1.5)*v;if(c<.02)discard;gl_FragColor=vec4(mix(vec3(1.,.36,.07),vec3(1.,.85,.5),c)*1.3,c);}'}));kv.frustumCulled=false;kv.renderOrder=6;g.add(kv);
  /* eski tabak, halka, kapak ve boğaz gizlenir */
  R={z,g,eski:[]};gizle(z);z.group.add(g);}
 const uzak=(o)=>Math.hypot(o.position.x-K21.cx,o.position.z-K21.cz)>.6;
 function gizle(z){const M=mats21();for(const o of z.group.children){if(!o.isMesh||o.isInstancedMesh||o.visible===false||uzak(o)||!o.geometry)continue;const t=o.geometry.type,b=o.material&&o.material.isMeshBasicMaterial;
    if(b&&(t==='CircleGeometry'||t==='RingGeometry'||t==='PlaneGeometry'&&o.position.y<1.2||t==='CylinderGeometry'&&(o.material===M.dark||o.position.y<1.4))){o.visible=false;R.eski.push(o);}}
  if(typeof F78!=='undefined'&&F78.glow)for(const q of F78.glow)if(q.o&&q.o.visible&&!uzak(q.o)){q.o.visible=false;R.eski.push(q.o);}}
 if(AK){let t=0,n=0;XTICK.push(dt=>{if(Z!==TOWN||!Z)return;if(!R||R.z!==Z){if((t-=dt)<=0){t=.5;try{kur(Z);}catch(e){t=1e9;console.warn('837',e);}}return;}
   const a=SB830.on();if(R.g.visible!==a){R.g.visible=a;for(const o of R.eski)o.visible=!a;}if(a&&n<20&&(t-=dt)<=0){t=.4;n++;gizle(Z);}});}
 return{U,get g(){return R;}};
})();
