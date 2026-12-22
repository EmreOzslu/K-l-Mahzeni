export function patchArmorStyle(s){
 const edit=(old,next)=>{const i=s.indexOf(old);if(i<0||s.indexOf(old,i+old.length)!==-1)throw new Error('armor style unique anchor: '+old);s=s.slice(0,i)+next+s.slice(i+old.length);};
 const a='/* 607 · Su rotası: noktalı mini harita ve tek uçlu şeffaf yön halkası. */';
 edit(a,String.raw`/* Ashbelow #23 · identify actual defensive roles, without implying new armor mechanics. */
function ashArmorStyle23(it){
 if(!it||it.kind!=='gear'||it.slot!=='armor'||it.unid||!it.def)return '';
 const b=baseOf(it.km222?.from||it.base),d=it.def;
 const valid=k=>Number.isFinite(d[k])&&d[k]>0;
 let label,note;
 if(b?.d==='arm'&&valid('armor')){
  label=T16('Ağır savunma','Heavy defence');
  note=T16('Fiziksel darbeleri yumuşatır.','Softens physical hits.');
 }else if(b?.d==='eva'&&valid('eva')){
  label=T16('Hafif savunma','Light defence');
  note=T16('Saldırı ve mermilerden kaçınmaya yardım eder.','Helps evade attacks and projectiles.');
 }else if(b?.d==='es'&&valid('es')){
  label=T16('Kalkan odaklı','Shield-focused');
  note=T16('Enerji kalkanı, hasarı cana ulaşmadan emer.','Energy shield absorbs damage before it reaches life.');
 }else if(b?.d==='armes'&&valid('armor')&&valid('es')){
  label=T16('Karma savunma','Mixed defence');
  note=T16('Fiziksel hasarı azaltır, enerji kalkanı ekler.','Mitigates physical damage and adds energy shield.');
 }else return '';
 return '<div class="ashArmor23"><strong>'+esc(label)+'</strong> · '+esc(note)+'</div>';
}
{
 const style=document.createElement('style');
 style.textContent='.ashArmor23{display:block;margin:2px 0 5px;color:#c6b89c;font-size:.9em;line-height:1.3;overflow-wrap:anywhere}.ashArmor23 strong{color:#e5cfa4;font-weight:600}';
 document.head.append(style);
}
`+a);
 const b=' if(it.vi)h+=';
 edit(b,' h+=ashArmorStyle23(it);\n'+b);
 return s;
}
