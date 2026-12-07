/* ===== STUDYO97 · İlk stüdyo denetimi düzeltmeleri (docs/studyo/BIRIMLER.md, tools/studyo.py) =====
   6 · Ses: anahtar başına 50 ms koruması vardı (01_util sfx, AU.last) ama toplam tavan yoktu; 60 düşmanlı dövüşte onlarca farklı
       ses aynı 100 ms'ye düşüp çamurlaşıyor ve ses düğümü sayısı tırmanıyordu. 100 ms penceresinde en çok 12 efekt başlar;
       öncelikli sesler (arayüz, kritik, patron, seviye, ölüm, düşüş imzası) tavana takılmaz. Kare başına iş yok: yalnız sfx çağrısında sayaç. */
const SFX97={t:0,n:0,cap:12,dropped:0,pri:/^(ui_|crit|boss|roar|lvl|level|p_die|revive|unique|myth|drop3|legend|phase|portal|chest|unlock|key|gold|el_)/};
{const _sf=sfx;sfx=function(k){try{const now=performance.now();if(now-SFX97.t>100){SFX97.t=now;SFX97.n=0;}
  if(!SFX97.pri.test(String(k))){if(SFX97.n>=SFX97.cap){SFX97.dropped++;return;}SFX97.n++;}}catch(e){}
  return _sf.apply(this,arguments);};}
