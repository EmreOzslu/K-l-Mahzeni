export function ashLost020(before,after){
 if(!Number.isFinite(before)||!Number.isFinite(after))return 0;
 return Math.max(0,before-Math.max(0,after));
}
export function patchDeathRecap020(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P020 recap anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 function replaceBlock(a,b,replacement){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0||s.indexOf(a,i+1)>=0)throw Error('P020 block '+a);s=s.slice(0,i)+replacement+s.slice(j);}
 once("const A=P.ail;if(A.ign>0&&ashRestSafe019(null)){A.ign=0;A.ignD=0;}if(A.ign>0){A.ign-=dt;P.hp-=A.ignD*dt;",
 "const A=P.ail;if(A.ign>0&&ashRestSafe019(null)){A.ign=0;A.ignD=0;}if(A.ign>0){const hp020=P.hp;A.ign-=dt;P.hp-=A.ignD*dt;ashBurnLog020(hp020,P.hp);");
 replaceBlock("const DTHL=[];const DTHH=[];","XTICK.push(()=>{if(!P||P.dead||MODE!=='play')return;const t=performance.now();if(!DTHH.length",`const DTHL=[];const DTHH=[];
 `+ashLost020.toString()+`
function ashDamageSum020(p){return Math.max(0,p.hp||0)+Math.max(0,p.es||0)+Math.max(0,p.shield||0);}
function ashDamageLog020(n,net,el,k,raw=net){
 if(!(net>0)||!P||MODE!=='play')return;
 const scope=ashLogScope53(),t=performance.now(),hp=Math.round(Math.max(0,P.hp));
 if(k==='ignite'){
  const last=DTHL[DTHL.length-1];
  if(last?.k==='ignite'&&last.scope53===scope&&t-last.first020<=350){
   last.t=t;last.hp=hp;last.net+=net;last.raw+=raw;return;
  }
 }
 DTHL.push({scope53:scope,t,first020:t,n,net,raw,el,k,hp,tel:k==='aoe'||/tele|area|zone/.test(k)});
 while(DTHL.length>60||DTHL.length&&t-DTHL[0].t>5000)DTHL.shift();
}
function ashBurnLog020(before,after){ashDamageLog020(T16('Yanma','Burning'),ashLost020(before,after),'fire','ignite');}
{const old=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){
 const p=P,z=Z,prior=p?ashDamageSum020(p):0;
 const r=old.apply(this,arguments);
 if(P===p&&Z===z&&p)ashDamageLog020((src&&(src.name||src.champ||src.d?.n))||T16('Kaynak belirtilmedi','Source not specified'),ashLost020(prior,ashDamageSum020(p)),el||'',kind||'',Math.max(0,dmg||0));
 return r;
};}
`);
 once("<td>${x.raw}</td><td class=\"n\">${x.net}</td>", "<td>${Math.round(x.raw)}</td><td class=\"n\">${Number(x.net.toFixed(x.net<5?2:0))}</td>");
 once("${DTHE[x.el]||x.el}</td>","${esc(DTHE[x.el]||T16('Bilinmiyor','Unknown'))}</td>");
 replaceBlock("/* ---- C46 ölüm nedeni: kaynak payı + öneri ---- */","/* ================= K8", "/* P020 uses one verified loss log, without inferred resistance advice. */\n");
 replaceBlock("/* ---------- G40 ---------- */\n{const _dr=dthRecap;","/* ---------- G36 kademe ---------- */","/* P020 keeps the timeline only once. */\n");
 once("const card=document.querySelector('#deadO:not(.hide)>div');\n  if(!card)return;\n  const log=card.querySelector(':scope > .dlog'),s=autopsySummary();",
      "const card=document.querySelector('#deadO:not(.hide)>div');\n  if(!card||!P?.dead)return;\n  const log=card.querySelector(':scope > .dlog');");
 once("if(!log&&!s.tot&&!cause)return;","if(!log&&!cause)return;");
 once("  SLOP522.recHurt(scaled,src,el);\n  return scaled;","  return scaled;");
 replaceBlock("  }else if(!body.firstChild){\n   const rows=s.top.map","  ashDeathLine53(body,cause);","  }\n");
 return s;
}
