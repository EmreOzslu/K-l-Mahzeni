export function ashPendingFloor5044(act,online,cosmetic,reached,checkpoint,stops){
 return act===0&&!online&&!cosmetic&&reached>=5&&!(checkpoint>=5)&&
  stops.some(({b,f})=>f===5&&(b.disabled||!(b.dataset.wp||b.dataset.wpc10)));
}
export function patchWellLockHelp044(s){
 const path='  const path=stops.map(({b,f})=>';
 const pathAfter=ashPendingFloor5044.toString()+`
  const pendingFive=ashPendingFloor5044(ui.act,NET.on,NET.cosm,N(P.maxFloor),P.ckpt?.[0],stops);
`+path;
 const before=`+' aria-pressed="'+(ui.f===f)+'" aria-label="'`;
 const after=`+' '+(never?'aria-describedby="'+(pendingFive&&f!==5?'ashWellOther044':'ashWellLock044')+'" ':'')+'aria-pressed="'+(ui.f===f)+'" aria-label="'`;
 const oldFoot=`<div class="w626foot"><small>'+(open.length?T('Her 5 mahzende bir kontrol noktası','Checkpoint every 5 floors')`;
 const newFoot=`<div class="w626foot"><small id="ashWellLock044">'+(pendingFive?T('Kontrol noktası · Mahzen 5’i tamamla','Checkpoint · Complete Floor 5'):open.length?T('Her 5 mahzende bir kontrol noktası','Checkpoint every 5 floors')`;
 const end=`+'</small><button type="button" class="w626go"`;
 const newEnd=`+'</small>'+(pendingFive?'<span id="ashWellOther044" hidden>'+T('Her 5 mahzende bir kontrol noktası','Checkpoint every 5 floors')+'</span>':'')+'<button type="button" class="w626go"`;
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('P044 route hook changed: '+a.slice(0,75));s=s.replace(a,()=>b);};
 edit(path,pathAfter);edit(before,after);edit(oldFoot,newFoot);edit(end,newEnd);
 return s;
}
