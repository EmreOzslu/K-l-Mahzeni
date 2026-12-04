/* OLCUM27 · Alfa 1.4 · Gerçek cihaz ölçüm rutini
 Profil raporuna (Ayarlar → Performans profili ya da adres çubuğunda ?prof) "İndir" düğmesi: km-olcum-*.txt
 Dosya düz metin rapor + son satırda JSON (KMJSON ...) içerir. Repoya almak: python3 tools/olcum.py dosya.txt "Cihaz adı"
 → docs/olcum/ altına kaydeder ve docs/olcum/README.md tablosuna satır ekler. Kare başına iş: yok. */
{const _ps=prfShow25;prfShow25=function(R){const r=_ps.apply(this,arguments);try{const o=document.getElementById('rcO');const row=o&&o.querySelector('.prf25 .row');if(row&&!row.querySelector('[data-o27]')){
 const b=document.createElement('button');b.className='btn';b.dataset.o27=1;b.textContent=(typeof LANG12!=='undefined'&&LANG12==='en')?'Download':'İndir';
 b.onclick=()=>{try{const R2=Object.assign({},R,{ver:typeof KMVER!=='undefined'?KMVER:'?',w:innerWidth,h:innerHeight,t:new Date().toISOString()});
  const txt=prfText25(R)+'\nKMJSON '+JSON.stringify(R2)+'\n';const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain'}));
  a.download='km-olcum-'+new Date().toISOString().slice(0,16).replace(/[:T]/g,'-')+'.txt';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);msg('İndirildi · tools/olcum.py ile repoya al');}catch(e){msg('İndirilemedi');}};
 row.insertBefore(b,row.children[1]||null);}}catch(_){}return r;};}
