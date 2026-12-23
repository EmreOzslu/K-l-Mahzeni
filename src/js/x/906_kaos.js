/* 906 · Kaos Kapısı yeniden (V7-09, gece 4/10): dönen mor halka yerine taş kemerli, içinde girdap dönen gerçek bir kapı.
 Kemer: iki yontulmuş sütun + yarım daire kemer, kilit taşında yanan göz. İçi: kameraya dönük girdap diski (spiral, kara çekirdek, parlak kenar),
 yerde dönen rün halkası, kapıya doğru çekilen toz. Oyuncu yaklaştıkça girdap hızlanır ve parlar. Kapının mantığı (lanet/lütuf) aynı;
 seçim penceresi tasarım diline uygun iki kartlı yeni görünüm alır (906_kaos.css). Bütçe: kapı başına 6 çizim (katta en çok 1–2 kapı),
 malzeme/geometri önbellekli, kare başı new yok. Kapatma: ?c906=0. */
const KAOS906=(()=>{
 const off=/[?&]c906=0/.test(location.search);
 const S={L:[],U:{T:{value:0},Pw:{value:0}},G:null,err:0};
 function res(){if(S.G)return S.G;const U=S.U;
  const st=propMats().stoneD;
  const col=new THREE.CylinderGeometry(.26,.34,2.6,7);col.translate(0,1.3,0);
  const arch=new THREE.TorusGeometry(1.05,.24,6,14,Math.PI);arch.translate(0,2.6,0);
  const key=new THREE.OctahedronGeometry(.2,0);key.translate(0,3.72,0);
  const vor=new THREE.PlaneGeometry(2.,3.5);vor.translate(0,1.85,0);
  const vortex=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,toneMapped:false,fog:false,
   vertexShader:'varying vec2 vP;void main(){vP=vec2(position.x,(position.y-1.85)/1.75);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform float T,Pw;varying vec2 vP;void main(){vec2 p=vP;float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);
float sp=(1.+Pw*1.8);float s=sin(a*3.+r*9.-T*2.4*sp)*.5+.5;float s2=sin(a*5.-r*14.+T*3.1*sp)*.5+.5;
vec3 c=mix(vec3(.05,.0,.09),vec3(.55,.18,.95),pow(s*s2,1.3)*(1.-r*.4));c+=vec3(.95,.6,1.)*smoothstep(.82,.99,r)*(.7+.3*sin(T*4.+a*6.));
c*=smoothstep(.05,.35,r)*.85+.15;c+=vec3(.6,.3,1.)*Pw*.25*(1.-r);float al=smoothstep(1.,.93,r)*.94;gl_FragColor=vec4(c*(1.+Pw*.6),al);}`});
  const rune=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false,
   vertexShader:'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform float T,Pw;varying vec2 vU;void main(){float r=length(vU);float a=atan(vU.y,vU.x)+T*.35;
float band=smoothstep(.68,.72,r)*smoothstep(.98,.93,r);float g=step(.5,fract(a*7.64))*step(.3,fract(a*30.56+.2));float ring=smoothstep(.02,0.,abs(r-.66))+smoothstep(.02,0.,abs(r-.99));
float v=(band*g*.8+ring)*(.55+.45*sin(T*2.+a*3.))*(1.+Pw);gl_FragColor=vec4(vec3(.62,.28,1.)*v*.9,1.);}`});
  const rg=new THREE.PlaneGeometry(3.6,3.6);rg.rotateX(-Math.PI/2);rg.translate(0,.04,0);
  const N=70,pp=new Float32Array(N*3);for(let i=0;i<N;i++){pp[i*3]=Math.random();pp[i*3+1]=Math.random();pp[i*3+2]=Math.random();}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3));pg.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,2,0),4);
  const pm=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false,
   vertexShader:`uniform float T,Pw;varying float vA;void main(){float t=fract(position.x+T*(.25+.2*position.y)*(1.+Pw));float a=position.z*6.2832+t*4.;float r=2.6*(1.-t)+.15;
vec3 p=vec3(cos(a)*r,1.9+sin(a*1.7)*.9*(1.-t),sin(a)*r*.6);vA=sin(t*3.1416);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(2.+3.*position.y)*80./max(1.,-mv.z);gl_Position=projectionMatrix*mv;}`,
   fragmentShader:'varying float vA;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.75,.45,1.)*smoothstep(.5,0.,r)*vA,1.);}'});
  const eye=new THREE.MeshBasicMaterial({color:0xd8a0ff,toneMapped:false});
  S.G={st,col,arch,key,vor,vortex,rune,rg,pg,pm,eye};return S.G;}
 function dress(z,x,y){const G=res();const it=z.inter&&z.inter[z.inter.length-1];if(!it||it.kind!=='chaos'||!it.g)return;const g=it.g;
  for(const c of g.children)c.visible=false;
  const root=new THREE.Group();
  const a=new THREE.Mesh(G.col,G.st);a.position.x=-1.05;const b=new THREE.Mesh(G.col,G.st);b.position.x=1.05;const ar=new THREE.Mesh(G.arch,G.st);const k=new THREE.Mesh(G.key,G.eye);
  const v=new THREE.Mesh(G.vor,G.vortex);v.renderOrder=5;for(const m of [a,b,ar])m.castShadow=false;root.add(a,b,ar,k,v);
  const rn=new THREE.Mesh(G.rg,G.rune);rn.renderOrder=3;const pt=new THREE.Points(G.pg,G.pm);pt.renderOrder=6;
  try{const cx=camera.position.x-x,cz=camera.position.z-y;root.rotation.y=Math.atan2(cx,cz);pt.rotation.y=root.rotation.y;}catch(e){}
  g.add(root,rn,pt);S.L.push({z,x,y,g,it});}
 if(!off){const _c=EV.chaos;EV.chaos=function(z,x,y){const r=_c.apply(this,arguments);try{dress(z,x,y);}catch(e){if(++S.err<3)console.warn('kaos906',e);}return r;};
  XTICK.push(dt=>{if(!S.L.length)return;S.U.T.value=(S.U.T.value+dt)%1000;let best=99;for(let i=S.L.length-1;i>=0;i--){const o=S.L[i];if(o.z!==Z){if(!Z||Z.kind==='town')S.L.splice(i,1);continue;}
   if(o.it.used){o.g.visible=false;continue;}const d=Math.hypot(P.x-o.x,P.z-o.y);if(d<best)best=d;}
   const w=best<7?1-best/7:0;S.U.Pw.value+=(w-S.U.Pw.value)*Math.min(1,dt*3);});
  const _m=modal;modal=function(h){try{if(typeof h==='string'&&h.indexOf('KAOS KAPISI')>=0&&h.indexOf('rcw')>=0)h=h.replace('<div class="rcw"','<div class="rcw kaos906"');}catch(e){}return _m.apply(this,arguments);};}
 return {S,dress};
})();
