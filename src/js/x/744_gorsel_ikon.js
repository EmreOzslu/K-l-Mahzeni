/* 744 · Eşya resmi, tek karar yeri. Aynı eşya çanta, tezgah, yer bildirimi ve HUD'da aynı resmi alır.
   Sıra: kutsal kuşam (1074) · kuşanılan tam görünüm (548) · boyalı aile (556, sonra 554) · model ailesi (548) · kategori (552).
   Tek katman basılır; resim gelene kadar yalnız kül silueti durur. iconSVG'yi başka modül sarmaz: yeni resim ailesi buraya eklenir.
   Yükleme ve yeniden deneme: 01d_gorsel744.js. Koruma: tools/tests/gorsel744.cjs */
function esyaSiluet744(it){
 const slot=it?.slot==='ring1'||it?.slot==='ring2'?'ring':it?.slot,cls=it?.cls||P?.cls;
 if(it?.kind!=='gear')return KMI541.siluet({},cls,'');
 /* kimliksiz eşyanın silah tipi ve adı sızmaz */
 if(it.unid)return KMI541.siluet({},cls,slot==='weapon'?'':slot);
 return KMI541.siluet(it,cls,slot);
}
function esyaIkon744(it){
 /* 1102: oyuncunun dövdüğü namlunun resmi çizdiği biçimdir */
 if(it?.n1102&&!it.unid&&typeof DOVME1102!=='undefined'){const s=DOVME1102.simge(it);if(s)return s;}
 const sil=esyaSiluet744(it);
 if(it?.kind==='gear'&&!it.unid){
  // A single synchronous icon resolution: no cross-item/cache lifetime.
  const kutsal=typeof kutsalSimge1074==='function'&&kutsalSimge1074(it,sil);if(kutsal)return kutsal;
  const secili=KMI548.selected(it),tam=KMI548.exact(it,secili);if(tam)return KMI548.draw(tam,it,sil);
  const ozel=it.uid||it.rar>=4||(typeof kmEmanetActive520==='function'&&kmEmanetActive520(it))||KMLOWER546.currentId?.(it,it.slot);
  let base,baseKnown=false;
  if(!ozel){
   // 556 → 554 → 548 family share the same base lookup, but exact or
   // unique paths still do no unnecessary catalogue scan.
   base=baseOf(it.base)??null;baseKnown=true;
   const a=secili?null:KMART556.find(it,base);if(a)return KMART556.draw(a,it,sil);
   const b=KMART554.find(it,base);if(b)return KMART554.draw(b,it,sil);
  }
  const aile=secili?null:baseKnown?KMI548.family(it,base):KMI548.family(it);if(aile)return KMI548.draw(aile,it,sil);
 }
 const k=KMCATEGORY552.from(it);
 return k&&KMCATEGORY552.has(k[0])?KMCATEGORY552.draw(k[0],k[1],sil):'<span class="g744" aria-hidden="true"><span class="g744-b">'+sil+'</span></span>';
}
/* patron çubuğu: portresi olmayan patrona geçince öncekinin yüzü kalmaz */
{const _i=intro11;intro11=function(b){
 try{if(!BP12[bossKey12(b)])document.querySelector('#bb .bp12')?.remove();}catch(_){}
 return _i.apply(this,arguments);};}
