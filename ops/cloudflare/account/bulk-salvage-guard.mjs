export function patchBulkSalvageGuard47(s){
 const once=(a,b)=>{if(s.split(a).length!==2)throw Error('Unexpected bulk-salvage protection anchor');s=s.replace(a,b);};
 once('function dupMelt(){const seen=new Set();',
 `// A saved combat profile reserves the item's identity from automatic destruction.
function ashBulkKeep47(p){
 const ids=new Set();
 for(const a of Array.isArray(p.arm)?p.arm.slice(0,2):[])
  if(a?.eq)for(const k of EQS){const id=a.eq[k];if(id!=null)ids.add(id);}
 return it=>!!(it.lock||it.bound||it.quest||ids.has(it.id));
}
function dupMelt(){const keep47=ashBulkKeep47(P),seen=new Set();`);
 once("P.inv=P.inv.filter(it=>{if(!it||it.kind!=='gear'||it.rar!==4||it.lock)return true;const k=it.uid||it.chase||it.name;",
      "P.inv=P.inv.filter(it=>{if(!it||it.kind!=='gear'||it.rar!==4||keep47(it))return true;const k=it.uid||it.chase||it.name;");
 once("const ok=it=>it.kind==='gear'&&!it.unid&&!it.lock,keep=it=>ok(it)&&!(isUpgrade(it)>0);",
      "const trial47=ashBulkKeep47(P),ok=it=>it.kind==='gear'&&!it.unid&&!trial47(it),keep=it=>ok(it)&&!(isUpgrade(it)>0);");
 return s;
}
