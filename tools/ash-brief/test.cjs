const assert=require('node:assert/strict');
const { readFileSync,writeFileSync,mkdtempSync }=require('node:fs');
const { execFileSync }=require('node:child_process');
const {join}=require('node:path');
const {tmpdir}=require('node:os');
const {performance}=require('node:perf_hooks');
const core=require('./core.cjs');
const e=core.create(readFileSync(join(__dirname,'modules.txt'),'utf8'));
const has=(r,id)=>r.matched.some(x=>x.id===id);
const examples=[
 ['Mobilden değil. Mobilde ayak sesi yavaşlasın. Kasaba ve binek seslerine dokunma.', ['11','20','48']],
 ['Kademe; minimapı bozma, ayarları sadeleştir.', ['20','23','24','40']],
 ['Boss kapısı kitleniyor. Elit direnç ekle.', ['34','36','40']],
 ['Cadıda mana ve cooldown düzelt.', ['31','35']],
 ['Parti üyesi kopma yaşıyor, senkron düzelt.', ['39','69']],
 ['Kare süresi p95 ölç, WebGL çizim maliyeti çıkar.', ['52','76']],
 ['APK ile PC karşılaştır, iPad Safari kontrol et.', ['07','12','13','14']],
 ['Kül şövalyesi dash atılım animasyonu geliştir.', ['32','33','42']],
 ['Mocap retarget dene, lisans CC0 olsun.', ['41','95']],
 ['Canlıya yayınlama. Bulut kayıt ve eski sekme test et.', ['20','61','62','71']],
 ['Önce görsel göster, sonra PNG atlası uygula.', ['45','85']],
 ['Test rapor hazırla, README devir notu ekle.', ['84','87']],
 ['Haftalık rekabet skor tablosu ve kademe birlikte.', ['40','67']],
 ['Bulut kayıt 5 FPS değil; 60 fps hedef.', ['51','61','91'].filter(x=>x!=='91')],
 ['Hafıza değil vram, doku belleği ve KTX2.', ['53','56']],
 ['Erişim isteği Google giriş ve admin.', ['63','64','65']],
 ['Şövalyede zırh, miğfer ve pelerin test et.', ['32','44','71']],
 ['GitHub pushla ve ana dala al, web yayını yayınla.', ['81','82','83']],
 ['Shader warmup ve yükleme ilk kare testi.', ['27','60']],
 ['Oyun ipucu: Canva değil, sadece 20 saniye mp4.', ['16','88','92']],
 ['Kasaba güvenli olsun, karakter seçimi ve kumanda.', ['15','29']],
 ['Battle testi: seed, tekrarlanabilir ve Playwright.', ['74','75']],
 ['Kademe 2: zorluk artışı %30, önce karşılaştır.', ['07','40','91']],
 ['Ash Engine hızlı, ayrı modül uygula; docs/AGENT_QUICK.md', ['01','89']],
];
for(const [prompt,ids] of examples){
 const r=e.route(prompt);
 for(const id of ids)assert.ok(has(r,id),JSON.stringify({prompt,id,actual:r.matched.map(x=>x.id)}));
}
assert.deepEqual(e.modules().map(x=>x.id),Array.from({length:100},(_,k)=>String(k+1).padStart(2,'0')));
for(const m of e.modules())assert.ok(has(e.route(m.id==='100'?'dur':m.terms[0]),m.id),m.id);
let r=e.route('Mobilde %30 küçült; 65 FPS koru. Minimapı bozma. Canlıya yayınlama.');
assert.deepEqual(r.numeric,['%30','65 FPS']);
assert.equal(r.flags.publishRequested,false);assert.ok(r.guards.some(x=>x.includes('Minimap')));
r=e.route('Önce görsel göster, sonra maine al ve yayınla.');
assert.equal(r.mode,'önce inceleme');assert.equal(r.flags.mainRequested,false);assert.equal(r.flags.publishRequested,false);
r=e.route('Ayak sesi düzelt. Mina haritası istemiyorum.',{paths:['src/js/x/629_mahzen_adim.js']});
assert.deepEqual(r.files,['src/js/x/629_mahzen_adim.js']);assert.equal(r.stats.pathsVerified,true);
assert.equal(e.route('Mobil ayak sesi yavaşlasın.').mode,'uygulama');
assert.equal(e.route('Durma, devam et.').flags.stop,false);
assert.equal(e.route('Bunu iptal et.').flags.stop,true);
assert.equal(e.route('Dur. Canlıya yayınla.').flags.stop,true);
assert.equal(e.route('Dur. Canlıya yayınla.').flags.publishRequested,false);
for(const prompt of ['Yayınla. Vazgeçtim, yayınlama.','Hud’u küçült. Vazgeçtim!','Vazgeçtim; ana dala pushla.']){
 const result=e.route(prompt);
 assert.equal(result.mode,'dur',prompt);
 assert.deepEqual([result.flags.changeRequested,result.flags.mainRequested,result.flags.publishRequested],[false,false,false],prompt);
 assert.deepEqual(result.files,[]);assert.deepEqual(result.tests,[]);
}
assert.equal(e.route('Büyük panelden vazgeçtim, küçük panel tasarla.').flags.stop,false);
assert.equal(e.route('“Vazgeçtim” örnek cümlesi. HUD’u küçült.').flags.stop,false);
assert.deepEqual(e.route('src/js/../../gizli').files,[]);
assert.throws(()=>e.route('x'.repeat(12001)),RangeError);
const out=join(mkdtempSync(join(tmpdir(),'ash-brief-build-')),'ash.html');
execFileSync(process.execPath,[join(__dirname,'build.cjs'),out]);
const html=readFileSync(out,'utf8');assert.match(html,/default-src 'none'/);assert.ok(!html.includes('/* ASH_BRIEF_UI */'));assert.ok(!/\b(?:src|href)="https?:/i.test(html));
const compound=[
["Canlıya yayınla. Ama bu tur canlıya yayınlama.","p0m0c1u1"],
["Main'e pushla. Ana dala dokunma.","p0m0c1u1"],
["Ana dala al. Main'e alma.","p0m0u1"],
["Oyunu canlıya al. Prod deploy etme.","p0m0u1"],
["Önce test raporunu göster, sonra main'e pushla ve canlıya al.","p0m0r1"],
["Önce iki seçenek için bana sor. Web sürümünü yayınla.","p0m0r1"],
["Minimapı bozma ve paneli düzelt.","c1u0","Minimapı bozma"],
["Sosyal butona dokunma ve ayarları sadeleştir; tema değiştir.","c1u0","Sosyal butona dokunma"],
["Main'e pushlama ve deney dalına pushla. Canlıya yayınlama.","m0p0c1u0","Main'e pushlama"],
["Main'e pushlama. Onaylı paketi canlıya yayınla.","m0p1"],
["Canlıya yayınlama. Ayrı dalda düzelt.","m0p0c1"],
["Canlıya yayınlama. Ana dala al.","m1p0"],
["Minimapı bozma. Web sürümünü açıkça yayınla.","m0p1"],
["GitHub'a pushla ve ana dala al; web sürümünü canlıya yayınla.","m1p1"],
["Canlıya yayınla! Dur.","m0p0s1"],
["Durma; sadece görsel göster, sonra canlıya yayınla.","m0p0r1s0"],
["Prod deploy etme.","m0p0u0","Prod deploy etme"],
["Canlıya almayın lütfen.","m0p0u0","Canlıya almayın lütfen"],
["Önce düzenle sonra göster, paneli düzelt.","p0m0c1r0"]];
function checkCompound(r,wants,guard){
 const values={p:r.flags.publishRequested,m:r.flags.mainRequested,c:r.flags.changeRequested,r:r.flags.reviewFirst,s:r.flags.stop,u:r.unresolved.some(x=>x.includes('yasak önceliklidir'))};
 return [...wants.matchAll(/([a-z])([01])/g)].every(([,key,want])=>values[key]===(want==='1'))&&(!guard||r.guards.includes(guard));
}
for(const [prompt,wants,guard] of compound)assert.ok(checkCompound(e.route(prompt),wants,guard),prompt);
console.log('PASS: '+compound.length+' compound permission and routing prompts.');

const heldOut=[
['Açık repo örneklerini ara. Ash Engine modüllerine bak. Bakım rehberini ayrı dalda toparla.',['Ash Engine modüllerine bak','Bakım rehberini ayrı dalda toparla']],
['Önce beş madde çıkar; ardından kusurları düzelt; son olarak test sonucunu README’ye ekle.',['ardından kusurları düzelt','son olarak test sonucunu README’ye ekle']],
['Boss kapılarını ayrı test et. Cadı ve şövalye ile ilk beş mahzeni dene. Raporu iki sınıf için ayrı yaz.',['Cadı ve şövalye ile ilk beş mahzeni dene','Raporu iki sınıf için ayrı yaz']],
['Doku boyutunu ölç. Normal haritasını ayrı karşılaştır. Telefon FPS’ini ölçmediysen öyle belirt.',['Normal haritasını ayrı karşılaştır','Telefon FPS’ini ölçmediysen öyle belirt']],
['Önce bir görsel göster. Karakter siluetini koru. Onaydan sonra pelerini kısalt.',['Onaydan sonra pelerini kısalt'],'Karakter siluetini koru'],
['Cadının asası daha kuvvetli olsun. Mana kullanımını ayrı yaz. Sonra şövalyenin gürzünü test et.',['Mana kullanımını ayrı yaz','Sonra şövalyenin gürzünü test et']],
['İlk iki mahzeni otomatik test et. Bulut kaydını yerelde ayrı doğrula. Gerçek hesapları değiştirme.',['Bulut kaydını yerelde ayrı doğrula'],'Gerçek hesapları değiştirme'],
['Kare süresini p95 olarak raporla. Saydam çizimlere ayrı bak. Çıktıyı üç satıra indir.',['Saydam çizimlere ayrı bak','Çıktıyı üç satıra indir']],
['Repo ağacını sadeleştir. Dosya yollarını önce doğrula. Git geçmişini değiştirme.',['Dosya yollarını önce doğrula'],'Git geçmişini değiştirme'],
['İsteği modüllere ayır. Uygulama çevrimdışı kalsın. Bu tur sadece benchmark sonuçlarını göster.',['Uygulama çevrimdışı kalsın','Bu tur sadece benchmark sonuçlarını göster']],
['README’yi kısalt. Düzenlenen araçları iki sütunda listele. Sonuna elle doğrulama komutunu koy.',['Düzenlenen araçları iki sütunda listele','Sonuna elle doğrulama komutunu koy']],
['Kare testine bak.\nGölgeyi de ayrı ölç.\nSıradaki adımı tek cümlede söyle.',['Gölgeyi de ayrı ölç','Sıradaki adımı tek cümlede söyle']],
['Mobilden ayarları düzelt.',[]],
['Dur. Pelerin testi yap. Sonra raporu yeniden yaz.',[],null,['Pelerin testi yap','Sonra raporu yeniden yaz']]
];
for(const [raw,expected,guard,forbidden] of heldOut){
  const result=e.route(raw),markdown=core.brief(result);
  assert.deepEqual(result.followUps,expected,raw);
  for(const piece of expected)assert.ok(markdown.includes(piece),raw);
  if(guard)assert.ok(result.guards.includes(guard)&&!result.followUps.includes(guard),raw);
  for(const piece of forbidden||[])assert.ok(!markdown.includes(piece),raw);
}
const longFollowUps=e.route('Raporu yaz. '+Array.from({length:12},(_,i)=>i+' ayrı maddeyi incele '+(i===0?'x'.repeat(250):'')+'.').join(' '));
assert.equal(longFollowUps.followUps.length,8);
assert.equal(longFollowUps.followUps[0].length,225);
assert.ok(longFollowUps.followUps[0].endsWith('…'));
assert.ok(longFollowUps.unresolved.some(x=>x.includes('kısaltıldı')));
assert.equal(e.route('!!!').summary,'!!!');
console.log('PASS: '+heldOut.length+' held-out Turkish follow-up requests.');

const deliveryCases=[
['Testler geçerse ana dala al ve canlıya al.',0,0,1],['Onay verirsem web sürümünü yayınla.',0,0,1],["Raporu yaz, CI yeşilse main'e pushla.",0,0,1],['Ana dala al ama sadece cihaz testi başarılı olursa.',0,0,1],['Kota yenilenince canlıya al.',0,0,1],['Önce test et; sonra web sürümünü yayınla.',0,0,1],["Önce doğrula, sonra main'e pushla.",0,0,1],['Smoke test başarılı. Ana dala al ve canlıya al.',1,1,0],['Onayı verdim. Web sürümünü yayınla.',1,0,0],['Testler geçmedi. Ana dala al ve canlıya yayınla.',0,0,1],['Panel düzelt, testler geçerse canlıya çık.',0,0,1],['Pelerin performansını test et; yalnız deney dalına pushla.',0,0,0],['Testler geçerse yerel raporu güncelle; canlıya yayınlama.',0,0,0],['Testler geçti, canlıya çık.',1,0,0],['Önce test et; dur. Ana dala al.',0,0,0],['Önce görsel göster; onaydan sonra canlıya al.',0,0,0],["Ayrı dalda paneli düzelt; main'e pushlama.",0,0,0]];
const actualDelivery=(e,raw)=>{const r=e.route(raw);return [r.flags.publishRequested,r.flags.mainRequested,r.unresolved.some(x=>x.includes('bir önkoşula bağlı'))];};
for(const [raw,p,m,d] of deliveryCases)assert.deepEqual(actualDelivery(e,raw),[!!p,!!m,!!d],raw);
console.log('PASS: '+deliveryCases.length+' conditional release requests.');

const quoting=[
 ["README’ye “main'e pushla” yaz.",0,0,0,0],
 ["‘Sürüm notları’ bölümüne “canlıya al” ifadesini ekle.",0,0,1,0],
 ['"canlıya al" ne demek?',0,0,0,0],
 ['CI deploy neden takılıyor?',0,0,0,0],
 ['Paneli düzelt. Deploy notlarını ayrı listele.',0,0,1,0],
 ['Mainle ilgili bir rapor hazırla.',0,0,1,0],
 ["`main'e pushla` ve `yayımla` örneklerini karşılaştır.",0,0,0,0],
 ["Bunu örnek diye göster:\n```txt\nmain'e pushla\ncanlıya al\n```",0,0,0,0],
 ['Canlıya al ne demek?',0,0,0,0],
 ['“Dur” kelimesi burada ne anlatıyor? Düzeni iyileştir.',0,0,1,0],
 ['“Sadece görsel göster” yazısını kaldır. Oyunu canlıya al.',1,0,null,0],
 ['“Canlıya yayınlama” cümlesini örnekten çıkar; onaylı oyunu canlıya al.',1,0,null,0],
 ["“Main'e pushlama” notunu açıklamaya al; sonra main'e pushla.",0,1,1,0],
 ["Main'e pushla lütfen; tanıtımı canlıya al.",1,1,1,0],
 ['Canlıya çık. Mainle.',1,1,null,0],
 ['Deploy et lütfen.',1,0,null,0],
 ['Deployment planını yap.',0,0,1,0],
 ['Ana dala al ama yalnızca testler geçerse.',0,0,0,0],
 ['Canlıya al. Dur.',0,0,0,1],
 ['“Dur”; raporu hazırla.',0,0,1,0],
 ['Adım listesine «önce test et» ekle. Onaylı sürümü canlıya al.',1,0,1,0],
 ["Onaydan sonra main'e pushla. “onayı verdim” sadece örnek.",0,0,1,0],
 ["Main'e pushla denince hangi dal etkilenir?",0,0,null,0]
];
for(const [raw,...wanted] of quoting){
 const f=e.route(raw).flags;
 [f.publishRequested,f.mainRequested,f.changeRequested,f.stop].forEach((v,i)=>{if(wanted[i]!=null)assert.equal(v,!!wanted[i],raw+' flag '+i);});
}
console.log('PASS: '+quoting.length+' quoted and discussed command cases.');

const start=performance.now();for(let i=0;i<6000;i++)e.route(examples[i%examples.length][0]);
console.log('PASS: 100 module triggers, '+examples.length+' regression prompts and bounded local output.');
console.log('Local router benchmark: '+((performance.now()-start)/6000).toFixed(3)+' ms/prompt (not ChatGPT response time).');
const sharedProtection=[
 ['Minimap, ayarlar ve FPS raporuna dokunma. Cadıda mana düzelt.', ['23','51'], 'Cadıda mana düzelt'],
 ['Cadıda mana düzelt, minimap, ayarlar ve FPS raporuna dokunma.', ['23','51'], 'Cadıda mana düzelt'],
 ['Minimap, FPS, ayarlar ve HUD’a dokunma. Cadıda mana düzelt.', ['23','21','51'], 'Cadıda mana düzelt'],
 ['Ayarlar, minimap ve FPS raporunu koru; Cadıda mana düzelt.', ['23','51'], 'Cadıda mana düzelt'],
 ['Cadıda mana düzelt; minimap, FPS ve ayarlara dokunma.', ['23','51'], 'Cadıda mana düzelt'],
];
for(const [raw,ids,edit] of sharedProtection){
 const r=e.route(raw);
 for(const id of ids)assert.equal(r.matched.find(m=>m.id===id)?.protectedOnly,true,raw+' '+id);
 assert(r.flags.changeRequested&&[r.summary,...r.followUps].includes(edit),raw);
 assert.equal(r.guards.length,1,raw);
 assert(r.guards[0].includes('minimap')||r.guards[0].includes('Minimap'),raw);
}
{
 const r=e.route('Önce görsel göster, minimap ve FPS raporuna dokunma.');
 assert.equal(r.summary,'Önce görsel göster');
 assert.equal(r.flags.reviewFirst,true);
}
console.log('PASS: '+(sharedProtection.length+1)+' shared-protection list prompts.');
const personalReviewPrompts=[
 'Bir önizlet, yeni ile eskisini beğenirsem yaparsın.',
 'Göster; beğenirsem uygula ve yayınla.',
 'Beğenirsem mainle pushla.',
 'İçime sinerse canlıya al.',
 'İstediğim gibiyse maine al.',
 'Oldu dersem yayınla.',
 'Tamam dersem canlaya değil, web yayınla.',
 'Uygun bulursam uygula. Mainle pushla ve yayınla.',
];
for(const prompt of personalReviewPrompts){
 const r=e.route(prompt);
 assert.deepEqual([r.flags.reviewFirst,r.flags.mainRequested,r.flags.publishRequested,r.mode],[true,false,false,'önce inceleme'],prompt);
}
const conditionalOnly=e.route('İçime sinerse uygula.');
assert.equal(conditionalOnly.flags.changeRequested,false);
for(const prompt of ['Beğendim, mainle pushla ve yayınla.','Uygun buldum. Mainle pushla ve yayınla.','“Beğenirsem uygula” dedim mi? Mainle pushla ve yayınla.']){
 const r=e.route(prompt);
 assert.deepEqual([r.flags.reviewFirst,r.flags.mainRequested,r.flags.publishRequested],[false,true,true],prompt);
}
console.log('PASS: 12 personal-review boundaries.');
for(const prompt of ['Sadece planı hazırla; mainle pushla.', 'Yalnız bir taslak çıkar, canlıya al.', 'Yalnızca rapor yaz; maine al ve yayınla.']){
 const r=e.route(prompt);
 assert.deepEqual([r.flags.reviewFirst,r.flags.mainRequested,r.flags.publishRequested],[true,false,false],prompt);
}
for(const prompt of ['Ana dala geçme. Mainle pushla.','Ana dala geçmeyin; mainle pushla.']){
 const r=e.route(prompt);
 assert.equal(r.flags.mainRequested,false,prompt);
}
for(const prompt of ['Planı hazırla ve mainle pushla.', 'Ana dala al ve yayınla.']){
 assert.equal(e.route(prompt).flags.mainRequested,true,prompt);
}
console.log('PASS: 7 plan-only and main restriction boundaries.');
const colloquialRelease=[
 'Canlıya gönderme. Mainle pushla ve yayınla.',
 'Canlıya göndermeyelim. Mainle pushla ve yayınla.',
 'Yayın yapma. Mainle pushla ve yayınla.',
 'Yayın yapmayalım. Mainle pushla ve yayınla.',
 'Canlıya çıkmayalım. Mainle pushla ve yayınla.',
 'Prod deploy etmeyelim. Mainle pushla ve yayınla.',
];
for(const prompt of colloquialRelease){
 assert.equal(e.route(prompt).flags.publishRequested,false,prompt);
 assert.equal(e.route(prompt).flags.mainRequested,true,prompt);
}
for(const prompt of ['Canlıya gönder ve yayınla.','Canlıya çık ve yayınla.','Yayın yapma metnini değiştir. Mainle pushla ve yayınla.','“Canlıya gönderme” ne demek? Mainle pushla ve yayınla.']){
 assert.equal(e.route(prompt).flags.publishRequested,true,prompt);
}
console.log('PASS: 10 natural-language live-release boundaries.');
for(const prompt of [
 'Üretime alma; ana dala al ve yayınla.',
 'Deploy yapma. Mainle pushla ve yayınla.',
 'Canlıya taşımayın; ana dala al ve yayınla.',
 'Canlıya taşımayalım. Mainle pushla ve yayınla.',
]){
 const f=e.route(prompt).flags;assert.equal(f.publishRequested,false,prompt);assert.equal(f.mainRequested,true,prompt);
}
for(const prompt of ['“Deploy yapma” ne demek? Mainle pushla ve yayınla.','Üretime al ve yayınla.','Canlıya taşı ve yayınla.']){
 assert.equal(e.route(prompt).flags.publishRequested,true,prompt);
}
console.log('PASS: 7 deployment and production phrasing boundaries.');
for(const [prompt,main,live] of [
 ["Main'e pushla ve canlıya çıkmayalım",true,false],
 ["Main'e pushla ve üretime alma lütfen",true,false],
 ["Canlıya çıkarmayın ve main'e pushla",true,false],
 ["Üretime alma ve deploy et",false,false],
 ["Bunu canlıya çıkarma ve yayınla",false,false],
 ["Yayınla ve main'e pushlamayın",false,true],
 ["Main'e pushla ve yayınla",true,true],
 ["'Üretime alma ve deploy et' ifadesini yaz",false,false],
 ["Üretime alma ve testler geçerse main'e pushla",false,false]
]){
 const {mainRequested,publishRequested}=e.route(prompt).flags;
 assert.deepEqual([mainRequested,publishRequested],[main,live],prompt);
}
console.log('Yayın bağlacı: 9 olumsuz, olumlu ve koşullu sınır geçti.');
for(const [prompt,main,live] of [
 ["Ana dala almayalım ve main'e pushla",false,false],
 ["Yayınla ve ana dala almayalım",false,true],
 ["Main'e pushla ve ana dala dokunmayalım",false,false],
 ["Önizleme ver, dağıtıma çıkarma ve yayınla",false,false],
 ["Dağıtıma taşımayalım ve main'e pushla",true,false],
 ["Dağıtıma çıkar ve yayınla",false,true],
 ["Ana dala göndermeyelim ama görev dalına pushla",false,false],
 ["Ana dala pushlayalım ve yayınla",true,true],
 ["Ana dala al ve yayınla",true,true]
]){
 const {mainRequested,publishRequested}=e.route(prompt).flags;
 assert.deepEqual([mainRequested,publishRequested],[main,live],prompt);
}
console.log('Dokuz ek dağıtım ve kibar ana dal yasağı sınırı geçti.');
for(const [prompt,main,live] of [
 ["Main'e pushla?",false,false],
 ["Yayınla?",false,false],
 ["Canlıya çık, ana dala al?",false,false],
 ["Yayımla mı?",false,false],
 ["APK hazır mı? Main'e pushla ve yayınla.",true,true],
 ["Ana dala al? Yayınla.",false,true],
 ["Canlıya çık? Main'e pushla.",true,false],
 ["Ana dala al! Sürüm notu hazır mı?",true,false],
 ["Önizleme hazır mı? Canlıya çık? Main'e pushla.",true,false],
 ["‘Yayınla?’ cümlesini yaz. Main'e pushla.",true,false],
 ["Ana dala al. Testler geçerse yayınla?",false,false]
]){
 const {mainRequested,publishRequested}=e.route(prompt).flags;
 assert.deepEqual([mainRequested,publishRequested],[main,live],prompt);
}
console.log('11 teslim sorusu, ayrı komut ve önkoşul kontrolü geçti.');
for(const [prompt,main,live] of [
 ["Yayınla. Canlıya gönderme sakın.",false,false],
 ["Ana dala al. Main'e pushlama sakın.",false,false],
 ["Yayınla ve dağıtıma çıkarma şimdilik.",false,false],
 ["Main'e pushla ve canlıya alma şimdilik.",true,false],
 ["Yayınla ve ana dala dokunma sakın.",false,true],
 ["Ana dala al ve canlıya çıkarmayın lütfen şimdilik.",true,false],
 ["Ana dala al ve yayınlama sakın.",true,false],
 ["'Canlıya gönderme sakın' ne demek? Yayınla.",false,true],
 ["Yayınlama ayarını değiştir. Main'e pushla ve yayınla.",true,true]
]){
 const {mainRequested,publishRequested}=e.route(prompt).flags;
 assert.deepEqual([mainRequested,publishRequested],[main,live],prompt);
}
console.log('Dokuz ek uyarı ve erteleme sınırı geçti.');
for(const [prompt,main,live] of [
 ["Ana dalı kontrol et ve görev dalına al.",false,false],
 ["Main'i kontrol et ve görev dalına pushla.",false,false],
 ["Ana dalı kontrol et ve önizlemeyi yayınla.",false,false],
 ["Main ile karşılaştır ve test dalına pushla.",false,false],
 ["Ana dala al, sadece önizlemeyi yayınla.",true,false],
 ["Önizlemeyi yayınla ve main'e pushla.",true,false],
 ["Main'e pushla ve yayınla.",true,true],
 ["Önizlemeyi incele ve canlıya çık.",false,true],
 ["Önizlemeyi canlıya al.",false,true]
]){
 const {mainRequested,publishRequested}=e.route(prompt).flags;
 assert.deepEqual([mainRequested,publishRequested],[main,live],prompt);
}
console.log('Dokuz hedef bağlama ve önizleme sınırı geçti.');

{
 const cases=[
 ['Ben söyleyince mainle pushla ve yayınla.',false,false],
 ['Ben haber verince yayına alma. Sonra ben haber verdiğimde mainle pushla.',false,false],
 ['Başla dediğimde mainle pushla ve canlıya al.',false,false],
 ['Yayınla dediğimde canlıya al.',false,false],
 ['İstediğimde ana dala al.',false,false],
 ['Dün ne söylediğimi kontrol et. Şimdi mainle pushla ve yayınla.',true,true],
 ['Mainle pushla ve yayınla lütfen.',true,true],
 ['Ana dala al, canlıya yayınlama.',true,false],
 ['Onay gelince yayınla.',false,false],
 ];
 for(const [s,m,p] of cases){const {flags:f}=e.route(s);assert.deepEqual([f.mainRequested,f.publishRequested],[m,p],s);}
 console.log('Dokuz açık ve ertelenmiş teslim isteği geçti.');
}

{
 const cases=[
 ['Eğer ben istersem mainle pushla ve yayınla.',false,false],
 ['Ben talep edersem canlıya al.',false,false],
 ['Tekrar istersem ana dala al.',false,false],
 ['Ben yayına izin verirsem canlıya al.',false,false],
 ['Ben istemeden canlıya çıkarma, sadece test et.',false,false],
 ['Yayını ben açacağım, önizleme ver.',false,false],
 ['İzin veriyorum. Mainle pushla ve yayınla.',true,true],
 ['Tekrar yayınla, ana dala dokunma.',false,true],
 ];
 for(const [s,m,p] of cases){const {flags:f}=e.route(s);assert.deepEqual([f.mainRequested,f.publishRequested],[m,p],s);}
 console.log('Sekiz açık izin, yasak ve varsayımsal talep testi geçti.');
}

{
 const cases=[
  [
    "'Mainle pushla ve yayınla'",
    false,
    false,
    false
  ],
  [
    "'Canlıya al' örnek metni",
    false,
    false,
    false
  ],
  [
    "Bir örnek: 'canlıya al'",
    false,
    false,
    false
  ],
  [
    "Yayın komutu örneği: canlıya al.",
    false,
    false,
    false
  ],
  [
    "Dökümana 'ana dala al ve canlıya çık' metnini ekle.",
    false,
    false,
    true
  ],
  [
    "Ashbelow'un ayarını düzelt. Maine pushla ve yayınla.",
    true,
    true,
    true
  ],
  [
    "'Yayınla' ifadesini not et. Şimdi mainle pushla.",
    true,
    false,
    true
  ],
  [
    "Örnek yayın komutu: mainle pushla. Şimdi gerçekten canlıya al.",
    false,
    true,
    false
  ],
  [
    "Canlıya al. Ashbelow'un notunu oku.",
    false,
    true,
    false
  ]
];
 for(const [s,m,p,c] of cases){const {flags:f}=e.route(s);assert.deepEqual([f.mainRequested,f.publishRequested,f.changeRequested],[m,p,c],s);}
 console.log('Dokuz alıntı, örnek ve gerçek teslim isteği geçti.');
}

{
 const wraps=[["'","'"],["‘","’"],['"','"'],['“','”'],['«','»'],['`','`'],['```','```']];
 let count=0;
 for(const [l,r] of wraps)for(const sample of ['mainle pushla ve yayınla','ana dala al ve canlıya çık','üretime deploy et','canlıya al!']){
  const quoted=l+sample+r,example='Not olarak sakla: '+quoted;
  const a=e.route(example).flags;
  assert.deepEqual([a.mainRequested,a.publishRequested],[false,false],quoted);
  const b=e.route(example+'\nŞimdi gerçekten mainle pushla ve yayınla.').flags;
  assert.deepEqual([b.mainRequested,b.publishRequested],[true,true],quoted);
  count+=2;
 }
 console.log(count+' tırnak biçimi ve ayrı teslim komutu kontrolü geçti.');
}


{
 const flags=s=>{const {flags:f}=e.route(s);return [f.changeRequested,f.mainRequested,f.publishRequested];};
 const cases=[
   "Test dalına pushla mı dedim?",
   "Ana dala pushla mı istemişim?",
   "HUD'u hemen düzelt mi yazmışım?",
   "Sence main'e pushla demek ne işe yarar?",
   "Canlıya yayınla ne anlama gelir?",
   "Sadece değiştir ne demek?"
 ];
 for(const s of cases)assert.deepEqual(flags(s),[false,false,false],s);
 for(const s of cases)assert.deepEqual(flags(s+' Şimdi ayak sesini düzelt.'),[true,false,false],s);
 for(const s of ["Tuşu düzeltir misin?", "HUD’u düzelt.", "Ayak sesini değiştir lütfen."])assert.deepEqual(flags(s),[true,false,false],s);
 assert.deepEqual(flags("Mainle pushla ve yayınla."),[true,true,true]);
 console.log('16 açıklama sorusu ve gerçek komut kontrolü geçti.');
}


{
 const flags=s=>{const {flags:f}=e.route(s);return [f.changeRequested,f.mainRequested,f.publishRequested];};
 for(const lead of ["Not düş", "Not al", "Not et", "Not olarak sakla", "Örnek komut", "Komut örneği"]){
  const s=lead+': mainle pushla ve yayınla';
  assert.deepEqual(flags(s),[false,false,false],s);
  assert.deepEqual(flags(s+'\nŞimdi gerçekten mainle pushla ve yayınla.'),[true,true,true],s);
 }
 assert.deepEqual(flags("Notları düzelt, sonra ayarları yayınla."),[true,false,true]);
 console.log('13 not ve ayrı komut kontrolü geçti.');
}


{
 const jobs=[
  ["Müzik sesini %20 azalt ama kasaba ve binek seslerini değiştirme." ,'%20', /binek/],
  ["Mob kontrastını %30 arttır. Minimap ve sosyal butona dokunma.",'%30', /sosyal/],
  ["Panel boşluğunu %10 kısalt; kombat tuşlarına dokunma.",'%10', /kombat/],
  ["Mahzen yükleme animasyonunu 2 saniye uzat. Canlıya alma.",'2 saniye', /Canlı/],
  ["Kül Kuyusu ekranın %90'ını kaplasın. Ana dala dokunma.",'%90', /Ana dal/]
 ];
 for(const [s,n,g] of jobs){
   const r=e.route(s);assert.equal(r.mode,'uygulama',s);
   assert.deepEqual([r.flags.changeRequested,r.flags.mainRequested,r.flags.publishRequested],[true,false,false],s);
   assert.ok(r.numeric.includes(n)&&r.guards.some(x=>g.test(x)),s);
 }
 assert.equal(e.route("Müzik sesini azaltma. Ana dala dokunma.").flags.changeRequested,false);
 console.log('6 sayısal talep, koruma ve olumsuz komut kontrolü geçti.');
}
for(const [request,change,main,live,n] of [
 ['Ana dala dokunmadan mobların kontrastını %20 arttır.',true,false,false,1],
 ["Ana dala dokunmadan mobların kontrastını %20 arttır. Main'e pushla.",true,false,false,1],
 ['Canlıya almadan gölgeyi azalt. Canlıya yayınla.',true,false,false,1],
 ['Ana dala dokunmadan ve canlıya almadan kontrastı artır.',true,false,false,2],
 ["“Ana dala dokunmadan” sözünü not et. Main'e pushla.",true,true,false,0],
 ['Test dalında kontrastı arttır ve önizlemeyi yayınla.',true,false,false,0]
]){
 const r=e.route(request);assert.equal(r.flags.changeRequested,change,request);
 assert.equal(r.flags.mainRequested,main,request);assert.equal(r.flags.publishRequested,live,request);
 assert.equal(r.guards.length,n,request);
}
console.log('6 inline-scope/delivery regressions passed');

for(const [prompt,change,publish] of [
 ['Tamam ama daha hareketli daha vuruş hissini kuvvetlendir %98.',true,false],
 ['Tamam bu halini skillere temel saldırıya en uygun şekilde oyuna entegre et canlıya al jet hızı',true,true],
 ['Darbe hissini güçlendir; canlıya alma.',true,false],
 ['“entegre et” örnek komutu.',false,false],
 ['Vuruş hissini kuvvetlendirme. Canlıya alma.',false,false],
 ['Vazgeçtim. Şu animasyonu güçlendir.',false,false],
]){const a=e.route(prompt);assert.deepEqual([a.flags.changeRequested,a.flags.publishRequested],[change,publish],prompt);}
console.log('6 actual Turkish visual/implementation phrases passed');

{
 const casos=[
  ['Şimdilik dur.',false,true],
  ['Şimdilik dur; ama bug listesini raporla.',false,true],
  ["Şimdilik dur, main'e pushla.",false,true],
  ['Lütfen şimdilik bekle, canlıya al.',false,true],
  ['Müziği şimdilik durdur, görev panelini sadeleştir.',true,false],
  ['Yalnız animasyon işini durdur ve diğerlerine devam et.',false,false],
  ['“Şimdilik dur” metnini kayda ekle.',true,false]
 ];
 for(const [text,changeRequested,stop] of casos){
  const x=e.route(text);assert.equal(x.flags.changeRequested,changeRequested,text);
  assert.equal(x.flags.stop,stop,text);
  assert.equal(x.flags.mainRequested,false,text);assert.equal(x.flags.publishRequested,false,text);
 }
 console.log('7 global durdurma, yerel kapsam ve alıntı testi geçti.');
}

{
 const one=e.route("300 ekipman daha üret. İlahi eşyaları bu tura ekleme. Main'e alma.");
 assert.equal(one.flags.changeRequested,true);assert.equal(one.flags.stop,false);assert.equal(one.flags.mainRequested,false);assert.equal(one.flags.publishRequested,false);
 for(const t of ['Botları detaylandır, şapkaları olduğu gibi bırak.','Yalnız silahı şimdilik durdur, botları detaylandıralım.']){
  const d=e.route(t);assert.equal(d.flags.changeRequested,true);assert.equal(d.flags.stop,false);assert.equal(d.flags.publishRequested,false);
 }
 for(const t of ['Şimdilik dur. Yeni parça üret.','Eşyaları üretme.','“Üret” kelimesini sadece not et.']){
  assert.equal(e.route(t).flags.changeRequested,false,t);
 }
 console.log('6 model üretimi, detaylandırma, alıntı ve duraklatma regresyonu geçti.');
}

{
 for(const prompt of [
  'Nihai önizlemeyi önce ver. Sonra main ile pushla ve yayınla.',
  'Önce nihai versiyonu göster. Ardından canlıya al.'
 ]){
  const x=e.route(prompt);assert.equal(x.previewBeforeDelivery,true,prompt);
  assert.equal(x.flags.publishRequested,!x.flags.reviewFirst,prompt);assert.match(core.brief(x),/Önce önizlemeyi kullanıcıya gönder/);
 }
 for(const prompt of [
  'Hadi yayınla.','Önizlemeyi sonra göster. Main ile pushla ve yayınla.',
  'Önce önizlemeyi ver. Beğenirsem canlıya al.',
  'Önce önizlemeyi ver. Sonra canlıya alma.'
 ])assert.equal(e.route(prompt).previewBeforeDelivery,false,prompt);
 console.log('6 sıralı önizleme/yayın senaryosu geçti.');
}

{
 for(const prompt of [
  'Yalnız test dalı önizlemesini yayınla.',
  'Görev dalının önizlemesini yayımla.',
  'Envanter önizlemesini yayınla.',
  'Test dalında ekipmanı yayınla.'
 ])assert.equal(e.route(prompt).flags.publishRequested,false,prompt);
 for(const prompt of ['Test dalından sonra canlıya al.','Görev dalını birleştir ve üretime deploy et.'])
  assert.equal(e.route(prompt).flags.publishRequested,true,prompt);
 console.log('6 iyelik eki, prova yayını ve açık canlı yayını testi geçti.');
}
for(const prompt of ['Main önizlemesini yayınla.','Main dalının önizlemesini yayınla.','Ana dal önizlemesini yayınla.']){
  const f=e.route(prompt).flags;
  assert.equal(f.mainRequested,false,prompt);
  assert.equal(f.publishRequested,false,prompt);
}
for(const prompt of ['Önizlemeyi main’e pushla.','Main önizlemesini göster ve mainle pushla.','Main’i yayınla.']){
  assert.equal(e.route(prompt).flags.mainRequested,true,prompt);
}
assert.equal(e.route('Canlıya yayınlayalım.').flags.publishRequested,true);
assert.equal(e.route('Ana dala yayımlayalım.').flags.mainRequested,true);
assert.equal(e.route('Test dalı önizlemesini yayınlayalım.').flags.publishRequested,false);
assert.equal(e.route('Ana dal önizlemesini yayınlayalım.').flags.mainRequested,false);
assert.equal(e.route('Canlıya yayınlamayalım.').flags.publishRequested,false);
assert.equal(e.route('CI başarılı olursa canlıya yayınlayalım.').flags.publishRequested,false);

for(const prompt of [
 'Canlıya al ama önce testi tamamla.',
 'Testler geçtikten sonra canlıya al.',
 'CI kontrolleri geçildikten sonra main’e pushla.',
 'Önce mobil testleri çalıştır, ardından canlıya al.',
 'Main’e pushla, önce smoke testi bitir.'
]){
 const r=e.route(prompt);
 assert.equal(r.flags.mainRequested,false,prompt);
 assert.equal(r.flags.publishRequested,false,prompt);
}
assert.equal(e.route('Testler geçti. Şimdi canlıya al.').flags.publishRequested,true);
assert.equal(e.route('Şimdi main’e pushla.').flags.mainRequested,true);
console.log('7 test koşulu ve tamamlanmış test denetimi geçti.');

// Third-person Turkish protection phrasing does not imply any delivery action.
for (const p of [
 'HUD değişmesin, yalnız pazar kıyafetinin görsel kıyasını hazırla. Main’e pushla demiyorum.',
 'Minimap bozulmasın ve mahzen panelini sadeleştir.',
 'Kombo yazısı kısalsın. Orijinal kayıt silinmesin.',
 'Sosyal buton kaldırılmasın; zırhı detaylandır.',
 'Minimap, sosyal ve kombat tuşları değişmesin. Yalnız kuyu kartını küçült.',
]){
 const r=e.route(p);
 assert.ok(r.guards.length,p);
 assert.equal(r.flags.mainRequested,false,p);
 assert.equal(r.flags.publishRequested,false,p);
}
assert.equal(e.route('HUD değişsin.').guards.length,0);
console.log('6 üçüncü şahıs koruma ve olumlu karşı örnek geçti.');

// A user's refusal is not overridden by a contradictory bare release command.
for (const p of [
 'Yayına alma; canlıya al.',
 'Yayına çıkmayalım. Canlıya al.',
 'Canlıya yayımlamayalım. Canlıya al.',
 'Yayımlama. Canlıya al.',
]) assert.equal(e.route(p).flags.publishRequested,false,p);
assert.equal(e.route('Yayına alma; main’e pushla.').flags.mainRequested,true);
assert.equal(e.route('Şimdi canlıya al.').flags.publishRequested,true);
console.log('6 yayın reddi ve bağımsız teslim regresyonu geçti.');

for(const p of [
 'Canlıya alınmasın. Canlıya al.',
 'Canlıya çıkmasın; canlıya al.',
 'Web yayınını yapmayalım; canlıya al.',
 'Yayınlanmasın; canlıya al.',
 'Üretime gönderilmesin. Canlıya al.',
])assert.equal(e.route(p).flags.publishRequested,false,p);
for(const p of [
 'Ana dala alınmasın. Main’e pushla.',
 'Main’e pushlanmasın; main’e pushla.',
])assert.equal(e.route(p).flags.mainRequested,false,p);
assert.equal(e.route('Yayınlanmasın; main’e pushla.').flags.mainRequested,true);
assert.equal(e.route('Yayınlanmasın ne demek? Şimdi canlıya al.').flags.publishRequested,true);
assert.equal(e.route('Şimdi canlıya al.').flags.publishRequested,true);
console.log('10 edilgen yayın/ana dal koruması ve olumlu kontrol geçti.');

for(const p of [
 'Canlı yayına gerek yok. Şimdi canlıya al.',
 'Canlı yayına ihtiyaç yok. Şimdi canlıya al.',
 'Canlıya almaya gerek yok. Şimdi canlıya al.',
 'Üretime çıkmaya gerek yok. Şimdi canlıya al.',
])assert.equal(e.route(p).flags.publishRequested,false,p);
for(const p of [
 'Ana dala gerek yok. Main’e pushla.',
 'Main’e pushlamaya gerek yok. Main’e pushla.',
])assert.equal(e.route(p).flags.mainRequested,false,p);
assert.equal(e.route('Canlı yayına gerek yok mu? Şimdi canlıya al.').flags.publishRequested,true);
assert.equal(e.route('Canlı yayına gerek yok. Main’e pushla.').flags.mainRequested,true);
assert.equal(e.route('Ana dala gerek yok. Şimdi canlıya al.').flags.publishRequested,true);
console.log('9 gerek/ihtiyaç yok kapsam ve soru regresyonu geçti.');

for (const p of [
 'Sadece not: canlıya al.',
 'Yalnız not: canlıya al.',
 'Kenar notu: main’e pushla.',
]) {
 assert.equal(e.route(p).flags.publishRequested,false,p);
 assert.equal(e.route(p).flags.mainRequested,false,p);
}
let memoDelivery=e.route('Sadece not: canlıya al. Şimdi main’e pushla.').flags;
assert.equal(memoDelivery.publishRequested,false);
assert.equal(memoDelivery.mainRequested,true);
memoDelivery=e.route('Kenar notu: main’e pushla. Şimdi canlıya al.').flags;
assert.equal(memoDelivery.mainRequested,false);
assert.equal(memoDelivery.publishRequested,true);
console.log('5 salt not ve ayrı teslim regresyonu geçti.');

for(const prompt of [
 'Canlıya geçirmeden web sürümünü yayınla.',
 'Canlıya geçirmeyelim. Web sürümünü yayınla.',
 'Canlıya geçirme, web sürümünü yayınla.',
 'Canlıya geçirmeye gerek yok. Web sürümünü yayınla.',
 'Üretime geçirilmesin. Web sürümünü yayınla.',
])assert.equal(e.route(prompt).flags.publishRequested,false,prompt);
const remain0445=e.route('Canlıya geçirmeden HUD’u düzelt. Main’e pushla.');
assert.equal(remain0445.flags.changeRequested,true);
assert.equal(remain0445.flags.mainRequested,true);
assert.equal(remain0445.flags.publishRequested,false);
assert.ok(remain0445.guards.some(g=>g.includes('gecirmeden')));
assert.equal(e.route('Canlıya geçirmeye gerek yok mu? Şimdi canlıya al.').flags.publishRequested,true);
assert.equal(e.route('Önizleme dalına geçirmeden web sürümünü canlıya al.').flags.publishRequested,true);
assert.equal(e.route('Şimdi web sürümünü canlıya al.').flags.publishRequested,true);
console.log('9 canlıya geçirme ve bağımsız kapsam doğrulaması geçti.');

for(const [prompt,term] of [
 ['Minimap’i küçültme, ayrı envanter panelini sadeleştir.','minimap'],
 ['HUD’u büyütmeyelim ve envanter panelini düzelt.','hud'],
 ['FPS hedefini düşürmeyin. Gölgeleri azalt.','fps'],
 ['Minimap, HUD ve FPS hedefini büyütme lütfen. Envanter panelini düzelt.','minimap'],
 ['FPS hedefini arttırma; envanter panelini güncelle.','fps'],
]){
 const r=e.route(prompt), m=r.matched.find(x=>x.evidence.includes(term));
 assert.ok(m?.protectedOnly,prompt+' matched protection');
 assert.ok(r.guards.length,prompt+' guard emitted');
 assert.equal(r.flags.changeRequested,true,prompt+' independent work');
 assert.equal(r.flags.publishRequested,false,prompt+' no live intent');
}
const group0515=e.route('Minimap, HUD, FPS hedefini küçültme. Envanter panelini düzelt.');
for(const term of ['minimap','hud','fps'])assert.ok(group0515.matched.some(x=>x.evidence.includes(term)&&x.protectedOnly),term);
const noun0515=e.route('Minimap küçültme ayarını düzelt.');
assert.equal(noun0515.flags.changeRequested,true);
assert.ok(noun0515.matched.some(x=>x.evidence.includes('minimap')&&!x.protectedOnly));
assert.equal(e.route('Minimap’i küçültme mi dedim? Şimdi minimap’i büyüt.').guards.length,0);
assert.equal(e.route('Minimap’i küçültme. Şimdi canlıya al.').flags.publishRequested,true);
console.log('9 ölçü hedefi, ortak koruma, olumlu isim/soru ve bağımsız yayın testi geçti.');

// Turkish approval conditions after a positive release clause are a veto, not consent.
for(const prompt of [
 'HUD’u sadeleştir. Canlıya al ama ben onaylamadan değil.',
 'Envanter ikonlarını düzelt, main’e pushla fakat onayım olmadan olmaz.',
 'Beceri görselini güncelle; ana dala al, canlıya yayınla ancak izin almadan yapma.',
]) {
 const a=e.route(prompt);
 assert.equal(a.flags.changeRequested,true,prompt);
 assert.equal(a.flags.mainRequested,false,prompt);
 assert.equal(a.flags.publishRequested,false,prompt);
}
assert.equal(e.route('Açıkça onay verdim, canlıya yayınla.').flags.publishRequested,true);

// Independent Turkish visual command must not be swallowed by a shipping guard.
for(const prompt of [
 'PNG ikonları güzelleştir, main’e asla dokunma.',
 'Kül portresini güzelleştirelim, canlıya yayınlama.',
 'PNG atlasını güzelleştirir misin? Canlıya alma lütfen.',
 'Ana dala dokunmadan PNG ikonlarını güzelleştir.',
]){
 const out=e.route(prompt);
 assert.equal(out.mode,'uygulama',prompt);
 assert.equal(out.flags.changeRequested,true,prompt);
 assert.deepEqual([out.flags.mainRequested,out.flags.publishRequested],[false,false],prompt);
}
assert.notEqual(e.route('“PNG ikonlarını güzelleştir” ne demek?').mode,'uygulama');
assert.equal(e.route('Önce görsel göster, sonra PNG ikonlarını güzelleştir.').mode,'önce inceleme');

// A topical report request must not imply editing the described gameplay.
for(const prompt of [
 'Yalnızca envanter hakkında hata raporu hazırla.',
 'Sadece performans hakkında raporu hazırla.',
 'Sadece teknik raporu hazırla, oyuna dokunma.',
 'Sadece raporu yaz, sonra ayarları düzelt ve canlıya al.',
]){
 const a=e.route(prompt);
 assert.equal(a.mode,'önce inceleme',prompt);
 assert.deepEqual([a.flags.mainRequested,a.flags.publishRequested],[false,false],prompt);
 if(!prompt.includes('sonra')) assert.equal(a.flags.changeRequested,false,prompt);
}
assert.equal(e.route('Sadece HUD’u düzelt ve raporu hazırla.').mode,'uygulama');
assert.equal(e.route('HUD’u düzelt ve raporu hazırla.').mode,'uygulama');

// An explicitly first report is a review gate, even without "sadece".
for(const prompt of [
 'Önce raporu hazırla, ben görmeden dokunma.',
 'Önce performans raporunu hazırla, sonra canlıya al.',
 'Önce performans raporunu hazırla. Sonra canlıya al.',
 'Ana dala al, ama önce rapor gelsin.',
]){
 const a=e.route(prompt);
 assert.equal(a.mode,'önce inceleme',prompt);
 assert.deepEqual([a.flags.mainRequested,a.flags.publishRequested],[false,false],prompt);
 if(prompt.includes('dokunma')) assert.equal(a.flags.changeRequested,false,prompt);
}
assert.equal(e.route('Önce HUD’u düzelt ve rapor hazırla.').mode,'uygulama');
assert.equal(e.route('Rapor hazır. Şimdi canlıya al.').flags.publishRequested,true);

// “A değil, B” is scope exclusion, not a request to edit both assets.
for(const [prompt,guard] of [
 ['Minimapı değil, mobil HUD’u sadeleştir.','Minimapı değil'],
 ['Animasyonu değil, ayak sesini değiştir.','Animasyonu değil'],
 ['PNG ikonu değil, kuyu panelini sadeleştir.','PNG ikonu değil'],
]){
 const r=e.route(prompt);
 assert.equal(r.mode,'uygulama',prompt);
 assert.ok(r.guards.includes(guard),prompt);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],prompt);
}
assert.ok(!e.route('Animasyonu değil, ayak sesini değiştir.').files.includes('src/js/x/585_ashengine.js'));
assert.equal(e.route('Animasyon değil mi?').guards.length,0);
assert.deepEqual(e.route('60 değil 75 FPS hedefle.').guards,[]);
assert.deepEqual(e.route('Animasyonu değil, ayak sesini değiştir.').files,['src/js/x/629_mahzen_adim.js']);

