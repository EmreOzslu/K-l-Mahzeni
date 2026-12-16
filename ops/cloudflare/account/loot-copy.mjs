export function patchLootCopy50(s){
 const old="ring:{n:'Ebedi Mühür',d:'Kritik vuruşlar %35 ihtimalle düşmana ikinci bir hayalet vuruş indirir. Eşya bulma şansı +%80.',st:{crit:8,critM:80,rares:80},";
 const next="ring:{n:'Ebedi Mühür',d:'Kritik vuruşlar %35 ihtimalle ikinci bir hayalet vuruş indirir.',en:'Critical hits have a 35% chance to trigger a second spectral strike.',st:{crit:8,critM:80,rares:80},";
 const copy='${esc(mf.d)}</div><div class="mytag">';
 const loc='${esc(mf.en?T16(mf.d,mf.en):mf.d)}</div><div class="mytag">';
 if(s.split(old).length!==2||s.split(copy).length!==2)throw Error('Unexpected mythic effect copy');
 return s.replace(old,next).replace(copy,loc);
}
