/* ================= 628 · Opus A sanat/ses dilimleri (brif P092, P057, P056, P060, P059, P061, P094, P088, P087, P084, P077, P064, P053) =================
 Kapatma: SET.s628adim / s628esik / s628kan / s628derin / s628duvar / s628kontrast / s628darbe / s628uyari / s628can / s628kiyas / s628dinlen / s628baslik / s628isik = false (+saveSet()), ya da adreste ?s628=0 (oturumluk, hepsi). Yeni asset ve ağ isteği yok; tek ek ışık P053 kemeri.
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
 const a=z.arena,s=(z.rooms||[])[0];if(!a||!s||z.sirt972)return;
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
 const E=z.s628esik;if(!E||E.bad)return;E.ban.visible=true;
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
{const base=enterFloor;enterFloor=function(f,s){if(ON.first('katYerine',f,s)!==undefined)return;const L=on628('derin')?derinSet628(f):null;let eski=null;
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
 KR628.set.add(m);const prev=m.onBeforeCompile,key=m.customProgramCacheKey;if(prev&&prev.kr628)return;/* kopya malzeme kenar ışığını zaten taşıyor */
 m.onBeforeCompile=function(sh,r){if(typeof prev==='function')prev.call(this,sh,r);sh.uniforms.uRim628=KR628.u;if(sh.fragmentShader.includes('vec3 uRim628;'))return;
  sh.fragmentShader='uniform vec3 uRim628;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n {float k628=1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.);totalEmissiveRadiance+=uRim628*(k628*k628*k628);}');};
 m.onBeforeCompile.kr628=1;if(prev&&prev.y671)m.onBeforeCompile.y671=prev.y671;
 m.customProgramCacheKey=function(){return (key?key.call(this):'')+'|kr628';};m.needsUpdate=true;}
function kenarE628(e){try{const r=e&&e.rig&&e.rig.root;if(!r)return;const pm=new Set();if(P&&P.rig&&P.rig.root)P.rig.root.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>pm.add(m));});
 r.traverse(o=>{if(!o.isMesh||!o.material)return;for(const m of [].concat(o.material))if(!pm.has(m))kenar628(m);});}catch(err){}}
{const base=spawnEnemy;spawnEnemy=function(){const e=base.apply(this,arguments);if(e)kenarE628(e);return e;};}
XTICK.push(()=>{const v=on628('kontrast')?1:0;if(v!==KR628.on){KR628.on=v;KR628.u.value.setHex(v?0x2a3a52:0);}});
window.__s628.kontrast=(ac)=>{KR628.on=ac?1:0;KR628.u.value.setHex(ac?0x2a3a52:0);let n=0;for(const e of (Z&&Z.enemies)||[]){kenarE628(e);n++;}return {acik:!!ac,dusman:n,renk:KR628.u.value.getHexString()};};

/* --- darbe (P094): yakın dövüş temas sesinin yüzey ailesi (265 metal/sert/yumuşak, 580 metal/kemik).
 İki dosya da aynı kaba kuralı kullanıyor: res.phys>=17 ya da adında golem/knight/iron/smelter varsa metal,
 iskelet donanımı sert/kemik, gerisi yumuşak et. Sayım (ENEMY+BOSS): hayaletler (Hayalet, Boğulanlar Korosu,
 Boğulmuş Rahibe Ilse) metal çalıyor; Taş Gargoyl ve Lav Ağzı metal; Kemik Sürüngen ve Kemik Yılanı et.
 Burada yalnız sınıflama düzeltilir: FOLEY281.contact çağrısı boyunca e.res/e.d geçici kopyayla değişir,
 dönüşte (finally) aynı nesneler geri konur. Ses dosyası, hasar, direnç, bağışıklık, kamera değişmez.
 Taş ve kemik için ayrı kayıt yok; ikisi de iskelet yolundan geçer (265 sert kayıt, 580 kemik kırılması).
 Yalnız mahzen. Kapatma: SET.s628darbe=false. --- */
