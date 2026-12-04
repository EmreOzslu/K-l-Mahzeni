/* ===== x28 · Dikey mobil karakter yaratma: sahnede sağa/sola kaydırarak sınıf seçimi, yatay sınıf şeridi, ok düğmeleri ===== */
{
 const st=document.createElement('div');st.id='st28';st.setAttribute('aria-label','Sınıf seç: sağa ya da sola kaydır');
 st.innerHTML='<button type="button" class="ar28 l" aria-label="Önceki sınıf">‹</button><button type="button" class="ar28 r" aria-label="Sonraki sınıf">›</button><span class="hn28">‹ kaydır ›</span>';
 const c=document.getElementById('createO');if(c)c.appendChild(st);
 function step28(d){const ks=Object.keys(CLASSES);let i=ks.indexOf(SELCLS);i=(i+d+ks.length)%ks.length;SELCLS=ks[i];previewChar();renderCreate();sfx('buff');}
 let x0=0,y0=0,t0=0,on=0;
 st.addEventListener('pointerdown',e=>{if(e.target.closest('.ar28'))return;on=1;x0=e.clientX;y0=e.clientY;t0=performance.now();});
 st.addEventListener('pointerup',e=>{if(!on)return;on=0;const dx=e.clientX-x0,dy=e.clientY-y0;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.3&&performance.now()-t0<900)step28(dx<0?1:-1);});
 st.addEventListener('pointercancel',()=>{on=0;});
 st.querySelector('.ar28.l').onclick=()=>step28(-1);st.querySelector('.ar28.r').onclick=()=>step28(1);
 /* seçili kart şeridin ortasına gelsin (şerit her çizimde yeniden kurulur) */
 {const _rc=renderCreate;renderCreate=function(){const r=_rc.apply(this,arguments);try{const el=document.querySelector('#clsCards .clsc.on');const s=document.getElementById('clsCards');if(el&&s&&s.scrollWidth>s.clientWidth+4){const a=el.getBoundingClientRect(),b=s.getBoundingClientRect();s.scrollLeft=Math.max(0,s.scrollLeft+(a.left-b.left)-(b.width-a.width)/2);}}catch(e){}return r;};}
 /* dikeyde kamera penceresi: karakter üstteki şeffaf sahnede dursun (alttaki paneller kapatmasın) */
 let vo=0;
 {const _pt=previewTick;previewTick=function(dt){const r=_pt.apply(this,arguments);try{
   const want=MODE==='create'&&innerHeight>innerWidth;
   if(want){const w=innerWidth,h=innerHeight;camera.position.z+=1.3;camera.position.y+=.15;camera.setViewOffset(w,h,0,Math.round(h*.12),w,h);vo=1;}
   else if(vo){camera.clearViewOffset();vo=0;}}catch(e){}return r;};}
}
