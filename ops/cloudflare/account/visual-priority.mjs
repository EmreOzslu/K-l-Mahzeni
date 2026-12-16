const style=`<style id="ashVisualPriority37">
/* The button stays operable; only competing decoration recedes. */
html body.ashWarnFront37 #hud #ctx:not(.compact-marker472)::after{animation:none!important;opacity:.24!important}
html body.ashWarnFront37 #hud #ctx:not(:active):not(:focus-visible){box-shadow:inset 0 0 0 1px #ad96703b!important}
html body.ashWarnFront37 #labels .lbl:is(.r0,.r1,.r2):not(.npc):not([data-ash-rarity]){opacity:.53!important}
html body.ashWarnFront37 #reach612.on612{opacity:.52}
</style>`;
export function patchVisualPriority37(html){
 if(html.includes('id="ashVisualPriority37"'))throw new Error('Visual priority already installed');
 const swap=(a,b)=>{if(html.split(a).length!==2)throw new Error('Expected one visual priority anchor');html=html.replace(a,b);};
 swap('const SVG146={\n',`const SVG146={
 door37:'<svg class="ic146" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V10a7 7 0 0 1 14 0v11M3 21h18M8 20V10a4 4 0 0 1 8 0v10M13 14h.4"/></svg>',
 altar37:'<svg class="ic146" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h18l-2 4H5zM8 14v5m8-5v5M5 21h14M12 3l2.5 4L12 9 9.5 7z"/></svg>',
`);
 swap(" const k=String(it.kind||''),l=String(it.label||'').toLocaleLowerCase('tr');",
      ` const k=String(it.kind||''),l=String(it.label||'').toLocaleLowerCase('tr');
 if(Z?.kind==='dungeon'&&Z.floor>=1&&Z.floor<=2){
  if(k==='bossdoor'||k==='portal'&&it.pk==='exit')return 'door37';
  if(k==='alt16'||k==='shrine'||it.pactAltar13)return 'altar37';
 }`);
 swap(" const it=nearestInter();if(it&&it.label){setT('#ctx',it.label);setS('#ctx','display','block');}else setS('#ctx','display','none');",
      ` const it=nearestInter();if(it&&it.label){setT('#ctx',it.label);setS('#ctx','display','block');}else setS('#ctx','display','none');
 const canReadWarn37=!P.dead&&MODE==='play'&&Z?.kind==='dungeon'&&Z.floor>=1&&Z.floor<=2;
 let warn37=false;
 if(canReadWarn37)for(const o of Z.tele){
  if(o.own==='e'&&o.dmg>0&&o.delay-o.t<=.85&&!(o.src?.dead&&o.cancelOnDeath)&&teleHits(o,P.x,P.z)){
   warn37=true;break;
  }
 }
 if(warn37!==!!HC.warnFront37){HC.warnFront37=warn37;document.body.classList.toggle('ashWarnFront37',warn37);}`);
 swap('</head>',style+'</head>');
 return html;
}
