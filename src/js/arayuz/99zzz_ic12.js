/* ================= Alfa 1.2 · İkonografi: Emre'nin çizdiği görsel paketler (assets/ic12 atlasları, assets/ui12 arayüz parçaları)
   Eşya (taban/kademe/nadirlik/türev renk varyantı), beceri (sınıf başına), sınıf amblemi, para/malzeme, görev işaretleri, patron portreleri,
   düşman bestiyeri, dünya haritası, envanter nadirlik çerçeveleri, panel dokusu. Görsel yüklenemezse eski vektör ikonlara düşer. ================= */
const IC12={b:'assets/ic12/',u:'assets/ui12/',on:SET.ic12!==false,
 m:{w:[4,4],a:[4,4],cur:[4,4],u1:[4,4],sk1:[4,4],sp:[4,4],misc:[4,4],wp2:[5,5],skm:[5,5],skd:[5,5],gem:[5,6],acc:[5,6],ban:[4,5],en:[5,5],st:[3,4],cls:[2,4],poi:[3,4],set:[3,4],pas:[5,5],u2:[5,5],craft:[5,5]}};
function h12(s){s=String(s||'');let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function ic12Svg(sh,i,f,sz){const d=IC12.m[sh];if(!d)return'';const[R,C]=d,r=Math.floor(i/C),c=i%C,S=sz||24;
 return`<svg x="0" y="0" width="${S}" height="${S}" viewBox="0 0 24 24" overflow="hidden"><image href="${IC12.b+sh}.webp" x="${-c*24}" y="${-r*24}" width="${C*24}" height="${R*24}" preserveAspectRatio="none"/></svg>`;}/* not: filtre büyük atlas <image>'ına değil dış küçük svg'ye uygulanır (atlasın tamamına filtre her ikonda dev ara bellek açıp sayfayı çökertiyordu) */
function ic12Css(sh,i){const[R,C]=IC12.m[sh],r=Math.floor(i/C),c=i%C;return`background-image:url(${IC12.b+sh}.webp);background-size:${C*100}% ${R*100}%;background-position:${C>1?c/(C-1)*100:0}% ${R>1?r/(R-1)*100:0}%;background-repeat:no-repeat`;}
const P12=(sh,...ix)=>ix.map(i=>[sh,i]);
/* --- eşya havuzları (kademe sırasıyla: düşük → yüksek) --- */
const IP12={sword:[['w',0],['w',1],['w',3],['w',2]],great:[['w',3],['w',0],['w',2]],axe:P12('w',4,5),mace:P12('w',6),hammer:P12('w',15),dagger:[['w',7],...P12('wp2',12,15,18)],
 staff:P12('w',8,11),wand:P12('w',9,11),orb:P12('w',10),scythe:[['w',14],...P12('wp2',10,13)],bow:P12('w',12),xbow:P12('w',13),spear:P12('wp2',0,1,7,8,5,6,2,4,3),flail:P12('w',6),
 blades:P12('wp2',11,17,16,19),shield:P12('wp2',20,21,22),helm:P12('a',0,2,1,3),armor:[...P12('a',4,7,5,6),...P12('acc',6,8,7,10,9,11)],gloves:P12('a',8,9),boots:P12('a',10,11),
 belt:[['a',12],...P12('acc',15,14,16,12,13,17)],ring:[...P12('a',14,15),...P12('acc',18,20,19,22,21,23)],amulet:[['a',13],...P12('acc',24,25,26,27,28,29)]};
const IU12={sword:[['u1',12],['u2',5]],great:[['u1',8],['u2',5]],axe:[['u1',5]],mace:[['u2',3]],hammer:[['u2',3]],dagger:[['u2',4],['wp2',18]],staff:[['u1',9],['u2',6]],wand:[['u2',6],['u1',9]],orb:[['u1',15]],
 scythe:[['u1',11]],bow:[['u2',7]],xbow:[['u1',14],['u2',8]],spear:[['wp2',9],['wp2',3]],flail:[['u2',9]],blades:[['u2',2],['wp2',19]],helm:P12('u1',4,10,13).concat(P12('u2',10,14)),armor:[['u1',2],['u1',6],['u2',11]],
 gloves:[['u1',3],['u2',12]],boots:[['u2',0],['u2',13]],belt:[['u2',17],['u2',18]],ring:[['u1',1],['u2',15]],amulet:[['u1',0],['u1',7],['u2',16],['u2',20],['u2',21],['u2',23]]};
const RF12=['saturate(.6) brightness(.9)','drop-shadow(0 0 .7px #8f8fff)','drop-shadow(0 0 .8px #ffe56a)','drop-shadow(0 0 .9px #ff8a24)','drop-shadow(0 0 1px #d4a35a)','drop-shadow(0 0 1.3px #3dffd0) saturate(1.2)'];
const VF12=['','sepia(.35) contrast(1.12)','brightness(.62) saturate(.5)','sepia(.55) hue-rotate(-18deg) saturate(1.7)'];
const EF12=['','grayscale(.6) brightness(.8)','hue-rotate(-25deg) saturate(1.6)','hue-rotate(185deg) saturate(.9)'];
function itemIc12(it){if(!it)return null;try{
 if(it.kind==='support'){const g=['phys','fire','cold','light','chaos','mana'];return{s:'gem',i:Math.max(0,g.indexOf(it.el))%6||h12(it.n||it.k)%6,f:''};}
 if(it.kind==='charm')return{s:'gem',i:12+h12(it.n||it.k||it.id)%6,f:''};
 if(it.kind==='waystone')return{s:'gem',i:6+Math.min(5,Math.floor(((it.tier||1)-1)/3)),f:''};
 if(it.kind!=='gear')return null;const sl=it.slot==='ring1'||it.slot==='ring2'?'ring':it.slot;const key=sl==='weapon'?(it.m||'sword'):sl;
 const B=typeof baseOf==='function'?baseOf(it.base):null,v=(B&&B.v11)||0;let f=RF12[Math.min(5,it.rar||0)];
 if((it.rar||0)>=4){const L=IU12[key]||IP12[key];if(!L)return null;const u=String(it.uid||it.base||'');const echo=/_y(\d)$/.exec(u);const p=L[h12(u.replace(/_y\d$/,''))%L.length];if(echo)f=EF12[+echo[1]]+' '+f;return{s:p[0],i:p[1],f};}
 const L=IP12[key];if(!L)return null;const t=clamp((it.bt||0)-v,0,4);const base=Math.min(L.length-1,Math.floor(t/4*(L.length-1)+.5));const p=L[(base+(h12(it.base)%2&&L.length>2?1:0))%L.length];
 if(v)f=VF12[v]+' '+f;return{s:p[0],i:p[1],f};}catch(e){return null;}}
{const _is=iconSVG;iconSVG=function(it){if(IC12.on){const m=itemIc12(it);if(m)return`<svg viewBox="0 0 24 24"${m.f?` style="filter:${m.f}"`:''}>${ic12Svg(m.s,m.i)}</svg>`;}return _is.apply(this,arguments);};}
/* --- beceriler: sınıf başına kendi görsel dili; Mızrakçı ve Ayna Dansçısı kendi 25'lik paketleri --- */
const SKP12={sovalye:[...P12('sk1',0,1,2,3,4,5,6,7),...P12('sp',13,14,15,8),...P12('st',0,8,11)],avci:[...P12('sk1',8,9,10,11,12),...P12('sp',4,5,7,6,1),...P12('st',9,6,7)],
 arbalet:[...P12('sk1',13,14,15,10,11,8,9),...P12('sp',7,1,2),...P12('st',7,0)],cadi:[...P12('sp',0,1,2,3,4,5,6,7,12,15),...P12('st',1,2,3)],
 rahip:[...P12('sp',8,9,10,11,12,13,14,15,0,3),...P12('st',4,5,11)],bekci:[...P12('skm',19,13,9,14),...P12('sk1',1,6,5,2),...P12('sp',13,11,10),...P12('st',8,10)],
 rahibe:P12('skm',...Array.from({length:25},(_,i)=>i)),dansci:P12('skd',...Array.from({length:25},(_,i)=>i))};
function skIc12(){if(!IC12.on)return;const used=new Set();for(const c in CLASSES){const L=SKP12[c];const sk=CLASSES[c].sk||[];if(!L)continue;sk.forEach((k,j)=>{const s=SKILLS[k];if(!s||used.has(k))return;used.add(k);const p=L[j%L.length];
  ICON['ic12_'+k]=ic12Svg(p[0],p[1]);s.ic12o=s.ic;s.ic='ic12_'+k;});}}
setTimeout(skIc12,0);
/* --- sınıf amblemleri (karakter seçimi, HUD portresi) --- */
{const CE={sovalye:0,avci:1,arbalet:2,cadi:3,rahip:4,rahibe:5,dansci:6,bekci:7};if(IC12.on&&typeof EMBLEM!=='undefined')for(const k in CE)EMBLEM[k]=`<svg x="0" y="0" width="48" height="48" viewBox="0 0 24 24"><image href="${IC12.b}cls.webp" x="${-(CE[k]%4)*24}" y="${-Math.floor(CE[k]/4)*24}" width="96" height="48" preserveAspectRatio="none"/></svg>`;}
/* --- para birimi ve malzeme (panel üst şeridi) --- */
const CUR12={wis:0,trans:1,aug:2,alch:3,regal:4,chaos:5,exalt:6,divine:7,vaal:8,whet:9,scrap:10,splinter:11};
const MAT12={demir:['misc',4],ruh:['misc',5],kor:['misc',6],sir:['misc',7],keh:['misc',0],odun:['craft',9],tas:['gem',11]};
function curFix12(root){if(!IC12.on||!root)return;const box=root.querySelector('.cur5');if(!box||box.dataset.ic12)return;box.dataset.ic12=1;const sp=[...box.querySelectorAll('span')];const ck=Object.keys(CURR),mk=Object.keys(MATS);
 sp.forEach((s,j)=>{const i=s.querySelector('i');if(!i||s.classList.contains('gd5'))return;let m=null;if(j<ck.length)m=['cur',CUR12[ck[j]]];else{const k=mk[j-ck.length];m=MAT12[k];}if(!m||m[1]==null)return;
  i.setAttribute('style',(i.getAttribute('style')||'')+';'+ic12Css(m[0],m[1])+';font-size:0;color:transparent;border:0;box-shadow:none;background-color:transparent');i.className='ic12i';});}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{curFix12($('#panel'));}catch(e){}return r;};}
