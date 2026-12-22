export function ashNoticePriority046(h){
 if(typeof h!=='string')return 0;
 const t=h.replace(/<[^>]{0,240}>/g,'').trim();
 if(/^(Arena mühürlendi|Arena sealed|Kapılar açıldı|The doors open|Demir parmaklık kalktı|Kat mührü kırıldı|Floor seal broken)/i.test(t))return 3;
 if(/^(Çanta dolu(?:[.! ·]|$)|Inventory is full|Mühür Anahtarı gerekli|Seal Key required)/i.test(t))return 2;
 if(/^(Partiye biri katıldı|Bir oyuncu ayrıldı|A player (?:joined|left)|Lider bağlantısı koptu|Leader disconnected)/i.test(t))return 1;
 return 0;
}
export function ashQueueNotice046(q,h,cap=6){
 const found=q.find(e=>e.h===h);if(found){found.n++;return;}
 const p=ashNoticePriority046(h);
 if(q.length>=cap){
  let low=0;for(let i=1;i<q.length;i++)if(q[i].p<q[low].p)low=i;
  if(q[low].p>p)return;
  q.splice(low,1);
 }
 const id=q.findIndex(e=>e.p<p);
 q.splice(id<0?q.length:id,0,{h,n:1,p});
}
export function patchNoticePriority046(s){
 const old="if(!KT68.fl&&document.body.classList.contains('cbt67')&&kLive68().length>=2){const o=KT68.q.find(e=>e.h===h);if(o)o.n++;else{KT68.q.push({h,n:1});if(KT68.q.length>6)KT68.q.shift();}return;}";
 const before='function kLive68(){';
 if(s.split(old).length!==2||s.split(before).length!==2)throw Error('P046 notice queue changed');
 return s.replace(before,ashNoticePriority046.toString()+'\n'+ashQueueNotice046.toString()+'\n'+before)
  .replace(old,"if(!KT68.fl&&document.body.classList.contains('cbt67')&&kLive68().length>=2){ashQueueNotice046(KT68.q,h);return;}");
}