const DR628={ruh:new Set(['wraith','choir','nun','siren','dryad']),tas:new Set(['gargoyle','magmaw']),kemik:new Set(['crawler','eel'])};
function eskiAile628(e){return e.armorT>0||(e.res&&e.res.phys||0)>=17||/knight|smelter|golem|iron/.test(e.t||'')?'metal':
 e.d&&(e.d.rig==='skel'||e.d.rig==='construct')?'sert':'yumusak';}
function yeniAile628(e){const t=e.t||'';if(e.armorT>0)return 'metal';
 if(DR628.ruh.has(t))return 'yumusak';if(DR628.tas.has(t))return 'sert';if(DR628.kemik.has(t))return 'kemik';
 const o=eskiAile628(e);return o==='sert'&&e.d&&e.d.rig==='skel'?'kemik':o;}
function darbeGorunum628(e){const y=yeniAile628(e),o=eskiAile628(e);if(y===o||(y==='kemik'&&o==='sert'))return null;
 const v={};if(o==='metal'){v.res=Object.assign({},e.res,{phys:0});}
 if(y==='sert'||y==='kemik')v.d=Object.assign({},e.d,{rig:'skel'});
 else if(y==='yumusak'&&e.d&&(e.d.rig==='skel'||e.d.rig==='construct'))v.d=Object.assign({},e.d,{rig:'hum'});
 return v;}
{const base=FOLEY281.contact;FOLEY281.contact=function(e){
  let v=null,res,d;try{if(e&&on628('darbe')&&dun628()&&!/knight|smelter|golem|iron/.test(e.t||''))v=darbeGorunum628(e);}catch(_){v=null;}
  if(!v)return base.apply(this,arguments);
  res=e.res;d=e.d;if(v.res)e.res=v.res;if(v.d)e.d=v.d;
  try{return base.apply(this,arguments);}finally{e.res=res;e.d=d;}};}
window.__s628.darbe=()=>{const L=[];const at=(tb,k,boss)=>{const d=tb[k];if(!d||!d.rig)return;const e={t:k,d,res:d.res||{},armorT:0};
  L.push({k,n:d.n,rig:d.rig,boss:!!boss,eski:eskiAile628(e),yeni:yeniAile628(e),gorunum:!!darbeGorunum628(e)});};
 for(const k in ENEMY)at(ENEMY,k);for(const k in BOSS)at(BOSS,k,1);return L;};
/* ================= P088 · merkezdeki yazılar üst üste binmesin (anahtar: SET.s628uyari) =================
 Bir dünya etiketi (.lbl) HUD yazısının (#ctx, ganimet kaydı, mesaj, afiş) üstüne düşerse o an gizlenir, çakışma bitince geri gelir.
 Oyuncu/sosyal işaretleri (.pl) dokunulmaz. Hedefleme, etkileşim mesafesi ve HUD yerleşimi değişmez. */
{const st=document.createElement('style');st.textContent='#labels .lbl.u628{opacity:0!important;pointer-events:none!important;transition:opacity .15s}';document.head.appendChild(st);
 const gor=el=>{if(!el||!el.isConnected||!(el.textContent||'').trim()&&el.id!=='ctx')return null;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)return null;
  let q=el,o=1;while(q&&q!==document.body){const cs=getComputedStyle(q);if(cs.display==='none'||cs.visibility==='hidden')return null;o*=+cs.opacity;q=q.parentElement;}return o<.05?null:r;};
 const kes=(a,b)=>a.left<b.right-2&&b.left<a.right-2&&a.top<b.bottom-2&&b.top<a.bottom-2;
 function tur628(){const L=document.querySelectorAll('#labels .lbl');let n=0;
  if(!on628('uyari')||!dun628()){for(const e of L)e.classList.remove('u628');S628.n.uyari=0;return 0;}
  const hud=[];for(const e of document.querySelectorAll('#ctx,#lootlog .ll,#lootlog .ll9,#msgs>*,#banner')){const r=gor(e);if(r)hud.push(r);}
  for(const e of L){if(e.classList.contains('pl')){e.classList.remove('u628');continue;}
   const r=e.getBoundingClientRect();const ust=r.width>1&&hud.some(h=>kes(r,h));e.classList.toggle('u628',ust);if(ust)n++;}
  S628.n.uyari=n;return n;}
 setInterval(()=>{try{tur628();}catch(e){}},200);
 window.__s628.uyari=()=>({gizli:tur628()});}

