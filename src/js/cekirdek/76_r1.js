/* ================= ALFA 0.9.4 · TUR 1: performans + rahatlık ================= */
/* ---- 1) Düşman iskeleti birleştirme: aynı kemik + aynı malzeme = tek parça (önbellekli) ---- */
const RGC6=new Map();let RGC6n=0;
function mergeGeos6(list){/* list: [{g,m}] -> tek BufferGeometry (position, normal, uv) */
 let n=0;const parts=list.map(({g,m})=>{let x=g.index?g.toNonIndexed():g.clone();x.applyMatrix4(m);n+=x.attributes.position.count;return x;});
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);let o=0;
 for(const x of parts){const c=x.attributes.position.count;pos.set(x.attributes.position.array,o*3);if(x.attributes.normal)nor.set(x.attributes.normal.array,o*3);if(x.attributes.uv)uv.set(x.attributes.uv.array,o*2);o+=c;x.dispose();}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));G.computeBoundingSphere();return G;}
function mergeRig6(r){const refs=new Set();for(const k in r){const v=r[k];if(v&&v.isMesh)refs.add(v);}
 const groups=[];r.root.traverse(g=>{if(g.children&&g.children.length>1)groups.push(g);});let saved=0;
 for(const g of groups){const by=new Map();for(const c of g.children){if(!c.isMesh||c.isSkinnedMesh||c.isInstancedMesh||refs.has(c)||c.children.length||c.userData.base||c.userData.ol||!c.visible||Array.isArray(c.material)||c.material===blobMat||c.morphTargetInfluences||c.renderOrder)continue;
   const a=c.geometry.attributes;if(!a.position||!a.normal||a.color||a.skinIndex)continue;const k=c.material.uuid+'|'+(c.castShadow?1:0)+'|'+(c.frustumCulled?1:0);(by.get(k)||by.set(k,[]).get(k)).push(c);}
  for(const L of by.values()){if(L.length<2)continue;L.forEach(c=>c.updateMatrix());
   const sig=L.map(c=>c.geometry.uuid+':'+c.matrix.elements.map(v=>Math.round(v*500)).join(',')).join('|');let G=RGC6.get(sig);
   if(!G){G=mergeGeos6(L.map(c=>({g:c.geometry,m:c.matrix})));if(RGC6n<500){RGC6.set(sig,G);RGC6n++;G.dispose=function(){};}else G.userData.own6=1;}
   const m=new THREE.Mesh(G,L[0].material);m.castShadow=L[0].castShadow;m.receiveShadow=L[0].receiveShadow;m.frustumCulled=L[0].frustumCulled;m.userData.m6=1;g.add(m);L.forEach(c=>g.remove(c));saved+=L.length-1;}}
 r.m6=saved;return r;}
{const _br=buildRig;buildRig=function(o){const r=_br.apply(this,arguments);try{if(r&&!(o&&o.hero)&&!r.hero&&SET.merge6!==false)mergeRig6(r);}catch(e){console.warn('mergeRig6',e);}return r;};}
{const _dr=disposeRig;disposeRig=function(r){try{r.root.traverse(o=>{if(o.geometry&&o.geometry.userData&&o.geometry.userData.own6)o.geometry.dispose();});}catch(e){}return _dr.apply(this,arguments);};}
/* ---- 2) Konum ızgarası: düşman ayrışması O(n²) yerine komşu hücreler ---- */
const SG6={on:false,m:new Map(),out:[],pool:[]};
function sgKey6(x,z){return((x>>1)+512)*4096+((z>>1)+512);}
/* Yalnız updateEnemies'in iç döngüsü tüketir; sonraki sorgu aynı listeyi kullanır. */
function sgNear6(e){const o=SG6.out;let n=0;const cx=Math.floor(e.x)>>1,cz=Math.floor(e.z)>>1;
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const L=SG6.m.get(((cx+a)+512)*4096+((cz+b)+512));if(L)for(let i=0;i<L.length;i++)o[n++]=L[i];}o.length=n;return o;}
{const _ue=updateEnemies;updateEnemies=function(){
 const {m,pool,out}=SG6;let used=0;
 try{const L=Z&&Z.enemies;if(L&&L.length>24){for(const e of L){if(e.dead)continue;const k=sgKey6(Math.floor(e.x),Math.floor(e.z));let a=m.get(k);
  if(!a){a=pool[used]||(pool[used]=[]);used++;m.set(k,a);}a.push(e);}SG6.on=true;}}catch(e){SG6.on=false;}
 try{return _ue.apply(this,arguments);}finally{
  /* Seyrek kata veya kasabaya geçince eski düşmanları bellekte tutma. */
  SG6.on=false;if(used){m.clear();out.length=0;for(let i=0;i<used;i++)pool[i].length=0;}
 }};}
