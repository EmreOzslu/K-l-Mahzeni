/* ================= NET25 · Part 5 (online / altyapı) =================
   C5  Kayıt bütünlüğü: ana kayıt bozuksa önce _bak10, sonra en yeni BK16 yedeği; yüklenen oyuncuda NaN/negatif sayılar onarılır.
   O1  TURN röle ayarı (Ayarlar → "TURN rölesi"): turn:host:port|kullanıcı|şifre → ICE listesine eklenir (simetrik NAT).
   O2  Parti içi hediye: çantadan bir eşyayı partideki oyuncuya gönder; alıcı kabul/ret eder (dolu çantada yere düşer).
   O3  Birlik etiketi P.guild25 (en çok 12 harf), HUD adının yanında ve parti selamında.
   O4  Üs baskını: kendi üssünün yakınındayken 8 dk'da bir sürü saldırır; püskürtünce altın + ganimet.
   O5  Dünya patronu: açık dünyada her 2 saatin ilk 20 dk'sı (UTC çift saat) "Kazan Devi" uyanır; pencere başına bir ödül.
   O6  Yapı kodu: beceri dizilimi + pasif ağaç + yükseliş tek satır koda; içe aktarılınca beceri dizilimi uygulanır, ağaç plan olarak gösterilir.
   O7  Kumanda: L1/R1 artık her paneldeki sekmeler arasında gezer (yalnız ayarlar değil).
   Kare başına iş: 0,5 sn adımlı tek zamanlayıcı; DOM yazımı yalnız değişince. */
/* ---------- C5 ---------- */
function san25(p){if(!p)return p;const fx=(k,min)=>{if(typeof p[k]!=='number'||!isFinite(p[k])||p[k]<min)p[k]=min;};fx('gold',0);fx('xp',0);fx('lvl',1);
 if(p.mats)for(const k in p.mats)if(typeof p.mats[k]!=='number'||!isFinite(p.mats[k])||p.mats[k]<0)p.mats[k]=0;if(Array.isArray(p.inv))p.inv=p.inv.filter(x=>x&&typeof x==='object');return p;}
{const _ls=loadSave;loadSave=function(){let p=_ls.apply(this,arguments);try{if(!p){const raw=localStorage.getItem(SAVEK);let bad=!!raw;try{const d=JSON.parse(raw);bad=!!raw&&(!d||!CLASSES[d.cls]);}catch(e){bad=true;}
  if(bad&&typeof bkList16==='function'){const L=bkList16();if(L.length){localStorage.setItem(SAVEK+'_bozuk25',raw);localStorage.setItem(SAVEK,L[0].raw);p=_ls.apply(this,arguments);
   if(p)setTimeout(()=>{try{msg('<b style="color:#ffb060">Kayıt bozuktu · otomatik yedekten yüklendi</b>');}catch(e){}},1600);}}}
  san25(p);}catch(e){}return p;};}
