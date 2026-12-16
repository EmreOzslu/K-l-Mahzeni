/* ================= 628 · Opus A sanat/ses dilimleri (brif P092, P057, P056, P060, P059) =================
 Kapatma: SET.s628adim / s628esik / s628kan / s628derin / s628duvar = false (+saveSet()), ya da adreste ?s628=0 (oturumluk, hepsi). Yeni asset, ışık, ağ isteği yok.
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

/* ================= P059 (kısmi) · duvar üstü taşları koyulaşır (anahtar: SET.s628duvar) =================
 Taban (CI 49836309058): mahzenlerde duvar üstleri karanlık zeminde en parlak yüzey, krem görünüyor. Kaynak 06_world: üst
 taşlar ayrı katman (ACTMAT[act].cap; 99zzz_perf12 bunları parçalara böler), açık renk doku + sıcak öz ışık 0x1a1410 +
 tepeden gelen ışığa bakan düz yüzey. Malzeme girdileriyle denemeler karede görünmedi: örnek rengi ×.6 (7371c19), malzeme
 rengi ×.55 (96ccba0), tarama ile renk ×.08 (CI 49871047455), parlama payı ×.3 (7c5365b). Yüzey o kadar çok ışık alıyor ki ACES
 ton eşlemesi (pozlama 1.3) farkı yutuyor. Bu yüzden yalnız üst taş malzemesinin gölgelendiricisine, en sonda tek bir çarpan
 eklenir (uDv628, ana gövdenin son satırı; ton eşleme parçasının arkasına koyma denemesi 391426b karede görünmedi): açıkken .45, kapalıyken 1. Önceki onBeforeCompile zincirlenir, program anahtarı ayrılır ki duvar
 gövdesi aynı programı paylaşmasın. Malzeme bölüme (act) özgü ve yalnız mahzenlerde kullanılıyor; kasaba, açık hava ve dünya
 hariç. Doku, ışık, renkler değişmez. */
const DV628={k:.45,u:{value:1}};
function duvar628(z,ac){const M=typeof ACTMAT!=='undefined'&&ACTMAT[z.act];const m=M&&M.cap;if(!m||!m.color)return null;const u=m.userData;
 if(u.s628obc!==m.onBeforeCompile||m.onBeforeCompile==null){const prev=m.onBeforeCompile,key=m.customProgramCacheKey;
  m.onBeforeCompile=function(sh,r){if(typeof prev==='function')prev.call(this,sh,r);sh.uniforms.uDv628=DV628.u;
   const f=sh.fragmentShader,i=f.lastIndexOf('}');sh.fragmentShader='uniform float uDv628;\n'+f.slice(0,i)+' gl_FragColor.rgb*=uDv628;\n'+f.slice(i);u.s628ok=i>0;};
  m.customProgramCacheKey=function(){return (key?key.call(this):'')+'|dv628';};u.s628obc=m.onBeforeCompile;m.needsUpdate=true;}
 DV628.u.value=ac?DV628.k:1;u.s628k=DV628.u.value;return m;}
XTICK.push(()=>{const z=Z;if(DV628.tani||!z||z.kind!=='dungeon'||z.world||(ACTS[z.act]&&ACTS[z.act].outdoor))return;try{duvar628(z,on628('duvar'));}catch(e){}});
window.__s628.dv=DV628;window.__s628.duvar=(ac)=>{const z=Z;if(!z)return null;const m=duvar628(z,ac);
 return m?{k:m.userData.s628k,renk:m.color.getHexString(),zincir:m.userData.s628obc===m.onBeforeCompile,derlendi:!!m.userData.s628ok,anahtar:m.customProgramCacheKey().slice(-12),tip:m.type}:null;};