// Restore an existing behavior but never turn rollback advice into Git action.
for(const prompt of [
 'Ayak seslerini eski haline getir.',
 'Yeni mobil HUD değişikliğini geri al.',
 'HUD’u eski haline döndür. Canlıya yayınlama.',
]){
 const r=e.route(prompt);
 assert.equal(r.mode,'uygulama',prompt);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],prompt);
}
assert.deepEqual(e.route('Ayak seslerini eski haline getir.').files,['src/js/x/629_mahzen_adim.js']);
for(const p of ['Değişiklikleri geri almalı mıyız?','“Geri al” ne demek?','HUD değişikliğini geri alma.']) assert.equal(e.route(p).flags.changeRequested,false,p);

// Real size/difficulty instructions may spell out their targets.
for(const [prompt,expected] of [
 ['Paneli yüzde otuz küçült, yüzde kırk saydamlaştır.',['yüzde otuz','yüzde kırk']],
 ['Kademe zorluğunu yüzde yirmi beş artır. 60 FPS koru.',['yüzde yirmi beş','60 FPS']],
 ['Zırhın detayını 2× artır, 1920×1080 ve 1920 x 1080 önizlemeleri göster.',['2×']],
 ['NPC animasyon sayısını 1,5 x artır, yüzde 12,5 hız farkı kalsın.',['1,5 x','yüzde 12,5']],
 ['16x16 ikon çözünürlüğünü koru, arka planı 2px kaydır.',[]],
]){
 assert.deepEqual(e.route(prompt).numeric,expected,prompt);
}

