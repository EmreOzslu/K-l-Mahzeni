/* 840 · Külden küle: ölünce beden kor çizgisiyle aşağı doğru küle döner, rüzgârla savrulur; ekran kararıp mühür çatlar, kart sonra gelir. Dirilince aynı kül yerden toplanıp bedeni kurar.
   Bedenin o anki pozu köşelerinden örneklenir (tek Points, yalnız ölüm ve doğuş anında). Sakin hareket açıksa kısalır. Kart: src/css/830_sabah.css. Kapatma: ?d840=0 */
const KUL840=(()=>{
 const AK=SB830.acik(840),S={olu:false,p:null,t:0,mod:0,n:0,gizle:0,g:null},N=LOW?1100:MOBILE?3000:5200;let geo=null,m=null;
 const V=new THREE.Vector3(),C=new THREE.Color();
 function kur(){geo=new THREE.BufferGeometry();for(const[a,k]of[['position',3],['renk',3],['r',4]])geo.setAttribute(a,new THREE.BufferAttribute(new Float32Array(N*k),k).setUsage(THREE.DynamicDrawUsage));
  m=new THREE.ShaderMaterial({transparent:true,depthWrite:true,fog:false,uniforms:{t:{value:0},mod:{value:0},o:PA.mat.uniforms.scale,y0:{value:0},b:{value:1.8},orta:{value:new THREE.Vector3()},n:{value:SB830.gurultu()}},
   vertexShader:`attribute vec3 renk;attribute vec4 r;uniform float t,mod,o,y0,b;uniform vec3 orta;varying vec3 c;varying float a;
   void main(){vec3 p=position;float h=clamp((p.y-y0)/b,0.,1.);float bas,u,kor;
    if(mod<.5){/* ölüm: tepeden aşağı çözülür */bas=.32+(1.-h)*1.05+r.x*.22;u=max(0.,t-bas);kor=smoothstep(bas-.38,bas-.04,t)*(1.-smoothstep(0.,.55,u));
     vec3 yel=vec3(1.15,.55,-.42)*u*(.5+1.5*r.y)+vec3(sin(p.y*7.+t*3.+r.z*9.),cos(r.w*8.+t*2.4)*.5,cos(p.y*6.-t*2.+r.x*9.))*.26*u;float d=step(r.w,.45);/* yarısı uçar, yarısı dökülür */
     vec3 dok=vec3((r.x-.5)*1.1*min(1.,u),-1.6*u*u,(r.z-.5)*1.1*min(1.,u));p+=mix(dok,yel,d);p.y=max(p.y,y0+.02+r.y*.10*(1.-d));a=mix(1.-smoothstep(3.,4.2,t),1.-smoothstep(.9,2.3,u),d);}
    else{/* doğuş: yerden sarmal toplanır */bas=.04+h*.62+r.x*.18;u=clamp((t-bas)/.62,0.,1.);float e=1.-pow(1.-u,3.);float ac=r.y*6.283+(1.-e)*5.;float R=(1.-e)*(1.+1.8*r.z);vec3 k=vec3(orta.x+cos(ac)*(.4+R),y0+.05+(1.-e)*.35*r.w+e*(p.y-y0),orta.z+sin(ac)*(.4+R));p=mix(k,p,e*e);kor=smoothstep(.45,.95,u)*(1.-smoothstep(1.,1.35,t-.1*h));a=smoothstep(0.,.18,t-bas*.5)*(1.-smoothstep(1.25,1.5,t));}
    c=mix(renk,vec3(.235,.222,.205)*(.6+.8*r.w),mod<.5?smoothstep(bas-.5,bas,t):1.-kor*.6);c+=vec3(1.,.34,.06)*kor*(1.1+r.y)+vec3(.6,.4,.15)*kor*kor;vec4 v=viewMatrix*vec4(p,1.);gl_PointSize=max(1.6,(.036+.026*r.z)*(1.+.5*kor)*o/-v.z);gl_Position=projectionMatrix*v;}`,
   fragmentShader:`varying vec3 c;varying float a;void main(){vec2 q=gl_PointCoord-.5;if(dot(q,q)>.24||a<.03)discard;gl_FragColor=vec4(c*(1.1-q.y*.7),a);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`});S.p=new THREE.Points(geo,m);S.p.name='kul840';S.p.frustumCulled=false;S.p.renderOrder=4;scene.add(S.p);}
 /* bedenin şu anki pozundan nokta bulutu */
 function ornek(){const L=[],kok=P.rig&&P.rig.root;if(!kok)return false;const eski=kok.visible;kok.visible=true;kok.updateMatrixWorld(true);let top=0;kok.traverseVisible(o=>{if(!o.isMesh||!o.geometry||!o.geometry.attributes.position||o.userData.ol||o.isInstancedMesh)return;const M=[].concat(o.material)[0];if(!M||M.visible===false||M.blending===THREE.AdditiveBlending||M.transparent&&M.opacity<.5)return;const c=o.geometry.attributes.position.count;L.push([o,c,M]);top+=c;});
  if(!top){kok.visible=eski;return false;}if(!geo)kur();const X=geo.attributes.position,K=geo.attributes.renk,R=geo.attributes.r;let n=0,y0=1e9,y1=-1e9;const adim=top/N;let e=Math.random()*adim;
  for(const[o,c,M]of L){if(o.isSkinnedMesh&&o.skeleton)o.skeleton.update();const p=o.geometry.attributes.position,vc=o.geometry.attributes.color;for(;e<c&&n<N;e+=Math.max(.34,adim)){const i=Math.min(c-1,Math.floor(e));V.fromBufferAttribute(p,i);if(o.isSkinnedMesh)o.boneTransform(i,V);V.applyMatrix4(o.matrixWorld);if(!Number.isFinite(V.x)||Math.abs(V.x-P.x)>3||Math.abs(V.z-P.z)>3)continue;
     const s=.012;X.setXYZ(n,V.x+(Math.random()-.5)*s,V.y+(Math.random()-.5)*s,V.z+(Math.random()-.5)*s);C.copy(M.color||C.setScalar(.3));if(vc&&M.vertexColors){C.r*=vc.getX(i);C.g*=vc.getY(i);C.b*=vc.getZ(i);}K.setXYZ(n,C.r*.5,C.g*.5,C.b*.5);R.setXYZW(n,Math.random(),Math.random(),Math.random(),Math.random());if(V.y<y0)y0=V.y;if(V.y>y1)y1=V.y;n++;}e-=c;}
  kok.visible=eski;if(n<80)return false;geo.setDrawRange(0,n);X.needsUpdate=K.needsUpdate=R.needsUpdate=true;const u=m.uniforms;u.y0.value=y0;u.b.value=Math.max(.6,y1-y0);u.orta.value.set(P.x,0,P.z);return true;}
 function oldu(){S.n++;if(!ornek())return;S.mod=0;S.t=0;m.uniforms.mod.value=0;S.p.visible=true;S.gizle=.42;P.rig.root.visible=true;cam.zoomT=.82;
  try{tone(190,2.4,'sawtooth',.03,46);tone(1900,1.7,'triangle',.012,300,.3);}catch(_){}
  if(typeof IZ835!=='undefined')IZ835.damga(P.x,P.z,1.5,1,.55,.5,0,-1.2);const x=P.x,z=P.z;after(.5,()=>{for(let i=0;i<(MOBILE?14:26);i++)PN.emit(x+(Math.random()-.5)*.7,.3+Math.random()*1.4,z+(Math.random()-.5)*.7,.5+Math.random()*1.4,.2+Math.random()*.7,-.3-Math.random()*.6,1.3+Math.random(),.12+Math.random()*.16,[.46,.435,.4],.1,.9,1.2,.5);});}
 function dogdu(){cam.zoomT=1;if(!P.rig||!ornek())return;S.mod=1;S.t=0;m.uniforms.mod.value=1;S.p.visible=true;S.gizle=-.98;P.rig.root.visible=false;P.ifr=Math.max(P.ifr||0,1.3);
  try{tone(70,1.1,'sawtooth',.05,220);tone(880,.7,'sine',.04,1320,.75);}catch(_){}const x=P.x,z=P.z;after(.92,()=>{ringFx(x,z,0xffa050,.3,3.2,.5);flashFx(x,1,z,0xff9a48,1.7,.3);});}
 if(AK)XTICK.push(dt=>{if(!P||MODE!=='play'){return;}const d=!!P.dead;if(d!==S.olu){S.olu=d;try{d?oldu():dogdu();}catch(e){if(P.rig)P.rig.root.visible=!d;if(!S.err){S.err=1;console.warn('840',e);}}}
   if(S.gizle>0){S.gizle-=dt;if(S.gizle<=0){S.gizle=0;if(P.dead&&P.rig)P.rig.root.visible=false;}}else if(S.gizle<0){S.gizle+=dt;if(P.rig)P.rig.root.visible=S.gizle>=0;if(S.gizle>=0)S.gizle=0;}
   if(S.p&&S.p.visible){S.t+=dt;m.uniforms.t.value=S.t;if(S.t>(S.mod?1.55:4.3))S.p.visible=false;}});
 if(AK)document.documentElement.classList.add('kul840');
 return{S};
})();
