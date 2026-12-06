/* ===== 75 · TEK meslek süzgeci =====
   SOZ28_TEK girdisinde j:[işA,işB] varsa (her biri iş anahtarı, dizi ya da null=herhangi) sohbet yalnız
   o meslekteki sakinlerle oynar; tutmazsa taraflar yer değiştirilerek denenir, yine tutmazsa yeniden seçilir (≤4).
   pick28 sarmalayıcısı; 1,5 sn'de bir çağrıldığı için maliyet önemsiz. */
const J75={m:new Map(),n:-1};
function jIdx75(){if(J75.n===SOZ28_TEK.length)return;J75.m.clear();for(const x of SOZ28_TEK)if(x.j)J75.m.set(x.d,x.j);J75.n=SOZ28_TEK.length;}
function jOk75(j,A,B){const f=(v,o)=>!v||!!o&&(Array.isArray(v)?v.indexOf(o.job)>=0:v===o.job);return f(j[0],A)&&f(j[1],B);}
{const _pk=pick28;pick28=function(a,b){try{jIdx75();}catch(e){return _pk.apply(this,arguments);}
 for(let i=0;i<4;i++){const r=_pk.apply(this,arguments);if(!r||r.sid)return r;const j=J75.m.get(r.d);if(!j||jOk75(j,r.A,r.B))return r;
  if(jOk75(j,r.B,r.A)&&r.A&&r.B&&r.A.kind===r.B.kind)return Object.assign({},r,{A:r.B,B:r.A,nA:r.nB,nB:r.nA});}
 return null;};}
