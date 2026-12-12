/* x221 · Mahzen odağı: yan bölgelerin yeni seferlerini kapat, kayıtlarına/aktif seferlerine dokunma. */
const SIDE221=new Set(['device','xs_world','xs_w10kuzey','xs_w10dogu','xs_w10bati','xs_w10bozkir','xs_sea','xs_atlas','xs_train','xs_train10','xs_uber12']);
const SOON221=[
 ['Açık Dünya','Open World','Kül Bozkırı, sınır bölgeleri ve Ocak','Ashen Steppe, borderlands and the Hearth'],
 ['Atlas','Atlas','Harita Cihazı ve yan seferler','Map Device and side expeditions'],
 ['Kül Denizi','Ashen Sea','Liman ve batık takımadalar','Harbor and sunken archipelago'],
 ['Talim ve Arena','Training and Arena','Talim alanları, arena ve haftalık patron','Training grounds, arena and the weekly boss']
];
const soonTitle221=()=>T16('Çok Yakında','Coming Soon');
function soonOpen221(){
 if(MODE!=='play'||!P)return;
 XP.soon221.t=soonTitle221();
 openX('soon221');
}
XP.soon221={t:'Çok Yakında',html:()=>`<section class="soon221" aria-label="${soonTitle221()}"><p>${T16('Şimdilik ana rota: Kül Kalesi → Kül Kuyusu → Mahzen.','For now, follow the main route: Ashen Keep → Ash Well → Crypt.')}</p><ul>${SOON221.map(([tr,en,trd,end])=>`<li><b>${T16(tr,en)}</b><small>${T16(trd,end)}</small></li>`).join('')}</ul></section>`};
function scrubTown221(z){
 if(!z||z!==TOWN||z.focus221)return;
 z.focus221=true;
 const take=(list,obj)=>{if(!obj)return;const i=list.indexOf(obj);if(i>=0)list.splice(i,1);};
 const hidden=new Set();
 for(let i=z.inter.length-1;i>=0;i--){
  const it=z.inter[i];
  if(!SIDE221.has(it.kind))continue;
  const g=it.stationVisual||it.g;
  if(g){hidden.add(g);if(g.parent)g.parent.remove(g);}
  take(z.lights,it.stationLight);
  if(it.stationLabel?.el)it.stationLabel.el.remove();
  take(z.labels,it.stationLabel);
  z.inter.splice(i,1);
 }
 for(let i=z.anim.length-1;i>=0;i--){
  let o=z.anim[i].o||z.anim[i].g;
  while(o&&!hidden.has(o))o=o.parent;
  if(o)z.anim.splice(i,1);
 }
}
scrubTown221(TOWN);
{const prev=buildTown;buildTown=function(){const r=prev.apply(this,arguments);scrubTown221(TOWN);return r;};}
/* M opens the real local map. Its footer points to the single noninteractive preview. */
openMap12=function(){mapOpen114();};
{const prev=mapOpen114;mapOpen114=function(){
 const r=prev.apply(this,arguments),footer=MAP114.on&&MAP114.el?.querySelector('.m114f');
 if(footer&&Z===TOWN){
  let b=footer.querySelector('[data-soon221]');
  if(!b){
   b=document.createElement('button');b.type='button';b.className='btn sm';b.dataset.soon221='1';
   b.onclick=()=>{mapClose114();soonOpen221();};footer.appendChild(b);
  }
  b.hidden=false;b.textContent=soonTitle221();
 }else if(footer){const b=footer.querySelector('[data-soon221]');if(b)b.hidden=true;}
 return r;
};}
/* Guard stale/menu entry points before consuming a key, dispatching an arena, or creating a zone.
   Do not gate normal enterFloor/enterKuyu, goTown, returnToDungeon, or progression within a live side run. */
{const prev=openNpc;openNpc=function(k){if(k==='device')return soonOpen221();return prev.apply(this,arguments);};}
{const prev=openX;openX=function(k){if(k==='sea'||k==='atlas')return soonOpen221();return prev.apply(this,arguments);};}
openMap=()=>{};
enterWorld=()=>{};
enterDir10=()=>{};
enterTraining=()=>{};
enterTrain10=()=>{};
openUber12=soonOpen221;
enterUber12=()=>{};
atEnter=()=>{};
{const prev=enterSea;enterSea=function(d){if(Z?.sea&&d===Z.sea+1)return prev.apply(this,arguments);};}
arenaStart=soonOpen221;
{const prev=arenaEnter;arenaEnter=function(){if(Z?.pvp)return prev.apply(this,arguments);};}
const style221=document.createElement('style');
style221.textContent=`
.soon221{max-width:640px;margin:auto;font-family:Cinzel,Georgia,serif}.soon221>p{color:var(--dim,#c3b59f);font-size:12px}.soon221 ul{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:8px}.soon221 li{padding:9px 12px;border:1px solid #b7986c55;border-radius:6px;background:#211a1466}.soon221 b,.soon221 small{display:block;font-family:inherit}.soon221 b{font-size:12px;color:#efdbb7}.soon221 small{color:#c3b59f;padding-top:4px;font-size:10px}.m114f>[data-soon221]{margin-inline-start:auto;font-family:Cinzel,Georgia,serif}.m114f>[data-soon221][hidden],[data-arena]{display:none!important}`;
document.head.appendChild(style221);
