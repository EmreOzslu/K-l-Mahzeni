/* GATE27 · Alfa 1.4 · İlk 30 dakika: sistemler seviyeyle açılır
 Neden: yeni oyuncu ilk dakikada 35 paneli birden görüyordu. Artık sistemler seviye ilerledikçe tek tek açılır,
 her açılışta bir kez kısa bir tanıtım kartı çıkar (nerede olduğu + ne işe yaradığı + "Aç" düğmesi).
 - Kilitli panel/istasyon: Tek Menü kartında "⚿ Sv X", açmaya çalışınca kısa mesaj. Kalede istasyon da aynı kuralla kilitli.
 - Var olan oyuncular: ilk yüklemede seviyelerinin altındaki her açılış sessizce "görüldü" sayılır (tanıtım yağmuru yok).
 - Kalıcı: P.gate27 = {id:1} (PERSIST). SET.gate27===false tüm kilitleri kaldırır (Ayarlar'da).
 Kare başına iş yok: yalnız gainXp sonrası ve panel açılırken çalışır. */
PERSIST.push('gate27');
const EN27=typeof LANG12!=='undefined'&&LANG12==='en';
const t27=(a,b)=>EN27?b:a;
/* [hub kimliği, seviye, nerede (kale binası), kısa tanıtım] */
const GATE27=[
 ['x:tezgah',2,t27('Çanta → Üretim','Bag → Crafting'),t27('Topladığın malzemeden iksir ve eşya üret.','Craft potions and gear from materials you gather.')],
 ['s:forge',3,t27('Kale · Demirhane','Keep · Forge-house'),t27('Eşyalarını yükselt, ikisini birinde erit.','Upgrade gear, fuse two items into one.')],
 ['x:kahya',3,t27('Menü','Menu'),t27('Yapına göre hangi beceri ve eşyayı seçeceğini önerir.','Suggests skills and gear for your build.')],
 ['s:kuyu',4,t27('Kale · Kül Kuyusu','Keep · Ash Well'),t27('İşine yaramayan eşyayı kuyuya at, karşılığında ödül al.','Sacrifice unwanted gear to the well for rewards.')],
 ['s:wheel',4,t27('Kale · Çarşı','Keep · Bazaar'),t27('Günde bir kez şans çarkını çevir.','Spin the wheel once a day.')],
 ['s:ench',5,t27('Kale · Demirhane','Keep · Forge-house'),t27('Eşyaya yeni özellik ekle ya da kötü olanı değiştir.','Add a property to gear or reroll a weak one.')],
 ['s:tav',5,t27('Kale · Han','Keep · Inn'),t27('Yoldaş tut; seninle savaşır, seninle güçlenir.','Hire a companion who fights and grows with you.')],
 ['x:armory',6,t27('Menü','Menu'),t27('Ekipman takımlarını kaydet, tek tuşla değiştir.','Save gear sets and swap them in one click.')],
 ['x:on25',6,t27('Menü','Menu'),t27('Hediyeler, birlik, yapı kodu paylaşımı ve baskınlar.','Gifts, guild, build codes and raids.')],
 ['x:ch25',7,t27('Menü','Menu'),t27('Kâbus, Çukur ve Dalgalar: daha zor koşular, daha iyi ödül.','Nightmare, Pit and Waves: harder runs, better loot.')],
 ['s:town',8,t27('Kale · Çarşı','Keep · Bazaar'),t27('Kaleyi geliştir; her yapı kalıcı bir bonus verir.','Upgrade the keep; every building grants a permanent bonus.')],
 ['s:rune',8,t27('Kale · Mühürhane','Keep · Seal-house'),t27('Rünleri işle, birleştir, becerilerine güç kat.','Craft and fuse runes to empower skills.')],
 ['x:oath',10,t27('Menü','Menu'),t27('Kilit taşları: büyük bir bedel karşılığında büyük bir güç.','Keystones: great power at a great price.')],
 ['s:atlas',10,t27('Kale · Mühürhane','Keep · Seal-house'),t27('Kül haritası: zindan haritalarını aç ve ilerle.','Ash atlas: unlock and progress map dungeons.')],
 ['s:clan',10,t27('Kale · Talimhane','Keep · Barracks'),t27('Kafes Kardeşliği: klan kur, sancak taşı.','Cage Brotherhood: found a clan, carry a banner.')],
 ['x:sefer',12,t27('Menü','Menu'),t27('Haftanın özel koşusu; herkes aynı tohumla yarışır.','Weekly special run; everyone races the same seed.')],
 ['s:mirror',14,t27('Kale · Mühürhane','Keep · Seal-house'),t27('Gece aynası: kendi gölgenle dövüştüğün zindan.','Night mirror: a dungeon where you fight your shadow.')],
 ['s:sea',16,t27('Kale','Keep'),t27('Kül Denizi seferleri.','Ash Sea voyages.')],
 ['x:dp25',20,t27('Menü','Menu'),t27('Derinlik: Paragon, Güç Kodeksi, tavlama, ustalık.','Depth: Paragon, Power Codex, tempering, mastery.')]];