/* ---- 3) HUD: mobilde saniyede 30 kez (kare başına iş yarıya) ---- */
{let hc=0;const _h=hud;hud=function(){if(document.body.classList.contains('mob')&&(++hc&1)&&!P.dead)return;return _h.apply(this,arguments);};}
/* ---- 4) Müzik akış olarak: 2 parçanın ~170 MB'lık çözülmüş hâli yerine sıkıştırılmış akış ---- */
// Müzik de efektler gibi aynı Web Audio grafiğinde. Durunca büyük PCM tamponunu bırak.
function mel6(path){
 const c=AU.ctx,output=c.createGain();
 let source=null,offset=0,start=0,rate=1,pending=null,wanted=false,retry=0;
 function position(){return source?(offset+(c.currentTime-start)*rate)%source.buffer.duration:offset;}
 function stop(){if(source){offset=position();source.stop();source.disconnect();source=null;}}
 return {
  output,get paused(){return !wanted;},
  set playbackRate(v){offset=position();start=c.currentTime;rate=v;if(source)source.playbackRate.value=v;},
  set currentTime(v){offset=v;start=c.currentTime;if(source){const buffer=source.buffer;stop();offset=v;begin(buffer);}},
  pause(){wanted=false;stop();},
  async play(){
   if(Date.now()<retry)return;
   wanted=true;
   if(source||pending)return pending;
   pending=fetch(path.startsWith('@')?path.slice(1):'data:audio/mpeg;base64,'+path)
    .then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer();})
    .then(data=>wanted?c.decodeAudioData(data):null)
    .then(buffer=>{if(wanted&&buffer)begin(buffer);else wanted=false;})
    .catch(e=>{wanted=false;retry=Date.now()+10000;throw e;})
    .finally(()=>{pending=null;});
   return pending;
  }
 };
 function begin(buffer){
  source=c.createBufferSource();source.buffer=buffer;source.loop=true;
  source.playbackRate.value=rate;source.connect(output);start=c.currentTime;
  source.start(0,offset%buffer.duration);
 }
}

const MU6={d:null,dn:null,b:null,bn:null,bg:null,bOn:false,pT:0};
dmusLoad=function(){};bmusLoad=function(){};
dmusSync=function(){if(!AU.ctx)return;const c=AU.ctx,want=dmusWant();
 if(want&&!MU6.d){try{MU6.d=mel6(DMUS64);MU6.dn=MU6.d.output;DMG=c.createGain();DMG.gain.value=0;DMF=c.createBiquadFilter();DMF.type='lowpass';DMF.frequency.value=18000;MU6.dn.connect(DMF);DMF.connect(DMG);DMG.connect(AU.m);}catch(e){return;}}
 if(!MU6.d)return;const on=want&&!MU6.bOn;if(on){clearTimeout(MU6.pT);MU6.pT=0;if(MU6.d.paused)MU6.d.play().catch(()=>{});}
 DMG.gain.setTargetAtTime(on?.4:0,c.currentTime,on?.8:.5);if(!on&&!MU6.d.paused&&!MU6.pT)MU6.pT=setTimeout(()=>{MU6.pT=0;if(!(dmusWant()&&!MU6.bOn))MU6.d.pause();},2500);
 if(typeof BGMG!=='undefined'&&BGMG)BGMG.gain.setTargetAtTime(want?0:(SET.sound?.3:0),c.currentTime,.6);};