/* --- can (P087): düşük canda sürekli nabız atan kızıl kenar yerine eşik geçişinde tek kısa parlama (az %30, kritik %15;
 %40 üstüne çıkınca yeniden kurulur). Vuruş parlaması (07_combat .9) korunur. Kalp titreşimi (584, 6 kez) bölüm başına bire iner.
 Azaltılmış hareket (SET.motion180=false, SET.nf12, sistem ayarı): parlama yok; şekil + KRİTİK yazısı (582) kalır.
 EXP çizgisi (ekranın 0,0 köşesine düşüyordu, konumsuz) sol üstte ad/ikon plakasının altına, ad sütunu hizasında. --- */
{const st=document.createElement('style');st.textContent=
 'html.c628 body:not(*):has(#oH) #lowhp{opacity:0!important}html.c628 body:not(*):has(#oH) #lowhp.h628{opacity:.9!important;transition:none!important}'+
 '#lo628{position:fixed;inset:0;pointer-events:none;z-index:1;opacity:0;background:radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(170,20,10,.5) 100%)}'+
 'html.c628:not(.r628) #lo628.f{animation:lo628 .45s ease-out 1}@keyframes lo628{0%{opacity:0}25%{opacity:.6}100%{opacity:0}}'+
 'html.c628 body.hud-mob #hud #xpb{position:fixed!important;left:var(--x628,8px)!important;top:var(--y628,66px)!important;bottom:auto!important;width:var(--w628,120px)!important;height:2px!important;translate:none!important;z-index:4}'+
 'html.c628 body.hud-mob #hud #xpb::before{display:none!important}';
 document.head.appendChild(st);
 let lv=0,el=null,ht=0;const R=document.documentElement;
 const az=()=>{try{return (typeof SET!=='undefined'&&(SET.motion180===false||SET.nf12))||matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}};
 if(typeof enemyHitPlayer==='function'){const base=enemyHitPlayer;enemyHitPlayer=function(){const c=R.classList.contains('c628'),L=document.getElementById('lowhp');if(c&&L)L.style.opacity='';const r=base.apply(this,arguments);
  try{if(c&&L&&L.style.opacity==='0.9'){{L.classList.add('h628');clearTimeout(ht);ht=setTimeout(()=>L.classList.remove('h628'),120);}}}catch(e){}return r;};}
 function can628(){
  const on=on628('can')&&typeof P!=='undefined'&&P&&typeof ST!=='undefined'&&typeof MODE!=='undefined'&&MODE==='play';
  R.classList.toggle('c628',!!on);R.classList.toggle('r628',!!on&&az());
  if(!on){lv=0;return 0;}
  if(!el){el=document.createElement('div');el.id='lo628';el.setAttribute('aria-hidden','true');document.body.appendChild(el);}
  const r=P.dead?1:P.hp/Math.max(1,ST.maxHp||1),n=r<=.15?2:r<.3?1:0;
  if(r>.4)lv=0;
  if(n>lv){lv=n;el.classList.remove('f');void el.offsetWidth;el.classList.add('f');S628.n.parla=(S628.n.parla||0)+1;}
  try{const S=MR584.S;if(S.beatLow&&S.beatN>=1&&S.beatN<6)S.beatN=6;}catch(e){}
  // These positions are consumed only by the mobile HUD. Do not make a
  // desktop layout read or invalidate style with an unchanged CSS value.
  if(document.body.classList.contains('hud-mob')){
   const a=document.getElementById('lvN')?.getBoundingClientRect(),b=document.getElementById('plate')?.getBoundingClientRect();
   if(a&&b&&b.width>0&&a.width>0){
    const x=Math.round(a.left)+'px',y=Math.round(b.bottom+2)+'px',w=Math.max(40,Math.round(b.right-a.left-4))+'px',s=R.style;
    if(s.getPropertyValue('--x628')!==x)s.setProperty('--x628',x);
    if(s.getPropertyValue('--y628')!==y)s.setProperty('--y628',y);
    if(s.getPropertyValue('--w628')!==w)s.setProperty('--w628',w);
   }
  }
  return lv;}
 setInterval(()=>{try{can628();}catch(e){}},150);
 window.__s628.can=()=>({esik:can628(),parla:S628.n.parla||0,az:az()});}