const G27={};for(const g of GATE27)G27[g[0]]=g;
function gateOn27(){return SET.gate27!==false&&MODE==='play'&&!!P;}
function gateLv27(id){const g=G27[id];return g?g[1]:0;}
function gateLocked27(id){if(!gateOn27())return false;const lv=gateLv27(id);return lv>0&&(P.lvl||1)<lv&&!(P.gate27&&P.gate27[id]);}
function gateName27(id){for(const c of HUB26)for(const it of c[2])if(it[0]===id)return[it[1],it[2],it[3]];return['✦',id,''];}
function gateMsg27(id){const lv=gateLv27(id),[ic,n]=gateName27(id);msg(`⚿ <b>${esc(n)}</b> · ${t27('Seviye '+lv+'\'te açılır','Unlocks at level '+lv)}`);try{sfx('ui_close');}catch(_){}}
/* yeni oyuncu mu? İlk yüklemede seviyenin altındakileri sessizce gördü say */
function gateSeed27(){if(!P)return;if(!P.gate27||typeof P.gate27!=='object'){P.gate27={};for(const g of GATE27)if((P.lvl||1)>=g[1])P.gate27[g[0]]=1;}}
/* kilit kontrolü: Tek Menü, openX (istasyonlar dahil) */
{const _ho=hubOpen26;hubOpen26=function(id){gateSeed27();if(gateLocked27(id)){gateMsg27(id);return;}return _ho.apply(this,arguments);};}
{const _ox=openX;openX=function(k,tab){gateSeed27();for(const p of ['x:','s:']){const id=p+k;if(G27[id]&&gateLocked27(id)){gateMsg27(id);return;}}return _ox.apply(this,arguments);};}
/* Tek Menü kartlarına kilit rozeti (çizimden sonra DOM'a) */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(gateOn27()){gateSeed27();const B=document.getElementById('pBody');if(B)B.querySelectorAll('[data-hub26]').forEach(b=>{const id=b.dataset.hub26;if(gateLocked27(id)&&!b.dataset.g27){b.dataset.g27=1;b.classList.add('lk','g27');const s=b.querySelector('small');if(s)s.innerHTML=`⚿ ${t27('Sv','Lv')} ${gateLv27(id)} · `+s.innerHTML;}});}}catch(_){}return r;};}
/* ---------- tanıtım anı: seviye atlayınca açılan sistem ---------- */
const GQ27=[];let GB27=null;
function gateShow27(){if(GB27||!GQ27.length)return;const id=GQ27.shift(),g=G27[id];if(!g)return gateShow27();const[ic,n]=gateName27(id);
 if(MOBILE){
  const more=GQ27.length;GQ27.length=0;
  banner(t27('Açıldı','Unlocked'),esc(n)+(more?' +'+more:''));try{sfx('ui_open');}catch(_){}return;
 }
 const d=document.createElement('div');d.id='gate27';d.innerHTML=`<i>${ic}</i><div><small>◌ ${t27('YENİ AÇILDI','UNLOCKED')} · ${esc(g[2])}</small><b>${esc(n)}</b><span>${esc(g[3])}</span></div><button class="btn sm pri" data-g27="go">${t27('Aç','Open')}</button><button class="btn sm" data-g27="x">✕</button>`;
 document.body.appendChild(d);GB27=d;try{sfx('ui_open');}catch(_){}
 const done=()=>{if(GB27!==d)return;d.classList.add('out');setTimeout(()=>{d.remove();if(GB27===d)GB27=null;gateShow27();},350);};
 d.querySelector('[data-g27="go"]').onclick=()=>{done();try{hubOpen26(id);}catch(_){}};d.querySelector('[data-g27="x"]').onclick=done;
 setTimeout(done,9000);}
function gateCheck27(){if(!gateOn27())return;gateSeed27();for(const g of GATE27){if((P.lvl||1)>=g[1]&&!P.gate27[g[0]]){P.gate27[g[0]]=1;GQ27.push(g[0]);}}if(GQ27.length)setTimeout(gateShow27,1800);}
{const _gx=gainXp;gainXp=function(n){const l0=P&&P.lvl;const r=_gx.apply(this,arguments);try{if(P&&P.lvl!==l0)gateCheck27();}catch(_){}return r;};}
/* ayar: kilitleri kapat */
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>${t27('Sistemler seviyeyle açılsın (yeni oyuncu)','Unlock systems by level (new players)')}</span><button class="btn sm" data-g27s="1">${SET.gate27===false?t27('Kapalı','Off'):t27('Açık','On')}</button></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-g27s]');if(!b)return;SET.gate27=SET.gate27===false?true:false;try{saveSet();}catch(_){}b.textContent=SET.gate27===false?t27('Kapalı','Off'):t27('Açık','On');});
{const st=document.createElement('style');st.textContent=`#gate27{position:fixed;left:50%;top:14%;transform:translateX(-50%);z-index:60;display:flex;gap:10px;align-items:center;max-width:min(92vw,460px);padding:10px 12px;border-radius:10px;background:linear-gradient(#2a2018f0,#1a140ff0);border:1px solid #8a6a3a;box-shadow:0 6px 24px #000a;color:#e8dcc4;animation:g27in .35s ease-out}
#gate27>i{font-style:normal;font-size:28px;width:40px;text-align:center}#gate27>div{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}#gate27 small{color:#c9a86a;font-size:10px;letter-spacing:.06em}#gate27 b{font-size:15px}#gate27 span{font-size:12px;color:#bfb29c}
#gate27.out{opacity:0;transform:translate(-50%,-8px);transition:.35s}@keyframes g27in{from{opacity:0;transform:translate(-50%,-10px)}}.hk26.g27{opacity:.55}`;document.head.appendChild(st);}
