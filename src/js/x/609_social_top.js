/* 609 · Üst şeritte küçük Sosyal; yazısız Menü ve görülmemiş bildirim noktası. */
(()=>{
 const style=document.createElement('style');
 style.textContent=`
 html body:is(.hud-pc,.hud-mob) #ml17.social609 .k17{margin-inline-start:51px}
 html body.hud-mob #ml17.social609 .k17{margin-inline-start:70px}
 html body #social609,html body #kmBrorestRoster.social609{position:fixed!important;left:var(--soc609-x)!important;top:var(--soc609-y)!important;right:auto!important;width:44px!important;z-index:94}
 html body #social609,html body #kmBrorestRoster.social609 #kmBrorestToggle{display:grid;place-items:start center!important;width:44px!important;height:44px!important;padding:0;border:0;background:none;color:#eedfc5;cursor:pointer;touch-action:manipulation}
 html body #social609[hidden]{display:none!important}
 html body #kmBrorestRoster.social609Blocked{display:none!important}
 #social609 span,html body #kmBrorestRoster.social609 #kmBrorestBadge{box-sizing:border-box;width:31px!important;height:18px!important;margin:3px 0 0!important;transform:none!important;display:flex;align-items:center;justify-content:center;gap:4px;border:1px solid #9c83556b;border-radius:5px;background:#161916ee;pointer-events:none}
 #social609 i{width:5px;height:5px;border-radius:50%;background:#a69c88}
 #social609.on i{background:#6ed58b}
 html body #kmBrorestRoster.social609 #kmBrorestBadge>span{display:none}
 html body #kmBrorestRoster.social609 #kmBrorestPlayers{top:45px!important;right:auto!important;left:0!important}
 html body:is(.hud-pc,.hud-mob) #drwb10#drwb10{grid-template:1fr / 1fr!important;place-items:center!important;gap:0!important}
 html body #drwb10#drwb10 .ashDrawerLabel{display:none!important}
 #drwb10 .unread609{position:absolute;right:3px;top:3px;width:6px;height:6px;border-radius:50%;background:#f49a43;box-shadow:0 0 0 1px #17100c;pointer-events:none;z-index:2}
 #drwb10 .unread609[hidden]{display:none!important}
 /* Shrink the painted button, not its existing touch surface or anchor. */
 html body.hud-mob #drwb10#drwb10:is(#drwb10){background:none!important;box-shadow:none!important;border-color:transparent!important}
 html body.hud-mob #drwb10#drwb10:is(#drwb10)::before{
  content:""!important;display:block!important;position:absolute;inset:20%!important;transform:none!important;
  background:radial-gradient(circle at 50% 38%,#3a302a,#171412 75%)!important;
  box-shadow:0 0 0 1px #8c734b99,0 0 0 2px #0b0908!important;
  border:0!important;border-radius:5px!important;pointer-events:none!important
 }
 html body.hud-mob #drwb10#drwb10:is(#drwb10) svg{position:relative;transform:scale(.6)!important}
 html body.hud-mob #drwb10 .unread609{right:18%;top:18%;width:4px;height:4px}
 html body.hud-mob #ash522{transform:translateX(-50%) scale(.7)!important;transform-origin:top center;opacity:.6!important}
 
 `;
 document.head.append(style);
 const tr=(a,b)=>T16(a,b);
 const native=document.createElement('button');native.id='social609';native.type='button';native.hidden=true;
 native.innerHTML='<span aria-hidden="true"><i></i><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="8" r="3"/><path d="M3 19v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-14a3 3 0 0 1 0 6m1 2a4 4 0 0 1 4 4v2"/></svg></span>';
 native.setAttribute('aria-label',tr('Sosyal · Parti','Social · Party'));
 native.title=tr('Sosyal · Parti','Social · Party');
 native.onclick=()=>{if(MODE==='play')togglePanel('net');};
 document.body.append(native);
 let bound=null,dot=null,seen='',lastTitle=null,lastArea=null;const boundOnce=new WeakSet();
 function notice(){
  if(document.hidden)return;const btn=$('#drwb10');if(!btn)return;
  if(btn!==bound){
   bound=btn;dot=btn.querySelector('.unread609');
   if(!boundOnce.has(btn)){
    const clear=()=>{if(btn!==bound)return;seen=key();if(dot&&!dot.hidden)dot.hidden=true;};
    btn.addEventListener('pointerdown',clear,true);btn.addEventListener('click',clear,true);boundOnce.add(btn);
   }
  }
  if(!dot||dot.parentNode!==btn){dot=document.createElement('i');dot.className='unread609';dot.setAttribute('aria-hidden','true');dot.hidden=true;btn.append(dot);}
  const k=key();if(!k||PANEL==='x'&&XK==='hub26'||btn.classList.contains('on'))seen=k;
  const unread=!!k&&k!==seen;if(dot.hidden===unread)dot.hidden=!unread;
  const label=unread?tr('Menü · yeni bildirim','Menu · new notifications'):tr('Menü','Menu');
  if(btn.getAttribute('aria-label')!==label)btn.setAttribute('aria-label',label);
  if(btn.title!==label)btn.title=label;
 }
 function key(){
  if(MODE!=='play'||!P)return '';
  const badges=badges26();return Object.keys(badges).sort().filter(k=>badges[k]>0).map(k=>k+':'+badges[k]).join('|');
 }
 let ro=null;
 if(typeof ResizeObserver==='function')ro=new ResizeObserver(()=>position());
 function stopObserve(){if(lastTitle||lastArea){ro?.disconnect();lastTitle=lastArea=null;}}
 function position(){
  if(document.hidden)return;const roster=$('#kmBrorestRoster'),title=$('#ml17'),area=title?.querySelector('.k17');
  const live=MODE==='play'&&P&&!P.dead&&title&&!document.body.classList.contains('pan14')&&
   !document.body.classList.contains('pnlo10')&&!document.body.classList.contains('shipTake176')&&!document.body.classList.contains('cin27');
  const hidden=!!roster||!live;if(native.hidden!==hidden)native.hidden=hidden;
  roster?.classList.toggle('social609Blocked',MODE==='play'&&(!live||!area));
  if(title)title.classList.toggle('social609',!!live&&!!area);
  if(!live||!area){stopObserve();if(roster?.classList.contains('social609')){roster.classList.remove('social609');if(typeof DUZ593!=='undefined')DUZ593.later();}return;}
  if(title!==lastTitle||area!==lastArea){ro?.disconnect();ro?.observe(title);ro?.observe(area);lastTitle=title;lastArea=area;}
  const a=area.getBoundingClientRect(),t=title.getBoundingClientRect();
  if(!t.width||!a.width){if(!native.hidden)native.hidden=true;roster?.classList.add('social609Blocked');return;}
  const x=Math.round(Math.max(0,a.left-47)),y=Math.max(0,Math.round((a.top+a.bottom)/2-12));
  const dst=roster||native;
  if(!dst.classList.contains('social609')){
   dst.classList.add('social609');
   if(roster)for(const k of ['top','left','right'])dst.style.removeProperty(k);
  }
  if(dst.style.getPropertyValue('--soc609-x')!==x+'px')dst.style.setProperty('--soc609-x',x+'px');
  if(dst.style.getPropertyValue('--soc609-y')!==y+'px')dst.style.setProperty('--soc609-y',y+'px');
  native.classList.toggle('on',!!NET.on&&NET.peers.length>0);
 }
 if(typeof DUZ593!=='undefined'){const place=DUZ593.place;DUZ593.place=function(){if(!$('#kmBrorestRoster')?.classList.contains('social609'))return place.apply(this,arguments);};}
 addEventListener('resize',position,{passive:true});
 let placeTimer=null,noticeTimer=null;
 function sync(){
  if(document.hidden){if(placeTimer!==null)clearInterval(placeTimer);if(noticeTimer!==null)clearInterval(noticeTimer);placeTimer=noticeTimer=null;stopObserve();return;}
  if(placeTimer===null)placeTimer=setInterval(position,600);
  if(noticeTimer===null)noticeTimer=setInterval(notice,1000);
 }
 document.addEventListener('visibilitychange',()=>{sync();if(!document.hidden){position();notice();}});sync();
})();