/* --- kiyas (P084): çantadaki eşya ayrıntısında karar üç satırda, adın hemen altında: Kazanç / Kayıp / Özel.
 Değerler 09_ui compareHTML ile aynı hesaptan (statSnap ve previewStats09, gerçek takma farkı) gelir; ▲/▼ + işaret + sayı, yalnız renk değil.
 Sıralama: göreli büyüklük; dirençler 75 tavanına göre (sıfırdan başlayınca öne fırlamasın). Eski özet şeridi (15_big) ve tam liste "Tüm değişimler" katlanır bölümüne iner. Yüzük (iki sütunlu tablo) dokunulmaz. --- */
{const st=document.createElement('style');st.textContent=
 '.k628{margin:5px 0 6px;padding:5px 7px;border:1px solid #7a624466;border-radius:5px;background:#120f0ccc;font-size:12px;line-height:1.35}'+
 '.k628 p{margin:0;display:flex;gap:6px;align-items:baseline}.k628 p>i{flex:0 0 4.8em;white-space:nowrap;font-style:normal;color:#bca98c;letter-spacing:.03em}'+
 '.k628 .u{color:#9fd49a}.k628 .d{color:#f0a08a}.k628 .n{color:#cdbfa8}'+
 'details.kd628{margin:4px 0}details.kd628>summary{cursor:pointer;color:#e1c69d;min-height:30px;align-content:center;font-size:12px}';
 document.head.appendChild(st);
 const fm=(k,d)=>{const g=k==='move'||Math.abs(d)<.1?2:Math.abs(d)<1?1:0;return (d>0?'+':'\u2212')+(+Math.abs(d).toFixed(g));};
 function satir628(it,sl){const a=statSnap(),b=previewStats09(it,sl,statSnap),L=T16(SNN,SNNEN09),r=[];
  for(const k in a){const d=b[k]-a[k];if(!Number.isFinite(d)||Math.abs(d)<.05)continue;r.push({k,d,o:Math.abs(d)/(/^(fire|cold|light|chaos)$/.test(k)?75:Math.max(1,Math.abs(a[k]))),t:(L[k]||k)});}
  const up=r.filter(x=>x.d>0).sort((x,y)=>y.o-x.o),dn=r.filter(x=>x.d<0).sort((x,y)=>y.o-x.o);
  const yaz=(A,c,s)=>A.length?A.slice(0,2).map(x=>`<span class="${c}">${s} ${fm(x.k,x.d)} ${esc(x.t)}</span>`).join(', ')+(A.length>2?` <span class="n">(+${A.length-2})</span>`:''):'';
  let oz='';if(it.asp&&typeof ASP!=='undefined'&&ASP[it.asp.k])oz=esc(ASP[it.asp.k].n);else if(it.rar===4)oz=T16('Eşsiz etki (aşağıda)','Unique effect (below)');
  S628.n.kiyas=(S628.n.kiyas||0)+1;
  return {n:r.length,h:`<div class="k628" data-k628="1"><p><i>${T16('Kazanç','Gain')}</i><span>${yaz(up,'u','\u25B2')||`<span class="n">${T16('yok','none')}</span>`}</span></p>`+
   `<p><i>${T16('Kayıp','Loss')}</i><span>${yaz(dn,'d','\u25BC')||`<span class="n">${T16('yok','none')}</span>`}</span></p>`+
   `<p><i>${T16('Özel','Special')}</i><span class="n">${oz||T16('özel etki yok','no special effect')}</span></p></div>`};}
 if(typeof tipFull==='function'){const base=tipFull;tipFull=function(S){const h=base.apply(this,arguments);
  try{const it=S&&S.it;if(!on628('kiyas')||!it||S.src!=='inv'||it.kind!=='gear'||it.unid||it.slot==='ring'||(it.cls&&it.cls!==P.cls))return h;
   const k=satir628(it,slotFor(it));if(!k.n)return h;
   const T=document.createElement('template');T.innerHTML=h;const R=T.content;
   const kat=[...R.querySelectorAll('.xcmp,.cmpStats')];
   if(kat.length){const d=document.createElement('details');d.className='kd628';d.innerHTML=`<summary>${T16('Tüm değişimler','All changes')} (${k.n})</summary>`;kat[0].before(d);for(const e of kat)d.appendChild(e);}
   const kb=document.createElement('template');kb.innerHTML=k.h;const hd=R.querySelector('.tih');if(hd)hd.after(kb.content);else R.prepend(kb.content);
   return T.innerHTML;}catch(e){return h;}};}
 window.__s628.kiyas=it=>satir628(it,slotFor(it));}

