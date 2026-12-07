/* ===== STUDYO77 · İlk stüdyo denetimi düzeltmeleri (docs/studyo/BIRIMLER.md, tools/studyo.py) =====
   6 · Ses: anahtar başına 50 ms koruması vardı (01_util sfx, AU.last) ama toplam tavan yoktu; 60 düşmanlı dövüşte onlarca farklı
       ses aynı 100 ms'ye düşüp çamurlaşıyor ve ses düğümü sayısı tırmanıyordu. 100 ms penceresinde en çok 12 efekt başlar;
       öncelikli sesler (arayüz, kritik, patron, seviye, ölüm, düşüş imzası) tavana takılmaz. Kare başına iş yok: yalnız sfx çağrısında sayaç. */
const SFX77={t:0,n:0,cap:12,dropped:0,pri:/^(ui_|crit|boss|roar|lvl|level|p_die|revive|unique|myth|drop3|legend|phase|portal|chest|unlock|key|gold|el_)/};
{const _sf=sfx;sfx=function(k){try{const now=performance.now();if(now-SFX77.t>100){SFX77.t=now;SFX77.n=0;}
  if(!SFX77.pri.test(String(k))){if(SFX77.n>=SFX77.cap){SFX77.dropped++;return;}SFX77.n++;}}catch(e){}
  return _sf.apply(this,arguments);};}
