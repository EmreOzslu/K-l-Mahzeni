/* ===== x126 · Testçi cilası (2026-12-08, testci ajanı · qa_out/deneyim/degerlendirme.md hızlı kazanımlar) =====
   Hepsi sarmalayıcı ya da seyrek (300 ms) bekçi; kare başına DOM yazımı yok, yazım yalnız durum değişince.
   1) Etkileşim önceliği: menzildeki NPC, kendisinden en çok 1,1 birim daha yakın bir istasyona/eşyaya yenilmez (Demirci ↔ Efsun Masası).
   2) Kasaba kurulunca etkileşim alanı başka bir şeyle üst üste binen NPC'ler en yakın boş, yürünebilir noktaya kaydırılır (sayı aynı).
   3) Çakışma bekçisi: bark balonu hedef kartı/görev paneliyle kesişirse gizlenir; dikeyde mesaj akışı görev panelinin altına iner;
      üst üste binen dünya etiketlerinden uzaktaki soldurulur; etkileşim tuşunun gösterdiği nesnenin etiketi vurgulanır (alt satır gizli).
   4) Savaşta (8 birimde canlı düşman) gövdeye body.cbt126: diyalog kutusu masaüstünde üste çıkar, mobilde sönükleşir.
   5) Mobilde günlük hedef kartı katlı başlar (başlığa dokununca açılır). Masaüstünde "dokun" yerine "tıkla". Menü düğmesine çizgi simgesi. */
const C126={sep:null,dim:new Set(),hl:null,cbt:false,lg:null};
{const _ni=nearestInter;nearestInter=function(){const b=_ni.apply(this,arguments);try{if(b&&/^(npc|selvi)/.test(b.kind)&&Z&&P){/* ana geçitler (Kafes, portal, sandık, cihaz, kademe) kapıdaki nöbetçiye yenilmez */const bd=Math.hypot(b.x-P.x,b.z-P.z);for(const it of Z.inter){if(it.used||it.hidden||!/^(wp|portal|stash|device|tier)$/.test(it.kind))continue;const d=Math.hypot(it.x-P.x,it.z-P.z);if(d<it.r&&d<bd+.8)return it;}return b;}}catch(e){return b;}try{if(!b||!/^xs_/.test(b.kind||'')||!Z||!P)return b;/* yalnız yan istasyonlar (xs_*) NPC'ye yenilir; Kafes/geçit/portal/sandık hep kazanır */
 const bd=Math.hypot(b.x-P.x,b.z-P.z);let n=null,nd=bd+1.1;for(const it of Z.inter){if(it.used||it.hidden||!/^(npc|selvi)/.test(it.kind))continue;const d=Math.hypot(it.x-P.x,it.z-P.z);if(d<it.r&&d<nd){nd=d;n=it;}}return n||b;}catch(e){return b;}};}
function wall126(x,z){try{if(typeof isWall10==='function')return isWall10(Z,Math.floor(x),Math.floor(z));const W=Z.W;return Z.grid[Math.floor(z)*W+Math.floor(x)]===1;}catch(e){return true;}}
function sep126(){const z=TOWN;if(!z||!z.inter)return;const npc=it=>/^(npc|selvi)/.test(it.kind);let moved=0;
 const rigOf=it=>{if(it.g&&it.g.position)return it.g;let best=null,bd=.9;for(const a of z.anim||[]){if(a.t!=='npc'||!a.r||!a.r.root||a.r.role10)continue;const p=a.r.root.position,d=Math.hypot(p.x-it.x,p.z-it.z);if(d<bd){bd=d;best=a.r.root;}}return best;};
 for(let pass=0;pass<3;pass++)for(const a of z.inter){if(!npc(a)||a.hidden)continue;
  const hit=z.inter.find(b=>b!==a&&!b.hidden&&Math.hypot(a.x-b.x,a.z-b.z)<Math.min(a.r||1.5,b.r||1.5)*.9);if(!hit)continue;
  const g=rigOf(a);if(!g)continue;let best=null;
  for(let r=1;r<=4.6&&!best;r+=.4)for(let k=0;k<16;k++){const t=k/16*Math.PI*2,x=a.x+Math.cos(t)*r,y=a.z+Math.sin(t)*r;
   if(wall126(x,y)||wall126(x+.5,y)||wall126(x-.5,y)||wall126(x,y+.5)||wall126(x,y-.5))continue;
   if(z.inter.some(b=>b!==a&&!b.hidden&&Math.hypot(x-b.x,y-b.z)<Math.max(1.5,Math.min(a.r||1.5,b.r||1.5)*.95)))continue;best=[x,y];break;}
  if(!best)continue;const dx=best[0]-a.x,dz=best[1]-a.z;
  for(const l of z.labels||[])if(Math.hypot(l.x-a.x,l.z-a.z)<.6){l.x+=dx;l.z+=dz;}
  g.position.x+=dx;g.position.z+=dz;a.x=best[0];a.z=best[1];moved++;}
 C126.sep=moved;}
