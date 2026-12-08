/* ================= 123 · Küre ipucu tablosu (V7-05, V2-03) =================
   CU14 ipucu metni "Başlık: %30 a · %30 b" biçimindeyse (Vaal sonuç tablosu) satırlara bölünür: her sonuç ayrı satır,
   yüzde öne ve kalın. Düz metinli küreler aynı kalır. Kare başına iş: yok (yalnız ipucu açılırken). */
function cuRows123(t){return t.split(/(?<=\.)\s+/).map(s=>{const i=s.indexOf(':');if(i<0||s.indexOf(' · ')<0)return`<p>${s}</p>`;
 const li=s.slice(i+1).replace(/\.\s*$/,'').split(' · ').map(x=>{x=x.trim();const m=x.match(/^(%\d+|\d+%)\s*(.*)$/);return m?`<li><b>${m[1]}</b>${m[2]}</li>`:`<li>${x}</li>`;}).join('');
 return`<em>${s.slice(0,i)}</em><ul>${li}</ul>`;}).join('');}
{const _c=cuText14;cuText14=function(k){const h=_c.apply(this,arguments);try{return h.replace(/<span>([\s\S]*)<\/span>$/,(m,t)=>t.indexOf(' · ')<0||t.indexOf(':')<0?m:`<span class="cr123">${cuRows123(t)}</span>`);}catch(e){return h;}};}