setInterval(()=>{try{if(!AU.ctx)return;const c=AU.ctx,on=bossFightOn();
 if(on&&!MU6.bOn){if(!MU6.b){MU6.b=mel6(BMUS64);MU6.bn=MU6.b.output;MU6.bg=c.createGain();MU6.bg.gain.value=0;MU6.bn.connect(MU6.bg);MU6.bg.connect(AU.m);}
  MU6.bOn=true;BMON=true;MU6.b.currentTime=0;MU6.b.play().catch(()=>{});MU6.bg.gain.setTargetAtTime(.5,c.currentTime,.5);dmusSync();}
 else if(!on&&MU6.bOn){MU6.bOn=false;BMON=false;MU6.bg.gain.setTargetAtTime(0,c.currentTime,1.2);setTimeout(()=>{if(!MU6.bOn)MU6.b.pause();},5000);dmusSync();}}catch(e){}},400);
/* ---- 5) PWA: GitHub Pages'te çevrimdışı önbellek + ana ekrana ekle (her açılışta önce ağ, yoksa önbellek) ---- */
if('serviceWorker' in navigator&&/github\.io$/.test(location.hostname))addEventListener('load',()=>{navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});});
/* ---- 6) Ayarlar: pil modu, hazır profiller, bildirim yoğunluğu, ganimet profilleri ---- */
function setPreset6(k){if(k==='akici'){SET.bat=false;SET.q='mid';SET.shake=true;SET.ntf=1;}else if(k==='guzel'){SET.bat=false;SET.q='high';SET.shake=true;SET.ntf=2;}else if(k==='pil'){SET.bat=true;SET.q='low';SET.ntf=0;}batApply6();}
function batApply6(){try{if(typeof FGOV!=='undefined'){FGOV.next=0;if(SET.bat&&FGOV.lv<2){FGOV.lv=2;fgApply();}}}catch(e){}}
function lootPreset6(k){if(k==='bas'){SET.filt=0;SET.pick=1;SET.hideNormal=false;}else if(k==='build'){SET.filt=1;SET.pick=3;SET.hideNormal=true;}else if(k==='efs'){SET.filt=2;SET.pick=3;SET.hideNormal=true;}SET.lp6=k;}
{const _sh=setHTML;setHTML=function(){const h=_sh.apply(this,arguments);const b=(k,v,n,on)=>`<button class="btn sm${on?' pri':''}" data-s6="${k}:${v}">${n}</button>`;
 const add=`<div class="li s6h"><span>Hazır profil</span><div class="row">${b('pre','akici','Akıcı',SET.pre6==='akici')}${b('pre','guzel','Güzel',SET.pre6==='guzel')}${b('pre','pil','Pil',SET.pre6==='pil')}</div></div>
 <div class="li"><span>Pil modu <small style="color:var(--dim)">(30 FPS, bloom kapalı)</small></span>${b('bat',1,SET.bat?'Açık':'Kapalı',!!SET.bat)}</div>
 <div class="li"><span>Bildirim yoğunluğu</span><div class="row">${b('ntf',0,'Sade',SET.ntf===0)}${b('ntf',1,'Normal',SET.ntf==null||SET.ntf===1)}${b('ntf',2,'Hepsi',SET.ntf===2)}</div></div>
 <div class="li"><span>Ganimet profili</span><div class="row">${b('lp','bas','Başlangıç',SET.lp6==='bas')}${b('lp','build','Build',SET.lp6==='build')}${b('lp','efs','Sadece efsanevi',SET.lp6==='efs')}</div></div>`;
 return h.replace('<div class="list">','<div class="list">'+add);};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-s6]');if(!b)return;const[k,v]=b.dataset.s6.split(':');
 if(k==='pre'){SET.pre6=v;setPreset6(v);}else if(k==='bat'){SET.bat=!SET.bat;SET.pre6=null;batApply6();}else if(k==='ntf')SET.ntf=+v;else if(k==='lp')lootPreset6(v);
 try{saveSet&&saveSet();}catch(x){}try{localStorage.setItem('km2set',JSON.stringify(SET));}catch(x){}try{renderPanel();}catch(x){}sfx&&sfx('click');},true);
{const _ll=llPush;llPush=function(h){const n=SET.ntf==null?1:SET.ntf;const r=_ll.apply(this,arguments);try{const cap=n===0?2:n===2?8:5;while(LLOG.children.length>cap)LLOG.removeChild(LLOG.firstChild);
 if(n!==1){const d=LLOG.lastChild;if(d){const t=n===0?2000:4800;setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),600);},t);}}}catch(e){}return r;};}