/* --- dinlen (P077): Dinlenme Taşı temas düzeltmesi. Ölçüm (CI 50431693884, zemin y=0, ayakta taban temas düzeyi ~−0,04):
 şövalye bağdaşta gövde 2–5 cm havada, başlangıç zırhının eteği (pelvise bağlı) 30 cm zeminin altında; cadı diz çökme→bağdaş
 harmanında cübbe/diz 10 cm gömülü. Klipler değişmez (457 ve aracı dokunulmaz). İki parça:
 1) Gövde teması: oturuş boyunca gövde+ayakkabı derisinin en alt noktası CPU'da seyrek örnekle ölçülür; ayaktaki temas düzeyinin
    üstünde kalıyorsa iskelet indirilir (en çok 12 cm; harmanda bacaklar önce katlandığı için 35 cm). Diz çökme→bağdaş harmanında bacak ve ayak birlikte 30–40 cm zemine giriyordu:
    ayak da temasın altındaysa kaldırılır (en çok 40 cm, ayak temasın 2 cm üstünü geçmez). Yumuşatılır. K.s konumu her karede 170'te kalçadan yeniden kurulduğu için birikmez.
 2) Yere serilme: dinlenirken oyuncu malzemelerinde dünya y'si zeminin altına inen tepe noktaları zeminin 6 mm üstüne yatırılır
    (etek/cübbe yere serilir, diz zemine değer, zeminin altına giren parça görünmez kesilmez). Gölge derinliği değişmez.
 Yalnız dinlenme ağırlığı (DIN457.w) > 0 iken; kapalıyken tek uniform 0 olur, yeniden derleme yok. --- */
const DZ628={u:{on:{value:0},y:{value:-.04}},set:new WeakSet(),dy:0,ap:0,c0:null,k:0,hedef:0,n:0};
function dzMat628(m){if(!m||DZ628.set.has(m)||!(m.isMeshStandardMaterial||m.isMeshPhongMaterial||m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshBasicMaterial))return;
 DZ628.set.add(m);const prev=m.onBeforeCompile,key=m.customProgramCacheKey;
 m.onBeforeCompile=function(sh,r){if(typeof prev==='function')prev.call(this,sh,r);sh.uniforms.uDzOn628=DZ628.u.on;sh.uniforms.uDzY628=DZ628.u.y;
  if(sh.vertexShader.includes('uDzOn628'))return;sh.vertexShader='uniform float uDzOn628;uniform float uDzY628;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n if(uDzOn628>.5){vec4 w628=modelMatrix*vec4(transformed,1.);if(w628.y<uDzY628){w628.y=uDzY628;mvPosition=viewMatrix*w628;gl_Position=projectionMatrix*mvPosition;}}');};
 m.customProgramCacheKey=function(){return (key?key.call(this):'')+'|dz628';};m.needsUpdate=true;}
