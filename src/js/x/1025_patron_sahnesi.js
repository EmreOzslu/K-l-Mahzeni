/* 1025 · Patron sahnesi: dövüşte aynı anda tek söz. Öncelik: içinde durduğun tehlike alanı (850) > görev ve faz (142 kuyruğu) > kritik haber (ntc10) > patronun lafı (602).
   "Patron uyandı" şeridi, patronu zaten tanıtan kart ya da başlık varken çıkmaz. Laf sırasını bekler, 7 sn'de sıra gelmezse söylenmez; patron çubuğunun altındaki özellik/görev satırına binmez; önemli bir şey gelince ekrandan çekilir.
   Kül Kasası dövüşün ortasında açılmaz: patron düşünce ya da odadan çıkınca sorulur.
   Yerdeki işaret öldürdüyse ölüm kartında tek satır: kim, hangi saldırı, nasıl kaçılırdı.
   Yalnız sunum: hasar, süre, ödül aynı. Kare başına DOM yazımı yok. Kapatma: ?c1025=0 */
const SAHNE1025=(()=>{
 const S={off:/[?&]c1025=0\b/.test(location.search),laf:null,kart:0,kasa:null,kat:-1,son:null,on:null,bic:'',alt:false,sus:0,dus:0,ert:0,t:0};
 const simdi=()=>performance.now(),T=(a,b)=>T16(a,b);
 const patron=()=>{if(S.off||typeof Z==='undefined'||!Z||!Z.enemies||Z.kind==='town')return false;for(const e of Z.enemies)if((e.boss||e.lord)&&!e.dead&&!e.gone&&!e.ally&&e.aggro)return true;return false;};
 /* patronun lafından önemli bir şey ekranda mı */
 const yuksek=()=>simdi()<S.kart||NTF10.ct>0||!!(Q142.A&&Q142.A.pri>=3)||!!(typeof HAMLE850!=='undefined'&&HAMLE850.S.inside>0);
 S.patron=patron;S.yuksek=yuksek;
 if(S.off)return S;
 /* 602 sorar: şimdi söyleyebilir miyim? Hayırsa sıraya yazılır (son laf öncekinin yerine geçer) */
 S.sira=(e,k)=>{if(k==='pdie'||k==='win'||!patron()||!yuksek())return true;S.laf={e,k,at:simdi()};S.ert++;return false;};
 {const _k=bossCard;bossCard=function(){S.kart=simdi()+3400;return _k.apply(this,arguments);};}
 {const _w=w1Title;w1Title=function(){if(patron())S.kart=Math.max(S.kart,simdi()+2800);return _w.apply(this,arguments);};}
 {const _n=ntfCrit10;ntfCrit10=function(txt,col,key){if(key==='boss'&&(simdi()<S.kart+5000||Z&&Z.lord&&!Z.lord.dead)){S.sus++;return;}return _n.apply(this,arguments);};}
 /* dövüşte kombo/güç balonu (önem 1) kuyruğu doldurup faz yazısını geciktirmesin */
 {const _q=q142;q142=function(key,pri){if(pri<=1&&(Q142.A||Q142.q.length)&&patron()){S.dus++;return;}return _q.apply(this,arguments);};}
 {const _m=modal;modal=function(h){if(typeof h==='string'&&h.includes('data-v80')&&(patron()||Z&&Z.lord&&!Z.lord.dead&&Z.lordArena)){/* bu katta zaten sorulduysa arenada ikinci kez sorulmaz */if(S.kat!==Z.floor)S.kasa={a:arguments,z:Z};return;}if(typeof h==='string'&&h.includes('data-v80')&&Z)S.kat=Z.floor;return _m.apply(this,arguments);};}
 /* son darbe: yalnız o an patlayan yer işaretinin biçimi sayılır (850 aynı işareti önceden de yoklar) */
 {const _t=teleHits;teleHits=function(o){const r=_t.apply(this,arguments);if(r&&o&&o.own==='e'&&o.t>=o.delay)S.bic=o.shape;return r;};}
 ON.add('hurt',(d,src,el,kind)=>{S.on={n:src?(src.champ||src.name||src.d&&src.d.n||''):'',b:S.bic,k:kind,at:simdi()};S.bic='';},-100,'sahne1025');
 ON.add('hurtSon',(src,k)=>{if(k>0&&S.on)S.son=S.on;S.on=null;},-100,'sahne1025');
 const KAC={circle:['çember saldırısı','circle attack','İşaretli alandan çıkmalıydın','You had to leave the marked area'],ring:['halka saldırısı','ring attack','İç boşluğa girmeliydin','You had to step inside the ring'],
  cone:['yay saldırısı','cone attack','Yana çıkmalıydın','You had to step to the side'],line:['hat saldırısı','line attack','Çizginin dışına çıkmalıydın','You had to step off the line']};
 /* ölüm kartı açılınca (684'ten sonra): yer işareti öldürdüyse onun iki satırı yerine tek hüküm; patronun lafı kartın üstünde kalmaz */
 {const o=document.getElementById('deadO');let acik=false;if(o)new MutationObserver(()=>{const v=!o.classList.contains('hide');if(v===acik)return;acik=v;if(!v)return;
  try{if(typeof BK602!=='undefined'&&BK602.S.el){BK602.S.hideT=0;BK602.S.el.classList.remove('on');}
   const q=S.son,k=q&&simdi()-q.at<120000&&q.k==='aoe'&&KAC[q.b],el=document.getElementById('olum684');S.son=null;if(!k||!el)return;
   const p=document.createElement('p'),b=document.createElement('b');p.className='son1025';b.textContent=T('Seni düşüren: ','What felled you: ');p.append(b,(q.n&&q.n!==P.lastKiller?q.n+' · ':'')+T(k[0],k[1])+'. '+T(k[2],k[3])+'.');el.replaceChildren(p);}catch(_){}}).observe(o,{attributes:true,attributeFilter:['class']});}
 XTICK.push(()=>{const n=simdi();if(n<S.t)return;S.t=n+150;/* gerçek saat: ağır çekimde de gecikmez */
  if(S.kasa&&!PANEL&&!BOON_OPEN&&!patron()&&!(Z&&Z.lord&&!Z.lord.dead&&Z.lordArena)){const q=S.kasa;S.kasa=null;if(Z)S.kat=Z.floor;if(P&&!P.dead&&Z&&Z.kind==='dungeon')modal.apply(null,q.a);}
  if(typeof BK602==='undefined')return;const y=yuksek(),b=Z&&Z.lord&&Z.lord.e,g=!!(b&&!b.dead&&Z.lordArena)||patron();
  if(S.alt!==g){S.alt=g;document.body.classList.toggle('gorev1025',g);}/* dövüşte bir iki kez */
  if(y&&BK602.S.hideT&&patron()){BK602.S.hideT=0;BK602.S.el.classList.remove('on');}
  if(S.laf&&!y){const q=S.laf;S.laf=null;if(simdi()-q.at<7000&&q.e&&!q.e.dead)BK602.show(q.e,q.k,true);}else if(S.laf&&simdi()-S.laf.at>7000)S.laf=null;});
 return S;
})();