/* ---- 7) Kaldığın yerden devam: uygulama kapanınca kat kaydedilir ---- */
const RES6K=()=>'km_res6_'+SLOT;
function res6Save(){try{if(MODE==='play'&&Z&&Z.kind==='dungeon'&&Z.floor&&!Z.world&&!Z.boss&&!P.dead)localStorage.setItem(RES6K(),JSON.stringify({f:Z.floor,t:Date.now(),n:P.name}));}catch(e){}}
function res6Clear(){try{localStorage.removeItem(RES6K());}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)res6Save();});addEventListener('pagehide',res6Save);
setInterval(()=>{if(MODE==='play'&&Z&&Z.kind==='town')res6Clear();},5000);
{const _pd=playerDie;playerDie=function(){res6Clear();return _pd.apply(this,arguments);};}
function res6Offer(){let d;try{d=JSON.parse(localStorage.getItem(RES6K())||'null');}catch(e){}if(!d||Date.now()-d.t>12*3600e3||!P||d.n!==P.name)return;
 const c=document.createElement('div');c.id='res6';c.innerHTML=`<b>Kaldığın yerden devam?</b><small>${d.f}. kattaydın · kat yeniden kurulur</small><div><button class="btn pri" data-r="go">⤵ ${d.f}. kata in</button><button class="btn" data-r="no">Kasabada kal</button></div>`;
 document.body.appendChild(c);c.onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;c.remove();res6Clear();if(b.dataset.r==='go')try{enterFloor(d.f);}catch(x){}};setTimeout(()=>{if(c.parentNode)c.remove();},15000);}
{const b=$('#bCont');if(b)b.addEventListener('click',()=>setTimeout(()=>{if(MODE==='play'&&Z&&Z.kind==='town')res6Offer();},1400));}
/* ---- 8) Tek tuşla kasaba turu: akıllı kuşan · çöpü sat · büyülüleri sök · taş/tılsım/harita sandığa ---- */
function townTour6(){if(!Z||Z.kind!=='town'){msg('Kasaba turu sadece kasabada');return;}let eq=0,so=0,sv=0,st=0;const g0=P.gold;
 try{const before=JSON.stringify(Object.keys(P.eq).map(k=>P.eq[k]&&P.eq[k].id));smartEquip();if(JSON.stringify(Object.keys(P.eq).map(k=>P.eq[k]&&P.eq[k].id))!==before)eq=1;}catch(e){}
 for(const it of P.inv.slice()){if(it.lock||it.set||it.chase||it.uniq)continue;
  if(it.kind==='gear'&&it.rar===0&&!(isUpgrade(it)>0)){P.gold+=itemValue(it);P.inv.splice(P.inv.indexOf(it),1);so++;}
  else if(it.kind==='gear'&&it.rar===1&&!(isUpgrade(it)>0)){salvage(it);sv++;}
  else if(it.kind==='support'||it.kind==='waystone'||it.kind==='charm'){P.stash.push(it);P.inv.splice(P.inv.indexOf(it),1);st++;}}
 calcStats();save();try{renderPanel();}catch(e){}sfx('gold');llPush(`◫ Kasaba turu · ${so} satıldı (+${P.gold-g0} altın) · ${sv} söküldü · ${st} sandığa${eq?' · ekipman yükseltildi':''}`);}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(0&&PANEL==='inv'&&Z&&Z.kind==='town'){/* P5: Kasaba turu artık Ayarlar > Kısayollar */const bar=document.querySelector('.bagx');if(bar&&!bar.querySelector('[data-tt6]')){const b=document.createElement('button');b.className='btn sm pri';b.dataset.tt6=1;b.textContent='◫ Kasaba turu';b.onclick=townTour6;bar.prepend(b);}}}catch(e){}return r;};}
