export function patchBulkSaleGuard(s){
 const blockStart='/* 212 · Çanta ve demircide nadirliğe göre toplu satış: kilitli eşyayı koru.';
 const blockEnd='msg(gain+T16(locked+';
 const a=s.indexOf(blockStart),b=s.indexOf(blockEnd,a);
 if(a<0||b<a||s.split(blockStart).length!==2||s.split(blockEnd).length!==2||s.includes('const protectedBulkSale=it=>'))throw Error('Expected one native bulk-sale guard');
 const end=s.indexOf('\n },true);',b);
 if(end<0)throw Error('Bulk-sale guard boundary changed');
 let part=s.slice(a,end);
 const swap=(from,to)=>{if(part.split(from).length!==2)throw Error('Bulk-sale anchor changed');part=part.replace(from,to);};
 swap("  const locked=P.inv.filter(it=>match(it)&&it.lock).length;",
      "  const protectedBulkSale=it=>!!(it.lock||it.bound||it.quest);\n  const locked=P.inv.filter(it=>match(it)&&protectedBulkSale(it)).length;");
 swap("   if(it.lock||!match(it))return true;","   if(protectedBulkSale(it)||!match(it))return true;");
 swap("  msg(gain+T16(locked+' kilitli eşya korundu',locked+' locked '+(locked===1?'item':'items')+' kept'));",
      "  msg(gain+T16(locked+' korumalı eşya satılmadı',locked+' protected '+(locked===1?'item was':'items were')+' not sold'));");
 return s.slice(0,a)+part+s.slice(end);
}
