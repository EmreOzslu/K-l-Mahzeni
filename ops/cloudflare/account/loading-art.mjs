import {readFileSync} from 'node:fs';
const deck=readFileSync(new URL('./deck.js',import.meta.url),'utf8').trimEnd();
function swap(s,a,b){
 if(s.split(a).length!==2)throw Error('Loading art anchor expected once: '+a.slice(0,110));
 return s.replace(a,()=>b);
}
export function patchLoadingArt1452(s){
 s=swap(s,' let card,job=null,resumeFrame=false;',' let card,job=null,resumeFrame=false;\n'+deck);
 s=swap(s,`<i class="loadArt297" aria-hidden="true"></i>`,`<div class="loadArt297" aria-hidden="true"></div>`);
 s=swap(s,`const m=d.id==='town'?cards.get('town')||{}:{...cards.get('dungeon'),...cards.get('act-'+d.act),...(d.boss?cards.get('boss-'+d.act):null),...cards.get(d.id)};`,
 `const prior=d.id==='town'?cards.get('town')||{}:{...cards.get('dungeon'),...cards.get('act-'+d.act),...(d.boss?cards.get('boss-'+d.act):null),...cards.get(d.id)};
  const selected=chooseArt297(d,q),m=selected||prior;
  const bg=n.firstElementChild;bg.replaceChildren();
  n.classList.toggle('loadAnimate297',!!selected);delete n.dataset.artReady;
  q.copySeq297=copyCount297++;
  q.copyLore297=m.lore||prior.lore;
  const tips=d.id==='town'?townTips297:cryptTips297;
  const i=Math.floor(q.copySeq297/2)%tips.length;
  q.copy297=[0,1,2].map(p=>(q.copySeq297+p)%2===0&&q.copyLore297?q.copyLore297:tips[(i+(p===2?1:0))%tips.length]);`);
 s=swap(s,`lore.textContent=text(q.start?startTips[0]:m.lore);lore.hidden=!lore.textContent;q.tip=0;`,
 `setCaption297(q,0);q.tip=0;`);
 s=swap(s,`n.style.removeProperty('--load-art297');
  if(!m.art)return;
  // Only one destination image, and never leave the player waiting for it.
  const image=new Image();image.decoding='async';image.fetchPriority='low';
  image.onload=()=>{if(job===q)n.style.setProperty('--load-art297','url("'+m.art+'")');};
  image.src=m.art;`,
 `if(!m.art)return;
  // Exactly one request; the CSS gradient is the offline/404 fallback.
  const image=new Image();image.alt='';image.decoding='async';image.fetchPriority='low';image.hidden=true;
  image.onload=()=>{if(job===q){image.hidden=false;n.dataset.artReady='1';}};
  image.onerror=()=>{if(job===q){delete n.dataset.artReady;credit.hidden=true;}};
  bg.append(image);
  image.src=m.art;`);
 const oldTips=s.match(/ const startTips=\[\n(?:[^\n]*\n){3} \];\n/);
 if(!oldTips)throw Error('Loading art: three legacy setup tips expected');
 s=swap(s,oldTips[0],'');
 s=swap(s,'startTips.length-1','q.copy297.length-1');
 s=swap(s,`if(card)card.hidden=true;`,`if(card){
   card.hidden=true;
   const pic=card.firstElementChild.firstElementChild;
   if(pic){pic.onload=pic.onerror=null;pic.removeAttribute('src');pic.remove();}
  }`);
 s=swap(s,`if(q.tip!==tip){q.tip=tip;node().lastElementChild.children[2].textContent=text(startTips[tip]);}`,
 `if(q.tip!==tip){q.tip=tip;setCaption297(q,tip);}`);
 s=swap(s,`   try{setCopy(d,q);node().hidden=false;node().focus({preventScroll:true});schedule(q);}`,
 `   try{setCopy(d,q);node().hidden=false;node().focus({preventScroll:true});schedule(q);}`); // timing guard

 return s;
}

export function patchLoadingArtCss1452(s){
 return swap(s,`#kmWellLoad297 .loadArt297{
 position:absolute;inset:0;pointer-events:none;
 background:linear-gradient(90deg,#100d0cfa 0%,#100d0ce0 36%,#100d0c80 74%,#100d0ca8 100%),
  linear-gradient(0deg,#100d0ced,transparent 55%),var(--load-art297, radial-gradient(ellipse at 74% 39%,#463326,#14100d 66%)) center / cover;
}`,
`#kmWellLoad297 .loadArt297{
 position:absolute;inset:0;pointer-events:none;
 background:radial-gradient(ellipse at 74% 39%,#463326,#14100d 66%);
}
#kmWellLoad297 .loadArt297 img{
 position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 43%;
 transform-origin:61% 43%;
}
#kmWellLoad297 .loadArt297::after{
 content:"";position:absolute;inset:0;
 background:linear-gradient(90deg,#100d0cf2 0%,#100d0cc9 34%,#100d0c38 75%,#100d0c69 100%),
  linear-gradient(0deg,#100d0ce6,transparent 65%);
}
@media(prefers-reduced-motion:no-preference){
 #kmWellLoad297.loadAnimate297[data-art-ready="1"]:not([hidden]) .loadArt297 img{
  animation:loadDrift297 11s ease-out both;
 }
}
@keyframes loadDrift297{from{transform:scale(1.015)}to{transform:scale(1.055)}}`);
}
