export function patchTutorialFocus(s){
 const start="{const old=rehBox96;rehBox96=function(key,label,line,control,action,actionFn){\n const n=step591(key);";
 const end='/* Ayarlar: rehberi aç/kapat, baştan başlat */';
 if(s.split(start).length!==2||s.split(end).length!==2)throw Error('Unexpected Thyra guide anchors');
 const a=s.indexOf(start),b=s.indexOf(end,a),old=s.slice(a,b);
 if(b<a||!old.includes("rehBox96('pot:'+dev")||!old.includes('const r=old.apply(this,arguments);'))throw Error('Unexpected Thyra potion guide');
 const anchor=(from,to)=>{if(s.split(from).length!==2)throw Error('Thyra marker anchor changed');return [from,to];};
 const markers=[anchor("if(!g||!REH96.el||REH96.el.hidden||REH96.el.classList.contains('q60'))","if(!g||REH96.key.startsWith('pot:')||!REH96.el||REH96.el.hidden||REH96.el.classList.contains('q60'))"),
  anchor("if(REH96.on&&P===REH96.owner&&z===Z&&z.kind==='dungeon'&&REH96.goal&&REH96.goal.zn===z)","if(REH96.on&&!REH96.key.startsWith('pot:')&&P===REH96.owner&&z===Z&&z.kind==='dungeon'&&REH96.goal&&REH96.goal.zn===z)")];
 let out=s.slice(0,a)+`{const old=rehBox96;rehBox96=function(key,label,line,control,action,actionFn){
 // Choose one cue before writing to the live region. The ordinary objective returns on recovery.
 if(REH96.on&&P&&!P.dead&&inDungeon()&&Z.floor===1&&P.fl&&P.fl[0]>0&&P.hp<ST.maxHp*ILK591.potAt){
  const dev=dev131(),touch=dev==='ptr'&&tch131();
  return old.call(this,'pot:'+dev,L591('Canın azaldı, iksir iç.','Low health, drink a potion.'),potHint591(dev,touch),touch?'f0':null);
 }
 const n=step591(key);
 if(n)label=L591('Adım ','Step ')+n+'/'+ILK591.steps.length+' · '+label;
 return old.call(this,key,label,line,control,action,actionFn);
};}
`+s.slice(b);
 for(const [from,to] of markers)out=out.replace(from,to);
 return out;
}
