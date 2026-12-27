/* 1036 · Netlik: göz neye bakacağını bilsin (Emre, 26 Ara: "nesneleri ayırt etmek zor, göz yoruyor"; efektler %60 kısık, cümbüş ancak ileri oyunda).
   Zemin/beden  düşman ve kahraman zeminden hep bir basamak açık; ortam soğuk gri, düşman sıcak, kahraman kemik rengi (678 gölgelendiricisi, d678[34].w)
   Beden işareti düşman gövdesi 678'e yeniden 'beden' diye bildirilir (ISK36); 760'tan beri zemin sanılıp karartılıyordu
   Gövde        açıklık eklenmez (pus yapıyordu): kontrast, doygunluk, arkadan kenar ışığı, maden parlaması; seçili düşman bir kademe öne çıkar
   Dış çizgi    708'in bir piksellik hattı mahzende koyu ve %22 opak. Sandık, kapı ve ganimet 1156'nın işi
   Dövüş        yağmur, kül, yer çizimleri ve vitray yansıması dövüşte geri çekilir, bitince döner (d678[35].w)
   Efekt        alan efektlerinin opaklığı ALAN03 ile: 25. kata kadar bugünkünün %40'ı, 100. katta tamamı. Uyarı halkaları, mermiler ve hasar aynı
   Yalnız mahzen. Yeni ışık, geçiş, çizim ya da kare başına nesne yok. Kapatma: ?c1036=0 */
