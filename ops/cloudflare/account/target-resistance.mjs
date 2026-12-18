export function ashResistanceCopy009(rate,tr){
 const n=Math.round(rate*100);
 return tr?'Temel direnç %'+n:'Basic resist '+n+'%';
}
export function patchTargetResistance009(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P009 resistance anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("function hud09BossName(t){",ashResistanceCopy009.toString()+`
const seenTarget009={p:null,z:null,e:null,until:0};
function liveTarget009(e){
 return !!(e&&!e.dead&&!e.gone&&!e.ally&&e.pvp==null&&e.rig?.root?.visible!==false);
}
function resistanceTarget009(){
 if(!P||P.dead||PANEL||MODE!=='play'||!Z||LOADCARD297.paused())return null;
 const a=TLOCK||INP.lockE||HOV;
 if(liveTarget009(a)&&Z.enemies.includes(a)&&(ashBasicEligible642(Z)||a.dummy||a.dummy10))return a;
 const q=seenTarget009;
 return q.p===P&&q.z===Z&&T<q.until&&liveTarget009(q.e)?q.e:null;
}
const targetReadout009={el:null,name:null,res:null,lastName:'',lastRes:''};
function drawTargetReadout009(e,bossAlongside){
 const q=targetReadout009;
 if(!e){if(q.el&&!q.el.hidden)q.el.hidden=true;return;}
 if(!q.el){
  const el=document.createElement('div'), name=document.createElement('b'),res=document.createElement('small');
  el.id='ashTargetReadout009';el.append(name,res);$('#hud').appendChild(el);
  Object.assign(q,{el,name,res});
 }
 const name=e.name||T16('Hedef','Target'),res=ashResistanceCopy009(ashBasicRes642(Z,e,P.tier),SET.lang!=='en');
 if(q.lastName!==name){q.lastName=name;q.name.textContent=name;}
 if(q.lastRes!==res){q.lastRes=res;q.res.textContent=res;}
 if(q.el.classList.contains('under-boss')!==bossAlongside)q.el.classList.toggle('under-boss',bossAlongside);
 if(q.el.hidden)q.el.hidden=false;
}
function hud09BossName(t){`);
 once("(res?\x60 <small style=\"color:#eed6a6;font-size:.75em\" title=\"\$\{tr?'Temel saldırı direnci':'Basic attack resistance'}\">\$\{tr?'Temel':'Basic'} %\$\{Math.round(res*100)}</small>\x60:'');",
 "(res?\x60 <small style=\"color:#eed6a6;font-size:.82em\" title=\"\$\{tr?'Yalnız temel saldırı hasarını azaltır.':'Reduces basic attack damage only.'}\">\$\{ashResistanceCopy009(res,tr)}</small>\x60:'');");
 once("tot=Math.max(1,Math.round(tot));e.hp-=tot;if(NET.on", "tot=Math.max(1,Math.round(tot));e.hp-=tot;if(!s.call&&!s.cosm&&!o.remote&&(ashBasicEligible642(Z)||e.dummy||e.dummy10)){seenTarget009.p=P;seenTarget009.z=Z;seenTarget009.e=e;seenTarget009.until=T+1.65;}if(NET.on");
 once("const it=nearestInter();if(it&&it.label){setT('#ctx',it.label);setS('#ctx','display','block');}else setS('#ctx','display','none');",
 `const it=nearestInter(),shown009=it?.label?null:(resistanceTarget009()||((typeof ashShieldRule013==='function'&&ashShieldRule013(tg,SET.lang!=='en'))?tg:null));
 drawTargetReadout009(shown009&&(shown009!==tg||shown009.dummy||shown009.dummy10)?shown009:null,!!tg);
 if(it&&it.label){setT('#ctx',it.label);setS('#ctx','display','block');}else setS('#ctx','display','none');`);
 once("</head>",`<style>
#hud #ashTargetReadout009[hidden]{display:none}
#hud #ashTargetReadout009{
 position:fixed;left:50%;top:calc(var(--st,0px) + 12px);transform:translateX(-50%);
 display:flex;align-items:center;gap:7px;max-width:min(46vw,32rem);padding:3px 8px 4px;
 pointer-events:none;user-select:none;white-space:nowrap;text-align:center;line-height:1.25;
 border-bottom:1px solid #bd925881;border-radius:9px 9px 3px 3px;
 background:linear-gradient(90deg,#1c140e00,#1b130de8 17% 83%,#1c140e00);
 color:#ffe4b8;text-shadow:0 1px 2px #000,0 0 4px #000
}
#hud #ashTargetReadout009 b{min-width:0;overflow:hidden;text-overflow:ellipsis;font:700 12px/1.25 var(--ft76,Cinzel),serif}
#hud #ashTargetReadout009 small{flex:none;border-left:1px solid #b78e595e;padding-left:7px;color:#dec6a2;font:600 11px/1.25 var(--fb76,system-ui),sans-serif}
#hud #ashTargetReadout009.under-boss{top:calc(var(--st,0px) + 92px)}
@media(max-width:1000px){#hud #ashTargetReadout009.under-boss{top:calc(var(--st,0px) + 166px)}}
html body.mob #hud #ashTargetReadout009,html body.hud-mob #hud #ashTargetReadout009{top:calc(var(--st,0px) + 38px)}
html body.mob #hud #ashTargetReadout009.under-boss,html body.hud-mob #hud #ashTargetReadout009.under-boss{top:calc(var(--st,0px) + 108px)}
html body #hud.port #ashTargetReadout009{max-width:min(88vw,32rem);top:calc(var(--t-st,0px) + var(--t-mt,48px) + var(--t-mm,106px) + 66px)}
html body #hud.port #ashTargetReadout009.under-boss{top:calc(var(--t-st,0px) + var(--t-mt,48px) + var(--t-mm,106px) + 130px)}
@media(max-height:360px){#hud #ashTargetReadout009 b{font-size:11px}#hud #ashTargetReadout009 small{font-size:10px}}
</style></head>`);
 return s;
}
