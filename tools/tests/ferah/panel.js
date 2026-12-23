/* 1000 · Hata avı: her paneli açar, görünen her düğmeye bir kez basar. Ölü düğme, örtülü düğme, bozuk yazı ve hata arar. gece800_web.py içinden yüklenir. */
globalThis.FERAH=(()=>{
 const ATLA=/sil\b|sıfırla|ana menü|menüye|çıkış|indir|yükle|tam ekran|paylaş|davet|odaya|oda kur|google|giriş yap|yeniden başlat|kopyala|kaydı aktar|dışa|içe/i,hata=[];
 window.addEventListener('error',e=>hata.push('E '+e.message));const ce=console.error;console.error=function(...a){hata.push('C '+a.map(x=>x&&x.stack?x.stack.split('\n').slice(0,3).join(' '):String(x)).join(' ').slice(0,300));return ce.apply(console,a);};
 const h=s=>{let v=0;for(let i=0;i<s.length;i++)v=(Math.imul(v,31)+s.charCodeAt(i))|0;return s.length+':'+v;};
 const gor=e=>{if(!e.getClientRects().length)return 0;const c=getComputedStyle(e);return c.visibility!=='hidden'&&+c.opacity>.05&&c.pointerEvents!=='none';};
 const dis=()=>[...document.body.children].filter(x=>/modal|xdoor|pop|sheet|menu/i.test(x.className+x.id)&&x.id!=='panel'&&gor(x)).map(x=>x.outerHTML.replace(/style="[^"]*"/g,'')).join('');
 const durum=()=>[PANEL,XK,NPCK,PTAB,ITAB,BOON_OPEN,MODE,h($('#panel').outerHTML),h(dis()),h($('#lootlog')?$('#lootlog').innerHTML:''),h(document.querySelector('#toast,#msg,.toast')?document.querySelector('#toast,#msg,.toast').innerHTML:''),JSON.stringify(SET),P.gold,P.inv.length,JSON.stringify(P.cur),JSON.stringify(P.mats),P.treePts,(P.tree||[]).length,JSON.stringify(P.load),document.body.className,document.activeElement&&document.activeElement.id,window.__acti||0].join('|');
 const op=window.open;window.open=function(){window.__acti=(window.__acti||0)+1;return null;};
 const say=x=>(x.innerText||x.getAttribute('aria-label')||x.title||'').trim().replace(/\s+/g,' ').slice(0,46);
 function zengin(){P.lvl=30;P.maxFloor=Math.max(P.maxFloor||1,32);P.floor=1;P.gold=5e6;for(const k in CURR)P.cur[k]=60;for(const k in MATS)P.mats[k]=400;P.treePts=12;P.inv=[];for(const s of ['weapon','helm','armor','gloves','boots','belt','amulet','ring'])for(const r of [1,3])try{const i=makeGear(28,r,s);i.unid=false;P.inv.push(i);}catch(e){}for(const s of ['weapon','helm','armor','gloves','boots','belt','amulet','ring1','ring2'])try{const i=makeGear(25,2,s.startsWith('ring')?'ring':s);i.unid=false;P.eq[s]=i;}catch(e){}calcStats();P.hp=ST.maxHp;return 1;}
 const stil=document.createElement('style');stil.textContent='*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important}';
 const kapat=()=>{document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch(e){}});document.querySelectorAll('.modal:not(dialog),#kmnew,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){}BOON_OPEN=false;if(PANEL)try{closePanel()}catch(e){hata.push('kapat '+e.message)}MODE='play';};
 const ac=r=>{kapat();SEL=null;PTAB=null;const [k,a]=r.split(':');if(k==='x')openX(a);else if(k==='npc')openNpc(a);else openPanel(k);};
 const kokler=()=>['inv','skills','pas','set','net',...Object.keys(XP).map(k=>'x:'+k),...['smith','alch','occ','gam','stash','wp','tier','device','stab'].map(k=>'npc:'+k)];
 async function gez(L,sn){document.head.appendChild(stil);const t0=performance.now0(),R=[];const S0=JSON.stringify(SET);
  for(const r of L){if(performance.now0()-t0>sn*1000){R.push(['SÜRE',r]);break;}hata.length=0;const o={k:r};try{ac(r);adim(1,()=>{});}catch(e){R.push({k:r,ac:e.message});continue;}
   if(!PANEL){const m=dis();o.acilmadi=m?'modal':1;if(!m){R.push(o);}kapat();continue;}
   const tabs=[...document.querySelectorAll('#pTabs [data-tab]')].filter(gor).map(b=>b.dataset.tab);const gorulen=new Set(),olu=[],ortu=[],kucuk=[],bozuk=[],her=[];let nb=0;
   for(const t of tabs.length?tabs:[null]){const kur=()=>{ac(r);if(t){const b=document.querySelector('#pTabs [data-tab="'+t+'"]');if(b)b.click();}adim(1,()=>{});};kur();
    const tx=$('#panel').innerText;const bz=/undefined|NaN|\[object|null\b|Hata:|\{[a-z0-9]+\}/.exec(tx);if(bz)bozuk.push((t||'')+': '+tx.slice(Math.max(0,bz.index-30),bz.index+40).replace(/\s+/g,' '));
    const sec=()=>[...$('#panel').querySelectorAll('button,[role=button],input[type=checkbox],select,[data-act]')].filter(b=>gor(b)&&!b.disabled);
    const n=sec().length;for(let i=0;i<n&&i<70;i++){let B=sec();if(B.length!==n){kur();B=sec();}const b=B[i];if(!b||b.disabled)continue;const y=say(b),sg=b.className.toString().replace(/\b(on|sel|nw)\b/g,'').trim()+'|'+(Object.keys(b.dataset)[0]||'')+'|'+(/ic5|cell/.test(b.className)?'':y);
     if(gorulen.has(sg))continue;gorulen.add(sg);nb++;
     b.scrollIntoView({block:'center',inline:'center',behavior:'instant'});const q=b.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2,el=document.elementFromPoint(cx,cy);
     if(cx<0||cy<0||cx>innerWidth||cy>innerHeight)ortu.push((t||'')+'/'+y+' [ekran dışı '+[cx|0,cy|0]+']');else if(el&&!b.contains(el)&&!el.contains(b))ortu.push((t||'')+'/'+y+' < '+(el.id||el.className||el.tagName).toString().slice(0,40));
     if(matchMedia('(pointer:coarse)').matches&&(q.height<28||q.width<28))kucuk.push(y+' '+(q.width|0)+'x'+(q.height|0));
     if(ATLA.test(y)||b.tagName==='SELECT'||b.type==='checkbox')continue;
     adim(14,()=>{});if(!b.isConnected)continue;const once=durum(),hs=hata.length,on=/\bon\b/.test(b.className)||b.getAttribute('aria-pressed')==='true'||b.getAttribute('aria-selected')==='true'||b.getAttribute('aria-current');
     try{b.click();}catch(e){hata.push('TIK '+y+' '+e.message);}adim(1,()=>{});if(hata.length>hs)her.push((t||'')+'/'+y+' → '+hata.slice(hs,hs+2).join(' ¦ '));
     if(once===durum()&&!on){adim(2,()=>{});await new Promise(z=>setTimeout(z,60));if(once===durum())olu.push((t||'')+'/'+y+' ('+(b.id||b.className||Object.keys(b.dataset))+')');}
     if(PANEL!==(r.split(':')[0])||document.querySelector('.modal')||P.dead||Z.kind!=='town'&&Z.kind!=='hub'){if(P.dead){P.dead=false;P.hp=ST.maxHp;}zengin();kur();}
    }}
   o.n=nb;if(olu.length)o.olu=olu;if(ortu.length)o.ortu=ortu.slice(0,14);if(kucuk.length)o.kucuk=[...new Set(kucuk)].slice(0,8);if(bozuk.length)o.bozuk=bozuk;if(her.length)o.hata=her;R.push(o);try{Object.assign(SET,JSON.parse(S0));}catch(e){}}
  kapat();return R;}
 /* oyun ekranındaki düğmeler */
 async function hud(sn){document.head.appendChild(stil);const t0=performance.now0(),R=[],G=new Set();for(let i=0;i<60&&performance.now0()-t0<sn*1000;i++){kapat();adim(16,()=>{P.hp=ST.maxHp;});const B=[...document.querySelectorAll('button,[role=button]')].filter(b=>!b.closest('#panel,#menu,.modal,dialog')&&gor(b)&&!b.disabled).filter(b=>!G.has(b.id||b.className+say(b)));if(!B.length)break;const b=B[0],k=b.id||b.className+say(b);G.add(k);const q=b.getBoundingClientRect(),el=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2),o={b:k.slice(0,40),y:say(b),r:[q.left|0,q.top|0,q.width|0,q.height|0]};if(!el||!b.contains(el)&&!el.contains(b))o.ortu=el?(el.id||el.className||el.tagName).toString().slice(0,40):'dışarıda';const h0=hata.length,d0=durum();if(!ATLA.test(o.y))try{for(const t of ['pointerdown','pointerup'])b.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:7,pointerType:'touch',clientX:q.left+q.width/2,clientY:q.top+q.height/2}));b.click();}catch(e){hata.push('TIK '+e.message);}adim(3,()=>{});if(d0===durum())o.sessiz=1;if(hata.length>h0)o.hata=hata.slice(h0,h0+2);R.push(o);}return R;}
 const sabit=()=>document.head.appendChild(stil);
 /* kutusundan taşan ya da kesilen yazılar */
 function tas(){const R=[];for(const e of $('#panel').querySelectorAll('*')){if(!e.childNodes.length||![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())||!gor(e))continue;const c=getComputedStyle(e),dx=e.scrollWidth-e.clientWidth,dy=e.scrollHeight-e.clientHeight;if(e.clientWidth&&(dx>3||dy>5)&&c.display!=='inline'&&(c.overflowX!=='auto'&&c.overflowX!=='scroll'&&c.overflowY!=='auto'&&c.overflowY!=='scroll'))R.push([say(e),(e.id||e.className||e.tagName).toString().slice(0,24),dx,dy]);}return R.slice(0,25);}
 return{gez,hud,sabit,tas,kokler,zengin,ac,kapat,hata};
})();1
