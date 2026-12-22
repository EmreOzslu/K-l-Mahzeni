export function patchDeathCause53(s){
 const C=[
 [".xrc{display:none}",".xrc{display:none}\n#deadO #dth15,#deadO .dtip14{display:none}\n#deadO #recapBody522 .ash-final-53{margin:0 0 6px;padding:6px 8px;color:#e8dccb;background:#211b17;overflow-wrap:anywhere}"],
 ["if(P.hp<=0&&!uLethal()&&!ilahLethal())playerDie();}", "if(P.hp<=0&&!uLethal()&&!ilahLethal())ashLethal53('hit',src,el,kind);}"],
 ["if(dist(P.x,P.z,h.x,h.z)<h.r+.25)enemyHitPlayer(null,h.dps*.25,h.el,'aoe');","if(dist(P.x,P.z,h.x,h.z)<h.r+.25)ashHazardHit53(h);"],
 ["function playerDie(){if(P.dead)return;rumble(1,1,600);","function playerDie(){if(P.dead)return;ashDeathRecord53();rumble(1,1,600);"],
 ["if(P.hp<=0){playerDie();return;}}","if(P.hp<=0){ashLethal53('ignite',null,'fire');return;}}"],
 ["ghostVis(false);P.ifr=0;P.hp=0;playerDie();","ghostVis(false);P.ifr=0;P.hp=0;ashLethal53('second-wind');"],
 ["${P.lastKiller?P.lastKiller+' seni öldürdü. ':''}${xl} tecrübe ve ${gl} altın kaybettin.","${T16(xl+' tecrübe ve '+gl+' altın kaybettin.', 'You lost '+xl+' experience and '+gFmt11(gl)+' gold.')}"],
 ["DTHL.push({t,n:","DTHL.push({scope53:ashLogScope53(),t,n:"],
 ["||'Ortam tehlikesi',raw:Math.round(dmg)","||T16('Kaynak belirtilmedi','Source not specified'),raw:Math.round(dmg)"],
 ["tel:!!(kind&&/tele|area|zone|aoe/.test(kind))||!src,mods:","tel:!!(kind&&/tele|area|zone/.test(kind)),mods:"],
 ["DTHH.push({t,h:","DTHH.push({scope53:ashLogScope53(),t,h:"],
 ["DTHL.filter(x=>now-x.t<5200)","DTHL.filter(x=>x.scope53===ashLogScope53()&&now-x.t<5200)",3],
 ["const pts=DTHH.map((p,i)=>","const history=DTHH.filter(h=>h.scope53===ashLogScope53());const pts=history.map((p,i)=>"],
 ["Math.max(1,DTHH.length-1)","Math.max(1,history.length-1)"],
 ["const last=L[L.length-1];const burst=L.filter(x=>last.t-x.t<700).reduce((a,x)=>a+x.net,0);const kind=burst>=ST.maxHp*.6?'Tek vuruş (ani ölüm)':'Zamana yayılan erime';",
  "const kind=T16('Son hasar olayları','Recent damage events');"],
 ["const tip=last.tel?'Sinyalli bir saldırı: çember/işaret vardı, kaçınılabilirdi.':'Standart saldırı: hata ekipmanda ya da konumda.';",""],
 ["${tip} · Ölüm anı: zırh","${T16('Ölüm anı: zırh','Armor at death')}"],
 ["if(!was&&P.dead)setTimeout(()=>{const o=$('#deadO>div');if(o){const old=o.querySelector('.dlog');",
  "if(!was&&P.dead){const owner=P,zone=Z;setTimeout(()=>{if(P!==owner||Z!==zone||!P.dead)return;const o=$('#deadO:not(.hide)>div');if(o){const old=o.querySelector('.dlog');"],
 ["b.textContent='Kopyalandı';}catch(e){}};}},0);}catch(e){}return r;};}","b.textContent='Kopyalandı';}catch(e){}};}},0);}}catch(e){}return r;};}"],
 ["{log:DTHL,res:ST.res", "{log:DTHL.filter(x=>x.scope53===ashLogScope53()).map(({scope53,...x})=>x),res:ST.res"],
 ["  slot.t=performance.now();slot.dmg=", "  slot.scope53=ashLogScope53();slot.t=performance.now();slot.dmg="],
 ["if(!x.dmg||now-x.t>5500)continue;","if(x.scope53!==ashLogScope53()||!x.dmg||now-x.t>5500)continue;"],
 ["  if(!log&&!s.tot)return;\n  let section=card.querySelector('#auto522');","  const cause=ashDeathInfo53();\n  if(!log&&!s.tot&&!cause)return;\n  let section=card.querySelector('#auto522');"],
 ["   body.innerHTML=`<ul>${rows}</ul><p>${s.hint}</p>`;\n  }",
  "   body.innerHTML=`<ul>${rows}</ul>`;\n  }\n  ashDeathLine53(body,cause);"]
 ];
 const cut="/* ---------- player damage ---------- */";
 const help=`/* #53 · Capture the actual terminal event; recent damage history is not a kill source. */
const ashDeath53=new WeakMap(),ashLogIds53=new WeakMap();
let ashLogSerial53=0;
function ashLogScope53(){
 if(!P||!Z)return -1;
 let ids=ashLogIds53.get(P);if(!ids){ids=new WeakMap();ashLogIds53.set(P,ids);}
 if(!ids.has(Z))ids.set(Z,++ashLogSerial53);
 return ids.get(Z);
}
let ashTerminal53=null,ashField53=null;
function ashHazardHit53(h){
 const prev=ashField53;ashField53={p:P,z:Z};
 try{return enemyHitPlayer(null,h.dps*.25,h.el,'aoe');}finally{ashField53=prev;}
}
function ashLethal53(k,src,el,kind){
 const prior=ashTerminal53;
 const source=src&&(src.name||src.champ||src.d?.n);
 ashTerminal53={p:P,z:Z,k:k==='hit'&&!source&&kind==='aoe'&&ashField53?.p===P&&ashField53.z===Z?'field':k,
  n:typeof source==='string'?source.slice(0,100):'',el};
 try{return playerDie();}finally{ashTerminal53=prior;}
}
function ashDeathRecord53(){
 const a=ashTerminal53;
 ashDeath53.set(P,a?.p===P&&a.z===Z?{z:Z,k:a.k,n:a.n,el:a.el}:{z:Z,k:'unknown'});
}
function ashDeathInfo53(){
 if(!P?.dead)return null;
 const a=ashDeath53.get(P);return a?.z===Z?a:null;
}
function ashDeathLine53(body,a){
 let node=body.querySelector('.ash-final-53');if(!a){node?.remove();return;}
 if(!node){
  node=document.createElement('p');node.className='ash-final-53';node.dataset.deathCause53='';
 }
 const name={
  phys:T16('fiziksel','physical'),fire:T16('ateş','fire'),cold:T16('soğuk','cold'),
  light:T16('yıldırım','lightning'),chaos:T16('kaos','chaos')
 }[a.el];
 let text;
 if(a.k==='ignite')text=T16('Yanma zamanla canını tüketti.','Burning depleted your health over time.');
 else if(a.k==='second-wind')text=T16('İkinci Nefes’in süresi doldu.','Second Wind expired.');
 else if(a.k==='field')text=T16('Süren bir tehlike alanı son hasarı verdi.','A lingering hazard dealt the final damage.');
 else if(a.n)text=name?T16(a.n+' son vuruşu yaptı ('+name+').',a.n+' dealt the final hit ('+name+').'):T16(a.n+' son vuruşu yaptı.',a.n+' dealt the final hit.');
 else text=T16('Son hasarın kaynağı belirlenemedi.','The source of the final damage was not recorded.');
 node.textContent=text;if(node!==body.firstChild)body.prepend(node);
}
`;
 if(s.split(cut).length!==2)throw Error('Death cause main anchor missing');
 s=s.replace(cut,()=>help+cut);
 for(const [a,b,n=1] of C){
  if(s.split(a).length!==n+1)throw Error('Death recap anchor '+a);
  s=s.replaceAll(a,()=>b);
 }
 return s;
}
