/* ================= R3 · Arayüz cilası ================= */

/* ---------- Y5 · Para/malzeme ipucu: ne yapar + nereye uygulanır (fare üstü, uzun bas, kumanda odağı) ---------- */
const CU14={
 wis:'Tanımlanmamış (?) eşyanın özelliklerini açığa çıkarır · her eşya',
 trans:'Normal (beyaz) eşyayı büyülüye (mavi) çevirir',
 aug:'Büyülü (mavi) eşyaya bir özellik daha ekler (boş yer varsa)',
 alch:'Normal (beyaz) eşyayı doğrudan nadire (sarı) çevirir',
 regal:'Büyülü (mavi) eşyayı nadire (sarı) yükseltir ve bir özellik ekler',
 chaos:'Nadir (sarı) eşyada rastgele bir özelliği silip yerine yenisini koyar',
 exalt:'Nadir (sarı) eşyaya yeni bir özellik ekler (boş yer varsa)',
 divine:'Özelliklerin sayılarını kendi aralığında yeniden atar; özellikler aynı kalır',
 vaal:'Eşyayı bozar: sonuç iyi de olabilir kötü de; geri alınamaz',
 whet:'Silahın kalitesini %5 artırır (en çok %20)',
 scrap:'Zırh parçasının kalitesini %5 artırır (en çok %20)',
 splinter:'Simyacıda (kalede) başka kürelerle takas edilir'};
function cuText14(k){const c=CURR[k];if(!c)return'';return`<b>${esc(c.n)}</b><span>${esc(CU14[k]||c.d||'')}</span>`;}
let CT14=null,CTT14=0;
function cuShow14(el,k){if(!k||!CURR[k])return;if(!CT14){CT14=document.createElement('div');CT14.id='ct14';document.body.appendChild(CT14);}
 CT14.innerHTML=cuText14(k);CT14.style.display='block';const r=el.getBoundingClientRect(),w=CT14.offsetWidth,h=CT14.offsetHeight;
 let x=r.left+r.width/2-w/2,y=r.top-h-8;if(y<6)y=r.bottom+8;x=Math.max(6,Math.min(innerWidth-w-6,x));CT14.style.left=x+'px';CT14.style.top=y+'px';clearTimeout(CTT14);}
function cuHide14(ms){clearTimeout(CTT14);CTT14=setTimeout(()=>{if(CT14)CT14.style.display='none';},ms||0);}
/* para çubuğu ve küre düğmelerine anahtar yaz (sıra = Object.keys(CURR)) */
function cuTag14(root){try{const ks=Object.keys(CURR);root.querySelectorAll('.cur5').forEach(w=>{const sp=w.querySelectorAll(':scope>span');sp.forEach((s,i)=>{if(ks[i]&&!s.dataset.cur14){s.dataset.cur14=ks[i];s.title=CURR[ks[i]].n+' · '+(CU14[ks[i]]||CURR[ks[i]].d);}});});
 root.querySelectorAll('[data-cr]').forEach(b=>{if(CURR[b.dataset.cr]){b.dataset.cur14=b.dataset.cr;b.title=CURR[b.dataset.cr].n+' · '+(CU14[b.dataset.cr]||CURR[b.dataset.cr].d);}});}catch(e){}}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{const b=$('#panel');if(b)cuTag14(b);}catch(e){}return r;};}
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const t=e.target.closest&&e.target.closest('[data-cur14]');if(t)cuShow14(t,t.dataset.cur14);},true);
document.addEventListener('pointerout',e=>{const t=e.target.closest&&e.target.closest('[data-cur14]');if(t)cuHide14(80);},true);
{let lp=0;document.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('[data-cur14]');clearTimeout(lp);if(!t||e.pointerType==='mouse')return;lp=setTimeout(()=>cuShow14(t,t.dataset.cur14),380);},true);
 document.addEventListener('pointerup',e=>{clearTimeout(lp);if(CT14&&CT14.style.display==='block')cuHide14(1800);},true);}
{const _pm=padMark;padMark=function(b){const r=_pm.apply(this,arguments);try{if(b&&b.dataset&&b.dataset.cur14)cuShow14(b,b.dataset.cur14);else cuHide14(0);}catch(e){}return r;};}
{const _cp=closePanel;closePanel=function(){cuHide14(0);return _cp.apply(this,arguments);};}

