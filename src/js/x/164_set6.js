/* V2-13 Set bonusları 2/4/6: yeni 6 parçalı setler, sayım önbelleği (SC164), ipucu ve ekipman silueti */
var SC164=null;
(function(){
const SL6=['helm','armor','gloves','boots','belt','amulet'];
Object.assign(SETS,{
 kul:{n:'Kül Muhafızı',six:1,sl:SL6,b2:'%25 artırılmış zırh',b4:'%10 daha az hasar alırsın, %1 can emme',b6:'Yakın dövüş %30 daha fazla hasar, %50 sersemletme'},
 kuzgun:{n:'Kuzgun Avcısı',six:1,sl:SL6,b2:'%15 saldırı hızı',b4:'Mermili becerilere +1 mermi',b6:'Mermiler +2 deler, mermili beceriler %20 daha fazla hasar'},
 sisk:{n:'Sis Kuyusu Rahibi',six:1,sl:SL6,b2:'%20 büyü hasarı',b4:'%15 bekleme azalması, %20 enerji kalkanı',b6:'Büyüler %25 daha fazla hasar'},
 kemikk:{n:'Kemik Kâhini',six:1,sl:SL6,b2:'+1 maksimum minyon',b4:'Minyon hasarı +%30',b6:'+2 maksimum minyon, %15 daha fazla minyon hasarı'}});
const TH=S=>S.six?[[2,S.b2],[4,S.b4],[6,S.b6]]:[[2,S.b2],[3,S.b3]];
function calc(){const c={};for(const s of EQS){const it=P.eq[s];if(it&&it.set&&!it.unid&&SETS[it.set])c[it.set]=(c[it.set]||0)+1;}
 const act={};Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,2).forEach(([k,n])=>{if(n>=2)act[k]=n;});return act;}
setCounts=function(){return SC164||(SC164=calc());};
{const _gs=gatherStats;gatherStats=function(){SC164=null;try{for(const it of P.inv)if(it&&it.set&&!SETS[it.set])delete it.set;for(const s of EQS){const q=P.eq[s];if(q&&q.set&&!SETS[q.set])delete q.set;}}catch(e){}
 const s=_gs.apply(this,arguments);try{const A=setCounts(),add=(k,v)=>{s[k]=(s[k]||0)+v;};
 if(A.kul>=2)add('armP',25);if(A.kul>=4)add('leech',1);
 if(A.kuzgun>=2)add('aspd',15);if(A.kuzgun>=4)add('extraProj',1);if(A.kuzgun>=6)add('pierceAll',2);
 if(A.sisk>=2)add('spellP',20);if(A.sisk>=4){add('cdr',15);add('esP',20);}
 if(A.kemikk>=2)add('minionMax',1);if(A.kemikk>=4)add('minionP',30);if(A.kemikk>=6)add('minionMax',2);}catch(e){}return s;};}
{const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{const A=setCounts();ST.minMore164=A.kemikk>=6?1.15:1;ST.less164=A.kul>=4?.9:1;}catch(e){}return r;};}
{const _sp=skPre;skPre=function(s,sk){_sp.apply(this,arguments);const A=SC164;if(!A)return;const t=sk.tags;
 if(A.kul>=6&&t.includes('melee')){s.more*=1.3;s.stun*=1.5;}
 if(A.kuzgun>=6&&t.includes('projectile'))s.more*=1.2;
 if(A.sisk>=6&&t.includes('spell'))s.more*=1.25;};}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg){if(SC164&&SC164.kul>=4)arguments[1]=dmg*.9;return _eh.apply(this,arguments);};}
window.setLine164=function(k,n){const S=SETS[k];if(!S.six)return`${n}/3 · ${S.b2}${n>=3?' · '+S.b3:''}`;return`${n}/6 · ${TH(S).filter(t=>n>=t[0]).map(t=>t[1]).join(' · ')}`;};
window.setMiss164=function(sl){const A=SC164||setCounts();for(const k in A){const S=SETS[k];if(S&&S.sl.includes(sl))return k;}return '';};
function ico(sl){return`<svg viewBox="0 0 24 24">${IICON[SLOTICON[sl==='ring'?'ring1':sl]]}</svg>`;}
{const _t=tipHTML;tipHTML=function(it){let h=_t.apply(this,arguments);try{if(it&&it.kind==='gear'&&it.set&&SETS[it.set]){const S=SETS[it.set],k=it.set;
 const have={};for(const s of EQS){const q=P.eq[s];if(q&&q.set===k&&!q.unid)have[q.slot]=(have[q.slot]||0)+1;}
 let n=0;const ic=S.sl.map(sl=>{const on=have[sl]>0;if(on){have[sl]--;n++;}return`<i class="${on?'on':'off'}">${ico(sl)}</i>`;}).join('');
 const A=setCounts();const rows=TH(S).map(t=>`<div class="${n>=t[0]&&A[k]>=t[0]?'act':'idle'}"><b>${t[0]}</b> ${t[1]}</div>`).join('');
 h+=`<div class="set164"><div class="sn">${S.n} <em>${n}/${S.sl.length}</em></div><div class="sic">${ic}</div>${rows}</div>`;}}catch(e){}return h;};}
})();
