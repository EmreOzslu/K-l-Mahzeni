export function ashVisualSlot031(name){
 if(typeof name!=='string')return null;
 const m=/^(kg_(?:helm|armor|gloves|boots|belt|start_armor|start_gloves|start_boots|shoes))(?:[._][0-9]{1,4})?$/.exec(name);
 return m?m[1]:null;
}
export function ashVisualOccupancy031(item,slot,cls,isLocal){
 if(!item)return false;
 if(!isLocal)return true; // Existing remote/prologue boolean projections are not save objects.
 return item.kind==='gear'&&item.slot===slot&&(!item.cls||item.cls===cls);
}
export function patchGearSlotVisuals031(s){
 const once=(a,b)=>{const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P031 visual slot anchor '+a.slice(0,90));s=s.slice(0,i)+b+s.slice(i+a.length);};
 once("const EQ170={kg_helm:'helm',kg_armor:'armor',kg_gloves:'gloves',kg_boots:'boots',kg_belt:'belt'};",
   "const EQ170={kg_helm:'helm',kg_armor:'armor',kg_gloves:'gloves',kg_boots:'boots',kg_belt:'belt'};\n"+ashVisualSlot031.toString()+"\n"+ashVisualOccupancy031.toString()+`
const ashGearGroups031=new WeakMap();
function ashVisualPeers031(parts,key){
 return ashGearGroups031.get(parts)?.[key]||[parts[key]];
}
function ashSetSlotVisible031(parts,key,on){
 const group=ashGearGroups031.get(parts)?.[key];
 if(group){for(const mesh of group)if(mesh.visible!==on)mesh.visible=on;}
 else if(parts[key]&&parts[key].visible!==on)parts[key].visible=on;
}
`);
 once("  parts:(()=>{const o={};s.traverse(x=>{if(x.isMesh){let n=x.name,p=x;while(p&&!/^kg_/.test(n)){p=p.parent;n=p?p.name:'';}if(n)o[n]=x;}});return o;})(),wh:0,",
   `  parts:(()=>{const o={},groups=Object.create(null);s.traverse(x=>{if(!x.isMesh)return;let n=x.name,p=x;
   while(p&&!/^kg_/.test(n)){p=p.parent;n=p?p.name:'';}if(n)o[n]=x;
   for(let q=x;q;q=q.parent){const key=ashVisualSlot031(q.name);if(!key)continue;(groups[key]||=[]).push(x);o[key]=x;break;}
  });ashGearGroups031.set(o,groups);return o;})(),wh:0,`);
 once(" for(const n in EQ170)if(pt[n])pt[n].visible=display||!!E[EQ170[n]];",
   ` const local=typeof P!=='undefined'&&E===P?.eq;
 const worn=slot=>ashVisualOccupancy031(E[slot],slot,local?P.cls:null,local);
 for(const n in EQ170)if(pt[n])ashSetSlotVisible031(pt,n,display||worn(EQ170[n]));`);
 once("const a=E.armor,basic=!a||a.kmStarter225===1||(!a.kind&&!a.id&&a.il===1&&a.rar===0);\n  pt.kg_start_armor.visible=!display&&basic;\n  if(pt.kg_armor)pt.kg_armor.visible=display||!basic;}\n if(pt.kg_start_gloves)pt.kg_start_gloves.visible=!display&&!E.gloves;\n if(pt.kg_start_boots)pt.kg_start_boots.visible=!display&&!E.boots;\n if(pt.kg_shoes)pt.kg_shoes.visible=!display&&!E.boots;",
   `const a=E.armor,basic=!worn('armor')||!pt.kg_armor||a.kmStarter225===1||(!a.kind&&!a.id&&a.il===1&&a.rar===0);
  ashSetSlotVisible031(pt,'kg_start_armor',!display&&basic);
  if(pt.kg_armor)ashSetSlotVisible031(pt,'kg_armor',display||!basic);}
 if(pt.kg_start_gloves)ashSetSlotVisible031(pt,'kg_start_gloves',!display&&(!worn('gloves')||!pt.kg_gloves));
 if(pt.kg_start_boots)ashSetSlotVisible031(pt,'kg_start_boots',!display&&(!worn('boots')||!pt.kg_boots));
 if(pt.kg_shoes)ashSetSlotVisible031(pt,'kg_shoes',!display&&(!worn('boots')||!pt.kg_boots));`);
 once("  hide(ref);hide(K.forged223?.helm);hide(K.finish424?.helm);",
      "  for(const mesh of ashVisualPeers031(K.parts,'kg_helm'))hide(mesh);hide(K.forged223?.helm);hide(K.finish424?.helm);");
 once("  if(basic&&normal) (ref===basic?normal:basic).visible=false;",
      "  for(const slot of ['kg_start_armor','kg_armor'])for(const mesh of ashVisualPeers031(K.parts,slot))if(mesh&&mesh!==ref)mesh.visible=false;");
 return s;
}