/* ---------- Y7 · Karakter yaratma: sinematik yakın plan, yavaş dönüş, sınıf rengi ışık ---------- */
const CR14={col:new THREE.Color(),base:null};
{const _pt=previewTick;previewTick=function(dt){const r=_pt.apply(this,arguments);try{if(MODE==='create'&&P&&P.rig){
   const ph=innerHeight<500,nar=innerWidth<760;const d=nar?5:ph?4:3.8;
   P.rig.yaw.rotation.y-=dt*.38;/* temel .6 rad/sn → ~.22: ağır, vitrin dönüşü */
   camera.position.set(30.2,ph?1.55:1.5,33.4+d);camera.lookAt(30.2,ph?1:.95,33.4);
   if(!CR14.base)CR14.base=torch.color.clone();const C=CLASSES[SELCLS];if(C){CR14.col.set(C.rc).lerp(CR14.base,.68);torch.color.lerp(CR14.col,1-Math.exp(-dt*3));}torch.intensity=1.7;torch.position.set(28.95,2.95,35.1);
   document.getElementById('createO')&&document.getElementById('createO').style.setProperty('--cc5',C?C.rc:'#ff8a3a');}
  else if(CR14.base){torch.color.copy(CR14.base);CR14.base=null;}}catch(e){}return r;};}

/* ---------- Y11 · Panel açıkken HUD gizli (tek otorite body.pan14) + P1 · tek tip kapatma ---------- */
document.addEventListener('pointerdown',e=>{try{if(!PANEL||PANEL==='npc')return;if(e.target&&e.target.closest&&e.target.closest('#panel'))return;/* panelin kendi tuvali oyun alanı değil (1102); alttaki satır yayın yamasının çapası, değiştirme */if(e.target&&e.target.tagName==='CANVAS'&&!document.querySelector('.modal')){closePanel();e.stopPropagation();}}catch(x){}},true);
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{const b=$('#pBody');if(b)b.querySelectorAll('button').forEach(x=>{const t=(x.textContent||'').trim();if(/^(Kapat|Close)$/i.test(t)&&!x.dataset.keep)x.style.display='none';});}catch(e){}return r;};}

/* ---------- F12 · Pasif ağaç: dal renkleri ve keystone çerçevesi ---------- */
function tint14(hex,k){const c=new THREE.Color(hex);const b=new THREE.Color(0x1a120b);return'#'+b.lerp(c,k).getHexString();}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='pas')return r;const svg=document.getElementById('treeSvg');if(!svg||svg.dataset.f12)return r;svg.dataset.f12=1;
 const NS='http://www.w3.org/2000/svg';
 svg.querySelectorAll('circle[data-node]').forEach(c=>{const n=TREE[+c.dataset.node];if(!n)return;const col=n.arm>=0&&ARMS[n.arm]?ARMS[n.arm].col:null;const on=P.tree.includes(n.id);
  if(col&&!on){c.setAttribute('fill',tint14(col,.28));}
  if(n.t==='k'){const f=document.createElementNS(NS,'circle');f.setAttribute('cx',n.x);f.setAttribute('cy',n.y);f.setAttribute('r',+c.getAttribute('r')+6);f.setAttribute('fill','none');f.setAttribute('stroke',on?'#ffe0a8':col?tint14(col,.7):'#8a6a3a');f.setAttribute('stroke-width','2.5');f.setAttribute('stroke-dasharray','5 3');f.style.pointerEvents='none';c.parentNode.insertBefore(f,c);
   const g=document.createElementNS(NS,'circle');g.setAttribute('cx',n.x);g.setAttribute('cy',n.y);g.setAttribute('r',+c.getAttribute('r')+10);g.setAttribute('fill','none');g.setAttribute('stroke',col?tint14(col,.45):'#5a4a3a');g.setAttribute('stroke-width','1');g.style.pointerEvents='none';c.parentNode.insertBefore(g,f);}
  else if(n.t==='n'&&col){c.setAttribute('stroke-width','3');}});
 }catch(e){console.warn('f12',e);}return r;};}

