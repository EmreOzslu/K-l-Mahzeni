export function patchWellLockHelp044(s){
 const before=`+' aria-pressed="'+(ui.f===f)+'" aria-label="'`;
 const after=`+' '+(never?'aria-describedby="ashWellLock044" ':'')+'aria-pressed="'+(ui.f===f)+'" aria-label="'`;
 const oldFoot=`<div class="w626foot"><small>'+(open.length?T('Her 5 mahzende bir kontrol noktası','Checkpoint every 5 floors')`;
 const newFoot=`<div class="w626foot"><small id="ashWellLock044">'+(open.length?T('Ulaştığın her 5. mahzende mühür açılır.','Reach every fifth floor to unlock its seal.')`;
 if(s.split(before).length!==2||s.split(oldFoot).length!==2)throw Error('P044 route hooks changed');
 return s.replace(before,after).replace(oldFoot,newFoot);
}
