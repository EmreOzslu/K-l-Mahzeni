/* 780 · Mühür dili: paneller ve HUD tek dil konuşur (damga seti: 781_damga.js, görünüş: src/css/780_muhur.css).
   Üç kural: (1) eldeki şey boyalı resimdir, eylem ve sayı damgadır; (2) her yüzey aynı dövme demirdir, seçili olanın altı korlanır, kilitli olan küle gömülür;
   (3) ikonun yanında yalnız sayı ya da kısa ad kalır, uzun açıklama başlıktaki soru taşının altına iner.
   Paneller yalnız içerik değişince bir kez işlenir; kare başı iş yok. Kapatma: SET.muhur780=false ya da adreste ?m780=0. */
const MUHUR780=(()=>{
 const D=document,$i=id=>D.getElementById(id),kapali=/[?&]m780=0/.test(location.search);
 const on=()=>!kapali&&!(typeof SET!=='undefined'&&SET&&SET.muhur780===false);
 const S={n:0,err:0,ms:0},hata=(y,e)=>{S.err++;if(S.err<4)console.warn('780',y,e);};
 const mk=(h)=>{const t=D.createElement('template');t.innerHTML=h;return t.content.firstChild;};
 const nrm=s=>String(s||'').toLocaleLowerCase('tr').replace(/i̇/g,'i').replace(/[^\p{L}\p{N}&·+ ]/gu,' ').replace(/\s+/g,' ').trim();

 /* ---------- sözlük ---------- */
 const PAN={inv:'canta',skills:'beceri',pas:'agac',set:'ayar',net:'parti',
  'n:smith':'ors','n:alch':'iksir','n:occ':'goz','n:gam':'zar','n:stash':'ganimet','n:wp':'kuyu','n:tier':'canavar','n:device':'harita','n:stab':'binek',
  'x:kuyu':'kuyu','x:town':'kale','x:board':'gunluk','x:ward':'pelerin','x:wheel':'cark','x:codex':'guc','x:rune':'run','x:tav':'kadeh','x:seas':'yagmur','x:ench':'efsun','x:mirror':'ayna','x:sea':'gemi','x:atlas':'harita','x:filt':'elek','x:clan':'sancak','x:forge':'pota','x:tree':'kulagaci','x:kahya':'anahtar','x:s1':'yagmur','x:sefer':'saat','x:tezgah':'cekic','x:oath':'yemin','x:armory':'zirh','x:ach5':'boynuz','x:dp25':'in','x:ch25':'saldiri','x:on25':'parti','x:hub26':'kale','x:yk42':'yol','x:sig63':'gunluk','x:rv74':'konus','x:soon221':'kilit','x:kg518':'gunluk','x:pazar734':'terazi'};
 const TAB=new Map(Object.entries({
  'özet':'seviye',overview:'seviye',summary:'seviye','pasif ağaç':'agac','passive tree':'agac','yol & uyanış':'yol','path & awakening':'yol',yeminler:'yemin',oaths:'yemin',paragon:'paragon','güç kodeksi':'guc','codex of power':'guc','beceri dalları':'dal','skill branches':'dal','kül ağacı':'kulagaci','ash tree':'kulagaci',karakter:'karakter',character:'karakter',koleksiyon:'boynuz',collection:'boynuz','ağaç':'agac','yükseliş':'yol',
  'söküm':'sok',salvage:'sok','üretim':'cekic',craft:'cekic',crafting:'cekic',tavlama:'ates',temper:'ates',tempering:'ates','satış':'terazi',sell:'terazi','tezgâh':'ors',tezgah:'ors',bench:'ors',workbench:'ors',takas:'takas',exchange:'takas',trade:'takas',iksirler:'iksir',potions:'iksir',flasks:'iksir','taş kesme':'tas','gem cutting':'tas',
  kodeks:'guc',codex:'guc','öz çıkar':'pota','extract essence':'pota',extract:'pota','işle':'efsun',imprint:'efsun',beceriler:'beceri',skills:'beceri','kâhya':'anahtar',steward:'anahtar',
  'çanta':'canta',bag:'canta',ekipman:'zirh',gear:'zirh',equipment:'zirh','takı':'yuzuk',jewelry:'yuzuk',jewellery:'yuzuk','taş':'tas',gems:'tas','tılsımlar':'run',charms:'run',
  'günlük görevler':'saat','daily quests':'saat','başarımlar':'boynuz',achievements:'boynuz','sezon yolu':'yol','season path':'yol','kırıntı tüccarı':'terazi','shard trader':'terazi',efsun:'efsun',enchant:'efsun','güç mührü':'yemin','power seal':'yemin','mücevher':'tas',jewel:'tas','mitik döküm':'pota',efsanevi:'paragon',legendary:'paragon',ayna:'ayna',mirror:'ayna',emanetler:'kolye',relics:'kolye','güçlendir':'seviye',upgrade:'seviye',
  'tavlama · ustalık':'ors','silah takımı':'silah','weapon set':'silah',oturum:'saat',session:'saat','kâbus':'canavar',nightmare:'canavar','çukur':'in',pit:'in',dalgalar:'saldiri',waves:'saldiri','sınav':'yemin',trial:'yemin','in · yarık':'kuyu','şöhret':'boynuz',renown:'boynuz','haraç · kül seli':'yagmur',atlas:'harita',hediye:'can',gift:'can',birlik:'sancak',guild:'sancak','yapı kodu':'guc','build code':'guc','baskın · dünya patronu':'canavar',
  sistemler:'ayar',systems:'ayar','hikâye':'konus',story:'konus',yol:'yol',path:'yol','hasar & build':'saldiri','eşya seviyesi':'seviye','item level':'seviye','mühürler':'yemin',seals:'yemin','beceri gücü':'beceri','skill power':'beceri',rehber:'soru',guide:'soru','formüller':'gunluk',formulas:'gunluk',bestiyer:'canavar',bestiary:'canavar',patronlar:'canavar',bosses:'canavar'}));
 const YUVA=new Map(Object.entries({silah:'silah',weapon:'silah','miğfer':'migfer',helm:'migfer',helmet:'migfer','zırh':'zirh',armor:'zirh',armour:'zirh',chest:'zirh',eldiven:'eldiven',gloves:'eldiven','çizme':'cizme',boots:'cizme',kemer:'kemer',belt:'kemer',kolye:'kolye',amulet:'kolye','yüzük':'yuzuk',ring:'yuzuk'}));
 /* eylem düğmeleri: yalnız düğmenin ilk sözüne bakılır */
 const EYLEM=[[/^(kuşan|equip)/,'zirh'],[/^(düzenle|manage|sort|sırala)/,'sirala'],[/^(sıfırla|reset)/,'sifirla'],[/^(satın al|buy)/,'altin'],[/(sat|sell)$/,'terazi'],[/^(kirala|hire)/,'sancak'],[/^(kabul et|accept)/,'onay'],[/^(hediye ver|give)/,'can'],[/^(yükselt|geliştir|upgrade|improve)/,'seviye'],[/^(takas et|exchange)/,'takas'],[/^(oda kur|create room|host)/,'sancak'],[/^(katıl|join)/,'parti'],[/^(yenile|refresh)/,'sifirla'],[/^(kaydet|save)/,'gunluk'],[/^(kur|create)$/,'sancak'],[/\ssök$|^salvage /,'sok'],[/^ödüller/,'ganimet'],[/^(zar at|roll)/,'zar'],[/^(rotayı göster|show route)/,'harita'],[/^(takım değiştir|swap)/,'takas'],[/^(yolu aç|open path|ilk \d+ puanı ver|spend first)/,'agac'],[/^(tüm araçlar|all tools)/,'anahtar'],[/^(devam et|continue|resume)/,'yol'],[/^(sefere başla|start)/,'in'],[/^(dökümü başlat|begin casting)/,'pota'],[/^(bedava çevir|çevir|spin|free spin)/,'cark'],[/^(ekipman kataloğu|equipment catalog)/,'gunluk'],[/^(boşalt|clear)/,'arti'],[/^(tohumları dik|plant)/,'kulagaci'],[/^(buildimi kur|build)/,'anahtar']];
 /* para ve malzeme: eldeki şey olduğu için boyalı resim; altın, gümüş ve kırıntı damga */
 const PARA=[
  ['altin','altın|gold','#e9b949'],['gumus','gümüş|silver','#c9d2d6'],
  ['demir','demir parçası|demir|iron scraps?|iron'],['ruh','ruh tozu|ruh|soul dust|souls?'],['kor','kor özü|kor|ember essence|embers?'],['sir','kadim sır|sır|sir|secrets?'],
  ['kirinti','ruh kırıntısı|kırıntı|shards?']];
 const PRE=new RegExp('(?<![%\\d.,])(\\d[\\d.,]*)\\s*('+PARA.map(p=>p[1]).join('|')+')(?![\\p{L}])','giu');
 const paraBul=w=>{w=w.toLocaleLowerCase('tr');return PARA.find(p=>new RegExp('^(?:'+p[1]+')$','iu').test(w));};
 const BOYA={demir:['misc',4],ruh:['misc',5],kor:['misc',6],sir:['misc',7],kirinti:['cur',11]};
 const boya=(k,c)=>`<i class="by780 ${c||''}" style="${ic12Css(BOYA[k][0],BOYA[k][1])}"></i>`;
 /* sayı satırları: ad → [damga, kor rengi] */
 const STAT=[[/enerji kalkan|energy shield/,'enerji','#7fc6d8'],[/can yenilen|yenilen|regen/,'yenilenme','#ff6a4a'],[/ateş|fire/,'ates','#ff7a2e'],[/soğuk|cold/,'soguk','#9fdcf2'],[/yıldırım|lightning/,'yildirim','#ffd95e'],[/kritik|crit/,'kritik','#ffcf6b'],[/büyü|spell/,'buyu','#b79cff'],[/^kalkan$|^shield$/,'enerji','#7fc6d8'],[/kaçınma|evasion|dodge/,'kacinma','#cfe0b0'],[/hareket|hız|speed|move/,'hiz','#ffcf8a'],[/zırh|armou?r/,'kalkan','#d6b27a'],[/fiziksel|physical/,'fiziksel','#ff9a5a'],[/mana/,'mana','#6fc7e8'],[/öfke|rage/,'ofke','#ff5a3a'],[/\bruh\b|spirit/,'enerji','#6fd0c8'],[/ganimet|nadir|eşya|loot|rarity/,'ganimet','#ffc45e'],[/tecrübe|deneyim|experience|\bxp\b/,'seviye','#ffb347'],[/direnç|direnc|resist/,'kalkan','#c9d2d6'],[/düşman can/,'canavar','#ff6a4a'],[/\bcan\b|life|health|\bhp\b/,'can','#ff5a40'],[/hasar|saldırı|vuruş|damage|attack|hit/,'saldiri','#ff9a5a'],[/öldür|katliam|kill|düşman|enem/,'canavar','#ff7a4a'],[/seviye|level|kademe|tier/,'seviye','#ffb347'],[/bölge|harita|zone|map/,'harita','#d6b27a']];
 const stat=t=>{t=nrm(t);for(const s of STAT)if(s[0].test(t))return s;return null;};
 const dms=(s,c)=>dmg781(s[1],c).replace('<svg','<svg style="--kr780:'+s[2]+'"');

 /* ---------- panel işleyicileri (hepsi tekrar çalışsa da aynı sonucu verir) ---------- */
 function anahtar(){return PANEL==='npc'?'n:'+NPCK:PANEL==='x'?'x:'+XK:PANEL;}
 function baslik(){const T=$i('pTitle');if(!T||!PANEL)return;const k=PAN[anahtar()]||'kuyu';
  for(const e of T.querySelectorAll('.dm781'))if(e.dataset.dm!==k)e.remove();
  if(!T.querySelector('.dm781'))T.prepend(mk(dmg781(k,'bs780')));
  const G=$i('pGold');if(G&&!G.querySelector('.pr780')){const m=/([\d.,]+)/.exec(G.textContent);if(m)G.innerHTML=`<span class="pr780" title="${esc(G.textContent.trim())}"><b>${m[1]}</b>${dmg781('altin').replace('<svg','<svg style="--kr780:#e9b949"')}</span>`;}
  const H=$i('pHome149');if(H&&!H.querySelector('.dm781')){const s=H.querySelector('svg');if(s)s.replaceWith(mk(dmg781('kale')));}
  const C=$i('pClose');if(C&&!C.querySelector('.dm781'))C.innerHTML=dmg781('kapat');
  const B=$i('pBack26');if(B&&!B.querySelector('.dm781'))B.innerHTML=dmg781('geri');}
 function sekme(k,cok){for(const b of k){if(b.dataset.t780)continue;b.dataset.t780='1';
   const eski=b.querySelector(':scope>i,:scope>svg:not(.dm781),:scope>.kgw'),em=b.querySelector(':scope>em');
   let ad='';for(const n of b.childNodes)if(n!==eski&&n!==em)ad+=n.textContent;ad=ad.trim();const ik=TAB.get(nrm(ad))||YUVA.get(nrm(ad));if(!ik)continue;
   if(eski)eski.remove();for(const n of [...b.childNodes])if(n!==em)n.remove();
   b.prepend(mk(dmg781(ik)),mk(`<span class="ad780">${esc(ad)}</span>`));b.setAttribute('aria-label',ad+(em?' '+em.textContent:''));if(!b.title)b.title=ad;b.classList.add('tb780');}}
 function sekmeler(){const T=$i('pTabs');if(!T)return;const k=[...T.children].filter(b=>b.tagName==='BUTTON'&&!b.classList.contains('hide'));sekme(k);T.classList.toggle('cok780',k.length>4);
  const q=T.closest('.ph');if(q)q.classList.toggle('coksek780',k.length>4);
  for(const t of D.querySelectorAll('#pBody .bt5,#panel>.ph>.cg25'))sekme([...t.querySelectorAll(':scope>.tab')]);}
 function yuvalar(B){for(const b of B.querySelectorAll('.st116i,.xwo,.tg,.btn')){if(b.dataset.y780)continue;b.dataset.y780='1';if(b.querySelector(':scope>.dm781,.g744,img'))continue;
   const h=b.querySelector('b')||b,k=YUVA.get(nrm(h===b?b.textContent:h.textContent));if(!k)continue;b.classList.add('yv780');b.prepend(mk(dmg781(k)));}}
 function eylemler(B){for(const b of B.querySelectorAll('button.btn')){if(b.dataset.e780)continue;b.dataset.e780='1';if(b.querySelector(':scope>.dm781,img'))continue;
   const t=nrm(b.textContent);if(!t||t.length>46)continue;const m=EYLEM.find(e=>e[0].test(t));if(!m)continue;
   for(const s of b.querySelectorAll('svg:not(.dm781),.kgw'))s.remove();for(const n of [...b.childNodes])if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(/^[^\p{L}\p{N}]+/u,'');b.classList.add('ey780');b.prepend(mk(dmg781(m[1])));}}
 /* "3 altın 98 gümüş" → 3● 98☾ */
 function paralar(B){const w=D.createTreeWalker(B,NodeFilter.SHOW_TEXT),L=[];let n;
  while((n=w.nextNode())){PRE.lastIndex=0;if(n.nodeValue.length<200&&PRE.test(n.nodeValue)&&!n.parentElement.closest('.pr780,script,style,textarea,select,.tipw .lore,.ld5'))L.push(n);}
  for(const t of L){const s=t.nodeValue;let h='',i=0,m;PRE.lastIndex=0;while((m=PRE.exec(s))){const p=paraBul(m[2]);if(!p)continue;let ara=s.slice(i,m.index);if(i&&/^\s*[,·•]?\s*$/.test(ara))ara=' ';
    h+=esc(ara)+`<span class="pr780" title="${esc(m[0])}" aria-label="${esc(m[0])}"><b>${m[1]}</b>${p[2]?dmg781(p[0]).replace('<svg','<svg style="--kr780:'+p[2]+'"'):boya(p[0])}</span>`;i=m.index+m[0].length;}
   h+=esc(s.slice(i));const f=D.createElement('template');f.innerHTML=h;t.replaceWith(f.content);}}
 /* sayı satırları */
 function sayilar(B){
  for(const d of B.querySelectorAll('.stt>div,.ehg>div>small,.tzmod,.cmpStats>div>span:first-child,.w626mods small')){if(d.dataset.s780)continue;d.dataset.s780='1';
   const t=[...d.childNodes].find(x=>x.nodeType===3&&x.nodeValue.trim());if(!t)continue;const s=stat(t.nodeValue);if(s)d.prepend(mk(dms(s)));}
  for(const d of B.querySelectorAll('.xcard')){if(d.dataset.s780)continue;d.dataset.s780='1';const s=stat(d.querySelector('small')?.textContent||'');if(s)d.prepend(mk(dms(s)));}
  /* kademe kartı: "Can x0.75 · Hasar x0.7 …" → dört damga, dört sayı */
  for(const d of B.querySelectorAll('.tc158>small:not(.ak44)')){if(d.dataset.s780)continue;d.dataset.s780='1';const P0=d.textContent.split('·').map(x=>x.trim()),out=[];
   for(const x of P0){const m=/^(.*?)\s*([x×−-]?\s?[\d.,]+%?)$/.exec(x),s=m&&stat(m[1]);if(s)out.push(`<span class="sy780" title="${esc(x)}">${dms(s)}<b>${esc(m[2].replace(/^x/,'×'))}</b></span>`);else if(x)out.push(`<span class="nt780">${esc(x)}</span>`);}
   if(out.length>1){d.classList.add('sr780');d.innerHTML=out.join('');}}
  /* güç kodeksi: "Henüz bulunmadı · …" → kilit + ne yaptığı */
  for(const d of B.querySelectorAll('.card>small,.card>div')){if(d.dataset.k780||d.children.length)continue;const m=/^(Henüz bulunmadı|Not found yet)\s*·\s*(.+)$/s.exec(d.textContent.trim());if(!m)continue;d.dataset.k780='1';d.textContent=m[2];const c=d.closest('.card');c.classList.add('kl780');c.prepend(mk(dmg781('kilit','ks780')));c.title=m[1];}
 }
 /* "3 Bakır → 1 Ocak": küreler zaten boyalı, adları balonda */
 const KURE=[];function kureler(){if(!KURE.length)for(const k in CURR)if(CUR12[k]!=null)KURE.push([k,nrm(CURR[k].s||CURR[k].n)],[k,nrm(CURR[k].n)]);return KURE;}
 const kure=t=>{t=nrm(t);if(!t)return null;const r=kureler().find(q=>q[1]===t);return r?CUR12[r[0]]:null;};
 function takaslar(B){for(const b of B.querySelectorAll('.st116i>b')){if(b.dataset.q780)continue;b.dataset.q780='1';const t=b.textContent.trim(),m=/^(\d+)\s+(.+?)\s*→\s*(\d+)\s+(.+)$/.exec(t),r=i=>`<i class="by780" style="${ic12Css('cur',i)}"></i>`;
   if(m){const a=kure(m[2]),c=kure(m[4]);if(a==null||c==null)continue;b.title=t;b.setAttribute('aria-label',t);b.classList.add('tk780');b.innerHTML=`${m[1]}${r(a)}${dmg781('geri')}${m[3]==='1'?'':m[3]}${r(c)}`;continue;}
   const n=/^(Satın al|Buy)\s*:\s*(.+)$/.exec(t);if(n){const a=kure(n[2]);if(a==null)continue;b.title=t;b.setAttribute('aria-label',t);b.classList.add('tk780');b.innerHTML=`${r(a)}<span class="ta780">${esc(n[2])}</span>`;}}}
 /* beceri bedeli: "16 Öfk · 5s" → damga */
 function bedeller(B){for(const e of B.querySelectorAll('.skt>small,.ili small')){if(e.dataset.b780)continue;e.dataset.b780='1';if(e.children.length)continue;const t=e.textContent.trim();let n=0;
   const h=t.split('·').map(x=>{x=x.trim();let m;if(m=/^\+?\s*(\d*)\s*(Öfk|Rag|Man|Mana|Ruh|Spi|Ene)\p{L}*\.?$/iu.exec(x)){n++;const k=/^(öfk|rag)/i.test(m[2])?'ofke':/^(ruh|spi|ene)/i.test(m[2])?'enerji':'mana';return `<span class="bd780">${x[0]==='+'?'+':''}${m[1]}${dmg781(k)}</span>`;}
    if(m=/^([\d.,]+)\s*(s|sn)$/i.exec(x)){n++;return `<span class="bd780">${m[1]}${dmg781('saat')}</span>`;}return esc(x);}).join(' ');if(n){e.title=t;e.innerHTML=h;}}}
 /* eldeki/gereken: "Altın 191/4" → simge 191/4 */
 function gerek(B){for(const c of B.querySelectorAll('.st116c')){if(c.dataset.g780)continue;c.dataset.g780='1';const t=[...c.childNodes].find(x=>x.nodeType===3&&x.nodeValue.trim());if(!t)continue;const a=nrm(t.nodeValue),p=paraBul(a),q=kure(a);
   const h=p?(p[2]?dmg781(p[0]).replace('<svg','<svg style="--kr780:'+p[2]+'"'):boya(p[0])):q!=null?`<i class="by780" style="${ic12Css('cur',q)}"></i>`:/^(çanta|bag)$/.test(a)?dmg781('canta'):'';if(!h)continue;c.title=c.textContent.trim();c.querySelector('.km550-crop')?.remove();t.replaceWith(mk(h));}}
 function kuyu(B){const g=B.querySelector('.w626go');if(g&&!g.querySelector('.dm781')){g.textContent=g.textContent.replace(/^\s*↓\s*/,'').replace(/\s*·\s*(İn|Descend|Enter)\s*$/i,'');g.prepend(mk(dmg781('in')));}
  for(const d of B.querySelectorAll('.w626stats>*')){if(d.dataset.w780)continue;d.dataset.w780='1';const a=d.querySelector('small');if(!a)continue;const s=stat(a.textContent);if(!s)continue;d.title=a.textContent.trim();a.replaceWith(mk(dms(s)));}}
 /* eski tekil simgeler: ayar kartları ve menü */
 const AYAR={oyun:['craft',23],gorsel:['set',7],ses:['set',3],kontrol:['set',4],erisim:['set',9],hesap:['craft',2]},HIZLI={sound:['set',0],type:['set',9],quality:['set',8]},MENU={inv:['craft',15],skills:['craft',2],net:['cls',0],set:['set',8]};
 function resimler(B){const bas=(e,r)=>{if(e.dataset.r780)return;e.dataset.r780='1';e.classList.add('rs780');const i=e.querySelector(':scope>i');if(i&&e.dataset.quick617)i.remove();e.prepend(mk(`<span class="by780 bb780" aria-hidden="true" style="${ic12Css(r[0],r[1])}"></span>`));};
  for(const e of B.querySelectorAll('.ashSettingsCards>.tab')){const r=AYAR[e.dataset.st];if(r)bas(e,r);}
  for(const e of B.querySelectorAll('[data-quick616]')){const r=HIZLI[e.dataset.quick616],h=e.closest('button,label');if(r&&h){const k=e.dataset.quick616==='sound'&&e.getAttribute('aria-pressed')==='false'?['set',1]:r;bas(h,k);}}
  for(const e of B.querySelectorAll('[data-quick617]')){const r=MENU[e.dataset.quick617];if(r)bas(e,r);}
  if(PANEL==='npc'&&NPCK==='stab')B.querySelectorAll('.card').forEach((c,i)=>{if(i<3)bas(c,['misc',8+i]);});}
 /* uzun giriş yazısı: soru taşının altına iner. Panel ilk kez açıldığında bir kez görünür. */
 function fisilti(B){const ph=B.parentElement.querySelector('.ph');let q=$i('soru780');const A=[];let i=0;
  for(const e of B.querySelectorAll(':scope>*,:scope>.st116~*,:scope>.xmc>*')){if(i++>4)break;if(e.matches('.card,.cards,details,section,.li,.clw,.qc8,.sr120,.kb26')||e.querySelector('button,input,select,img,details,h2,h3,label'))continue;const t=e.textContent.trim();if(/^\d+\s*\/|^(henüz|no .* yet)|şu an|right now|hesap|account/i.test(t))continue;if(!e.matches('.fs780')&&(e.children.length>4||e.querySelector('i,.ic12i')))continue;if(e.matches('.fs780')||t.length>58&&!e.children.length||t.length>84&&!e.querySelector('div'))A.push(e);}
  for(const e of B.querySelectorAll('.yr42>p'))A.push(e);
  /* panelde başka içerik yoksa açıklama tek içeriktir: saklanmaz */
  if(A.length&&B.textContent.trim().length-A.reduce((n,e)=>n+e.textContent.length,0)<30){for(const e of A)e.classList.remove('fs780','acik780');A.length=0;}
  if(!A.length){if(q)q.hidden=true;return;}
  const k=anahtar();SET.gor780=SET.gor780||{};const ilk=!SET.gor780[k];
  for(const e of A){e.classList.add('fs780');e.classList.toggle('acik780',ilk||S.acik===k);}
  if(ilk){SET.gor780[k]=1;S.acik=k;try{saveSet();}catch(e){}}
  if(!q){q=mk(`<button type="button" class="btn" id="soru780">${dmg781('soru')}</button>`);q.addEventListener('click',ev=>{ev.stopPropagation();S.acik=S.acik===anahtar()?null:anahtar();for(const e of D.querySelectorAll('#pBody .fs780'))e.classList.toggle('acik780',!!S.acik);q.setAttribute('aria-expanded',String(!!S.acik));try{sfx('ui_tab');}catch(e){}});}
  const ad=T16('Açıklama','What is this');q.title=ad;q.setAttribute('aria-label',ad);q.setAttribute('aria-expanded',String(S.acik===k));q.hidden=false;if(q.parentElement!==ph){const h=$i('pHome149');ph.insertBefore(q,h||null);}}
 /* kalan tekil simgeler: kasaba yapıları, yükseliş satırları, atlas düğümleri, görev satırları */
 const YAPI=[[/demirci|smith/,'ors'],[/simya|alch/,'iksir'],[/kışla|barrack/,'saldiri'],[/hazine|treasur/,'ganimet']],DUGUM={zindan:'in',hazine:'ganimet',kale:'kale',taht:'paragon'};
 const IS=[[/beceri|skill/,'beceri'],[/sandı|chest/,'ganimet'],[/kurtar|rescue/,'karakter'],[/patron|boss|lord/,'paragon'],[/elit|elite|düşman|yaratık|öldür|kill|slay/,'canavar'],[/kat\b|in\b|floor|descend/,'in'],[/altın|gümüş|gold|silver/,'altin'],[/iksir|potion/,'iksir'],[/sök|salvage/,'sok'],[/üret|craft|döv/,'cekic'],[/takla|roll|dash/,'hiz'],[/eşya|item|topla/,'canta']];
 function tekil(B){
  for(const c of B.querySelectorAll('.xtc>.xti')){if(c.querySelector('.dm781'))continue;const r=YAPI.find(q=>q[0].test(nrm(c.parentElement.querySelector('b')?.textContent)));if(r)c.innerHTML=dmg781(r[1]);}
  for(const c of B.querySelectorAll('.yb42')){const i=c.querySelector(':scope>i');if(!i||i.querySelector('.dm781'))continue;const b=c.querySelector('b'),t=[...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue).join('');const k=TAB.get(nrm(t));if(k)i.innerHTML=dmg781(k);}
  for(const c of B.querySelectorAll('.xan>i')){if(c.querySelector('.dm781'))continue;const k=Object.keys(DUGUM).find(q=>c.parentElement.classList.contains(q));if(k)c.innerHTML=dmg781(DUGUM[k]);}
  for(const c of B.querySelectorAll('.xqi>b,.wq14 .row>span:first-child')){if(c.dataset.i780)continue;c.dataset.i780='1';const r=IS.find(q=>q[0].test(nrm(c.textContent)));if(r)c.prepend(mk(dmg781(r[1])));}}
 function isle(){if(!on()||!PANEL)return;const B=$i('pBody');if(!B)return;const t=performance.now();
  for(const f of [baslik,sekmeler,()=>resimler(B),()=>sayilar(B),()=>takaslar(B),()=>bedeller(B),()=>gerek(B),()=>tekil(B),()=>kuyu(B),()=>paralar(B),()=>yuvalar(B),()=>eylemler(B),()=>fisilti(B)])try{f();}catch(e){hata('panel',e);}
  S.n++;S.ms=performance.now()-t;}
 const pn=$i('panel');let gz=null;
 if(pn){gz=new MutationObserver(()=>{gz.disconnect();try{isle();}finally{izle();}});}
 function izle(){gz&&gz.observe(pn,{childList:true,subtree:true});}
 izle();
 /* ikona basılı tutunca adı: düğme içindekiler zaten başlık taşır, burada yalnız sayılar */
 let bl=null,bt=0;function balon(e,t){if(!bl){bl=mk('<div id="ad780" role="status"></div>');D.body.appendChild(bl);}bl.textContent=t;const r=e.getBoundingClientRect();bl.style.left=Math.max(6,Math.min(innerWidth-6-bl.offsetWidth,r.x+r.width/2-bl.offsetWidth/2))+'px';bl.style.top=Math.max(4,r.y-bl.offsetHeight-6)+'px';bl.classList.add('on');clearTimeout(bt);bt=setTimeout(()=>bl.classList.remove('on'),1600);}
 D.addEventListener('click',ev=>{if(!on())return;const t=ev.target.closest&&ev.target.closest('#panel :is(.pr780,.sy780)[title]');if(t&&!t.closest('button'))balon(t,t.title);},{passive:true});

 /* ---------- HUD ---------- */
 const HAT={can:'can',öfke:'ofke',mana:'mana',ruh:'enerji',life:'can',hp:'can',rage:'ofke',spirit:'enerji'};
 function hudYaz(){
  for(const id of ['mbH','mbM']){const e=$i(id)?.querySelector('em');if(!e)continue;const t=e.dataset.ad780&&e.querySelector('.dm781')?null:e.textContent.trim();if(t==null)continue;const k=id==='mbH'?'can':HAT[nrm(t)]||'mana';e.dataset.ad780=t;e.title=t;e.innerHTML=dmg781(k)+`<span class="sr780x">${esc(t)}</span>`;}
  const m=$i('ml17');if(m){const k=m.querySelector('.k17');if(k&&!k.querySelector('.dm781')){const t=k.textContent.trim(),r=t.replace(/^\D*?(?=[IVX]+\s*$)/,'');k.title=t;k.innerHTML=dmg781('canavar')+`<b>${esc(r)}</b>`;}}
  const w=$i('sv16');if(w&&!w.querySelector('.dm781'))w.innerHTML=dmg781('gunluk');
  const d=$i('drwb10');if(d&&!d.querySelector('.dm781')){const s=d.querySelector('svg');if(s)s.replaceWith(mk(dmg781('canta')));}
  for(const [i,q] of [['bInv','canta'],['bSk','beceri'],['bPas','agac']]){const e=$i(i),v=e&&!e.querySelector('.dm781')&&e.querySelector('svg');if(v)v.replaceWith(mk(dmg781(q)));}
  const s=$i('social609');if(s&&!s.querySelector('.dm781')){const v=s.querySelector('svg');if(v)v.replaceWith(mk(dmg781('parti')));}
  for(const e of D.querySelectorAll('#touch .hs.empty .ic.lk,#hud .hs.empty .ic.lk'))if(!e.querySelector('.dm781'))e.innerHTML=dmg781('kilit');
  const z=$i('ct63');if(z&&!z.querySelector('.dm781')){const t=z.textContent.trim();z.title=t;z.setAttribute('aria-label',t);z.innerHTML=dmg781('yemin');}
  const r=$i('reh96');if(r&&!r.hidden){const l=r.querySelector('.line96');if(l&&!l.firstElementChild){const u=l.textContent.match(/^(?:Adım|Step) (\d+)\/(\d+) · ([^.]+)\.\s*(.*)$/);
    if(u)l.innerHTML=`<span class="ad780m" role="img" aria-label="${u[1]}/${u[2]} · ${esc(u[3])}">${Array.from({length:+u[2]},(_,i)=>`<i class="${i+1<+u[1]?'g':i+1==+u[1]?'s':''}"></i>`).join('')}</span><span>${esc(u[4])}</span>`;}
   const x=r.querySelector('[data-reh96x]');if(x&&!x.querySelector('.dm781'))x.innerHTML=dmg781('kapat');}}

 /* ---------- etkileşim düğmesi ----------
    Eski: 48 px kutu, .16 sn geçiş + 220 ms belirme. Yeni: 154 ms (%30 kısa), korlanan demir, ne yapacağını söyleyen damga ve kısa ad. */
 const SURE=154,ESKI=220;
 const ETK={well:'in',smith:'ors',alch:'iksir',rune:'run',shop:'terazi',mount:'binek',chest:'ganimet',board:'gunluk',talk:'konus'};
 const TUR={portal:'in',exit:'in',bossexit:'in',back:'cik',town:'kale',wp:'kuyu',xs_kuyu:'kuyu',tier:'canavar',device:'harita',stash:'ganimet',occ:'goz',gam:'zar',xs_wheel:'cark',xs_ward:'pelerin',xs_town:'kale',xs_board:'gunluk',xs_tav:'kadeh',xs_seas:'yagmur',xs_ench:'efsun',xs_forge:'pota',xs_mirror:'ayna',xs_rune:'run',xs_atlas:'harita',xs_tree:'kulagaci',xs_clan:'sancak',xs_filt:'elek',xs_sea:'gemi',shrine:'yemin',breach:'canavar',hearth80:'ates',rest457:'ates',w1lore:'gunluk',relic25:'kolye',mesale499:'ates',kis499:'anahtar',kunye519:'gunluk',cchest:'ganimet',gchest:'ganimet'};
 let cx=null,ckey='';
 function etkiAd(it){return String(it.label||'').split('·')[0].trim();}
 function etki(){const el=cx||(cx=$i('ctx'));if(!el||!on())return;const it=typeof nearestInter==='function'?nearestInter():null;if(!it||!it.label)return;
  const kk=TUR[it.kind]||(it.kind==='xs_train'||it.kind==='xs_train10'?'saldiri':ETK[el.dataset.k146])||'el',ad=etkiAd(it),key=kk+'|'+ad;
  if(ckey===key&&el.querySelector('.dm781'))return;ckey=key;const v=el.querySelector('svg');const n=mk(dmg781(kk,'ic146'));if(v)v.replaceWith(n);else el.prepend(n);
  let a=el.querySelector('.an780');if(!a){a=mk('<span class="an780" aria-hidden="true"></span>');el.appendChild(a);}a.textContent=ad;}
 function vur(el){if(!el.animate)return;const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(az){el.animate([{opacity:.3},{opacity:1}],{duration:SURE});return;}
  el.animate([{scale:'.5',opacity:.35},{scale:'1.24',opacity:1,offset:.55},{scale:'1',opacity:1}],{duration:SURE,easing:'cubic-bezier(.2,.9,.3,1)'});
  let h=el.querySelector('.hl780');if(!h){h=mk('<i class="hl780" aria-hidden="true"></i>');el.appendChild(h);}
  h.animate([{transform:'scale(.8)',opacity:.95},{transform:'scale(1.75)',opacity:0}],{duration:420,easing:'ease-out'});}
 {const el=$i('ctx');if(el){let v=el.style.display==='block';
  new MutationObserver(()=>{const y=el.style.display==='block';if(y&&!v&&on()){try{placeCtx146();etki();}catch(e){hata('etki',e);}
    /* 590'ın 220 ms'lik açılışı da aynı anda başlar: onu bırakıp tek vuruş çal */
    queueMicrotask(()=>{for(const a of el.getAnimations())if(!(a instanceof CSSAnimation)&&!(a instanceof CSSTransition))a.cancel();vur(el);});}v=y;}).observe(el,{attributes:true,attributeFilter:['style']});}}
 if(typeof syncCtx146==='function'){const _s=syncCtx146;syncCtx146=function(){const r=_s.apply(this,arguments);try{etki();}catch(e){hata('etki',e);}return r;};}

 /* oyunun her yerindeki eski karakter simgeleri (44_icons KG) aynı damgalara bağlanır: etiket, bildirim, düğme */
 const KGD={fire:'ates',skull:'canavar',crown:'paragon',key:'anahtar',lock:'kilit',unlock:'kilit',scroll:'gunluk',book:'beceri',gear:'ayar',bolt:'yildirim',heart:'can',coin:'altin',map:'harita',horse:'binek',chest:'ganimet',boat:'gemi',mug:'kadeh',tree:'kulagaci',moon:'gumus',star:'yemin',clock:'saat',save:'gunluk',target:'cark',swords:'saldiri',hammer:'cekic',castle:'kale',bag:'canta',dice:'zar',chart:'seviye',door:'yol',bulb:'soru',weather:'yagmur',flask:'iksir',flag:'sancak',rune:'run'};
 if(on()&&typeof KG!=='undefined')for(const k in KGD)if(KG[k])KG[k]=`<g transform="scale(.75)" fill="currentColor"><use href="#dm-${KGD[k]}"/></g>`;
 /* kese: madenin renkli topu birimi zaten söyler */
 {const g=$i('gold');if(g){const kis=()=>{if(!on()||g.children.length)return;const t=g.textContent,y=t.replace(/^(\s*[\d.,]+[KMB]?)\s*(altın|gümüş|gold|silver)\s*$/i,'$1');if(y!==t){g.title=t;g.textContent=y;}};new MutationObserver(kis).observe(g,{childList:true,characterData:true,subtree:true});kis();}}
 function uygula(){const a=on();D.body.classList.toggle('mh780',a);if(!a)return;try{hudYaz();}catch(e){hata('hud',e);}}
 let sy=0;XTICK.push(dt=>{sy-=dt;if(sy>0)return;sy=.5;if(on())try{hudYaz();}catch(e){hata('hud',e);}});
 uygula();setTimeout(uygula,1200);
 return {S,on,uygula,isle,SURE,ESKI,PAN,TAB,TUR};
})();
