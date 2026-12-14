/* ================= ALFA 1.0 · Faz 1b: Uzak oyuncu görünümü, arena akışı, ağ dayanıklılığı ================= */
/* --- görünüm paketi: birleştir, düşürme, ilk geleni beklemeden kur --- */
function lkMerge10(a,b){const o=Object.assign({},a||{});for(const k in b){const v=b[k];if(v!==null&&v!==undefined&&v!=='')o[k]=v;}return o;}
{const _ps=netPS;netPS=function(p,m){try{if(m&&m.i!==NET.pid){const r=NET.remote[m.i];if(!r)NET.lkT=0;/* yeni oyuncu: bizim görünümümüzü hemen yolla */
  if(m.lk&&typeof m.lk==='object'){if(r){const first=!r.lkS;m.lk=lkMerge10(r.lk,m.lk);if(first)r.rb=0;
    /* sırası geç gelmiş paket görünüm taşıyorsa görünümü yine uygula */if(m.s!=null&&r.s!=null&&m.s<=r.s&&r.s-m.s<5000){const js=JSON.stringify(m.lk);if(js!==r.lkS){r.lkS=js;r.lk=m.lk;r.rb=0;r.sig='';}return;}}}
  if(r)r.iv=!!m.iv;}}catch(e){}return _ps.apply(this,arguments);};}
/* sahne temizlenince kopan modeli geri tak */
{const _ur=updateRemotes;updateRemotes=function(dt){try{for(const k in NET.remote){const r=NET.remote[k];if(r.rig&&!r.rig.root.parent)scene.add(r.rig.root);}}catch(e){}return _ur.apply(this,arguments);};}
{const _ef=enterFloor;enterFloor=function(){const r=_ef.apply(this,arguments);try{if(NET.on){NET.lkT=0;/* parti doğuşu: üst üste binme yok */if(NET.pid>0&&Z&&Z.kind==='dungeon'){const a=NET.pid*2.1;const fp=freeSpot(Z,P.x+Math.cos(a)*1.6,P.z+Math.sin(a)*1.6);if(fp){P.x=fp.x;P.z=fp.z;}}}}catch(e){}return r;};}
/* --- Kül Arenası --- */
{const _ae=arenaEnter;arenaEnter=function(seed,r){const out=_ae.apply(this,arguments);try{NET.lkT=0;for(const k in NET.remote){const q=NET.remote[k];q.rb=0;q.dead=false;q.lay=0;}
  /* atomik sıfırlama: can, mana, kalkan, bekleme süreleri, iksirler, durumlar */P.dead=false;P.hp=ST.maxHp;P.mp=ST.maxMp;P.es=ST.maxEs||0;P.cds={};if(P.fl&&P.flMax)P.fl=[P.flMax,P.flMax];if(P.ail)for(const k in P.ail)P.ail[k]=0;P.ifr=0;P.busy=0;
  if(r===1)FEEL10.pvp={d:0,h:0,mx:0,tk:0};}catch(e){}return out;};}
/* PvP vuruşu: rakip takla dokunulmazlığındaysa "KAÇTI"; istatistik; zırh kıvılcımı */
{const _dh=dealHit;dealHit=function(e,s,m,o){if(e&&e.pvp!=null&&!(ARENA.lock>0||ARENA.rlock)){const r=NET.remote[e.pvp];if(r&&r.iv){const now=performance.now();if(now-(r.ivT||0)>350){r.ivT=now;dmgNum(r.x,r.z,'KAÇTI','evade',false,1.5);try{sfx('evade');}catch(x){}}return 0;}}
 const h0=e&&e.pvp!=null?1:0;const res=_dh.apply(this,arguments);return res;};}
{const _fx=pvpFx9;pvpFx9=function(e,d,big){const out=_fx.apply(this,arguments);try{FEEL10.pvp.d+=d;FEEL10.pvp.h++;FEEL10.pvp.mx=Math.max(FEEL10.pvp.mx,d);const r=NET.remote[e.pvp];if(r){const metal=r.lk&&(r.lk.helm||r.lk.pads);if(metal)sparks(r.x,1.2,r.z,[[1,1,.85],[1,.75,.35]],big?10:5,3.4,.25,.06);else PA&&PA.emit&&[0,1,2,3].forEach(()=>PA.emit(r.x,1.1,r.z,R(-2,2),R(1,3),R(-2,2),R(.3,.5),R(.06,.1),[.55,.03,.03],14,1.2,0));
  if(r.rig){r.sqP10=big?.16:.1;r.sqPT10=0;}}}catch(x){}return out;};}
{const _rr=rcRecv;rcRecv=function(p,m){if(m&&m.k==='pvpev'){if(NET.host&&m.to!==0){toPid(m.to,m);return true;}const r=Object.values(NET.remote).find(q=>q.name===m.by);dmgNum(r?r.x:m.x,r?r.z:m.z,'KAÇTI','evade',false,1.5);return true;}return _rr.apply(this,arguments);};}
/* uzak modelde PvP sıkış-uza */
{const _rn=render;render=function(){try{for(const k in NET.remote){const r=NET.remote[k];if(!(r.sqP10>0)||!r.rig)continue;r.sqPT10+=1/60;const k2=Math.max(0,1-r.sqPT10/.12),s=r.sqP10*k2*Math.sin(Math.min(1,r.sqPT10/.12)*Math.PI);r.rig.root.scale.set(1+s,1-s,1+s);if(k2<=0){r.sqP10=0;r.rig.root.scale.set(1,1,1);}}}catch(e){}return _rn.apply(this,arguments);};}
/* arena şeridi: raunt, skor, rakip can */
/* Optimizasyon: arena tablosu her karede (arena dışında da) DOM'da aranıyordu; öğe referansı tutulur, yalnız bağlantısı koptuysa yeniden aranır. */
{let arh10=null;XTICK.push(()=>{if(!Z||!Z.pvp){if(arh10){arh10.remove();arh10=null;}return;}let h=arh10&&arh10.isConnected?arh10:$('#arh10');if(!h){h=document.createElement('div');h.id='arh10';document.body.appendChild(h);}arh10=h;const rs=Object.values(NET.remote).filter(r=>r.zk===zoneKey());
 const sc=ARENA.score||{};const html=`<b>Raunt ${ARENA.round||1}/3</b><span>${esc(P.name)} ${sc[P.name]||0}</span>`+rs.map(r=>`<span>${esc(r.name||'?')} ${sc[r.name]||0} <i style="--h:${Math.round((r.hp||0)*100)}%"></i></span>`).join('');if(h._h!==html){h._h=html;h.innerHTML=html;}});}
