/* 633 motor dayanımı (P102): sekmeye ya da uygulamaya dönüşte ilk karenin süresini tek yenileme aralığına indirir.
   Önce: gizliyken geçen süre ilk karede 50 ms sınırına kadar tek adımda işleniyordu; düşmanlar ve mermiler bir karede üç kare yol alıyordu.
   Sonra: dönüşteki ilk kare ekranın yenileme aralığı kadar ilerler; normal oynanışta hiçbir şey değişmez (yalnız gizlenmeden sonraki ilk kare).
   Ağ oyununda da aynı: ağ saati netTick içinde ayrı tutulur, burada yalnız yerel kare adımı kısılır. */
const MD633={gizli:0,donus:0,son:0};
function mdAdim633(){const h=(typeof HZ64!=='undefined'&&HZ64&&HZ64.disp)||60;return 1000/Math.max(30,Math.min(240,h));}
{const isaret=()=>{if(document.hidden)MD633.gizli=1;};
 document.addEventListener('visibilitychange',isaret);addEventListener('pagehide',()=>{MD633.gizli=1;});addEventListener('freeze',()=>{MD633.gizli=1;});}
{const _lp=loop;loop=function(now){
  try{if(MD633.gizli&&!document.hidden){MD633.gizli=0;const s=mdAdim633();if(typeof now==='number'&&now-last>s*2){last=now-s;MD633.donus++;MD633.son=now;}}}catch(e){}
  return _lp.apply(this,arguments);};}