function dzAlt628(Ks){/* gövde (base) ve ayakkabı/çizme derisinin seyrek örnekli en alt dünya y'leri (zırh/etek/eldiven hariç) */
 const V=dzAlt628.v||(dzAlt628.v=new THREE.Vector3());let gv=1e9,ay=1e9;
 Ks.traverse(o=>{if(!o.isSkinnedMesh||!o.visible)return;const nm=o.name||'',ayak=/shoe|boot/i.test(nm);if(!ayak&&!/base/i.test(nm))return;
  const p=o.geometry.attributes.position,st=Math.max(1,Math.floor(p.count/1200));
  for(let i=0;i<p.count;i+=st){V.fromBufferAttribute(p,i);o.boneTransform(i,V);V.applyMatrix4(o.matrixWorld);if(ayak){if(V.y<ay)ay=V.y;}else if(V.y<gv)gv=V.y;}});
 if(gv>1e8&&ay>1e8)return null;return {gv:Math.min(gv,ay),ay:ay<1e8?ay:gv};}
function dzYaz628(K,d){/* dünya Y farkını K.s ebeveyninin yerel uzayına çevirip uygula */
 const pa=K.s.parent;if(!pa||!d)return;const q=new THREE.Quaternion(),t=new THREE.Vector3(),sc=new THREE.Vector3();pa.matrixWorld.decompose(t,q,sc);
 K.s.position.add(new THREE.Vector3(0,d,0).applyQuaternion(q.invert()).divideScalar(Math.max(1e-6,sc.y)));K.s.updateMatrixWorld(true);}
