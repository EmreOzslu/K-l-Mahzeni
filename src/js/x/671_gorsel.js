/* 671 · Dünya görünüşü tek elden (20 maddelik görsel paket: 6, 9–17, 20)
 yuzey: zemin/duvar/üst taş/ahşap/bitki/düşman malzemelerine dünya konumuna bağlı ton, kir, ıslaklık (doku tekrarı kırılır);
        bölge tonu sis renginden gelir, her diyar tek karede ayrılır. Yeni doku ya da ışık yok, yalnız parça gölgelendirici.
 bosluk: harita dışında aşağıda kaybolan ayaklar, kemerler ve uzak pencereler (3 örnekli çizim).
 iz: ateş, soğuk ve yıldırım vuruşu yerde kendi şekliyle kısa iz bırakır (ortak iz sınırına uyar).
 pencere: kasaba pencereleri tek tek kısılıp yanar.
 LOW'da kapalı. Kapatma: SET.g671=false ya da adreste ?g671=0. */
const G671={off:/[?&]g671=0\b/.test(location.search),seen:new WeakMap(),z:null,t:0,scan:0,ton:{value:new THREE.Color(1,1,1)},iz:{},izT:{},win:null,n:{mat:0,dusman:0,iz:0}};
function on671(){return !G671.off&&!LOW&&!(typeof SET!=='undefined'&&SET.g671===false);}
const GL671={
 ust:`uniform vec3 uTon671;varying vec3 vW671;float wet671=0.;
float h671(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n671(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h671(i),h671(i+vec2(1.,0.)),f.x),mix(h671(i+vec2(0.,1.)),h671(i+vec2(1.,1.)),f.x),f.y);}
float l671(vec3 c){return dot(c,vec3(.3,.59,.11));}
`,
 zemin:`{float a=n671(vW671.xz*.16),b=n671(vW671.xz*.55+7.);wet671=smoothstep(.55,.72,a*.65+b*.35);vec3 c=diffuseColor.rgb*mix(.7,1.1,a)*mix(.86,1.06,b);
 c=mix(c,l671(c)*uTon671*1.1,.36);diffuseColor.rgb=c*(1.-.42*wet671);}`,
 duvar:`{float b=n671(vec2(vW671.x+vW671.z,vW671.y*.45)*1.1);vec3 c=diffuseColor.rgb*mix(.42,1.,smoothstep(-.1,1.3,vW671.y))*mix(.72,1.08,b);
 /* yontma duvarda üst yüz ayrı parça değil: yüzey eğiminden bulunur, üst taşla aynı koyuluğa iner */
 float u=smoothstep(.55,.85,abs(normalize(cross(dFdx(vW671),dFdy(vW671))).y));c*=mix(1.,.66*mix(.8,1.1,n671(vW671.xz*3.1)),u);diffuseColor.rgb=mix(c,l671(c)*uTon671,mix(.28,.45,u));}`,
 ust_tas:`{float b=n671(vW671.xz*.8),d=n671(vW671.xz*3.1);vec3 c=diffuseColor.rgb*mix(.62,.9,b)*mix(.8,1.1,d);diffuseColor.rgb=mix(c,l671(c)*uTon671,.45);}`,
 kaya:`{vec3 c=diffuseColor.rgb;float g=max(0.,c.g-max(c.r,c.b));c.g-=g*.6;diffuseColor.rgb=c*.72*mix(.45,1.,smoothstep(-.1,1.6,vW671.y));}`,
 bitki:`{vec3 c=diffuseColor.rgb;c=mix(c,l671(c)*vec3(.72,.92,.7),.6);diffuseColor.rgb=c*mix(.3,.78,smoothstep(0.,2.6,vW671.y))*mix(.65,1.1,n671(vW671.xz*1.3+vW671.y));}`,
 ahsap:`{diffuseColor.rgb*=mix(.62,1.02,n671(vW671.xz*2.3+vW671.y*3.));}`,
 solgun:`{diffuseColor.rgb*=vec3(1.,.94,.82)*mix(.6,1.,n671(vW671.xz*4.+vW671.y*6.));}`,
 dusman:`{float L=l671(diffuseColor.rgb);diffuseColor.rgb*=mix(1.,.46,smoothstep(.16,.62,L))*mix(.55,1.,smoothstep(0.,.9,vW671.y));}`};