/* --- görev işaretleri: ! (verilebilir) ? (sürüyor) ✓ (teslim) --- */
const QT12={};function qTex12(i){if(QT12[i])return QT12[i];const t=new THREE.TextureLoader().load(IC12.b+'craft.webp');t.repeat.set(1/5,1/5);t.offset.set((i%5)/5,1-(Math.floor(i/5)+1)/5);t.encoding=THREE.sRGBEncoding;return QT12[i]=t;}
if(typeof qIcon10==='function'){const _qi=qIcon10;const QM={};qIcon10=function(s){if(!IC12.on)return _qi.apply(this,arguments);const i=s===0?20:s===1?21:22;if(QM[i])return QM[i];
 QM[i]=new THREE.SpriteMaterial({map:qTex12(i),transparent:true,depthWrite:false,opacity:s===1?.7:1});return QM[i];};}
/* --- patron portresi: giriş kartı + patron çubuğu --- */
const BP12={king:'boss_kral',nun:'boss_rahibe',kok:'boss_agac',smith:'boss_demir',bishop:'boss_piskopos'};
function bossKey12(b){if(!b)return null;for(const k in BOSS)if(b.d===BOSS[k]||b.t===k)return k;const n=b.name||'';for(const k in BOSS)if(n.indexOf(BOSS[k].n)>=0)return k;return null;}
{const _in=intro11;intro11=function(b){const r=_in.apply(this,arguments);try{const k=bossKey12(b);if(!k||!BP12[k])return r;let d=$('#bpc12');if(!d){d=document.createElement('div');d.id='bpc12';document.body.appendChild(d);}
  d.innerHTML=`<img src="${IC12.u+BP12[k]}.webp" alt=""><b>${esc(b.name||BOSS[k].n)}</b><small>${esc(bossTitle11(b))}</small>`;d.classList.remove('on');void d.offsetWidth;d.classList.add('on');setTimeout(()=>d.classList.remove('on'),3600);
  const bb=$('#bb');if(bb){let im=bb.querySelector('.bp12');if(!im){im=document.createElement('img');im.className='bp12';bb.prepend(im);}im.src=IC12.u+BP12[k]+'.webp';}}catch(e){}return r;};}
