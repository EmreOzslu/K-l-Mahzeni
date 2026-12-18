/* ================= 628 · Opus A sanat/ses dilimleri (brif P092, P057, P056, P060, P059, P061, P095) =================
 Kapatma: SET.s628adim / s628esik / s628kan / s628derin / s628duvar / s628kontrast / s628buyu = false (+saveSet()), ya da adreste ?s628=0 (oturumluk, hepsi). Yeni asset, ışık, ağ isteği yok.
 adim: mahzende her adımda iki ayrı ses çalıyordu: 10_main'in zaman tabanlı sfx('step') (kayıtlı stepS örneği)
 ve 77_r2'nin mesafe tabanlı stepSnd7 (sentetik gürültü). Mahzende yalnız kayıtlı örnek kalır; üstüne
 ince sınıf katmanı eklenir: Şövalye/Arbaletçi'ye metal şıkırtı, diğerlerine yumuşak kumaş. Sağ/sol adım
 hafif stereo ayrılır. Şehir dokunulmaz (583 orada zaten tek kaynağa indiriyor). */
const S628={off:/[?&]s628=0\b/.test(location.search),foot:0,n:{step:0,adim:0,katman:0}};
function on628(k){return !S628.off&&!(typeof SET!=='undefined'&&SET['s628'+k]===false);}
function dun628(){return typeof Z!=='undefined'&&Z&&Z.kind==='dungeon';}

/* --- adim: mahzende tek adım kaynağı + sınıf katmanı --- */
{const base=sfx;sfx=function(k){const r=base.apply(this,arguments);if(k==='step'){S628.n.step++;try{if(on628('adim')&&dun628()&&!P.riding)layer628();}catch(e){}}return r;};}
{const base=stepSnd7;stepSnd7=function(){S628.n.adim++;if(on628('adim')&&dun628())return;return base.apply(this,arguments);};}
function layer628(){
 if(typeof AU==='undefined'||!AU.ctx||!SET.sound||!AU.nb)return;
 const c=AU.ctx,t=c.currentTime,heavy=P.cls==='sovalye'||P.cls==='arbalet',side=(S628.foot^=1)?.09:-.09;
 const s=c.createBufferSource();s.buffer=AU.nb;const f=c.createBiquadFilter(),g=c.createGain();
 let out=g;if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=side;g.connect(p);out=p;}
 if(heavy){f.type='bandpass';f.frequency.value=R(5200,6400);f.Q.value=6;g.gain.setValueAtTime(.0001,t+.02);g.gain.linearRampToValueAtTime(.018,t+.03);g.gain.exponentialRampToValueAtTime(.0005,t+.11);}
 else{f.type='bandpass';f.frequency.value=R(650,850);f.Q.value=.8;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.022,t+.025);g.gain.exponentialRampToValueAtTime(.0005,t+.13);}
 s.connect(f);f.connect(g);out.connect(AU.m);s.start(t,Math.random()*.5);s.stop(t+.16);S628.n.katman++;
}

/* ================= P057 · boss/Lord arenası öncesi eşik (anahtar: SET.s628esik) =================
 57_bossroom arenaya adım atılınca (merkeze uzaklık < r-2.2) kapıyı mühürleyip boss'u başlatıyor; bu çizgi
 görünmüyordu. Mühürden önce o yarıçapa kesikli, soluk kül rengi bir taş çizgi (kırmızı değil: tehlike
 uyarılarıyla yarışmasın) ve arena ağzına iki sancak konur. Çizgi mühürle birlikte söner. Bir kez, çizgiye
 4 m kala alçak bir uğultu çalar. Mekaniğe, yarıçapa, boss AI'sine ve kapı kurtarmaya dokunulmaz.
 Bütçe: 2 çizim çağrısı (çizgi + sancaklar), yeni ışık yok. */
function esikGeo628(r,n){const P3=[],I=[];const w=.09;
 for(let i=0;i<n;i++){const a0=i/n*Math.PI*2,a1=a0+.62/n*Math.PI*2,b=P3.length/3;
  for(const a of [a0,a1])for(const rr of [r-w,r+w])P3.push(Math.cos(a)*rr,0,Math.sin(a)*rr);
  I.push(b,b+2,b+1,b+1,b+2,b+3);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P3,3));g.setIndex(I);return g;}