/* maç sonu özeti */
{const _ap=arenaApply;arenaApply=function(m){const r=_ap.apply(this,arguments);try{if(m&&m.done){const S=FEEL10.pvp;setTimeout(()=>{msg(`<b style="color:#ffd890">Arena özeti</b> · verilen hasar ${fmtN(Math.round(S.d))} · isabet ${S.h} · en yüksek vuruş ${fmtN(Math.round(S.mx))} · alınan ${fmtN(Math.round(S.tk))}`);},1200);}}catch(e){}return r;};}
/* isim yanında bağlantı noktası */
XTICK.push(()=>{if(!NET.on)return;for(const k in NET.remote){const r=NET.remote[k];if(!r.el)continue;const ping=NET.host?((NET.peers.find(p=>p.pid===r.i)||{}).ping):(NET.pings&&NET.pings[r.i]!=null?NET.pings[r.i]:(r.i===0?NET.ping:null));const c=ping==null?'':ping<90?'g':ping<180?'y':'r';if(r.el.dataset.pq!==c){r.el.dataset.pq=c;}}});
/* geç gelen misafir: mühürlü patron arenasının dışında kalmasın */
XTICK.push(dt=>{if(!NET.on||!Z||!Z.boss||!Z.arena||!Z.bossOn||P.dead)return;FEEL10.bt=(FEEL10.bt||0)-dt;if(FEEL10.bt>0)return;FEEL10.bt=1;const A=Z.arena;if(dist(P.x,P.z,A.x,A.z)>A.r+1.5&&Z.sealed&&Z.sealed.length){const a=Math.atan2(P.z-A.z,P.x-A.x);const fp=freeSpot(Z,A.x+Math.cos(a)*(A.r-2.5),A.z+Math.sin(a)*(A.r-2.5));if(fp){P.x=fp.x;P.z=fp.z;msg('Patron arenasına alındın');}}});
/* ağ hataları oyunu durduran kutu yerine rozet */
function netBadge10(t){let b=$('#nb10');if(!b){b=document.createElement('div');b.id='nb10';document.body.appendChild(b);}b.textContent=t;b.classList.remove('on');void b.offsetWidth;b.classList.add('on');}
window.addEventListener('error',e=>{const m=String(e.message||'');if(NET&&NET.on&&/RTC|ICE|DataChannel|WebSocket|mqtt|SDP|peer/i.test(m)){e.preventDefault&&e.preventDefault();e.stopImmediatePropagation&&e.stopImmediatePropagation();netBadge10('Bağlantı dalgalandı · onarılıyor');}},true);
window.addEventListener('unhandledrejection',e=>{const m=String(e.reason&&e.reason.message||e.reason||'');if(NET&&NET.on&&/RTC|ICE|DataChannel|WebSocket|mqtt|SDP|peer|firestore|identitytoolkit/i.test(m)){e.preventDefault();e.stopImmediatePropagation&&e.stopImmediatePropagation();netBadge10('Bağlantı dalgalandı · onarılıyor');}},true);
/* ağ mesajlarında şema koruması */
{const _nr=netRecv;netRecv=function(p,m){if(!m||typeof m!=='object'||typeof m.k!=='string')return;try{return _nr.apply(this,arguments);}catch(e){console.warn('netRecv',m.k,e);}};}
/* tanı: window.__ev('KMDIAG10.fake("buyucu")') */
const KMDIAG10={fake(cls,lk){cls=cls||'sovalye';const i=90+((Math.random()*8)|0);const zk=zoneKey();const L=lk||Object.assign(netLook()||{},{col:0x5a3a2a});const m={k:'ps',s:1,i,x:P.x+2,z:P.z+1,f:0,h:1,zk,n:'Test '+cls,l:P.lvl,c:cls,q:'x',lk:L};const had=NET.on;NET.on=true;netPS({},m);NET.on=had;return i;},
 equip(i,patch){const r=NET.remote[i];if(!r)return'yok';const m={k:'ps',s:(r.s||1)+1,i,x:r.x,z:r.z,f:0,h:1,zk:r.zk,n:r.name,l:r.lvl,c:r.cls,q:'y'+Math.random(),lk:Object.assign({},r.lk,patch||{col:0x203a6a})};netPS({},m);return!!r.rig;},drop(i){dropRemote(i);}};
window.KMDIAG10=KMDIAG10;
