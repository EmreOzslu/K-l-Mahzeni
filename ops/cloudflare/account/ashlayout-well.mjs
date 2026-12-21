/* AshLayout: move native Kül Kuyusu nodes, never reconstruct gameplay controls. */
export function patchAshLayoutWell(html){
 const end='\n})();\n</script>',i=html.lastIndexOf(end);
 if(i<0 || !html.includes('const WELL626=') || !html.includes('data-w626-go') || html.includes('ashLayoutWellMount'))throw Error('AshLayout well anchors');
 return html.slice(0,i)+String.raw`
{
 const prevRenderAw=renderPanel;
 function ashLayoutWellMount(){
  const p=document.getElementById('panel'),w=p?.querySelector(':scope > #pBody > .w626');
  if(!p)return;
  if(!w||!p.classList.contains('well626')){p.classList.remove('awWell');return;}
  if(w.dataset.awMounted)return;
  const core=w.querySelector('.w626core'),route=w.querySelector('.w627route'),race=w.querySelector('.w626race');
  const art=w.querySelector('.w626art'),tier=w.querySelector('.w626tier'),path=w.querySelector('.w626path');
  const tiers=tier?.querySelector('.w626tiers'),old=route?.querySelector('.w626old'),go=route?.querySelector('[data-w626-go]');
  const footer0=go?.closest('.w626foot'),region=route?.querySelector('[data-w626-act]');
  if(!core||!route||!race||!art||!tier||!path||!tiers?.firstElementChild||!old?.firstElementChild||!footer0||!region)return;
  const title=art.querySelector('strong'),crumb=route.querySelector('.w626crumb'),location=art.querySelector('.w626loc');
  const node=(tag,className,text)=>{const e=document.createElement(tag);e.className=className;if(text)e.textContent=text;return e;};
  const ph=p.querySelector(':scope > .ph'),titleTop=ph?.querySelector('#pTitle');
  if(titleTop&&location){
   const now=location.textContent.replace(/^\s*◇\s*·\s*/,'');
   titleTop.classList.add('awHeadline');titleTop.dataset.awPlace=now;
  }
  if(title)title.textContent=T16('İniş Mühürleri','Descent Seals');
  if(crumb)art.lastElementChild?.appendChild(crumb);
  if(location)location.textContent=T16('Kül Yağmurları · Sezon 1','Ashfall · Season 1');
  art.querySelector('strong+small')?.remove();
  const rh=route.querySelector('h3');if(rh)rh.textContent=T16('Mahzen Rotası','Descent Route');
  const ch=race.querySelector('h3');if(ch)ch.textContent=T16('Rekabet','Competition');
  const refresh=race.querySelector('.w626refresh');
  if(refresh){refresh.setAttribute('aria-label',refresh.textContent.trim());if(!refresh.disabled)refresh.textContent=T16('Bu hafta','This week');}
  const journal=race.querySelector('.w626journal>summary');if(journal)journal.textContent=T16('Yarış defteri','Competition journal');
  old.firstElementChild.textContent=T16('Bölgeler ve tüm geçitler','Regions and all gates');
  const controls=[...path.querySelectorAll('[data-w626-f]')];
  const showPeek=()=>{
   const selected=Math.max(0,controls.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
   const from=Math.min(Math.max(0,selected-1),Math.max(0,controls.length-4));
   controls.forEach((b,i)=>b.classList.toggle('awPeek',i>=from&&i<from+4));
  };
  showPeek();
  const summary=tiers.firstElementChild, crest=tier.querySelector('.w626crest');
  const tierTitle=node('span','awTierLabel',crest?.textContent||summary.textContent);
  summary.replaceChildren(tierTitle);
  summary.setAttribute('aria-label',T16('Dünya kademesi seç','Choose world tier')+' · '+tierTitle.textContent.trim());
  const heads=[tier.querySelector('.w626header'),tier.querySelector('.w626stats')].filter(Boolean);
  summary.after(...heads);old.before(tier);
  const guide=footer0.querySelector('small');
  if(guide)path.after(guide);
  if(guide)guide.classList.add('awGuide');
  const footer=node('footer','awFooter');const desc=node('div','awFooterDesc');
  const current=node('strong','awCurrent'),resume=node('small','awResume');desc.append(current,resume);
  const back=node('button','awBack',T16('Geri','Back'));back.type='button';
  back.addEventListener('click',()=>p.querySelector('#pClose')?.click());
  const roman='I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI XXII XXIII XXIV'.split(' ');
  const update=()=>{
   const b=path.querySelector('[data-w626-f][aria-pressed=true]'),f=b?.querySelector('i')?.textContent;
   current.textContent=f?T16('Mahzen ','Floor ')+f+' · '+(roman[P.tier]||roman[0]):T16('Mahzen rotası','Descent route');
   resume.textContent=f?(Number(f)===1?T16('Giriş açık','Entry available'):T16('Geçit açık','Gate available')):guide?.textContent||T16('Geçit kilitli','Gate locked');
   go.textContent=T16('↓  Mahzene İn','↓  Descend');
  };
  // Native handlers run on the clicked element before delegated layout-only updates.
  path.addEventListener('click',e=>{if(e.target.closest('[data-w626-f]:not([disabled])')){showPeek();update();}});
  footer.append(desc,back,go);footer0.remove();w.append(footer);update();
  w.dataset.awMounted='1';p.classList.add('awWell');
 }
 renderPanel=function(){
   const result=prevRenderAw.apply(this,arguments);
   try{ashLayoutWellMount();}catch(e){console.warn('AshLayout well unchanged',e);}
   return result;
 };
 const styleAw=document.createElement('style');
 styleAw.textContent=`+JSON.stringify(wellCSS)+String.raw`;
 document.head.appendChild(styleAw);
}
`+html.slice(i);
}
const wellCSS=`
html body #panel.well626.awWell#panel{left:max(1vw,env(safe-area-inset-left))!important;top:max(5dvh,env(safe-area-inset-top))!important;width:min(calc(98vw - env(safe-area-inset-left) - env(safe-area-inset-right)),1280px)!important;height:min(90dvh,780px)!important;max-height:calc(100dvh - max(5dvh,env(safe-area-inset-top)) - env(safe-area-inset-bottom))!important;border:1px solid #8d6c45!important;border-radius:8px!important;padding:0!important;background:#191610!important;color:#eddfc5!important}
@media(min-width:1306px){html body #panel.well626.awWell#panel{left:50%!important;transform:translateX(-50%)!important}}
html body #panel.well626.awWell#panel>.ph{background:#191610!important;min-height:52px!important;border-bottom:1px solid #4f3a24!important}
html body #panel.well626.awWell#panel #pTitle.awHeadline{position:relative;font:700 clamp(18px,2.7vw,29px)/1 var(--ft76,Cinzel),Georgia,serif!important;color:#fcead0!important;padding:11px 0 0 34px!important;letter-spacing:.01em;background-size:25px 25px!important;background-position:left center!important;min-height:31px;max-width:min(54vw,410px)!important}
#panel.awWell #pTitle.awHeadline::before{content:attr(data-aw-place);position:absolute;top:0;left:34px;font:700 8px/1 system-ui,sans-serif;text-transform:uppercase;color:#d5ac70;letter-spacing:.12em;white-space:nowrap}
html body #panel.well626.awWell#panel>.ph :is(#pClose,#pHome149){width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;border-radius:4px!important;border:1px solid #624e33!important;background:#262017!important;color:#eadabf!important}
html body #panel.well626.awWell#panel>#pBody{overflow:hidden!important;background:#191610!important;padding:0!important;margin:0!important}
html body #panel.well626.awWell#panel>.ph :is(#pTabs,#pGold){display:none!important}
#panel.awWell .w626{height:100%;min-height:0!important;display:flex!important;flex-direction:column;background:#191610}
html body #panel.well626.awWell#panel .w626core{display:grid!important;grid-template-columns:minmax(0,1.05fr) minmax(0,1.16fr) minmax(0,1fr)!important;grid-template-rows:none!important;grid-template-areas:none!important;align-content:start!important;align-items:start!important;gap:7px!important;padding:8px!important;background:none!important;min-height:0!important;flex:1 1 auto!important;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin}
html body #panel.well626.awWell#panel .w626deck{display:contents!important}
html body #panel.well626.awWell#panel .w626art{grid-area:auto!important;grid-column:1!important;grid-row:1!important;min-height:clamp(175px,28dvh,315px)!important;justify-content:space-between!important;gap:38px!important;align-self:stretch;padding:10px!important;border:1px solid #725333!important;border-radius:5px!important;background:linear-gradient(180deg,#1b140c66,#19150e0a 39%,#24160d1a 58%,#15130fe8),var(--well-art) center 50%/cover no-repeat!important}
html body #panel.well626.awWell#panel .w626art strong{font:700 clamp(19px,3.45vw,44px)/1 var(--ft76,Cinzel),Georgia,serif!important;color:#ffead0!important;max-width:7em;display:block;text-shadow:0 2px 9px #1b130e!important}
html body #panel.well626.awWell#panel .w626art .w626loc{color:#f5ce9e!important;font:700 10px/1.25 system-ui,sans-serif!important;letter-spacing:.08em!important}
html body #panel.well626.awWell#panel .w626art .w626crumb{margin:5px 0 0!important;font:500 11px/1.3 system-ui,sans-serif!important;letter-spacing:0;color:#e0c2a0!important}
html body #panel.well626.awWell#panel .w626core .w627route,html body #panel.well626.awWell#panel .w626core .w626race{grid-area:auto!important;grid-row:1!important;min-width:0!important;margin:0!important;padding:8px!important;border:1px solid #4f402c!important;border-radius:5px!important;background:#181610!important;display:block!important}
html body #panel.well626.awWell#panel .w626core .w627route{grid-column:2!important}
html body #panel.well626.awWell#panel .w626core .w626race{grid-column:3!important}
#panel.awWell .w626 .w626header{display:flex!important;min-height:26px;align-items:center;gap:5px;margin:0 0 4px!important;flex-wrap:nowrap!important}
html body #panel.well626.awWell#panel .w626header h3{font:700 clamp(11px,1.4vw,17px)/1.15 var(--ft76,Cinzel),Georgia,serif!important;color:#efdcc0!important;letter-spacing:0!important}
html body #panel.well626.awWell#panel :is(.w626refresh,[data-w626-act]){min-width:0;font:500 11px/1.15 system-ui,sans-serif!important;min-height:30px!important;background:#262014!important;border:1px solid #69543a!important;border-radius:4px!important;color:#edcc9c!important;padding:3px 6px!important}
html body #panel.well626.awWell#panel [data-w626-act]{min-height:44px!important;max-width:54%!important}
html body #panel.well626.awWell#panel .w626refresh{min-height:44px!important;white-space:nowrap}
html body #panel.well626.awWell#panel .w626path{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:3px!important;padding:0!important}
html body #panel.well626.awWell#panel .w627route:not(:has(.w626old[open])) .w626step:not(.awPeek){display:none!important}
html body #panel.well626.awWell#panel .w626step{height:44px!important;min-height:44px!important;min-width:0!important;justify-content:center!important;align-content:center!important;border:1px solid #4f402b!important;border-radius:4px!important;background:#201a12!important;color:#efcc9b!important;padding:2px!important;overflow:hidden}
html body #panel.well626.awWell#panel .w626step i{font:700 16px/1 var(--ft76,Cinzel),Georgia,serif!important;color:inherit!important}
html body #panel.well626.awWell#panel .w626step small{font:600 9px/1.08 system-ui,sans-serif!important;color:inherit!important}
html body #panel.well626.awWell#panel .w626step[aria-pressed=true]{background:linear-gradient(#51321d,#322014)!important;border-color:#d58950!important;color:#ffedcd!important;box-shadow:inset 0 -2px #d58950!important}
html body #panel.well626.awWell#panel .w626step[disabled]{background:#1c1811!important;border-color:#352a1e!important;color:#a69271!important}
#panel.awWell .awGuide{display:block;margin:5px 0;color:#d1b99c;font:500 10px/1.22 system-ui,sans-serif}
html body #panel.well626.awWell#panel .w626tier{padding:0!important;margin:0!important;border:0!important;background:none!important}
html body #panel.well626.awWell#panel .w626tiers{border:1px solid #765b37!important;border-radius:4px!important;background:#262016!important;padding:0!important}
html body #panel.well626.awWell#panel .w626tiers>summary{display:flex!important;align-items:center;justify-content:space-between;gap:5px;min-height:44px!important;padding:5px 7px!important;font:700 13px/1.2 system-ui,sans-serif!important;color:#f4dfc1!important;cursor:pointer;list-style:none}
html body #panel.well626.awWell#panel :is(.w626tiers,.w626old,.w626journal)>summary::-webkit-details-marker{display:none}
#panel.awWell .w626tiers>summary::after{content:'↓';margin-left:auto}
#panel.awWell .w626tiers[open]>summary::after{content:'↑'}
html body #panel.well626.awWell#panel .w626tiers[open]>*:not(summary){margin:5px!important}
html body #panel.well626.awWell#panel .w626pile{grid-template-columns:repeat(auto-fit,minmax(min(110px,100%),1fr))!important}
html body #panel.well626.awWell#panel .w626pile [data-tier]{white-space:normal!important}
html body #panel.well626.awWell#panel .w626tiers .w626stats{grid-template-columns:repeat(auto-fit,minmax(61px,1fr))!important}
html body #panel.well626.awWell#panel :is(.w626old,.w626journal){background:none!important;margin:4px 0 0!important;border:0!important;border-top:1px solid #4f402c!important;border-radius:0!important;padding:0!important}
html body #panel.well626.awWell#panel :is(.w626old,.w626journal)>summary{min-height:44px!important;display:flex!important;align-items:center;gap:4px;padding:3px 0!important;color:#e6bd85!important;font:650 11px/1.2 system-ui,sans-serif!important;list-style:none;cursor:pointer}
#panel.awWell :is(.w626old,.w626journal)>summary::after{content:'+';margin-inline-start:auto;font-size:16px}
#panel.awWell :is(.w626old,.w626journal)[open]>summary::after{content:'−'}
html body #panel.well626.awWell#panel .w626race .w626rows{margin:0!important}
html body #panel.well626.awWell#panel .w626race .w626row{min-height:24px!important;grid-template-columns:minmax(15px,.42fr) minmax(28px,1.7fr) minmax(14px,.55fr) minmax(18px,.52fr) minmax(27px,.9fr)!important;padding:3px 0!important;font-size:10px!important;background:none!important;gap:2px!important;border-bottom:1px solid #3e3221!important}
html body #panel.well626.awWell#panel .w626race .w626row.w626legend{display:none!important}
html body #panel.well626.awWell#panel .w626race .w626row svg{display:none!important}
html body #panel.well626.awWell#panel .w626race .w626row.w626me{background:#482e1866!important}
html body #panel.well626.awWell#panel .w626race .w626foot{margin:6px 0!important}
html body #panel.well626.awWell#panel .w626race .w626foot small{font-size:10px!important}
#panel.awWell .awFooter{min-height:52px;display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:8px;align-items:center;padding:4px 8px;border-top:1px solid #5b4528;background:#1a1711;flex:none;z-index:3}
#panel.awWell .awFooterDesc{min-width:0;display:grid;gap:3px}
#panel.awWell .awCurrent{font:700 12px/1.1 var(--ft76,Cinzel),Georgia,serif;color:#efce9e}
#panel.awWell .awResume{font:500 10px/1.1 system-ui,sans-serif;color:#c8b396}
html body #panel.well626.awWell#panel .awBack{height:44px;min-width:52px;padding:4px 6px;background:transparent!important;border:0!important;color:#eed1a6!important;font:700 13px/1 system-ui,sans-serif!important;cursor:pointer}
html body #panel.well626.awWell#panel .awFooter .w626go{font:750 14px/1.1 system-ui,sans-serif!important;color:#fff1d9!important;min-width:120px;min-height:44px!important;border:1px solid #d9965d!important;border-radius:4px!important;background:linear-gradient(#c67949,#9a512d)!important;clip-path:none!important;padding:4px 9px!important;white-space:normal}
html body #panel.well626.awWell#panel .w626bossCard:empty{display:none!important}
@media(max-width:680px) and (orientation:landscape){
 html body #panel.well626.awWell#panel .w626core{grid-template-columns:minmax(84px,.62fr) minmax(155px,1.15fr) minmax(133px,1fr)!important;gap:4px!important;padding:5px!important}
 html body #panel.well626.awWell#panel>.ph{min-height:48px!important}
 html body #panel.well626.awWell#panel .w626core :is(.w627route,.w626race){padding:5px!important}
 #panel.awWell .awGuide{margin:4px 0!important;font-size:9px!important}
 html body #panel.well626.awWell#panel .w626art{padding:6px!important}
}
@media(orientation:portrait){
 html body #panel.well626.awWell#panel{left:max(2vw,env(safe-area-inset-left))!important;top:max(3dvh,env(safe-area-inset-top))!important;width:calc(96vw - env(safe-area-inset-left) - env(safe-area-inset-right))!important;height:94dvh!important;max-height:calc(100dvh - max(3dvh,env(safe-area-inset-top)) - env(safe-area-inset-bottom))!important}
 html body #panel.well626.awWell#panel .w626core{grid-template-columns:minmax(0,1fr)!important}
 html body #panel.well626.awWell#panel .w626art{grid-row:1!important;min-height:145px!important;gap:45px!important;background-position:center 48%!important}
 html body #panel.well626.awWell#panel .w626art strong{font-size:24px!important}
 html body #panel.well626.awWell#panel .w626core .w627route{grid-row:2!important;grid-column:1!important}
 html body #panel.well626.awWell#panel .w626core .w626race{grid-row:3!important;grid-column:1!important}
 html body #panel.well626.awWell#panel .w626header h3{font-size:14px!important}
}
`;