function sancakGeo628(pts,ux,uz){const P3=[],C=[],I=[];
 const quad=(ax,ay,az,bx,by,bz,h,c)=>{const b=P3.length/3;P3.push(ax,ay,az,bx,by,bz,ax,ay+h,az,bx,by+h,bz);for(let k=0;k<4;k++)C.push(...c);I.push(b,b+1,b+2,b+1,b+3,b+2);};
 const pole=[.16,.12,.1],cloth=[.34,.09,.06],hem=[.62,.48,.32];
 for(const p of pts){const x=p.x,z=p.z;
  quad(x-ux*.05,0,z-uz*.05,x+ux*.05,0,z+uz*.05,2.5,pole);
  quad(x-ux*.36,1.05,z-uz*.36,x+ux*.36,1.05,z+uz*.36,1.3,cloth);
  quad(x-ux*.36,.93,z-uz*.36,x+ux*.36,.93,z+uz*.36,.12,hem);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P3,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g;}
function esikKur628(z){
 const a=z.arena,s=(z.rooms||[])[0];if(!a||!s)return;
 let dx=s.cx+.5-a.x,dz=s.cy+.5-a.z;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d;
 const ring=new THREE.Mesh(esikGeo628(a.r-2.2,56),new THREE.MeshBasicMaterial({color:0xd9ccb4,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide}));
 ring.position.set(a.x,.035,a.z);ring.renderOrder=1;ring.frustumCulled=false;
 const mx=a.x+dx*(a.r+.4),mz=a.z+dz*(a.r+.4),ux=-dz,uz=dx;
 const ban=new THREE.Mesh(sancakGeo628([{x:mx+ux*2.05,z:mz+uz*2.05},{x:mx-ux*2.05,z:mz-uz*2.05}],dx,dz),new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
 z.group.add(ring,ban);z.s628esik={ring,ban,hum:0,fade:1};
}
XTICK.push(dt=>{
 const z=Z;if(!z||!z.arena||!z.group||!P)return;
 if(!on628('esik')){if(z.s628esik){z.s628esik.ring.visible=z.s628esik.ban.visible=false;}return;}
 if(!z.s628esik){try{esikKur628(z);}catch(e){z.s628esik={ring:{visible:0,material:{}},ban:{},hum:1,fade:0,bad:1};}}
 const E=z.s628esik;if(E.bad)return;E.ban.visible=true;
 const want=z.sealed||(z.bossE&&z.bossE.dead)||(z.lord&&z.lord.dead)?0:1;
 E.fade+=(want-E.fade)*Math.min(1,dt*4);E.ring.material.opacity=.5*E.fade;E.ring.visible=E.fade>.02;
 if(want&&!E.hum){const r=Math.hypot(P.x-z.arena.x,P.z-z.arena.z)-(z.arena.r-2.2);
  if(r<4&&r>0){E.hum=1;try{if(AU.ctx&&SET.sound){nz(1.1,140,.07,.7,60,'lowpass');tone(49,1.2,'sine',.05,41);}}catch(e){}}}
});

/* ================= P056 · zemindeki kan tehlike kırmızısıyla yarışmasın (anahtar: SET.s628kan) =================
 Mahzende TEX.blood lekeleri (oda süsü olarak 06_world'ün kalıcı .75 opak lekeleri ve vuruş/ölüm kanı .85-.9) zemin
 karesinde parlak kırmızı noktalar olarak okunuyor; düşman ateş havuzları ve tehlike uyarıları da kırmızı-turuncu.
 Bu lekelerin opaklığı yarıya iner; renk, boyut, yer ve tehlike alanlarının hiçbir değeri değişmez. Renk değişikliği
 denendi: malzeme rengi sonradan beyaza dönüyordu (CI ölçümü), dokunun kendisi koyu kırmızı olduğu için çarpım zaten
 ton kaydırmıyordu; bırakıldı. Dokunulmayanlar: renk verilmiş kan (21_fun2'nin iyileştiren kan gölü 0x8a0a0a),
 el yapımı katlar (hand557) ve şehir. */
{const base=decal;decal=function(tex,x,z,size,col,op,life){
 try{const ZZ=arguments[8]||Z;if(on628('kan')&&ZZ&&ZZ.kind==='dungeon'&&ZZ.hand557!==1&&TEX.blood&&TEX.blood.includes(tex)&&col===0xffffff){
  const a=Array.from(arguments);a[5]=(op||1)*.5;return base.apply(this,a);}}catch(e){}
 return base.apply(this,arguments);};}

/* ================= P060 · derin katlar (31–50) okunaklı biçimde yabancılaşır (anahtar: SET.s628derin) =================
 Taban (CI 49824882727, 49836309058): 24_layouts ruh halini tohumdan seçiyor, derinlikten bağımsız; 41 ve 49 ikisi de
 "Kan Işığı", yani en kalabalık katlar düşman ateşi ve tehlike uyarısıyla aynı kırmızıya boyanıyor. Sis rengini hafifçe
 kaydırmak karede görünmedi (geri alındı). Burada seçim listesi değişir: 31–40'ta kırmızı çıkar, bildik soğuk ruh halleri
 yanına bir mor-kül eklenir; 41–50'de yeni derin set (mor kül, kükürt buğusu, kemik ayazı) baskın olur, Zifiri yok.
 Liste uzunluğu aynı kalır, seçim aynı tohum karmasıyla, liste kat/4 kadar döndürülerek yapılır (sabit eşleme 41 ve 49'u
 aynı ruh haline düşürüyordu); yalnız sis/ışık rengi ve ışık çarpanı. Oda, doku, düşman,
 ganimet, portal, tehlike rengi ve zorluk değişmez. 250 katlık sırada her 50'lik bölümün 31–50'si için geçer. */
const D628=(()=>{const M={};for(const m of MOODS)if(m)M[m.n]=m;
 const mor={n:'Mor Kül',fog:0x2a2038,fm:.45,h:.95,lt:0xb49cff},kuk={n:'Kükürt Buğusu',fog:0x0f3532,fm:.45,h:.95,lt:0x5fe0c8},
  kem={n:'Kemik Ayazı',fog:0x34363f,fm:.5,h:.9,lt:0xd6dcff};
 return {a:[null,M['Sisli'],M['Buz Nefesi'],M['Zifiri'],mor,M['Altın Toz'],M['Buz Nefesi'],mor],
  b:[mor,kuk,kem,M['Buz Nefesi'],mor,kuk,kem,M['Sisli']]};})();
function derinSet628(f){const d=((((f|0)||1)-1)%50)+1;if(d<=30)return null;const L=d<=40?D628.a:D628.b,k=d>>2;return L.map((_,i)=>L[(i+k)%L.length]);}
{const base=enterFloor;enterFloor=function(f,s){const L=on628('derin')?derinSet628(f):null;let eski=null;
 if(L&&L.length===MOODS.length){eski=MOODS.slice();for(let i=0;i<L.length;i++)MOODS[i]=L[i];}
 try{return base.apply(this,arguments);}finally{if(eski)for(let i=0;i<eski.length;i++)MOODS[i]=eski[i];}};}
/* kanıt hattı için: aynı sahnede iki seçimi karşılaştırmak (oyun akışı kullanmaz) */
window.__s628={derinMood:(f,seed,ac)=>{const L=(ac&&derinSet628(f))||MOODS;return L[(Math.imul(seed||1,2654435761)>>>0)%L.length];}};

/* ================= P059 (kısmi) · duvar üstündeki krem rengi söner (anahtar: SET.s628duvar) =================
 Kaynak: 06_world üst taşları (ACTMAT[act].cap, MeshPhong). Krem, malzemenin rengi değil parlama (specular 0x111111, shininess 6)
 ve öz ışık (0x1a1410) payı: aynı sahnede renk ×.08 krem kalıyor, parlama ve öz ışık 0 olunca üstler koyu taşa dönüyor
 (CI 49871047455 ve 49877365393, kat 20). Bu yüzden açıkken yalnız bu ikisi sıfırlanır, renk ve doku aynen kalır.
 Malzeme bölüme özgü ve yalnız mahzenlerde kullanılıyor; kasaba, açık hava ve dünya hariç. Kapatınca kayıtlı değerlere döner;
 başka modül değerleri değiştirirse yeni değer taban kabul edilir. */
function duvar628(z,ac){const M=typeof ACTMAT!=='undefined'&&ACTMAT[z.act];const m=M&&M.cap;if(!m||!m.specular||!m.emissive)return null;const u=m.userData;
 const s=m.specular.getHex(),e=m.emissive.getHex();
 if(u.s628on===ac&&s===u.s628ss&&e===u.s628es)return m;
 if(u.s628ss==null||s!==u.s628ss||e!==u.s628es){u.s628s=s;u.s628e=e;}
 m.specular.setHex(ac?0:u.s628s);m.emissive.setHex(ac?0:u.s628e);u.s628on=ac;u.s628ss=m.specular.getHex();u.s628es=m.emissive.getHex();return m;}
XTICK.push(()=>{const z=Z;if(!z||z.kind!=='dungeon'||z.world||(ACTS[z.act]&&ACTS[z.act].outdoor))return;try{duvar628(z,on628('duvar'));}catch(e){}});
window.__s628.duvar=(ac)=>{const z=Z;if(!z)return null;const m=duvar628(z,ac);return m?{acik:m.userData.s628on,par:m.specular.getHexString(),oz:m.emissive.getHexString(),renk:m.color.getHexString()}:null;};

/* ================= P061 (kısmi) · düşmanlara soğuk, ince kenar ışığı (anahtar: SET.s628kontrast) =================
 Ölçüm (CI 50010041625, iki sınıf, Mahzen 1–5 ve kat 12–41, 46 kare; sRGB parlaklık, 0–255): oyuncu 162, düşman 124, oyuncu
 çevresindeki aydınlık zemin lekeleri (p90) 119, zemin ortası 44, arka plan 20. Oyuncu her karede en parlak; düşman ise 29
 düşmanlı karenin 11'inde aydınlık zeminin altında kalıyor, sıcak meşale zemininde eriyor. Genel keskinlik/doygunluk artırılmaz;
 yalnız düşman gövdesinin görüşe yan bakan kenarına soğuk, kısık bir öz ışık eklenir (yüzey ortası, doku, karanlık noktalar
 değişmez). Oyuncu ve NPC'ler hariç. Malzeme başına bir kez gölgelendirici eki; kapatınca çarpan 0 olur, yeniden derleme yok.
 İlk kez görülen düşman türünde bir kez derleme maliyeti olabilir (cihazda ölçülmedi). */
const KR628={u:{value:new THREE.Color(0x2a3a52)},on:0,set:new WeakSet()};
function kenar628(m){if(!m||KR628.set.has(m)||!(m.isMeshStandardMaterial||m.isMeshPhongMaterial||m.isMeshLambertMaterial||m.isMeshToonMaterial))return;
 KR628.set.add(m);const prev=m.onBeforeCompile,key=m.customProgramCacheKey;
 m.onBeforeCompile=function(sh,r){if(typeof prev==='function')prev.call(this,sh,r);sh.uniforms.uRim628=KR628.u;
  sh.fragmentShader='uniform vec3 uRim628;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n {float k628=1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.);totalEmissiveRadiance+=uRim628*(k628*k628*k628);}');};
 m.customProgramCacheKey=function(){return (key?key.call(this):'')+'|kr628';};m.needsUpdate=true;}
function kenarE628(e){try{const r=e&&e.rig&&e.rig.root;if(!r)return;const pm=new Set();if(P&&P.rig&&P.rig.root)P.rig.root.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>pm.add(m));});
 r.traverse(o=>{if(!o.isMesh||!o.material)return;for(const m of [].concat(o.material))if(!pm.has(m))kenar628(m);});}catch(err){}}
{const base=spawnEnemy;spawnEnemy=function(){const e=base.apply(this,arguments);if(e)kenarE628(e);return e;};}
XTICK.push(()=>{const v=on628('kontrast')?1:0;if(v!==KR628.on){KR628.on=v;KR628.u.value.setHex(v?0x2a3a52:0);}});
window.__s628.kontrast=(ac)=>{KR628.on=ac?1:0;KR628.u.value.setHex(ac?0x2a3a52:0);let n=0;for(const e of (Z&&Z.enemies)||[]){kenarE628(e);n++;}return {acik:!!ac,dusman:n,renk:KR628.u.value.getHexString()};};

