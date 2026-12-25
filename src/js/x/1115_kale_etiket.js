/* 1115 · Kale etiketleri: en çok 2 yazılı ad görünür (en yakınlar), çakışan çiftte uzaktaki gizlenir.
   Ölçüm turu 126'nın 300 ms'lik turu; ek zamanlayıcı ve ek kutu okuması yok. L satırı: [etiket, öğe, kutu, uzaklık]. */
function kaleEtiket1115(L,dim){
 /* kişi adı istasyon simgesine yenilmesin (126'daki kural): simgeyle başlayan ad 2,5 m uzaktaymış gibi sıralanır */
 const S=L.map(x=>[x,x[3]+(/^[A-Za-zÇĞİÖŞÜçğıöşü]/.test(x[0].t||'')?0:2.5)-(x[1]===C126.hl?99:0)]).sort((a,b)=>a[1]-b[1]);
 const kal=[];let yazi=0;
 for(const[x]of S){
  if(!x[1]._far&&yazi>=2||kal.some(k=>ov126(k[2],x[2],3))){dim.add(x[1]);continue;}
  kal.push(x);if(!x[1]._far)yazi++;
 }
}
/* rehber iğnesi için: hedefin üstünde görünen bir etiket var mı (hedef başına bir kez aranır) */
function hedefEtiketi1115(g){
 if(g.et1115z!==Z||!g.et1115){g.et1115z=Z;g.et1115=(Z&&Z.labels||[]).find(l=>Math.hypot(l.x-g.x,l.z-g.z)<1.6)||{};}
 const el=g.et1115.el;return !!el&&el.style.display!=='none'&&!el._far&&!el.classList.contains('covered162')&&!el.classList.contains('gizli1115');
}