/* ---------- F20 · 5 dakikalık oturum hedefleri: kalede tek kart (günlük mühür · haftanın patronu · S1 adımı · hızlı mahzen) ---------- */
function goals14(){const L=[];try{const today=typeof dayKey==='function'?dayKey():'';const dOk=P.daily&&P.daily.last===today;L.push(['☀','Günlük mühür',dOk?`<i class="ok">alındı · ${P.daily.st}. gün</i>`:'kalede beklenir']);}catch(e){}
 try{if(typeof weekBoss12==='function'){const wb=weekBoss12(),done=P.wk12&&P.wk12['w'+weekNo()];L.push(['☠','Haftanın patronu',done?'<i class="ok">bu hafta alındı</i>':`${esc(ACTS[wb].n)} · ${(wb+1)*50}. kat`]);}}catch(e){}
 try{if(typeof S1==='function'&&typeof S1J!=='undefined'){const S=S1();const i=S1J.findIndex((q,j)=>!S.cl.includes(j));if(i>=0){const q=S1J[i],[a,b]=q.v(S);L.push(['✦','Sezon: '+esc(q.n),a>=b?'<i class="ok">ödül hazır</i>':`${Math.min(a,b)}/${b} · ${esc(q.d)}`]);}}}catch(e){}
 return L;}
let G14={h:'',t:0};
function goalsTick14(){try{const show=typeof MODE!=='undefined'&&MODE==='play'&&Z&&Z.kind==='town'&&!PANEL&&P&&!SET.goalsOff14&&!ilkGece1093()&&!document.querySelector('#dly5,.modal,#kmnew,#s1intro');
 let e=document.getElementById('gl14');if(!show){if(e)e.style.display='none';return;}
 if(!e){e=document.createElement('div');e.id='gl14';document.body.appendChild(e);e.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.g==='x'){SET.goalsOff14=1;saveSet();e.style.display='none';msg('Hedef kartı gizlendi · Ayarlar > Oyun\'dan açılır');return;}
   if(b.dataset.g==='go'){try{const f=P.maxFloor||1;const c=Math.max(1,Math.min(ckptOf(f),(P.ckpt&&P.ckpt[floorAct(f)])||1));enterFloor(c);}catch(x){msg('Mahzene portaldan in');}}};}
 const L=goals14();const fl=P.maxFloor||1;
 const h=`<h4>Bugünün hedefleri<button type="button" data-g="x" aria-label="Gizle">✕</button></h4>${L.map(([i,n,v])=>`<div><b>${i}</b><span>${n}<small>${v}</small></span></div>`).join('')}${fl>1?`<button type="button" class="btn sm" data-g="go">⚔ Hızlı mahzen · kontrol noktası</button>`:''}`;
 if(h!==G14.h){G14.h=h;e.innerHTML=h;}e.style.display='block';}catch(x){}}
setInterval(goalsTick14,1500);
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.gl14s'))return r;
 const d=document.createElement('div');d.className='clw gl14s';d.dataset.t14='oyun';const f=()=>`Kalede hedef kartı <button type="button" class="btn sm">${SET.goalsOff14?'Kapalı':'Açık'}</button>`;d.innerHTML=f();
 d.onclick=ev=>{if(!ev.target.closest('button'))return;SET.goalsOff14=!SET.goalsOff14;saveSet();d.innerHTML=f();};const bar=b.querySelector('.tabs15');(bar?bar.nextSibling:b.firstChild).before(d);}catch(e){}return r;};}

