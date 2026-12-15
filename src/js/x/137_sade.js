/* ===== 137 · V7-29/30 · tek görünüm: tek harita yolu, tek menü, en çok 1 bildirim kartı, tekrar eden mesaj birleşir ===== */
/* Harita: M tuşu / komut / kumanda aynı kapıdan. Zindanda bölge haritası (114), kalede dünya haritası; açıkken ikinci basış kapatır. */
{const _om=openMap12;openMap12=function(){try{if(typeof MAP114!=='undefined'&&MAP114.on&&typeof mapClose114==='function'){mapClose114();return;}
 if(document.querySelector('#rcO:not(.hide) .wm12')){modalClose();return;}
 if(typeof mapOpen114==='function'&&Z&&Z.kind!=='town'&&!Z.world){mapOpen114();return;}}catch(e){}return _om.apply(this,arguments);};}
/* Menü: ☰ levhasına kale portalı eklenir (eski çekmecenin tek ek işi) */
{try{MN135.fb.tp137=()=>townPortal();MN135.ids.splice(4,0,['tp137','Kale portalı','Town portal']);}catch(e){}}
/* Bildirim kartı: ölümcül şerit konuşmadan hemen sonra; yükseltme kartı en sonda. Aynı anda yalnız biri görünür (60_ilk sırası). */
{try{Q60.splice(1,0,'#ntc10.on');Q60.push('#upq.on');}catch(e){}}
/* Ara kart (#ntm10) en çok 1 ve aynı metin art arda tekrarlanmaz */
{const _nm=ntfMid10;let lt='',lm=0;ntfMid10=function(txt,col){const n=performance.now();if(txt===lt&&n-lm<4000)return;lt=txt;lm=n;const r=_nm.apply(this,arguments);try{const m=NTF10.mid;while(m&&m.children.length>1)m.firstChild.remove();}catch(e){}return r;};}
/* Afiş: başka kart görünürken günlüğe düşer, aynı afiş 5 sn içinde tekrar etmez */
{const _b=banner;let lk='',lm=0;banner=function(t,s){try{const n=performance.now(),k=String(t)+'|'+(s||'');if(k===lk&&n-lm<5000)return;lk=k;lm=n;
 if(MODE==='play'&&typeof QV60!=='undefined'&&QV60&&QV60.id!=='banner'&&typeof llPush==='function'){llPush('<b>'+esc(t)+'</b>');return;}}catch(e){}return _b.apply(this,arguments);};}
/* Günlük: art arda aynı satır ×N olarak birleşir, en çok 3 satır */
{const _lp=llPush;llPush=function(h){let n=1;try{const L=LLOG.lastElementChild;if(L&&L._h===h&&!L.classList.contains('out')){n=(L._n||1)+1;L.remove();}}catch(e){}
 const r=_lp.apply(this,arguments);try{const d=LLOG.lastElementChild;if(d){d._h=h;d._n=n;if(n>1){const x=document.createElement('em');x.className='x137';x.textContent='×'+n;d.appendChild(x);}}while(LLOG.children.length>3)LLOG.removeChild(LLOG.firstChild);}catch(e){}return r;};}
addEventListener('keydown',e=>{if(e.code==='Escape'&&document.querySelector('#rcO:not(.hide) .wm12')&&!/INPUT|TEXTAREA/.test((e.target&&e.target.tagName)||'')){e.preventDefault();e.stopImmediatePropagation();try{modalClose();}catch(x){}}},true);
/* Menü simgeleri: svg'si olmayan satırlar tek glif ailesinden (yedek "OTO", "IX", ◆ yerine) */
{const _o=open135;const GL={bFs:'⛶',bAuto9:'⟳',s1btn:'❖',oh10:'☞',bMnt:'♞',bNet:'⚑',tp137:'⌂'};
 open135=function(){const r=_o.apply(this,arguments);try{const s=document.getElementById('mns135');if(!s)return r;const bs=[...s.querySelectorAll('.mr135:not(.cl135)')];let k=0;
  for(const [id] of MN135.ids){if(!document.getElementById(id)&&!MN135.fb[id])continue;const b=bs[k++];if(!b)break;const i=b.querySelector('i');if(i&&!i.querySelector('svg,img')&&GL[id])i.textContent=GL[id];}}catch(e){}return r;};}
