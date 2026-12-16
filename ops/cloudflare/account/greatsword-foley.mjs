export function patchGreatswordFoley6(s){
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('Exact native FOLEY281 anchor changed: '+a);s=s.replace(a,()=>b);};
 const location=" const isArrow=k=>/^arrow/.test(k||'');\n function releaseType";
 edit(location,` const isArrow=k=>/^arrow/.test(k||'');
 // Give the ordinary Greatsword Yarma strokes weight in the existing voices.
 // Only the real SILAH498 skill instance identifies an equipped Greatsword.
 const broad6=s=>P?.cls==='sovalye'&&s.key==='s_yarma'&&s.wt498==='great'&&
  (s.wk498===0||s.wk498===1)&&Z?.kind==='dungeon'&&!Z.world&&!Z.pvp&&!NET.on;
 function releaseType`);
 const release="   if(!tone('sliceair',s.combo>=2?.41:.26,'release',0,{rate:s.combo>=2?.85:1.04}))return false;";
 edit(release,`   const wide=broad6(s);
   if(!tone('sliceair',wide?.34:s.combo>=2?.41:.26,'release',0,wide?{rate:.84,cut:3650}:{rate:s.combo>=2?.85:1.04}))return false;`);
 const contact="  const skin=melee&&!arrow?{rate:crush?.79:heavy?.88:1.06,cut:typ==='metal'?5200:crush?3400:4400}:null;";
 edit(contact,`  const wide=melee&&!arrow&&!heavy&&o.local272===true&&broad6(s);
  const skin=melee&&!arrow?{rate:wide?.87:crush?.79:heavy?.88:1.06,cut:typ==='metal'?(wide?4250:5200):wide?3350:crush?3400:4400}:null;
  const mix=wide?gain*1.12:gain;`);
 const line="  if(!(cut&&tone(cut,gain,'hit',0,skin)||tone(typ,gain,'hit',0,skin)))return false;";
 edit(line,"  if(!(cut&&tone(cut,mix,'hit',0,skin)||tone(typ,mix,'hit',0,skin)))return false;");
 return s;
}
