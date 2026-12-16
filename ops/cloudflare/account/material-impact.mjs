// Protected beta only: authored stone enemies should not sound like worn metal.
export function patchMaterialImpact(html) {
 const swap = (a,b) => {
  if(html.split(a).length!==2)throw new Error('Expected one native stone-audio anchor');
  html=html.replace(a,b);
 };
 swap(" function material(e){return (e.res?.phys||0)>=17||e.armorT>0||/knight|golem|smelter|iron/.test(e.t||'')?'metal':",
      " function material(e){if(ashStoneImpact38(e))return 'hard';\n  return (e.res?.phys||0)>=17||e.armorT>0||/knight|golem|smelter|iron/.test(e.t||'')?'metal':");
 swap("  if(!s.sk?.tags?.includes('melee'))return null;\n  const bone=e.d?.rig==='skel',metal=",
      "  if(!s.sk?.tags?.includes('melee'))return null;\n  if(ashStoneImpact38(e))return 'd05';\n  const bone=e.d?.rig==='skel',metal=");
 swap("/* 580 · Ashbelow. Contact sounds", `function ashStoneImpact38(e){
 return !(e.armorT>0)&&!e.dummy&&!e.dummy10&&!e.summon&&
  (e.t==='gargoyle'&&e.d===ENEMY.gargoyle||e.t==='kulsutun'&&e.d===ENEMY.kulsutun);
}
/* 580 · Ashbelow. Contact sounds`);
 return html;
}
