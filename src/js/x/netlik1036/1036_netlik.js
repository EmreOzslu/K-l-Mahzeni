/* 1036 · Netlik: göz neye bakacağını bilsin (Emre, 26 Ara: "nesneleri ayırt etmek zor, göz yoruyor"; efektler %60 kısık, cümbüş ancak ileri oyunda).
   Zemin/beden  düşman ve kahraman zeminden hep bir basamak açık; ortam soğuk gri, düşman sıcak, kahraman kemik rengi (678 gölgelendiricisi, d678[34].w)
   Beden işareti düşman gövdesi 678'e yeniden 'beden' diye bildirilir (ISK36); 760'tan beri zemin sanılıp karartılıyordu
   Dış çizgi    708'in bir piksellik siyah hattı mahzende renk alır: karanlıkta da seçilir. Sandık, kapı ve ganimet 1156'nın işi
   Dövüş        yağmur, kül, yer çizimleri ve vitray yansıması dövüşte geri çekilir, bitince döner (d678[35].w)
   Efekt        alan efektlerinin opaklığı ALAN03 ile: 25. kata kadar bugünkünün %40'ı, 100. katta tamamı. Uyarı halkaları, mermiler ve hasar aynı
   Yalnız mahzen. Yeni ışık, geçiş, çizim ya da kare başına nesne yok. Kapatma: ?c1036=0 */
function kisma1036(kat){if(/[?&]c1036=0\b/.test(location.search))return 1;const k=((kat|0)-25)/75;const o=.4+.6*(k<0?0:k>1?1:k);return LOW||MOBILE?o:o*o;/* masaüstünde karışım doğrusal ışıkta: göze %40 için kare (bkz. 1075) */}
const NETLIK1036=(()=>{
 const AK=acik710(1036),S={z:null,c:0,h:0,t:0,bek:0,L:[],al:-1,ab:0,err:null};
 const TB=ALAN03/kisma1036(1);/* cihazın kendi payı: telefon .7, masaüstü .5 */
 if(!AK||typeof CEHRE678==='undefined')return S;
 const D=CEHRE678.D,HM=typeof MUREKKEP708!=='undefined'&&MUREKKEP708.HM;
 /* çizgi rengi: h36.z 0 = toplu düşman (1011), 1 = mahzende tek çizilen gövde (kahramana yakınsa kemik), 2 = kasaba, eski siyah hat */
 if(HM){HM.uniforms.h36={value:new THREE.Vector3(0,0,2)};
  HM.vertexShader=HM.vertexShader.replace('uniform vec2 k;','uniform vec2 k;uniform vec3 h36;varying float v36;').replace('vec3 n=normalMatrix*objectNormal;','v36=h36.z>1.5?2.:h36.z>.5?1.-smoothstep(.7,1.,distance((modelMatrix*vec4(transformed,1.)).xz,h36.xy)):0.;vec3 n=normalMatrix*objectNormal;');
  HM.fragmentShader='uniform float a;varying float v36;void main(){gl_FragColor=v36>1.5?vec4(.012,.008,.006,a):vec4(mix(vec3(.40,.115,.06),vec3(.46,.43,.37),v36),.8);\n#include <encodings_fragment>\n}';HM.needsUpdate=true;}
 /* 678'e haber: bu program iskeletli bir gövde çizer */
 {const M=THREE.Material.prototype,_b=M.onBuild;M.onBuild=function(o,p){_b.apply(this,arguments);if(p&&p.skinning&&p.fragmentShader&&p.fragmentShader.includes('#define B678'))p.fragmentShader='#define ISK36\n'+p.fragmentShader;};}
 if(FXG.ring)FXG.ring=new THREE.RingGeometry(.94,1,64);/* yer halkaları inceldi */
 /* yerdeki durağan süs çizimleri: kat kurulunca bir kez toplanır; uyarı halkaları sonradan doğduğu için girmez */
 function topla(z){S.L.length=0;const G=new Set();for(const i of z.inter||[])if(i&&i.g)G.add(i.g);
  for(const o of z.group.children){const m=o.material;if(!o.isMesh||o.name||G.has(o)||o.count>40||Array.isArray(m)||!m||!m.isMeshBasicMaterial||!m.transparent||!m.map||m.opacity<.5||o.position.y>.08||o.userData.z13||S.L.some(q=>q.m===m))continue;S.L.push({m,o:m.opacity,w:m.opacity});}}
 function birak(){D[139]=D[143]=0;UD1036.value=1;if(HM)HM.uniforms.h36.value.z=2;}
 XTICK.push(dt=>{if(S.err)return;try{
  if(!Z||!P||MODE!=='play'||Z.kind!=='dungeon'||!CEHRE678.on()){birak();if(Z!==S.z){S.z=Z;S.L.length=0;S.bek=0;}return;}
  if(Z!==S.z){S.z=Z;S.L.length=0;S.bek=.4;S.c=0;S.al=-1;ALAN03=UA1036.value=TB*kisma1036(Z.floor);}
  if(S.bek>0&&(S.bek-=dt)<=0)topla(Z);
  if((S.t-=dt)<=0){S.t=.25;let n=0;for(const e of Z.enemies)if(!e.dead&&!e.ally&&e.aggro&&Math.abs(e.x-P.x)+Math.abs(e.z-P.z)<14){n=1;break;}S.h=n;}
  S.c+=(S.h-S.c)*Math.min(1,dt*(S.h?2.2:.7));D[139]=1;D[143]=S.c;UD1036.value=1-.75*S.c;
  if(HM)HM.uniforms.h36.value.set(P.x,P.z,1);
  const h=CEHRE678.S.hava;if(h){const u=h.material.uniforms.al;if(u.value!==S.al)S.ab=u.value;u.value=S.al=S.ab*(1-.8*S.c);}
  const k=.75-.4*S.c;for(let i=0;i<S.L.length;i++){const q=S.L[i];if(q.m.opacity!==q.w)q.o=q.m.opacity;q.m.opacity=q.w=q.o*k;}
 }catch(e){S.err=String(e&&e.stack||e);birak();console.warn('c1036',e);}});
 return S;
})();