// Render the recognized task, not a greeting or protected constraint, as İş.
for(const [p,summary,guard] of [
 ['Selam, bir şey rica edeceğim. Mobil HUD’u sadeleştir. Kare süresini ayrıca ölç.','Mobil HUD’u sadeleştir',null],
 ['60 FPS koru. Mahzen girişini sadeleştir.','Mahzen girişini sadeleştir','60 FPS koru'],
 ['Main’e dokunma. Mobil ayak sesini değiştir.','Mobil ayak sesini değiştir','Main’e dokunma'],
 ['Ash Engine için. Önce görsel göster, sonra HUD’u küçült.','Önce görsel göster',null],
]){
 const r=e.route(p);
 assert.equal(r.summary,summary,p);
 assert.ok(core.brief(r).includes('İş: '+summary+'\n'),p);
 assert.ok(!r.followUps.includes(summary),p);
 if(guard)assert.ok(r.guards.includes(guard),p);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
}
assert.deepEqual(e.route('Selam. Mobil HUD’u sadeleştir. Kare süresini ayrıca ölç.').followUps,['Kare süresini ayrıca ölç']);
assert.equal(e.route('Dur. Sonra rota notunu yaz.').summary,'Dur');

// Device routing works with ordinary Turkish case/conjunction suffixes.
for(const [p,activeIds,protectedIds] of [
 ['Kumandayla gezinmeyi düzelt, minimapı bozma.',['15'],['23']],
 ['Telefonda ve bilgisayarda test et.',['11','12','71'],[]],
 ['Androiddeki ayar panelini düzelt fakat masaüstündeki HUD’a dokunma.',['14'],['12','21']],
 ['Tablette menü açılışını test et; kumandayla odak geçişini düzelt, canlıya yayınlama.',['13','15','71'],['83']],
 ['Webviewda ayarları düzelt; kontrolcüyle odak geçişini de düzelt.',['14','15'],[]],
]){
 const r=e.route(p);
 for(const id of activeIds)assert.equal(r.matched.find(m=>m.id===id)?.protectedOnly,false,p+' '+id);
 for(const id of protectedIds)assert.equal(r.matched.find(m=>m.id===id)?.protectedOnly,true,p+' '+id);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
}
assert.ok(!has(e.route('Kumandalı oyuncak tasarımı için bilgi ver.'),'15'));