if(typeof DIN457!=='undefined'){
 const sit0=DIN457.sit;DIN457.sit=function(){const r=sit0.apply(this,arguments);try{DZ628.c0=null;DZ628.dy=0;DZ628.k=0;}catch(e){}return r;};
 /* Harman sırası: 457 diz çökmenin son pozundan bağdaşa tüm kemikleri ve leğen yüksekliğini aynı eğriyle geçiriyordu; leğen
    inerken bacaklar henüz katlanmadığı için ikisi de 35–43 cm zemine giriyordu. Açıkken önce bacaklar katlanır (ilk %60),
    gövde aynı eğriyle döner, leğen yüksekliği bacaklar katlandıktan sonra iner (son %70). Diz çökme ve bağdaş döngüsü aynen kalır. */
 const LEG628=new Set(['thigh_l','calf_l','foot_l','ball_l','thigh_r','calf_r','foot_r','ball_r']);
 function draw628(K,r){const T=this,B=T.bones(K),m=B.length;if(!m||!T.posed())return;
  const A=T.clip(P.cls,'otur'),C=T.clip(P.cls,'bagdas');if(!A||!C)return;const w=T.w;if(w<=0)return;
  const pel=B[0],v=T.v,ys=pel.getWorldPosition(v).y,g=r.root.getWorldPosition(T.v2).y;
  const ph=T.ph,loop=T.st===2,uC=loop?.5-.5*Math.cos(T.lc/C.dur*Math.PI):T.uB,u=(ph-T.A)/T.B,names=DIN457_DATA.bones;let hr=1;
  for(let j=0;j<m;j++){let h;
   if(loop||ph>=T.A+T.B)h=T.at(C,uC,j,T.qa);
   else if(ph<=T.A)h=T.at(A,ph/T.A,j,T.qa);
   else{const kq=LEG628.has(names[j])?T.sm(u/.6):T.sm(u),kh=T.sm((u-.3)/.7),h1=T.at(A,1,j,T.qa),h2=T.at(C,uC,j,T.qb);T.qa.slerp(T.qb,kq);h=h1+(h2-h1)*kh;}
   if(j===0)hr=h+.05*(1-h);B[j].quaternion.slerp(T.qa,w);}
  T.hr=hr;K.s.updateMatrixWorld(true);
  const yc=pel.getWorldPosition(v).y,yd=g+(ys-g)*(1+(hr-1)*w),pa=K.s.parent;
  if(Math.abs(yd-yc)>1e-4&&pa){pa.matrixWorld.decompose(T.v2,T.qp,T.dv);const sc=Math.max(1e-6,T.dv.y);T.dv.set(0,yd-yc,0).applyQuaternion(T.qp.invert()).divideScalar(sc);K.s.position.add(T.dv);K.s.updateMatrixWorld(true);}}
 const dr0=DIN457.draw;DIN457.draw=function(K,r){
  const harman=on628('dinlen')&&this.st!==2&&this.ph>this.A&&this.ph<this.A+this.B;
  const out=harman?draw628.call(this,K,r):dr0.apply(this,arguments);
  try{if(!on628('dinlen')||!K||!K.s||!r||!this.posed()){DZ628.u.on.value=0;return out;}
   const g=r.root.getWorldPosition(new THREE.Vector3()).y;
   if(DZ628.c0==null)DZ628.c0=-.04;
   if((DZ628.k++%3)===0){const m=dzAlt628(K.s);if(m){const c=g+DZ628.c0;let h=c-m.gv;
     /* kaldırma yalnız ayak da temasın altındaysa (diz çökme→bağdaş harmanı); cübbe/etek tek başına aşağıdaysa kaldırılmaz, yere serilir */
     if(h>0)h=Math.min(h,Math.max(0,c+.02-m.ay));const alt=this.st!==2&&this.ph>this.A&&this.ph<this.A+this.B?-.35:-.12;DZ628.hedef=Math.max(alt,Math.min(.4,h));DZ628.n++;}}
   DZ628.dy+=(DZ628.hedef-DZ628.dy)*.5;const a=DZ628.dy*this.w;
   if(Math.abs(a)>1e-4){dzYaz628(K,a);DZ628.ap=a;}
   DZ628.u.y.value=g+.006;DZ628.u.on.value=this.w>0?1:0;
   K.s.traverse(o=>{if(o.isMesh&&o.material)for(const m of [].concat(o.material))dzMat628(m);});
  }catch(e){DZ628.u.on.value=0;}
  return out;};
 XTICK.push(()=>{try{if(!(DIN457.w>0)||!on628('dinlen')){DZ628.u.on.value=0;if(!(DIN457.w>0)){DZ628.ap=0;DZ628.dy=0;DZ628.hedef=0;}}}catch(e){}});
 window.__s628.dinlen=()=>({acik:on628('dinlen'),zemin:DZ628.u.on.value,indir:+DZ628.dy.toFixed(3),uygulanan:+DZ628.ap.toFixed(3),olcum:DZ628.n});}

/* --- baslik (P064): cadının kendi başlık parçası (kg_helm) kafanın içinde kalıyor: ölçümde kafa derisinin %84–87'si başlık kutusunun
 dışında, başlık kafanın yarı boyunda (CI 50870356221); önden ve arkadan kafa çıplak görünüyor (CI 50874509722). Açıkken bu durumda
 540'ın kafaya oturtulan koleksiyon başlığından aynı türü seçilir: taç/hale → aile 6, kukuleta/kapüşon/post → 1, miğfer/kask → 5,
 başlık → 2; varyant eşya seviyesinden. Gücü değişmez (yalnız görünüm). Kullanıcının elle seçtiği başlık korunur; kapatınca yalnız
 bizim seçtiğimiz geri alınır. Şövalye ve cadının iyi oturan başlıkları (km223 vb.) dokunulmaz. --- */
const BS628=new WeakSet();
function bsAile628(it){const n=String(it.base||it.name||'').toLocaleLowerCase('tr');
 return /taç|tac|hale/.test(n)?6:/kukule|kapüşon|kapuson|post/.test(n)?1:/miğfer|migfer|kask/.test(n)?5:2;}
