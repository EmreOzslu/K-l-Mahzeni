export function patchVorhPreview(source){
 const first="  const draw=()=>{const go=wrap.querySelector('[data-w626-go]');";
 const last="pad(floorFF(ui.f))+' · Descend');};";
 const unique=(a)=>{if(source.split(a).length!==2)throw Error('Vorh preview anchor changed: '+a);};
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');"))throw Error('Protected web beta only');
 unique(first);unique(last);
 const helper=`  // Protected beta · true first section boss, existing confirmation, information only.
  const forecast24=()=>{
   confirmBox.querySelector('[data-ash-vorh24]')?.remove();
   const f=FLOORS_PER_ACT;
   if(Z?.kind!=='town'||P.dead||P.acts!==0||NET.on||NET.cosm||NET.tg||ui.act!==0||ui.f!==f||WPC10!==f||
      !(P.ckpt?.[0]>=f)||ACTS[0]?.boss!=='king'||
      !open.some(x=>x.f===f&&!x.b.disabled&&+x.b.dataset.wpc10===f))return;
   const prompt=confirmBox.querySelector('.wpc10'),enter=prompt?.querySelector('button[data-wp]:not(:disabled)');
   const detail=prompt?.querySelector('.wpr10');
   if(!detail||+enter?.dataset.wp!==f)return;
   const fixed=BUNI.find(u=>u.boss===0&&u.id==='b_vorh');
   const slot=KG600.weakestSlot();
   const en={weapon:'Weapon',helm:'Helm',armor:'Body armour',gloves:'Gloves',boots:'Boots',belt:'Belt',amulet:'Amulet',ring:'Ring'};
   if(!fixed||!SLN[slot]||!Object.hasOwn(en,slot))return;
   const copy=document.createElement('p');copy.className='wpr10';copy.dataset.ashVorh24='';
   const title=document.createElement('strong');
   title.textContent=T('İlk zafer: ','First victory: ')+fixed.name;
   const text=document.createElement('small');text.style.display='block';
   text.textContent=T('Hedefli nadir (mevcut ekipmana göre tahmini): ','Targeted rare (estimated from current gear): ')+T(SLN[slot],en[slot]);
   copy.append(title,text);detail.after(copy);
  };
  forecast24();
`;
 return source.replace(first,helper+first).replace(last,last.replace(');};',');forecast24();};'));
}