/* --- bestiyer: düşman portreleri (Kodeks → Bestiyer) --- */
const EP12={ghoul:0,zombie:1,eel:2,wraith:3,archer:4,hound:5,cultist:6,crawler:7,wolf:8,knight:9,gravedog:10,treant:11,forgeghost:12,brute:13,gargoyle:14,shade:15,flagell:16,huntress:17,caster:18,siren:19,
 golem:20,necro:21,fiend:22,angel:23,smelter:24,drowned:1,imp:12,bomber:1,charger:7,leech:10,dryad:11,stag:8,spore:10,slag:5,magmaw:24,inquis:21,choir:18};
function enPort12(t){const d=ENEMY[t];if(d&&d.p12!=null)return d.p12;return EP12[t]!=null?EP12[t]:h12(t)%25;}
{const _cx=XP.codex;_cx.tabs.push(['be12','Bestiyer']);const _h=_cx.html;_cx.html=function(){if((PTAB||'c')!=='be12')return _h.apply(this,arguments);
 const seen=P.kills12||{};const L=Object.keys(ENEMY).filter(k=>ENEMY[k]&&ENEMY[k].n&&!/dummy|pvp|mimic|kulsutun/.test(k));
 return`<div class="be12">${Object.keys(BOSS).map(k=>`<div class="bec12 boss"><img src="${IC12.u+BP12[k]}.webp" alt=""><b>${esc(BOSS[k].n)}</b><small>Bölge patronu</small></div>`).join('')}
 ${L.map(k=>{const d=ENEMY[k],n=seen[k]||0;return`<div class="bec12${n?'':' un'}"><i style="${ic12Css('en',enPort12(k))}"></i><b>${n?esc(d.n):'???'}</b><small>${n?n+' öldürme · '+({melee:'yakın',flank:'kuşatan',ranged:'menzilli',slammer:'ezici',blink:'ışınlanan',leaper:'sıçrayan',exploder:'patlayan',charger:'hücumcu',summoner:'çağırıcı'}[d.ai]||d.ai):'henüz karşılaşılmadı'}</small></div>`;}).join('')}</div>`;};}