if(typeof eq170==='function'&&typeof KMHELM540!=='undefined'){const e0=eq170;eq170=function(r,K){const out=e0.apply(this,arguments);
 try{const it=typeof P!=='undefined'&&P&&P.eq&&P.eq.helm;if(!it||r!==P.rig)return out;
  if(!(on628('baslik')&&P.cls==='cadi')){if(BS628.has(it)){BS628.delete(it);KMHELM540.select(P.cls,it,'');e0.apply(this,arguments);}return out;}
  if(KMHELM540.currentId(it))return out;
  const kg=K&&K.parts&&K.parts.kg_helm;if(!kg||!kg.visible)return out;
  const ops=KMHELM540.options(P.cls,it);if(!ops.length)return out;
  const f=bsAile628(it),g=Math.max(1,Math.min(5,Math.floor((it.il||1)/20)+1));
  const d=ops.find(q=>q.id==='witch-helm-'+f+'-'+g)||ops.find(q=>q.id.startsWith('witch-helm-'+f+'-'))||ops[0];
  if(KMHELM540.select(P.cls,it,d.id)){BS628.add(it);S628.n.baslik=(S628.n.baslik||0)+1;e0.apply(this,arguments);}
 }catch(e){}return out;};
 window.__s628.baslik=()=>({acik:on628('baslik'),secim:P&&P.eq&&P.eq.helm?KMHELM540.currentId(P.eq.helm):null,bizim:!!(P&&P.eq&&P.eq.helm&&BS628.has(P.eq.helm)),n:S628.n.baslik||0});}

/* --- isik (P053): Mahzen 1 (Kafes Ağzı) yol işareti. Ölçüm (CI 50880606893): giriş<kavşak<bekçi<çıkış sırası
 zaten artıyor; parmaklık kemeri avludan karanlık, çıkış ve sunağın bağlam düğmesinde etiket gizli (yalnız ikon).
 Açıkken: kemerin avlu tarafına tek sıcak nokta ışığı (zemine ışık havuzu), çıkış/sunak düğmesinin üstünde kısa
 görünür etiket. Bonus oda (Hazine Mahzeni) parlaklığı odadaki ışıklardan gelmiyor (%55 kısmak ekranda 0 fark),
 bu yüzden dokunulmadı. Seçim, tetik ve mesafe değişmez; kapatınca ek ışık kalkar. --- */
{const IS628={kem:{x:35.5,y:2.2,z:10.7,c:0xffc27a,i:1.7,r:6.2,a628:1}};
 function isik628(z,on){if(!z||!z.hand557||z.floor!==1||!z.lights)return;if(!!z.is628===on)return;z.is628=on;
  const k=z.lights.indexOf(IS628.kem);if(on&&k<0)z.lights.push(IS628.kem);if(!on&&k>=0)z.lights.splice(k,1);
  try{lightSort=0;}catch(e){}S628.n.isik=(S628.n.isik||0)+1;}
 XTICK.push(()=>{const z=Z;if(z&&z.hand557&&z.floor===1)try{isik628(z,on628('isik'));}catch(e){}});
 const st=document.createElement('style');st.textContent='#ctx .c628{position:absolute;left:50%;bottom:calc(100% + 4px);transform:translateX(-50%);white-space:nowrap;padding:1px 6px;border-radius:2px;background:#171412e6;border:1px solid #8c734b;color:#d4ba8a;font:600 10px/14px var(--ft76,Cinzel,serif);pointer-events:none;letter-spacing:.02em}';
 document.head.appendChild(st);
 XTICK.push(()=>{const el=document.getElementById('ctx');if(!el)return;let c=el.querySelector('.c628');
  const it=on628('isik')&&typeof nearestInter==='function'?nearestInter():null;
  const t=it&&it.label&&((it.kind==='portal'&&(it.pk==='exit'||it.pk==='bossexit'))||it.kind==='shrine')?String(it.label).split('·')[0].trim().slice(0,18):'';
  if(!t){if(c)c.remove();return;}if(!c){c=document.createElement('span');c.className='c628';c.setAttribute('aria-hidden','true');el.appendChild(c);}
  if(c.textContent!==t)c.textContent=t;});
 window.__s628.isik=()=>({acik:on628('isik'),uyg:!!(Z&&Z.is628),n:S628.n.isik||0,ek:Z&&Z.lights?Z.lights.includes(IS628.kem):false});}
