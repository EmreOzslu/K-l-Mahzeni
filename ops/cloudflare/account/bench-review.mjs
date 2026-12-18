export function patchBenchReview(s){
 const anchor='/* 607 · Su rotası: noktalı mini harita ve tek uçlu şeffaf yön halkası. */',i=s.indexOf(anchor);
 if(i<0||s.indexOf(anchor,i+anchor.length)!==-1)throw new Error('bench review insertion anchor');
 return s.slice(0,i)+String.raw`/* Ashbelow #48 · guaranteed bench craft: disclose exact review before native commit. */
(()=>{
 const W=XP.tezgah,baseBind=W.bind,a=TZA.bench;
 const lang=(tr,en)=>T16(tr,en);
 // Exact in the same 100:1 player-facing currency as the HUD, without HUD rounding.
 const gold=v=>new Intl.NumberFormat(lang('tr-TR','en-US'),{maximumFractionDigits:2}).format(v/ECO11.k);
 const done=n=>{if(n.firstChild)ECO11.done.set(n.firstChild,n.firstChild.nodeValue);};
 const fp=it=>it.fp==null?14+it.rar*6:it.fp;
 const context=()=>PANEL==='x'&&XK==='tezgah'&&P&&!P.dead;
 function quote(it,key){
  if(!it||it.cor||!BENCH.includes(key)||!AFFK[key]||!a.ok(it)||fp(it)<a.fp)return null;
  const aff=AFFK[key],v=Math.round((aff.a+aff.b)/2*tierM(it.il,aff.p)*10)/10;
  const val=aff.f?v:Math.max(1,Math.round(v)),c=a.c(it);
  if(!Number.isFinite(val)||!Number.isFinite(c.g)||!Number.isFinite(c.demir))return null;
  return {item:it,player:P,zone:Z,key,selection:TZ.id,desc:modText(aff.k,val),g:c.g,iron:c.demir,fp:a.fp,
   nowFP:fp(it),gold:P.gold,haveIron:P.mats.demir||0,rank:P.lvl,
   sign:JSON.stringify([it.id,it.name,it.il,it.rar,it.cor,it.unid,it.chase,it.mods])};
 }
 const equal=(x,y)=>y&&Object.keys(x).every(k=>x[k]===y[k]);
 W.bind=function(B){
  const result=baseBind.apply(this,arguments);
  const btn=B.querySelector('[data-tza="bench"]'),actions=btn?.closest('.tza');
  const commit=btn?.onclick;
  if(!actions||typeof commit!=='function')return result;
  btn.onclick=(ev)=>{
   ev.preventDefault();
   if(!context()||!btn.isConnected||btn.disabled)return;
   const current=quote(tzCur(),TZ.bk);
   const opened={at:performance.now(),x:ev.clientX,y:ev.clientY,pointer:ev.detail>0};
   if(!current)return;
   B.querySelector('.ashBench48')?.remove();
   const box=document.createElement('section');box.className='ashBench48';
   const title=document.createElement('h3');title.id='ashBench48-title';title.tabIndex=-1;title.textContent=lang('Kesin işlemeden önce','Review guaranteed craft');box.setAttribute('aria-labelledby',title.id);
   const outcome=document.createElement('p');
   outcome.textContent=lang(current.item.name+' · Garantili ek: '+current.desc+'.',current.item.name+' · Guaranteed addition: '+current.desc+'.');
   const risk=document.createElement('small');
   risk.textContent=lang('Mevcut özellikler kalır. Rastgele atış veya ek sıçrama yok.','Existing affixes stay. No random roll or extra jump.');
   const cost=document.createElement('p');cost.textContent=lang(
    'Bedel: '+gold(current.g)+' altın · '+current.iron+' Demir · '+current.fp+' üretim potansiyeli.',
    'Cost: '+gold(current.g)+' gold · '+current.iron+' Iron · '+current.fp+' forging potential.');
   const available=document.createElement('small');
   available.textContent=lang('Elinde: '+gold(current.gold)+' altın · '+current.haveIron+' Demir · '+current.nowFP+' potansiyel.','Available: '+gold(current.gold)+' gold · '+current.haveIron+' Iron · '+current.nowFP+' potential.');
   done(cost);done(available);
   const live=document.createElement('div');live.className='ashBench48-notice';live.setAttribute('role','status');live.setAttribute('aria-live','polite');
   const row=document.createElement('div');row.className='row ashBench48-buttons';
   const go=document.createElement('button');go.type='button';go.className='btn pri';go.dataset.ashBench48='confirm';go.textContent=lang('Onayla ve işle','Confirm and craft');
   const back=document.createElement('button');back.type='button';back.className='btn';back.dataset.ashBench48='cancel';back.textContent=lang('Vazgeç','Cancel');
   go.disabled=current.gold<current.g||current.haveIron<current.iron;
   if(go.disabled)live.textContent=lang('Malzeme yetmiyor. İşlem yapılmadı.','Not enough materials. Nothing was spent.');
   const cancel=()=>{box.remove();if(btn.isConnected)btn.focus({preventScroll:true});};
   back.onclick=cancel;
   box.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cancel();}});
   let acted=false;
   go.onclick=(e)=>{
    if(acted||go.disabled||!box.isConnected||!btn.isConnected)return;
    // Review can shift the old button's coordinates. A repeated tap/click at that
    // location is not an explicit confirmation, nor is a keyboard repeat on open.
    if(e.detail>1||opened.pointer&&e.detail>0&&performance.now()-opened.at<520&&
       Math.hypot(e.clientX-opened.x,e.clientY-opened.y)<12)return;
    const n=context()?quote(tzCur(),TZ.bk):null;
    if(!equal(current,n)){
     go.disabled=true;live.textContent=lang('Eşya, seçim veya bakiye değişti. Yeniden incele; hiçbir şey harcanmadı.','Item, selection or balance changed. Review again; nothing was spent.');return;
    }
    acted=true;go.disabled=true;box.remove();commit.call(btn,e);
   };
   row.append(go,back);box.append(title,outcome,risk,cost,available,live,row);actions.before(box);
   box.scrollIntoView({block:'nearest'});title.focus({preventScroll:true});
  };
  return result;
 };
 const sty=document.createElement('style');
 sty.textContent='.ashBench48{display:grid;gap:5px;padding:10px 12px;margin:8px 0;border:1px solid #a4865588;border-radius:7px;background:#201b15;color:#eee1c7;text-align:start;font-weight:500}.ashBench48 h3,.ashBench48 p{margin:0;overflow-wrap:anywhere}.ashBench48 h3{font:700 1.04em KMCinzel,serif}.ashBench48 small{color:#c9b99f}.ashBench48-notice:empty{display:none}.ashBench48-notice{color:#ffd699}.ashBench48-buttons{display:flex;flex-wrap:wrap;gap:6px}.ashBench48-buttons button{min-height:40px}';
 document.head.append(sty);
})();
`+s.slice(i);
}