/* ---------- I96 · Önemsiz bildirimleri sustur (akış şeridi); önemli olanlar (kritik, patron, efsanevi) kalır ---------- */
if(typeof ntfMid10==='function'){const _nm=ntfMid10;ntfMid10=function(){if(SET.mute14)return;return _nm.apply(this,arguments);};}
if(typeof llPush==='function'){const _lp=llPush;llPush=function(){if(SET.mute14)return;return _lp.apply(this,arguments);};}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.mu14'))return r;
 const d=document.createElement('div');d.className='clw mu14';d.dataset.t14='oyun';const f=()=>`Önemsiz bildirimleri sustur <button type="button" class="btn sm">${SET.mute14?'Susturuldu':'Açık'}</button><small style="display:block;color:#8a7a5a">Akış şeridi (sol alt) susar; patron, efsanevi düşüş ve uyarılar yine görünür.</small>`;d.innerHTML=f();
 d.onclick=ev=>{if(!ev.target.closest('button'))return;SET.mute14=!SET.mute14;saveSet();d.innerHTML=f();};const bar=b.querySelector('.tabs15');(bar?bar.nextSibling:b.firstChild).before(d);}catch(e){}return r;};}

/* ---------- B28 · İngilizce diyaloglar (say) ---------- */
const EN14S={n:{'Anlatıcı':'Narrator','Batık Amiral Oskar':'Sunken Admiral Oskar','Demirci Aldrek':'Aldrek the Smith','Gözcü Aldis':'Aldis the Watcher','Ilsa':'Ilsa','Kapı Bekçisi Hask':'Hask the Gatekeeper','Kâhin Sigrun':'Sigrun the Seer','Kâhya Velkren':'Steward Velkren',
  'Sur Komutanı Vardek':'Wall Commander Vardek','Kör Ozan Edrun':'Blind Bard Edrun','Yaralı İzci Myrwen':'Myrwen the Wounded Scout'},
 l:{'...teşekkürler. Kül diner. Ama başka bir kalp hep vardır.':'...thank you. The ash settles. But there is always another heart.',
  'Bozkır artık senin, hükümdar. Yine de gözünü açık tut.':'The steppe is yours now, ruler. Still, keep your eyes open.',
  'Bu yalnızca başlangıçtı. Daha ağır adımlar duyuluyor…':'That was only the beginning. Heavier footsteps echo below…',
  'Bütün mühürleri kırdın. Artık ben senden öğreneceğim.':'You broke every seal. Now I shall learn from you.',
  'Geldin. Kalp benim. Ben kalbim.':'You came. The heart is mine. I am the heart.',
  'Gemim battı. Ama ben batmadım.':'My ship sank. But I did not.',
  'Hoş geldin, sürgün. Burada nefes alabilirsin… şimdilik.':'Welcome, exile. You can breathe here… for now.',
  'Kale düşmek üzere; mahzenler uyanıyor. Kapıya ulaşman gerek.':'The keep is about to fall; the crypts are waking. You must reach the gate.',
  'Kes onu, abla... ya da beni.':'Cut it down, sister... or cut me.',
  'Kül Kalesi yukarıda. Merdivenlere ulaş — ama yalnız değilsin.':'Ash Keep lies above. Reach the stairs — but you are not alone.',
  'Kül yağmuru başlayalı üç gün oldu. Yol yıkık, kılıcın çentikli.':'Three days since the ash began to fall. The road is broken, your blade is notched.',
  'Mahzenin en dibinden sürünerek çıktın. Arkanda zincir sesleri, önünde soluk bir ışık.':'You crawled out of the deepest crypt. Chains rattle behind you; a pale light waits ahead.',
  'Ozan seni mi gönderdi? Kapıyı kapatmaya mı? Ha! Kapı içeriden açılır, evlat.':'Did Ozan send you? To shut the gate? Ha! The gate opens from inside, child.',
  'Uyandın demek. Mahzenin kapısı yine açık. Kasabanın güneyindeki portal seni doğrudan girişe götürür.':'So you are awake. The crypt gate is open again. The portal south of town takes you straight to the entrance.',
  'Yanına iksir al. Aşağıda kimse sana su vermez.':'Take potions. Nobody down there will give you water.',
  'İşte bu! Ödülünü al.':'That\'s it! Take your reward.',
  'Surlar dayanıyor ama içeri sızanlar var. Mahzenden çıkan seçkinleri biz değil, sen durdurursun.':'The walls hold, but things slip inside. Not us — you will stop the elites crawling out of the crypt.',
  'Seçkinleri say, asker. Ben de sayıyorum.':'Keep counting the elites, soldier. I am counting too.',
  'İyi iş. Nöbetçiler bu gece biraz daha rahat uyuyacak.':'Good work. The sentries will sleep a little easier tonight.',
  'Gözüm görmez ama kulağım duyar: aşağıda bir lord daha uyandı. Dev onu, ben de şarkısını yazayım.':'My eyes are blind but my ears hear: another lord has woken below. Fell him, and I will write his song.',
  'Şarkının sonu yazılmadı. Hâlâ nefes alıyor.':'The song has no ending yet. He still breathes.',
  'İşte şarkının son dizesi. Kül bile bu gece dinleyecek.':'There is the song\'s final verse. Even the ash will listen tonight.',
  'Keşif ekibim mahzende kayboldu. İzlerini sürmem lazım ama bu bacakla olmaz. Aşağıya in, gördüklerini anlat.':'My scouting party vanished in the crypt. I must follow their trail, but not with this leg. Go down and tell me what you see.',
  'Her kat bir iz. Devam et.':'Every floor is a trail. Keep going.',
  'Bu izler… ekibimden biri hâlâ yaşıyor olabilir. Teşekkürler.':'These tracks… one of my party may still be alive. Thank you.',
  'Dinle… Kül ilk yağdığında, kimse korkmadı. Sıcaktı. Çocuklar onu avuçlarına aldı… yaşlılar pencerelerini ardına kadar açtı. Sonra… ateş konuştu. Aşağıdan. Derinden. Bir annenin, kaybettiği çocuğunu çağırdığı gibi. Ve o gece Kül Kalesi\'nde… hiç kimse… bir daha uyumadı.':'Listen… When the ash first fell, no one was afraid. It was warm. Children caught it in their hands… the old threw their windows wide. Then… the fire spoke. From below. From deep down. Like a mother calling for her lost child. And that night in Ash Keep… no one… ever slept again.',
  'Demek uyandın… Kapı yine açık, evlat. Üç kez mühürledim onu… üçünde de şafakta aralık buldum. Güneydeki portal seni ağzına kadar götürür. Yanına iksir al. Çünkü aşağıda… kimse sana su vermez.':'So you are awake… The gate is open again, child. Three times I sealed it… three times I found it ajar at dawn. The southern portal takes you to its mouth. Take potions. Because down there… nobody will give you water.',
  'Kül Mahzeni. Taşlar ıslak… oysa buraya tek bir yağmur damlası bile ulaşmadı. Duvarlardaki tırnak izlerine bak. Kaçmak isteyenlerin değil bunlar… daha derine inmek isteyenlerin.':'The Ash Crypt. The stones are wet… yet not a single raindrop ever reached this place. Look at the claw marks on the walls. Not from those who tried to escape… from those who wanted to go deeper.',
  'O kapıyı ben mühürledim. Üç kez. Aşağıdaki şey çıkmak istemiyor… bizi çağırıyor. Ve en korkuncu ne, biliyor musun? Bazı geceler… gitmek istiyorum.':'I sealed that gate. Three times. The thing below does not want out… it is calling us. And do you know the worst of it? Some nights… I want to go.',
  'Ozan mı gönderdi seni? Kapıyı kapatasın diye mi? Ha! Kapı içeriden açılır, evlat… Ve ben… içerideyim.':'Ozan sent you? To close the gate? Ha! The gate opens from inside, child… And I… am inside.',
  'Muhafızın küllerinin arasında… bir mühür parçası parlıyor. Üzerindeki damga tanıdık. Ozan\'ın çekici. Kapıyı ilk açan… oydu.':'Among the warden\'s ashes… a seal fragment gleams. The stamp is familiar. Ozan\'s hammer. The first to open the gate… was him.',
  'Yukarıda… hâlâ yağmur yağıyor mu? Ben unuttum. Kül her şeyi unutturur, ölümlü. Önce yüzleri… sonra isimleri… ve en son… neden burada beklediğini.':'Up above… does it still rain? I have forgotten. Ash makes you forget everything, mortal. First the faces… then the names… and last of all… why you are waiting here.',
  'Ben… kapıyı tutuyordum. Bin yıl… tek başıma. Şimdi… kim tutacak?':'I… was holding the gate. A thousand years… alone. Now… who will hold it?',
  'Taht boşaldı. Ama kül… durmadı. Daha derinden, suyun altından… boğuk bir çan yükseliyor. Biri hâlâ dua ediyor.':'The throne is empty. But the ash… has not stopped. From deeper, beneath the water… a muffled bell is ringing. Someone is still praying.'},
 g:{'elit ya da şampiyon devir':'elites or champions slain','Kat Lordu ya da patron devir':'Floor Lord or boss slain','yeni kat in (keşif)':'new floors descended (scouting)'}};
