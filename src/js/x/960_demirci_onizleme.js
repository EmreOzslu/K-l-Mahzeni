/* 960 · Gerçek güçlendirme önizlemesi. Native 160 bedeli/şansı ve gerçek
   gatherStats taban ölçeklemesi; RNG, envanter veya ödeme çağrısı yok. */
const ONIZ960=(()=>{
 const tr=(a,b)=>T16(a,b),finite=Number.isFinite;
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n;};
 const nums=v=>String(Math.round(v*100)/100);
 const money=v=>{const k=typeof ECO11!=='undefined'?ECO11.k:100,n=Math.abs(v),a=Math.floor(n/k),s=nums(n-a*k),sign=v<0?'-':'';return sign+(a?a+' '+tr('A','G'):'')+(s==='0'&&a?'':(a?' ':'')+s+' '+tr('G','S'));};
 const amt=(k,v)=>k==='gold'?money(v):String(v);
 const mat={gold:['Altın / Gümüş (A / G)','Gold / Silver (G / S)'],demir:['Demir','Iron'],ruh:['Ruh Tozu','Spirit Dust'],kor:['Kor','Ember']};
 function preview(it,p){
  if(!it||!p||it.kind!=='gear'||it.unid)return null;
  // upOf160 normalizes malformed legacy fields. Work on a shallow copy to
  // keep a PREVIEW entirely read-only, even when given an old saved item.
  const clean={...it},u=upOf160(clean);if(!upCan160(clean))return {u,ok:false,reason:clean.cor?'corrupt':'max'};
  const future={...clean,up:u+1},c=upCost160(u+1),from=upMul160(clean),to=upMul160(future),chance=upChance160(clean),q=1+(finite(clean.q)?clean.q:0)/100;
  if(!c||!finite(chance)||!finite(from)||!finite(to))return null;
  const rows=[],add=(k,raw)=>{if(finite(raw)&&raw!==0)rows.push({k,from:raw*q*from,to:raw*q*to});};
  for(const k of ['armor','eva','es'])add(k,clean.def?.[k]);
  if(clean.slot==='weapon'){
   const raw=(finite(clean.imp?.physFlat)?clean.imp.physFlat:0)+(Array.isArray(clean.mods)?clean.mods.reduce((s,m)=>s+(m?.k==='physFlat'&&finite(m.v)?m.v:0),0):0);add('physFlat',raw);
  }
  const costs=Object.entries(c).map(([k,need])=>{const have=k==='gold'?p.gold:(p.mats?.[k]||0),refund=Math.floor(need/2);return {k,need,have,refund,loss:need-refund,ok:finite(have)&&have>=need};});
  return {u,n:u+1,from,to,chance,costs,rows,ok:true,can:costs.every(x=>x.ok)};
 }
 const tags={armor:['Zırh','Armor'],eva:['Kaçınma','Evasion'],es:['Enerji kalkanı','Energy shield'],physFlat:['Silah fiziksel tabanı','Weapon physical base']};
 const style=el('style');style.textContent=`
 #pBody .prev960{margin:8px 0;padding:9px;border:1px solid #806742;border-radius:3px;background:linear-gradient(150deg,#33281b,#191614 70%);color:#dfceb5;min-width:0}
 #pBody .prev960 h3{font:600 12px Cinzel,serif;color:#e8c78e;margin:0 0 7px}
 #pBody .prev960 header{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;font:600 12px Cinzel,serif;color:#e2bf7d;margin-bottom:6px}
 #pBody .prev960 .prevChance960{height:7px;margin:4px 0 7px;border:1px solid #65543c;background:#282018}
 #pBody .prev960 .prevChance960 i{display:block;height:100%;background:linear-gradient(90deg,#79603a,#bfa677)}
 #pBody .prevGrid960{display:grid;grid-template-columns:repeat(auto-fit,minmax(116px,1fr));gap:5px}
 #pBody .prevGrid960>div{min-width:0;padding:6px;border:1px solid #4d4131;background:#201b17;display:grid;gap:3px;font-size:11px}
 #pBody .prevGrid960 small,#pBody .prev960 p{font-size:10px;line-height:1.45;color:#bba88c}
 #pBody .prevGrid960 strong{color:#ebd4a8}#pBody .prevGrid960 em{font-style:normal;color:#a8c9a7}#pBody .prevGrid960 .lack960{color:#d3a093}
 #pBody .prev960 p{margin:6px 0 0}
 html body.mob #panel #pBody .prev960{padding:calc(10px / var(--pz,1));font-family:system-ui,sans-serif}
 html body.mob #panel #pBody .prev960 h3{font-size:calc(14px / var(--pz,1))!important}
 html body.mob #panel #pBody .prev960 header{font-family:system-ui,sans-serif;font-size:calc(13px / var(--pz,1))!important;line-height:1.3}
 html body.mob #panel #pBody .prev960 .prevGrid960{grid-template-columns:repeat(auto-fit,minmax(min(100%,calc(140px / var(--pz,1))),1fr));gap:calc(6px / var(--pz,1))}
 html body.mob #panel #pBody .prev960 .prevGrid960>div{font-size:calc(13px / var(--pz,1));padding:calc(7px / var(--pz,1));line-height:1.35}
 html body.mob #panel #pBody .prev960 :is(.prevGrid960 small,p){font-family:system-ui,sans-serif;font-size:calc(12px / var(--pz,1))!important;line-height:1.4}
 `;document.head.append(style);
 function mount(){
  const p=SET958.owner(),body=document.getElementById('pBody'),wrap=body?.querySelector('.ug160');
  if(!p||!wrap||wrap.querySelector('.prev960')||!wrap.querySelector('.ugh')||typeof upList160!=='function')return;
  const L=upList160(),it=(L.find(x=>x.it.id===UG160.id)||L[0]||{}).it,v=preview(it,p);if(!v?.ok)return;
  const box=el('section','prev960'),title=el('h3','',tr('GÜÇLENDİRME ÖNİZLEMESİ','UPGRADE PREVIEW')),hdr=el('header');
  hdr.append(el('span','', '+'+v.u+' → +'+v.n+' · ×'+nums(v.from)+' → ×'+nums(v.to)),el('b','',tr('Başarı ','Success ')+'%'+nums(v.chance)));box.append(title,hdr);
  const meter=el('div','prevChance960'),bar=el('i');bar.style.width=Math.max(0,Math.min(100,v.chance))+'%';meter.append(bar);meter.setAttribute('aria-hidden','true');box.append(meter);
  const grid=el('div','prevGrid960');for(const x of v.costs){const r=el('div'),label=mat[x.k]||[x.k,x.k];r.append(el('small','',tr(...label)),el('strong',x.ok?'':'lack960',amt(x.k,x.have)+' / '+amt(x.k,x.need)),el('small','',tr('Başarıda kalan: ','After success: ')+amt(x.k,x.have-x.need)),el('small','',tr('Başarısızlık net bedeli: ','Net cost on failure: ')+amt(x.k,x.loss)));grid.append(r);}box.append(grid);
  if(v.rows.length){const stats=el('div','prevGrid960');stats.style.marginTop='5px';for(const x of v.rows){const n=el('div');n.append(el('small','',tr(...tags[x.k])),el('strong','',nums(x.from)+' → '+nums(x.to)),el('em','', '+'+nums(x.to-x.from)));stats.append(n);}box.append(stats);}
  else box.append(el('p','',tr('Bu parçada ölçeklenen zırh, kaçınma, enerji kalkanı veya fiziksel silah tabanı bulunmuyor.','This piece has no scalable armor, evasion, energy shield or physical weapon base.')));
  box.append(el('p','',tr('Başarıda gösterilen eşyanın yerel taban katkısıdır; toplam karakter gücü değildir. Başarısızlıkta native yarım maliyet iadesi uygulanır. Burada hiçbir bedel alınmaz; mevcut Güçlendir düğmesi işlemi başlatır.','Values are the item-local base contributions on success, not total character power. Failure uses the native half-cost refund. This preview spends nothing; the existing Upgrade button performs the attempt.')));
  wrap.querySelector('.ugh').after(box);
 }
 // Root children may be constructed by native XP tab binding; observe only
 // its stable panel body, not the entire game DOM or game loop.
 queueMicrotask(()=>SET958.watch(mount));
 return {preview,money};
})();
