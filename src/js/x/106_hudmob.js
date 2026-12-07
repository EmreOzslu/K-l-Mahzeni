/* N01 · Mobil HUD durum sınıfları. CSS'te :has([style*=…]) kullanmak, oyunun her karede değiştirdiği
   style öznitelikleri yüzünden stil geçersizleştirmesini pahalılaştırır; bunun yerine yalnız görünürlük
   değiştiğinde body'ye sınıf yazan MutationObserver (kare başına maliyet yok).
   body.bb01: boss/elit çubuğu (#bb) açık · body.joy01: dokunmatik çubuk (#joy) ekranda */
{const bodyCls106=(id,c)=>{const el=document.getElementById(id);if(!el||typeof MutationObserver==='undefined')return;let v=null;
 const f=()=>{const n=el.style.display==='block';if(n!==v){v=n;document.body.classList.toggle(c,n);}};
 new MutationObserver(f).observe(el,{attributes:true,attributeFilter:['style']});f();};
 bodyCls106('bb','bb01');bodyCls106('joy','joy01');}
