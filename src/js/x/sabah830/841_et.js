/* 841 · Et ve kumaş: düşman gövdeleri alçı gibi soluk durmasın. Dokunun açık grisi koyulaşır, köşe renginin kendi tonu (kan, küf, kor, is) öne çıkar;
   parlayan yerler (göz, kor) aynen kalır. 772'nin gövde kancasına tek satır eklenir: ek çizim, ek doku yok. Kapatma: ?d841=0 */
const ET841=(()=>{
 const AK=SB830.acik(841),U={value:0},H=new WeakSet();let kalkanHazir=()=>null;
 if(AK){const _k=kenar628;kenar628=function(m){const r=_k.apply(this,arguments);if(!m||H.has(m)||!m.onBeforeCompile||!(m.isMeshStandardMaterial||m.isMeshPhongMaterial||m.isMeshLambertMaterial||m.isMeshToonMaterial))return r;H.add(m);
   const o=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=function(s,g){o.call(this,s,g);if(s.fragmentShader.includes('uE841;'))return;s.uniforms.uE841=U;
    s.fragmentShader='uniform float uE841;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n if(uE841>0.){vec3 e8=diffuseColor.rgb;float l8=dot(e8,vec3(.3,.59,.11));e8=max(vec3(0.),mix(vec3(l8),e8,2.1))*(.30+.85*l8);diffuseColor.rgb=mix(diffuseColor.rgb,e8,uE841);}');};
   m.onBeforeCompile.kr628=1;m.onBeforeCompile.y671=o.y671;m.customProgramCacheKey=function(){return(k?k.call(this):'')+'|e841';};m.needsUpdate=true;return r;};
  /* kalkan küreleri: yarı saydam süt topu yerine kenarı yanan mühür kabuğu; ortası boş, düşman okunur */
  const KM={},yapKab=(c,n=SB830.gurultu())=>SB830.boya(new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:SB830.zaman,n:{value:n},c:{value:new THREE.Color(c).convertSRGBToLinear()}},
   vertexShader:'varying vec3 N,V,O;void main(){O=position;vec4 m=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-m.xyz;gl_Position=projectionMatrix*m;}',
   fragmentShader:`uniform float t;uniform sampler2D n;uniform vec3 c;varying vec3 N,V,O;void main(){float f=1.-abs(dot(normalize(N),normalize(V))),e=pow(f,3.2);float a=atan(O.z,O.x);vec4 k=texture2D(n,vec2(a*.48+t*.03,O.y*.55-t*.05));float cz=(1.-smoothstep(.0,.06,abs(k.r-.5)))*(.25+.75*f),y=(1.-smoothstep(.0,.03,abs(fract(O.y*3.+.25)-.5)))*step(.35,fract(a*2.546+floor(O.y*3.)*.37));gl_FragColor=vec4(c*(e*.55+cz*.20+y*.10*f),1.);}`}));
  const kab=c=>KM[c]||(KM[c]=yapKab(c));let provaKab=null;
  // A sampler2D of the same native type suffices for program preparation.
  // Leave the real noise texture's lazy creation and random UUID calls intact.
  kalkanHazir=()=>{if(!SB830.on())return null;if(KM[0xffe080]||provaKab)return KM[0xffe080]||provaKab;
   const n=new THREE.DataTexture(new Uint8Array([128,128,128,255]),1,1,THREE.RGBAFormat);n.needsUpdate=true;return provaKab=yapKab(0xffe080,n);};
  let kt=0;XTICK.push(dt=>{if(!SB830.on()||!Z||(kt-=dt)>0)return;kt=.3;for(const e of Z.enemies)for(const m of[e.shieldM,e.bm&&e.bm.sh])if(m&&m.isMesh&&!m.userData.k841){m.userData.k841=1;m.material=kab(m.material.color?m.material.color.getHex():0xffe080);}});
  XTICK.push(()=>{U.value=SB830.on()&&Z&&Z.kind==='dungeon'?1:0;});}
 return{U,kalkanHazir:()=>kalkanHazir()};
})();
/* Yenilikler listesine Asılı Mahzen bölümü (27_v103'e dokunmadan) */
if(typeof kmNews==='function'){const _kn=kmNews;kmNews=function(){const r=_kn.apply(this,arguments);try{const d=document.getElementById('kmnew'),s=d&&d.querySelector('.in .s');if(s&&!d.querySelector('.yen830')){const T=T16,L=[
 ['Gerçek gölge','Real shadows','Meşalen duvarlara, sütunlara ve düşmanlara takılır; gölgeler sen yürüdükçe döner.','Your torch is blocked by walls, pillars and enemies; shadows turn as you walk.'],
 ['Uçurum','The abyss','Mahzen dipsiz bir boşluğun üstünde asılı. Rengi beş katta bir değişir.','The crypt hangs over a bottomless void. Its color shifts every five floors.'],
 ['Canlı ateş','Living fire','Meşale, mangal ve ocaklar hacimli alevle yanar.','Torches, braziers and hearths burn with volumetric flame.'],
 ['Mahzen mimarisi','Architecture','Vitraylı ve kırık pencereler, taş nöbetçiler, payandalar, yere düşen renkli ışık.','Stained and broken windows, stone sentinels, buttresses, colored light on the floor.'],
 ['İz tutan kül','Ash that remembers','Adımların, darbelerin ve ateşin külde kalır.','Your steps, blows and fire stay in the ash.'],
 ['Uçuruma at','Into the abyss','Kenardaki düşmana takla at ya da ağır vur: duvardan, camdan ya da çukurdan aşağı düşer.','Roll into or heavy-hit an enemy at the edge: over the wall, through the glass, into the pit.'],
 ['Kül Kuyusu','The Ash Well','Kaledeki kuyunun içi artık gerçekten derin.','The well in the keep is now truly deep.'],
 ['Çöken arena','Collapsing arena','Patronun canı düştükçe zemin halka halka boşluğa iner.','As the boss weakens, the floor falls away ring by ring.'],
 ['Dipteki','The One Beneath','Uçurumdan bir dev bakar. Ona on beden at, payını bıraksın.','A giant watches from below. Feed it ten bodies and it leaves your share.'],
 ['Küle dönüş','Return to ash','Ölünce küle dağılır, dirilince külden toplanırsın.','You fall to ash in death and gather from ash in rebirth.']];
 s.insertAdjacentHTML('beforebegin',`<div class="s yen830">${T('Asılı Mahzen','The Hanging Crypt')}</div><ul class="yen830">${L.map(a=>`<li><b>${T(a[0],a[1])}</b>: ${T(a[2],a[3])}</li>`).join('')}</ul>`);}}catch(e){}return r;};}
/* zorlanan cihaz: kare kollayıcısı (FGOV) basamak düşürdükçe sabah paketinin saydam katmanları sırayla kapanır, toparlanınca geri gelir */
if(SB830.acik(841)&&typeof FGOV!=='undefined'){let t=0,z0=null,n0=-1,K=[];XTICK.push(dt=>{if((t-=dt)>0||!Z||!Z.group)return;t=.6;const C=Z.group.children;if(z0!==Z||n0!==C.length){z0=Z;n0=C.length;K=C.filter(o=>o.name==='sis832'||o.name==='kivilcim832'||o.name==='huz834');}
 const l=FGOV.lv|0;for(const o of K)o.visible=l<(o.name==='huz834'?3:2);if(typeof IZ835!=='undefined')IZ835.dur=l>=4?1:0;if(typeof GLG831!=='undefined')GLG831.dur=l>=5?1:0;});}