/* çıkışta yumuşak tavan: ışık ne kadar vurursa vursun yüzey bu parlaklığın üstünde patlamaz */
const TAVAN671={dusman:[.4,.15,.3],solgun:[.42,.15,.25],ust_tas:[.85,.05,.42],kaya:[.7,.08,.2],bitki:[.6,.05,.2],duvar:[1,.2,.2]};/* kazanç, diz, diz üstü eğim */
/* ahşap: kutunun gerçek boyuna göre doku yinelenir, damar uzun kenarı izler (uzayan çizgi doku biter) */
const UV671=`
#ifdef USE_UV
{mat4 M6=modelMatrix;
#ifdef USE_INSTANCING
 M6=M6*instanceMatrix;
#endif
 vec3 s6=vec3(length(M6[0].xyz),length(M6[1].xyz),length(M6[2].xyz)),a6=abs(normal);
 vec2 k6=a6.y>.7?s6.xz:(a6.x>.7?s6.zy:s6.xy);vec2 u6=uv;if(k6.y>k6.x){u6=u6.yx;k6=k6.yx;}
 vUv=u6*max(k6*vec2(.55,1.6),vec2(.2))+fract(M6[3].xz*.37);}
#endif
`;
/* aynı önceki kanca aynı kısa anahtarı alır; aynı kaynak metni bir kez işlenir (her yeni düşman malzemesinde 100 KB metin değiştirmek savaşta takılma yapıyordu) */
const OZ671=new Map(),MEMO671=new Map();function ozet671(t){let n=OZ671.get(t);if(n==null)OZ671.set(t,n=OZ671.size);return n;}
function yama671(m,k){if(!m||G671.seen.has(m)||!(m.isMeshStandardMaterial||m.isMeshPhongMaterial||m.isMeshLambertMaterial))return;
 G671.seen.set(m,k);G671.n.mat++;const o=m.onBeforeCompile,ok=ozet671(o.toString());
 if(k==='ahsap'&&m.map){m.map.wrapS=m.map.wrapT=THREE.RepeatWrapping;m.map.needsUpdate=true;}
 m.onBeforeCompile=function(s,r){o.call(this,s,r);s.uniforms.uTon671=G671.ton;
  const L6=MEMO671.get(k)||[],h6=L6.find(q=>q[0]===s.vertexShader&&q[1]===s.fragmentShader);if(h6){s.vertexShader=h6[2];s.fragmentShader=h6[3];return;}const v0=s.vertexShader,f0=s.fragmentShader;
  s.vertexShader='varying vec3 vW671;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>'+(k==='ahsap'?UV671:'')).replace('#include <project_vertex>',`{vec4 w6=vec4(transformed,1.);
#ifdef USE_INSTANCING
 w6=instanceMatrix*w6;
#endif
 vW671=(modelMatrix*w6).xyz;}
#include <project_vertex>`);
  s.fragmentShader=GL671.ust+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+GL671[k]).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+(k==='zemin'?'roughnessFactor=mix(roughnessFactor,.24,wet671*.85);':'')).replace('#include <output_fragment>',(TAVAN671[k]?`{outgoingLight*=${TAVAN671[k][0].toFixed(2)};float L6=l671(outgoingLight);if(L6>${TAVAN671[k][1]})outgoingLight*=(${TAVAN671[k][1]}+(L6-${TAVAN671[k][1]})*${TAVAN671[k][2]})/L6;}\n`:'')+'#include <output_fragment>');
  if(L6.length>5)L6.shift();L6.push([v0,f0,s.vertexShader,s.fragmentShader]);MEMO671.set(k,L6);};
 m.customProgramCacheKey=function(){return '671'+k+'|'+ok;};m.needsUpdate=true;}