/* --- buyu (P095): mahzende buz/şimşek büyüleri krem-beyaz okunuyordu.
 Ölçüm (CI 50272481481): beş büyüde soğuk tonlu piksel binde 0-1,3; değişen piksellerin tonu ~40°.
 Yalnız paleti maviye çekmek yetmedi (CI 50273146201, binde 0-3): soluk soğuk renkler toplamalı
 karışım + ACES altında üst üste binip beyaza doyuyor, zincir/ışının asıl çizgi ve ışığı sabit renkli.
 Burada sunum katmanı sarılır, oyun mantığı değişmez: kıvılcım (C_ICE/C_LIT öğeleri), addFx ağları,
 boltFx, addLight ve yer halkası. Soluk soğuk renk (mavi baskın, en düşük kanal > .5) aynı tonda
 doygun ve daha koyu yapılır; sıcak/nötr renklere dokunulmaz. Palet ortak olduğu için düşmanların
 buz/şimşek efektleri de aynı rengi alır. Yalnız mahzen. Kapatma: SET.s628buyu=false. --- */
const BY628={hsl:{h:0,s:0,l:0},
 ice:[[.1,.36,.85],[.22,.52,.95],[.06,.26,.78]],lit:[[.34,.3,.95],[.5,.44,1],[.28,.24,.85]],map:null};