function en14(l){if(typeof l!=='string')return l;const D=EN14S.l;if(D[l])return D[l];
 let m=l.match(/^Görev: (\d+) (.+)\.$/);if(m)return`Task: ${m[1]} ${EN14S.g[m[2]]||m[2]}.`;
 m=l.match(/^(.*) \((\d+)\/(\d+)\)$/);if(m&&D[m[1]])return`${D[m[1]]} (${m[2]}/${m[3]})`;return l;}
{const _s=say;say=function(name,lines,col,vk){if(LANG12==='en'){try{name=EN14S.n[name]||name;lines=(lines||[]).map(en14);}catch(e){}}return _s.call(this,name,lines,col,vk);};}
/* seslendirme yolu satırı VO[vk].t'den alır: dlgNext'te çevir */
if(typeof dlgNext==='function'){const _dn=dlgNext;dlgNext=function(){try{if(LANG12==='en'&&DLG.q.length){const q=DLG.q[0];q.l=en14(q.l);q.n=EN14S.n[q.n]||q.n;}}catch(e){}return _dn.apply(this,arguments);};}

/* ---------- I19 · Çöp önerisi: açıkça daha kötü (uygunluk ≤ 30, nadir altı, kilitsiz) eşyada ⌫ ; F15 · sayı önizlemesi ---------- */
{const _ch=cellHTML;cellHTML=function(it,attr,sel){let h=_ch(it,attr,sel);try{if(it&&it.kind==='gear'&&!it.unid&&!it.lock&&PANEL==='inv'&&(it.rar||0)<=2){const c=CMP.c[it.id];if(c&&c.sc>0&&c.sc<=30)h=h.replace(/<\/button>$/,`<i class="trash14" title="Açıkça daha kötü · satılabilir">⌫</i></button>`);}}catch(e){}return h;};}
{const _ih=invHTML;invHTML=function(){let h=_ih();try{let n=0;for(const it of P.inv){if(it.kind!=='gear'||it.unid||it.lock||(it.rar||0)>2)continue;const c=CMP.c[it.id];if(c&&c.sc>0&&c.sc<=30)n++;}
  if(n)h=h.replace('<small>Köşedeki sayı',`<small class="trash14n">⌫ ${n} eşya açıkça daha kötü (satılabilir)</small><small>Köşedeki sayı`);}catch(e){}return h;};}