const YM671=new THREE.Matrix4();
function tur671(m,M){const g=m.geometry.type;if(!M||M.transparent||M.isMeshBasicMaterial)return null;
 if(typeof PM!=='undefined'&&PM&&(M===PM.wood||M===PM.woodD))return m.geometry===RG.box?'ahsap':null;
 /* mum, kemik, tebeşir: dokusuz açık renkler ışıkta bembeyaz küp gibi patlıyordu */if(M.color.r*.3+M.color.g*.59+M.color.b*.11>.42&&(!M.map||(M.map.image?.width||0)<=64)&&!M.vertexColors&&!(M.emissive&&M.emissive.getHex()))return 'solgun';
 if(!m.isInstancedMesh)return null;
 if(/^Cone/.test(g)&&M.color.g>M.color.r*1.15)return 'bitki';
 if(/^Dodeca/.test(g))return 'kaya';
 if(!M.map||m.count<4)return null;
 if(g==='BufferGeometry'&&m.userData.sph12&&M.isMeshPhongMaterial&&(M.map.image?.width||0)>=512)return 'duvar';
 if(!/^Box/.test(g))return null;
 m.getMatrixAt(0,YM671);const e=YM671.elements,sy=Math.hypot(e[4],e[5],e[6]);
 if(m.geometry.parameters.height<.9)return 'zemin';
 if((M.map.image?.width||0)<512)return null;
 return sy<.6&&e[13]>.8?'ust_tas':sy>=.9?'duvar':null;}
function tara671(z){z.group.traverse(m=>{if(!m.isMesh)return;const M=Array.isArray(m.material)?m.material[0]:m.material;if(G671.seen.has(M))return;const k=tur671(m,M);if(k)yama671(M,k);});}
/* --- 9 · düşman: açık renk kısılır, ayak dibi koyulaşır; siluet göreve göre ayrılır --- */
const SIL671={archer:[.9,1.05],caster:[.88,1.09],cultist:[.92,1.04],brute:[1.13,1],knight:[1.08,1.02],bomber:[1.08,.93],fiend:[.96,.97]};
function dusmanMat671(e){const r=e&&e.rig;if(!r||!r.root||!P||r===P.rig)return;const a=PMAT671();r.root.traverse(o=>{if(!o.isMesh||!o.material)return;const M=o.material;if(Array.isArray(M)){for(const m of M)if(!a.has(m)&&!m.transparent)yama671(m,'dusman');}else if(!G671.seen.has(M)&&!a.has(M)&&!M.transparent)yama671(M,'dusman');});}
/* doğuşta, ilk derlemeden önce: malzeme iki kez derlenmez (628 aynı anda kendi kenar ışığını ekler) */
{const _k=kenarE628;kenarE628=function(e){const r=_k.apply(this,arguments);try{if(on671())dusmanMat671(e);}catch(x){}return r;};}
function dusman671(e){e.g671=1;const r=e.rig;if(!r||!r.root||r===P.rig)return;dusmanMat671(e);
 const s=!e.boss&&SIL671[String(e.t||'').replace(/^v_/,'')];if(s&&r.body){r.body.scale.x*=s[0];r.body.scale.z*=s[0];r.body.scale.y*=s[1];}G671.n.dusman++;}
