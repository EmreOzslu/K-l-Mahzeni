/* 1156 · Seçilir nesne (Emre, 26 Ara: "mahzende obje varlıkları ayırt etmek zor oluyor"). Yakındaki işe yarar nesne ince bir dış çizgi alır; süs eşyası almaz.
   altın      dokunulur: sandık, sunak, taş, ocak, portal        kor kırmızı  patlar: barut fıçısı
   kemik      vurunca kırılır: küp, fıçı, avize, heykel
   Gizli geçit ve ipuçları çizilmez (bulmak oyuncunun işi). Çizgi 8,5 m'de belirir, yaklaştıkça oturur; duvar arkasından görünmez.
   Nesne başına tek çizim, en çok 7 (telefonda 5). Kabuk bir kez, kare başına en çok bir nesne için örülür; ışık ve doku yok. Kapatma: SET.nesne1156=false ya da ?c1156=0 */
const NESNE1156=(()=>{
 const AK=acik710(1156)&&!LOW,S={z:null,t:0,H:[],K:new Map(),err:null,n:0,say:0},on=()=>AK&&SET.nesne1156!==false,ER=8.5,M=new THREE.Matrix4(),I=new THREE.Matrix4(),V=new THREE.Vector3(),N=new THREE.Vector3(),NM=new THREE.Matrix3();
 const GIZLI=/secret|crack|^giz|^iz\d|^sahne|^vit\d|^curse|^oda\d|^yuz\d|^ceset|npc|bard|minion|yol723|esir|^kus\d/,RENK={d:0xf0c264,b:0xff5426,k:0xc9c0aa},EN={d:2.1,b:2.3,k:1.35};
 const VS='uniform float w;uniform vec2 r;void main(){vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);vec2 n=(projectionMatrix*modelViewMatrix*vec4(normal,0.)).xy*r;p.xy+=normalize(n+1e-5)*w*2./r*p.w;gl_Position=p;}',FS='uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c,a);}';
 function yuva(){const m=new THREE.ShaderMaterial({uniforms:{w:{value:0},r:{value:new THREE.Vector2(1,1)},c:{value:new THREE.Color()},a:{value:0}},vertexShader:VS,fragmentShader:FS,side:THREE.BackSide,transparent:true,depthWrite:false,toneMapped:false,fog:false});m.name='nesne1156';
  const o=new THREE.Mesh(new THREE.BufferGeometry(),m);o.name='nesne1156';o.frustumCulled=false;o.matrixAutoUpdate=false;o.visible=false;o.renderOrder=2.6;o.raycast=()=>{};o.userData.keep12=1;o.userData.noOl=1;scene.add(o);return{o,q:null,g:0};}
 /* nesnenin katı parçalarını tek kabukta topla; normal, aynı noktadaki yüzlerin ortalamasıdır (köşe açılmaz) */
 function orul(g){g.updateWorldMatrix(true,true);I.copy(g.matrixWorld).invert();const P0=[],D=[],H=new Map();let ok=1;
  g.traverse(x=>{if(x.isSkinnedMesh)ok=0;if(!ok||!x.isMesh||x.isInstancedMesh||x.visible===false||x.userData.noOl)return;const m=Array.isArray(x.material)?x.material[0]:x.material;if(!m||m.transparent||m.isShaderMaterial&&!m.lights||m.side===THREE.BackSide||m.blending===THREE.AdditiveBlending)return;
   const G=x.geometry,p=G&&G.attributes.position,n=G&&G.attributes.normal;if(!p||!n)return;const say=G.index?G.index.count:p.count;if(P0.length/3+say>12000){return;}M.multiplyMatrices(I,x.matrixWorld);NM.getNormalMatrix(M);const ters=M.determinant()<0;
   for(let i=0;i<say;i++){const k=ters?i-i%3+(2-i%3):i,j=G.index?G.index.getX(k):k;V.fromBufferAttribute(p,j).applyMatrix4(M);N.fromBufferAttribute(n,j).applyMatrix3(NM).normalize();const a=(V.x*200|0)+'_'+(V.y*200|0)+'_'+(V.z*200|0);let h=H.get(a);if(!h)H.set(a,h=[0,0,0]);h[0]+=N.x;h[1]+=N.y;h[2]+=N.z;P0.push(V.x,V.y,V.z);D.push(h);}});
  if(!ok||P0.length<9)return null;const A=new Float32Array(P0.length);for(let i=0;i<D.length;i++){const h=D[i],l=Math.hypot(h[0],h[1],h[2])||1;A[i*3]=h[0]/l;A[i*3+1]=h[1]/l;A[i*3+2]=h[2]/l;}
  const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P0),3));b.setAttribute('normal',new THREE.BufferAttribute(A,3));S.say++;return b;}
 function bosalt(){for(const h of S.H){h.o.visible=false;h.q=null;h.g=0;}for(const b of S.K.values())b&&b.dispose();S.K.clear();}
 const gor=(z,x,y)=>!z.seen||!!z.seen[Math.floor(y)*z.W+Math.floor(x)];
 const C=[];function sec(){C.length=0;const b=(q,t)=>{const g=q.g;if(!g||!g.parent||g.visible===false||q.used||q.hidden||q.dead||q.open)return;const m=Math.hypot(q.x-P.x,q.z-P.z);if(m>ER||S.K.get(g)===null||!gor(Z,q.x,q.z))return;C.push({q,g,t,m:m+(t==='k'?2.2:0)});};
  for(const q of Z.inter||[])if(!GIZLI.test(q.kind||''))b(q,'d');for(const q of Z.brk||[])if(!GIZLI.test(q.kind||'')&&!/^duvar/.test(q.kind||''))b(q,q.boom?'b':'k');
  C.sort((a,c)=>a.m-c.m);C.length=Math.min(C.length,S.max);
  let or=0;for(const h of S.H){const i=h.q?C.findIndex(c=>c.g===h.q.g):-1;if(i<0)h.kap=1;else{h.kap=0;C.splice(i,1);}}
  for(const c of C){let h=S.H.find(h=>!h.q);if(!h)break;let g=S.K.get(c.g);if(g===undefined){if(or)continue;or=1;g=orul(c.g);S.K.set(c.g,g);if(!g)continue;}h.q=c;h.kap=0;h.g=0;h.o.geometry=g;h.o.material.uniforms.c.value.setHex(RENK[c.t]);}}
 XTICK.push(dt=>{if(!AK||S.err)return;try{
  const ol=on()&&MODE==='play'&&P&&Z&&Z.kind==='dungeon'&&Z.group;if(S.z!==Z||!ol){if(S.z){bosalt();S.z=null;}if(!ol)return;S.z=Z;}
  if(!S.H.length){S.max=MOBILE?5:7;for(let i=0;i<S.max;i++)S.H.push(yuva());}
  if((S.t-=dt)<=0){S.t=.15;sec();}let n=0;const a=1-Math.exp(-dt*7),vw=VP03.w,vh=VP03.h;
  for(const h of S.H){const q=h.q;if(!q)continue;if(!q.g.parent||q.q.used||q.q.dead||q.g.visible===false){h.o.visible=false;h.q=null;continue;}const m=Math.hypot(q.q.x-P.x,q.q.z-P.z),v=h.kap?0:Math.min(1,(ER-m)/2.6);h.g+=(v-h.g)*a;if(h.kap&&h.g<.03){h.o.visible=false;h.q=null;continue;}
   const u=h.o.material.uniforms;u.w.value=EN[q.t]*(.5+.5*h.g);u.a.value=h.g*(q.t==='k'?.55:.85);u.r.value.set(vw,vh);h.o.matrix.copy(q.g.matrixWorld);h.o.matrixWorld.copy(q.g.matrixWorld);h.o.visible=h.g>.02;n++;}S.n=n;
 }catch(e){S.err=String(e&&e.stack||e);for(const h of S.H)h.o.visible=false;console.warn('1156',e);}});
 return S;
})();
