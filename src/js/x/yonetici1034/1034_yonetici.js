/* 1034 · Yönetici sınama kahramanları. Yalnız sunucunun yönetici dediği hesapta (kapalı beta, /api/account → isAdmin) görünür; başka hesapta hiçbir şey eklenmez.
   Ana menüde ✦ düğmesi iki kahramanı doğurur: Halvard Külmühür (şövalye), Ysolde Korgöz (cadı). Bulut yeni kahramanı 1. seviye beklediği için ilk girişte donanırlar.
   Sınırsız: altın, malzeme, küre, iksir, beceri ve yükseliş puanı; ✦ Hazine'den istediğin kadar +9 İlahi eşya. Can, hasar, mana ve bekleme süreleri oyunun kendi kuralı. */
const YON1034=(()=>{
 const T=(tr,en)=>T16(tr,en),S={ok:false,t:0},AD={sovalye:'Halvard Külmühür',cadi:'Ysolde Korgöz'},GIY=['helm','armor','gloves','boots','belt','amulet','ring'];
 const bizim=p=>!!(p&&p.yon1034);PERSIST.push('yon1034','yonK1034');
 const ilahi=(slot,B)=>{let it,n=0;do it=(window.__k2&&window.__k2.makeDivine||makeDivine)(100,slot);while(it.rar!==6&&n++<500);/* 44_akis ödülde İlahi'yi seyreltir; burada kısıtsız üretici */if(B&&slot!=='weapon'){it.base=B.n;it.m=B.m;it.bt=B.t||0;it.name='İlahi · '+B.n;setDefs(it);}it.up=9;it.upF=0;it.unid=false;return it;};
 const liste=()=>{const L=[];for(const B of BASES.weapon.filter(b=>b.cls===P.cls))L.push(['weapon',B]);for(const s of GIY)for(const B of BASES[s])if(!B.cls||B.cls===P.cls)L.push([s,B]);const top={};for(const [s,B] of L)top[s]=Math.max(top[s]||0,B.t||0);return L.filter(([s,B])=>(B.t||0)===top[s]);};/* yalnız en üst kademe */
 const silah=B=>{const it=ilahi('weapon');it.base=B.n;it.m=B.m;it.cls=P.cls;it.bt=B.t||0;it.name='İlahi · '+B.n;setDefs(it);return it;};
 const yap=([s,B])=>s==='weapon'?silah(B):ilahi(s,B);
 const taslak=c=>{const p=newPlayer(c,AD[c],c==='cadi'?2:1),o={};p.createdAt=Date.now()+(c==='cadi'?1:0);p.yon1034=1;for(const k of PERSIST)o[k]=p[k];o._t=Date.now();return JSON.stringify(o);};
 function dogur(){let n=0;for(const c in AD){let bos=-1,var_=false;for(let i=NSLOT;i--;){let d=null;try{d=JSON.parse(localStorage.getItem(slotKey(i))||'null');}catch(e){continue;}if(d&&d.yon1034&&d.cls===c)var_=true;if(!d&&bos<0)bos=i;}
   if(var_||bos<0)continue;localStorage.setItem(slotKey(bos),taslak(c));n++;}return n;}
 /* ilk giriş: 100. seviye · İlah 9, iki bölüm açık, üstünde seviyesine denk sıradan takım (mekanik ölçülebilsin); İlahiler çantada ve hazinede.
    yonK1034 donanım sürümüdür: 1 = eski 60. seviye kahraman, SURUM = İlah 9. Eskisi girişte yükselir; çanta, sandık, yetenek ve yol olduğu gibi kalır. */
 const SURUM=2;
 function tanri(){P.yonK1034=SURUM;P.lvl=100;P.xp=0;P.ilah=9;P.ixp=0;P.ilahKey10=1;P.maxFloor=Math.max(P.maxFloor||1,100);P.acts=Math.max(P.acts||0,2);P.tiersOpen=Math.max(P.tiersOpen||0,5);}
 const sonra=t=>{doldur();calcStats();P.hp=ST.maxHp;P.mp=ST.rage?0:ST.maxMp;save();msg('✦ '+t);};
 const nadir=s=>{const sl=/^ring/.test(s)?'ring':s;if(!BASES[sl])return null;let it,n=0;do it=makeGear(100,2,sl);while(sl==='weapon'&&it.cls!==P.cls&&n++<200);it.unid=false;return it;};
 function donat(){tanri();P.path=P.path||'a';P.yol710=1;P.ckpt={0:50,1:50};
  for(const s of EQS){const it=nadir(s);if(it)P.eq[s]=it;}
  const L=CLASSES[P.cls].sk.filter(k=>SKILLS[k].lvl<=100&&SKILLS[k].a!=='yol18'),b=CLASSES[P.cls].load[0];P.load=[b,...L.filter(k=>k!==b).slice(0,4)];while(P.load.length<5)P.load.push(null);
  for(const s of ['weapon',...GIY]){const K=liste().filter(q=>q[0]===s).sort((a,c)=>(c[1].t||0)-(a[1].t||0))[0];if(K)P.inv.push(yap(K));}
  sonra(T('Sınama kahramanı hazır: 100. seviye, İlah 9. İlahi takım çantada.','Test hero ready: level 100, Divine 9. Divine gear is in your bag.'));}
 /* yalnız ilk donanımdan kalan, dövülmemiş 60. seviye nadir parça değişir ve çantaya iner; yer yoksa üstte kalır */
 function yukselt(){tanri();for(const s of EQS){const e=P.eq[s];if(!e||e.rar!==2||e.il!==60||e.up||P.inv.length>=INV_MAX)continue;const it=nadir(s);if(it){P.inv.push(e);P.eq[s]=it;}}
  sonra(T('Sınama kahramanı yükseldi: 100. seviye, İlah 9.','Test hero raised: level 100, Divine 9.'));}
 function doldur(){P.gold=9999999;for(const k in P.mats)P.mats[k]=9999;for(const k in CUR12)P.cur[k]=999;if(P.fl)for(let i=0;i<P.fl.length;i++)P.fl[i]=P.flMax;P.treePts=Math.max(P.treePts||0,99);P.ascPts=Math.max(P.ascPts||0,20);
  /* yol görevleri bitmiş sayılır: yol seçilince ilahlık seçimi beklemeden açılır */const Y=P.yol18;if(Y&&(Y.a>=0&&(Y.q||0)<3||Y.g>=0&&(Y.qg||0)<3)){Y.q=3;if(Y.g>=0)Y.qg=3;Y.c={};calcStats();}}
 function hazine(sec){sec=typeof sec==='string'?sec:'armor';if(!bizim(P)||!S.ok)return;const L=liste(),AT={weapon:'Silah',helm:'Miğfer',armor:'Zırh',gloves:'Eldiven',boots:'Çizme',belt:'Kemer',amulet:'Kolye',ring:'Yüzük'};let h='';const sk=Object.keys(AT).map(s=>`<button class="b sm" data-hs="${s}" style="margin:2px;min-height:40px;background:#241a12;color:#e8c890;border:1px solid #6b5230;${s===sec?'outline:1px solid #e8c890':''}">${AT[s]}</button>`).join('');
  L.forEach(([s,B],i)=>{if(s!==sec)return;h+=`<button class="b sm r6" data-h34="${i}" style="margin:2px;min-height:40px;background:#241a12;color:#e8c890;border:1px solid #6b5230">${esc(B.n)} +9</button>`;});
  modal(`<div class="rcw" style="max-width:760px"><small>${T('SINIRSIZ','UNLIMITED')}</small><h3>✦ ${T('Hazine','Vault')}</h3><span>${T('Dokun: yeni bir +9 İlahi kopya çantana girer.','Tap: a new +9 Divine copy goes to your bag.')}</span><div>${sk}</div><div style="max-height:42vh;overflow:auto;text-align:left">${h}</div><div><button class="b" data-hb="1">${T('Çantayı boşalt','Empty bag')}</button> <button class="b" data-hk="1">${T('Kapat','Close')}</button></div></div>`,o=>{
   o.querySelectorAll('[data-h34]').forEach(b=>b.onclick=()=>{if(P.inv.length>=INV_MAX){msg(T('Çanta dolu','Bag is full'));return;}const it=yap(L[+b.dataset.h34]);P.inv.push(it);sfx('ui_tab');msg('✦ '+esc(it.name)+' +9');save();});
   o.querySelectorAll('[data-hs]').forEach(b=>b.onclick=()=>hazine(b.dataset.hs));o.querySelector('[data-hb]').onclick=()=>{P.inv.length=0;save();msg(T('Çanta boşaltıldı','Bag emptied'));};o.querySelector('[data-hk]').onclick=modalClose;});}
 let menu=null,oyun=null;const dugme=(txt,css,fn)=>{const b=document.createElement('button');b.className='b';b.textContent=txt;b.style.cssText='position:fixed;z-index:60;min-height:44px;background:#241a12;color:#e8c890;border:1px solid #6b5230;'+css;b.onclick=fn;document.body.appendChild(b);return b;};
 function bak(){const m=MODE==='title',o=MODE==='play'&&bizim(P);menu.style.display=m?'':'none';oyun.style.display=o?'':'none';if(o){if(!(P.yonK1034>=SURUM)){if(P.rig&&Z)P.yonK1034?yukselt():donat();}else doldur();}}
 /* Kapalı betada kayıt yalnız bulutta durur, tarayıcıya yazılan kahraman yok sayılır: taslaklar bulut modülünün kendi yaratma kapısından geçer. Sonuç düğmenin üstünde yazar. */
 const yaz=t=>{menu.textContent='✦ '+t;clearTimeout(S.z);S.z=setTimeout(()=>{menu.textContent='✦ '+T('Sınama kahramanları','Test heroes');},5000);};
 const son=(n,e)=>{S.is=0;menu.disabled=false;yaz(e==='dolu'?T('Boş yuva yok','No free slot'):e==='mesgul'?T('Bulut hazır değil, yeniden dokun','Cloud is busy, tap again'):e?T('Bulut kaydetmedi, yeniden dokun','Cloud did not save, tap again'):n?T('Halvard ve Ysolde kadroda','Halvard and Ysolde have joined'):T('Zaten kadrodalar','Already in the roster'));};
 function cagir(){if(S.is)return;if(!window.__kmVerifiedSaveScope){const n=dogur();showTitle(true);son(n);return;}
  S.is=1;menu.disabled=true;yaz(T('Doğuyorlar…','Summoning…'));const e=new CustomEvent('ash-cloud-heroes145',{cancelable:true,detail:{list:Object.keys(AD).map(c=>({cls:c,data:taslak(c)})),mark:'yon1034',done:son}});if(document.dispatchEvent(e))son(0,'mesgul');/* dinleyen yok: bulut modülü daha açılmadı */}
 function ac(){if(S.ok)return;S.ok=true;menu=dugme('✦ '+T('Sınama kahramanları','Test heroes'),'left:12px;bottom:12px;',cagir);oyun=dugme('✦','left:8px;bottom:27%;width:44px;',()=>hazine());setInterval(bak,1000);bak();}
 /* haftalık tabloya sınama kahramanı yazılmaz */
 {const _l=lbPush;lbPush=function(){if(bizim(P))return Promise.resolve();return _l.apply(this,arguments);};}
 if(typeof window!=='undefined'&&window.__kmVerifiedSaveScope)fetch('/api/account',{credentials:'same-origin',cache:'no-store',redirect:'error'}).then(r=>r.ok?r.json():null).then(a=>{if(a&&a.isAdmin===true)ac();}).catch(()=>{});
 return{S,ac,dogur,taslak,cagir,donat,yukselt,doldur,liste,yap,hazine,bizim};
})();