function PMAT671(){const r=P&&P.rig;if(!r)return new Set();if(G671.pr===r&&G671.ps)return G671.ps;const s=new Set();r.root.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>s.add(m));});G671.pr=r;return G671.ps=s;}
/* --- 13 · harita dışı: aşağıda kaybolan mimari --- */
function bosluk671(z){if(z.kind!=='dungeon'||!z.W||z.hh671)return;z.hh671=1;const r=mulberry(((z.seed|0)^0x671b)>>>0),W=z.W,H=z.H,ay=[],ke=[],pe=[];
 const bos=(x,y)=>{for(let i=-2;i<=2;i+=2)for(let j=-2;j<=2;j+=2){const a=Math.floor(x+i),b=Math.floor(y+j);if(a>=0&&b>=0&&a<W&&b<H&&z.grid[b*W+a]===0)return false;}return true;};
 for(let gx=-9;gx<W+9;gx+=6.5)for(let gy=-9;gy<H+9;gy+=6.5){const x=gx+r()*2,y=gy+r()*2;if(!bos(x,y))continue;const top=-3.2-r()*4.5;/* arkadan öne sıra: gy artarak */ay.push([x,top,y,.75+r()*.7]);
  if(r()<.55)ke.push([x+3.25,top-.6,y,r()<.5?0:1]);if(r()<.4)pe.push([x+(r()-.5)*.5,top-1-r()*3,y+.8,r()]);}
 if(!ay.length)return;const g=new THREE.Group();g.name='bosluk671';const m4=YM671,q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3(),c=new THREE.Color(),E=new THREE.Euler();
 const T=G671.ton.value,/* 34'ün boşluk düzlemi (y −2,4) derinlik yazar: ayaklar ondan sonra, zeminden önce derinliksiz çizilir */SD={fog:false,depthTest:false,depthWrite:false},mt=new THREE.MeshBasicMaterial(SD);
 const im=(geo,mat,L,f)=>{if(!L.length)return;const o=new THREE.InstancedMesh(geo,mat,L.length);L.forEach((v,i)=>{f(v);m4.compose(p,q,s);o.setMatrixAt(i,m4);o.setColorAt(i,c);});o.renderOrder=-1;o.frustumCulled=false;o.userData.keep12=1;o.castShadow=o.receiveShadow=false;g.add(o);};
 /* yükseklikle sönen köşe rengi: tepe seçilir, gövde karanlığa karışır */
 const bg=c.copy(scene.background&&scene.background.isColor?scene.background:c.setHex(0x05070a)).clone(),geoS=(geo,k)=>{const a=geo.attributes.position,C=[];for(let i=0;i<a.count;i++){const t=Math.max(0,Math.min(1,k(a.getY(i))));C.push(t,t,t);}geo.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return geo;};
 const K=G671.kg||(G671.kg={a:geoS(new THREE.CylinderGeometry(1,1.25,1,8,4),y=>.12+.88*Math.pow(y+.5,2.2)),k:geoS(new THREE.TorusGeometry(3.1,.42,5,12,Math.PI),y=>.35+y*.2),p:new THREE.PlaneGeometry(.32,.62)});
 mt.vertexColors=true;const ton=(d)=>{const f=Math.max(.25,1+(d+3)*.09);c.setRGB(.26*T.r,.32*T.g,.38*T.b).multiplyScalar(f).add(bg);};
 im(K.a,mt,ay,v=>{ton(v[1]);q.identity();p.set(v[0],v[1]-6,v[2]);s.set(v[3],12,v[3]);});
 im(K.k,mt,ke,v=>{ton(v[1]);q.setFromEuler(E.set(0,v[3]*Math.PI/2,0));p.set(v[0]-(v[3]?3.25:0),v[1]-2.4,v[2]+(v[3]?3.25:0));s.set(1,1,1);});
 im(K.p,new THREE.MeshBasicMaterial(SD),pe,v=>{c.setHex(0xffa04a).multiplyScalar(.16+v[3]*.34);q.setFromEuler(E.set(-.5,0,0));p.set(v[0],v[1],v[2]+.4);s.set(1,1,1);});
 z.group.add(g);}
/* --- 20 · elementin yerdeki şekli: kırık çizgi, kabaran is, keskin kristal --- */
function izTex671(el){if(G671.iz[el])return G671.iz[el];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),r=mulberry(el.length*977+el.charCodeAt(0));x.translate(64,64);
 if(el==='light'){x.lineCap='round';for(let i=0;i<7;i++){let a=i/7*6.283+r()*.5,X=0,Y=0;for(const[w,col]of[[5,'rgba(70,120,190,.35)'],[1.6,'rgba(190,225,255,.95)']]){const q=mulberry(i*31+5);X=Y=0;let b=a;x.lineWidth=w;x.strokeStyle=col;x.beginPath();x.moveTo(0,0);for(let k=0;k<5;k++){b+=(q()-.5)*1.5;X+=Math.cos(b)*(6+q()*7);Y+=Math.sin(b)*(6+q()*7);x.lineTo(X,Y);}x.stroke();}}}
 else if(el==='cold'){for(let i=0;i<13;i++){const a=i/13*6.283+r()*.3,L=26+r()*32,w=3+r()*4;x.save();x.rotate(a);const g=x.createLinearGradient(6,0,L,0);g.addColorStop(0,'rgba(130,175,195,.25)');g.addColorStop(1,'rgba(215,240,248,.85)');x.fillStyle=g;x.beginPath();x.moveTo(6,-w*.4);x.lineTo(L*.7,-w);x.lineTo(L,0);x.lineTo(L*.7,w);x.lineTo(6,w*.4);x.fill();x.restore();}}
 else{for(let i=0;i<26;i++){const a=r()*6.283,d=r()*34,R0=9+r()*15,X=Math.cos(a)*d,Y=Math.sin(a)*d,g=x.createRadialGradient(X,Y,0,X,Y,R0);g.addColorStop(0,'rgba(14,9,7,.5)');g.addColorStop(1,'rgba(14,9,7,0)');x.fillStyle=g;x.fillRect(X-R0,Y-R0,R0*2,R0*2);}for(let i=0;i<30;i++){const a=r()*6.283,d=8+r()*36;x.fillStyle=`rgba(255,${110+r()*70|0},40,${.35+r()*.5})`;x.fillRect(Math.cos(a)*d,Math.sin(a)*d,1.4+r()*1.8,1.4+r()*1.8);}}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return G671.iz[el]=t;}