function soguk628(c){return c&&c.b>=c.r+.03&&Math.min(c.r,c.g,c.b)>.5;}
function doyur628(c,l){c.getHSL(BY628.hsl);c.setHSL(BY628.hsl.h,Math.max(BY628.hsl.s,.82),Math.min(BY628.hsl.l,l));return c;}
function byAcik628(){return on628('buyu')&&dun628();}
function byMap628(){if(BY628.map||typeof C_ICE==='undefined')return BY628.map;const m=new Map();
 for(let i=0;i<3;i++){m.set(C_ICE[i],BY628.ice[i]);m.set(C_LIT[i],BY628.lit[i]);}return BY628.map=m;}
{const base=PA.emit;PA.emit=function(x,y,z,vx,vy,vz,life,size,col){
  if(col&&byAcik628()){const r=(byMap628()||new Map()).get(col);if(r)arguments[8]=r;}
  return base.apply(this,arguments);};}
function byMat628(m){if(!m||!m.color)return;
 if(m.blending===THREE.AdditiveBlending&&soguk628(m.color))doyur628(m.color,.42);}
{const base=addFx;addFx=function(mesh){try{if(mesh&&byAcik628()){
  if(mesh.name==='spell282-ice-shards'){if(mesh.material&&mesh.material.color)mesh.material.color.setHex(0x6c9cf0);}
  else mesh.traverse(o=>{if(o.material)[].concat(o.material).forEach(byMat628);});}}catch(e){}
 return base.apply(this,arguments);};}
{const c=new THREE.Color(),base=boltFx;boltFx=function(pts,col){try{if(col!=null&&byAcik628()){c.set(col);if(soguk628(c))arguments[1]=doyur628(c,.5).getHex();}}catch(e){}
 return base.apply(this,arguments);};}
{const c=new THREE.Color(),base=addLight;addLight=function(x,y,z,col){try{if(col!=null&&byAcik628()){c.set(col);if(soguk628(c))arguments[3]=doyur628(c,.5).getHex();}}catch(e){}
 return base.apply(this,arguments);};}
{const c=new THREE.Color(),base=ringFx;ringFx=function(x,z,col){const m=base.apply(this,arguments);
 try{if(m&&m.material&&col!=null&&byAcik628()){c.set(col);if(c.b>c.r+.03)m.material.color.copy(doyur628(c,.45));}}catch(e){}
 return m;};}
window.__s628.buyu=(ac)=>{SET.s628buyu=!!ac;return {acik:byAcik628(),buz:byMap628()?BY628.ice[0]:null};};