/* ---- 9) Mini haritaya dokun → oraya yürü (hasar alınca / joystick'le durur) ---- */
{const mm=$('#mm');if(mm){mm.style.pointerEvents='auto';
 mm.addEventListener('pointerdown',e=>{if(MODE!=='play'||!Z||P.dead||PANEL)return;e.stopPropagation();e.preventDefault();const r=mm.getBoundingClientRect(),cw=200,px=(e.clientX-r.left)*cw/r.width,py=(e.clientY-r.top)*cw/r.height;
  const s=Math.min(cw/30,4.2)*(cam.zoom>1.1?.8:1),wx=P.x+(px-cw/2)/s,wz=P.z+(py-cw/2)/s;if(wx<0||wz<0||wx>=Z.W||wz>=Z.H)return;
  CLK.kind='move';setGoal(wx,wz);CLK.mm6=1;if(!CLK.path){CLK.kind=null;msg('Oraya yol yok');return;}ringFx(wx,wz,0x7fe0ff,.15,.8,.5);llPush('➤ Hedefe yürünüyor · joystick ya da hasar durdurur');});}}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(){const r=_eh.apply(this,arguments);if(CLK.mm6&&CLK.kind==='move'){CLK.kind=null;CLK.mm6=0;}return r;};}
/* ---- 10) Hızlı Mahzen: 5 dakika, tek kat, %60 temizlikte garantili nadir+ ödül ---- */
const QK6={on:false,t:0,n0:0,k:0,done:false};
function quick6(){if(!Z||Z.kind!=='town'){msg('Hızlı Mahzen kasabadan başlar');return;}const f=Math.max(1,(P.maxFloor||1)-1);QK6.on=true;QK6.t=300;QK6.done=false;QK6.k=0;enterFloor(f);setTimeout(()=>{QK6.n0=Z.enemies.filter(e=>!e.dead&&!e.ally).length;llPush(`ϟ Hızlı Mahzen başladı · 5 dk · ${Math.ceil(QK6.n0*.6)} düşman kes`);},600);}
{const _ke=killEnemy;killEnemy=function(e){const r=_ke.apply(this,arguments);try{if(QK6.on&&!QK6.done&&e&&!e.ally){QK6.k++;if(QK6.n0&&QK6.k>=Math.ceil(QK6.n0*.6)){QK6.done=true;const it=makeGear(Z.alvl||P.lvl,chance(.25)?3:2);dropItem(it,P.x+.6,P.z);P.gold+=200+P.lvl*20;sfx('lvl');llPush('ϟ Hızlı Mahzen tamam! Garantili ödül düştü · +'+(200+P.lvl*20)+' altın');}}}catch(x){}return r;};}
XTICK.push(dt=>{if(!QK6.on)return;if(!Z||Z.kind==='town'){QK6.on=false;$('#qk6')&&$('#qk6').remove();return;}QK6.t-=dt;let el=$('#qk6');if(!el){el=document.createElement('div');el.id='qk6';document.body.appendChild(el);}
 const m=Math.max(0,QK6.t);el.innerHTML=`ϟ ${QK6.done?'Tamamlandı':`${Math.floor(m/60)}:${String(Math.floor(m%60)).padStart(2,'0')} · ${QK6.k}/${Math.ceil(QK6.n0*.6)}`}`;if(QK6.t<=0&&!QK6.done){QK6.on=false;el.remove();llPush('ϟ Hızlı Mahzen süresi doldu');}});
setInterval(()=>{try{let b=$('#qkb6');const show=!(typeof matchMedia==='function'&&matchMedia('(pointer: coarse)').matches)&&!document.body.classList.contains('hud-mob')&&!document.body.classList.contains('mob')&&MODE==='play'&&Z&&Z.kind==='town'&&!PANEL&&(P.maxFloor||0)>=2;if(show&&!b){b=document.createElement('button');b.id='qkb6';b.className='btn';b.innerHTML='ϟ Hızlı Mahzen<small>5 dk · garantili ödül</small>';b.onclick=quick6;document.body.appendChild(b);}else if(!show&&b)b.remove();}catch(e){}},600);
