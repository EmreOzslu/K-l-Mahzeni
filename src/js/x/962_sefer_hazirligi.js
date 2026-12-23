/* 962 · Sefer Hazırlığı: mevcut Kül Kuyusu kat seçiminin salt okunur hazırlık levhası.
   Karakterin gerçek ST değerleri, native alan seviyesi ve kademe verileri. Yeni giriş
   düğmesi/kural/ödül/kayıt yok; mevcut 626 ve kilitler tek yetkili olarak kalır. */
const SEFER962=(()=>{
 const off=/(?:^|[?&])c962=0(?:&|$)/.test(location.search),t=(a,b)=>T16(a,b);
 const num=x=>Number.isFinite(x)?Math.round(x*100)/100:null;
 function snap(p,st,f,tiers,max,floorLevel){
  if(!p||!st||!Number.isInteger(f)||f<1||f>max||!Number.isFinite(p.lvl))return null;
  const tier=tiers[p.tier],al=floorLevel(f);if(!tier||!Number.isFinite(al))return null;
  const res=['fire','cold','light'].map(k=>[k,num(st.res?.[k])]);
  const gear=['weapon','armor','helm','gloves','boots'].map(k=>[k,!!p.eq?.[k],num(p.eq?.[k]?.il)]);
  const missing=gear.filter(a=>!a[1]).map(a=>a[0]);
  return {f,al,lv:p.lvl,gap:al-p.lvl,tier:p.tier,name:tier.n,hp:num(tier.hp),dmg:num(tier.dmg),xp:num(tier.xp),drop:num(tier.drop),penalty:num(tier.res),res,gear,missing,life:num(p.hp),maxHp:num(st.maxHp),shield:num(p.es),maxShield:num(st.maxEs),armor:num(st.armor),eva:num(st.eva),flask:num(p.fl?.[0]),flaskMax:num(p.flMax)};
 }
 const element=k=>({fire:t('Ateş','Fire'),cold:t('Buz','Cold'),light:t('Yıldırım','Lightning')})[k];
 const slot=k=>({weapon:t('Silah','Weapon'),armor:t('Zırh','Armour'),helm:t('Miğfer','Helmet'),gloves:t('Eldiven','Gloves'),boots:t('Çizme','Boots')})[k];
 const n=v=>v==null?'—':String(v),sign=v=>v==null?'—':(v>0?'+':'')+v;
 function signals(s){
  const out=[];
  if(s.gap>0)out.push(t('Alan seviyesi senden '+s.gap+' yüksek','Area level is '+s.gap+' above yours'));
  const neg=s.res.filter(a=>a[1]!=null&&a[1]<0);if(neg.length)out.push(t('Negatif direnç: ','Negative resistance: ')+neg.map(a=>element(a[0])).join(', '));
  if(s.missing.includes('weapon'))out.push(t('Silah yuvası boş','No equipped weapon'));
  if(s.missing.includes('armor'))out.push(t('Zırh yuvası boş','No equipped body armour'));
  for(const [k,has,il] of s.gear||[])if(has&&il!=null&&il<s.al&&['weapon','armor'].includes(k))
   out.push(slot(k)+' · '+t('eşya sv '+il+' < alan sv '+s.al,'item lv '+il+' < area lv '+s.al));
  if(s.flask!=null&&s.flask===0)out.push(t('Can iksiri dozu kalmamış','No life flask charges'));
  if(s.life!=null&&s.maxHp!=null&&s.life<s.maxHp)out.push(t('Tam canla başlamıyorsun','Not at full life'));
  return out;
 }
 function html(s){
  if(!s)return '<p>'+t('Açık bir kontrol noktasını seç. Hazırlık bilgileri yalnız açık katlar için gösterilir.','Choose an unlocked checkpoint. Readiness is only shown for available floors.')+'</p>';
  const hints=signals(s),title=t('Mahzen','Floor')+' '+floorFF(s.f)+' · '+t('Alan Sv','Area Lv')+' '+s.al;
  const line=(a,b)=>'<div><span>'+a+'</span><b>'+b+'</b></div>';
  const rs=s.res.map(([k,v])=>'<span class="sf962res '+(v!=null&&v<0?'sf962warn':'')+'"><i>'+element(k)+'</i><b>'+sign(v)+'%</b></span>').join('');
  return '<div class="sf962top"><strong>'+title+'</strong><span>'+t('Karakter Sv','Character Lv')+' '+s.lv+' · '+esc(s.name)+'</span></div>'+
   '<div class="sf962stats">'+line(t('Can','Life'),n(s.life)+' / '+n(s.maxHp))+line(t('Enerji Kalkanı','Energy Shield'),n(s.shield)+' / '+n(s.maxShield))+line(t('Zırh','Armour'),n(s.armor))+line(t('Kaçınma','Evasion'),n(s.eva))+line(t('Can İksiri','Life Flask'),n(s.flask)+' / '+n(s.flaskMax))+'</div>'+
   '<div class="sf962resrow">'+rs+'</div><div class="sf962tier">'+t('Ana kademe etkisi','Base tier modifiers')+': '+t('Düşman canı','Enemy life')+' ×'+n(s.hp)+' · '+t('Hasar','Damage')+' ×'+n(s.dmg)+' · XP ×'+n(s.xp)+' · '+t('Ganimet','Loot')+' ×'+n(s.drop)+' · '+t('Direnç','Resistance')+' '+sign(s.penalty)+'%</div>'+
   '<p class="sf962gear">'+t('Kuşanılan eşya seviyeleri: ','Equipped item levels: ')+s.gear.filter(a=>a[1]).map(([k,_,il])=>slot(k)+' '+n(il)).join(' · ')+'</p>'+
   (s.missing.length?'<p>'+t('Boş yuvalar: ','Empty slots: ')+s.missing.map(slot).join(', ')+'</p>':'<p>'+t('Silah ve ana zırh yuvaları dolu.','Weapon and main armour slots filled.')+'</p>')+
   (hints.length?'<ul class="sf962hints">'+hints.map(h=>'<li>'+esc(h)+'</li>').join('')+'</ul>':'<p class="sf962ok">'+t('Gösterilen hazırlık uyarısı yok. Bu güvenlik garantisi değildir.','No listed readiness warnings. This is not a safety guarantee.')+'</p>')+
   '<small>'+t('Kalede anlık değerlerdir; dirençler seçili kademe cezasını zaten içerir. Eşya seviyesi tek başına eşya gücü değildir. Kafesteki mühür/lanet, geçici beceri etkileri, kat tehlikeleri ve patronlar sonucu değiştirebilir. Hasar ya da hayatta kalma tahmini değildir.','Current stats in the keep; resistances already include current tier penalty. Item level alone is not item power. Cage seals/curses, temporary effects, floor hazards and bosses may alter the outcome. Not a damage or survival prediction.')+'</small>';
 }
 let pending=false,lastBody=null,observer=null,legacyF=0,owner=null;
 function active(){return !off&&MODE==='play'&&P&&!P.dead&&Z===TOWN&&PANEL==='npc'&&NPCK==='wp';}
 function selected(B){
  const route=B.querySelector('.w626');
  if(route){
   const b=route.querySelector('[data-w626-f][aria-pressed="true"]:not([disabled])');
   return {f:b?+b.dataset.w626F:0,legacy:[]};
  }
  if(PTAB==='wt'||PTAB==='rk')return {f:0,legacy:[]};
  const opts=[...B.querySelectorAll('[data-wp]:not([disabled]),[data-wpc10]:not([disabled])')].map(b=>+(b.dataset.wp||b.dataset.wpc10)).filter(f=>Number.isInteger(f)&&f>=1&&f<=MAXFLOOR);
  const legacy=[...new Set(opts)];if(!legacy.includes(legacyF))legacyF=legacy[0]||0;
  return {f:legacyF,legacy};
 }
 function update(){
  pending=false;const B=document.getElementById('pBody');if(!B||!active())return;
  if(owner!==P){owner=P;legacyF=0;}
  const {f,legacy}=selected(B),route=B.querySelector('.w627route'),host=route||B;
  if(!route&&!legacy.length)return;
  let el=host.querySelector(':scope > .sf962');if(!el){
   el=document.createElement('details');el.className='sf962';el.innerHTML='<summary><span></span><b></b></summary><div class="sf962body"></div>';
   const foot=route?.querySelector('.w626foot');host.insertBefore(el,foot||host.firstChild);
  }
  const s=snap(P,ST,f,TIERS,MAXFLOOR,floorAlvl),h=s?signals(s):[],sig=JSON.stringify([s,legacy,typeof LANG12!=='undefined'?LANG12:'']);
  if(el.dataset.sig===sig)return;el.dataset.sig=sig;
  el.querySelector('summary span').textContent=t('Sefer Hazırlığı','Descent Readiness');
  el.querySelector('summary b').textContent=s?t('Alan Sv','Area Lv')+' '+s.al+' · '+(h.length?t(h.length+' uyarı',h.length+' warnings'):t('Hazırlık bilgisi','Readiness details')):t('Kat seç','Choose floor');
  el.classList.toggle('sf962urgent',h.length>0);
  const body=el.querySelector('.sf962body');
  body.innerHTML=(legacy.length?'<label class="sf962legacy">'+t('İncelenecek kat','Preview floor')+'<select data-sf962-f>'+legacy.map(v=>'<option value="'+v+'" '+(v===f?'selected':'')+'>'+esc(ACTS[floorAct(v)]?.n||'')+' · '+floorFF(v)+'</option>').join('')+'</select></label>':'')+html(s);
  const sel=body.querySelector('[data-sf962-f]');if(sel)sel.onchange=()=>{legacyF=+sel.value;update();};
 }
 function plan(){if(!pending){pending=true;setTimeout(update,0);}}
 if(!off){
  const B=document.getElementById('pBody');if(B){lastBody=B;observer=new MutationObserver(plan);observer.observe(lastBody,{childList:true});}
  // Native controls keep their original handlers, selected floor and confirm action.
  document.addEventListener('click',e=>{if(active()&&e.target.closest?.('[data-w626-f],[data-k765],[data-tier],[data-wpc10],[data-wpx10]'))plan();},true);
  document.addEventListener('change',e=>{if(active()&&e.target.closest?.('[data-w626-act]'))plan();},true);
 }
 return {snap,signals,selected,update,html};
})();