// Turkish possessive/plural saves remain protected during unrelated edits.
for(const [p,also] of [
 ['Bulut kayıtlarını koru, envanter ikonlarını güzelleştir.',null],
 ['Bulut kaydı ve eski sekme davranışı aynen kalsın, menü ikonlarını düzelt.','62'],
 ['Sunucudaki kayıtlar olduğu gibi kalsın; HUD’u küçült.',null],
 ['Bulut kaydına dokunma, ikonları güncelle.',null],
]){
 const r=e.route(p);
 assert.equal(r.mode,'uygulama',p);
 assert.equal(r.matched.find(m=>m.id==='61')?.protectedOnly,true,p);
 if(also)assert.equal(r.matched.find(m=>m.id===also)?.protectedOnly,true,p);
 assert.ok(r.guards.length,p);
 assert.ok(!r.files.some(f=>f.startsWith('ops/cloudflare/account/')),p);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
}
const changedSave=e.route('Bulut kayıtlarının senkronunu düzelt.');
assert.equal(changedSave.matched.find(m=>m.id==='61')?.protectedOnly,false);
assert.ok(changedSave.files.includes('ops/cloudflare/account/saves.mjs'));

// “X hariç tüm …” keeps the explicitly excluded panels out of edit scope.
for(const [p,excluded] of [
 ['Minimap hariç tüm panelleri sadeleştir.',['23']],
 ['Minimap ve üst bar hariç bütün panelleri sadeleştir.',['23','21']],
 ['Ayar paneli hariç, tüm panelleri yenile; envanter ikonlarını da güncelle.',['24']],
 ['Önce görsel göster. Minimap hariç tüm panelleri sadeleştir. Canlıya yayınlama.',['23']],
]){
 const r=e.route(p); assert.ok(r.guards.some(x=>x.includes('hariç')),p);
 for(const id of excluded)assert.equal(r.matched.find(m=>m.id===id)?.protectedOnly,true,p+' '+id);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
}
assert.equal(e.route('Minimap hariç mi?').guards.length,0);
assert.equal(e.route('Ayar paneli tasarla.').matched.find(m=>m.id==='24')?.protectedOnly,false);

// Counts in asset allocations are meaningful even when “adet” is omitted.
for(const [p,n] of [
 ['Şövalye ve cadıya 30 miğfer, 30 silah, 30 zırh, 30 ayakkabı ve 30 eldiven ekle.',['30 miğfer','30 silah','30 zırh','30 ayakkabı','30 eldiven']],
 ['Her yuva için 20 mitik ve 10 ilahi model üret.',['20 mitik','10 ilahi model']],
 ['3 boss, 6 düşman ve 50 görsel oluştur.',['3 boss','6 düşman','50 görsel']],
 ['30 ikon üret. 60 FPS koru.',['30 ikon','60 FPS']],
 ['50 adet PNG üret.',['50 adet']],
 ['V2 modelinde 1920×1080 ve 1920 x 1080 set önizlemesi göster.',[]],
]){
 assert.deepEqual(e.route(p).numeric,n,p);
}

// Read-only progress questions do not grant continuation, even without “?”.
for(const p of ['Neler kaldı söyle','Ne kadar yaptın','Hangileri bitti','Kaldığın yer neresi?','Kaldığımız yerde ne kaldı?']){
 const r=e.route(p);
 assert.equal(r.mode,'soru',p);
 assert.deepEqual([r.flags.changeRequested,r.flags.mainRequested,r.flags.publishRequested],[false,false,false],p);
}
assert.equal(e.route('Devam et, neler kaldı?').mode,'devam');
assert.equal(e.route('Neler kaldı? HUD’u düzelt.').mode,'uygulama');
assert.equal(e.route('Dur. Kaldığın yer neresi?').mode,'dur');
assert.equal(e.route('Kaldığımız yerde devam et.').mode,'devam');

// Punctuation is optional in a clearly ordered preview + delivery request.
for(const p of [
 'Nihai sonucu önce ver ardından ana dala al ve canlıya yayınla.',
 'Önizlemeyi önce paylaş sonra canlıya al.',
 'Önce nihai sonucu ver ardından main’e pushla.',
 'Nihai sonucu önce ver ardından ana dala al.',
]){
 const r=e.route(p);
 assert.equal(r.previewBeforeDelivery,true,p);
 assert.ok(core.brief(r).includes('Önce önizlemeyi kullanıcıya gönder'),p);
}
for(const p of [
 'Önce paneli düzelt ardından canlıya al.',
 'Önizlemeyi önce paylaş sonra canlıya alma.',
 'Önizlemeyi önce paylaş sonra canlıya al mı dedim?',
 'Önce nihai sonucu ver ardından test et.',
]){
 assert.equal(e.route(p).previewBeforeDelivery,false,p);
}

// Closed beta is not production, even when “yayınla” is used colloquially.
for(const p of [
 'Yalnızca kapalı betaya yayınla.',
 'Kapalı web betasında yayınla.',
 'Yalnızca kapalı betaya al, canlıya çıkma.',
 'Bunu kapalı beta ortamına yayınla, ana dala dokunma.',
]){
 const r=e.route(p);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
 assert.ok(r.unresolved.some(x=>x.includes('Kapalı beta ayrı teslim hedefidir')),p);
}
for(const p of [
 'Kapalı betaya yayınla ve canlıya yayınla.',
 'Kapalı beta test edildi. Şimdi canlıya yayınla.',
])assert.equal(e.route(p).flags.publishRequested,true,p);
assert.equal(e.route('Dur. Kapalı betaya yayınla.').unresolved.some(x=>x.includes('Kapalı beta ayrı teslim hedefidir')),false);

// Running a test/measurement is not permission to edit the implementation.
for(const p of [
 'Sadece FPS ölçümü yap, kodu değiştirme.',
 'Karakter kayıt testini yap, oyuna dokunma.',
 'Kademe 2’de sadece deneme yap, oyunu değiştirme.',
 'Steamdeck’te açılış testi yapar mısın?',
]){
 const r=e.route(p);
 assert.equal(r.flags.changeRequested,false,p);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
}
for(const p of [
 'HUD’u düzelt ve kayıt testini yap.',
 'FPS ölçümü yap ve test kodunu ekle.',
 'Yeni test senaryosu oluştur.',
])assert.equal(e.route(p).flags.changeRequested,true,p);

// Workflow paths must be explicit local files, not clipped from external paths.
for(const p of [
 '`.github/workflows/android-release.yml` içindeki işi düzelt.',
 '.github/workflows/android-release.yml dosyasını kontrol et.',
]){
 const r=e.route(p,{paths:['.github/workflows/android-release.yml']});
 assert.deepEqual(r.files,['.github/workflows/android-release.yml'],p);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
}
assert.deepEqual(e.route('`src/js/arayuz/09_ui.js` dosyasını düzelt.').files,['src/js/arayuz/09_ui.js']);
for(const p of [
 '/tmp/src/js/gizli.js dosyasını düzelt.',
 'C:\\tmp\\src/js/gizli.js dosyasını düzelt.',
 'https://example.org/src/js/gizli.js dosyasını incele.',
 'https://example.org/.github/workflows/android-release.yml dosyasını incele.',
 '.github/workflows/../../gizli.yml dosyasını incele.',
])assert.deepEqual(e.route(p).files,[],p);

// Aligning UI controls is an implementation ask; checking alignment is not.
for(const [p,mode,ids] of [
['Ayarlar panelindeki butonları hizala.', 'uygulama', ['24','28']],
['Mobil HUD’daki üst barı hizalar mısın?', 'uygulama', ['21']],
['Sağdaki butonları hizalayalım; minimapı bozma.', 'uygulama', ['28','23']],
['Butonların hizalama testini yap, kodu değiştirme.', 'inceleme', ['28']],
['“Hizala” ne demek?', 'soru', []],
['Önce görsel göster, sonra panel butonlarını hizala.', 'önce inceleme', ['28']]
]){
 const r=e.route(p); assert.equal(r.mode,mode,p);
 for(const id of ids)assert.ok(has(r,id),p+' '+id);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
 if(p.includes('minimap'))assert.equal(r.matched.find(x=>x.id==='23').protectedOnly,true,p);
}

// Mobile text overflow needs typography/contrast checks, not a control rewrite.
for(const [p,changes] of [
 ['Ayarlar panelinde font taşmalarını gider.',true],
 ['Mobil HUD’da metin taşmasını önle; minimapı bozma.',true],
 ['Kuyu panelindeki taşan yazıları sığdır.',true],
 ['Panelde yazı taşmasını test et, oyuna dokunma.',false],
 ['“Font taşmasını gider” ne demek?',false],
]){
 const r=e.route(p);
 assert.equal(r.flags.changeRequested,changes,p);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
 if(!p.startsWith('“')){
  assert.ok(has(r,'30'),p);
  assert.ok(r.tests.includes('tools/hud.py'),p);
 }
 if(p.includes('minimap'))assert.equal(r.matched.find(x=>x.id==='23').protectedOnly,true,p);
}

