export function patchReadableWellFloors1452(s){
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('Exact well anchor changed: '+a);s=s.replace(a,()=>b);};
 const anchor='  #panel.well626 .w626step small{overflow:hidden;text-overflow:clip}\n }\n `;' ;
 edit(anchor,anchor.replace('\n `;',`
 /* Descent seals: keep Kor Cephesi art; the floor chooser alone gets a high-contrast reading layer. */
 #panel.well626 .w627route .w626header h3{font-size:clamp(18px,2vw,24px)!important;letter-spacing:.015em}
 #panel.well626 .w627route .w626crumb{font:600 13px/1.3 system-ui,sans-serif!important;color:#f4ddd0!important}
 #panel.well626 .w627route .w626header select{font:650 13px/1.2 system-ui,sans-serif!important;min-height:36px!important;color:#fff0e4!important;border-color:#a67c70!important;max-width:55%}
 #panel.well626 .w627route .w626path{grid-template-columns:repeat(auto-fit,minmax(44px,1fr));gap:4px;padding:4px 0}
 #panel.well626 .w627route .w626path:before{display:none}
 #panel.well626 .w627route .w626step{min-height:44px!important;min-width:44px;gap:3px;align-content:center;opacity:1!important;border:1px solid #886458!important;border-radius:5px;background:#34212a!important;padding:3px 2px!important}
 #panel.well626 .w627route .w626step i{clip-path:none;background:none!important;color:#fff2e8!important;font:800 18px/1 system-ui,sans-serif;width:auto;height:auto;text-shadow:none!important;filter:none!important}
 #panel.well626 .w627route .w626step small{font:650 10px/1.1 system-ui,sans-serif!important;color:#f6cdb8!important;overflow:visible;white-space:nowrap;max-width:none}
 #panel.well626 .w627route .w626step[disabled]{background:#241921!important;border-color:#604c59!important}
 #panel.well626 .w627route .w626step[disabled] i,#panel.well626 .w627route .w626step[disabled] small{color:#dacbd4!important}
 #panel.well626 .w627route .w626step[aria-pressed=true]{background:#ffad86!important;border-color:#ffdec8!important;box-shadow:inset 0 0 0 1px #ffdec8}
 #panel.well626 .w627route .w626step[aria-pressed=true] i,#panel.well626 .w627route .w626step[aria-pressed=true] small{color:#281617!important}
 #panel.well626 .w627route .w626go{font:800 14px/1.1 system-ui,sans-serif!important;min-height:42px!important}
 @media(pointer:coarse){#panel.well626 .w627route .w626header select,#panel.well626 .w627route .w626go{min-height:44px!important}}
 `+`\n \`;`));
 const label="  const path=stops.map(({b,f})=>";
 edit(label,`  const sealState=(never,selected)=>never?T('Kilitli','Locked'):selected?T('Seçili','Selected'):T('Açık','Open');
`+label);
 const symbols="(bos?T('Patron','Boss'):ff===1?T('Giriş','Entry'):never?'·':'◆')";
 edit(symbols,'sealState(never,ui.f===f)');
 edit("h3>'+T('İniş Mühürleri','Descent Seals')+'</h3>'+choose","h3>'+T('Mahzen seç','Choose floor')+'</h3>'+choose");
 const pressed="n.setAttribute('aria-pressed',n===b?'true':'false');n.classList.remove('w626glow');";
 edit(pressed,pressed+"const state=n.querySelector('small');if(state)state.textContent=sealState(n.disabled,n===b);");
 return s;
}
