/* 1018 · Eşyanın temas gölgesi (V10-GORSEL 5): yerde duran her şeyin (sandık dışında kalan fıçı, kitaplık, heykel, fener ayağı, moloz) dibine yumuşak koyuluk iner; eşya zeminde yüzmez.
   Sandık ve sunaklarınki zaten 680'de. Ayak izi bölge açılırken bir kez, kareye bölünerek ölçülür; tek örnekli çarpma çizimi. Kırılan ve taşınan eşyanın lekesi kalkar.
   LOW'da kapalı. Kapatma: ?c1018=0 */
const TEMAS1018=(()=>{
 const S={off:/[?&]c1018=0\b/.test(location.search)||LOW,z:null,L:[],Q:[],i:0,t:0,n:0,err:null},MAX=160;if(S.off)return S;
 const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(2,2);q.rotateX(-Math.PI/2);g.setIndex(q.index);g.setAttribute('position',q.attributes.position);
 const A=new THREE.InstancedBufferAttribute(new Float32Array(MAX*4),4),B=new THREE.InstancedBufferAttribute(new Float32Array(MAX*2),2);A.setUsage(THREE.DynamicDrawUsage);B.setUsage(THREE.DynamicDrawUsage);g.setAttribute('a',A);g.setAttribute('b',B);g.instanceCount=0;
 const U={g:{value:1}},m=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,fog:false,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.ZeroFactor,blendDst:THREE.SrcColorFactor,blendEquation:THREE.AddEquation,
  /* a: x, z, yarı en, yarı boy · b: zemin, koyuluk */
  vertexShader:'attribute vec4 a;attribute vec2 b;varying vec4 v;varying float k;void main(){vec2 r=a.zw+.34;v=vec4(position.xz*r,a.zw);k=b.y;vec4 q=viewMatrix*vec4(a.x+position.x*r.x,b.x+.03,a.y+position.z*r.y,1.);gl_Position=projectionMatrix*q;q.xyz*=1.-.07/length(q.xyz);vec4 o=projectionMatrix*q;gl_Position.z=o.z/o.w*gl_Position.w;}',
  fragmentShader:'uniform float g;varying vec4 v;varying float k;void main(){float r=min(.3,min(v.z,v.w));vec2 d=abs(v.xy)-(v.zw-r);float s=length(max(d,0.))+min(max(d.x,d.y),0.)-r,a=1.-smoothstep(-.12,.34,s);a*=a*k;if(a<.01)discard;gl_FragColor=vec4(pow(mix(vec3(1.),vec3(.05,.042,.045),a),vec3(g)),1.);}'});m.name='temas1018';
 const o=S.m=new THREE.Mesh(g,m);o.name='temas1018';o.frustumCulled=false;o.matrixAutoUpdate=false;o.renderOrder=2.45;o.visible=false;o.userData.keep12=1;o.raycast=()=>{};o.onBeforeRender=()=>{U.g.value=renderer.getRenderTarget()?1:.4545;};scene.add(o);
 const K=new THREE.Box3(),V=new THREE.Vector3(),W=new THREE.Vector3();
 function basla(z){S.z=z;S.L.length=0;S.Q.length=0;S.i=0;S.t=0;const kir=new Set();for(const b of z.brk||[])if(b.g)kir.add(b.g);const has=new Set();for(const c of[...(z.inter||[]),...(z.chests||[])])if(c.g)has.add(c.g);const bed=new Set();for(const e of[...(z.enemies||[]),...(z.npcs||[]),...(z.allies||[])])if(e.rig&&e.rig.root)bed.add(e.rig.root);
  for(const c of z.group.children)if(!c.isInstancedMesh&&!c.isPoints&&!c.isLight&&!has.has(c)&&!bed.has(c)&&(c.isGroup||c.isMesh)&&!c.userData.keep12)S.Q.push(c);}
 function olc(c){if(!c.parent)return;let mat=0;c.traverse(x=>{if(x.isMesh&&!x.isSkinnedMesh){const m=Array.isArray(x.material)?x.material[0]:x.material;if(m&&!m.transparent&&!m.isShaderMaterial&&!m.isMeshBasicMaterial)mat++;}else if(x.isSkinnedMesh)mat=-1e3;});if(mat<1)return;
  c.updateWorldMatrix(true,true);K.makeEmpty().expandByObject(c);if(K.isEmpty())return;K.getSize(V);K.getCenter(W);const y=typeof gY10==='function'?gY10(W.x,W.z):0;
  if(V.x>4||V.z>4||V.x<.16||V.z<.16||K.max.y<y+.16||K.min.y>y+.22)return;const n=Math.min(1,V.y/.5);if(V.y<Math.min(V.x,V.z)*.42)return;/* yassı ve çukur şeyin (ateş çukuru, halı) altı görünmez, içi kararır */S.L.push({c,x:W.x,z:W.z,a:V.x*.44,b:V.z*.44,y,k:.55+.3*n});}
 XTICK.push(dt=>{if(S.err)return;try{
  if(!Z||!Z.group||!P||MODE!=='play'&&S.z!==Z&&!Z.group.children.length){o.visible=false;return;}
  if(S.z!==Z)basla(Z);if(S.i<S.Q.length){const t=performance.now();do olc(S.Q[S.i++]);while(S.i<S.Q.length&&performance.now()-t<.8);}
  if((S.t-=dt)>0)return;S.t=.25;let n=0;for(const e of S.L){if(n>=MAX)break;const c=e.c;if(!c.parent||!c.visible||(e.x-P.x)**2+(e.z-P.z)**2>420)continue;if(e.px==null){e.px=c.position.x;e.pz=c.position.z;}else if(Math.abs(e.px-c.position.x)+Math.abs(e.pz-c.position.z)>.03){e.x+=c.position.x-e.px;e.z+=c.position.z-e.pz;e.px=c.position.x;e.pz=c.position.z;}
   A.array[n*4]=e.x;A.array[n*4+1]=e.z;A.array[n*4+2]=e.a;A.array[n*4+3]=e.b;B.array[n*2]=e.y;B.array[n*2+1]=e.k;n++;}
  S.n=g.instanceCount=n;o.visible=n>0;A.needsUpdate=B.needsUpdate=true;}catch(x){S.err=String(x.stack||x);o.visible=false;console.warn('1018',x);}});
 return S;
})();
