export function patchRestTipFold(s){
 const once=(from,to)=>{if(s.split(from).length!==2)throw Error('Unexpected rest journal anchor');s=s.replace(from,to);};
 once("#rest457 .restBody457{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;padding:4px 12px 10px}",
 `#rest457 .restBody457{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;padding:4px 12px 10px}
#rest457 details[data-rest-tip-fold]{margin:4px 0;border:1px solid #b89b6a47;border-radius:6px;background:#14100c70}
#rest457 details[data-rest-tip-fold]>summary{min-height:44px;box-sizing:border-box;cursor:pointer;touch-action:manipulation;padding:12px 10px;color:#e2cba3}
#rest457 details[data-rest-tip-fold]>summary:focus-visible{outline:1px solid #d8b97c;outline-offset:2px}
#rest457 details[data-rest-tip-fold] .cd{margin-inline:5px}`);
 once("  u.querySelector('.restBody457').innerHTML=h;\n },\n load(){",
 `  const body=u.querySelector('.restBody457');
  const openTips=this.tab==='tip'?[...body.querySelectorAll('details[data-rest-tip-fold][open]')].map(e=>e.dataset.restTipFold):[];
  body.innerHTML=h;
  for(const detail of body.querySelectorAll('details[data-rest-tip-fold]'))if(openTips.includes(detail.dataset.restTipFold))detail.open=true;
 },
 load(){`);
 const a="  if(typeof ACTRULE!=='undefined')h+=`<div class=\"nt\">${T16('Bölge kuralları','Realm rules')}</div>`+ACTRULE.map";
 const b="  if(typeof SYSL!=='undefined')h+=`<div class=\"nt\">${T16('Sistemler','Systems')}</div>`+SYSL.map";
 once(a,`  const fold=(key,title,body)=>SET.detailedHUDAsh===true?'<div class="nt">'+title+'</div>'+body:
   '<details data-rest-tip-fold="'+key+'"><summary>'+title+'</summary>'+body+'</details>';
  if(typeof ACTRULE!=='undefined'&&ACTRULE.length)h+=fold('realm',T16('Bölge kuralları','Realm rules'),ACTRULE.map`);
 once(b,`  if(typeof SYSL!=='undefined'&&SYSL.length)h+=fold('systems',T16('Sistemler','Systems'),SYSL.map`);
 once("style=\"color:#ff9a4a\">!</span><div class=\"tx\"><b>${esc(r.n)}</b><p>${esc(r.d)}</p></div></div>`).join('');",
      "style=\"color:#ff9a4a\">!</span><div class=\"tx\"><b>${esc(r.n)}</b><p>${esc(r.d)}</p></div></div>`).join(''));");
 once("${esc(r[2]||'')}</p></div></div>`).join('');\n  return h;},\n h_lore()",
      "${esc(r[2]||'')}</p></div></div>`).join(''));\n  return h;},\n h_lore()");
 return s;
}
