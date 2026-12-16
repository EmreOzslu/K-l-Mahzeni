export function patchSlotArchiveView(s){
 const a=s.indexOf('function showSlots(note){'),b=s.indexOf('function showTitle(keep)',a);
 if(a<0||b<a||s.split('function showSlots(note){').length!==2)throw Error('Unexpected slot archive');
 let h=s.slice(a,b);
 const edit=(x,y)=>{if(h.split(x).length!==2)throw Error('Unexpected archive anchor: '+x.slice(0,38));h=h.replace(x,y);};
 edit(" const inner=cards.map((entry,i)=>{"," const rows=cards.map((entry,i)=>{");
 edit(" }).join('');\n O.classList.remove('hide');"," });\n const inner=rows.filter((_,i)=>cards[i]).join(''),empty=rows.filter((_,i)=>!cards[i]).join('');\n O.classList.remove('hide');");
 edit('  <div class="slg slotArchiveDeck deck">${inner}</div>',`  <div class="slg slotArchiveDeck deck">\${inner||'<p class="slotArchiveEmpty">'+tr('Henüz karakter yok. Yeni karakterle başlayabilirsin.','No characters yet. Start with a new character.')+'</p>'}
   \${empty?\`<details class="slotArchiveEmptyGroup"><summary>\${tr('Boş yuvalar','Empty slots')} <span>\${NSLOT-occupied}</span></summary><div class="slotArchiveEmptyDeck">\${empty}</div></details>\`:''}</div>`);
 s=s.slice(0,a)+h+s.slice(b);
 const css='html body #slotO .slotArchiveDeck{grid-auto-rows:max-content}';
 if(s.split(css).length!==2)throw Error('Unexpected slot archive CSS');
 return s.replace(css,css+`
html body #slotO .slotArchiveEmpty,html body #slotO .slotArchiveEmptyGroup{grid-column:1/-1;min-width:0}
#slotO .slotArchiveEmpty{margin:3px 0 6px;color:var(--ka-dim);font-size:13px}
#slotO .slotArchiveEmptyGroup{margin:0;border:1px solid #8364457a;background:#211a13;border-radius:5px;padding:0 7px}
#slotO .slotArchiveEmptyGroup>summary{min-height:44px;align-content:center;cursor:pointer;color:#e3c898;touch-action:manipulation;font-size:13px;font-weight:650}
#slotO .slotArchiveEmptyGroup>summary:focus-visible{outline:2px solid #efd09d;outline-offset:1px}
#slotO .slotArchiveEmptyGroup>summary span{color:#cbb7a0;font-variant-numeric:tabular-nums;margin-inline-start:4px}
#slotO .slotArchiveEmptyDeck{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;padding:0 0 7px}
#slotO .slotArchiveEmptyGroup:not([open])>.slotArchiveEmptyDeck{display:none}
@media(max-width:640px){#slotO .slotArchiveEmptyDeck{grid-template-columns:repeat(2,minmax(0,1fr))}}`);
}