/* ---------- O1 TURN ---------- */
function turnApply25(){try{const s=(SET.turn25||'').trim();if(!s)return;const [u,us,pw]=s.split('|');if(!/^turns?:/.test(u||''))return;if(ICE.some(x=>x.t25))return;ICE.push({urls:[u],username:us||'',credential:pw||'',t25:1});}catch(e){}}
turnApply25();
/* ---------- O3 birlik ---------- */
function guild25(){return P&&P.guild25?String(P.guild25).replace(/[<>&"']/g,'').slice(0,12):'';}
/* ---------- O2 hediye ---------- */
const GF25={q:[]};
function peers25(){const L=[];if(!NET.on)return L;for(const k in NET.remote){const r=NET.remote[k];if(r&&r.alive)L.push({i:+k,n:r.name||('Oyuncu '+k)});}return L;}
function gift25(idx,to){const it=P.inv[idx];if(!it||!NET.on)return;if(it.kind==='quest'||it.bound){msg('Bu eşya gönderilemez');return;}const m={k:'gf25',to,from:NET.pid,n:P.name,g:guild25(),it};
 try{if(NET.host){const q=NET.peers.find(x=>x.pid===to);if(!q){msg('Oyuncu bulunamadı');return;}sendP(q,m);}else bcast(m);}catch(e){msg('Gönderilemedi');return;}
 P.inv.splice(idx,1);save();msg('Hediye gönderildi: <b>'+esc(it.name||it.base||'eşya')+'</b>');renderPanel();}
function giftShow25(){if(!GF25.q.length)return;{const o=document.getElementById('rcO');if(o&&!o.classList.contains('hide')){setTimeout(giftShow25,1500);return;}}const m=GF25.q.shift(),it=m.it;
 modal(`<div class="rcw"><small>HEDİYE</small><h3>${esc(m.n||'Bir oyuncu')}${m.g?' ['+esc(m.g)+']':''}</h3><p class="${typeof rarCls==='function'?rarCls(it):''}"><b>${esc(it.name||it.base||'Eşya')}</b></p><div class="xpc"><button class="btn pri" data-gf25="1">Kabul et</button><button class="btn" data-gf25="0">Geri çevir</button></div></div>`,o=>{
  o.querySelectorAll('[data-gf25]').forEach(b=>b.onclick=()=>{modalClose();if(b.dataset.gf25==='1'){if(invCnt()<INV_MAX){P.inv.push(it);it.nw=1;msg('Hediye çantada');}else{dropItem(it,P.x,P.z);msg('Çanta dolu · hediye yere bırakıldı');}save();}else msg('Hediye geri çevrildi');setTimeout(giftShow25,300);});});}
{const _nr=netRecv;netRecv=function(p,m){if(m&&m.k==='gf25'){if(m.to===NET.pid&&m.it&&typeof m.it==='object'&&m.it.kind!=='quest'){GF25.q.push(m);giftShow25();}return;}return _nr.apply(this,arguments);};}
/* ---------- O4 üs baskını ---------- */
const RD25={t:480,live:null,w:0};
function raidTick25(dt){if(!B11.g||Z!==B11.z||P.dead){return;}const g=B11.g.position,d=Math.hypot(P.x-g.x,P.z-g.z);
 if(RD25.live){const left=RD25.live.filter(e=>e&&!e.dead).length;if(!left){RD25.live=null;RD25.w++;const n=Math.round(300+P.lvl*45);P.gold+=n;reward25(g.x,g.z,2,1);banner('Baskın püskürtüldü','+'+n+' altın');save();RD25.t=480;}return;}
 if(d>30)return;RD25.t-=dt;if(RD25.t>0)return;const a=Math.random()*6.283;RD25.live=ringNear25(g.x+Math.cos(a)*9,g.z+Math.sin(a)*9,Math.round((6+Math.min(8,P.lvl/8))*(LOW?.7:1)),2,5,null,null);
 if(!RD25.live||!RD25.live.length){RD25.live=null;RD25.t=60;return;}banner('Üs baskını!','Sur dibinde sürü');try{ringFx(g.x,g.z,6,0xff7030);}catch(e){}}
/* ---------- O5 dünya patronu ---------- */
const WB25={e:null,id:0};
function wbWin25(){const d=new Date();return d.getUTCHours()%2===0&&d.getUTCMinutes()<20;}
function wbId25(){return Math.floor(Date.now()/7.2e6);}
function wbTick25(){if(!Z||!Z.world||P.dead)return;if(WB25.e){if(WB25.e.dead){const id=WB25.e.wb25;WB25.e=null;if(P.wb25!==id){P.wb25=id;const n=Math.round(1500+P.lvl*150);P.gold+=n;P.mats.kor=(P.mats.kor||0)+3;reward25(P.x,P.z,4,3);banner('Kazan Devi düştü','+'+n+' altın · 3 kor');save();}}
  else if(WB25.e.z25!==Z)WB25.e=null;return;}
 if(!wbWin25()||P.wb25===wbId25()||WB25.id===wbId25())return;const ks=Object.keys(typeof BOSS!=='undefined'?BOSS:{});if(!ks.length)return;WB25.id=wbId25();
 let e=null;try{e=spawnEnemy(Z,ks[WB25.id%ks.length],P.x+8,P.z+8,3,{boss:1});}catch(x){}if(!e)return;const m=3+Math.min(5,P.lvl/20);e.max*=m;e.hp=e.max;e.wb25=WB25.id;e.z25=Z;WB25.e=e;
 banner('Dünya patronu uyandı','Kazan Devi · pencere 20 dk');try{flashFx&&flashFx(.4);}catch(x){}}
/* ---------- O6 yapı kodu ---------- */
function bcode25(){const o={c:P.cls,l:(P.load||[]).slice(0,6),t:(P.tree||[]).slice(),a:P.asc||null,an:(P.ascN||[]).slice()};return 'KM1.'+btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/=+$/,'');}
function bparse25(s){try{s=String(s||'').trim();if(!s.startsWith('KM1.'))return null;const o=JSON.parse(decodeURIComponent(escape(atob(s.slice(4)))));return o&&typeof o==='object'?o:null;}catch(e){return null;}}
function bimport25(s){const o=bparse25(s);if(!o){msg('Kod okunamadı');return;}if(o.c!==P.cls){msg('Kod başka sınıfa ait: '+esc((CLASSES[o.c]||{}).n||o.c));return;}
 let ok=0;(o.l||[]).forEach((k,i)=>{if(i<P.load.length&&k&&SKILLS[k]&&(CLASSES[P.cls].sk||[]).includes(k)&&!((SKILLS[k].lvl||1)>P.lvl)){P.load[i]=k;ok++;}});P.plan25=(o.t||[]).filter(id=>TREE[id]);save();msg(`Beceri dizilimi: ${ok} yuva · pasif plan: ${P.plan25.length} düğüm`);renderPanel();}
/* ---------- O7 L1/R1 tüm panellerde ---------- */
{let p4=0,p5=0;const _up=updatePad;updatePad=function(){let d=0;try{const g=PANEL&&PANEL!=='set'&&typeof padGet==='function'?padGet():null;if(g){const B=i=>{const b=g.buttons[i];return!!b&&(b.pressed||b.value>.5);};const a=B(4),c=B(5);if(a&&!p4)d=-1;if(c&&!p5)d=1;p4=a;p5=c;}else p4=p5=0;}catch(e){}
 const r=_up.apply(this,arguments);if(d)try{const T=[...document.querySelectorAll('#pTabs [data-tab]')].filter(t=>!t.classList.contains('hide'));if(T.length>1){const i=T.findIndex(t=>t.classList.contains('on'));const n=T[(i+d+T.length)%T.length];if(n)n.click();}}catch(e){}return r;};}
/* ---------- tek zamanlayıcı ---------- */
const NT25={t:0,g:''};
XTICK.push(dt=>{if(!P)return;NT25.t-=dt;if(NT25.t>0)return;const st=.5-NT25.t;NT25.t=.5;try{raidTick25(st);}catch(e){}try{wbTick25();}catch(e){}
 const g=guild25(),el=document.getElementById('lvN');if(el){let s=el.querySelector('.g25');if(!s&&g){s=document.createElement('span');s.className='g25';el.appendChild(s);NT25.g=null;}if(s&&NT25.g!==g){NT25.g=g;s.textContent=g?' ['+g+']':'';}}});
/* ---------- panel ---------- */
XP.on25={t:'Topluluk',tabs:[['gf','Hediye'],['gd','Birlik'],['bc','Yapı kodu'],['ev','Baskın · Dünya patronu']],
 html(){const t=PTAB||'gf';
  if(t==='gf'){const L=peers25();if(!NET.on||!L.length)return '<p>Hediye için partide en az bir oyuncu olmalı (Çok oyunculu menüsünden davet kodu).</p>';
   return `<p>Alıcı: ${L.map((x,j)=>`<button class="btn sm${(GF25.to??L[0].i)===x.i?' pri':''}" data-gto25="${x.i}">${esc(x.n)}</button>`).join(' ')}</p><div class="sm">Çantandan bir eşyaya dokun; alıcı kabul ederse çantasına geçer.</div><div class="xpc">${P.inv.map((it,i)=>it&&it.kind!=='quest'?`<button class="btn sm ${typeof rarCls==='function'?rarCls(it):''}" data-gf25i="${i}">${esc(it.name||it.base||'Eşya')}</button>`:'').join('')}</div>`;}
  if(t==='gd')return `<p>Birlik etiketi adının yanında görünür ve partiye gider. Birlik sunucusu yok: etiket yereldir.</p><div class="row"><input id="gd25" maxlength="12" value="${esc(guild25())}" placeholder="ör. KÜLLER"><button class="btn sm pri" data-gd25="1">Kaydet</button></div>`;
  if(t==='bc'){const pl=(P.plan25||[]).filter(id=>TREE[id]);return `<p>Kodu kopyalayıp paylaş. İçe aktarmada beceri dizilimi uygulanır; pasif ağaç plan olarak listelenir (puanlar harcanmaz).</p><textarea id="bc25" rows="3" style="width:100%">${bcode25()}</textarea><div class="row"><button class="btn sm" data-bc25="c">Kopyala</button><button class="btn sm pri" data-bc25="i">İçe aktar</button></div>`+
   (pl.length?`<div class="sm">Plan: ${pl.filter(id=>!P.tree.includes(id)).length} düğüm eksik · ${pl.filter(id=>P.tree.includes(id)).length} alınmış</div>`:'');}
  return `<p><b>Üs baskını</b> · üssünün 30 m yakınındayken ${RD25.live?'<b>baskın sürüyor</b>':'sonraki sürüye ≈ '+Math.ceil(RD25.t/60)+' dk'} · püskürtülen: ${RD25.w}</p>
   <p><b>Dünya patronu</b> · açık dünyada her 2 saatin ilk 20 dk'sı (UTC çift saat). Şu an: ${wbWin25()?'<b style="color:#ffb060">AÇIK</b>':'kapalı'}${P.wb25===wbId25()?' · bu pencerenin ödülü alındı':''}</p>`;},
 bind(B){B.querySelectorAll('[data-gto25]').forEach(b=>b.onclick=()=>{GF25.to=+b.dataset.gto25;renderPanel();});
  B.querySelectorAll('[data-gf25i]').forEach(b=>b.onclick=()=>{const L=peers25();const to=GF25.to??(L[0]&&L[0].i);if(to==null)return;gift25(+b.dataset.gf25i,to);});
  const gd=B.querySelector('[data-gd25]');if(gd)gd.onclick=()=>{P.guild25=(B.querySelector('#gd25').value||'').replace(/[<>&"']/g,'').slice(0,12);save();msg('Birlik etiketi kaydedildi');};
  B.querySelectorAll('[data-bc25]').forEach(b=>b.onclick=()=>{const ta=B.querySelector('#bc25');if(b.dataset.bc25==='c'){try{navigator.clipboard.writeText(ta.value);msg('Kopyalandı');}catch(e){ta.select();}}else bimport25(ta.value);});}};
PERSIST.push('guild25','wb25','plan25');
/* ayar: TURN */
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>TURN rölesi <small>(turn:host:port|kullanıcı|şifre)</small></span><input id="turn25" style="max-width:220px" value="${esc(SET.turn25||'')}"><button class="btn sm" data-turn25="1">Kaydet</button></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-turn25]');if(!b)return;const i=document.getElementById('turn25');SET.turn25=i?i.value.trim():'';saveSet();turnApply25();msg(SET.turn25?'TURN kaydedildi (yeni bağlantılarda)':'TURN kaldırıldı');});
(function(){try{const b=document.createElement('button');b.id='bOn25';b.className='xdia';b.textContent='🜁';b.title='Topluluk: hediye, birlik, yapı kodu, baskın';b.onclick=()=>openX('on25','gf');const h=$('#hud');if(h)h.appendChild(b);}catch(e){}})();
/* mobil: üç 25 düğmesi ☰ çekmecesine taşınır (HUD'da yer yok) */
{const _di=drwItems10;drwItems10=function(){return _di.apply(this,arguments).concat([['🜂','Derinlik',()=>openX('dp25','par')],['🜄','Meydan Okumalar',()=>openX('ch25','ses')],['🜁','Topluluk',()=>openX('on25','gf')]]);};}
{const st=document.createElement('style');st.textContent='#bCh25{left:calc(var(--sl) + 56px)}#bOn25{font-size:18px;left:calc(var(--sl) + 100px)}body.mob #bDp25,body.mob #bCh25,body.mob #bOn25{display:none}@media (orientation:portrait){#tut25{top:auto!important;bottom:200px}}.g25{color:#7cf2e6;font-size:.85em}';document.head.appendChild(st);}
