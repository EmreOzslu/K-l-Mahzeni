export function patchPartyProgress(s){
 const anchor="function rcShow(){let o=$('#rcV');";
 const layout='<h3>${rcTitle(R)}</h3><span>${rcSub(R)}</span>';
 if(!s.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")
 ||s.split(anchor).length!==2||s.split(layout).length!==2||s.includes('ashPartyProgress56'))throw Error('Expected exact protected party vote UI');
 const helper=`// #56 · Read-only local depth context for the existing party descent vote.
function ashPartyProgress56(R){
 const f=R?.f,n=P?.maxFloor;
 if(!NET.on||R?.kind!=='fl'||!Number.isInteger(f)||f<1||f>MAXFLOOR||
    !Number.isInteger(n)||n<1||n>MAXFLOOR||
    (typeof BOL485!=='undefined'&&BOL485.on&&f>BOL485.max))return '';
 const diff=f>n?T16(' · henüz ulaşmadın',' · not reached yet'):'';
 return '<div class="ashPartyProgress56" style="margin:6px auto 3px;color:#e9cfa8;font:500 12px/1.35 var(--ft76),Cinzel,serif;text-align:center">'+
  '<div>'+T16('Liderin hedefi: ','Leader’s target: ')+'<b>'+f+'</b>'+diff+' · '+T16('Senin en derin katın: ','Your deepest floor: ')+'<b>'+n+'</b></div>'+
  '<div>'+T16('Normal ganimet kişisel. Bu oylama özel ödül veya görev hakkı vermez.','Normal loot is personal. This vote does not grant special rewards or quest credit.')+'</div></div>';
}
`;
 return s.replace(anchor,helper+anchor).replace(layout,layout+'${ashPartyProgress56(R)}');
}