ON.add('hit',(e,s,res)=>{try{if(!on671()||!e||!s||!s.pk||!(res>0)||!Z||Z.kind!=='dungeon'||!P)return;let el=null,b=0;for(const k of['fire','cold','light']){const v=+s.pk[k]||0;if(v>b){b=v;el=k;}}if(!el||b<(+s.pk.phys||0))return;
 const n=performance.now();if(n-(G671.izT[el]||0)<220)return;G671.izT[el]=n;decal(izTex671(el),e.x+(Math.random()-.5)*.5,e.z+(Math.random()-.5)*.5,el==='light'?1.9:1.6,0xffffff,el==='fire'?.75:.6,el==='light'?1.1:3.5,false);G671.n.iz++;}catch(_){}},0,'g671');
/* --- 14 · kasaba pencereleri: aynı anda değil, tek tek --- */
function pencere671(){if(G671.win===null){G671.win=[];Z.group.traverse(m=>{if(m.isInstancedMesh&&m.material.isMeshBasicMaterial&&m.count>7&&m.material.color.getHex()===0xffb45a)G671.win.push(m);});}
 const L=G671.win;if(!L.length)return;const m=L[Math.random()*L.length|0],i=Math.random()*m.count|0,c=G671.wc||(G671.wc=new THREE.Color());c.setScalar(Math.random()<.22?.16:.7+Math.random()*.5);m.setColorAt(i,c);m.instanceColor.needsUpdate=true;}
/* bölge tonu: sis renginin doygunluğu, parlaklığı 1'e çekilmiş; kasaba sıcak */
function ton671(z){const T=G671.ton.value;if(z.kind==='town'){T.setRGB(1.3,.98,.68);return;}const f=scene.fog&&scene.fog.color;if(!f){T.setRGB(.95,1,1.06);return;}
 const l=f.r*.3+f.g*.59+f.b*.11||1e-4,k=.62;T.setRGB(1+(f.r/l-1)*k,1+(f.g/l-1)*k,1+(f.b/l-1)*k);T.r=Math.min(1.5,Math.max(.62,T.r));T.g=Math.min(1.35,Math.max(.7,T.g));T.b=Math.min(1.6,Math.max(.62,T.b));}
XTICK.push(dt=>{if(!Z||!Z.group||!on671())return;const z=Z;if(G671.z!==z){G671.z=z;G671.scan=3;G671.t=0;G671.win=null;}
 G671.t-=dt;if(G671.t>0)return;G671.t=.4;
 try{ton671(z);if(G671.scan>0){G671.scan--;tara671(z);bosluk671(z);}
  /* 71 sürü çizimi düşman parçalarını kendi malzeme kopyasıyla örnekler */for(const m of scene.children)if(m.isMesh&&m.name==='suru71'&&!G671.seen.has(m.material))yama671(m.material,'dusman');
  const L=z.enemies;if(L&&P){let n=0;for(const e of L)if(!e.g671&&!e.dead&&e.rig){dusman671(e);if(++n>9)break;}}
  if(z.kind==='town')pencere671();}catch(e){if(!G671.err){G671.err=1;console.warn('g671',e);}}});
window.__g671=G671;
