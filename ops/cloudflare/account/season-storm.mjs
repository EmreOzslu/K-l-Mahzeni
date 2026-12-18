// Keep earned season crystals; discard an interrupted storm's transient state.
export function patchSeasonStorm(html) {
 const swap=(a,b)=>{if(html.split(a).length!==2)throw new Error('Expected one native season storm interruption anchor');html=html.replace(a,b);};
 swap("const S1F={t:40,on:0,e:0,acc:0};",
      "const S1F={t:40,on:0,e:0,acc:0};\nfunction stopAshStorm59(){if(!S1F.on)return;S1F.on=0;S1F.t=70;S1F.e=0;S1F.acc=0;document.body.classList.remove('s1storm');}");
 swap(" if(!ind){if(S1F.on){S1F.on=0;document.body.classList.remove('s1storm');}return;}",
      " if(!ind){stopAshStorm59();return;}");
 swap("function switchZone(z,pos){cancelStaff44();",
      "function switchZone(z,pos){if(Z?.kind==='dungeon'&&z.kind!=='dungeon')stopAshStorm59();cancelStaff44();");
 swap("P.dead=true;P.hp=0;sfx('die');sfx('p_die');",
      "P.dead=true;P.hp=0;stopAshStorm59();sfx('die');sfx('p_die');");
 return html;
}