PERSIST.push('kills12');
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was&&e.dead&&e.t&&!e.pvp){P.kills12=P.kills12||{};P.kills12[e.t]=(P.kills12[e.t]||0)+1;}}catch(x){}return r;};}
/* --- dünya haritası (M) : 4 yön, kale, üs; kalede yöne dokun = yolculuk --- */
const WM12={kuzey:[50,14,'Kül Dağları'],dogu:[84,46,'Yanık Topraklar'],bati:[14,46,'Kurumuş Ovalar'],bozkir:[50,84,'Kül Bozkırı']};
function openMap12(){const here=Z&&Z.world?(Z.dir10||'bozkir'):Z===TOWN?'kale':'mahzen';const b=P.base11&&P.base11.k;
 modal(`<div class="rcw wm12"><small>DÜNYA HARİTASI</small><div class="wmi12"><img src="${IC12.u}worldmap.webp" alt="">
 <button class="wmp12 kale${here==='kale'?' on':''}" style="left:50%;top:47%" data-wm="kale"><span>Kül Kalesi</span></button>
 ${Object.keys(WM12).map(k=>{const[x,y,n]=WM12[k];return`<button class="wmp12${here===k?' on':''}" style="left:${x}%;top:${y}%" data-wm="${k}"><span>${n}${b===k?' · ⌂ üssün':''}</span></button>`;}).join('')}</div>
 <p style="font-size:12px;opacity:.8">${Z===TOWN?'Bir bölgeye dokun: oraya yola çık.':'Yolculuk yalnız Kül Kalesi\'nden. Konumun parlıyor.'}</p><button class="btn" data-wmx>Kapat</button></div>`,o=>{
 o.querySelector('[data-wmx]').onclick=modalClose;o.querySelectorAll('[data-wm]').forEach(x=>x.onclick=()=>{const k=x.dataset.wm;if(Z!==TOWN||k==='kale')return;modalClose();if(k==='bozkir')enterWorld();else enterDir10(k);});});}
