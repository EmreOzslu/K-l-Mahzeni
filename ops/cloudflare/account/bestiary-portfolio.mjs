export function patchBestiaryPortraits(s, roster){
 const once=(from,to)=>{const i=s.indexOf(from);if(i<0||s.indexOf(from,i+from.length)>=0)throw Error('Bestiary portfolio anchor '+from.slice(0,100));s=s.slice(0,i)+to+s.slice(i+from.length);};
 const bosses=['king','nun','kok','smith','bishop','ash_hask','ash_gisli'];
 if(!Array.isArray(roster)||roster.length!==9||roster.slice(0,8).some(g=>g.length!==12)||roster[8].length!==6)throw Error('Bestiary atlas roster');
 const ids=roster.flat();if(new Set([...ids,...bosses]).size!==109||ids.some(x=>!/^[a-z][a-z0-9_]*$/.test(x)))throw Error('Bestiary roster keys');
 const map=Object.create(null);
 roster.forEach((ids,i)=>{const cols=ids.length===6?3:4,rows=ids.length===6?2:3;
  ids.forEach((k,j)=>map[k]=[i+1,j%cols,Math.floor(j/cols),cols,rows]);});
 bosses.forEach((k,j)=>map[k]=[10,j%4,Math.floor(j/4),4,2]);
 const helper=`
const BESTART632=${JSON.stringify(map)};
const BESTART632_G=${JSON.stringify([...roster,bosses])};
function bestArt632Pic(k){
 if(!Object.hasOwn(BESTART632,k))return '';
 const [atlas,x,y,w,h]=BESTART632[k];
 return '<span class="bestArt632-pic" aria-hidden="true"><img loading="lazy" decoding="async" alt="" src="assets/ui/bestiary/folio-'+atlas+'.webp?v=1" style="width:'+(w*100)+'%;height:'+(h*100)+'%;left:'+(-100*x)+'%;top:'+(-100*y)+'%"></span>';
}
function bestArt632Gallery(seen){
 const name=k=>{if(k==='ash_hask')return T16('Kapı Bekçisi Hask','Hask the Gatekeeper');if(k==='ash_gisli')return T16('Çıkrıkçı Gisli','Gisli the Winchkeeper');const n=ENEMY[k]?.n||BOSS[k]?.n||k;return T16(n,typeof trEnemy12==='function'?trEnemy12(n):n);};
 return '<details class="bestArt632-gallery"><summary>'+T16('Görsel arşiv · 109 varlık','Art archive · 109 creatures')+'</summary>'+BESTART632_G.map((g,i)=>'<details><summary>'+(i===9?T16('Patronlar ve kat bekçileri','Bosses and floor guardians'):T16('Yaratık paftası ','Creature folio ')+(i+1))+'</summary><div class="bestArt632-grid">'+g.map(k=>'<figure>'+bestArt632Pic(k)+'<figcaption>'+esc(name(k))+(seen[k]>0?'<small class="bestArt632-count">'+Number(seen[k])+' '+T16('öldürme','kills')+'</small>':'')+'</figcaption></figure>').join('')+'</div></details>').join('')+'</details>';
}
`;
 once('XP.codex={t:',helper+'XP.codex={t:');
 once("return \`<div><b>\${esc(d.n||k)}</b><small>\${P.bk[k]}", "return \`<div>\${bestArt632Pic(k)}<b>\${esc(d.n||k)}</b><small>\${P.bk[k]}");
 const body=' const seen=P.kills12||{};const L=Object.keys(ENEMY).filter(k=>ENEMY[k]&&ENEMY[k].n&&!/dummy|pvp|mimic|kulsutun/.test(k));';
 const bi=s.indexOf(body),end=s.indexOf("PERSIST.push('kills12');",bi);
 if(bi<0||end<0||s.indexOf(body,bi+1)>=0||!s.slice(bi,end).includes('ic12Css'))throw Error('Bestiary portrait panel hook');
 s=s.slice(0,bi)+" return bestArt632Gallery(P.kills12||{});};}\n"+s.slice(end);
 once("B.insertAdjacentHTML('beforeend','<div class=\"be77\">'+h2+'</div>')", "B.insertAdjacentHTML('afterbegin','<div class=\"be77\">'+h2+'</div>')");
 once('</head>',`<style>
.bestArt632-gallery{margin:0 0 10px;padding:4px 10px;background:#1c1512;border:1px solid #75563c;border-radius:4px;color:#ead6b7}
.bestArt632-gallery summary{cursor:pointer;min-height:40px;align-content:center;font-weight:650}
.bestArt632-gallery details{border-top:1px solid #47362b}
.bestArt632-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(108px,45%),1fr));gap:8px;padding:4px 0 12px}
.bestArt632-grid figure{margin:0;background:#15100e;border:1px solid #513a2b;text-align:center;overflow:hidden}
.bestArt632-grid figcaption{padding:5px;line-height:1.3;overflow-wrap:anywhere;}
.bestArt632-count{display:block;color:#c9ad8b;font-size:.8em;padding:2px}\n.bestArt632-pic{position:relative;display:block;aspect-ratio:1;overflow:hidden;background:#211913}
.bestArt632-pic img{position:absolute;display:block;max-width:none!important;max-height:none!important;object-fit:fill}
.xbst>div:has(.bestArt632-pic){min-height:59px}
.xbst>div>.bestArt632-pic{float:left;width:46px;margin-right:9px;border:1px solid #6e4b36;border-radius:3px}
</style></head>`);
 return s;
}