function rc126(e){if(!e)return null;const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<.1)return null;const r=e.getBoundingClientRect();return r.width>2?r:null;}
function ov126(a,b,m){return !!(a&&b)&&a.left<b.right-(m||0)&&b.left<a.right-(m||0)&&a.top<b.bottom-(m||0)&&b.top<a.bottom-(m||0);}
function guard126(){if(typeof MODE==='undefined'||MODE!=='play'||!P||!Z||document.hidden)return;const D=document,B=D.body,mob=B.classList.contains('mob');
 C126.t=(C126.t||0)+1;if(Z===TOWN&&Z.inter&&(Z.inter.length!==C126.n||C126.t%10===0)){C126.n=Z.inter.length;try{sep126();}catch(e){C126.sep=0;}}
 /* savaş durumu */let c=false;if(Z.enemies)for(const e of Z.enemies){if(!e.dead&&Math.hypot(e.x-P.x,e.z-P.z)<8){c=true;break;}}if(c!==C126.cbt){C126.cbt=c;B.classList.toggle('cbt126',c);}
 /* Aynı ölçüm turunda xqt'yi yalnız gerekli olduğunda oku ve bark ile dikey akış arasında paylaş. */
 let xqRead=false,xqRect=null;const xq126=()=>{if(!xqRead){xqRead=true;xqRect=rc126(D.getElementById('xqt'));}return xqRect;};
 /* bark ↔ hedef kartı / görev paneli */const bk=D.getElementById('bark10');if(bk){const r=bk.style.display==='none'?null:bk.getBoundingClientRect();const hit=!!r&&r.width>2&&(ov126(r,rc126(D.getElementById('gl14')),2)||ov126(r,xq126(),2));if(hit!==bk.classList.contains('hid126'))bk.classList.toggle('hid126',hit);}
 /* dikey: mesaj akışı görev panelinin altına (top başka kodca satır içi yazılıyor: değişken + sınıf ile) */const ll=D.getElementById('lootlog'),xq=ll&&mob&&B.classList.contains('port')?xq126():null;if(ll){let on=false,top='';if(mob&&B.classList.contains('port')&&xq){if(ll.classList.contains('mv126'))on=true;else{const lr=ll.getBoundingClientRect();let t=lr.top,b=lr.bottom,l=lr.left,r=lr.right;for(const c of ll.children){const q=c.getBoundingClientRect();if(q.height<2)continue;t=Math.min(t,q.top);b=Math.max(b,q.bottom);l=Math.min(l,q.left);r=Math.max(r,q.right);}on=b-t>2&&ov126({left:l,right:r,top:t,bottom:b},xq,1);}if(on)top=Math.round(xq.bottom+8)+'px';}
  if(on!==ll.classList.contains('mv126'))ll.classList.toggle('mv126',on);if(top&&top!==C126.lg){C126.lg=top;ll.style.setProperty('--llt126',top);}}
 /* dünya etiketleri: çakışan çiftte uzaktakini soldur; etkileşim nesnesinin etiketini vurgula */
 const L=labelBoxes162(Z,P,D);
 const dim=new Set();if(Z===TOWN)kaleEtiket1115(L,dim);else for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(ov126(L[i][2],L[j][2],3)){const pi=/^[A-Za-zÇĞİÖŞÜçğıöşü]/.test(L[i][0].t||''),pj=/^[A-Za-zÇĞİÖŞÜçğıöşü]/.test(L[j][0].t||'');/* gece testi: kişi adı (ikonsuz) istasyon etiketine yenilmesin */dim.add(pi!==pj?(pi?L[j][1]:L[i][1]):(L[i][3]>L[j][3]?L[i][1]:L[j][1]));}
 for(const e of C126.dim)if(!dim.has(e))e.classList.remove('dim126','gizli1115');for(const e of dim)if(!C126.dim.has(e))e.classList.add(Z===TOWN?'gizli1115':'dim126');C126.dim=dim;
 let hl=null;try{const it=nearestInter();if(it&&rc126(D.getElementById('ctx'))){for(const x of L)if(Math.hypot(x[0].x-it.x,x[0].z-it.z)<.7){hl=x[1];break;}}}catch(e){}
 if(hl!==C126.hl){if(C126.hl)C126.hl.classList.remove('hl126');if(hl)hl.classList.add('hl126');C126.hl=hl;}
 /* günlük hedef kartı: mobilde katlı başlar */const g=D.getElementById('gl14');if(g&&mob&&!g.dataset.k126){g.dataset.k126='1';g.classList.add('kat126');const h=g.querySelector('h4');if(h)h.addEventListener('click',ev=>{if(ev.target.closest('button'))return;g.classList.toggle('kat126');});}
 /* menü düğmesi: yazı tipinde ☰ yoksa boş görünüyordu → çizgi simgesi */const m=D.getElementById('bMenu26');if(m&&!m.querySelector('svg')){for(const n of [...m.childNodes])if(n.nodeType===3)n.remove();m.insertAdjacentHTML('afterbegin','<svg class="m81" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>');}
}
{let tick126=null;const run126=()=>{try{guard126();}catch(e){}};
 const sync126=()=>{if(document.hidden){if(tick126!==null){clearInterval(tick126);tick126=null;}}else if(tick126===null){tick126=setInterval(run126,300);}};
 document.addEventListener('visibilitychange',()=>{sync126();if(!document.hidden)run126();});sync126();}
