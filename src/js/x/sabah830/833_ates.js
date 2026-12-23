/* 833 · Canlı ateş: koni ve top alevlerin yerine kıvrılan, dili kopan alev; çevresinde ısı halesi, yerde titreyen ışık gölü.
   Bütün mangal, mum, ocak ve kale ateşleri bölge başına ÜÇ çizim (alev, hale, yer). Yer ışığı, ışık havuzuna giremeyen uzak ateşleri de yaşatır. Kapatma: ?d833=0 */
const ATS833=(()=>{
 const AK=SB830.acik(833);let G=null,mA,mH,mY;const t=SB830.zaman;
 function malz(){if(mA)return;const n={value:SB830.gurultu()};
  const BIL='attribute vec4 yer,rk;varying vec2 u;varying vec4 r;varying float f;';
  mA=new THREE.ShaderMaterial({uniforms:{t,n},transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,side:THREE.DoubleSide,
   vertexShader:BIL+'uniform float t;void main(){u=position.xy;r=rk;f=fract(yer.x*3.7+yer.z*5.1);vec3 c=yer.xyz,k=cameraPosition-c;vec2 d=normalize(k.xz+1e-4);vec3 s=vec3(d.y,0.,-d.x);float h=yer.w;vec3 p=c+s*(position.x-.5)*h*.92+vec3(-d.x*.42,1.,-d.y*.42)*position.y*h*1.18;p.xz+=vec2(sin(t*2.1+f*20.),cos(t*1.7+f*31.))*.05*h*position.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
   fragmentShader:`uniform float t;uniform sampler2D n;varying vec2 u;varying vec4 r;varying float f;
   void main(){float y=u.y,x=(u.x-.5)*2.;vec2 q=vec2(u.x*.33+f*7.,y*.36-t*(.62+f*.2)+f*3.);float a=texture2D(n,q).r,b=texture2D(n,q*2.3+vec2(.3,-t*.35)).g;
    x+=(a-.5)*1.25*y+(b-.5)*.35*y;float en=mix(.52,.05,pow(y,.85))*(1.-(1.-smoothstep(-.12,.0,y-.02)))*smoothstep(-.02,.13,y);
    float g=1.-smoothstep(en*.45,en+.10,abs(x));g*=(1.-smoothstep(.42,1.02,y+(1.-a)*.55));g*=smoothstep(.12,.42,a*.75+b*.55+(1.-y)*.45);
    float ic=clamp(g*1.35-y*.62+(b-.5)*.5,0.,1.);vec3 dis=r.rgb*r.rgb*vec3(1.,.55,.5),or=r.rgb*1.25,k=mix(dis*.85,or,smoothstep(.12,.5,ic));k=mix(k,mix(or,vec3(1.,.93,.72),.78)*1.22,smoothstep(.48,.92,ic));
    float al=clamp(g*1.25,0.,1.)*r.a;if(al<.012)discard;gl_FragColor=vec4(k*al,al*.82);}`});
  mH=new THREE.ShaderMaterial({uniforms:{t},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
   vertexShader:BIL+'uniform float t;void main(){u=position.xy*2.-1.;r=rk;f=fract(yer.x*3.7+yer.z*5.1);f=.86+.09*sin(t*9.+f*40.)+.07*sin(t*23.+f*11.);vec4 p=viewMatrix*vec4(yer.xyz+vec3(0.,yer.w*.42,0.),1.);p.xy+=u*yer.w*2.7;p.z+=.4;gl_Position=projectionMatrix*p;}',
   fragmentShader:'varying vec2 u;varying vec4 r;varying float f;void main(){float d=length(u);if(d>1.)discard;float h=pow(1.-d,2.6)*.34+pow(1.-d,8.)*.22;gl_FragColor=vec4(r.rgb*h*f*r.a,1.);}'});
  mY=new THREE.ShaderMaterial({uniforms:{t,n},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6,
   vertexShader:BIL+'uniform float t;varying vec2 w;void main(){u=position.xy*2.-1.;r=rk;f=fract(yer.x*3.7+yer.z*5.1);f=.84+.1*sin(t*9.+f*40.)+.08*sin(t*23.+f*11.);vec3 p=vec3(yer.x+u.x*yer.w*5.2,.045,yer.z+u.y*yer.w*5.2);w=p.xz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
   fragmentShader:'uniform float t;uniform sampler2D n;varying vec2 u,w;varying vec4 r;varying float f;void main(){float d=length(u);if(d>1.)discard;float a=texture2D(n,w*.12+t*.02).g;float h=pow(1.-d,2.)*(.13+.07*a);gl_FragColor=vec4(r.rgb*h*f*r.a,1.);}'});
  const kare=x=>{const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,1,0,0,1,1,0,0,1,0],3));g.setIndex(x?[0,2,1,0,3,2]:[0,1,2,0,2,3]);return g;};G=kare;}
 const _v=new THREE.Vector3(),_c=new THREE.Color();
 function topla(z){const L=[],var1=(x,y,w)=>L.some(o=>Math.abs(o[0]-x)<.3&&Math.abs(o[2]-y)<.3&&(w||1));z.group.updateMatrixWorld(true);
  const ici=o=>{let p=o;while(p){if(p===z.group)return true;p=p.parent;}return false;};
  for(const a of z.anim){if(!a.o||!a.o.isObject3D||!(a.t==='flame'||a.t==='flick')||!ici(a.o))continue;a.o.getWorldPosition(_v);const mum=a.t==='flick';_c.setHex(0xffa040);const m=a.o.material;if(m&&m.color)_c.copy(m.color);let mx=Math.max(_c.r,_c.g,_c.b,.01);
   L.push([_v.x-z.group.position.x,_v.y-(mum?.05:.2),_v.z-z.group.position.z,mum?.24:.78,_c.r/mx,_c.g/mx,_c.b/mx,mum?.9:1]);a.o.visible=false;a.o.userData.a833=1;}
  for(const e of z.emit){if(e.k==='flame'||e.k==='fire'){if(var1(e.x,e.z))continue;const c=e.c||[1,.5,.16];L.push([e.x,e.y-.12,e.z,e.k==='fire'?1.7:e.k21?1.15:.8,c[0],c[1],c[2],1]);}}
  return L;}
 function kur(z){if(!AK||!SB830.on()||LOW||!z||!z.group)return;malz();if(z.at833){for(const o of z.at833){z.group.remove(o);o.geometry.dispose();}z.at833=null;}const L=topla(z);z.at833n=z.anim.length+z.emit.length;if(!L.length)return;
  const n=L.length,Y=new Float32Array(n*4),R=new Float32Array(n*4);L.forEach((o,i)=>{Y.set(o.slice(0,4),i*4);R.set(o.slice(4),i*4);});
  z.at833=[[mY,2,1,'yer833'],[mA,5,0,'alev833'],[mH,6,0,'hale833']].map(([m,ro,x,ad])=>{const g=G(x);g.instanceCount=n;g.setAttribute('yer',new THREE.InstancedBufferAttribute(Y,4));g.setAttribute('rk',new THREE.InstancedBufferAttribute(R,4));const o=new THREE.Mesh(g,m);o.name=ad;o.frustumCulled=false;o.renderOrder=ro;o.userData.dyn=1;z.group.add(o);return o;});}
 /* ruh yoldaşı: bembeyaz top yerine çekirdekli hale */
 if(AK)XTICK.push(()=>{const m=typeof PET!=='undefined'&&PET.m;if(!m||m.userData.a833)return;m.userData.a833=1;if(m.userData.core)m.userData.core.scale.setScalar(.055);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex(),color:0x3fd0e0,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.setScalar(.62);m.add(s);});
 if(AK){let son=null,ne=0;XTICK.push(dt=>{const z=Z;if(!z||!z.group)return;if(z!==son){son=z;ne=.3;}ne-=dt;if(ne>0)return;ne=1.2;if(z.at833n!==z.anim.length+z.emit.length)try{kur(z);}catch(e){z.at833n=z.anim.length+z.emit.length;console.warn('833',e);}});}
 return{kur};
})();