function kisma1036(kat){if(/[?&]c1036=0\b/.test(location.search))return 1;const k=((kat|0)-25)/75;const o=.4+.6*(k<0?0:k>1?1:k);return LOW||MOBILE?o:o*o;/* masaüstünde karışım doğrusal ışıkta: göze %40 için kare (bkz. 1075) */}
const NETLIK1036=(()=>{
 const AK=acik710(1036),S={z:null,c:0,h:0,t:0,bek:0,L:[],e:null,v:null,vt:-9,st:0,hk:0,al:-1,ab:0,err:null};
 const TB=ALAN03/kisma1036(1);/* cihazın kendi payı: telefon .7, masaüstü .5 */
 if(!AK||typeof CEHRE678==='undefined')return S;
 const D=CEHRE678.D,HM=typeof MUREKKEP708!=='undefined'&&MUREKKEP708.HM;
 /* çizgi rengi: h36.z 0 = toplu düşman (1011), 1 = mahzende tek çizilen gövde (kahramana yakınsa kemik), 2 = kasaba, eski siyah hat */
 if(HM){HM.uniforms.h36={value:new THREE.Vector3(0,0,2)};
  HM.vertexShader=HM.vertexShader.replace('uniform vec2 k;','uniform vec2 k;uniform vec3 h36;varying float v36;').replace('vec3 n=normalMatrix*objectNormal;','v36=h36.z>1.5?2.:h36.z>.5?1.-smoothstep(.7,1.,distance((modelMatrix*vec4(transformed,1.)).xz,h36.xy)):0.;vec3 n=normalMatrix*objectNormal;');
  HM.fragmentShader='uniform float a;varying float v36;void main(){gl_FragColor=v36>1.5?vec4(.012,.008,.006,a):vec4(mix(vec3(.050,.012,.008),vec3(.010,.013,.020),v36),.22);\n#include <encodings_fragment>\n}';HM.needsUpdate=true;}
 /* 678'e haber: bu program iskeletli bir gövde çizer */
 {const M=THREE.Material.prototype,_b=M.onBuild;M.onBuild=function(o,p){_b.apply(this,arguments);if(p&&p.skinning&&p.fragmentShader&&p.fragmentShader.includes('#define B678'))p.fragmentShader='#define ISK36\n'+p.fragmentShader;};}
 if(FXG.ring)FXG.ring=new THREE.RingGeometry(.94,1,64);/* yer halkaları inceldi */
 /* yerdeki durağan süs çizimleri: kat kurulunca bir kez toplanır; uyarı halkaları sonradan doğduğu için girmez */
 function topla(z){S.L.length=0;const G=new Set();for(const i of z.inter||[])if(i&&i.g)G.add(i.g);
  for(const o of z.group.children){const m=o.material;if(!o.isMesh||o.name||G.has(o)||o.count>40||Array.isArray(m)||!m||!m.isMeshBasicMaterial||!m.transparent||!m.map||m.opacity<.5||o.position.y>.08||o.userData.z13||S.L.some(q=>q.m===m))continue;S.L.push({m,o:m.opacity,w:m.opacity});}}
 let DS=null;/* 1150 bu dosyadan sonra yüklenir: ilk oyun karesinde bağlanır */
 /* seçili düşman: kilit, yoksa son vurulan (2,5 sn), yoksa bakılan yönde en yakın saldıran. Kahramana hazırlanan darbe 1150'nin kızıl kenarında */
 function bul(){const k=typeof INP!=='undefined'&&INP.lockE;if(k&&!k.dead)return k;if(S.v&&!S.v.dead&&!S.v.gone&&T-S.vt<2.5)return S.v;let b=null,bd=1e9;const fx=Math.sin(P.face||0),fz=Math.cos(P.face||0);
  for(const e of Z.enemies){if(e.dead||e.gone||e.ally||!e.aggro)continue;const x=e.x-P.x,z=e.z-P.z,d=Math.hypot(x,z);if(d>8)continue;const q=d*(1.6-(x*fx+z*fz)/(d||1));if(q<bd){bd=q;b=e;}}return b;}
 function sec(dt){if((S.st-=dt)<=0||S.e&&(S.e.dead||S.e.gone)){S.st=.15;const n=bul();if(n!==S.e){S.e=n;S.hk=0;}}
  if(S.e){S.hk=Math.min(1,S.hk+dt*5);D[147]=S.e.x;D[151]=S.e.z;}else S.hk=0;}
 ON.add('hit',e=>{if(e&&!e.dead){S.v=e;S.vt=T;S.st=0;}},0,'netlik1036');
 function birak(){S.e=S.v=null;S.hk=0;if(DS)DS.dl=1;D[139]=D[143]=0;UD1036.value=1;if(HM)HM.uniforms.h36.value.z=2;}
 XTICK.push(dt=>{if(S.err)return;try{
  if(!Z||!P||MODE!=='play'||Z.kind!=='dungeon'||!CEHRE678.on()){birak();if(Z!==S.z){S.z=Z;S.L.length=0;S.bek=0;}return;}
  if(Z!==S.z){S.z=Z;S.L.length=0;S.bek=.4;S.c=0;S.al=-1;ALAN03=UA1036.value=TB*kisma1036(Z.floor);}
  if(S.bek>0&&(S.bek-=dt)<=0)topla(Z);
  if((S.t-=dt)<=0){S.t=.25;let n=0;for(const e of Z.enemies)if(!e.dead&&!e.ally&&e.aggro&&Math.abs(e.x-P.x)+Math.abs(e.z-P.z)<14){n=1;break;}S.h=n;}
  S.c+=(S.h-S.c)*Math.min(1,dt*(S.h?2.2:.7));if(!DS&&typeof SAHNE1150!=='undefined')DS=SAHNE1150.S;sec(dt);D[139]=1+S.hk;D[143]=S.c;if(DS)DS.dl=.3;UD1036.value=1-.75*S.c;
  if(HM)HM.uniforms.h36.value.set(P.x,P.z,1);
  const h=CEHRE678.S.hava;if(h){const u=h.material.uniforms.al;if(u.value!==S.al)S.ab=u.value;u.value=S.al=S.ab*(1-.8*S.c);}
  const k=.75-.4*S.c;for(let i=0;i<S.L.length;i++){const q=S.L[i];if(q.m.opacity!==q.w)q.o=q.m.opacity;q.m.opacity=q.w=q.o*k;}
 }catch(e){S.err=String(e&&e.stack||e);birak();console.warn('c1036',e);}});
 return S;
})();
