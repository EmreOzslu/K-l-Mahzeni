export function patchRankForecast(s){
 if(s.includes('function ashUpgradeForecast22('))throw new Error('rank forecast unique anchor: already patched');
 const edit=(old,next)=>{const i=s.indexOf(old);if(i<0||s.indexOf(old,i+old.length)!==-1)throw new Error('rank forecast unique anchor: '+old);s=s.slice(0,i)+next+s.slice(i+old.length);};
 const a='/* 607 · Su rotası: noktalı mini harita ve tek uçlu şeffaf yön halkası. */';
 edit(a,String.raw`/* Ashbelow #22 · compare the existing safe item upgrade, not a new item-level system. */
function ashUpgradeForecast22(it){
 if(!it||it.kind!=='gear'||it.unid||it.cor)return '';
 const tr=(a,b)=>T16(a,b);
 const n=typeof it.up==='number'&&Number.isFinite(it.up)?Math.max(0,Math.min(10,Math.floor(it.up))):0;
 const next=n+1,row=UP160[next];
 if(!row)return '<div class="ashUpgrade22"><p>'+esc(tr('En üst güçlendirme. Eşya seviyesi, imza özellikleri ve yuvalar aynı kalır.','Maximum upgrade. Item level, signature affixes and sockets stay unchanged.'))+'</p></div>';
 const locale=tr('tr-TR','en-US');
 const fmt=new Intl.NumberFormat(locale,{maximumFractionDigits:4}),coin=new Intl.NumberFormat(locale,{maximumFractionDigits:2});
 const pity=typeof it.upF==='number'&&Number.isFinite(it.upF)?it.upF:0;
 const odds=Math.max(0,Math.min(100,upChance160({...it}))),cost=upCost160(next);
 const q=1+(Number.isFinite(it.q)?it.q:0)/100,from=1+.04*n,to=1+.04*next;
 const stats=[];
 const stat=(label,base)=>{if(Number.isFinite(base)&&base!==0&&Number.isFinite(base*q*from)&&Number.isFinite(base*q*to))stats.push([label,fmt.format(base*q*from),fmt.format(base*q*to)]);};
 stat(tr('Zırh','Armour'),it.def?.armor);
 stat(tr('Kaçınma','Evasion'),it.def?.eva);
 stat(tr('Enerji kalkanı','Energy shield'),it.def?.es);
 if(it.slot==='weapon'){
  const flat=(Number.isFinite(it.imp?.physFlat)?it.imp.physFlat:0)+(Array.isArray(it.mods)?it.mods:[]).reduce((t,m)=>t+(m?.k==='physFlat'&&Number.isFinite(m.v)?m.v:0),0);
  stat(tr('Taban fiziksel hasar','Base physical damage'),flat);
 }
 const names={gold:tr('Altın','Gold'),demir:tr('Demir','Iron'),ruh:tr('Ruh Tozu','Soul Dust'),kor:tr('Kor Özü','Ember Essence')};
 // Label first avoids ECO11 parsing already exact player-facing currency as internal money.
 const amounts=(refund=false)=>Object.entries(cost).map(([k,v])=>{
  const a=refund?Math.floor(v/2):v;
  return names[k]+': '+(k==='gold'?coin.format(a/ECO11.k):fmt.format(a));
 }).join(' · ');
 const unit='+'+n+' → +'+next+' · '+tr('Eşya seviyesi','Item level')+': '+it.il;
 const risk=odds>=100
  ?tr('Bu güçlendirme garantili.','This upgrade is guaranteed.')
  :tr('Başarısızlıkta eşya ve mevcut rütbe aynı kalır. İade: ','On failure, the item and current rank stay unchanged. Refund: ')+amounts(true);
 const certainFailure=odds===0?tr('Bu deneme başarılı olamaz; gösterilen artış teoriktir. ','This attempt cannot succeed; the displayed increase is hypothetical. '):'';
 const base=tr('Taban çarpanı','Base multiplier')+': ×'+fmt.format(from)+' → ×'+fmt.format(to);
 const chance=tr('Başarı','Success')+': '+new Intl.NumberFormat(locale,{style:'percent',maximumFractionDigits:2}).format(odds/100)+(pity>0?' · '+tr('Telafi','Pity')+': +'+fmt.format(pity)+tr(' puan',' points'):'');
 return '<section class="ashUpgrade22" aria-label="'+esc(tr('Güçlendirme öngörüsü','Upgrade forecast'))+'">'+
 '<b>'+esc(unit)+'</b><p>'+esc(base)+' · '+esc(chance)+'</p>'+
 (stats.length?'<div>'+stats.map(([k,a,b])=>'<p>'+esc(k)+': '+esc(a)+' → '+esc(b)+'</p>').join('')+'</div>':'')+
 '<small>'+esc(tr('Rütbe, eşyanın tabanını güçlendirir; eşya seviyesini, imza özelliklerini ve yuvaları değiştirmez.','Rank strengthens the item’s base without changing its item level, signature affixes or sockets.'))+'</small>'+
 '<p>'+esc(tr('Maliyet','Cost')+': '+amounts())+'</p><small>'+esc(certainFailure+risk)+'</small></section>';
}
{
 const style=document.createElement('style');
 style.textContent='.ashUpgrade22{display:grid;gap:4px;padding:9px 11px;margin:7px 0;border:1px solid #9e80506d;border-radius:6px;color:#eee1c7;background:#231c15;overflow-wrap:anywhere}.ashUpgrade22 :is(p,b,small){margin:0}.ashUpgrade22 small{color:#cec0a8}.ashUpgrade22>div{display:flex;gap:3px 12px;flex-wrap:wrap}';
 document.head.append(style);
}
`+a);
 const title='  if(!upCan160(display))h+=';
 edit(title,'  h+=ashUpgradeForecast22(display);\n'+title);
 return s;
}
