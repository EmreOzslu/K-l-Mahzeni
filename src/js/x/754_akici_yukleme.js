/* 754 · Yükleme ekranı gerçek hazırlık yapar (Emre, 22 Ara: "boş bir yükleme ekranı değil, oyunu akıcı hale getirmenin yolu").
   Ölçüm (7. kat, kart kalktıktan sonraki 14 sn): 31-33 gölgelendirici derleniyor, 86-97 doku yükleniyordu; 45 model hâlâ iniyordu. Sebep: ısınma işleri (674) XTICK'te,
   XTICK ise kart açıkken donuk; hepsi ilk dövüşe kalıyordu. Ayrıca fps17 girişten 1,5 / 4 / 8 sn sonra bütün sahneyi yeniden tarayıp çiziyordu.
   Şimdi aynı işler kartın altında, küçük dilimlerle: dosyalar → düşman bedenleri → efekt provası → dokular → sahne → ekran kartı → deneme kareleri.
   Oyun sırasında yalnız yeni gelen malzeme ve doku, kare başına bir tane hazırlanır. Metinler 755'de. Yeni ışık yok, kayıt şeması değişmez. Kapatma: ?c754=0 */
const AKICI754=(()=>{
 const AK=!/[?&]c754=0\b/.test(location.search)&&typeof LOADCARD297!=='undefined'&&typeof renderer!=='undefined'&&!!renderer;
 const S={on:0,pct:0,yazi:'',sicak:new WeakMap(),gor:new WeakSet(),kuy:[],fx:0,sayi:0,t:0,asama:[],inen:0,istek:0,son:0,kare:0};
 const TS=AK?new THREE.Scene():null;if(TS)TS.matrixAutoUpdate=false;
 const T=(a,b)=>T16(a,b),simdi=()=>performance.now(),kare=()=>new Promise(r=>requestAnimationFrame(r));
 /* --- inen dosyalar: three.js'in bütün model ve resimleri bu yöneticiden geçer --- */
 const LM=THREE.DefaultLoadingManager;
 if(AK)for(const [ad,al] of [['itemStart','istek'],['itemEnd','inen']]){const f=LM[ad];LM[ad]=function(){S[al]++;S.son=simdi();return f.apply(this,arguments);};}
 const bekleyen=()=>Math.max(0,S.istek-S.inen);
 /* --- mahzende kullanılan modeller bir sonraki açılışta kale yüklenirken iner --- */
 const KEY='km_glb754',ILK='Barrel_02 treasure_chest ceramic_vase_01 marble_bust_01 WoodenChair_01 rock_moss_set_01 lantern_chandelier_01 root_cluster_01 Chandelier_02 Lantern_01 stone_fire_pit wooden_lantern_01 dining_table drawer_cabinet moon_rock_01 moon_rock_02 moon_rock_03 stone_01'.split(' ');
 const adlar=new Set();
 function listeOku(){try{const L=JSON.parse(localStorage.getItem(KEY)||'null');if(Array.isArray(L)&&L.length)return L.filter(x=>typeof x==='string'&&/^[\w/-]{2,60}$/.test(x)).slice(0,60);}catch(e){}return ILK;}
 function listeYaz(){try{const L=[...adlar];if(L.length>8)localStorage.setItem(KEY,JSON.stringify(L.slice(-60)));}catch(e){}}
 if(AK){const _l=loadGLB;loadGLB=function(ad){if(S.kat)adlar.add(ad);return _l.apply(this,arguments);};}
 /* --- dokular --- */
 const surum=t=>{try{return renderer.properties.get(t).__version;}catch(e){return -1;}};
 const hazirDoku=t=>{const g=t.image;return !!g&&t.version>0&&surum(t)!==t.version&&!t.isRenderTargetTexture&&(g.complete===undefined||g.complete&&g.naturalWidth>0);};
 function dokular(){const s=new Set(),seen=new Set(),kat=t=>{if(t&&t.isTexture)s.add(t);};
  try{tex17(scene,s,seen);for(const k in GLBW)tex17(GLBW[k]?.scene,s,seen);}catch(e){}
  for(const k in FX13.T)kat(FX13.T[k]);for(const k in VT)kat(VT[k]);const L=[];for(const t of s)if(hazirDoku(t))L.push(t);return L;}
 function dokuIs754(t){if(!t||!hazirDoku(t))return false;renderer.initTexture(t);return true;}
 /* kuşanılan becerilerin görüntüsü, başka oyuncunun büyüsünü oynatan yolla (12_net, NET.cosm): hasar, mana ve bekleme yok; bu eşzamanlı blokta ses de başlamaz */
 const yapildi=new Set();
 function beceri(){const A=AudioScheduledSourceNode.prototype,B=AudioBufferSourceNode.prototype,a=A.start,b=B.start,h=HTMLMediaElement.prototype,pl=h.play,sv=[P.x,P.z,P.face,NET.cosm];
  const sus=function(){};A.start=sus;B.start=sus;h.play=()=>Promise.resolve();NET.cosm=true;
  const e0=Z.enemies.find(e=>!e.dead),boy=[];for(const k in Z)if(Array.isArray(Z[k]))boy.push([Z[k],Z[k].length]);if(e0){P.x=e0.x+2;P.z=e0.z;}const bx=P.x,bz=P.z;/* zincir ve halka efektleri yakında düşman ister */
  try{for(const k of P.load){const sk=k&&SKILLS[k];if(!sk||yapildi.has(k)||/whirl|leap|dash|orbit|summon|corpse|totem|trap|buff/.test(sk.a))continue;yapildi.add(k);try{const s=skillInst(k);s.cosm=1;ARCH[sk.a](s,e0?{x:e0.x,z:e0.z}:{x:P.x+3,z:P.z});}catch(e){}P.x=bx;P.z=bz;}}
  finally{for(const [L,n] of boy)if(L.length>n)L.length=n;A.start=a;B.start=b;h.play=pl;NET.cosm=sv[3];P.x=sv[0];P.z=sv[1];P.face=sv[2];}}
 /* --- efekt provası: dövüşte ilk kez görünecek efektler yerin altında bir kez kurulup çizilir --- */
 function prova(){const f0=new Set(fxl),x=P.x,y=-40,z=P.z,l=FX13.live;const dene=f=>{try{f();}catch(e){}};
  dene(()=>flashFx(x,y,z,0xffffff,1,.2));dene(()=>ringFx(x,z,0xffffff,.4,1,.2,y));dene(()=>boltFx([[x,y,z],[x+1,y,z]],0xffffff,.1));
  dene(()=>SPELL282.flare(x,y,z,1));dene(()=>SPELL282.wall(x,z,.2));
  dene(()=>sparks(x,y,z,[[1,.9,.6]],6,1,.2,.05));dene(()=>smoke(x,y,z,2));dene(()=>YARIK460.draw({key:'s_ezici'},P.x,P.z,1,0,2));
  const p0=PROJ.length,t0=TIMERS.length,m0=FX13.dec.length;
  if(S.kat){dene(()=>decal13('rune',P.x,P.z,.01,1));dene(()=>decal13('frost',P.x,P.z,.01,1));beceri();}
  const d0=DEB.length;for(const k of ['ice','gore','bone','stone','wood'])dene(()=>spawnDebris(x,y,z,0,0,0,k,0x777777));
  /* aynı düşmandan dördü yan yana gelince kurulan toplu çizim (71) ve hedef dış hattı (fps17) */
  if(S.kat&&SET.suru71!==false)dene(()=>suBuild71());
  const e0=Z.enemies.find(e=>!e.dead&&e.rig&&e.rig.sk17&&e.rig.sk17[0]&&e.rig.sk17[0].skeleton);
  if(e0)for(const kal of [.012,.015,.0175,.02])for(const say of [0,1])dene(()=>{const b=e0.rig.sk17[0],m=olSk17(0xffffff,kal);const h=new THREE.SkinnedMesh(b.geometry,m);h.bind(b.skeleton,b.bindMatrix);h.frustumCulled=false;TS.fog=scene.fog;TS.environment=scene.environment;TS.children=lights17().concat([h]);const o=m.transparent;m.transparent=!!say;try{renderer.compile(TS,camera);}finally{TS.children=[];m.transparent=o;}});
  for(const k in FX13.n)dene(()=>spr13(k,x,y,z,1,.2));for(const k in VT){dene(()=>vSprite(x,y,z,k,0xffffff,1,.2));break;}
  const ek=[];dene(()=>{for(let i=DN12.pool.length;i<24;i++){const s=dnSprite12('\u0000'+i,'#fff',0);ek.push(s);}});/* hasar sayılarının tuvalleri: ilk büyük dövüşte onlarcası birden kuruluyordu */
  for(const s of ek){s.position.set(x,y,z);s.visible=true;scene.add(s);}
  return ()=>{while(PROJ.length>p0){const p=PROJ.pop();scene.remove(p.m);if(p.fire282)p.fire282.material.dispose();}TIMERS.length=Math.min(TIMERS.length,t0);while(FX13.dec.length>m0){const q=FX13.dec.pop();if(q.d.parent)q.d.parent.remove(q.d);}while(DEB.length>d0)scene.remove(DEB.pop().m);if(S.kat)try{suOff71();}catch(e){}/* eski efektler bu arada kendiliğinden bitmiş olabilir: uzunluğu geri yazmak listede boş yer açar, sonraki bölge değişimi çökerdi */for(let i=fxl.length-1;i>=0;i--){if(f0.has(fxl[i]))continue;const m=fxl[i].mesh;fxl.splice(i,1);scene.remove(m);if(m.name.startsWith('spell282-'))m.material.dispose();}FX13.live=l;for(const s of ek){scene.remove(s);DN12.pool.push(s);}};}
 /* Late shield shaders are absent until the first actual shield. Use their
    native factories only under the dungeon loading card; never create a game
    shield, tick combat, or change materials on a live actor. Shared materials
    remain owned by 690/841 and the existing program generation. */
 function kalkanProva754(){const L=[];
  if(S.kat&&PIN754&&!/[?&]shieldwarm754=0\b/.test(location.search))for(const fab of [
   ()=>typeof NET690!=='undefined'&&NET690.kalkanHazir?.(),
   ()=>typeof ET841!=='undefined'&&ET841.kalkanHazir?.()]){
   try{const m=fab();if(!m||renderer.properties.get(m).currentProgram)continue;const h=new THREE.Mesh(FXG.sph,m);h.position.set(P.x,-40,P.z);h.frustumCulled=false;scene.add(h);L.push(h);}catch(e){S.hata=String(e);}}
  return ()=>{for(const h of L)scene.remove(h);};}
 /* --- derlenen program bir daha silinmez: efekt bitip malzemesi atılınca three.js programı da siliyor, aynı efekt sonraki vuruşta oyunun ortasında
    sıfırdan derleniyordu. Program sabitlenir; hazır yazılmış gölgelendiricilerde (ShaderMaterial) kimlik kaynak metne bağlı olduğu için her metinden bir malzeme de tutulur. --- */
 let FZ=0;const BOS={seq:[],map:{}},BK=[],GORT=new Set();
 const PIN754=AK&&!/[?&]c754p=0\b/.test(location.search),QUEUE754=PIN754&&/[?&]shaderqueue=1\b/.test(location.search),tut=new Set();let PR754=null;
 /* r147 rebuilds info.programs/properties on context restore; pin only the
    current generation. Reinstalling on the same list would double-retain. */
 function bindProgram754(){const PR=renderer.info.programs;if(!PIN754||!PR||PR754===PR)return PR;
  PR754=PR;tut.clear();S.sabit=0;
  PR.push=function(p){if(FZ&&p&&p.getUniforms){const f=p.getUniforms;p.getUniforms=function(){return FZ?BOS:f.call(this);};BK.push(p);}if(p&&p.usedTimes===1&&PR.length<700){p.usedTimes++;S.sabit++;if(!S.on&&MODE==='play')S.gec=(S.gec||0)+1;}return Array.prototype.push.call(this,p);};return PR;}
 if(PIN754){bindProgram754();const d0=THREE.Material.prototype.dispose;
  THREE.Material.prototype.dispose=function(){if(this.isShaderMaterial&&tut.size<160){const k=this.vertexShader+'\u0000'+this.fragmentShader;if(!tut.has(k)&&renderer.properties.get(this).programs){tut.add(k);return;}}return d0.apply(this,arguments);};}
 /* --- gölgelendiriciler iki aşamada: three.js (r147) her programı kurar kurmaz değişken listesini sorar, sürücü de o derleme bitene dek oyunu durdurur;
    yüzlerce program böylece SIRAYLA derlenirdi. 1) hepsi başlatılır, liste sorulmaz: sürücü çekirdeklerde yan yana derler, kart akar.
    2) biten programlar malzemelere bağlanır. Yarıda kalırsa malzemeler yeniden kurulacak diye işaretlenir. --- */
 /* Hiç çizilmeyen parça derlenmez: birleştirilen gövdenin kaynak parçaları ve 686'nın çıkardığı eski giysi kamera katmanının dışında,
    kodla kurulan kahraman gövdesi ise hazır beden takılınca gizli kalır. 760 gövdeleri 1011 yüzünden yalnız çizim anında katman değiştirir. */
 const cizilmez=o=>!o.layers.test(camera.layers)&&!o.isLight&&!/760/.test(o.name)||GIZ_K.has(o);
 const GIZ_K=new Set(),gizliKah=()=>{GIZ_K.clear();const r=P&&P.rig;if(r&&r.kg170&&r.sk17)for(const o of r.sk17)if(!o.visible)GIZ_K.add(o);};/* warm17 her şeyi görünür yapar, o yüzden önceden yazılır */
 function derleListe754(){const L=[],g=new Map();scene.traverse(o=>{if(!o.material||!(o.isMesh||o.isSprite||o.isPoints||o.isLine)||cizilmez(o))return;let ek=0;const bit=1<<((o.isSkinnedMesh?4:0)+(o.isInstancedMesh?2:0)+(o.receiveShadow?1:0));for(const m of Array.isArray(o.material)?o.material:[o.material]){if(!m||m.isShaderMaterial)continue;const old=g.get(m)||0;if(!(old&bit)){g.set(m,old|bit);ek=1;}}if(ek)L.push(o);});return {L,MT:g.keys()};}
 function yeniProg754(q,yeni){if(!q.programs)return false;for(const p of q.programs.values())if(yeni.has(p))return true;return false;}
 async function derle(canli){const {L,MT}=derleListe754();
  const PR=bindProgram754(),PP=renderer.properties,isik=lights17(),Y=[],n0=PR.length;let faz=1;
  const canliGL=()=>canli()&&renderer.info.programs===PR&&!renderer.getContext().isContextLost();
  const tek=o=>{const c=o.children;if(!o.parent)return;o.children=[];TS.fog=scene.fog;TS.environment=scene.environment;TS.children=isik.concat([o]);FZ=faz===1?1:0;try{renderer.compile(TS,camera);}catch(e){S.hata=String(e);}finally{FZ=0;TS.children=[];o.children=c;for(const p of BK)Y.push(p);BK.length=0;}};
  const tur=async(a,b)=>{let i=0;while(i<L.length&&canliGL()){const t=simdi(),n=PR.length;do tek(L[i++]);while(i<L.length&&simdi()-t<8&&PR.length-n<8);yaz(a+(b-a)*i/L.length);await kare();}return i>=L.length;};
  let tam=false,ts=simdi();
  try{await tur(84,86);const t0=simdi(),bek=Y.slice();if(PSC)while(canliGL()&&bek.length&&simdi()-t0<20000){for(let i=bek.length;i--;)if(bitti(bek[i]))bek.splice(i,1);yaz(86+3*(1-bek.length/Math.max(1,Y.length)));await kare();}
  }finally{faz=2;const yeni=new Set(Y),kir=[];if(renderer.info.programs===PR)for(const m of MT){const q=PP.get(m);if(yeniProg754(q,yeni)){q.currentProgram=undefined;kir.push(m);}}
   try{if(canliGL())tam=await tur(89,91);}finally{if(renderer.info.programs===PR)for(const m of kir)if(!PP.get(m).currentProgram)m.needsUpdate=true;S.derle={yeni:PR.length-n0,ms:Math.round(simdi()-ts),tam};}}}
 const shaderExt754=()=>{try{return renderer.getContext().getExtension('KHR_parallel_shader_compile');}catch(e){return null;}};let PSC=shaderExt754();const bitti=p=>!p.program||!PSC||renderer.getContext().getProgramParameter(p.program,PSC.COMPLETION_STATUS_KHR);
 /* --- oyun sırasında ilk kez beliren efekt türü: derlemesi arka planda başlar, bitene kadar o malzeme çizilmez (birkaç kare); eskiden oyun o derlemeyi beklerdi --- */
 const YENI=new Set(),BEKM=[];
 const imza=(o,m)=>m.type+(m.isShaderMaterial?m.fragmentShader.length+'.'+m.vertexShader.length+'.'+m.fragmentShader.slice(0,120)+m.fragmentShader.slice(-90)+(m.defines?JSON.stringify(m.defines):''):'')+[m.transparent,m.side,!!m.map,!!m.normalMap,!!m.emissiveMap,!!m.alphaMap,!!m.roughnessMap,!!m.envMap,m.vertexColors,m.fog,m.flatShading,m.blending===0,m.alphaTest>0,m.toneMapped,!!o.isInstancedMesh,!!o.instanceColor,!!o.receiveShadow,o.type,m.onBeforeCompile.length?m.customProgramCacheKey().length:0];
 function turleriYaz(){if(!QUEUE754)return;scene.traverse(o=>{if(o.material)for(const m of [].concat(o.material))GORT.add(imza(o,m));});}
 /* kare başına en çok BİR yeni program başlar: aynı anda beliren efektler karelere yayılır; sırasını bekleyen malzeme çizilmez */
 const KUY=[],BKI=new Map(),birak=(m,a)=>{m.visible=true;const n=(BKI.get(a)||1)-1;if(n>0)BKI.set(a,n);else BKI.delete(a);};
 function sahnede(o){while(o.parent)o=o.parent;return o===scene;}
 function gecTik(){const PR=bindProgram754(),PP=renderer.properties;if(!PR||renderer.getContext().isContextLost())return;
  if(YENI.size){const L=[...YENI];YENI.clear();const taranan=new Set();if(!S.on&&MODE==='play'&&PSC)for(const k of L){if(!sahnede(k))continue;
    k.traverse(o=>{if(taranan.has(o))return;taranan.add(o);const m=o.material;if(!m||Array.isArray(m)||o.isSkinnedMesh||m.visible===false||!(o.isMesh||o.isSprite||o.isPoints||o.isLine))return;const a=imza(o,m);if(GORT.has(a)&&!BKI.has(a))return;
     GORT.add(a);if(PP.get(m).currentProgram)return;m.visible=false;BKI.set(a,(BKI.get(a)||0)+1);KUY.push({o,m,a});});}}
  const n0=PR.length;while(KUY.length&&PR.length===n0){const {o,m,a}=KUY.shift(),pq=PP.get(m);if(pq.currentProgram){birak(m,a);continue;}if(!sahnede(o)){birak(m,a);if(!BKI.has(a))GORT.delete(a);continue;}
   const c=o.children;o.children=[];m.visible=true;TS.fog=scene.fog;TS.environment=scene.environment;TS.children=(FPS17.lights||lights17()).concat([o]);FZ=1;
   try{renderer.compile(TS,camera);}catch(e){S.hata=String(e);}finally{FZ=0;TS.children=[];o.children=c;}
   const ps=BK.splice(0);if(!ps.length&&pq.currentProgram)ps.push(pq.currentProgram);
   if(ps.length){BEKM.push({m,a,ps,t:simdi()});m.visible=false;S.arka=(S.arka||0)+1;}else birak(m,a);}
  for(let i=BEKM.length;i--;){const g=BEKM[i];if(simdi()-g.t<3000&&!g.ps.every(bitti))continue;BEKM.splice(i,1);const q=PP.get(g.m),p=q.currentProgram;
   if(p&&q.uniforms)q.uniformsList=p.getUniforms().seq.filter(u=>u.id in q.uniforms);birak(g.m,g.a);}}
 if(PIN754){
  const bosalt=()=>{FZ=0;BK.length=0;YENI.clear();for(const g of KUY.splice(0).concat(BEKM.splice(0)))birak(g.m,g.a);BKI.clear();GORT.clear();};
  renderer.domElement.addEventListener('webglcontextlost',bosalt);
  renderer.domElement.addEventListener('webglcontextrestored',()=>{bosalt();bindProgram754();PSC=shaderExt754();});
  /* Keep first-frame effects fully visible by default. The optional queue
     is a QA-only path until real-device timing/telegraphs have been checked. */
  if(QUEUE754&&PSC){const a0=THREE.Object3D.prototype.add;THREE.Object3D.prototype.add=function(o){if(PSC&&o&&o.isObject3D&&MODE==='play'&&!S.on&&YENI.size<400)YENI.add(o);return a0.apply(this,arguments);};
   const _r=render;render=function(){if(YENI.size||KUY.length||BEKM.length)try{gecTik();}catch(e){YENI.clear();for(const g of KUY.splice(0).concat(BEKM.splice(0)))birak(g.m,g.a);S.hata=String(e);}return _r.apply(this,arguments);};}}
 /* --- ekran kartı gerçekten bitirdi mi --- */
 async function kartBekle(canli,ms){const gl=renderer.getContext();if(!gl.fenceSync||gl.isContextLost?.())return;const f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);if(!f)return;const t0=simdi();
  try{gl.flush();while(canli()&&!gl.isContextLost?.()&&simdi()-t0<ms){const r=gl.clientWaitSync(f,0,0);if(r===gl.ALREADY_SIGNALED||r===gl.CONDITION_SATISFIED||r===gl.WAIT_FAILED)break;await kare();}}finally{gl.deleteSync(f);}}
 const birlesecek=()=>{let n=0;for(const e of Z.enemies){const r=e.rig;if(r&&!r.sk17&&!r.gm&&!e.dead&&(r.p674|0)<=2&&r.root.parent&&!(typeof e.wound==='object'&&e.wound))n++;}return n;};
 /* bölge değişince oyun döngüsünde malzemeleri yeniden işaretleyen taramalar (671 görsel, 680 dekor): işaret değişince program da değişir, o yüzden derlemeden önce */
 function tara(){const z=Z;try{if(on671()){G671.z=z;G671.scan=0;G671.t=.4;G671.win=null;ton671(z);alan671(z);tara671(z);bosluk671(z);for(const e of z.enemies)if(!e.g671&&!e.dead&&e.rig)dusman671(e);tara671(z);}}catch(e){S.hata=String(e);}
  try{if(DIYAR680.S.z!==z&&DIYAR680.kur){DIYAR680.S.z=z;DIYAR680.S.t=-1;DIYAR680.kur(z);}}catch(e){S.hata=String(e);}}
 /* oyunun ilk karelerinde eklenen gölgelendirici ekleri (düşman kenar ışığı, külde iz, meşale nefesi) derlemeden önce takılır: yoksa aynı malzeme iki kez derlenir */
 function yamala(){const z=Z;gizliKah();if(!S.kat)return;try{if(typeof kenarE628==='function')for(const e of z.enemies)if(!e.dead)kenarE628(e);if(typeof IZ835!=='undefined'&&IZ835.zemin&&SB830.on()&&SB830.zindan(z))IZ835.zemin(z);if(typeof KG800!=='undefined'&&KG800.isikYama&&KG800.on())KG800.isikYama();}catch(e){S.hata=String(e);}}
 /* örtülü tıklar: bu sırada çıkan bildirimler kartın arkasında kaybolmasın, perde kalkınca gösterilir */
 const SOZ=[];
 function tik(dt){const b=banner,m=msg;banner=function(){SOZ.push([1,arguments]);};msg=function(){SOZ.push([0,arguments]);};try{for(const f of XTICK)try{f(dt);}catch(e){}}finally{banner=b;msg=m;}}
 const yaz=(p,m)=>{S.pct=Math.max(S.pct,Math.round(p));if(m)S.yazi=m;if(S.goster)S.goster(S.pct,S.yazi);};
 const say=(ad,t0)=>S.asama.push([ad,Math.round(simdi()-t0)]);
 async function dilim(n,is,canli,p0,p1){/* is(i): tek parça; kare başına ~14 ms */let i=0;while(i<n&&canli()){const t=simdi();do{is(i++);}while(i<n&&simdi()-t<14);yaz(p0+(p1-p0)*i/n);await kare();}}
 /* bölgenin o katta bulunmayan türleri: takviye ya da pusu ilk kez dövüşün ortasında gelince derleniyordu. Oturumda tür başına bir kez, geçici olarak kurulur, perde kalkmadan silinir. */
 const TUR=new Set(),GEC=[];
 async function turler(canli){const z=Z,A=ACTS[z.act];if(!A||!A.mobs)return;
  if(z.boss){/* patron sahneye sonradan iner: bedeni o anda derlenmesin */const k='P'+z.act;if(TUR.has(k)||z.enemies.some(e=>e.boss)||!BOSS[A.boss])return;TUR.add(k);try{const n=z.nidC,e=spawnEnemy(z,A.boss,P.x,P.z,0,{boss:true});z.nidC=n;if(e){e.gecici754=1;GEC.push([z,e]);}}catch(e){}await kare();return;}for(const e of z.enemies)TUR.add(z.act+e.t);/* katta zaten duran tür yeniden kurulmaz */
  const EK=typeof KARE1014!=='undefined'&&KARE1014.turler?KARE1014.turler():[];/* olaylarla gelenler: bölgeden bağımsız, oturumda bir kez */
  for(const [t,ek] of A.mobs.map(t=>[t,0]).concat(EK.map(t=>[t,1]))){if(!canli()||Z!==z)return;const k=ek?'E'+t:z.act+t;if(ek&&TUR.has(z.act+t)){TUR.add(k);continue;}if(TUR.has(k)||!ENEMY[t])continue;TUR.add(k);try{const n=z.nidC,e=spawnEnemy(z,t,P.x,P.z,0,{});z.nidC=n;if(e){e.gecici754=1;GEC.push([z,e]);}}catch(e){}await kare();}}
 function turSil(){for(const [z,e] of GEC){const i=z.enemies.indexOf(e);if(i>=0)z.enemies.splice(i,1);const r=e.rig&&e.rig.root;if(r&&r.parent)r.parent.remove(r);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);}GEC.length=0;}
 async function isle(q,canli){/* kart açıkken bölge değişirse hazırlık yeni bölge için baştan yapılır (yoksa orası hazırlıksız ve ölçümsüz açılıyordu) */for(let n=0,z;n<3;n++){z=Z;try{await isle0(q,canli);}finally{turSil();}if(Z===z||!canli())return;}}
 async function isle0(q,canli){
  S.on=1;S.pct=0;S.asama=[];S.kat=Z&&Z.kind==='dungeon';let t=simdi();const z=Z,bas=t;
  yaz(6,T('Yol açılıyor','Clearing the way'));
  if(q.start&&!(typeof LOW!=='undefined'&&LOW))for(const ad of listeOku())try{loadGLB(ad);}catch(e){}
  if(S.kat)for(const k in FX13.n)for(let i=0;i<FX13.n[k];i++)try{fxt13(k,i);}catch(e){}
  /* 1 dosyalar: ilerleme oldukça bekle; 1,6 sn hiç dosya bitmezse ya da süre dolarsa geç */
  {const cap=q.start?9000:5000,n0=S.inen,b0=Math.max(1,bekleyen());S.son=simdi();
   while(canli()&&bekleyen()>0&&simdi()-t<cap&&simdi()-S.son<1600){yaz(8+32*Math.min(1,(S.inen-n0)/Math.max(b0,S.inen-n0+bekleyen())),T('Taşlar ve eşyalar yerine konuyor','Setting stone and furniture'));await kare();}}
  try{METIN755.kat(Z);}catch(e){}
  await kare();say('dosya',t);if(!canli()||Z!==z)return;
  /* 2 düşman bedenleri */
  t=simdi();if(S.kat)await turler(canli);
  if(S.kat&&typeof birlesT674==='function'){const n=Math.max(1,birlesecek());P674.yeni=90;for(let i=0;i<60&&canli()&&birlesecek()>0;i++){yaz(40+12*(1-birlesecek()/n),T('Aşağıdakiler uyanıyor','Those below are stirring'));birlesT674();await kare();}}
  if(S.kat){tara();await kare();}
  /* dövüşte ilk kez üretilen sesler: oda yankısı (737, ~22 ms) ve efor nefesleri (260) */
  if(AU.ctx&&SET.sound){try{if(S.kat)SES737.kur();}catch(e){}await kare();for(let j=0;j<3;j++){try{EFFORT276.hazir(j);}catch(e){}await kare();}}
  say('beden',t);if(!canli()||Z!==z)return;
  /* 3 efektler ve düşmanların saydam hâli */
  t=simdi();yaz(54,T('Büyüler sınanıyor','Testing the spells'));await kare();let topla=null;
  if(typeof efekt674==='function'){if(!S.fx){tut674();efekt674();S.fx=1;await kare();}
   if(S.kat){P674.z=Z;P674.gor.clear();P674.bekle=0;P674.yeni=90;for(let i=0,o=-1;i<40&&canli()&&o!==P674.isin;i++){o=P674.isin;isit674(2);yaz(54+Math.min(12,i));await kare();}tut674();}}
  say('efekt',t);if(!canli()||Z!==z)return;
  /* 4 dekor birleştirme, dokular */
  t=simdi();yaz(67,T('Duvarlar isleniyor','Dressing the walls'));if(S.kat){dec17(Z);await kare();}
  /* bölge girişinde döngünün ilk yarım saniyesinde kurulanlar (toplu çizim 71, kalabalık 594, kapı ışığı 76, hava 678, gölge 680): kart altında kurulsun. Düşman ve oyuncu ilerlemez, hasar kapalıdır. */
  {const x=P.x,y=P.z,h=P.hp;for(const dt of [.05,.25,.25]){tik(dt);await kare();if(!canli()||Z!==z)return;}P.x=x;P.z=y;P.hp=Math.max(P.hp,h);}
  /* kasaba: yakındaki kasabalıların bedeni yürürken, vitray camı oyunun ilk saniyesinde tek karede kuruluyordu (4-28 ms). İkisi de kart altında biter; kasabalı gizli durur, görünürlüğünü 29 verir */
  if(Z===TOWN&&!S.kat){const t0=simdi();try{VIT964.kur();}catch(e){console.warn('754 vitray',e);}await kare();
   try{const L=HK29.list.filter(o=>o.root&&!o.rig).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z)).slice(0,LOW?8:HIGH?48:32);
    await dilim(L.length,i=>{if(simdi()-t0>1500)return;try{rig29(L[i]);if(!L[i].wantVis){L[i].root.visible=false;if(L[i].inter)L[i].inter.hidden=true;}}catch(e){}},canli,67,72);
    /* 1090: isimli esnaf ve devriye */if(typeof ESNAF1090!=='undefined'&&HALK1090.AK){const E=ESNAF1090.liste();await dilim(E.length,i=>ESNAF1090.giy(E[i]),canli,72,74);}}catch(e){console.warn('754 halk',e);}
   say('halk',t0);if(!canli()||Z!==z)return;}
  if(Z===TOWN&&typeof ORTU1091!=='undefined')ORTU1091.tara();if(typeof DIKGV1092!=='undefined'){DIKGV1092.hazirla();DIKGV1092.esle();}if(typeof HALKA1093!=='undefined')HALKA1093.hazir();/* kül örtüsü ilk derlemeden önce malzemede olsun */
  topla=prova();
  try{
   {const L=dokular();await dilim(L.length,i=>{try{if(dokuIs754(L[i]))S.sayi++;}catch(e){}},canli,67,82);}
   say('doku',t);if(!canli()||Z!==z)return;
   /* 5 bütün sahne, gizli parçalar ve provadaki efektlerle bir kez çizilir */
   t=simdi();yaz(84,T('Meşaleler yakılıyor','Lighting the torches'));await kare();yamala();await derle(canli);if(!canli()||Z!==z)return;S.ben=1;const kalkanSil=kalkanProva754();try{warm17();}finally{kalkanSil();S.ben=0;}gordum();if(typeof tut674==='function')tut674();
  }finally{topla();}
  await kartBekle(canli,5000);say('sahne',t);if(!canli()||Z!==z)return;
  /* 6 deneme kareleri: üst üste üç kare düzgün ya da birbirine eşit akınca (en çok 1,8 sn) perde kalkar */
  turSil();t=simdi();yaz(94,T('Kapı aralanıyor','The gate is opening'));let iyi=0,o=simdi(),d0=0;while(canli()&&iyi<3&&simdi()-t<1800){try{render();}catch(e){break;}await kartBekle(canli,900);await kare();const n=simdi(),d=n-o;/* yavaş telefon 40 ms'ye hiç inmez: kareler eşitlenince de hazır sayılır, 1,8 sn boşuna beklenmez */iyi=d<40||Math.abs(d-d0)<d*.2?iyi+1:0;d0=d;o=n;}
  say('deneme',t);
  /* panellerin ilk açılışı ve portrenin gölgelendiricileri (995) */
  t=simdi();if(typeof PANEL995!=='undefined')try{await PANEL995.isit(canli,kare);}catch(e){S.hata=String(e);}say('panel',t);if(!canli()||Z!==z)return;
  /* 7 kalibrasyon: 60'ı tutan en yüksek görüntü burada seçilir (995) */
  t=simdi();if(typeof KAL995!=='undefined')try{await KAL995.olc(canli);}catch(e){S.hata=String(e);}say('ayar',t);if(!canli()||Z!==z)return;
  turleriYaz();S.sicak.set(z,1);if(S.kat)listeYaz();S.toplam=Math.round(simdi()-bas);yaz(100,T('Hazır','Ready'));
 }
 /* --- oyun sırasında: sahnenin tamamı değil, yalnız yeni gelenler, kare başına bir iş --- */
 function gordum(){scene.traverse(o=>{if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])if(m)S.gor.add(m);});}
 let kuyZ754=null;const kuyTex754=new Set(),kuyNes754=new Map(),kuyMat754=new Set();
 function kuyTemiz754(){S.kuy.length=0;kuyTex754.clear();kuyNes754.clear();kuyMat754.clear();kuyZ754=null;}
 function artim(){if(typeof GFX69!=='undefined'&&GFX69.lost){kuyTemiz754();return;}if(kuyZ754!==Z){kuyTemiz754();kuyZ754=Z;}scene.traverse(o=>{if(!o.material||!(o.isMesh||o.isSprite||o.isPoints||o.isLine))return;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(!m||S.gor.has(m)||kuyMat754.has(m))continue;
  for(const k in m){const v=m[k];if(v&&v.isTexture&&!kuyTex754.has(v)&&hazirDoku(v)){kuyTex754.add(v);S.kuy.push(v);}}
  if(m.isShaderMaterial){S.gor.add(m);continue;}let ms=kuyNes754.get(o);if(!ms){kuyNes754.set(o,ms=[]);S.kuy.push(o);}ms.push(m);kuyMat754.add(m);}});if(!S.kuy.length)kuyZ754=null;}
 function birIs(){if(kuyZ754!==Z){kuyTemiz754();return;}const o=S.kuy.shift();if(!o)return;try{if(o.isTexture){kuyTex754.delete(o);dokuIs754(o);return;}
  const ms=kuyNes754.get(o)||[];kuyNes754.delete(o);for(const m of ms)kuyMat754.delete(m);if(!sahnede(o))return;
  const now=Array.isArray(o.material)?o.material:[o.material];if(!ms.some(m=>now.includes(m)))return;
  const c=o.children;o.children=[];TS.fog=scene.fog;TS.environment=scene.environment;TS.children=(FPS17.lights||lights17()).concat([o]);try{renderer.compile(TS,camera);for(const m of ms)if(now.includes(m))S.gor.add(m);}finally{TS.children=[];o.children=c;}}finally{if(!S.kuy.length)kuyZ754=null;}}
 if(AK){
  /* Late jobs reference scene objects/textures strongly. An invalid GL
     generation cannot finish them; drop references now, not only on restore.
     Independent of program pinning (c754p=0 still has the late queue). */
  renderer.domElement.addEventListener('webglcontextlost',kuyTemiz754);
  renderer.domElement.addEventListener('webglcontextrestored',()=>{S.sicak=new WeakMap();S.gor=new WeakSet();kuyTemiz754();});
  const _w=warm17;warm17=function(){if(S.on&&!S.ben)return;/* kart açılırken istenen ilk ısınma: dosyalar gelmeden yapılırdı, isle() sonunda bir kez yapar */if(!S.on&&Z&&S.sicak.get(Z)){try{artim();}catch(e){}return;}const r=_w.apply(this,arguments);if(!S.on&&Z){S.sicak.set(Z,1);gordum();}return r;};
  /* geç gelen dekor yoksa oyun ortasında yeniden birleştirme taraması yapılmaz */
  const _d=dec17,dn=new WeakMap();dec17=function(z){if(z&&!S.on&&MODE==='play'&&S.sicak.get(z)&&dn.get(z)===S.inen)return;if(z)dn.set(z,S.inen);return _d.apply(this,arguments);};
  /* doğan düşman, malzemesi işaretlendikten sonra bir kez derlenir (önce işaretsiz, sonra işaretli iki kez derleniyordu); kart altındaysa isle() yapar */
  const _is=isit674;isit674=function(){if(on671()&&Z)for(const e of Z.enemies){const r=e.rig;if(r&&!e.dead&&e.m754!==(r.sk17||1)){e.m754=r.sk17||1;dusmanMat671(e);}}return _is.apply(this,arguments);};/* beden sonradan değişince (635) işaret derlemeden önce */
  /* 56_flow bölge değişince bütün sahneyi bir karede sırayla derletiyordu; kart açıkken aynı işi derle() yan yana ve karelere bölerek yapar */
  const _rc=renderer.compile;renderer.compile=function(sc){if(sc===scene&&S.on){const g=warmGroup5;if(g&&g.parent===scene){/* warm5: yalnız kendi efekt topları */TS.fog=scene.fog;TS.environment=scene.environment;TS.children=lights17().concat([g]);try{return _rc.call(this,TS,camera);}finally{TS.children=[];}}if(!S.ben){S.atla=(S.atla||0)+1;return;}
   const L=[];scene.traverse(o=>{if(o.material&&cizilmez(o))L.push(o,o.material);});for(let i=0;i<L.length;i+=2)L[i].material=undefined;try{return _rc.apply(this,arguments);}finally{for(let i=0;i<L.length;i+=2)L[i].material=L[i+1];}}return _rc.apply(this,arguments);};
  let dogum=0;const _wr=warmRig17;warmRig17=function(){if(dogum||kah&&!S.sicak.get(Z))return;return _wr.apply(this,arguments);};
  /* kodla kurulan kahraman gövdesi, hazır beden (170/686) inecekse görünmeden değişir: kart açılmadan ısıtılmaz; inmezse kartın kendi derlemesi zaten görür */
  let kah=0;const _bp=buildPlayerRig;buildPlayerRig=function(){const c=P&&P.cls,E=typeof KG170!=='undefined'&&KG170.URL[c]&&KG170.C[c],n=E&&(E.st===1||E.st===2)?1:0,b=n&&on170()?1:0;kah+=n;FPS17.bos+=b;/* görünmeyecek gövde birleştirilmez */try{return _bp.apply(this,arguments);}finally{kah-=n;FPS17.bos-=b;}};
  const _se=spawnEnemy;spawnEnemy=function(){dogum++;let e;try{e=_se.apply(this,arguments);}finally{dogum--;}if(!dogum&&e&&e.rig&&!S.on&&MODE==='play'&&S.sicak.get(Z))warmRig17(e.rig);return e;};
  /* gemi girişiyle başlayan yeni oyunda kart yoktur: kalan kasabalılar panel açıkken, ekran dururken birer birer kurulur */
  setInterval(()=>{if(!PANEL||S.on||document.hidden||MODE!=='play'||Z!==TOWN||!P||LOW||HK29.list.filter(o=>o.rig).length>=(HIGH?48:32))return;let k=null,m=1e9;for(const o of HK29.list)if(o.root&&!o.rig&&!o.hid){const d=Math.hypot(o.x-P.x,o.z-P.z);if(d<m){m=d;k=o;}}
   if(k)try{rig29(k);if(!k.wantVis){k.root.visible=false;if(k.inter)k.inter.hidden=true;}}catch(e){}},160);
  XTICK.push(()=>{if(S.kuy.length&&!S.on)try{birIs();S.kare++;}catch(e){S.hata=String(e);}});
  HAZIR297.kur({isle,metin:(q,d,n)=>{S.on=1;S.pct=0;try{METIN755.ac(q,d,n);}catch(e){console.warn('754 metin',e);}},dokun:()=>{try{METIN755.sonraki();}catch(e){}},
   bitti:q=>{S.on=0;for(const [b,a] of SOZ.splice(0))try{(b?banner:msg).apply(null,a);}catch(e){}if(q&&q.start&&q.cut&&!(typeof LOW!=='undefined'&&LOW)){/* yeni oyun: açılış sahnesi oynarken mahzenin modelleri sırayla iner */const L=listeOku().slice();(function in_(){const ad=L.shift();if(!ad)return;const g=()=>setTimeout(in_,150);loadGLB(ad).then(g,g);})();}if(MODE==='play'&&Z&&!S.sicak.get(Z))requestAnimationFrame(warm17);try{METIN755.kapa();}catch(e){}FGOV.grace=Math.max(FGOV.grace,simdi()+2500);}});
 }
 return {S,AK,bekleyen,artim,dokular};
})();
