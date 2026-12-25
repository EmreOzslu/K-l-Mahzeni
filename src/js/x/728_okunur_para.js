/* 728 · V9-B18 · Okunur para, gerçek gider, enflasyon raporu.
   Para   : iç değer değişmez. 100 birim = 1 altın; altı "60 gümüş", 1–10 altın arası "3 altın 40 gümüş", üstü tam altın. "0,6 altın" yok.
   Gider  : kafes ücreti (kaleden mahzene iniş; kat gelirinin %10'undan 50. katta %22'sine çıkar) ve Konsey payı (satışın %10'u). Para yetmezse kafes borca iner, borç satıştan kesilir; kimse kalede kalmaz.
   Rapor  : Para akışı penceresinde fiyat endeksi: aynı sepet (iksir dolumu, işçilik, yoldaş, kafes) kaç katlık gelir ediyor.
   Kapatma: ?c728=0 */
const PARA728=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(728);PERSIST.push('para728');
 const R0=()=>{const r=P.para728||(P.para728={});r.borc=r.borc||0;r.kat=r.kat||{};return r;};
 const alt=T('altın','gold'),gum=T('gümüş','silver');
 function yaz(v){v=Math.round(v);const n=Math.abs(v),s=v<0?'-':'';if(n<100)return`${s}${n} ${gum}`;const a=Math.floor(n/100),g=n%100;if(a<10&&g)return`${s}${a} ${alt} ${g} ${gum}`;return`${s}${kis(n)} ${alt}`;}
 function kis(n){const a=n/100;return a>=1e6?(a/1e6).toFixed(1).replace('.',LANG12==='en'?'.':',')+'M':a>=1e4?Math.round(a/1e3)+'K':String(Math.round(a));}
 /* kat başına beklenen gelir: bot ölçümüne oturan eğri (iç birim) */
 const gelir=f=>Math.round(70+42*f+2.6*f*f);
 /* 1078: kalenin hâli ücreti ve Konsey payını oynatır; yoksa ×1 ve %10 */
 const CR={kafes:()=>1,pay:()=>.1};
 const kafes=f=>f<=1?0:Math.max(10,Math.round(gelir(f)*(.1+.0024*f)*CR.kafes()/10)*10);
 if(AK){
  gText11=function(s){return s.replace(/([+\-−]?)(\d[\d.,]*[KkMm]?)(\s*)(altın|ALTIN|Altın)(?!\w|\s*\+)/g,(m,i,n,sp,w)=>{const v=gParse11(n);if(!isFinite(v))return m;const y=yaz(v);return i+(w==='ALTIN'?y.toLocaleUpperCase(LANG12==='en'?'en':'tr'):y);}).replace(GPX11,(m,w,pl,n)=>{const v=gParse11(n);return isFinite(v)?`+${yaz(v)}`:m;});};
  gFmt11=function(v){v=Math.round(v);return Math.abs(v)<100?`${v} ${gum}`:kis(v);};
  gNode11=function(t){const v=t.nodeValue,m=v&&/^((?:Sat|Sell) \()(\d+)(\))$/.exec(v);if(m){t.nodeValue=m[1]+yaz(+m[2])+m[3];return;}if(!v||!/altın|ALTIN|Altın/.test(v)||ECO11.done.get(t)===v)return;let nv=v;
   if(/^\s*(altın|ALTIN|Altın)/.test(v)){const pv=t.previousSibling;if(pv&&pv.nodeType===1&&!ECO11.done.get(pv)){const n=gParse11(pv.textContent||'');if(isFinite(n)){const y=yaz(n);pv.textContent=y;ECO11.done.set(pv,1);if(pv.firstChild)ECO11.done.set(pv.firstChild,y);nv=v.replace(/^\s*(altın|ALTIN|Altın)/,'');}}}
   nv=gText11(nv);if(nv!==v)t.nodeValue=nv;ECO11.done.set(t,nv);};
  gWalk11=function(root){if(!root)return;if(root.nodeType===3){gNode11(root);return;}if(root.nodeType!==1||!/altın|ALTIN|Altın|(?:Sat|Sell) \(\d/.test(root.textContent||''))return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];let n;while((n=w.nextNode()))L.push(n);L.forEach(gNode11);};
  /* sayaç: 1 altından azken gümüş para rengi */
  let was=null;XTICK.push(()=>{const lo=P&&P.gold<100;if(lo===was)return;was=lo;const g=$('#gold');if(g){g.style.color=lo?'#c9d2da':'';const i=g.nextElementSibling;if(i&&i.classList.contains('gi'))i.style.filter=lo?'grayscale(1) brightness(1.25)':'';}});
  /* kafes ücreti */
  ON.add('preFloor',n=>{if(!P||Z!==TOWN||guestNet()||!(n>1)||MODE!=='play'||P.dead)return;const c=kafes(n),r=R0(),o=Math.min(c,Math.max(0,Math.floor(P.gold)));if(!c)return;kafesUcreti728(o);if(o<c)r.borc=Math.min(gelir(n)*3,r.borc+c-o);after(2.2,()=>msg(`${T('Kafes ücreti','Cage fee')} · ${yaz(c)}${o<c?` · ${T('borca yazıldı','put on your tab')}: ${yaz(c-o)}`:''}`));},0,'para728');
  /* satış: Konsey payı fiyatın içinde; düğmede yazan, eline geçendir */
  {const _iv=itemValue;itemValue=function(it){const v=_iv.apply(this,arguments);return v>9&&it&&it.kind==='gear'?Math.round(v*(1-CR.pay())):v;};}
  /* borç: kalede keseden, paranın en çok yarısı */
  let bt=2;XTICK.push(dt=>{if((bt-=dt)>0)return;bt=3;if(!P||Z!==TOWN||MODE!=='play')return;const r=P.para728;if(!r||!(r.borc>0)||P.gold<20)return;const b=Math.min(r.borc,Math.floor(P.gold*.5));r.borc-=b;kafesBorcu728(b);msg(`${T('Kafes borcu','Cage tab')} · -${yaz(b)}${r.borc>0?` · ${T('kalan','left')} ${yaz(r.borc)}`:` · ${T('kapandı','cleared')}`}`);});
  PARA269.AD.kafesUcreti=['Kafes ücreti','Cage fee'];PARA269.AD.kafesBorcu=['Kafes borcu','Cage tab'];
  /* kat geliri kaydı ve endeks */
  let gz=null,g0=0,gf=0;XTICK.push(()=>{if(Z===gz)return;if(gz&&gf>0&&P===go){const d=PARA728s.in-g0;if(d>0){const k=R0().kat;k[gf]=k[gf]?Math.round(k[gf]*.6+d*.4):Math.round(d);}}gz=Z;go=P;g0=PARA728s.in;gf=Z&&realFloor(Z)?Z.floor:0;});let go=null;
  {const _r=rec269;rec269=function(d){if(d>0&&d<1e7)PARA728s.in+=d;return _r.apply(this,arguments);};}
  {const _o=paraOpen269;paraOpen269=function(){const r=_o.apply(this,arguments);try{const b=document.querySelector('.para269'),L=rapor();if(b)b.querySelector('.row').insertAdjacentHTML('beforebegin',`<small>${T('FİYAT ENDEKSİ · sepet kaç katlık gelir','PRICE INDEX · floors of income per basket')}</small>${L.map(x=>`<div class="li"><span>${x.f}. ${T('kat','floor')}</span><span>${yaz(x.s)} / ${yaz(x.g)} = ${x.e.toFixed(1)}</span></div>`).join('')}${R0().borc>0?`<div class="li"><span>${T('Kafes borcu','Cage tab')}</span><span>${yaz(R0().borc)}</span></div>`:''}`);}catch(e){console.warn('728',e);}return r;};}
 }
 const PARA728s={in:0};
 /* sepet: aynı katta bir oyuncunun gerçekten ödediği kalemler (varsayım: yoldaş 8., mühür 15. kattan itibaren sayılır) */
 function sepet(f,lvl){lvl=lvl||Math.max(1,Math.round(f*.85));const il=lvl+1;return{kafes:kafes(f),iksir:Math.round(30+lvl*8),isci:Math.round((150*(1+il*.2))),yoldas:f<8?0:Math.round(600*(1+lvl*.3)/8),muhur:f<15?0:Math.round((600+il*90)/12),insa:Math.round([260,900,2600][Math.min(2,Math.floor(f/17))]*(1+f*.06)/9)};}
 function rapor(){const m=Math.max(1,P&&P.maxFloor||1),k=R0().kat,L=[];for(const f of[1,5,10,20,30,40,50])if(f<=Math.max(5,Math.min(50,m))){const s=Object.values(sepet(f)).reduce((a,b)=>a+b,0),g=k[f]||gelir(f);L.push({f,s,g,e:s/g});}return L;}
 return{k:1,CR,yaz,kis,gelir,kafes,sepet,rapor,rec:R0,s:PARA728s};
})();
function kafesUcreti728(n){P.gold-=n;}
function kafesBorcu728(n){P.gold-=n;}
