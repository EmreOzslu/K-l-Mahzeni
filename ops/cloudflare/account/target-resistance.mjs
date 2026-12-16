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
function hud09BossName(t){`);
 once("(res?\x60 <small style=\"color:#eed6a6;font-size:.75em\" title=\"\$\{tr?'Temel saldırı direnci':'Basic attack resistance'}\">\$\{tr?'Temel':'Basic'} %\$\{Math.round(res*100)}</small>\x60:'');",
 "(res?\x60 <small style=\"color:#eed6a6;font-size:.82em\" title=\"\$\{tr?'Yalnız temel saldırı hasarını azaltır.':'Reduces basic attack damage only.'}\">\$\{ashResistanceCopy009(res,tr)}</small>\x60:'');");
 once("tot=Math.max(1,Math.round(tot));e.hp-=tot;if(NET.on", "tot=Math.max(1,Math.round(tot));e.hp-=tot;if(!s.call&&!s.cosm&&!o.remote&&(ashBasicEligible642(Z)||e.dummy||e.dummy10)){seenTarget009.p=P;seenTarget009.z=Z;seenTarget009.e=e;seenTarget009.until=T+1.65;}if(NET.on");
 once("const it=nearestInter();if(it&&it.label){setT('#ctx',it.label);setS('#ctx','display','block');}else setS('#ctx','display','none');",
 `const it=nearestInter(),shown009=it?.label?null:resistanceTarget009(),mark009=!!(shown009&&(shown009!==tg||shown009.dummy||shown009.dummy10));
 if(!!HC.targetRes009!==mark009){HC.targetRes009=mark009;$('#ctx').classList.toggle('ashTargetRes009',mark009);}
 if(it&&it.label){setT('#ctx',it.label);setS('#ctx','display','block');}
 else if(mark009){setT('#ctx',(shown009.name||T16('Hedef','Target'))+' · '+ashResistanceCopy009(ashBasicRes642(Z,shown009,P.tier),SET.lang!=='en'));setS('#ctx','display','block');}
 else setS('#ctx','display','none');`);
 once("</head>",`<style>
#hud #ctx.ashTargetRes009{pointer-events:none;padding:3px 9px!important;max-width:min(65vw,360px);clip-path:none;border:0;background:#13100bd6;color:#f4dfb5;box-shadow:none;font-size:clamp(10px,1.5vw,13px)!important;line-height:1.2}
</style></head>`);
 return s;
}
