/* 684 · Paneller (V9-A20, A21, A24) · panel açılınca bir kez çalışır, kare başına iş yok
 beceri: panel boş açılmaz, ana saldırı seçili gelir. Kilitli beceriye değil kendi sınıfının açık becerilerine bakılır.
 agac: hiçbir düğüm seçili değilken en yakın isimli düğüm önerilir; ona giden en kısa yol çizilir, "Yolu aç" eldeki puan kadarını sırayla verir.
       Seçilen uzak düğümün yolu da çizilir. Yazılar ekranda en az 11 piksel. İlk açılışta telefon için yakın başlar.
 olum: ölüm kartının başında tek cümle: kim, hangi vuruşla, neyin eksikti. Kapatma: SET.panel684=false. */
const PANEL684=(()=>{
 const S={yol:0,olum:0,err:0},on=()=>!(typeof SET!=='undefined'&&SET.panel684===false);
 const EL={phys:['fiziksel','physical'],fire:['ateş','fire'],cold:['soğuk','cold'],light:['yıldırım','lightning']};
 /* ayrılmış düğümlerden genişleyen arama: hedefe giden en kısa yol (ayrılmamış düğümler, sırayla) */
 function yolBul(hedef){const own=new Set(P.tree),ge=new Map(),q=[...P.tree];for(const i of q)ge.set(i,-1);let son=-1;
  const kol=TREE[P.tree[P.tree.length-1]].arm;let aday=null,ap=1e9,uz=new Map(q.map(i=>[i,0]));
  for(let h=0;h<q.length;h++){const i=q[h],n=TREE[i],d=uz.get(i);if(hedef!=null&&i===hedef){son=i;break;}
   if(hedef==null&&!own.has(i)&&(n.t==='n'||n.t==='k')){const p=d+(n.arm===kol||kol<0?0:3)+(n.t==='k'?4:0);if(p<ap){ap=p;aday=i;}if(d>12)break;}
   for(const m of n.ln)if(!ge.has(m)){ge.set(m,i);uz.set(m,d+1);q.push(m);}}
  if(hedef==null)son=aday==null?-1:aday;const L=[];for(let i=son;i>=0&&!own.has(i);i=ge.get(i))L.unshift(i);return L;}
 function agac(B){const svg=B.querySelector('#treeSvg'),info=B.querySelector('#treeInfo');if(!svg||!info||svg.dataset.k684)return;svg.dataset.k684='1';
  const w=svg.getBoundingClientRect(),k=Math.max(TV.w/w.width,TV.h/w.height),fs=Math.min(26,Math.max(11,11.5*k));
  svg.querySelectorAll('text').forEach(t=>{t.setAttribute('font-size',fs.toFixed(1));t.setAttribute('paint-order','stroke');t.setAttribute('stroke','#0d0805');t.setAttribute('stroke-width',(fs*.28).toFixed(1));});
  const sec=TSEL!=null&&!P.tree.includes(TSEL)?TSEL:null;if(TSEL!=null&&sec==null)return;
  const L=yolBul(sec);if(!L.length)return;const hd=TREE[L[L.length-1]],NS='http://www.w3.org/2000/svg',ilk=svg.querySelector('circle');
  let once=TREE[L[0]].ln.find(m=>P.tree.includes(m));let d='M'+TREE[once].x+' '+TREE[once].y;for(const i of L)d+='L'+TREE[i].x+' '+TREE[i].y;
  const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('class','yol684');svg.insertBefore(p,ilk);
  const h=document.createElementNS(NS,'circle');h.setAttribute('cx',hd.x);h.setAttribute('cy',hd.y);h.setAttribute('r',hd.t==='k'?25:hd.t==='n'?20:14);h.setAttribute('class','hedef684');svg.appendChild(h);
  if(sec!=null&&L.length===1)return;/* komşu düğümün kendi "Ayır" düğmesi var */
  const n=Math.min(P.treePts,L.length),el=document.createElement('div');el.className='oneri684';
  el.innerHTML=`<b>${sec==null?T16('Önerilen','Suggested')+': '+esc(hd.name||''):T16('Buraya giden yol','Path here')}</b> · ${L.length} ${T16('puan','points')}`+(sec==null?`<small>${nodeText(hd)}</small>`:'')+`<button class="btn pri sm" ${n?'':'disabled'}>${n?(n<L.length?T16(`İlk ${n} puanı ver`,`Spend first ${n}`):T16('Yolu aç','Open path')):T16('Puan yok','No points')}</button>`;
  el.querySelector('button').onclick=()=>{let c=0;for(const i of L){if(P.treePts<1||!treeAvail(i))break;P.treePts--;P.tree.push(i);c++;}if(!c)return;S.yol+=c;TSEL=null;calcStats();save();sfx('craft');renderPanel();};
  const ip=[...info.children].find(x=>/Turuncu|orange/i.test(x.textContent));if(ip&&sec==null)ip.remove();info.appendChild(el);}
 /* openPanel → ac (panel açılmadan), bindPas → ciz (yalnız panel çizilince) */
 const hata=e=>{if(!S.err){S.err=1;console.warn('684',e);}};
 function ac(k,tab){if(!on()||!P)return;if(k==='skills'&&!tab&&!SOCK)SKSEL=0;
  if(k==='pas'&&!TV&&document.body.classList.contains('hud-mob')){const s=TREE[P.tree[P.tree.length-1]];TV={x:s.x-200,y:s.y-200,w:400,h:400};}}
 function ciz(B){if(on()&&P)try{agac(B);}catch(e){hata(e);}}
 {const _op=openPanel;openPanel=function(k,tab){try{ac(k,tab);}catch(e){hata(e);}return _op.apply(this,arguments);};}
 {const _bp=bindPas;bindPas=function(B){const r=_bp.apply(this,arguments);if(PANEL==='pas')ciz(B);return r;};}
 /* ölüm cümlesi: HITLOG son 6 sn */
 function olum(){const row=document.querySelector('#deadO>div>.row');if(!row)return;let el=document.getElementById('olum684');if(!el){el=document.createElement('div');el.id='olum684';(document.getElementById('deadT')||row.previousElementSibling).after(el);}
  const sn=HITLOG[HITLOG.length-1],L=sn&&S.son!==sn&&performance.now()-sn.t<120000?HITLOG.filter(h=>sn.t-h.t<8000):[];/* hayalet süresi kartı geciktirir; her darbe bir kez anlatılır */S.son=sn;if(!L.length){el.textContent='';return;}
  const son=L[L.length-1],k={};let tot=0;for(const h of L){tot+=h.d;k[h.el]=(k[h.el]||0)+h.d;}const e=Object.keys(k).sort((a,b)=>k[b]-k[a])[0],pay=Math.round(k[e]/tot*100),ani=L.filter(h=>son.t-h.t<700).reduce((a,h)=>a+h.d,0)>=ST.maxHp*.6;
  const r=e==='phys'?null:Math.round(ST.res[e]||0),ek=EL[e]||EL.phys;
  const eks=e==='phys'?T16(`Zırhın ${Math.round(ST.armor||0)}. Zırhlı bir göğüslük ya da kalkan bu payı düşürür.`,`Your armor is ${Math.round(ST.armor||0)}. A sturdier chest or shield cuts this.`):r<60?T16(`${ek[0][0].toLocaleUpperCase('tr')+ek[0].slice(1)} direncin %${r}. %75'e yaklaştıkça bu hasar erir.`,`Your ${ek[1]} resistance is ${r}%. Near 75% this melts away.`):T16('Direncin iyi; bu kez konum öldürdü. Yerdeki işareti görünce takla at.','Your resistance is fine; position killed you. Roll when the ground lights up.');
  const ad=esc(P.lastKiller||son.n);el.innerHTML=`<p>${ani?T16(`<b>${ad}</b> seni tek hamlede bitirdi.`,`<b>${ad}</b> ended you in one blow.`):T16(`<b>${ad}</b> son darbeyi vurdu.`,`<b>${ad}</b> struck the last blow.`)} ${T16(`Hasarın %${pay}'i ${ek[0]}.`,`${pay}% was ${ek[1]}.`)}</p><p class="ek">${eks}</p>`;S.olum++;}
 /* kart gerçekten açılınca yaz (ikinci nefes ölümü iptal edebilir) */
 {const o=document.getElementById('deadO');let acik=false;if(o)new MutationObserver(()=>{const v=!o.classList.contains('hide');if(v&&!acik&&on())try{olum();}catch(e){hata(e);}acik=v;}).observe(o,{attributes:true,attributeFilter:['class']});}
 return {S,yolBul,olum,ac,ciz};
})();
