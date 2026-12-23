/* 994 · İniş paneli: kuyunun kendisi menüdür. Solda duvar, zincir ve seçilen kata inen kafes; kontrol noktaları kuyunun ışıklı pencereleri.
   Sağda dört sekme (İniş, Zorluk, Özel inişler, Sıralama) ve her zaman yerinde duran tek büyük "in" düğmesi.
   Kural, kilit ve kayıt eskisi gibi: kontrol noktalarının özgün düğmeleri (626) gizli durur ve onlara basılır; zorluk ve koşular 765'in kapılarından geçer.
   626'nın renderPanel'i çağırır, yeni sarmalayıcı yok. Çizim yalnız panel açılınca ve seçim değişince. Kapatma: ?c994=0 (626 + 765 görünüşü) */
const INIS994=(()=>{
 const AK=acik710(994),T=(a,b)=>T16(a,b),U={owner:null,sek:'in',f:0,on:0,kay:0,old:false,ac:false,s:''},S={n:0,err:0};
 const DUR=[1,5,10,15,20,25,30,35,40,45,50],pad=v=>String(v).padStart(2,'0'),K=()=>typeof KAFES765!=='undefined'&&KAFES765.on()&&!guestNet()?KAFES765:null;
 const I={
  in:'<path d="M12 3v13M6.5 11 12 16.5 17.5 11M5 20.5h14"/>',yuk:'<path d="M8 8a4 4 0 1 1 8 0M5.5 8h13l2 12.5h-17z"/>',ozel:'<path d="M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6L12 16.6 6.6 19.6l1.2-6L3.300 9.400l6.100-.8z"/>',tab:'<path d="M4 20.500V11h5v9.500M9.500 20.500V4.500h5v16M15 20.500V8.500h5v12"/>',
  can:'<path d="M12 20S4 14.800 4 9.200A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.200C20 14.800 12 20 12 20z"/>',vur:'<path d="M5 19 16.500 7.500M14 4l6 6M4 16l4 4"/>',gan:'<path d="M4 10h16v10H4zM4 10l2-5h12l2 5M12 10v5"/>',xp:'<path d="M12 4v16M6 10l6-6 6 6"/>',kilit:'<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>',
  t:'<path d="M12 3l7 5-2.500 12h-9L5 8zM12 3v17"/>',m:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.500"/>',n:'<path d="M5 12a7 7 0 0 1 14 0v4l-3 1.500V20H8v-2.500L5 16zM9 12.500h.1M15 12.500h.1"/>',l:'<path d="M12 3 5 8v8l7 5 7-5V8zM12 8v5M12 16v.1"/>',
  son:'<path d="M7 8.500c-5 0-5 7 0 7 4 0 6-7 10-7 5 0 5 7 0 7-4 0-6-7-10-7z"/>',hiz:'<circle cx="12" cy="13.500" r="7"/><path d="M12 13.500V9M10 3h4M12 3v3.500"/>',yasa:'<path d="M12 4v16M6 20h12M5 7h14M5 7l-2.500 6h5zM19 7l-2.500 6h5z"/>',sefer:'<path d="M6 21V4M6 5h12l-3 4 3 4H6"/>',cukur:'<ellipse cx="12" cy="7" rx="8" ry="3"/><path d="M4 7c0 6 3 13 8 13s8-7 8-13"/>',sinav:'<path d="M12 3 4.500 6v6c0 5 3.500 7.500 7.500 9 4-1.500 7.500-4 7.500-9V6zM9 12l2.200 2.200L15.500 10"/>'};
 const ic=(k,c)=>`<svg class="${c||'q4i'}" viewBox="0 0 24 24" aria-hidden="true">${I[k]||''}</svg>`;
 const kat=f=>T(floorFF(f)+'. kat','Floor '+floorFF(f)),ses=k=>{try{sfx(k||'ui_tab');}catch(e){}};
 const bolge=()=>typeof semanticLabel473==='function'?semanticLabel473(ACTS[U.b].n):ACTS[U.b].n;
 /* ---------- kuyu ---------- */
 const yer=i=>9+i*8.1;/* % · 11 durak */
 function kafes(){const k=K(),e=k?k.etki():{yuk:0},L=k&&k.lanetOk()?k.rec().l.length:0,c=k?ct63().k:'yok',nm=k&&ch25().nm&&k.kabusOk(),kn=(x,d)=>d?`<path d="M${x} 74v9" class="q4z"/>${d}`:'';
  return `<svg viewBox="0 0 100 118" aria-hidden="true"><path class="q4z" d="M50 0v14"/><path class="q4d" d="M18 36Q50 2 82 36M14 36h72M18 36v38M32 30v44M50 26v48M68 30v44M82 36v38M12 74h76M16 55h68"/><path class="q4a" d="M42 48q8-15 16 0v14H42z"/>
   ${kn(22,P.tier>0?`<path class="q4t" d="M15 83h14l3 11-5 10H17l-5-10z"/>`:'')}${kn(42,c!=='yok'?`<circle class="q4m" cx="42" cy="93" r="9"/><circle class="q4k" cx="42" cy="93" r="4"/>`:'')}${kn(61,nm?'<path class="q4n" d="M52 92a9 9 0 0 1 18 0v7l-4 2v4H56v-4l-4-2zM57 93h3M62 93h3"/>':'')}${kn(80,L?Array.from({length:L},(_,i)=>`<path class="q4l" d="M${75+(i%2)*2} ${83+i*10}h9l3 5-4 4h-8l-2-4z"/>`).join(''):'')}</svg>`;}
 function kuyu(D,enD){const s=D.findIndex(d=>d.f===U.f),e=D.reduce((a,d,i)=>d.ok?i:a,0);
  return `<div class="q4ku"><div class="q4du" aria-hidden="true"></div><div class="q4zi" aria-hidden="true"></div><div class="q4yo" aria-hidden="true" style="height:${yer(e)}%"></div>
   <div class="q4kf" style="--y:${yer(Math.max(0,s))}%">${kafes()}</div>
   <div class="q4ds" role="listbox" aria-label="${T('Kontrol noktaları','Checkpoints')}">${D.map((d,i)=>{const b=d.ff===25||d.ff===50;return `<button type="button" role="option" class="q4st ${i&1?'q4sa':'q4so'}${b?' q4bo':''}${d.ok?'':' q4ki'}${i===e?' q4en':''}" style="top:${yer(i)}%" data-w626-f="${d.f}" ${d.ok?'':'disabled'} aria-pressed="${d.f===U.f}" aria-selected="${d.f===U.f}" aria-label="${kat(d.f)}${b?' · '+T('patron','boss'):''}${d.ok?'':' · '+T('kilitli','locked')}"><b>${d.ff}</b>${b?`<small>${T('Patron','Boss')}</small>`:''}</button>`;}).join('')}</div></div>`;}
 /* ---------- sekme: iniş ---------- */
 const temiz=h=>{const d=document.createElement('i');d.innerHTML=h;return d;};
 function patron(f){const d=temiz(wpCard10(f)),b=d.querySelector('.wpt10>b'),p=d.querySelector('p:not(.wpr10)'),o=d.querySelector('.wpr10');return{ad:b?b.textContent:'',soz:p?p.textContent:'',odul:o?o.textContent:''};}
 function inis(D){const f=U.f,ff=floorFF(f),al=floorAlvl(f),b=ff===25||ff===50,fark=al-(P.lvl||1),zor=fark<=0?['q4kl',T('Rahat','Comfortable')]:fark<=3?['q4dn',T('Dengi dengine','Even match')]:['q4zr',T('Zorlu','Dangerous')],sn=D.find(d=>!d.ok),B=b?patron(f):null,en=Math.max(1,P.maxFloor||1);
  /* duraktan sonraki katlar: ulaşılanların adı, gerisi karanlık */
  let yol='';if(!b||ff<50){const L=[];for(let g=f+1;g<f+5&&floorFF(g)>1;g++){if(floorFF(g)%5===0)break;let ad='';try{if(g<=en&&typeof DESEN767!=='undefined'){const c=DESEN767.cumle(g);if(c)ad=T(c.n[0],c.n[1]);}}catch(e){}L.push(`<li class="${ad?'':'q4gi'}"><i>${floorFF(g)}</i>${ad?esc(ad):T('Karanlık','Unlit')}</li>`);}if(L.length)yol=`<div class="q4yl"><h4>${T('Bu duraktan sonra','Below this stop')}</h4><ol>${L.join('')}</ol></div>`;}
  return `<div class="q4bas"><small>${esc(bolge())}</small><h3>${ff===1?T('Kuyunun ağzı','The mouth of the well'):b?esc(B.ad):T(ff+'. kat durağı','Floor '+ff+' landing')}</h3></div>
   <div class="q4oz"><span>${ic('in')}<small>${T('Alan seviyesi','Area level')}</small><b>${al}</b></span><span class="${zor[0]}">${ic('vur')}<small>${T('Sana göre','For you')}</small><b>${zor[1]}</b></span><span>${ic('tab')}<small>${T('En derin','Deepest')}</small><b>${kat(en)}</b></span></div>
   ${b?`<div class="q4pt">${B.soz?`<p>${esc(B.soz)}</p>`:''}${B.odul?`<small>${esc(B.odul)}</small>`:''}</div>`:''}${yol}
   ${sn?`<p class="q4ip">${ic('kilit')}${T(`Sonraki durak ${sn.ff}. katta açılır.`,`The next landing opens on floor ${sn.ff}.`)}</p>`:''}<div class="q4haz w627route"></div>
   <details class="q4es" ${U.old?'open':''}><summary>${T('Kestirmeler ve kat kodu','Shortcuts and floor code')}</summary></details>`;}
 /* ---------- sekme: zorluk ---------- */
 const dug=(k,v,t,c,off)=>`<button type="button" class="${c||''}" data-k765="${k}:${v}" ${c&&/\bon\b/.test(c)?'aria-pressed="true"':''} ${off?'disabled':''}>${t}</button>`;
 function zorluk(k){const e=k.etki(),t=TIERS[P.tier]||TIERS[0],c=ct63().k,nm=ch25().nm,r=k.rec(),nx=TIERS[(P.tier||0)+1],son=(P.tier||0)+1>=P.tiersOpen;
  const kt=(i,ad,alt,ko,a)=>`<div class="q4tk${a?' q4as':''}">${ic(i,'q4bi')}<div><b>${ad}</b><small>${alt}</small></div><div class="q4ko">${ko}</div></div>`;
  let h=`<p class="q4gi1">${T('Kafese ne kadar ağır taş asarsan aşağısı o kadar sert, ganimet o kadar bol olur.','The heavier the stones on the cage, the harsher the depths and the richer the loot.')}</p>`;
  h+=kt('t',T('Dünya kademesi','World tier'),`${T('Direnç','Resistance')} ${t.res}% · ${T('tecrübe','experience')} ×${k.N(t.xp)}${son&&nx?'<br>'+esc(T(nx.rq||'Üst kademe kapalı.','The next tier is still locked.')):''}`,dug('t','-1','−','q4ks',!(P.tier>0))+`<strong>${esc(t.n)}</strong>`+dug('t','1','+','q4ks',son||!nx),P.tier>0);
  if(k.muhurOk())h+=kt('m',T('Mühür','Seal'),c==='yok'?T('Kese her zamanki gibi.','Your purse stays as it is.'):`${T('Kese','Purse')} ×${k.N(CT63[c].kese)} · ${T('ganimet','loot')} ${yz(CT63[c].wq)}${c==='kapak'?'<br>'+T('Ölürsen bulduğunun yarısı yanar.','Die and half your finds burn.'):''}`,`<div class="q4sg">${[['yok',T('Yok','None')],['konsey',T('Konsey','Council')],['kapak',T('Kapakçı','Lidkeeper')]].map(([x,n])=>dug('m',x,n,c===x?'on':'')).join('')}</div>`,c!=='yok');
  if(k.kabusOk())h+=kt('n',T('Kâbus taşı','Nightmare stone'),T('Can +%60, vuruş +%40. Her ölü altın bırakır.','Life +60%, blows +40%. Every kill drops gold.'),dug('n','1',nm?T('İndir','Take down'):T('As','Hang'),nm?'on':''),nm);
  if(k.lanetOk())h+=kt('l',`${T('Lanet taşları','Curse stones')} <em>${r.l.length}/${k.MAXL}</em>`,r.l.length?`${LANET730.ad(r.l)}<br>${T('ganimet','loot')} ${yz(LANET730.yuk(r.l)*k.PAY)}`:T('Kaleye dönene kadar seninle gelir.','They stay with you until you return.'),dug('l','ac',k.U.sec?T('Kapat','Close'):T('Seç','Choose'),k.U.sec?'on':''),r.l.length>0)
   +(k.U.sec?`<div class="q4ln">${Object.keys(LANET730.L).map(x=>{const l=LANET730.L[x];return dug('c',x,`<b>${l.n}</b><span>${l.d}</span><em>${T('yük','load')} ${l.y}</em>`,r.l.includes(x)?'on':'');}).join('')}</div>`:'');
  return h;}
 /* ---------- sekme: özel inişler ---------- */
 function ozel(k){const L=Object.keys(k.KOSU),ac=L.filter(x=>k.KOSU[x].ok());if(!ac.includes(k.U.k))k.U.k=ac[0]||'';const q=k.KOSU[k.U.k];
  let h=`<div class="q4kz">${L.map(x=>{const o=k.KOSU[x],a=ac.includes(x);if(!a&&!o.kilit)return'';return `<button type="button" class="q4kr${k.U.k===x?' on':''}" data-k994="${x}" ${a?'':'disabled'} aria-pressed="${k.U.k===x}">${ic(a?x:'kilit','q4bi')}<b>${o.n}</b><small>${a?o.d:o.kilit}</small></button>`;}).join('')}</div>`;
  if(q){const o=q.sec(),i=q.bilgi();if(!o.some(a=>a[0]===U.s&&!a[2]))U.s=(o.find(a=>!a[2])||[''])[0];
   h+=`<div class="q4sc">${i?`<p>${i}</p>`:''}${o.length?`<div class="q4sg">${o.map(([v,n,x])=>`<button type="button" data-s994="${v}" class="${U.s===v?'on':''}" aria-pressed="${U.s===v}" ${x?'disabled':''}>${n}</button>`).join('')}</div>`:''}${q.yaris&&(ch25().nm||k.rec().l.length)?`<small>${T('Bu yarışta Kâbus ve lanet taşları sayılmaz.','Nightmare and curse stones do not count in this race.')}</small>`:''}${q.tablo?dug('b','1',ic('tab')+T('Tabloyu aç','Open the board'),'q4tb'):''}</div>`;}
  return h;}
 /* ---------- sekme: sıralama ---------- */
 function sira(){const d=dpX17(),R=DPLB17.rows.filter(r=>r&&typeof r.n==='string'&&Number.isFinite(+r.s));
  return `<div class="q4rk"><span><small>${T('Bu haftaki rekorun','Your best this week')}</small><b>${fmtN(d.best||0)} DP</b></span><button type="button" data-rk17="f" ${DPLB17.busy?'disabled':''}>${DPLB17.busy?T('Yükleniyor…','Loading…'):T('Tabloyu yenile','Refresh board')}</button></div>
   ${R.length?`<ol class="q4sr">${R.slice(0,10).map((r,i)=>`<li class="${r.n===P.name?'q4be':''}"><i>${i+1}</i><b>${esc(r.n.slice(0,24))}</b><span>${r.f?kat(+r.f):'—'}</span><em>${fmtN(+r.s)} DP</em></li>`).join('')}</ol>`:`<p class="q4bos">${T('Bu haftanın sıralamasını görmek için tabloyu yenile.','Refresh the board to see this week’s standings.')}</p>`}
   <p class="q4gi1">${T('Puan, indiğin kat ile dünya kademesinin çarpımıdır. Her hafta sıfırlanır.','Points are your floor multiplied by your world tier. They reset every week.')}</p>`;}
 const yz=v=>T('+%'+v,'+'+v+'%'),fmtN=v=>Number(v||0).toLocaleString(T('tr-TR','en-US'));
 /* ---------- alt şerit ---------- */
 function alt(k){let ad,kl=false,oz=U.sek==='oz'&&k&&k.KOSU[k.U.k];if(oz){ad=oz.n;kl=!!(oz.bitti&&oz.bitti());}else ad=kat(U.f);
  const e=k&&k.etki(),N=v=>k.N(v);
  return `<div class="q4et">${e?`<span title="${T('Düşman canı','Enemy life')}">${ic('can')}<small>${T('Can','Life')}</small><b>×${N(e.hp)}</b></span><span title="${T('Düşman vuruşu','Enemy blows')}">${ic('vur')}<small>${T('Vuruş','Blows')}</small><b>×${N(e.dmg)}</b></span><span class="q4g" title="${T('Ganimet','Loot')}">${ic('gan')}<small>${T('Ganimet','Loot')}</small><b>×${N(e.drop)}</b></span>`:''}</div>
   <button type="button" class="q4git" ${oz?'data-g994="1"':'data-w626-go="1"'} ${kl||!U.f&&!oz?'disabled':''}><small>${oz?T('Başlat','Start'):T('Mahzene in','Descend')}</small><b>${esc(ad)}</b>${ic('in')}</button>`;}
 /* ---------- kurulum ---------- */
 function kur(B,panel){
  if(!AK||!P||!B)return false;const g0=B.querySelector('.w626legacy');let O=g0;if(!O){O=document.createElement('div');O.className='w626legacy';while(B.firstChild)O.appendChild(B.firstChild);}
  const parca=[...O.querySelectorAll('.wpa')],ilk=O.querySelector('.firstWell234 [data-wp="1"]');if(!parca.length&&!ilk)return geri(B,O);
  if(U.owner!==P)Object.assign(U,{owner:P,sek:'in',f:0,b:0,old:false});
  if(!parca.length)U.b=0;else{const m=Math.max(0,Math.min(parca.length-1,floorAct(Math.max(1,P.maxFloor||1))));if(U.b==null||U.b>=parca.length)U.b=m;}
  /* 25 ve 50. kat düğmeleri onay kartı açar; burada kart sekmenin kendisi olduğu için doğrudan inilir */
  const kap=f=>{if(!parca.length)return f===1?ilk:null;for(const b of parca[U.b].querySelectorAll('[data-wp],[data-wpc10]'))if(!b.disabled&&+(b.dataset.wp||b.dataset.wpc10)===f)return b;return null;};
  const D=DUR.map(ff=>{const f=U.b*FLOORS_PER_ACT+ff;return{ff,f,ok:!!kap(f)};});if(!D.some(d=>d.ok&&d.f===U.f))U.f=(D.filter(d=>d.ok).pop()||{f:0}).f;if(!U.f)return geri(B,O);
  const k=K(),dolu=!!(k&&k.acikP());if(!dolu&&(U.sek==='zo'||U.sek==='oz'))U.sek='in';if(k&&k.U.iste){U.sek='oz';k.U.iste=0;}
  const yk=dolu?k.etki().yuk:0,SK=[['in',T('İniş','Descent'),''],...(dolu?[['zo',T('Zorluk','Difficulty'),yk||''],['oz',T('Özel inişler','Special runs'),'']]:[]),['sr',T('Sıralama','Rankings'),'']],SI={in:'in',zo:'yuk',oz:'ozel',sr:'tab'};
  const w=document.createElement('div');w.className='k994 w626';/* w626/w627route: 962 hazırlık özeti buraya takılır */w.dataset.sek=U.sek;
  w.innerHTML=kuyu(D)+`<section class="q4sg0"><nav role="tablist">${SK.map(([x,n,r])=>`<button type="button" role="tab" data-t994="${x}" aria-selected="${U.sek===x}">${ic(SI[x])}<span>${n}</span>${r!==''?`<em>${r}</em>`:''}</button>`).join('')}</nav><div class="q4ic0" role="tabpanel">${U.sek==='zo'?zorluk(k):U.sek==='oz'?ozel(k):U.sek==='sr'?sira():inis(D)}</div><footer>${alt(dolu?k:null)}</footer></section>`;
  const gz=document.createElement('div');gz.hidden=true;gz.className='q4gz';const es=w.querySelector('.q4es');
  /* özgün düğmeler: kestirme ve kod "Kestirmeler"de görünür, durak listesi gizli kalır */
  (es||gz).appendChild(O);if(!es){gz.innerHTML='<div class="w627route"></div>';w.appendChild(gz);}O.querySelectorAll('.wpa,.deep76,.wpc10,.firstWell234').forEach(x=>{x.hidden=true;x.style.display='none';});{const s=O.querySelector('.sub');if(s&&!/kod|code|Kestirme|Shortcut/i.test(s.textContent))s.style.display='none';}
  const kaf=w.querySelector('.q4kf'),y1=kaf.style.getPropertyValue('--y');if(U.y0&&U.y0!==y1){kaf.style.setProperty('--y',U.y0);requestAnimationFrame(()=>requestAnimationFrame(()=>kaf.style.setProperty('--y',y1)));}else if(!U.y0){kaf.style.setProperty('--y','-14%');requestAnimationFrame(()=>requestAnimationFrame(()=>kaf.style.setProperty('--y',y1)));}U.y0=y1;
  B.replaceChildren(w);panel.classList.remove('well626');panel.classList.add('inis994');panel.classList.toggle('kafes765',dolu);S.n++;if(k)k.U.son=[w];
  const ic0=w.querySelector('.q4ic0');if(U.kay&&U.ks===U.sek)ic0.scrollTop=U.kay;U.ks=U.sek;ic0.addEventListener('scroll',()=>{U.kay=ic0.scrollTop;},{passive:true});
  if(es)es.ontoggle=()=>{U.old=es.open;};
  const yeni=()=>renderPanel();
  w.querySelectorAll('[data-t994]').forEach(b=>b.onclick=()=>{if(U.sek===b.dataset.t994)return;U.sek=b.dataset.t994;U.kay=0;ses();yeni();document.querySelector(`#pBody [data-t994="${U.sek}"]`)?.focus({preventScroll:true});});
  w.querySelectorAll('[data-w626-f]:not([disabled])').forEach(b=>b.onclick=()=>{const f=+b.dataset.w626F;if(f===U.f&&U.sek==='in')return;U.f=f;if(U.sek!=='zo')U.sek='in';U.kay=0;ses('chain');yeni();});
  w.querySelectorAll('[data-k765]').forEach(b=>b.onclick=()=>{const s=b.dataset.k765,i=s.indexOf(':');k.bas(s.slice(0,i),s.slice(i+1));});
  w.querySelectorAll('[data-k994]').forEach(b=>b.onclick=()=>{k.U.k=b.dataset.k994;U.s='';ses();yeni();});
  w.querySelectorAll('[data-s994]').forEach(b=>b.onclick=()=>{U.s=b.dataset.s994;ses();yeni();});
  w.querySelectorAll('[data-w626-go]').forEach(g=>g.onclick=()=>{const b=kap(U.f);if(!b||b.disabled)return;const f=U.f;if(b.dataset.wpc10){/* patron katı: 10'un kartındaki "Mahzene Gir" ile aynı düğme */const h=document.createElement('div');h.innerHTML=wpCard10(f);gz.appendChild(h);if(!gz.isConnected)w.appendChild(gz);bindNpc(h);h.querySelector('[data-wp]').click();}else b.click();});
  w.querySelectorAll('[data-g994]').forEach(o=>o.onclick=()=>k.in_(k.U.k,U.s));
  return true;}
 function geri(B,O){while(O.firstChild)B.appendChild(O.firstChild);O.remove();return false;}
 function kapat(){U.y0=null;U.kay=0;U.sek='in';U.f=0;U.b=null;const p=document.getElementById('panel');if(p)p.classList.remove('inis994');}
 return{AK,U,S,kur,kapat,DUR};})();
