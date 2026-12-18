// Existing orange signature: tell the Witch whether the linked skill is loaded.
export function patchAspectLoadout7(source){
 const marker="if(it.asp){const a=ASP[it.asp.k];h+=`<div class=\"asp\"><b>${esc(a.n)}:</b> ${esc(a.t.replace('{v}',fmt(it.asp.v)))}</div>`;}";
 const replacement="if(it.asp){const a=ASP[it.asp.k];const ashAspect7=PANEL==='inv'&&P?.cls==='cadi'&&it.kind==='gear'&&it.rar===3&&!it.unid&&!it.hidden&&!it.gone&&(!it.cls||it.cls==='cadi')&&it.asp.k==='kivilcim'&&Number.isFinite(it.asp.v)&&it.asp.v>0;h+=`<div class=\"asp\"><b>${esc(a.n)}:</b> ${esc(a.t.replace('{v}',fmt(it.asp.v)))}${ashAspect7?`<br><small data-ash-aspect-loadout7>${esc(P.load?.includes('c_atestopu')?T16('Ateş Topu diziliminde.','Fireball is equipped.'):T16('Ateş Topu diziliminde değil.','Fireball is not equipped.'))}</small>`:''}</div>`;}";
 if(source.split(marker).length!==2)throw new Error('Aspect loadout 7 anchor mismatch');
 return source.replace(marker,()=>replacement);
}
