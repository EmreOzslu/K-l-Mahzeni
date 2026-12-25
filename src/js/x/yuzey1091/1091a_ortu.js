/* 1091a · Kül örtüsü: kalenin külü (1078c, 0–100) ve gömülen köyler (1091b) kasabanın yüzeyinde görünür. Yukarı bakan her yüz (çatı, tente, varil, duvar başı) lekeler hâlinde kül tutar,
   duvar dibinde savrulmuş kül birikir. Yeni çizim ve ışık yok; tek küçük doku kapalı yerlerin planıdır. Kasabadaki malzemelere tek uniform eklenir; değer 0 iken gölgelendirici eski yolundan gider.
   Malzeme zindanla ortaksa kasaba dışında değer 0'dır. Yağış da değişir: kül kışında ve ağır külde yağmur yerine kül yağar (678).
   LOW'da kapalı. Kapatma: ?c1091=0 */
const ORTU1091=(()=>{
 const AK=acik710(1091),U={value:new THREE.Vector4()},gor=new WeakSet(),S={n:0,z:null,t:0,tur:0,err:null,h:[0,0],kis:false};
 const kl=(v,a,b)=>v<a?a:v>b?b:v,on=()=>AK&&!(typeof LOW!=='undefined'&&LOW);
 const IC={value:null};/* kapalı yerlerin planı: çatı altına kül düşmez, kapı eşiğinden azıcık girer */
 const BAS=`uniform vec4 uK91;uniform sampler2D uI91;varying vec3 vK91;float k91=0.;float h91(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n91(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h91(i),h91(i+vec2(1,0)),f.x),mix(h91(i+vec2(0,1)),h91(i+vec2(1,1)),f.x),f.y);}\n`;
 /* kül önce koyu derzlere dolar, sonra taşın yüzüne taşar · x: örtü 0–1 · y: duvar dibi yüksekliği (m) */
 const KOD=`if(uK91.x>.004){vec3 N9=normalize(cross(dFdx(vK91),dFdy(vK91)));float a9=n91(vK91.xz*.55+vK91.y*.3),b9=n91(vK91.xz*2.9),c9=n91(vK91.xz*9.3),l9=dot(diffuseColor.rgb,vec3(.3,.59,.11)),n9=a9*.54+b9*.30+c9*.16+.17*(1.-smoothstep(.015,.11,l9))-.05,u9=smoothstep(.42,.86,N9.y),y9=1.-smoothstep(.1,.5,vK91.y);
 float i9=vK91.y>2.7?1.:texture2D(uI91,vK91.xz*uK91.zw).r;float w9=uK91.x*mix(1.12,.62,y9)*i9;k91=u9*smoothstep(1.02-w9,1.15-w9,n9);float d9=uK91.y*(.35+1.1*a9);k91=max(k91,i9*(1.-u9)*(1.-smoothstep(d9*.45,d9+.02,vK91.y))*smoothstep(.02,.12,uK91.y));k91*=.94;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.150,.143,.135)*(.72+.42*b9+.22*c9),k91);}\n`;
 function yama(m){if(gor.has(m))return;gor.add(m);const o=m.onBeforeCompile;if(o&&o.w1091)return;const pk=m.customProgramCacheKey,baz=pk===THREE.Material.prototype.customProgramCacheKey,ek='k1091|'+(baz?o.toString():''),std=m.isMeshStandardMaterial;
  m.onBeforeCompile=function(s,r){o&&o.call(this,s,r);const c=std?'#include <roughnessmap_fragment>':'#include <specularmap_fragment>';if(!s.fragmentShader.includes(c)||!s.vertexShader.includes('#include <project_vertex>')||s.vertexShader.includes('vK91'))return;s.uniforms.uK91=U;s.uniforms.uI91=IC;
   s.vertexShader='varying vec3 vK91;\n'+s.vertexShader.replace('#include <project_vertex>',`{vec4 w9=vec4(transformed,1.);
#ifdef USE_INSTANCING
 w9=instanceMatrix*w9;
#endif
 vK91=(modelMatrix*w9).xyz;}
#include <project_vertex>`);
   s.fragmentShader=BAS+s.fragmentShader.replace(c,KOD+c);if(std)s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,1.,k91);metalnessFactor*=1.-k91;');};
  m.onBeforeCompile.w1091=1;for(const k of['y671','kr628','w08'])if(o&&o[k])m.onBeforeCompile[k]=o[k];
  m.customProgramCacheKey=function(){return ek+(baz?'':pk.call(this));};if(baz||pk.sabit671)Object.defineProperty(m.customProgramCacheKey,'sabit671',{value:true});m.needsUpdate=true;S.n++;}
 /* çatılar içeri girilince solduğu için saydam sayılır: onlar da kül tutar */
 const cati=o=>typeof K21!=='undefined'&&K21.fade.some(f=>f.rf===o||f.ws===o||f.rf&&f.rf.isObject3D&&f.rf===o.parent);
 function plan(z){const W=z.W,H=z.H,d=new Uint8Array(W*H*4).fill(255);if(typeof KB21!=='undefined')for(const b of KB21)if(b.r)for(let y=Math.max(0,b.r[1]|0);y<=Math.min(H-1,b.r[3]);y++)for(let x=Math.max(0,b.r[0]|0);x<=Math.min(W-1,b.r[2]);x++)d[(y*W+x)*4]=0;if(IC.value)IC.value.dispose();const t=IC.value=new THREE.DataTexture(d,W,H);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;U.value.z=1/W;U.value.w=1/H;S.plan=z;}
 /* kasabanın durağan malzemeleri. Kişi, hayvan, saydam ve kendi ışıyan yüzey atlanır */
 function tara(){const z=typeof TOWN!=='undefined'&&TOWN;if(!z||!z.group||!on())return 0;if(S.plan!==z)plan(z);const n=S.n,R=new Set();for(const a of z.anim||[])if(a.r&&a.r.root)R.add(a.r.root);if(typeof TL10!=='undefined')for(const o of TL10.act)if(o.rig&&o.rig.root)R.add(o.rig.root);else if(o.g)R.add(o.g);if(typeof HK29!=='undefined')for(const o of HK29.list)if(o.root)R.add(o.root);
  (function gez(o){if(R.has(o))return;const m=o.material;if(m&&o.isMesh&&!o.isSkinnedMesh){for(const q of Array.isArray(m)?m:[m])if(!gor.has(q)&&(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&(!q.transparent||q.map&&q.userData.k1091!==0&&cati(o))&&!(q.emissive&&q.emissive.getHex()&&q.emissiveIntensity>.3))yama(q);}for(const c of o.children)gez(c);})(z.group);S.tur++;return S.n-n;}
 function deger(){const r=typeof P!=='undefined'&&P&&CK1078.on()&&P.k1078,o=r&&r.yz?r.yz.o:0,k=CK1078.dy()?r&&r.kul>=0?r.kul:0:Math.min(70,o*.45);/* Canlı Kuyu kapalıyken örtüyü yalnız derinlik büyütür */return[kl((k-9)/72,0,1)*.86+kl(o/190,0,1)*.14,kl((k-16)/84,0,1)*.62];}
 /* kül mü yağıyor, yağmur mu: kasabaya her girişte ve günde bir bakılır */
 function yagis(){if(!on()||typeof CEHRE678==='undefined')return;const r=P&&CK1078.on()&&P.k1078,k=r&&r.kul||0;S.kis=!!r&&CK1078.dy()&&(r.mev===1&&k>18||k>58);CEHRE678.PR.kasaba.hv=S.kis?'kulkis':'yagmur';}
 if(AK){
  ON.add('bolge',(y,e)=>{if(y===TOWN||e===TOWN)yagis();},50,'ortu1091');
  /* değer yumuşak oturur; kasaba dışında sıfır */
  XTICK.push(dt=>{if(S.err)return;try{const v=U.value;if(!P||Z!==TOWN||!on()){v.x=v.y=0;S.z=null;return;}
   if(S.z!==Z){S.z=Z;S.t=6;S.h=deger();v.x=S.h[0];v.y=S.h[1];yagis();if(!S.tur)tara();return;}
   if((S.t-=dt)<=0){S.t=S.tur<4?6:20;S.h=deger();if(nobet1084())tara();else S.t=.05;}
   const q=Math.min(1,dt*.8);v.x+=(S.h[0]-v.x)*q;v.y+=(S.h[1]-v.y)*q;}catch(e){S.err=String(e&&e.stack||e);console.warn('1091 örtü',e);}});
 }
 return{AK,S,U,tara,deger,yagis};
})();
