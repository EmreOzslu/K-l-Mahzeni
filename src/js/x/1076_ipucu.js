/* 1076 · Üstüne gelince açıklama (Emre, 24 Ara: "mouse'la skill'in üzerinde bir saniye bekleyince ne işe yaradığı gözüksün").
   Fare bir düğmenin üstünde ~0,7 sn durursa kısa kart açılır: ne yapar, hasar, bedel, bekleme; kullanılamıyorsa nedeni.
   Beklemeye devam edersen ayrıntı kendiliğinden açılır (element dağılımı, kritik, destek taşları). Tuş ezberi yok.
   Bir kart açıkken yandaki düğmeye geçince beklemeden değişir. HUD düğmeleri burada tanımlı; panellerdeki title'ların hepsi aynı kartla gösterilir.
   Dokunmatikte yalnız panelde, title'ı olan düğmeye basılı tutunca açılır (beceri tuşu basılınca vurduğu için HUD'da yok).
   Oyun kuralına dokunmaz; fare kıpırdamadıkça iş yapmaz. Ayar: SET.ip1076 (ms; 0 = kapalı). Kapatma: ?c1076=0 */
const IP1076=(()=>{
 const off=/[?&]c1076=0\b/.test(location.search),T=(a,b)=>T16(a,b);
 const S={el:null,kart:null,ac:0,ay:0,yen:0,son:0,acik:false,ayr:false,ttl:'',yut:0};
 let lp=0,lpClose=0,lx=0,ly=0;
 function touchStop(){clearTimeout(lp);clearTimeout(lpClose);lp=lpClose=0;}
 const gec=()=>off?0:SET.ip1076==null?700:+SET.ip1076||0;
 const n0=v=>Math.round(v).toLocaleString(typeof LANG12!=='undefined'&&LANG12==='en'?'en':'tr');
 const n1=v=>{const s=(Math.round(v*10)/10).toString();return typeof LANG12!=='undefined'&&LANG12==='en'?s:s.replace('.',',');};
 const EL={phys:['fiziksel','physical'],fire:['ateş','fire'],cold:['soğuk','cold'],light:['yıldırım','lightning']};
 const TG={attack:['saldırı','attack'],spell:['büyü','spell'],melee:['yakın','melee'],area:['alan','area'],projectile:['mermi','projectile'],chain:['zincir','chain'],dot:['süreli','over time'],totem:['totem','totem'],trap:['tuzak','trap'],minion:['minyon','minion'],curse:['lanet','curse'],warcry:['nara','warcry'],orbit:['yörünge','orbit']};
 const ad=o=>o?T(o[0],o[1]):'';
 const kaynak=()=>ST.bloodMagic?T('can','life'):ST.rage?T('öfke','rage'):T('mana','mana');
 const tus=id=>{const k=document.querySelector(id+' .k');return k?k.textContent.trim():'';};
 /* ---- kart içerikleri: {b başlık, k tuş, r renk, s alt satır, d açıklama, c [[ad,değer]], u uyarı, x ayrıntı satırları} ---- */
 function beceri(i,sec){
  const key=sec||P.load[i],k=sec?'':tus('#s'+i);
  if(!key||!SKILLS[key])return{b:T('Boş beceri yuvası','Empty skill slot'),k,d:T('Beceriler panelinden (K) buraya bir beceri koy.','Put a skill here from the Skills panel (K).')};
  const s=SKILLS[key],si=skillInst(key),pk=si.pk,c=[],x=[],cd=P.cds[key]||0,bek=(s.cd||0)*(1-Math.min(50,ST.cdr||0)/100);
  if(si.total>=1)c.push([T('Vuruş','Hit'),n0(si.total)]);
  if(si.cost>=1)c.push([T('Bedel','Cost'),n0(si.cost)+' '+kaynak()]);else if(s.gen)c.push([T('Kazanç','Gain'),'+'+n0(s.gen)+' '+kaynak()]);
  if(bek>0)c.push([T('Bekleme','Cooldown'),n1(bek)+T(' sn',' s')]);
  if(si.total>=1){
   const L=['phys','fire','cold','light'].filter(e=>pk[e]>=1);if(L.length>1)x.push([T('Hasarın içi','Damage split'),L.map(e=>`<i style="color:${ELC[e]}">${n0(pk[e])} ${ad(EL[e])}</i>`).join(' + ')]);
   x.push([T('Kritik','Critical'),T('%'+n1(si.crit),n1(si.crit)+'%')+' · ×'+n1(ST.critM)]);
  }
  const t=(s.tags||[]).map(q=>ad(TG[q])||q);if(t.length)x.push([T('Türü','Type'),t.join(', ')]);
  const des=(P.sup[key]||[]).filter(Boolean).map(it=>SUPP[it.sk]).filter(Boolean);
  for(const q of des)x.push(['◆ '+esc(q.n),esc(q.d)]);
  const bos=supN155(key)-des.length;if(bos>0)x.push([T('Destek taşı','Support gem'),bos+T(' yuva boş',bos>1?' sockets empty':' socket empty')]);
  let u='';const eks=si.cost-(ST.bloodMagic?P.hp-1:P.mp);
  if(sec)u=P.lvl<s.lvl?T(`Seviye ${s.lvl}'de açılır`,`Unlocks at level ${s.lvl}`):'';
  else if(cd>.05)u=T(`${n1(cd)} sn sonra hazır`,`Ready in ${n1(cd)} s`);
  else if(eks>.5)u=T(`${n0(Math.ceil(eks))} ${kaynak()} eksik`,`${n0(Math.ceil(eks))} more ${kaynak()} needed`);
  return{b:s.n,k,r:ELC[s.el],s:ad(EL[s.el]),d:s.d,c,u,x};}
 function iksir(i){const v=Math.floor(P.fl[i]),mx=P.flMax,o={k:tus('#f'+i),c:[[T('Kalan','Left'),v+' / '+mx]],u:v<1?T('Boş. Düşman öldürdükçe dolar.','Empty. Refills as you kill.'):''};
  return i?{...o,b:T('Kaynak iksiri','Resource flask'),r:'#7fb0ff',d:T(`1,2 saniyede ${ST.rage?50:n0(ST.maxMp*.6)} ${kaynak()} verir.`,`Restores ${ST.rage?50:n0(ST.maxMp*.6)} ${kaynak()} over 1.2 seconds.`)}
   :{...o,b:T('Can iksiri','Health flask'),r:'#ff7a68',d:T(`1,2 saniyede ${n0(ST.maxHp*flaskHeal())} can verir, üstündeki ateşi söndürür.`,`Heals ${n0(ST.maxHp*flaskHeal())} over 1.2 seconds and puts out fire.`)};}
 const yuz=v=>T('%'+n0(v),n0(v)+'%');
 function can(){const R=ST.res||{};return{b:T('Can','Life'),r:'#ff7a68',c:[[T('Can','Life'),n0(P.hp)+' / '+n0(ST.maxHp)],...(ST.maxEs>0?[[T('Kalkan','Shield'),n0(P.es||0)+' / '+n0(ST.maxEs)]]:[]),[T('Zırh','Armour'),n0(ST.armor)]],d:T('Sıfırlanırsa ölürsün. Kalkan candan önce erir.','You die at zero. Shield is spent before life.'),
   x:['fire','cold','light'].filter(e=>isFinite(R[e])).map(e=>[T(EL[e][0]+' direnci',EL[e][1]+' resistance'),yuz(R[e])])};}
 function guc(){const rg=!!ST.rage;return{b:rg?T('Öfke','Rage'):'Mana',r:rg?'#ff9a5a':'#7fb0ff',c:[[T('Şu an','Now'),n0(P.mp)+' / '+n0(ST.maxMp)]],d:rg?T('Becerilerin yakıtı. Temel vuruşla dolar.','Fuels your skills. Basic hits build it.'):T('Büyülerin yakıtı. Temel okla ve zamanla dolar.','Fuels your spells. Basic bolts and time restore it.')};}
 function hamle(){const m=typeof HAMLE980!=='undefined'&&HAMLE980.secili&&HAMLE980.secili();if(!m)return null;
  return{b:T(m.ad[0],m.ad[1]),k:tus('#hm980')||(document.querySelector('#hm980 kbd')||{}).textContent||'',r:'#e6b46a',d:m.d?T(m.d[0],m.d[1]):'',c:m.cd?[[T('Bekleme','Cooldown'),m.cd+T(' sn',' s')]]:[],u:m.b>.05?T(`${n1(m.b)} sn sonra hazır`,`Ready in ${n1(m.b)} s`):'',x:[[T('Değiştir','Change'),T('basılı tut, çarktan seç','hold and pick from the wheel')]]};}
 const HUD={
  '#s0':()=>beceri(0),'#s1':()=>beceri(1),'#s2':()=>beceri(2),'#s3':()=>beceri(3),'#s4':()=>beceri(4),'#f0':()=>iksir(0),'#f1':()=>iksir(1),'#oH':can,'#oM':guc,'#hm980':hamle,
  '#sR':()=>({b:T('Takla','Dodge'),k:tus('#sR'),d:T('Kısa süre vurulmazsın. Kırmızı işaretin dışına atlamak için kullan.','You cannot be hit for a moment. Use it to leave red warning marks.'),x:[[T('Basılı tut','Hold'),T('koş','sprint')]]}),
  '#sT':()=>({b:T('Kale kapısı','Town portal'),k:tus('#sT'),d:Z&&Z.kind==='town'?T('Kaldığın kata geri götürür.','Takes you back to the floor you left.'):T('Kaleye döner. Kat seni bekler.','Returns to the keep. The floor waits for you.')}),
  '#bInv':()=>({b:T('Çanta','Inventory'),k:tus('#bInv'),d:T('Eşyalarını gör, kuşan, sat. Yeşil ok seninkinden iyi demek.','See, equip and sell items. A green arrow means better than yours.')}),
  '#bSk':()=>({b:T('Beceriler','Skills'),k:tus('#bSk'),d:T('Hangi beceri hangi tuşta, destek taşları ve auralar.','Which skill sits on which key, support gems and auras.')}),
  '#bPas':()=>({b:T('Yükseliş','Ascendancy'),k:tus('#bPas'),d:T('Kalıcı güçlenmelerini seç.','Choose your permanent upgrades.')}),
  '#fk952':()=>({b:T('Feneri kıs','Dim lantern'),d:T('Işığın azalır, düşman seni geç fark eder.','Less light, and enemies notice you later.')}),
  '#bReinf':()=>({b:T('Takviye','Reinforcements'),k:'B',d:T('Kısa süreliğine yanına yardım çağırır.','Calls help to your side for a short time.')}),
  '#mmw':()=>({b:T('Harita','Map'),k:'M',d:T('Tıklayınca büyür. Işıklı ok sıradaki yeri gösterir.','Click to enlarge. The bright arrow marks where to go next.')})
 };
 const SEC=Object.keys(HUD).join(',');
 function hedef(t,dokun){if(!t||!t.closest)return null;
  if(!dokun){const h=t.closest(SEC);if(h)return h;}
  const e=t.closest('[title],[data-ip1076]');if(!e||e.closest('iframe,#ip1076'))return null;if(e.dataset.cur14||e.closest('#xhud2'))return null;/* kendi kartı olanlar (r3, 48_ui2) */
  return dokun&&!e.closest('#panel')?null:e;}
 function icerik(e){const id='#'+e.id;if(e.id&&HUD[id]&&P){try{return HUD[id]();}catch(_){return null;}}
  if(P&&e.dataset.pick&&SKILLS[e.dataset.pick])try{return beceri(0,e.dataset.pick);}catch(_){}
  const t=S.ttl||e.dataset.ip1076||e.title;if(!t)return null;const m=/^(.{2,42}?)\s+[—·]\s+(.{12,})$/s.exec(t);return m?{b:m[1],d:m[2]}:{d:t};}
 const kac=v=>esc(String(v==null?'':v));
 function ciz(){const e=S.el,o=e&&e.isConnected&&icerik(e);if(!o){kapat();return false;}
  let k=S.kart;if(!k){k=S.kart=document.createElement('div');k.id='ip1076';k.setAttribute('role','tooltip');document.body.appendChild(k);}
  const x=o.x&&o.x.length?o.x:null;
  const h=(o.b?`<header><b style="color:${o.r||'#f0d9b0'}">${kac(o.b)}</b>${o.s?`<small>${kac(o.s)}</small>`:''}${o.k?`<kbd>${kac(o.k)}</kbd>`:''}</header>`:'')
   +(o.c&&o.c.length?`<div class="c">${o.c.map(q=>`<span>${kac(q[0])} <b>${kac(q[1])}</b></span>`).join('')}</div>`:'')
   +(o.d?`<p>${kac(o.d)}</p>`:'')+(o.u?`<em>${kac(o.u)}</em>`:'')
   +(x?S.ayr?`<dl>${x.map(q=>`<dt>${q[0]}</dt><dd>${q[1]}</dd>`).join('')}</dl>`:'<s></s>':'');
  if(k._h!==h){k._h=h;k.innerHTML=h;}
  const r=e.getBoundingClientRect(),w=k.offsetWidth,b=k.offsetHeight;
  let X=r.left+r.width/2-w/2,Y=r.top-b-10;if(Y<6)Y=r.bottom+10;if(Y+b>innerHeight-6)Y=Math.max(6,innerHeight-b-6);
  X=Math.max(8,Math.min(innerWidth-w-8,X));k.style.transform=`translate(${Math.round(X)}px,${Math.round(Y)}px)`;return true;}
 const sok=e=>{if(e.title){S.ttl=e.title;e.dataset.ip1076=e.title;e.removeAttribute('title');}};
 function goster(){S.ac=0;if(!S.el)return;sok(S.el);if(!ciz())return;S.acik=true;S.kart.classList.add('on');
  clearTimeout(S.ay);S.ay=setTimeout(()=>{S.ayr=true;if(S.acik){ciz();}},1300);
  clearInterval(S.yen);S.yen=setInterval(()=>{if(!S.el||!S.el.isConnected||!S.el.offsetParent&&getComputedStyle(S.el).position!=='fixed')kapat();else{if(S.el.title)sok(S.el);ciz();}},200);}
 function kapat(){touchStop();clearTimeout(S.ac);clearTimeout(S.ay);clearInterval(S.yen);S.ac=0;if(S.acik)S.son=performance.now();S.acik=false;S.ayr=false;
  if(S.kart)S.kart.classList.remove('on');const e=S.el;S.el=null;S.ttl='';if(e&&e.dataset&&e.dataset.ip1076!=null){if(!e.title)e.title=e.dataset.ip1076;delete e.dataset.ip1076;}}
 function gir(e){if(e===S.el)return;const sicak=S.acik||performance.now()-S.son<350;kapat();if(!e)return;const g=gec();if(!g)return;S.el=e;sok(e);S.ac=setTimeout(goster,sicak?60:g);}
 if(!off){
  document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse'||e.buttons)return;gir(hedef(e.target));},{passive:true});
  document.documentElement.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')kapat();},{passive:true});
  addEventListener('blur',kapat);document.addEventListener('wheel',()=>{if(S.acik)kapat();},{passive:true});
  document.addEventListener('pointerdown',e=>{touchStop();S.yut=0;if(e.pointerType==='mouse'){kapat();return;}
   if(S.acik){kapat();}const h=hedef(e.target,true);if(!h||!gec()||e.target.closest('input,select,textarea,.cell,[draggable=true]'))return;lx=e.clientX;ly=e.clientY;
   lp=setTimeout(()=>{lp=0;S.el=h;S.yut=h;goster();},480);},{passive:true,capture:true});
  document.addEventListener('pointermove',e=>{if(lp&&e.pointerType!=='mouse'&&Math.hypot(e.clientX-lx,e.clientY-ly)>10){clearTimeout(lp);lp=0;}},{passive:true});
  for(const t of['pointerup','pointercancel'])document.addEventListener(t,e=>{clearTimeout(lp);lp=0;if(e.pointerType!=='mouse'&&S.acik){clearTimeout(lpClose);const sahibi=S.el;lpClose=setTimeout(()=>{lpClose=0;if(S.el===sahibi)kapat();},2200);}},{passive:true});
  /* basılı tutup okuduysan bırakınca düğme çalışmasın */
  document.addEventListener('click',e=>{if(S.yut&&S.yut.contains(e.target)){e.stopImmediatePropagation();e.preventDefault();}S.yut=0;},true);
  {const _cp=closePanel;closePanel=function(){kapat();return _cp.apply(this,arguments);};}
  {const _sh=setHTML;setHTML=function(){const g=SET.ip1076==null?700:+SET.ip1076||0,b=(v,a)=>`<button type="button" class="btn sm${g===v?' pri':''}" data-ip1076s="${v}">${a}</button>`;
   return _sh.apply(this,arguments)+`<div class="clw" data-t14="oyun"><div class="row">${T('Üstüne gelince açıklama','Hover descriptions')} ${b(250,T('Hemen','Fast'))}${b(700,T('Bekleyince','After a pause'))}${b(0,T('Kapalı','Off'))}</div></div>`;};}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ip1076s]');if(!b)return;SET.ip1076=+b.dataset.ip1076s;saveSet();for(const q of b.parentNode.querySelectorAll('[data-ip1076s]'))q.classList.toggle('pri',q===b);});
 }
 return{S,HUD,icerik,gir,kapat,goster};
})();