addEventListener('keydown',e=>{if(e.repeat||MODE!=='play'||(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)))return;if(e.code==='KeyM'){e.preventDefault();openMap12();}});
/* --- stil: nadirlik çerçeveleri, panel dokusu, patron kartı, bestiyer, harita --- */
(function(){const u=IC12.u,st=document.createElement('style');st.textContent=`
#bpc12{position:fixed;left:4vw;top:50%;transform:translate(-120%,-50%);z-index:60;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:4px;transition:transform .6s cubic-bezier(.2,.8,.2,1),opacity .6s;opacity:0}
#bpc12.on{transform:translate(0,-50%);opacity:1}#bpc12 img{width:min(30vw,240px);border-radius:6px;box-shadow:0 0 0 2px #3a2a18,0 0 30px #000,0 0 18px #ff302055;-webkit-mask:linear-gradient(#000 80%,transparent);mask:linear-gradient(#000 80%,transparent)}
#bpc12 b{font:700 20px Cinzel,Georgia,serif;color:#ffd8a0;text-shadow:0 2px 6px #000}#bpc12 small{color:#d0b090;font-size:12px;text-shadow:0 1px 3px #000}
#bb .bp12{width:34px;height:34px;object-fit:cover;object-position:50% 18%;border-radius:50%;box-shadow:0 0 0 2px #6a4a28;float:left;margin:-4px 6px 0 -2px}
.ic12i{display:inline-block}
.be12{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}.bec12{background:#0007;border-radius:6px;padding:6px;text-align:center;font-size:11px}
.bec12 i{display:block;aspect-ratio:1;border-radius:4px;box-shadow:inset 0 0 0 1px #5a4a36}.bec12 img{width:100%;aspect-ratio:1;object-fit:cover;object-position:50% 15%;border-radius:4px}.bec12.boss{box-shadow:0 0 0 1px #a0602a}
.bec12 b{display:block;margin-top:3px;color:#e8d0a8}.bec12 small{opacity:.65}.bec12.un i{filter:grayscale(1) brightness(.25)}
.wm12{max-width:min(96vw,900px);width:96vw}.wmi12{position:relative;margin:6px 0}.wmi12 img{width:100%;display:block;border-radius:6px}
.wmp12{position:absolute;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:50%;border:2px solid #3a2410;background:radial-gradient(#ffcf70,#a05a10);box-shadow:0 0 8px #000;cursor:pointer;padding:0}
.wmp12 span{position:absolute;left:50%;top:115%;transform:translateX(-50%);white-space:nowrap;font:700 12px Cinzel,Georgia,serif;color:#2a1608;text-shadow:0 0 3px #f0dcb0,0 0 6px #f0dcb0}
.wmp12.on{animation:wmp12 1.2s ease-in-out infinite;background:radial-gradient(#fff,#3dffd0)}@keyframes wmp12{50%{box-shadow:0 0 0 8px #3dffd055,0 0 8px #000}}
body.ic12 .ic5.r1{background-image:url(${u}slot1.webp)}body.ic12 .ic5.r2,body.ic12 .ic5.r4{background-image:url(${u}slot2.webp)}body.ic12 .ic5.r3{background-image:url(${u}slot3.webp)}body.ic12 .ic5.r5{background-image:url(${u}slot4.webp)}
body.ic12 .ic5.r0,body.ic12 .ic5.e{background-image:url(${u}slot0.webp)}body.ic12 .ic5{background-size:100% 100%;background-repeat:no-repeat}
body.ic12 #panel{background-image:linear-gradient(rgba(14,10,8,.9),rgba(10,7,6,.94)),url(${u}tex_leather.webp);background-size:auto,256px}`;document.head.appendChild(st);if(IC12.on)document.body.classList.add('ic12');})();
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Çizim ikonlar <button class="btn sm" data-ic12="1">${IC12.on?'Açık':'Kapalı (vektör)'}</button></div><small style="opacity:.7">Kapatınca eski vektör ikonlara döner (yeniden açılışta tam uygulanır).</small></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ic12]');if(!b)return;IC12.on=!IC12.on;SET.ic12=IC12.on;saveSet();document.body.classList.toggle('ic12',IC12.on);b.textContent=IC12.on?'Açık':'Kapalı (vektör)';});
/* --- Kül Kalesi sancakları: kumaş dokulu sancaklara arma paketi (ban atlası ilk 10: kurt, oraklar, mızraklar, taç, boğa, anka, tutulma, eldiven, yılan, ayna) --- */
function banTex12(i){const t=new THREE.TextureLoader().load(IC12.b+'ban.webp');t.repeat.set(1/5,1/4);t.offset.set((i%5)/5,1-(Math.floor(i/5)+1)/4);t.encoding=THREE.sRGBEncoding;return t;}
function townBanners12(){if(!IC12.on||!TOWN||TOWN.ban12)return;TOWN.ban12=1;let n=0;TOWN.group.traverse(o=>{const mp=o.material&&o.material.map;if(!o.isMesh||!mp||!((mp.userData&&mp.userData.cache12)||(mp.image&&mp.image.width===64&&mp.image.height===128)))return;
 const m=o.material.clone();m.map=banTex12(h12(o.uuid+n)%10);m.transparent=true;m.alphaTest=.25;m.side=THREE.DoubleSide;o.material=m;n++;});BAN12N=n;}
let BAN12N=0;setTimeout(townBanners12,1500);
/* A15 · kumanda çark menüsüne Harita */
try{if(typeof CMDS!=='undefined'&&!CMDS.some(c=>c[1]==='Harita'))CMDS.splice(4,0,['⌖','Harita','M',()=>{if(MODE==='play')openMap12();}]);}catch(e){}
