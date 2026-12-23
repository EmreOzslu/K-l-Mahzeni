/* V2-08 Esya guclendirme +1..+10 */
const UP160=[null,{p:100,g:200,d:2},{p:100,g:800,d:4},{p:100,g:1800,d:6},{p:90,g:3200,d:8,r:2},{p:80,g:5000,d:10,r:3},{p:70,g:7200,d:12,r:4},{p:60,g:9800,d:14,r:5},{p:50,g:12800,d:16,r:6,k:2},{p:40,g:16200,d:18,r:7,k:3},{p:30,g:20000,d:20,r:8,k:4}];
let UG160={id:null};
function upOf160(it){if(!it)return 0;let u=it.up;if(typeof u!=='number'||!isFinite(u)){if('up'in it)delete it.up;if('upF'in it&&typeof it.upF!=='number')delete it.upF;return 0;}return Math.max(0,Math.min(10,Math.floor(u)));}
function upMul160(it){return 1+.04*(it&&it.up?upOf160(it):0);}
function upCost160(n){const t=UP160[n];if(!t)return null;const c={gold:t.g,demir:t.d};if(t.r)c.ruh=t.r;if(t.k)c.kor=t.k;return c;}
function upChance160(it){const n=upOf160(it)+1,t=UP160[n];if(!t)return 0;return Math.min(100,t.p+(typeof it.upF==='number'&&isFinite(it.upF)?it.upF:0));}
function upCan160(it){return !!it&&it.kind==='gear'&&!it.cor&&!it.unid&&upOf160(it)<10;}
function upHave160(c){if(!P||!c)return false;for(const k in c){const h=k==='gold'?P.gold:(P.mats?.[k]??0);if(!Number.isFinite(h)||!Number.isFinite(c[k])||c[k]<0||h<c[k])return false;}return true;}
function upDo160(it){
 if(!P||!it||(!P.inv?.includes(it)&&!EQS.some(sl=>P.eq?.[sl]===it))||!upCan160(it)){return {ok:false,why:'Bu eşya güçlendirilemez'};}
 const n=upOf160(it)+1,c=upCost160(n);
 if(!upHave160(c)){sfx('ui_err');return {ok:false,why:'Yetersiz malzeme ya da altın'};}
 for(const k in c){if(k==='gold')P.gold-=c[k];else P.mats[k]-=c[k];}
 const ch=upChance160(it);
 if(Math.random()*100<ch){it.up=n;it.upF=0;if(typeof UPC!=='undefined')UPC.sig='';try{calcStats();}catch(e){}return {ok:true,n};}
 for(const k in c){const h=Math.floor(c[k]/2);if(k==='gold')P.gold+=h;else P.mats[k]=(P.mats[k]||0)+h;}
 it.upF=Math.min(100,(typeof it.upF==='number'&&isFinite(it.upF)?it.upF:0)+10);
 return {ok:false,n,fail:true};
}
function upList160(){const L=[];for(const s of EQS)if(P.eq[s]&&P.eq[s].kind==='gear')L.push({it:P.eq[s],eq:1});for(const it of P.inv)if(it&&it.kind==='gear'&&!it.unid)L.push({it});return L;}
function upHTML160(){
 const L=upList160();let it=(L.find(x=>x.it.id===UG160.id)||L[0]||{}).it;
 const name=x=>x.unid?T16('Tanımlanmamış eşya','Unidentified item'):(x.name||x.base);
 const uOf=x=>x&&!x.unid?upOf160({...x}):0;
 const percent=v=>T16('%'+String(v).replace('.',','),String(v)+'%');
 const balance=k=>{const h=P.mats?.[k]??0;return Number.isFinite(h)?String(h):'—';};
 let h=`<div class="ug160"><div class="xepk ugl">${L.map(x=>{const u=uOf(x.it),label=esc(name(x.it));return `<button class="ic5 r${x.it.rar}${it&&x.it===it?' sel':''}" style="--rc:${itemCol(x.it)}" data-ug="${x.it.id}" title="${label}" aria-label="${label}${u?' +'+u:''}">${x.it.unid?'<span aria-hidden="true">?</span>':iconSVG(x.it)}${u?`<i>+${u}</i>`:''}</button>`;}).join('')||'<small>Eşya yok</small>'}</div>`;
 if(it&&it.unid){
  h+=`<div class="ugh"><b>${esc(name(it))}</b></div><p class="ugn">${T16('Önce eşyayı tanımla.','Identify the item first.')}</p>`;
 }else if(it){
  const display={...it},u=upOf160(display),n=u+1,c=upCost160(n);
  h+=`<div class="ugh"><b class="${rarCls(it)}">${u?'+'+u+' ':''}${esc(name(it))}</b><span>Güçlendirme +${u} · taban ×${upMul160(display).toFixed(2)}</span></div>`;
  if(!upCan160(display))h+=`<p class="ugn">${it.cor?'Bozulmuş eşya güçlendirilemez.':u>=10?'En üst seviye (+10).':'Bu eşya güçlendirilemez.'}</p>`;
  else{const ok=upHave160(c),ch=Math.max(0,Math.min(100,upChance160(display))),bonus=Number.isFinite(display.upF)&&display.upF>0?display.upF:0;
   h+=`<div class="ugn">Sonraki: <b>+${n}</b> · Başarı <b>${percent(ch)}</b>${bonus?` <small>(+${percent(bonus)} telafi)</small>`:''}<br>Maliyet: ${c.gold} altın, ${c.demir} demir${c.ruh?', '+c.ruh+' ruh':''}${c.kor?', '+c.kor+' kor':''}<br><small>Malzeme: ${balance('demir')} demir, ${balance('ruh')} ruh, ${balance('kor')} kor. ${ch===0?T16('Bu deneme başarılı olamaz; maliyetin yarısı iade edilir.','This attempt cannot succeed; half the cost is refunded.'):ch<100?'Başarısızlıkta eşya bozulmaz, maliyetin yarısı iade edilir.':T16('Bu deneme garantili.','This attempt is guaranteed.')}</small></div><button class="btn pri ugb" data-ugo="1" ${ok?'':'disabled'}>Güçlendir</button>`;}
 }
 h+=`<div class="ugt">${UP160.map((t,i)=>t?`<div${it&&!it.unid&&uOf(it)+1===i?' class="on"':''}><b>+${i}</b><span>${percent(t.p)}</span><span>${t.g} altın</span><span>${t.d}d${t.r?' '+t.r+'r':''}${t.k?' '+t.k+'k':''}</span></div>`:'').join('')}</div></div>`;
 return h;}
