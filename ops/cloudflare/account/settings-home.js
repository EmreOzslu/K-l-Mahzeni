/* A short settings landing page without cloning controls or changing save code. */
if(typeof SETTINGS616==="undefined"){
 const names={oyun:['Oynanış','Gameplay','Ganimet ve oyun davranışı','Loot and game behavior'],
  gorsel:['Görüntü','Display','Kalite ve efektler','Quality and effects'],
  ses:['Ses','Audio','Müzik ve ses efektleri','Music and effects'],
  kontrol:['Kontroller','Controls','Dokunmatik, klavye ve kumanda','Touch, keyboard and controller'],
  erisim:['Dil ve erişim','Language & access','Dil, yazı ve okunabilirlik','Language, text and readability'],
  hesap:['Kayıt ve hesap','Saves & account','Karakter, bulut ve araçlar','Character, cloud and tools']};
 let route='',wasSettings=false;
 const at=b=>b.querySelector('.tabs15'),find=b=>b.querySelector('.sq26 input');
 const label=(a,b)=>T16(a,b);
 const style=document.createElement('style');style.textContent=`
 #panel #pBody[data-ash-settings] .sq26{margin:4px 0 9px}
 #panel #pBody[data-ash-settings] .sq26 input{min-height:42px;width:100%;box-sizing:border-box;touch-action:manipulation}
 #panel #pBody[data-ash-settings="home"]>:not(.sq26):not(.ashSettingsNav):not(.ashSettingsCards):not(.ashSettingsQuick){display:none!important}
 #panel #pBody[data-ash-settings="home"]>.ashSettingsQuick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:7px 0}
 #panel #pBody[data-ash-settings]:not([data-ash-settings="home"])>.ashSettingsQuick{display:none!important}
 #panel #pBody[data-ash-settings]:not([data-ash-settings="home"])>.ashSettingsCards{display:none!important}
 .ashSettingsNav{display:flex;align-items:center;gap:8px;margin:0 0 6px;font-size:13px;color:#ddcba9}
 .ashSettingsNav button{min-height:40px;touch-action:manipulation}
 .ashSettingsCards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:10px 0}
 .ashSettingsCards .ashSetHeading{grid-column:1/-1;font-size:12px;color:#d0bb91;margin:0}
 .ashSettingsCards button{display:grid;align-content:center;text-align:left;gap:3px;min-height:52px;padding:7px;color:#eadcc3;background:#232019;border:1px solid #a98c535c;border-radius:5px;cursor:pointer;white-space:normal;touch-action:manipulation}
 .ashSettingsCards small{font-size:11px;color:#cbb895;line-height:1.25}
 #panel .ashSettingsQuick button{min-height:44px;white-space:normal;touch-action:manipulation}
 @media(max-width:650px){.ashSettingsCards{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `;document.head.append(style);
 function choose(b,k){
  const old=at(b)?.querySelector('[data-st="'+k+'"]');if(!old)return;
  route=k;old.click();paint(b);b.scrollTop=0;
  if(document.activeElement?.closest('.ashSettingsCards,.ashSettingsQuick'))old.focus();
 }
 function setHome(b){
  route='';const i=find(b);
  if(i?.value){i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));}
  paint(b);b.scrollTop=0;
 }
 function paint(b){
  const bar=at(b),search=find(b);if(!bar||!search)return;
  const mode=search.value.trim()?'search':route?'category':'home';
  b.dataset.ashSettings=mode;
  const nav=b.querySelector('.ashSettingsNav');
  if(nav){nav.firstElementChild.hidden=mode==='home';nav.lastElementChild.textContent=mode==='search'?label('Arama sonuçları','Search results'):route&&names[route]?label(...names[route].slice(0,2)):label('Hızlı ayarlar','Quick settings');}
 }
 function mount(b){
  const bar=at(b),search=find(b);if(!bar||!search)return;
  search.placeholder=label('Ayarlarda ara: ses, FPS, kayıt…','Search settings: sound, FPS, saves…');
  if(!b.querySelector('.ashSettingsNav')){
   const nav=document.createElement('div');nav.className='ashSettingsNav';
   const home=document.createElement('button');home.type='button';home.className='btn sm';
   home.textContent=label('‹ Hızlı ayarlar','‹ Quick settings');home.addEventListener('click',()=>setHome(b));
   const title=document.createElement('strong');nav.append(home,title);bar.before(nav);
   const quick=document.createElement('div');quick.className='ashSettingsQuick';
   const sound=b.querySelector('[data-set="sound"]');
   if(sound){
    const btn=document.createElement('button');btn.type='button';btn.className='btn sm';
    btn.textContent=label('Ses: '+(SET.sound?'Açık':'Kapalı'),'Sound: '+(SET.sound?'On':'Off'));
    btn.setAttribute('aria-pressed',String(!!SET.sound));
    btn.addEventListener('click',()=>{sound.click();b.querySelector('.ashSettingsQuick button')?.focus({preventScroll:true});});
    quick.append(btn);
   }
   const quality=({auto:['Otomatik','Automatic'],high:['Yüksek','High'],mid:['Orta','Medium'],low:['Düşük','Low']})[SET.q];
   if(quality&&bar.querySelector('[data-st="gorsel"]')){
    const btn=document.createElement('button');btn.type='button';btn.className='btn sm';
    btn.textContent=label('Grafik: '+quality[0],'Graphics: '+quality[1]);
    btn.addEventListener('click',()=>choose(b,'gorsel'));quick.append(btn);
   }
   b.append(quick);
   const cards=document.createElement('div');cards.className='ashSettingsCards';
   const h=document.createElement('p');h.className='ashSetHeading';h.textContent=label('Tüm ayarlar · kategoriler','All settings · categories');cards.append(h);
   for(const button of bar.querySelectorAll('[data-st]')){
    const k=button.dataset.st,L=names[k]||[button.textContent,button.textContent,'',''];
    const c=document.createElement('button');c.type='button';c.dataset.ashSettingsCategory=k;
    const t=document.createElement('b'),d=document.createElement('small');t.textContent=label(L[0],L[1]);d.textContent=label(L[2],L[3]);
    c.append(t,d);c.addEventListener('click',()=>choose(b,k));cards.append(c);
   }
   b.append(cards);
   bar.addEventListener('click',e=>{const t=e.target.closest('[data-st]');if(t){route=t.dataset.st;paint(b);}});
   search.addEventListener('input',()=>paint(b));
  }
  paint(b);
 }
 const previous=renderPanel;
 renderPanel=function(){
  const inSet=PANEL==='set';
  if(inSet&&!wasSettings){route='';if(typeof SQ26!=='undefined')SQ26.q='';}
  wasSettings=inSet;
  const out=previous.apply(this,arguments),b=$('#pBody');
  if(b){if(inSet)mount(b);else delete b.dataset.ashSettings;}
  return out;
 };
 const close=closePanel;
 closePanel=function(){wasSettings=false;route='';const b=$('#pBody');if(b)delete b.dataset.ashSettings;return close.apply(this,arguments);};
}
