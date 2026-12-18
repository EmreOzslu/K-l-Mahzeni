// Beta gear comparison: expose only confirmed direct elemental skill gains.
export function patchSkillAffix49(source){
 const swap=(a,b)=>{if(source.split(a).length!==2)throw Error('Skill affix 49 anchor mismatch '+a.slice(0,50));source=source.replace(a,()=>b);};
 const mark='function ashGearCompare(it,slot){';
 const runtime=`
function ashSkillSnap49(){const q=statSnap(),v=ST.inc;q.__ashInc49=[v.fire,v.cold,v.light];return q;}
function ashSkillHint49(it,before,after,slot){
 if(!ashGearCompareOn(it)||!before?.__ashInc49||!after?.__ashInc49)return '';
 const skills={c_atestopu:'fire',c_kivilcim:'light',c_zincir:'light',c_buzhalka:'cold',c_buzmizrak:'cold',s_alev:'fire'};
 const lut=[['fire','fireP','Ateş','Fire'],['cold','coldP','Soğuk','Cold'],['light','lightP','Yıldırım','Lightning']];
 const keys=new Set((P.load||[]).filter(Boolean)),groups=[];
 for(const [i,[el,aff,tr,en]] of lut.entries()){
  const a=before.__ashInc49[i],b=after.__ashInc49[i];
  if(!Number.isFinite(a)||!Number.isFinite(b)||b-a<=1e-7)continue;
  const val=v=>Number.isFinite(v)?v:0;
  let raw=val(it.imp?.[aff]);for(const m of it.mods||[])if(m?.k===aff)raw+=val(m.v);
  for(const m of [it.vi,it.tmp])if(m?.k===aff)raw+=val(m.v);
  if(raw<=0)continue;
  const names=[];for(const k of keys){const s=SKILLS[k];if(Object.prototype.hasOwnProperty.call(skills,k)&&skills[k]===el&&s?.el===el&&s.mult>0&&s.n)names.push(esc(s.n));}
  if(names.length)groups.push(T16(tr,en)+': '+names.join(', '));
 }
 if(!groups.length)return '';
 const label=it.slot==='ring'&&slot?ringLabel09(slot)+' · ':'';
 return '<p class="ashSkillAffix49"><strong>'+label+T16('Doğrudan etkilenen beceriler','Directly affected skills')+'</strong> · '+groups.join(' · ')+'</p>';
}
`;
 swap(mark,runtime+'\n'+mark);
 swap('const previous=P.eq[slot],before=statSnap(),after=previewStats09(it,slot,statSnap);','const previous=P.eq[slot],before=ashSkillSnap49(),after=previewStats09(it,slot,ashSkillSnap49);');
 swap("const slots=['ring1','ring2'], before=statSnap();","const slots=['ring1','ring2'], before=ashSkillSnap49();");
 swap('const next=slots.map(sl=>previewStats09(it,sl,statSnap));','const next=slots.map(sl=>previewStats09(it,sl,ashSkillSnap49));');
 const nonring="${previous?`<details><summary>${T16('Takılı eşyanın ayrıntıları','Equipped item details')}";
 swap(nonring,'${ashSkillHint49(it,before,after,slot)}'+nonring);
 swap('${diff}${detail}</section>',"${diff}${slots.map((sl,i)=>ashSkillHint49(it,before,next[i],sl)).join('')}${detail}</section>");
 return source;
}
