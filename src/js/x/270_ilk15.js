/* ILK270 · V8-12 · İlk dakikalarda yazı yağmurunu azaltma (ölçüm: tools/ilk15.py)
 Ölçülen (2026-12-12, yeni karakter → kale → kat 1-2): 89 açılır pencere/yazı çağrısı; 45'i "Yeni beceri" mesajıydı.
  · Seviye atlayınca TÜM sınıfların becerileri duyuruluyordu → kaynağında düzeltildi (07_combat.js, yalnız kendi sınıfı).
  · Yükleme yuvasına oturan beceri iki kez duyuruluyordu ("Yeni beceri yerleşti: X" + "Yeni beceri: X") → 3 sn içindeki ikincisi düşer.
 Aynı metnin ×N birleştirmesi zaten 68_katman'da (llPush) var; burada tekrarlanmadı. Kapatma: SET.ilk270=false. */
const ILK270={sk:new Map()};
{const _m=msg;msg=function(h){if(typeof SET!=='undefined'&&SET.ilk270===false)return _m.apply(this,arguments);
 const t=String(h==null?'':h).replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim(),ms=t.match(/^Yeni beceri(?: yerleşti)?: (.+)$/);
 if(ms){const now=performance.now(),p=ILK270.sk.get(ms[1]);if(p&&now-p<3000)return;ILK270.sk.set(ms[1],now);if(ILK270.sk.size>60)ILK270.sk.clear();}
 return _m.apply(this,arguments);};}