try{if(typeof XP!=='undefined'&&XP.tezgah){XP.tezgah.tabs=[['t','Tezgâh'],['u','Güçlendir']];
 const _h=XP.tezgah.html;XP.tezgah.html=function(){if(PTAB==='u')return upHTML160();return _h.apply(this,arguments);};
 const _b=XP.tezgah.bind;XP.tezgah.bind=function(B){if(PTAB==='u'){
  B.querySelectorAll('[data-ug]').forEach(b=>b.onclick=()=>{UG160.id=+b.dataset.ug;renderPanel();});
  const o=B.querySelector('[data-ugo]');if(o){
   // Bind the displayed item/level, never a later fallback or a stale upgrade action.
   const owner=P,L=upList160(),selected=(L.find(x=>x.it.id===UG160.id)||L[0]||{}).it,level=upOf160(selected);
   let attempted=false;o.onclick=()=>{if(attempted||P!==owner||!o.isConnected||!selected||upOf160(selected)!==level)return;attempted=true;const it=selected,r=upDo160(it);
   if(r.ok){sfx('anvil');msg((it.name||it.base)+' +'+r.n+' oldu');}else if(r.fail){sfx('ui_err');msg('Güçlendirme başarısız; eşya sağlam, maliyetin yarısı iade edildi');}else if(r.why)msg(r.why);
   try{save();}catch(e){}renderPanel();};}return;}
  return _b?_b.apply(this,arguments):undefined;};}}catch(e){}
(function(){const _t=tipHTML;tipHTML=function(it){let h=_t.apply(this,arguments);try{if(it&&it.kind==='gear'&&it.up&&!it.unid){const copy={...it},u=upOf160(copy);if(u){h=h.replace(/(<h3 class="[^"]*">)/,'$1+'+u+' ');h=h.replace(/<div class="bs">/,`<div class="bs" style="color:#d8b86a">Güçlendirme +${u} · taban ×${upMul160(copy).toFixed(2)}</div><div class="bs">`);}}}catch(e){}return h;};
 const _c=cellHTML;cellHTML=function(it){let h=_c.apply(this,arguments);try{if(it&&it.kind==='gear'&&it.up&&!it.unid){const u=upOf160({...it});if(u)h=h.replace(/<\/button>$/,`<b class="up160">+${u}</b></button>`);}}catch(e){}return h;};})();
