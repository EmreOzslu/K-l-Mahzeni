/* 1090 · Lonca evrakı ve baskı defteri (sunum_1083, 3. ve 5. madde · Emre 24 Ara: "lan hepsini yap bitir").
   Panel başlığına form adı ve sicil no, ölümde üstü çizilen ad, canavar defterinde oyundaki modelden baskı.
   Resim eşlemesi 01d_gorsel744.js'te, görünüş css/1090_evrak.css'te. Kare başı iş yok. Kapatma: ?c1090evrak=0 (resimler ve ekler) */
const DEFTER1090=(()=>{
 const AK=!/[?&]c1090evrak=0(?:&|$)/.test(location.search),SIRA=['zombie','fiend','caster','brute','archer','drowned','wraith','golem','hound','imp','shade','ghoul','bomber','charger','wolf','treant','necro','cultist','gravedog','knight','crawler','siren','leech','eel','dryad','stag','spore','huntress','smelter','slag','forgeghost','magmaw','inquis','gargoyle','flagell','choir','angel','v_zombie','v_fiend','v_caster','v_brute','v_archer','v_drowned','v_wraith','v_golem','v_hound','v_imp','v_shade','v_ghoul','v_bomber','v_charger','v_wolf','v_treant','v_necro','v_cultist','v_gravedog','v_knight','v_crawler','v_siren','v_leech','v_eel','v_dryad','v_stag','v_spore','v_huntress','v_smelter','v_slag','v_forgeghost','v_magmaw','v_inquis','v_gargoyle','v_flagell','v_choir','v_angel','kulsutun','goblin','mimic','ghoul12','bloat12','serpent12','glass12','helmskel12','lavahound12','horned12','bonebeast12','shadowolf12','rustknight12','plague12','whiteroot12','vortex12','chained12','wingarg12','frostlich12','reaper12','arbalist12','bellpriest12','bloodweave12','kemik_kamburu','ayna_yavrusu','ters_omur','kul_muhafizi','mezar_kandili','muhurcam','kulucka716','yumurta716','yavru716','ayna716','cilaci716','kirik716','dikici716','yamali716','kol716'],SUT=12;
 return{AK,SIRA,css(k){const i=SIRA.indexOf(k);if(!AK||i<0)return'';const R=Math.ceil(SIRA.length/SUT),c=i%SUT,r=Math.floor(i/SUT);
  return`background-image:url(${GORSEL744.yol('assets/baski1090/dusman.webp')});background-size:${SUT*100}% ${R*100}%;background-position:${c/(SUT-1)*100}% ${R>1?r/(R-1)*100:0}%;background-repeat:no-repeat`;}};})();
if(DEFTER1090.AK){
 /* panel → form adı */
 const FORM90={inv:[3,'Döküm fişi','Inventory slip'],skills:[5,'Talim cetveli','Drill sheet'],pas:[6,'Gelişim kaydı','Progress record'],set:[1,'Cihaz künyesi','Device record'],net:[8,'Ekip listesi','Crew list'],npc:[4,'İş emri','Work order']};
 const no90=(p,ek)=>'No '+String((p?.kayit90||1)+(ek||0)).padStart(4,'0');
 const kur90=()=>{if(P&&!P.kayit90)P.kayit90=100+(h12(String(P.name||'')+(P.cls||''))%800);};
 PERSIST.push('kayit90');
 const yaz90=()=>{const ph=document.querySelector('#panel>.ph');if(!ph||!P||!PANEL)return;kur90();let e=ph.querySelector('.evrak90');if(!e){e=document.createElement('div');e.className='evrak90';e.setAttribute('aria-hidden','true');ph.querySelector('#pTitle').after(e);}
  const f=FORM90[PANEL]||FORM90.npc,t=dil1084('Form '+f[0]+' · '+f[1],'Form '+f[0]+' · '+f[2]),k=t+'|'+P.kayit90;if(e.dataset.k!==k){e.dataset.k=k;e.innerHTML=`${dil1084('Kafesçi Loncası','Cage-men’s Guild')}<br>${esc(t)} · <b>${no90(P)}</b>`;}};
 /* yalnız panel değişince: başlık metni gözlenir */
 {const h=document.getElementById('pTitle');if(h)new MutationObserver(yaz90).observe(h,{childList:true,characterData:true,subtree:true});}
 /* ölüm: ad çizilir, sıradaki altına yazılır. Diriliş aynı kişiyi yeni sicille yazar */
 {const o=document.getElementById('deadO');if(o)new MutationObserver(()=>{if(o.classList.contains('hide')||!P)return;const d=o.querySelector('#deadT');if(!d)return;kur90();let u=document.getElementById('kayit90');if(!u){u=document.createElement('ul');u.id='kayit90';u.style.paddingInlineStart=0;d.before(u);}
   const kat=P.deathF?dil1084(floorFF(P.deathF)+'. kat','Floor '+floorFF(P.deathF)):dil1084('Kül Kalesi','Ash Keep'),ad=esc(P.name||''),kisa=P.hc;
   u.innerHTML=`<li><i>${no90(P).slice(3)}</i><span><s>${ad}</s></span><small>${kat}</small></li><li><i>${no90(P,1).slice(3)}</i><span>${kisa?'…':ad}</span><small>${kisa?dil1084('sıradaki','next in line'):dil1084('yeniden yazıldı','written in again')}</small></li>`;P.kayit90++;
  }).observe(o,{attributes:true,attributeFilter:['class']});}
}
