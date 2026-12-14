/* ===== x489 · Slop temizliği C2: arayüz (slop #11, #14, #15, #16, #17) =====
   • KMSym: DejaVu Sans'tan alınmış küçük tek renk sembol fontu (assets/fonts/kmsym.woff2, lisans KMSYM_LISANS.txt).
     Cinzel / KMCinzel / 'Noto Sans Symbols 2' yığınlarında dingbatlar (⚔ ☠ ✦ ⚒ …) her cihazda aynı tek renk çizimle çıkar;
     simyasal 🜂 🜄 🜁 🜚 (çoğu cihazda kutu) ve renkli işletim sistemi emojileri 📍 💬 🆘 🧪 💀 🎲 bu fontta
     ◈ ⚔ ❖ ◉ ◎ ❝ ✚ ⚗ ☠ ⚃ çizimlerine eşlenir. Kaynak dosyalara dokunmadan.
   • #15 Karakter yaratma: oynanabilir iki sınıf (Kül Şövalyesi, Fırtına Cadısı) vitrinde kalır; kilitli sınıflar
     tek satırlık "Gelecek sınıflar" çekmecesine toplanır.
   • #16 Kasaba haritasındaki "Çok Yakında" düğmesi gizlenir (221'in kapı korumaları aynen çalışır; 485 bölüm kilidine dokunulmaz).
   • #14 #panel ve kuyu kapı etiketindeki bulanık cam (backdrop-filter) kalkar, zemin opaklaşır (zayıf GPU'ya da iyi gelir).
   • #17 Alt mesaj şeridinde aynı anda en çok 2 satır görünür.
   SET.slop489=false hepsini kapatır (yeniden yüklemede). */
const S489={on:true};
try{S489.on=!(typeof SET!=='undefined'&&SET&&SET.slop489===false);}catch(e){}
if(S489.on){
 try{document.body.classList.add('s489');}catch(e){}
 try{
  const R='U+2190-2194,U+2197,U+21B6-21B7,U+21BB,U+21C4,U+21E3,U+21E7,U+21E9-21EA,U+2205,U+2208,U+220B,U+2212,U+221E,U+2248,U+224B,U+2260,U+2264-2265,U+2282-2283,U+2293,U+2302,U+2318,U+2328,U+232B,U+25A0-25A7,U+25AC,U+25AE,U+25B2-25B3,U+25B6,U+25B8,U+25BC,U+25BE,U+25C0,U+25C2,U+25C6-25C9,U+25CB-25D0,U+25D8,U+25E2,U+25E7,U+25EB,U+25EF,U+2600-2602,U+2604-2606,U+2608-2609,U+2617,U+2620,U+2629,U+262F-2630,U+2638,U+263B-263E,U+2641,U+2646,U+2659,U+265B-265C,U+265E,U+2661-2663,U+2665,U+2668,U+266A,U+2670,U+2683-2684,U+2691-2694,U+2696-2697,U+2699,U+269C,U+26A0-26A1,U+26B2,U+26B7,U+26C3,U+270E,U+2713-2715,U+2718,U+271A-271B,U+271D,U+2726-2727,U+272A,U+2736,U+2739-273A,U+2744,U+2756,U+275D,U+2761-2762,U+2764,U+2766-2767,U+279C,U+27A4,U+27B6,U+27B9,U+27EA-27EB,U+27F3,U+2B07,U+1F198,U+1F3B2,U+1F480,U+1F4AC,U+1F4CD,U+1F701-1F702,U+1F704,U+1F71A,U+1F9EA';
  const face=f=>`@font-face{font-family:${f};font-style:normal;font-weight:400 900;font-display:swap;src:url(assets/fonts/kmsym.woff2) format('woff2');unicode-range:${R}}`;
  const st=document.createElement('style');st.id='kmsym489';
  st.textContent=face("'Cinzel'")+face("'KMCinzel'")+`@font-face{font-family:'Noto Sans Symbols 2';font-style:normal;font-weight:400 900;font-display:swap;src:local('Noto Sans Symbols 2'),local('NotoSansSymbols2-Regular'),url(assets/fonts/kmsym.woff2) format('woff2');unicode-range:${R}}`;
  document.head.appendChild(st);
 }catch(e){console.warn('489 font',e);}
}
/* #15 · Gelecek sınıflar çekmecesi */
function soonDrawer489(){
 const cards=document.getElementById('clsCards');if(!cards)return;
 const soon=[...cards.querySelectorAll('.clsc.soon406')];
 let d=document.getElementById('soon489');
 if(!soon.length){if(d)d.remove();return;}
 if(!d){d=document.createElement('details');d.id='soon489';cards.insertAdjacentElement('afterend',d);}
 const names=soon.map(b=>{const n=b.querySelector('b');return n?n.textContent:'';}).filter(Boolean);
 const open=d.open;
 d.innerHTML=`<summary>${T16('Gelecek sınıflar','Upcoming classes')} · ${names.length}</summary><p>${names.map(n=>`<span>${n}</span>`).join('')}</p>`;
 d.open=open;
}
{const _rc489=renderCreate;renderCreate=function(){const r=_rc489.apply(this,arguments);try{if(S489.on)soonDrawer489();}catch(e){console.warn('489',e);}return r;};}
