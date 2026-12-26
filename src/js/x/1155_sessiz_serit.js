/* 1155 · Sessiz şerit (Emre, 26 Ara: "savaşta çok fazla panel geliyor… yukarıda ikonografik minimal saydam; üstüne dokununca ne oldukları gözüksün").
   Mahzende bilgi kartları ekranın ortasına inmez; üstte, can künyesinin yanında küçük saydam bir simge olur. Dokununca ince kart açılır, dokununca ya da 7 sn'de kapanır:
     kasa   Kuyu Kasası sorusu (dövüşü karartıp bölüyordu)     eşya    "Daha iyi eşya" (karttan kuşanılır; G tuşu eskisi gibi)
     özet   biten katın özeti                                  başarım  yeni başarımlar
     haber  bilgi duyuruları ve akan günlük satırları (son 8)
   Ekranda kalanlar: patron, tuzak, süreli olay duyurusu ve seni durduran uyarılar (çanta dolu, ruh yetmiyor). Kasabada her şey eskisi gibi; yalnız kat özeti orada da simgedir.
   Kumandada eşya ve kasa eski kartında kalır (simgeye dokunulamaz). Kare başına DOM yok. Kapatma: SET.serit1155=false ya da ?c1155=0 */
const SERIT1155=(()=>{
 const AK=acik710(1155),T=(a,b)=>T16(a,b),S={L:new Map(),ac:0,acik:null,t:0,err:0,n:0},on=()=>AK&&SET.serit1155!==false;
 const oyun=()=>on()&&!S.ac&&MODE==='play'&&!!P&&!P.dead&&!!Z,mah=()=>oyun()&&Z.kind==='dungeon',kol=()=>typeof PAD!=='undefined'&&!!PAD.glyph;
 const yalin=h=>String(h==null?'':h).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
 /* ekranda kalması gereken duyuru: dövüşün kendisi */
 const KRITIK=/patron|boss|muhafız|guardian|bekçi|warden|lord|avatar|çök|collaps|pusu|ambush|baskın|raid|sel\b|flood|fitil|fuse|uyandı|awak|çıldırdı|enrag|kalkan|shield|mühür|seal|totem|klon|clone|ikiz|twin|dalga|wave|arena|lejyon|legion|hırsız|thief|goblin|intikam|kuyudan bir|kıyamet|son \d|düello|duel|dirildin|lanet|curse/i;
 const UYARI=/dolu|full|yetm|not enough|kapalı|locked|kilitli|gerek|need|kaç|dikkat|beware|zehir|poison/i;
 const YOL={kasa:'<path d="M4 9h16v11H4zM8 9V6.500a4 4 0 0 1 8 0V9M12 13v3"/>',esya:'<path d="M12 20V6M6.500 11 12 5.500 17.500 11"/>',ozet:'<path d="M4 20h5v-4h4v-4h4V8h3M14 4h6v4"/>',basarim:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4.500 3.500 4.500M17 6h3c0 3-1 4.500-3.500 4.500M12 14v3M8.500 20h7"/>',haber:'<path d="M6 4h12v16l-3-2-3 2-3-2-3 2zM9 9h6M9 13h6"/>'};
 const SIRA=['kasa','esya','ozet','basarim','haber'],OMUR={kasa:1e9,esya:40e3,ozet:60e3,basarim:60e3,haber:45e3};
 const AD=()=>({kasa:T('Kuyu Kasası','Well Vault'),esya:T('Daha iyi eşya','Better item'),ozet:T('Kat özeti','Floor summary'),basarim:T('Başarım','Achievement'),haber:T('Haberler','News')});
 let kok=null,sira=null,kart=null;
 function kur(){if(kok)return;kok=document.createElement('div');kok.id='srt1155';kok.innerHTML='<div class="sr"></div><div class="kt" role="status" hidden></div>';sira=kok.firstChild;kart=kok.lastChild;document.body.appendChild(kok);
  /* dokunuş oyuna geçmesin (yürüme çubuğu, saldırı) */for(const k of['pointerdown','touchstart','mousedown'])kok.addEventListener(k,e=>e.stopPropagation(),{passive:true});
  kok.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b){if(e.target.closest('.kt'))kapat();return;}if(b.dataset.k)ac(b.dataset.k);else if(b.dataset.y==='kusan'){smartEquip();document.getElementById('upq')?.classList.remove('on');sil('esya');}});}
 /* düğme bir kez kurulur, sonra yalnız güncellenir: basılı parmağın altındaki düğme değişirse dokunuş kaybolur */
 const D={};function dugme(k){const b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML=`<span><svg viewBox="0 0 24 24" aria-hidden="true">${YOL[k]}</svg><i hidden></i></span>`;return D[k]=b;}
 function ciz(){kur();const A=AD();for(const k of SIRA){const q=S.L.get(k),b=D[k];if(!q){if(b&&b.parentNode)b.remove();continue;}const e=b||dugme(k),i=e.querySelector('i'),n=q.o.length;
   const c='s-'+k+(q.yeni?' yeni':'')+(S.acik===k?' ac':'');if(e.className!==c)e.className=c;e.setAttribute('aria-label',A[k]);i.hidden=n<2;if(n>1&&i.textContent!==String(n))i.textContent=n;
   if(!e.parentNode){let o=null;for(const x of SIRA.slice(SIRA.indexOf(k)+1))if(D[x]&&D[x].parentNode){o=D[x];break;}sira.insertBefore(e,o);}}
  document.body.classList.toggle('srt1155var',S.L.size>0);}
 function kapat(){if(!kart)return;S.acik=null;clearTimeout(S.kt);kart.hidden=true;for(const b of sira.children)b.classList.remove('ac');}
 function sil(k){if(!S.L.delete(k))return;if(S.acik===k)kapat();ciz();}
 function ac(k){const q=S.L.get(k);if(!q)return;if(S.acik===k){kapat();return;}
  if(k==='kasa'){const a=q.o[0].a;sil(k);S.ac=1;try{modal.apply(null,a);}finally{S.ac=0;}return;}
  q.yeni=0;S.acik=k;ciz();kart.className='kt k-'+k;kart.innerHTML=`<small>${AD()[k]}</small>`+q.o.slice().reverse().map(o=>o.h).join('');kart.hidden=false;try{sfx('ui_tab');}catch(e){}clearTimeout(S.kt);S.kt=setTimeout(kapat,k==='ozet'||k==='haber'?10000:7000);}
 function ekle(k,h,o){const n=performance.now(),q=S.L.get(k)||{o:[]},i=q.o.findIndex(x=>x.h===h);if(i>=0)q.o.splice(i,1);q.o.push({h,...o});while(q.o.length>(k==='haber'?8:k==='basarim'?4:1))q.o.shift();q.son=n;q.yeni=1;S.L.set(k,q);S.n++;if(S.acik===k)kapat();ciz();}
 const satir=(b,p)=>`<p>${b?`<b>${b}</b>`:''}${b&&p?' ':''}${p||''}</p>`;
 if(AK){
  {const _b=banner;/* dövüşte bilgi duyurusunu 994 bekletir; dövüş bitince bıraktığı duyuru buradan simgeye düşer */const bek=(t,s)=>typeof FERAH994!=='undefined'&&FERAH994.on()&&!FERAH994.S.ac&&FERAH994.dovus()&&FERAH994.bilgi(t,s);banner=function(t,s){if(mah()&&!bek(t,s)&&!KRITIK.test(yalin(t)+' '+yalin(s))){ekle('haber',satir(esc(yalin(t)),s?esc(yalin(s)):''));return;}return _b.apply(this,arguments);};}
  {const _w=w1Title;w1Title=function(n,s){if(mah()&&!KRITIK.test(yalin(n)+' '+yalin(s))){ekle('haber',satir(esc(yalin(n)),s?esc(yalin(s)):''));return;}return _w.apply(this,arguments);};}
  {const _l=llPush;llPush=function(h){if(mah()&&typeof h==='string'&&!UYARI.test(yalin(h))){ekle('haber',`<p>${h}</p>`);return;}return _l.apply(this,arguments);};}
  {const _u=upToast;upToast=function(it){const r=_u.apply(this,arguments),el=document.getElementById('upq');if(it&&el&&mah()&&!kol()&&!el.classList.contains('first-up235')){el.classList.add('srt');ekle('esya',`<p class="${rarCls(it)}"><b>${esc(typeof labelText==='function'?labelText(it):it.name)}</b></p><button type="button" data-y="kusan">${T('Kuşan','Equip')}</button>`);}else el?.classList.remove('srt');return r;};}
  {const _a=achToast;achToast=function(A){if(mah()&&A){ekle('basarim',satir(esc(A[1]),esc(A[2]||'')));try{sfx('myth');}catch(e){}return;}return _a.apply(this,arguments);};}
  {const _c=achCheck;achCheck=function(){const r=_c.apply(this,arguments);if(mah())for(const e of document.querySelectorAll('.achT')){ekle('basarim',satir(esc(e.querySelector('b')?.textContent||''),esc([e.querySelector('span'),e.querySelector('i')].map(x=>x?x.textContent:'').filter(Boolean).join(' · '))));e.remove();}return r;};}
  {const _m=modal;modal=function(h){if(typeof h==='string'&&h.includes('data-v80')&&mah()&&!kol()){ekle('kasa','',{a:arguments,z:Z});return;}return _m.apply(this,arguments);};}
  XTICK.push(dt=>{if((S.t-=dt)>0)return;S.t=.5;if(!S.L.size&&!S.acik)return;try{
    /* kasa sorusu sorulduğu katta kalır */{const q=S.L.get('kasa');if(q&&q.o[0].z!==Z)sil('kasa');}if(Z&&Z.kind!=='dungeon'){sil('haber');sil('esya');}
    if(P!==S.p){S.p=P;for(const k of SIRA)sil(k);}
    const n=performance.now();for(const k of SIRA){const q=S.L.get(k);if(q&&k!==S.acik&&n-q.son>OMUR[k])sil(k);}
   }catch(e){if(++S.err<3)console.warn('1155',e);}});
  addEventListener('pointerdown',e=>{if(S.acik&&kok&&!kok.contains(e.target))kapat();},{passive:true,capture:true});
 }
 /* 991 kat özetini buraya verir; true dönerse ortadaki kart açılmaz */
 const ozet=h=>{if(!on()||kol())return false;ekle('ozet',h);return true;};
 return{S,on,ekle,ac,kapat,sil,ozet,KRITIK};
})();