/* masaüstünde "dokun" → "tıkla" (dokunmatik olmayan cihaz) */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(!document.body.classList.contains('mob')&&!matchMedia('(pointer:coarse)').matches){const b=document.getElementById('pBody');if(b)for(const e of b.querySelectorAll('.tip0,.tip small')){const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(n.nodeValue.includes('eşyaya dokun'))n.nodeValue=n.nodeValue.replace('eşyaya dokun','eşyaya tıkla');}}}catch(e){}return r;};}
/* İngilizce modda kalan arayüz metinleri (testçi 2026-12-08); uzun hikâye/diyalog metinleri bilerek Türkçe kalır */
if(typeof EN12D!=='undefined')Object.assign(EN12D.ui,{
 'Söküm, üretim, tavlama':'Salvage, crafting, tempering','Küre takası, iksirler':'Orb trade, potions','Kumar':'Gambling','Binek ahırı':'Mount stable',
 'Efsun · öz · mücevher · mitik':'Enchant · essence · jewels · mythic','Eşya dök · çekiç oyunu':'Cast items · hammer game',
 'Cephanelik':'Armory','Kodex':'Codex','Kalkan':'Shield','Kaçınma':'Evasion','Saldırı':'Attack','Büyü':'Spell','Saldırı gücü':'Attack power','Büyü gücü':'Spell power',
 '⇣ Sadece daha iyileri topla':'⇣ Only pick up upgrades','Sadece daha iyileri topla':'Only pick up upgrades','Boş':'Empty','Boş.':'Empty.',
 "İlah yolu · seviye 100'de açılır":'Path of the Gods · unlocks at level 100','Ateş Bilgesi':'Fire Sage','Buz Kalesi':'Ice Bastion','Savaş Ritmi':'War Rhythm','Kan Vahşeti':'Blood Frenzy','Fırtına Örtüsü':'Storm Veil',
 'Kalede beklenir':'Awaits in the keep','Meydan':'Square','Bir eşyaya tıkla':'Click an item','Bir eşyaya tıkla.':'Click an item.'});