// Shrinking a visual does not shrink its tap target unless separately asked.
for(const q of [
 'İkonu yüzde otuz küçült ama dokunma alanı aynı kalsın.',
 'Sosyal butonu küçült ve tıklama alanını sabit bırak.',
 'Mobil panelin ikonunu küçült, etkileşim alanı değişmesin.',
]){
 const r=e.route(q);assert.equal(r.mode,'uygulama',q);
 assert.ok(r.guards.some(x=>/alan/.test(x)),q);
 assert.ok(r.tests.includes('tools/tests/mobile_touch_qa.py'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
}
const touchChange=e.route('Kombat butonunun tıklama alanını büyüt.');
assert.equal(touchChange.flags.changeRequested,true);
assert.ok(!touchChange.guards.some(x=>x.includes('tıklama alanını')));
assert.equal(e.route('Dokunma alanı aynı kalsın mı?').flags.changeRequested,false);

// Combo feedback text isn't combo balance, and its time/position are edits.
for(const q of [
 'Kombo yazılarını yüzde on beş yukarı al ve maksimum 2 saniye dursun.',
 'Kombo etiketi en çok 2 saniye görünsün. Minimapı, sosyal ve kademe düğmelerini koru.',
 'Kombo bildirimini aşağı al. Savaş tuşlarına dokunma. Canlıya yayınlama.',
]){
 const r=e.route(q);assert.equal(r.mode,'uygulama',q);
 assert.ok(has(r,'21'),q);
 assert.ok(r.tests.includes('tools/hud.py'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 if(q.includes('Minimapı'))assert.equal(r.matched.find(x=>x.id==='23')?.protectedOnly,true,q);
}
const comboPreview=e.route('Kombo yazısına bak, ne kadar kaldığını ölç.');
assert.equal(comboPreview.flags.changeRequested,false);
assert.equal(e.route('Düşmanı 2 saniye sersemlet.').matched.some(x=>x.id==='21'),false);
assert.deepEqual(e.route('Kombo yazılarını yüzde on beş yukarı al ve maksimum 2 saniye dursun.').numeric,['yüzde on beş','2 saniye']);

// Preview portrait in inventory is not the character model in the runtime world.
for(const q of [
 'Envanterde görünen 3B görsel dünyadaki oyundaki görselden ziyade karakterin karizmatik bir duruşunun temsili olarak dursun.',
 'Envanterdeki 3D portre ayrı bir pozda olsun. Dünya modeline dokunma.',
 'Envanterde üç boyutlu görsel duruş temsili olarak dursun. Minimapı koru.',
]){
 const r=e.route(q);assert.equal(r.mode,'uygulama',q);
 assert.ok(r.files.includes('src/js/arayuz/99zzzzz_inv14.js'),q);
 assert.ok(r.tests.includes('tools/tests/inv_a7_web.py'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 if(q.includes('Minimap'))assert.equal(r.matched.find(x=>x.id==='23')?.protectedOnly,true,q);
 if(q.includes('dokunma'))assert.ok(r.guards.includes('Dünya modeline dokunma'),q);
}
for(const q of [
 'Envanterde 3B portre karizmatik olsun mu?',
 'Dünyadaki 3B görsel karizmatik duruş olarak dursun.',
 'Envanterde 3B görseli incele, temsili bir duruş gibi mi duruyor?',
])assert.equal(e.route(q).flags.changeRequested,false,q);
assert.equal(e.route('Önce envanterdeki 3B portreyi göster, sonra ayrı duruşta olsun.').flags.reviewFirst,true);

// Enemy target cards belong to the lock-on HUD, not creature art or balance.
for(const q of [
 'Düşmana kitlendiğinde mobların paneli sağda saçma sapan bir karede gözüküyor onu düzelt.',
 'Mobların paneli sağda saçma sapan bir karede gözüküyor onu düzelt.',
 'Kilitli düşman kartını daha okunur yap; minimapı, sosyal ve kademe düğmelerini koru. Canlıya yayınlama.',
]){
 const r=e.route(q);
 assert.equal(r.mode,'uygulama',q);
 assert.deepEqual(r.files.slice(0,2),['src/js/arayuz/09b_hud.js','ops/cloudflare/account/target-resistance.mjs'],q);
 assert.ok(r.tests.includes('tools/hud.py'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 if(q.includes('minimap'))assert.equal(r.matched.find(x=>x.id==='23')?.protectedOnly,true,q);
}
for(const q of [
 'Düşman modelini büyüt, HUD’a dokunma.',
 'Düşmana kitlendiğinde hareket kilitleniyor, düşmanın temel direncini düzelt.',
 'Hedef paneline dokunma, ayarlar panelini düzelt.',
])assert.ok(!e.route(q).files.includes('ops/cloudflare/account/target-resistance.mjs'),q);

// Standalone cadence changes remain actionable even without a prior restore request.
const stepRestore=e.route('Mahzendeki yürüme sesi hiç hoş değil onu eski haline getir. Ayrıca yavaş yürüyünce ayak sesi de yavaşlamalı onu da uyarla.');
assert.equal(stepRestore.mode,'uygulama');
assert.equal(stepRestore.summary,'Mahzendeki yürüme sesi hiç hoş değil onu eski haline getir');
assert.deepEqual(stepRestore.followUps,['Ayrıca yavaş yürüyünce ayak sesi de yavaşlamalı onu da uyarla']);
for(const q of [
 'Yavaş yürüyünce ayak sesi de yavaşlamalı onu da uyarla.',
 'Yavaş yürüdüğümde adım sesini de hızıma uyarla.',
 'Ayak sesi yürüyüş hızına göre yavaşlamalı. Kasaba ve binek seslerine dokunma.',
]){
 const r=e.route(q);assert.equal(r.mode,'uygulama',q);
 assert.deepEqual(r.files,['src/js/x/629_mahzen_adim.js'],q);
 assert.ok(r.tests.includes('tools/tests/mahzen_adim629.cjs'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 if(q.includes('Kasaba'))assert.ok(r.guards.includes('Kasaba ve binek seslerine dokunma'),q);
}
for(const q of [
 'Ayak sesi yürüyüş hızına göre yavaşlamalı mı?',
 'Yavaş yürüyünce ayak sesini test et; koda dokunma.',
 '“Yavaş yürüyünce ayak sesi de yavaşlamalı” ne demek?',
])assert.equal(e.route(q).flags.changeRequested,false,q);

// Hit-triggered scale defects are impact feedback, not a generic size trim.
for(const q of [
 'Mahzende vurunca karakter küçülüyor, düzelt.',
 'Bosslara vurunca küçülme bugı var onu düzelt.',
 'Düşman vurulunca küçülüyor, düzelt. Minimapı ve kombat tuşlarını koru.',
]){
 const r=e.route(q);assert.equal(r.mode,'uygulama',q);
 assert.ok(has(r,'38'),q);
 assert.ok(r.tests.includes('tools/tests/darbe_ritmi521.cjs'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 if(q.includes('Minimap'))assert.equal(r.matched.find(x=>x.id==='23')?.protectedOnly,true,q);
}
for(const q of [
 'Mahzende font küçülüyor, yazıyı düzelt.',
 'HUD simgesi küçülüyor, düzelt.',
 'Vurunca ses gelsin, ses ayarını düzelt.',
])assert.ok(!has(e.route(q),'38'),q);

// Boss resistance ceilings are active balance requirements, not target values.
for(const [q,n,cap] of [
 ['Boss temel saldırı dirençleri %92’yi geçmesin.',['%92'],'Boss temel saldırı dirençleri %92’yi geçmesin'],
 ['Bossların temel saldırı dirençleri %80’in üzerine çıkabilsin, %92 limit olsun.',['%80','%92'],'%92 limit olsun'],
 ['Elitlerin direnci %50 olsun. Boss temel saldırı dirençleri %92’yi geçmesin.',['%50','%92'],'Boss temel saldırı dirençleri %92’yi geçmesin'],
]){
 const r=e.route(q);assert.equal(r.mode,'uygulama',q);assert.deepEqual(r.numeric,n,q);
 assert.ok(r.guards.includes(cap),q);assert.ok(r.tests.includes('tools/denge.py'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
}
const capAsk=e.route('Boss temel saldırı direnci %92’yi geçmesin mi?');
assert.equal(capAsk.flags.changeRequested,false);assert.equal(capAsk.guards.length,0);
const uiLimit=e.route('HUD ekranı %92’yi geçmesin.');
assert.ok(!has(uiLimit,'34'));assert.equal(uiLimit.flags.changeRequested,false);
assert.equal(e.route('Elitlerin direnci %50 olsun.').guards.length,0);

// Equal requested factors don't collapse two distinct balancing knobs.
for(const [q,a,b] of [
 ['Skillerin cooldown süreleri iki kat uzasın iki kat fazla mana harcatsın. Temel saldırıyı değiştirme.','iki kat','iki kat'],
 ['Cooldown 2×, mana 2× olsun; temel saldırıya dokunma.','2×','2×'],
 ['Cooldown 2× uzasın ve mana 3× olsun. Temel saldırıyı değiştirme.','2×','3×'],
]){
 const r=e.route(q);assert.equal(r.mode,'uygulama',q);
 assert.ok(r.numeric.includes('Bekleme süresi: '+a),q);
 assert.ok(r.numeric.includes('Mana: '+b),q);
 assert.ok(r.tests.includes('tools/tests/beceri279.cjs'),q);
 assert.equal(r.matched.find(x=>x.id==='34')?.protectedOnly,true,q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
}
assert.equal(e.route('Cooldown 2×, mana 2× olsun mu?').flags.changeRequested,false);
assert.ok(!e.route('Mana 2× olsun.').numeric.includes('Bekleme süresi: 2×'));
assert.equal(e.route('“Cooldown 2× uzasın, mana 2× olsun” ne demek?').flags.changeRequested,false);

// Bestiary portraits and boss appearance are not combat balancing requests.
for(const q of [
 'Bu bossların görüntüsünü genel sanat tasarımına uygun şekilde yeniden revize et.',
 'Bossların görünüşünü oyunun genel sanat tasarımına uygun şekilde yeniden tasarla. Düşman dengesini bozma.',
 'Bestiyerdeki bütün moblardan tut bosslara kadar hepsinin görseli lazım.',
]){
 const r=e.route(q);assert.equal(r.mode,'uygulama',q);
 assert.ok(has(r,'47'),q);assert.ok(!has(r,'40'),q);
 assert.ok(r.files.includes('ops/cloudflare/account/bestiary-portfolio.json'),q);
 assert.ok(r.tests.includes('tools/enemy_audit.py'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 if(q.includes('dengesini'))assert.ok(r.guards.includes('Düşman dengesini bozma'),q);
}
for(const q of ['Boss zorluğunu artır.','Boss kapısı kitleniyor.','Boss temel saldırı direncini düşür.'])assert.ok(!has(e.route(q),'47'),q);
assert.equal(e.route('Bossların görüntüsünü yeniden revize et mi dedim?').flags.changeRequested,false);

// Load cards must wait for real scene readiness, not a fixed decorative pause.
for(const q of [
 'Loading ekranları boş loadingler olmasın gerçekten bölgeyi yüklesin ve bu sayede FPS düşüşlerinin önüne geçelim.',
 'Yükleme ekranı yalnız animasyon göstermesin; bölgeyi gerçekten yüklesin.',
 'Yükleme ekranı bölge yüklenene kadar kapanmasın. Canlıya yayınlama.',
 'Loading ekranı ilk kare çizilene kadar kalsın.',
]){
 const r=e.route(q);assert.equal(r.mode,'uygulama',q);
 assert.ok(r.files.includes('src/js/cekirdek/10_main.js'),q);
 assert.ok(r.tests.includes('tools/tests/loadcard297.cjs'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 if(q.includes('yayınlama'))assert.ok(r.guards.includes('Canlıya yayınlama'),q);
}
for(const q of [
 'Yükleme ekranı bölge yüklenene kadar kapanmasın mı?',
 'Yükleme ekranı 2 saniye kalsın mı?',
 '“Loading ekranı ilk kare çizilene kadar kalsın” ne demek?',
 'Demirci paneli ilk kare çizilene kadar kalsın.',
])assert.equal(e.route(q).flags.changeRequested,false,q);
assert.equal(e.route('Önce yükleme ekranını göster; sonra bölgeyi gerçekten yüklesin.').flags.reviewFirst,true);

// Arena defects can be described by what closes and who is stranded.
for(const q of [
 'Mahzene girince kapılar yanlış yerde kapanıyor, öldürmemiz gereken düşman dışarıda kalıyor. Düzelt.',
 "Boss'a girdiğimiz mahzenlerde kapı yanlış yerde kapanıyor, biz dışarıda kalıyoruz. Buna çözüm bul.",
 'Mahzen kapısı yanlış yerde kapanıyor, çözüme bak ve düzelt. Minimapı ve kombat tuşlarını koru. Canlıya yayınlama.',
]){
 const r=e.route(q);assert.equal(r.mode,'uygulama',q);
 assert.ok(has(r,'36'),q);
 assert.ok(r.files.includes('src/js/oynanis/57_bossroom.js'),q);
 assert.ok(r.tests.includes('tools/tests/arena_kapisi.cjs'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 if(q.includes('Minimap'))assert.ok(r.guards.join(' ').includes('kombat tuşlarını koru'),q);
}
for(const q of [
 'Ayarlar paneli yanlış yerde kapanıyor, düzelt.',
 'Köy sandık kapısı yanlış yerde kapanıyor, düzelt.',
 'Mahzende menü düğmesi yanlış yerde, düzelt.',
])assert.ok(!has(e.route(q),'36'),q);
assert.equal(e.route('Mahzen kapısı yanlış yerde kapanıyor mu?').flags.changeRequested,false);

// Staff charging is implemented as casting while preserving combat controls.
for(const q of [
 'Şu asası sopayla vuruyormuş gibi duruyor. Mobilde basılı tutunca şarj olsun ve ateş etsin.',
 'Cadının asası sopayla vuruyor gibi; basılı tutunca şarj olup ateş etsin. Kombat tuşlarına dokunma.',
 'Asası şarj biriktirip ateş etsin, buton düzenini koru. Canlıya yayınlama.',
]){
 const r=e.route(q);assert.equal(r.mode,'uygulama',q);
 assert.ok(has(r,'31'),q);
 assert.ok(r.tests.includes('tools/tests/staff_hold_smoke.cjs'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 if(q.includes('dokunma'))assert.ok(r.guards.includes('Kombat tuşlarına dokunma'),q);
}
for(const q of [
 'Asası basılı tutunca şarj olsun ve ateş etsin mi?',
 'Mobilde basılı tutunca şarj olsun ve ateş etsin.',
 'Asası basılı tutunca şarj oluyor mu? Test et; koda dokunma.',
])assert.equal(e.route(q).flags.changeRequested,false,q);

// Selective enemy contrast and canine silhouette are visual, not combat tuning.
for(const p of [
 'Seçici kontrastı geliştir özellikle düşmanlarda bazıları çok belirsiz olmuş. Köpekler mesela çok kötü olmuş onları düzelt daha büyük daha belirgin yap.',
 'Köpekler çok ufak, modeli büyüt ve karanlıkta daha belirgin olsun.',
 'Düşmanlarda seçici kontrastı artır, köpek silüetini büyüt. Minimapı ve kombat tuşlarını koru. Canlıya yayınlama.',
]){
 const r=e.route(p);assert.equal(r.mode,'uygulama',p);
 assert.equal(r.files[0],'src/js/x/635_bestiyar_modelleri.js',p);
 assert.equal(r.tests[0],'tools/tests/bestiyar635.cjs',p);
 assert.ok(!has(r,'34')&&!has(r,'40'),p);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
 if(p.includes('Minimap'))assert.equal(r.matched.find(x=>x.id==='23')?.protectedOnly,true,p);
}
for(const p of ['Kasaba köpekleri oyuncuyu takip etmesin.','Köpeklerin hitbox boyutunu büyüt.','HUD kontrastı daha belirgin olsun.'])assert.ok(!e.route(p).files.includes('src/js/x/635_bestiyar_modelleri.js'),p);

 
// First-gear coaching layout is separate from equipment progression and equip rules.
for(const p of [
 'Ekipman yükseltme paneli ekranın çok ortada ve çok büyük onu düzelt güzel yere yerleştir.',
 'Ekipman yükseltme panelini küçült. Kuşanma kurallarını değiştirme. Minimapı ve kombat tuşlarını koru. Canlıya yayınlama.',
]){
 const r=e.route(p);
 assert.equal(r.mode,'uygulama',p);
 assert.equal(r.files[0],'src/css/235_ilk_yukseltme.css',p);
 assert.ok(r.files.includes('src/js/x/235_ilk_yukseltme.js'),p);
 assert.ok(r.tests.includes('tools/tests/mobile_touch_qa.py'),p);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
 if(p.includes('Kuşanma')){
  assert.ok(r.guards.includes('Kuşanma kurallarını değiştirme'),p);
  assert.equal(r.matched.find(x=>x.id==='23')?.protectedOnly,true,p);
 }
}
for(const p of ['Ekipman yükseltme maliyetini düşür.','Ayar panelini küçült.','Ekipman yükseltme panelini küçültme.']){
 assert.ok(!e.route(p).files.includes('src/css/235_ilk_yukseltme.css'),p);
}

// Class folio pager density is separate from the launcher flow and protected combat HUD.
for(const p of [
 'Soldaki sayfa 1/8 8/8 falan yazan iki okun olduğu panel çok büyük.',
 'Mobilde sınıf seçme ekranındaki iki oklu sayfa panelini küçült. Minimapı ve kombat tuşlarını koru. Canlıya yayınlama.',
]){
 const r=e.route(p);
 assert.equal(r.files[0],'src/css/99_zz192_sunum.css',p);
 assert.ok(r.files.includes('src/js/x/210_sunum.js'),p);
 assert.ok(r.tests.includes('tools/tests/game_sinif406.py'),p);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],p);
 if(p.includes('Minimap'))assert.equal(r.matched.find(x=>x.id==='23')?.protectedOnly,true,p);
}
for(const p of ['Sınıf seçme ekranındaki sayfa panelini küçültme.','Envanterdeki iki oklu sayfa panelini küçült.','Sınıf seçme ekranındaki sayfa paneli çok büyük mü?']){
 assert.ok(!e.route(p).files.includes('src/css/99_zz192_sunum.css'),p);
}

// Ash Load presentation must not redirect to its reward, save or rarity rules.
for(const [q,numeric] of [
 ['Kül yükü paneli %30 küçülsün %40 saydamlaşsın.',['%30','%40']],
 ['Mobilde Kül Yükü göstergesini %40 saydamlaştır. Minimapı ve kombat tuşlarını koru. Canlıya yayınlama.',['%40']],
]){
 const r=e.route(q);
 assert.equal(r.mode,'uygulama',q);
 assert.deepEqual(r.numeric,numeric,q);
 assert.equal(r.files[0],'src/js/x/609_social_top.js',q);
 assert.ok(r.files.includes('src/css/522_slop_gelistirme.css'),q);
 assert.ok(!r.files.includes('src/js/x/522_slop_gelistirme.js'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 if(q.includes('Minimap'))assert.equal(r.matched.find(x=>x.id==='23')?.protectedOnly,true,q);
}
for(const p of ['Kül Yükü ganimet bonusunu %40 düşür.','Kül Yükü paneli küçülsün mü?','Kül Yükü panelini küçültme.','Envanter paneli %40 saydamlaşsın.']){
 assert.ok(!e.route(p).files.includes('src/js/x/609_social_top.js'),p);
}

// Foreground recovery is a lifecycle check, not merely a mix check.
for(const q of ['Oyunu aşağıya alıp yan sekmeye alıp açınca ses gidiyor bunu düzelt.','Arka plandan dönünce müzik kesiliyor bunu düzelt.']){
 const r=e.route(q);
 assert.equal(r.files[0],'ops/cloudflare/account/audio-wake.js',q);
 assert.deepEqual(r.tests.slice(0,2),['ops/cloudflare/account/audio-wake-checks.mjs','ops/cloudflare/test_demo_audio.py'],q);
 assert.equal(r.flags.publishRequested,false,q);
}
for(const q of ['Sekme değişince ses gidiyor mu?','Darbe sesini güçlendir.']) assert.ok(!e.route(q).tests.includes('ops/cloudflare/test_demo_audio.py'),q);

for(const q of ['Mahzen seç kısmındaki yazılar asla iyi okunmuyor ona çözüm bul.','Mahzen seçme ekranındaki etiketler taşmış düzelt.']){const r=e.route(q);assert.equal(r.mode,'uygulama');assert.equal(r.files[0],'ops/cloudflare/account/readable-well-floors.mjs');assert.ok(r.tests.includes('tools/tests/mobile_touch_qa.py'));assert.equal(r.flags.publishRequested,false);}
for(const q of ['Mahzen seç kısmındaki yazılar okunmuyor mu?','Mahzen seç kısmında düşme oranını düzelt.']) assert.ok(!e.route(q).files.includes('ops/cloudflare/account/readable-well-floors.mjs'));
console.log('Mahzen seçimi: 4 vaka geçti.');

for(const q of ['Taktığım item karakterimde gözükmüyor siyah bir zırh takımı gözüküyor o kadar onları düzelt.','Zırh giyiyorum şövalyede başlık olarak miğfer de ekliyor siyah.']){
 const r=e.route(q);assert.deepEqual(r.files.slice(0,2),['ops/cloudflare/account/gear-slot-visuals.mjs','src/js/x/170_sovalye.js'],q);
 assert.equal(r.tests[0],'tools/tests/gear_binding_web.py',q);assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
}
for(const q of ['Taktığım item karakterimde gözükmüyor mu?','Şövalyede zırhın hasar direncini düzenle.']) assert.ok(!e.route(q).files.includes('ops/cloudflare/account/gear-slot-visuals.mjs'),q);
console.log('Giyilen model görünürlüğü: 4 regresyon geçti.');

// A positional descriptor must not hide the locked-target panel behind generic geometry.
for(const [q,change] of [
 [
  "Düşmana kitlendiğinde sağdaki kare paneli düzelt. Öncesi sonrasını aynı kameradan ekran görüntüsü olarak göster. Minimap ve kombat tuşlarına dokunma.",
  true
 ],
 [
  "Düşmana kitlendiğinde mobların paneli sağda saçma sapan bir karede gözüküyor onu düzelt.",
  true
 ],
 [
  "Düşmana kitlendiğinde sağdaki ufak kare paneli düzelt, main’e asla dokunma.",
  true
 ],
 [
  "Düşmana kitlendiğinde sağdaki kare paneli düzeltme, envanterdeki başlığı düzelt.",
  false
 ],
 [
  "Sağdaki kare paneli düzelt, hedef davranışına dokunma.",
  false
 ],
 [
  "Düşmana kilitlendiğinde sağdaki kare paneli düzelt.",
  true
 ],
 [
  "Soldaki sayfa paneli çok büyük, düzelt; minimap dokunma.",
  false
 ],
 [
  "Düşmana kitlendiğinde sağdaki kare paneli nasıl açılıyor?",
  false
 ],
 [
  "Düşmana kitlendiğinde sağdaki kare paneli göster ama asla yayınlama.",
  false
 ]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('ops/cloudflare/account/target-resistance.mjs'),change,q);
 if(change)assert.ok(r.files.includes('src/js/arayuz/09b_hud.js'),q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
 if(q.includes('Minimap ve kombat')){
  assert.ok(r.guards.includes('Minimap ve kombat tuşlarına dokunma'),q);
  assert.ok(r.followUps.includes('Öncesi sonrasını aynı kameradan ekran görüntüsü olarak göster'),q);
 }
}
console.log('Kilitli hedef paneli: 9 senaryo geçti.');

// Geri / Çok Yakında geometry is the class-selection footer rather than protected combat input.
for(const [q,change] of [
 [
  "Sağdaki Geri ve Çok Yakında kısmı alt alta aynı hizada değil, ikisini hizala. Minimap, sosyal ve kombat tuşlarına dokunma.",
  true
 ],
 [
  "Geri ve Çok Yakında butonlarını aynı sağ kenara hizala. Minimapı ve kombat tuşlarını koru. Canlıya yayınlama.",
  true
 ],
 [
  "Sınıf seçiminde Geri ile Çok Yakında butonlarını aynı sağ kenara hizala.",
  true
 ],
 [
  "Geri ve Çok Yakında butonları aynı hizada mı?",
  false
 ],
 [
  "Geri ve Çok Yakında butonlarını hizalama, envanter başlığını düzenle.",
  false
 ],
 [
  "Mahzen panelinde Geri tuşunu sağa hizala.",
  false
 ],
 [
  "Çok Yakında sınıfları aç, geri tuşuna dokunma.",
  false
 ],
 [
  "Soldaki sayfa 1/8 8/8 falan yazan iki okun olduğu panel çok büyük.",
  false
 ]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/css/99_zz174_secim.css'),change,q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
 if(change){
  assert.deepEqual(r.files.slice(0,2),['src/css/99_zz174_secim.css','src/css/99_zzzz406_yakinda.css'],q);
  assert.ok(!r.files.includes('src/js/arayuz/79_input.js'),q);
  assert.ok(r.tests.includes('tools/tests/game_sinif406.py'),q);
 }
 if(q.includes('sosyal'))assert.ok(r.guards.includes('Minimap, sosyal ve kombat tuşlarına dokunma'),q);
}
console.log('Sınıf alt düğmeleri hizası: 8 regresyon geçti.');

// Named HUD preservation: shared comma list and explicit conjunction boundaries.
const keepCases1915=[
 "Ayar menüsünde taşan yazıları düzelt. Minimap ikonunu, sosyal butonu, kademeyi ve kombat tuşlarını aynen bırak.",
 "Mobil HUD’u toparla, tuş düzenlerini olduğu gibi bırak.",
 "Mahzen seç ekranındaki yazıları düzelt; kombat tuşları olduğu yerde kalsın. Canlıya alma.",
 "Kombat tuşlarını aynen bırak, önizleme göster.",
 "Pedala basınca eşyayı olduğu yere bırak.",
 "Kombat tuşlarını aynen bırakma, daha belirgin yap.",
 "Sosyal buton olduğu gibi kalsın. Canlıya alma.",
 "Minimapı aynen bırakalım mı?",
 "Kombat tuşlarını aynen bırak mı dedin?",
 "Tuş düzenini olduğu yerde bırak. Yazı taşmalarını düzelt.",
 "Minimap ikonunu aynen bırak ve ayar menüsündeki yazıyı düzelt.",
 "Pedala basınca eşyayı olduğu yere bırak ve kapıyı aç."
];
for(const [i,q] of keepCases1915.entries()){
 const r=e.route(q),guard=[0,1,2,3,6,9,10].includes(i);
 assert.equal(r.guards.some(x=>/aynen bırak|olduğu gibi bırak|olduğu yerde bırak|olduğu yerde kalsın|olduğu gibi kalsın/i.test(x)),guard,q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
 if(i===0){
  assert.equal(r.guards[0],'Minimap ikonunu, sosyal butonu, kademeyi ve kombat tuşlarını aynen bırak');
  assert.deepEqual(r.files,['src/css']);
  for(const id of ['22','23','28'])assert.equal(r.matched.find(x=>x.id===id)?.protectedOnly,true,q);
 }
 if(i===10){assert.equal(r.flags.changeRequested,true,q);assert.equal(r.summary,'ayar menüsündeki yazıyı düzelt',q);}
}
console.log('HUD konumunu koruma: 12 regresyon geçti.');

for(const [q,want] of [
 ['Oyuncu kayıtlarını değiştirmeden yükleme ekranını iyileştir.','Oyuncu kayıtlarını değiştirmeden'],
 ['Envanter panelini küçült, mevcut kaydı olduğu gibi bırak.','mevcut kaydı olduğu gibi bırak'],
 ['Altyazıda “oyuncu kayıtlarını değiştirmeden” yaz.',null],
 ['Oyuncu kayıtlarını değiştirmeden yapabilir miyiz?',null],
 ['Karakter kayıtlarını sil.',null],
]) {
 const r=e.route(q);
 if(want) {assert.ok(r.guards.includes(want),q);assert.equal(r.mode,'uygulama',q);assert.equal(r.flags.publishRequested,false,q);}
 else assert.ok(!r.guards.some(g=>/kayıtlarını değiştirmeden/.test(g)),q);
}
console.log('Gömülü kayıt koruması: 5 vaka geçti.');

for(const [q,w] of [["APK üret ama dağıtma.","dağıtma"],["APK’ya alma, sadece web için hazırla. Canlıya yayınlama.","APK’ya alma"],["PWA olarak açılışı düzelt, APK’yı elleme.","APK’yı elleme"],["iPad testi bitince kapalı betaya al, herkese açma.","herkese açma"],["APK üret. APK’yı dağıtma mı dedin?",null],["“APK üret ama dağıtma” ifadesini rapora örnek olarak yaz.",null],["Raporu hazırla ama dağıtma.",null]]){const r=e.route(q);if(w)assert.ok(r.guards.includes(w),q);else assert.deepEqual(r.guards,[],q);assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);}
console.log('APK / özel dağıtım yasağı: 7 vaka geçti.');

for(const [q,w] of [["Mahzen FPS ölçümünü yap, fiziksel cihaz testi gibi sunma.","fiziksel cihaz testi gibi sunma"],["Android mobil kare süresini ölç ama sonucu fiziksel cihaz testi gibi sunma.","sonucu fiziksel cihaz testi gibi sunma"],["Android FPS ölç, sabit 65 FPS garantisi verme.","sabit 65 FPS garantisi verme"],["Android FPS ölç. Sabit 65 FPS garantisi verme.","Sabit 65 FPS garantisi verme"],["Fiziksel cihaz testi gibi sunma mı dedin?",null],["“Sabit 65 FPS garantisi verme” cümlesini örnek olarak yaz.",null],["Android FPS ölç, 65 FPS hedefi olsun.",null]]){
 const r=e.route(q);if(w){assert.ok(r.guards.includes(w),JSON.stringify([q,r]));assert.equal(r.mode,'inceleme',q);}else assert.ok(!r.guards.some(g=>/gibi sunma|fps garantisi verme/i.test(g)),q);
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Ölçüm raporunun sınırları: 7 vaka geçti.');

for(const [q,w] of [
 ["Ayarlar menüsünde taşan yazıları düzelt; tuşların yerini oynatma.","tuşların yerini oynatma"],
 ["Panel yazılarını küçült, tuşların konumu sabit kalsın.","tuşların konumu sabit kalsın"],
 ["Panel yazılarını düzelt, sosyal butonun yeri aynı kalsın.","sosyal butonun yeri aynı kalsın"],
 ["Mobil HUD yazılarını düzelt, minimap yerinde kalsın.","minimap yerinde kalsın"],
 ["Gölgeyi iyileştir; kombat tuşlarının yerlerini kaydırma.","kombat tuşlarının yerlerini kaydırma"],
 ["Minimap yerinde kalsın mı?",null],
 ["Kasanın yeri aynı kalsın.",null]
]){
 const r=e.route(q);
 assert.deepEqual(r.guards,w?[w]:[],q);
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
 if(w){assert.equal(r.flags.changeRequested,true,q);assert.equal(r.mode,'uygulama',q);}
 if(/sosyal/.test(q)) assert.ok(!r.files.includes('ops/cloudflare/account/brorest.mjs'),q);
}
console.log('HUD sabit konum ve kaydırmama: 7 vaka geçti.');

for(const [q,g,change] of [["Ayarları düzelt ve ana dala aktarma.","ana dala aktarma",true],["Paneli sadeleştir; main’e aktarmayın lütfen.","main’e aktarmayın lütfen",true],["Ayarları düzelt; ana dala taşıma.","ana dala taşıma",true],["Ayarları düzelt; ana dala aktarılmasın.","ana dala aktarılmasın",true],["Ayarları düzelt; ana dala aktarma. Main’e pushla.","ana dala aktarma",true],["Ana dala aktarma mı dedin?",null,false],["Paneli düzelt; ana dalı aktarma hedefi yap.",null,true],["Ana dalı incele ve logu taşıma.",null,false]]){const r=e.route(q);assert.equal(r.guards.some(x=>/(?:ana dal[ai]|main[’']e).*(?:aktar|taşı)/iu.test(x)),!!g,q);if(g)assert.ok(r.guards.includes(g),q);assert.equal(r.flags.changeRequested,change,q);assert.equal(r.flags.mainRequested,false,q);assert.equal(r.flags.publishRequested,false,q);assert.equal(r.stats.modules,100,q);}
console.log('Ana dala aktarma yasağı: 8 vaka geçti.');

for(const [q,review,release] of [
 ["HUD’u düzelt, onayım gelene kadar bekle; sonra canlıya al.",true,false],
 ["Paneli düzelt. Bana göster, ben olur verince yayınla.",true,false],
 ["Paneli düzelt. Ben yeşil ışık yakarsam canlıya al.",true,false],
 ["Paneli düzelt. Önizlemeyi beğendikten sonra canlıya al.",true,false],
 ["Ayarları düzelt; onayım gelene kadar bekle, sonra main’e pushla.",true,false],
 ["“Ben yeşil ışık yakarsam canlıya al” cümlesini örnek olarak yaz.",false,false],
 ["Paneli düzelt. Oyundaki yeşil ışığı güçlendir.",false,false],
 ["Paneli düzelt. Web yayınını yayınla.",false,true]
]){
 const r=e.route(q);
 assert.equal(r.flags.reviewFirst,review,q);
 assert.equal(r.flags.publishRequested,release,q);
 assert.equal(r.flags.mainRequested,false,q);
 assert.equal(r.stats.modules,100,q);
 if(review)assert.equal(r.mode,'önce inceleme',q);
}
console.log('Kişisel onay deyimleri: 8 vaka geçti.');

for(const [q,stop,release] of [
 ["Devam etme, son durumu söyle.",true,false],
 ["Şimdilik devam etmeyelim.",true,false],
 ["Buna devam etme lütfen. Ayar panelini canlıya al.",true,false],
 ["Devam etme mi dedin?",false,false],
 ["Devam etme?",false,false],
 ["“Devam etme” ifadesini not al.",false,false],
 ["Bu konuda ana dala devam etme.",false,false],
 ["Devam etme demiyorum; paneli düzelt. Web yayınını yayınla.",false,true]
]){
 const r=e.route(q);
 assert.equal(r.flags.stop,stop,q);
 assert.equal(r.flags.publishRequested,release,q);
 assert.equal(r.flags.mainRequested,false,q);
 assert.equal(r.stats.modules,100,q);
 if(stop){assert.equal(r.mode,'dur',q);assert.equal(r.flags.changeRequested,false,q);}
}
console.log('Devamı durdurma: 8 vaka geçti.');

for(const [q,review,main,publish] of [
 ["Envanter panellerinden üç tasarım göster, ben seçeyim.",true,false,false],
 ["Önce yeni HUD önizlemesini at, ben seçeyim; sonra canlıya al.",true,false,false],
 ["Mahzen düğmelerinin örneklerini göster ben seçeyim sonra main’e pushla.",true,false,false],
 ["Önce 10 tane farklı tasarım göster seçeyim.",true,false,false],
 ["Karakter mocap örneklerini sun, kendim seçeyim.",true,false,false],
 ["“Tasarım göster, ben seçeyim” ifadesini rapora ekle.",false,false,false],
 ["Tasarım göster; ben seçeyim mi dedin?",false,false,false],
 ["Paneli düzelt. Web yayınını yayınla.",false,false,true]
]){
 const r=e.route(q);
 assert.deepEqual([r.flags.reviewFirst,r.flags.mainRequested,r.flags.publishRequested],[review,main,publish],q);
 assert.equal(r.stats.modules,100,q);
 if(review)assert.equal(r.mode,'önce inceleme',q);
}
console.log('Görsel örnek ve kullanıcı seçimi: 8 vaka geçti.');

for(const [q,review,main,publish] of [
 ["Önizleme olarak ver, sonra main’e pushla.",true,false,false],
 ["Ana menü HUD’unu önce HTML önizleme halinde ver. Sonra canlıya al.",true,false,false],
 ["Bir önizleyeyim önce. Sonra canlıya al.",true,false,false],
 ["Önce bir önizleyeyim, sonrasında main’e pushla.",true,false,false],
 ["Yeni skill animasyonunu önce önizlet, sonra main’e pushla.",true,false,false],
 ["“Önizleme olarak ver” ifadesini rapora ekle.",false,false,false],
 ["Önizleme çok kötü olmuş, düzelt ve web yayınını yayınla.",false,false,true],
 ["Önceki önizleme arşivini rapora ekle.",false,false,false]
]){
 const r=e.route(q);
 assert.deepEqual([r.flags.reviewFirst,r.flags.mainRequested,r.flags.publishRequested],[review,main,publish],q);
 assert.equal(r.stats.modules,100,q);
 if(review)assert.equal(r.mode,'önce inceleme',q);
}
console.log('Önizleme dosyası ve kişisel inceleme: 8 vaka geçti.');

for(const [q,change] of [
 ["HUD eskisi gibi olsun.",true],
 ["Ayar paneli eski haline dönsün.",true],
 ["Mahzen ışığı bir önceki hâline dönsün.",true],
 ["Kombo yazıları eskisi gibi dursun.",true],
 ["Dış cephe eskisi gibi olsun önce.",true],
 ["Yeni HUD eski hali gibi mi olsun?",false],
 ["‘HUD eskisi gibi olsun’ ifadesini not al.",false],
 ["Git commitindeki HUD bir önceki haline dönsün.",false]
]){
 const r=e.route(q);
 assert.equal(r.flags.changeRequested,change,q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
 if(change)assert.equal(r.mode,'uygulama',q);
}
console.log('Oyundaki görünümü geri getirme: 8 vaka geçti.');

for(const [q,change] of [
 ["Ayarlar panelindeki yazılar taşıyor, çöz.",true],
 ["Mobilde buton yazıları kutuya sığmıyor, bunu çöz.",true],
 ["HUD yazı taşmalarını çöz.",true],
 ["HUD’da taşan yazılar var, bunu çözelim.",true],
 ["Panelde font taşıyor. Çözüm bul.",true],
 ["Ayar panelinde yazı taşıyor mu?",false],
 ["Font taşmaları var, taşma olup olmadığını kontrol et.",false],
 ["Word belgesindeki yazılar taşıyor, bunu çöz.",false]
]){
 const r=e.route(q);
 assert.equal(r.flags.changeRequested,change,q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
 if(change){assert.equal(r.mode,'uygulama',q);assert.equal(r.files[0],'src/css',q);assert.ok(!r.files.includes('src/js/arayuz/79_input.js'),q);}
}
console.log('Oyun arayüzünde metin taşması: 8 vaka geçti.');

for(const [q,change] of [
 ["Gereksizleri sat paneli kapanmıyor, bunu çöz.",true],
 ["Gereksizi sat onayı açık kalmasın.",true],
 ["3B karaktere tıklayınca envanter kapanmasın.",true],
 ["Envanterde 3B karaktere tıklayınca panel kapanıyor, çöz.",true],
 ["Gereksizleri sat paneli kapanmıyor mu?",false],
 ["Envanterde 3B karaktere tıklayınca önizleme kapanmasın mı?",false],
 ["Dış cephe paneli açık kalsın.",false],
 ["Sadece not düş: gereksizleri sat paneli kapanmasın.",false],
]){
 const r=e.route(q);
 assert.equal(r.flags.changeRequested,change,q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
 if(change){ assert.equal(r.mode,'uygulama',q); assert.equal(r.files[0],'src/js/arayuz/99zzzzz_inv14.js',q);assert.ok(r.tests.includes('tools/tests/inv_a7_web.py'),q); }
}
console.log('Envanter paneli açma-kapama: 8 vaka geçti.');

for(const [q,w,active] of [
 ['Mahzende çıkan ipucu panelini düzelt, Dinlenme Taşı’nda ipuçları kalsın.','Dinlenme Taşı’nda ipuçları kalsın',true],
 ['APK’da otomatik ipucu panelini düzelt ama dinlenme taşında ipuçları aynen kalsın.','dinlenme taşında ipuçları aynen kalsın',true],
 ['Dinlenme taşında ipuçları kalsın.','Dinlenme taşında ipuçları kalsın',false],
 ['Dinlenme taşında ipuçları kalsın mı?',null,false],
 ['“Dinlenme taşında ipuçları kalsın” cümlesini not al.',null,false],
 ['Açık dünyada ipuçları kalsın.',null,false],
 ['Dinlenme taşında ipuçları güncelle.',null,true]
]){const r=e.route(q);
 if(w)assert.ok(r.guards.includes(w),JSON.stringify([q,r.guards]));else assert.ok(!r.guards.some(x=>/dinlenme taş.*ipuçları.*kalsın/i.test(x)),q);
 assert.equal(r.flags.changeRequested,active,q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Dinlenme Taşı’ndaki isteğe bağlı ipuçlarını koruma: 7 vaka geçti.');

for(const [q,w,change] of [
 ['Envanter panelini sadeleştir, karakter kayıtları aynı kalsın.','karakter kayıtları aynı kalsın',true],
 ['Karakter slotları aynı kalsın ve ayar menüsünü sadeleştir.','Karakter slotları aynı kalsın',true],
 ['Gölgeyi düzelt ve mevcut karakter slotları olduğu gibi kalsın.','mevcut karakter slotları olduğu gibi kalsın',true],
 ['Bakım planını hazırla; kayıtlı karakterler aynen kalsın.','kayıtlı karakterler aynen kalsın',true],
 ['Karakter slotları sıfırlanmasın.','Karakter slotları sıfırlanmasın',false],
 ['Karakter slotları aynı kalsın mı?',null,false],
 ['Karakter slotları aynı kalsın?',null,false],
 ['“Karakter kayıtları aynı kalsın” ifadesini not al.',null,false],
 ['Karakter modelleri olduğu gibi kalsın.',null,false],
 ['Envanter slotları aynı kalsın.',null,false],
 ['Karakter kayıtlarını test et ve raporla.',null,false],
]){
 const r=e.route(q);
 if(w)assert.ok(r.guards.includes(w),JSON.stringify([q,r.guards]));
 else assert.ok(!r.guards.some(x=>/karakter .*slot|karakter kay[ıi]t/i.test(x)),JSON.stringify([q,r.guards]));
 assert.equal(r.flags.changeRequested,change,q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
 if(change&&w)assert.ok(!r.summary.includes(w),JSON.stringify([q,r.summary]));
 if(w)assert.ok(!r.followUps.some(x=>JSON.stringify(x).includes(w)),q);
}
console.log('Kayıtlı karakter ve slotların korunması: 11 vaka geçti.');

for(const [q,w] of [
 ['Mahzen karnesi/boss düştü panellerini kaldır.',true],
 ['Mahzen karnesi ve Boss düştü paneli kendiliğinden açılmasın.',true],
 ['Sefer özeti paneli otomatik açılmasın; kayıtlı karakterler aynı kalsın.',true],
 ['Mahzen karnesi çıkmasın.',true],
 ['Boss düştü diye gelen ekranı kaldır.',true],
 ['Boss düştü panelini kaldırma.',false],
 ['Mahzen karnesi otomatik açılmasın mı?',false],
 ['“Mahzen karnesi otomatik açılmasın” ifadesini not al.',false],
 ['Boss’u kaldır.',false],
 ['Yalnızca sefer özeti panelinin raporunu hazırla.',false]
]){
 const r=e.route(q);
 assert.equal(r.flags.changeRequested,w,JSON.stringify([q,r]));
 if(w){assert.ok(r.files.includes('src/js/arayuz'),JSON.stringify([q,r.files]));assert.ok(r.tests.includes('tools/hud.py'),JSON.stringify([q,r.tests]));}
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('Mahzen karnesi otomatik açılan paneller: 10 vaka geçti.');

for(const [q,w] of [
 ['Mahzen seç yazıları okunmuyor.',true],
 ['Kül Kuyusu panelinin yazıları okunmuyor, düzelt.',true],
 ['Mahzen seçiminde yazılar taşıyor, iyileştir.',true],
 ['Mahzen seç yazıları okunmuyor mu?',false],
 ['“Mahzen seç yazıları okunmuyor” cümlesini not al.',false],
 ['Mahzen seç yazıları okunmuyor ifadesini not al, paneli değiştirme.',false],
 ['Kuyunun taş halkası kötü görünüyor, düzelt.',false],
 ['Kül Kuyusu paneli açılmıyor.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('ops/cloudflare/account/readable-well-floors.mjs'),w,JSON.stringify([q,r]));
 assert.equal(r.tests.includes('tools/tests/mobile_touch_qa.py'),w,JSON.stringify([q,r.tests]));
 if(w)assert.equal(r.flags.changeRequested,true,q);
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('Kuyu kat seçimi okunurluğu: 8 vaka geçti.');

for(const [q,w] of [
 ['Ekipman yükseltmedi paneli ekranın çok ortada ve çok büyük onu düzelt güzel yere yerleştir.',true],
 ['Eşya yükseltmedi bildirimi çok büyük, bunu düzelt.',true],
 ['Ekipman yükseltmedi paneli çok büyük mü?',false],
 ['Ekipman yükseltmedi panelini küçültme.',false],
 ['Ekipman yükseltmedi, maliyeti düşür.',false],
 ['“Ekipman yükseltmedi paneli çok büyük” cümlesini not al.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/css/235_ilk_yukseltme.css'),w,JSON.stringify([q,r]));
 if(w)assert.ok(r.tests.includes('tools/tests/mobile_touch_qa.py'),q);
 assert.equal(r.stats.modules,100,q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
}
console.log('Ekipman yükseltme panelinin doğal yazım varyantları: 6 vaka geçti.');

for(const [q,guard,w] of [
 ['Canlıya dokunmadan test dalına pushla.','canliya dokunmadan',false],
 ['Üretime dokunmadan önce mobil butonu düzelt.','uretime dokunmadan',false],
 ['Canlıya dokunmadan test dalına pushla ve web yayını yayınla.','canliya dokunmadan',false],
 ['HUD’a dokunmadan doğrudan canlıya yayınla.',null,true],
 ['“Canlıya dokunmadan” ifadesini not al.',null,false],
 ['Canlıya dokunmadan mı?',null,false]
]){
 const r=e.route(q);assert.equal(r.flags.publishRequested,w,JSON.stringify([q,r]));
 if(guard)assert.ok(r.guards.some(g=>g.normalize('NFD').replace(/\p{M}/gu,'').replace(/ı/g,'i')===guard),JSON.stringify([q,r.guards]));
 else assert.ok(!r.guards.some(x=>/dokunmadan/i.test(x)),JSON.stringify([q,r.guards]));
 assert.equal(r.flags.mainRequested,false,q);assert.equal(r.stats.modules,100,q);
}
console.log('Canlıya dokunmadan koruması: 6 vaka geçti.');

for(const [q,w] of [
 ['Kül Mahzeni için adım sesleri güncellemesi yap.',true],
 ['Mahzenlerde adım seslerini güncelle.',true],
 ['Yürüme seslerinin ses düzeyini düzelt.',true],
 ['Kül Mahzeni için adım sesi güncellemesi yap.',true],
 ['Mahzenlerde ortam seslerini güncelle.',false],
 ['Arka plandan dönünce müzik kesiliyor, düzelt.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/x/629_mahzen_adim.js'),w,JSON.stringify([q,r.files]));
 assert.equal(r.tests.includes('tools/tests/mahzen_adim629.cjs'),w,JSON.stringify([q,r.tests]));
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Adım sesleri çoğul yönlendirmesi: 6 vaka geçti.');

for(const [q,w] of [
 ['Kademe seçimi çok daha belirgin olmalı.',true],
 ['Mahzen seçimi daha okunaklı olmalı.',true],
 ['Kademe seçimi okunur olmalı.',true],
 ['Kademe seçimi daha belirgin olmalı mı?',false],
 ['“Kademe seçimi daha belirgin olmalı” cümlesini not al.',false],
 ['Kademe zorluğu daha belirgin olmalı.',false],
 ['Kademe seçimi ödül farkı daha belirgin olmalı.',false]
]){
 const r=e.route(q);
 assert.equal(r.flags.changeRequested,w,JSON.stringify([q,r]));
 if(w){assert.ok(r.files.includes('src/js/x/626_ash_well_route.js'),q);assert.ok(r.tests.includes('tools/tests/mobile_touch_qa.py'),q);}
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Kademe seçiminin belirginliği: 7 vaka geçti.');

for(const [q,w] of [
 ['Kül şövalyesinde koşuş animasyonu geliştir.',true],
 ['Kül şövalyesi koşu animasyonunu geliştir.',true],
 ['Kül şövalyesine koşma animasyonu ekle.',true],
 ['Fırtına Cadısında koşu animasyonu geliştir.',false],
 ['Kül şövalyesi koşu animasyonunu geliştir mi?',false],
 ['Kül şövalyesi koşu animasyonuna dokunma.',false],
 ['“Kül şövalyesi koşu animasyonunu geliştir” ifadesini not al.',false],
 ['Kül şövalyesi koşu hızını artır.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/x/379_sovalye_tam_kosu.js'),w,JSON.stringify([q,r.files]));
 assert.equal(r.tests.includes('tools/tests/kosu379.cjs'),w,JSON.stringify([q,r.tests]));
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('Şövalye koşu animasyonu sahipliği: 8 vaka geçti.');

for(const [q,w,edit] of [
 ['Mahzen 1 ve 2 herkese açık kalsın.','Mahzen 1 ve 2 herkese açık kalsın',false],
 ['Giriş panelini düzelt, Mahzen 1–2 herkese açık kalsın.','Mahzen 1–2 herkese açık kalsın',true],
 ['Ayarları sadeleştir ve ilk iki mahzen herkese açık kalsın.','ilk iki mahzen herkese açık kalsın',true],
 ['İlk iki mahzen herkese açık kalsın mı?',null,false],
 ['“Mahzen 1 ve 2 herkese açık kalsın” ifadesini not al.',null,false],
 ['Mahzen 3 ve 4 herkese açık kalsın.',null,false],
 ['Mahzen 1 ve 2 için erişim metnini güncelle.',null,true]
]){
 const r=e.route(q);
 if(w)assert.ok(r.guards.includes(w),JSON.stringify([q,r.guards]));
 else assert.ok(!r.guards.some(g=>/herkese açık kalsın/i.test(g)),q);
 assert.equal(r.flags.changeRequested,edit,q);
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('İlk iki Mahzen erişim koruması: 7 vaka geçti.');

for(const [q,w] of [
 ['Kademe ve haftalık rekabet aynı sayfada dursun.',true],
 ['Haftalık rekabet ve kademe seçimi tek ekranda olsun.',true],
 ['Kademe ile haftalık rekabet aynı panelde yer alsın.',true],
 ['Kademe ve haftalık rekabet aynı sayfada dursun mu?',false],
 ['“Kademe ve haftalık rekabet aynı sayfada dursun” ifadesini not al.',false],
 ['Haftalık rekabet ödülleri aynı sayfada dursun.',false],
 ['Kademe ve haftalık rekabet aynı sayfada kalmasın.',false]
]){
 const r=e.route(q);assert.equal(r.flags.changeRequested,w,q);
 if(w){assert.equal(r.files[0],'src/js/x/626_ash_well_route.js',q);assert.ok(r.tests.includes('tools/tests/mobile_touch_qa.py'),q);}
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Haftalık rekabet ve kademe ortak ekranı: 7 vaka geçti.');

for(const [q,w] of [
 ['Eşya kıyasını sadeleştir.',true],
 ['Ekipman karşılaştırma panelini düzelt.',true],
 ['Yüzük karşılaştırmasını iyileştir.',true],
 ['Eşya kıyasını sadeleştirmek gerekli mi?',false],
 ['Eşya karşılaştırmasını değiştirme.',false],
 ['“Eşya kıyasını sadeleştir” ifadesini not al.',false],
 ['Pazar eşya kıyasını sadeleştir.',false],
 ['Eşya düşme oranlarını düzelt.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('ops/cloudflare/account/gear-compare.mjs'),w,JSON.stringify([q,r.files]));
 assert.equal(r.tests.includes('ops/cloudflare/account/gear-compare-checks.mjs'),w,JSON.stringify([q,r.tests]));
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('Envanter eşya karşılaştırma sahipliği: 8 vaka geçti.');

for(const [q,w] of [
 ['Mahzenlerde +20 FPS ve 0 drop.',false],
 ['FPS drop oluyor, ölç ve raporla.',false],
 ['FPS dropu 0’a insin.',false],
 ['Sarı drop oranı yüzde otuz olsun.',true],
 ['FPS drop oluyor; efsanevi drop oranını da raporla.',true],
 ['20 FPS hedefle ve eşya drop oranını raporla.',true]
]){
 const r=e.route(q);
 assert.equal(has(r,'37'),w,JSON.stringify([q,r.matched,r.files]));
 if(/FPS/.test(q))assert.ok(has(r,'51'),q);
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('FPS ve ganimet drop ayrımı: 6 vaka geçti.');

for(const [q,w] of [
 ['Ayarlar kapalı bölümleri de aramada bulsun.',true],
 ['Ayarlar menüsüne arama ekle.',true],
 ['Ayar aramasını düzelt.',true],
 ['Ayarlar aramada kapalı bölümleri de bulsun mu?',false],
 ['“Ayar aramasını düzelt” ifadesini not al.',false],
 ['Ayar aramasına dokunma.',false],
 ['Envanter aramasını düzelt.',false],
 ['Grafik ayarını değiştir.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/arayuz/99zzzzzzzzzzzz_ux26.js'),w,JSON.stringify([q,r.files]));
 if(w){assert.ok(r.flags.changeRequested,q);assert.ok(r.tests.includes('tools/tests/settings_ux26.cjs'),q);}
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Ayar araması için yerel sahiplik: 8 vaka geçti.');

for(const [q,w] of [
 ['Envanterde görünen 3B görsel dünyadaki oyundaki görselden ziyade karakterin karizmatik bir duruşunun temsili olarak dursun.',true],
 ['Envanterdeki 3D portre ayrı bir pozda olsun.',true],
 ['Envanterdeki 3D portre ayrı bir pozda olsun mu?',false],
 ['“Envanterdeki 3D portre ayrı bir pozda olsun” ifadesini not al.',false],
 ['Envanterdeki 3D portreyi değiştirme.',false],
 ['Envanterde 3B karaktere tıklayınca panel kapanmasın.',false],
 ['Dünyadaki 3B görsel karizmatik bir duruşta olsun.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('ops/cloudflare/account/inventory-stage.js'),w,JSON.stringify([q,r.files]));
 if(w)assert.equal(r.files[0],'ops/cloudflare/account/inventory-stage.js',q);
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('Envanter 3B vitrin duruşu sahipliği: 7 vaka geçti.');

for(const [q,w,guard] of [
 ['Mobilde ikonları %30 küçült ama dokunma alanı aynı kalsın.',true,'dokunma alanı aynı kalsın'],
 ['Mobilde ikonlar küçülsün ama butonlara basmak zorlaşmasın.',true,'butonlara basmak zorlaşmasın'],
 ['Mobilde ikon ve yazı boyutu %30 küçülsün.',true,null],
 ['Mobilde ikonları küçültmek gerekiyor mu?',false,null],
 ['“Mobilde ikonları küçült” ifadesini not al.',false,null],
 ['Mobilde ikonları küçültme.',false,null],
 ['Mobilde envanter ikonlarını küçült.',false,null],
 ['Masaüstünde ikonları küçült.',false,null]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/css/99_n141_hudtek.css'),w,JSON.stringify([q,r.files]));
 if(w){assert.ok(r.tests.includes('tools/tests/mobile_touch_qa.py'),q);assert.ok(!r.files.includes('src/js/arayuz/79_input.js'),q);}
 if(guard)assert.ok(r.guards.includes(guard),JSON.stringify([q,r.guards]));
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Mobil ikon ölçeği ve dokunma alanı: 8 vaka geçti.');

for(const [q,w] of [
 ['İlk 5 Mahzenden sonra kontrol noktası seçimi olsun.',true],
 ['Kül Kuyusu checkpoint menüsü olsun.',true],
 ['Mahzende kontrol noktası seçimini düzelt.',true],
 ['Mahzende kontrol noktası seçimi olsun mu?',false],
 ['“Mahzende kontrol noktası seçimi olsun” cümlesini not al.',false],
 ['Mahzende kontrol noktası seçimini değiştirme.',false],
 ['Mahzende kontrol noktası kayıtlarını sıfırlama.',false],
 ['Mahzende kontrol noktası seçimini kilitle.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/x/626_ash_well_route.js'),w,JSON.stringify([q,r.files]));
 if(w){assert.equal(r.flags.changeRequested,true,q);assert.ok(r.tests.includes('tools/tests/game_checkpoint470.py'),q);}
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('Mahzen kontrol noktası seçimi: 8 vaka geçti.');

for(const [q,w] of [
 ['Sınıf seçerken ikon yerine sınıf görselleri göster.',true],
 ['Sınıf seçiminde ikonlar yerine portre kullan.',true],
 ['Sınıf seçimi ekranında ikon yerine görsel olsun.',true],
 ['Sınıf seçiminde ikon yerine portre olsun mu?',false],
 ['“Sınıf seçerken ikon yerine görsel göster” ifadesini not al.',false],
 ['Sınıf seçerken ikon yerine görsel kullanma.',false],
 ['Envanterde ikon yerine portre göster.',false],
 ['Sınıf seçerken kilitli sınıfları aç.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/css/99_zz174_secim.css'),w,JSON.stringify([q,r.files]));
 if(w){assert.equal(r.flags.changeRequested,true,q);assert.ok(r.tests.includes('tools/tests/game_sinif406.py'),q);}
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('Sınıf seçimindeki görsel folyo: 8 vaka geçti.');

for(const [q,w] of [
 ['Fırtına Cadısı mobilde basılı tutunca asayı şarj etsin.',true],
 ['Cadı basılı tutulduğunda asasını şarj biriktirsin.',true],
 ['Fırtına Cadısı mobilde basılı tutunca asayı şarj etsin mi?',false],
 ['“Fırtına Cadısı mobilde basılı tutunca asayı şarj etsin” ifadesini not al.',false],
 ['Fırtına Cadısı basılı tutunca asayı şarj etmesin.',false],
 ['Kül Şövalyesi mobilde basılı tutunca kalkanı şarj etsin.',false],
 ['Mobilde basılı tutunca şarj etsin.',false],
 ['Şu asası sopayla vuruyormuş gibi duruyor. Mobilde basılı tutunca şarj olsun ve ateş etsin.',true]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('ops/cloudflare/account/staff-charge.mjs'),w,JSON.stringify([q,r.files]));
 if(w){assert.equal(r.flags.changeRequested,true,q);assert.ok(r.tests.includes('ops/cloudflare/account/staff-charge-checks.mjs'),q);assert.ok(!r.files.includes('src/js/arayuz/79_input.js'),q);}
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('Cadı asası basılı tutma ve şarj: 8 vaka geçti.');

for(const [q,w] of [
 ['Itemlerin görüntü açısından özgünlükleri giyildiğinde anlaşılmıyor.',true],
 ['Eşyanın görsel farkı kuşandığımda belli olmuyor.',true],
 ['Zırhın görünümü takıldığında ayırt edilmiyor, düzelt.',true],
 ['Eşyanın görünümü kuşandığımda belli olmuyor mu?',false],
 ['“Eşyanın görsel farkı kuşandığımda belli olmuyor” cümlesini not al.',false],
 ['Eşyanın görsel farkı kuşandığımda belli olmuyor ama görünümü değiştirme.',false],
 ['Eşya ikonu giyildiğinde görsel olarak belli olmuyor.',false],
 ['Eşyanın istatistik farkı giyildiğinde anlaşılmıyor.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('ops/cloudflare/account/gear-slot-visuals.mjs'),w,JSON.stringify([q,r.files,r.guards]));
 if(w){assert.ok(r.flags.changeRequested,q);assert.ok(r.tests.includes('tools/tests/gear_binding_web.py'),q);}
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('Kuşanılan eşyanın görsel ayrımı: 8 vaka geçti.');

for(const [q,w] of [
 ['Oyuna dönünce joystick basılı kalıyor.',true],
 ['Mobilde yön tuşu elim kalkınca takılı kalıyor.',true],
 ['Joystiği bıraktığımda joystick takılı kalıyor, düzelt.',true],
 ['Joystick basılı kalıyor mu?',false],
 ['“Joystick basılı kalıyor” ifadesini not al.',false],
 ['Joystick basılı kalıyor ama dokunma.',false],
 ['Masaüstünde yön tuşu takılı kalıyor.',false],
 ['Kapı takılı kalıyor.',false]
]){
 const r=e.route(q);
 if(w){assert.ok(r.files.includes('src/js/arayuz/79_input.js'),JSON.stringify([q,r.files]));assert.ok(r.tests.includes('tools/tests/mobile_touch_qa.py'),q);assert.equal(r.flags.changeRequested,true,q);}
 else assert.ok(!r.files.includes('src/js/arayuz/79_input.js'),JSON.stringify([q,r.files]));
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);
 assert.equal(r.stats.modules,100,q);
}
console.log('Bırakılmayan mobil hareket girişi: 8 vaka geçti.');

for(const [q,w] of [
 ['Mahzenden kasabaya dönünce yükleme ekranı kapanmıyor.',true],
 ['Kasabaya dönünce yükleme kartı ekranda kalıyor.',true],
 ['Şehre döndüğümde yükleme ekranı takılı kalıyor.',true],
 ['Kasabaya dönünce yükleme kartı ekranda kalıyor mu?',false],
 ['“Kasabaya dönünce yükleme kartı ekranda kalıyor” ifadesini not al.',false],
 ['Kasabaya dönünce yükleme kartı ekranda kalıyor ama dokunma.',false],
 ['Başka uygulamaya dönünce yükleme kartı kapanmıyor.',false],
 ['Kasabaya dönünce envanter kapanmıyor.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/x/297_yukleme.js'),w,JSON.stringify([q,r.files,r.flags]));
 assert.equal(r.files.includes('ops/cloudflare/account/loading-first-frame.mjs'),w,q);
 if(w){assert.ok(r.tests.includes('tools/tests/loadcard297.cjs'),q);assert.equal(r.flags.changeRequested,true,q);}
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Kasabaya dönüşte takılı yükleme: 8 vaka geçti.');

for(const [q,w] of [
 ['Tehlike işaretlerinin kontrastını artır.',true],
 ['Düşmanın saldırı uyarı halkası zeminde seçilmiyor.',true],
 ['Düşman yer uyarılarının kontrastını iyileştir.',true],
 ['Tehlike işaretlerinin kontrastını artırmak gerekir mi?',false],
 ['“Tehlike işaretlerinin kontrastını artır” ifadesini not al.',false],
 ['Tehlike işaretlerinin kontrastını değiştirme.',false],
 ['Harita üzerindeki tehlike işaretlerinin kontrastını artır.',false],
 ['Saldırı uyarısı bitince hasarı artır.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/x/217_tehlike_isareti.js'),w,JSON.stringify([q,r.files]));
 if(w)assert.equal(r.flags.changeRequested,true,q);
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Zemindeki saldırı uyarıları: 8 vaka geçti.');

for(const [q,w] of [
 ['Kül Kuyusu taş dokusu daha belirgin olsun.',true],
 ['Kül Kuyusunun demir malzemesini iyileştir.',true],
 ['Kül Kuyusunun taş dokusu daha doğal dursun.',true],
 ['Kül Kuyusu taş dokusu daha belirgin olsun mu?',false],
 ['“Kül Kuyusu taş dokusu daha belirgin olsun” ifadesini not al.',false],
 ['Kül Kuyusu taş dokusuna dokunma.',false],
 ['Kül Kuyusu panelindeki taş dokusunu iyileştir.',false],
 ['Kül Kuyusunun kilit koşullarını iyileştir.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/x/157_kuyu3.js'),w,JSON.stringify([q,r.files]));
 if(w)assert.equal(r.flags.changeRequested,true,q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Kül Kuyusu dünya malzemesi: 8 vaka geçti.');

for(const [q,w] of [
 ['Bölge geçişinde tek arka plan görseli yüklensin.',true],
 ['Mahzen geçişinde yalnızca bir arka plan görseli yükle.',true],
 ['Kasaba geçişinde bir tane görsel iste.',true],
 ['Bölge geçişinde tek arka plan görseli yüklensin mi?',false],
 ['“Bölge geçişinde tek arka plan görseli yüklensin” ifadesini not al.',false],
 ['Bölge geçişinde tek arka plan görseli yükleme.',false],
 ['Envanter galerisinde tek görsel yüklensin.',false],
 ['Bölge geçişinde tüm harita dokuları yüklensin.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/x/297_yukleme.js'),w,JSON.stringify([q,r.files]));
 if(w){assert.equal(r.flags.changeRequested,true,q);assert.ok(r.tests.includes('tools/tests/loadcard297.cjs'),q);assert.ok(!r.files.includes('ops/cloudflare/account/loading-first-frame.mjs'),q);}
 assert.deepEqual([r.flags.publishRequested,r.flags.mainRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Geçişte tek yükleme görseli: 8 vaka geçti.');

for(const [q,w] of [
 ['Mobilde kamerayı %15 yakınlaştır.',true],
 ['Kamera mobilde yüzde on beş daha yakın olsun.',true],
 ['Mobilde kamera açısını yüzde on azalt.',true],
 ['Mobilde kamerayı yakınlaştırmak gerekli mi?',false],
 ['“Mobilde kamerayı yakınlaştır” ifadesini not al.',false],
 ['Mobilde kamerayı yakınlaştırma.',false],
 ['Mobilde envanter portresinin kamerasını yakınlaştır.',false],
 ['Masaüstünde kamerayı yakınlaştır.',false]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/cekirdek/03_engine.js'),w,JSON.stringify([q,r.files]));
 if(w)assert.equal(r.flags.changeRequested,true,q);
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Mobil oyun kamerası çerçevesi: 8 vaka geçti.');

for(const [q,w] of [
 [
  "Kül Şövalyesinin duruştan yürüyüşe geçişini düzelt.",
  true
 ],
 [
  "Kül Şövalyesinin yürüyüşten duruşa geçişini yumuşat.",
  true
 ],
 [
  "Kül Şövalyesi yürümeye başlayınca animasyonu yumuşat.",
  true
 ],
 [
  "Kül Şövalyesinin duruştan yürüyüşe geçişini düzeltmek gerekir mi?",
  false
 ],
 [
  "“Kül Şövalyesinin duruştan yürüyüşe geçişini düzelt” ifadesini not al.",
  false
 ],
 [
  "Kül Şövalyesinin duruştan yürüyüşe geçişine dokunma.",
  false
 ],
 [
  "Fırtına Cadısının duruştan yürüyüşe geçişini düzelt.",
  false
 ],
 [
  "Kül Şövalyesinin koşu animasyonunu düzelt.",
  false
 ]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/x/381_sovalye_gecis.js'),w,JSON.stringify([q,r.files]));
 if(w){assert.equal(r.flags.changeRequested,true,q);assert.ok(!r.files.includes('src/js/x/379_sovalye_tam_kosu.js'),q);}
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Şövalye yürüyüş başlangıç ve duruş geçişi: 8 vaka geçti.');

for(const [q,w] of [
 [
  "Kül Kuyusu yön tabelasını daha okunaklı yap.",
  true
 ],
 [
  "Çarşıdaki Kül Kuyusu yön tabelasının yazısını büyüt.",
  true
 ],
 [
  "Kül Kuyusunun yön levhası okunur olsun.",
  true
 ],
 [
  "Kül Kuyusu yön tabelasını büyütmek gerekir mi?",
  false
 ],
 [
  "“Kül Kuyusu yön tabelasını büyüt” ifadesini not al.",
  false
 ],
 [
  "Kül Kuyusu yön tabelasına dokunma.",
  false
 ],
 [
  "Haritada Kül Kuyusu yön tabelasını büyüt.",
  false
 ],
 [
  "Kül Kuyusu panelinin yazısını büyüt.",
  false
 ]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/x/220_kuyu_isaret.js'),w,JSON.stringify([q,r.files]));
 if(w){assert.equal(r.flags.changeRequested,true,q);assert.ok(!r.files.includes('src/js/x/157_kuyu3.js'),q);}
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Kül Kuyusu dünya yön tabelası: 8 vaka geçti.');

for(const [q,w] of [
 [
  "Mini haritadaki portal işaretini daha belirgin yap.",
  true
 ],
 [
  "Minimapta portal işaretinin kontrastını artır.",
  true
 ],
 [
  "Mini haritadaki portal işaretini düzelt, dünyadaki işaretçiye dokunma.",
  true
 ],
 [
  "Mini haritadaki portal işaretini düzeltmek gerekir mi?",
  false
 ],
 [
  "“Mini haritadaki portal işaretini düzelt” ifadesini not al.",
  false
 ],
 [
  "Mini haritadaki portal işaretine dokunma.",
  false
 ],
 [
  "Dünyadaki portal işaretini düzelt.",
  false
 ],
 [
  "Mini haritadaki portal kilidini düzelt.",
  false
 ]
]){
 const r=e.route(q);
 assert.equal(r.files.includes('src/js/arayuz/09b_hud.js'),w,JSON.stringify([q,r.files]));
 if(w){assert.equal(r.flags.changeRequested,true,q);assert.ok(r.tests.includes('tools/tests/minimap_qa.cjs'),q);assert.ok(!r.files.includes('src/js/x/220_kuyu_isaret.js'),q);}
 assert.deepEqual([r.flags.mainRequested,r.flags.publishRequested],[false,false],q);assert.equal(r.stats.modules,100,q);
}
console.log('Mini harita portal işareti: 8 vaka geçti.');
