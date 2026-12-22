/* ===== x679 · Çıkışı tek ok gösterir =====
   Halkalı kenar oku (113) açıkken eski turkuaz üçgen (60_final .edg.ex) gizlenir; oyuncu 113'ü kapatırsa eskisi geri gelir.
   Görünüşün geri kalanı src/css/679_ikon.css. */
{let t=0,on=null;XTICK.push(dt=>{if((t+=dt)<.5)return;t=0;const v=SET.eo113!==false&&Z?.kind==='dungeon';if(v!==on){on=v;document.body.classList.toggle('eo679',v);}});}
