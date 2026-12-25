/* ================= PARTİ v2: hazır onayı, ping, yumuşak takip, parti çerçeveleri, harita işaretleri ================= */
/* ---- parti oylaması: iniş, arena, kaleye dönüş · herkes onaylarsa birlikte geçilir ---- */
function rcName(pid){if(pid===0)return NET.host?P.name:((NET.remote[0]&&NET.remote[0].name)||'Lider');if(pid===NET.pid)return P.name;return (NET.remote[pid]&&NET.remote[pid].name)||'Bir oyuncu';}
function rcStart(f,seed,o){o=o||{};if(NET.rc){msg('Zaten bir oylama sürüyor');return;}seed=seed||((Math.random()*1e9)|0);const id=(Math.random()*1e6)|0;const by=o.by!=null?o.by:0,kind=o.kind||'fl';
 NET.rc={id,f,seed,kind,by,ok:{[by]:1},no:{},t:20,t0:performance.now(),p0:1,p1:1,lead:o.lead||P.name};bcast({k:'rc',id,f,kind,by,lead:NET.rc.lead});rcShow();rcPing();if(by!==0)rcAlert();}
function rcPeers(){return NET.peers.filter(p=>p.open).map(p=>p.pid);}
function rcAll(){const ids=[0];for(const p of NET.peers)if(p&&p.open)ids.push(p.pid);return ids;}
function rcGo(R){const{f,seed,kind}=R;NET.rcGo=1;try{if(kind==='ar'){arenaStart();}else if(kind==='tw'){goTown();}else enterFloor(f,seed);}catch(e){console.warn('rcGo',e);}finally{NET.rcGo=0;}}
function rcCheck(){const R=NET.rc;if(!R||!NET.host)return;const ids=rcAll();for(const pid of ids)if(R.no[pid]){const w=rcName(pid)+' kabul etmedi';bcast({k:'rcx',id:R.id,why:w});rcEnd(w);return;}
 if(ids.every(pid=>R.ok[pid])){bcast({k:'rcg',id:R.id,kind:R.kind});const RR=Object.assign({},R);rcEnd();rcGo(RR);}else{bcast({k:'rcs',id:R.id,ok:Object.keys(R.ok).map(Number)});rcShow();}}
function rcEnd(why){const R=NET.rc;NET.rc=null;const o=$('#rcV');if(o)o.classList.add('hide');if(why){msg('<span style="color:#ff8a6a">'+(R&&R.kind==='ar'?'Arena':R&&R.kind==='tw'?'Kaleye dönüş':'İniş')+' iptal: '+esc(why)+'</span>');sfx('ui_err');}}
function rcTitle(R){const n=esc(R.lead||'Lider');return R.kind==='ar'?n+' herkesi Zincir Arenası\'na çağırıyor':R.kind==='tw'?n+' herkesi Kül Kalesi\'ne döndürmek istiyor':n+' '+floorFF(R.f)+'. kata inmek istiyor';}
function rcSub(R){return (R.kind==='ar'?'PvP · 3 raunt':R.kind==='tw'?'Kasaba · güvenli bölge':ACTS[floorAct(R.f)].n)+' · '+Math.ceil(R.t)+' sn';}
function rcAlert(){try{sfx('bell');}catch(e){}try{rumble(.45,.45,220);}catch(e){}try{navigator.vibrate&&navigator.vibrate([90,60,90]);}catch(e){}}
function rcPing(){}
function rcShow(){let o=$('#rcV');if(!o){o=document.createElement('div');o.id='rcV';document.body.appendChild(o);}const R=NET.rc;if(!R){o.classList.add('hide');return;}o.classList.remove('hide');
 const me=NET.host?0:NET.pid;const mine=!!R.ok[me];const ids=NET.host?rcAll():[0].concat(Object.values(NET.remote).filter(r=>r.i!==0).map(r=>r.i),[NET.pid]);const rows=[...new Set(ids)].map(pid=>[pid,rcName(pid)+(pid===me?' (sen)':'')]);
 o.innerHTML=`<div class="rcw rcv"><small>PARTİ OYLAMASI</small><h3>${rcTitle(R)}</h3><span>${rcSub(R)}</span>
 <div class="rcl">${rows.map(([pid,n])=>`<div class="${R.ok[pid]?'ok':''}"><i>${R.ok[pid]?'✔':'…'}</i>${esc(n)}</div>`).join('')}</div>
 ${mine?'<div class="rcwait">Diğerleri bekleniyor…</div>':'<div class="row"><button class="btn pri big" data-rc="1">✔ Kabul <b class="pk">LB+RB</b></button><button class="btn" data-rc="0">Reddet <b class="pk">LT+RT</b></button></div>'}${(NET.host||R.by===me)?'<button class="btn sm" data-rc="c" style="margin-top:6px">Oylamayı iptal et</button>':''}</div>`;
 o.querySelectorAll('[data-rc]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();rcAnswer(b.dataset.rc);});}
function rcAnswer(v){const R=NET.rc;if(!R)return;if(v==='c'){if(NET.host){bcast({k:'rcx',id:R.id,why:rcName(NET.host?0:NET.pid)+' iptal etti'});rcEnd('oylama iptal edildi');}else{sendP(NET.peers[0],{k:'rcr',id:R.id,i:NET.pid,ok:0});rcEnd();msg('Oylamayı iptal ettin');}return;}
 if(performance.now()-(R.t0||0)<600)return;const ok=v==='1';sfx(ok?'ui_ok':'ui_close');
 if(NET.host){if(ok)R.ok[0]=1;else R.no[0]=1;rcCheck();return;}R.ok[NET.pid]=ok?1:0;sendP(NET.peers[0],{k:'rcr',id:R.id,i:NET.pid,ok:ok?1:0});if(!ok){rcEnd();msg('Reddettin · herkese iletildi');}else rcShow();}
/* herhangi bir oyuncu istek açabilir; lider oylamayı yürütür */
function rcAsk(kind,f){if(!NET.on||!NET.peers.some(p=>p.open)){return false;}if(NET.rc){msg('Zaten bir oylama sürüyor');return true;}
 if(NET.host){rcStart(f||0,0,{kind});}else{sendP(NET.peers[0],{k:'rq3',kind,f:f||0,i:NET.pid,n:P.name});msg('İstek gönderildi · parti onayı bekleniyor');sfx('ui_ok');}return true;}
function rcRecv(p,m){switch(m.k){
 case'rc':if(NET.host||(NET.rc&&NET.rc.id===m.id))return true;NET.rc={id:m.id,f:m.f,kind:m.kind||'fl',by:m.by||0,ok:{[m.by||0]:1},no:{},t:20,t0:performance.now(),p0:1,p1:1,lead:m.lead};rcShow();if((m.by||0)!==NET.pid)rcAlert();break;
 case'rcs':if(!NET.host&&NET.rc&&NET.rc.id===m.id&&Array.isArray(m.ok)){for(const i of m.ok)if(Number.isInteger(i)&&i>=0&&i<=3)NET.rc.ok[i]=1;rcShow();}break;
 case'rcx':if(NET.rc&&NET.rc.id===m.id)rcEnd(m.why);break;
 case'rcg':if(NET.rc&&NET.rc.id===m.id){const k=NET.rc.kind;rcEnd();if(k==='tw'&&!NET.host){NET.rcGo=1;try{goTown();}finally{NET.rcGo=0;}}}break;
 case'rcr':if(NET.host&&NET.rc&&NET.rc.id===m.id&&p&&p.open&&NET.peers.includes(p)&&m.i===p.pid&&(m.ok===0||m.ok===1)){if(m.ok)NET.rc.ok[m.i]=1;else NET.rc.no[m.i]=1;rcCheck();}break;
 case'rq2':if(NET.host){if(NET.rc)break;rcStart(m.f,0,{kind:'fl',by:m.i,lead:rcName(m.i)});}break;
 case'rq3':if(NET.host){if(NET.rc)break;rcStart(m.f||0,0,{kind:m.kind==='ar'||m.kind==='tw'?m.kind:'fl',by:m.i,lead:m.n||rcName(m.i)});}break;
 case'pi':sendP(p,{k:'po',t:m.t});break;
 case'po':NET.ping=Math.round(lerp(NET.ping||(performance.now()-m.t),performance.now()-m.t,.3));if(NET.host&&p)p.ping=Math.round(performance.now()-m.t);break;
 case'pg':if(!NET.host)NET.pings=m.p;break;
 default:return false;}return true;}
function rcTick(dt){const R=NET.rc;if(!R)return;R.t-=dt;if(R.t<=0){if(NET.host){bcast({k:'rcx',id:R.id,why:'süre doldu, herkes onaylamadı'});rcEnd('süre doldu, herkes onaylamadı');}else rcEnd();return;}
 R.ui=(R.ui||0)-dt;if(R.ui<=0){R.ui=.5;const s=$('#rcV .rcw>span');if(s){const sub=rcSub(R);if(s.textContent!==sub)s.textContent=sub;}}
 try{const g=padGet&&padGet();if(g){const b=i=>g.buttons[i]&&g.buttons[i].pressed;const me=NET.host?0:NET.pid;const ya=b(4)&&b(5),no=b(6)&&b(7);if(!R.ok[me]&&performance.now()-(R.t0||0)>600){if(ya&&!R.p0)rcAnswer('1');if(no&&!R.p1)rcAnswer('0');}if(NET.rc){NET.rc.p0=ya;NET.rc.p1=no;}}}catch(e){}}
/* ---- yumuşak takip: zaman damgalı tampon + gecikmeli enterpolasyon ---- */
const IDELAY=110;
function snapPush(r,m,deferTrim=false){const now=performance.now();r.buf=r.buf||[];const last=r.buf[r.buf.length-1];if(last&&Math.hypot(m.x-last.x,m.z-last.z)>12)r.buf.length=0;r.buf.push({t:now,x:m.x,z:m.z,f:m.f});if(!deferTrim&&r.buf.length>12)r.buf.shift();}
function snapAt(r){const b=r.buf;if(!b||!b.length)return null;const T=performance.now()-IDELAY;if(T<=b[0].t)return b[0];
 for(let i=b.length-1;i>0;i--){const a=b[i-1],c=b[i];if(T>=a.t&&T<=c.t){const k=(T-a.t)/Math.max(1,c.t-a.t);return{x:lerp(a.x,c.x,k),z:lerp(a.z,c.z,k),f:a.f+angDiff(c.f,a.f)*k};}}
 const L=b[b.length-1],P2=b[b.length-2];if(!P2)return L;const ex=Math.min(.12,(T-L.t)/1000),dt=Math.max(.001,(L.t-P2.t)/1000);return{x:L.x+(L.x-P2.x)/dt*ex,z:L.z+(L.z-P2.z)/dt*ex,f:L.f};}
/* ---- parti çerçeveleri (sol) ---- */
let PF_T=0,PF_El=null,PF_Html=null;
function partyFrames(dt){let el=$('#pfrm'),hasRemote=false;if(NET.on)for(const k in NET.remote)if(Object.prototype.hasOwnProperty.call(NET.remote,k)){hasRemote=true;break;}if(!hasRemote){if(el&&!el.classList.contains('hide'))el.classList.add('hide');return;}
 if(!el){el=document.createElement('div');el.id='pfrm';$('#hud').appendChild(el);}if(el.classList.contains('hide'))el.classList.remove('hide');PF_T-=dt;if(PF_T>0)return;PF_T=.25;const zk=zoneKey();
 let html='',count=0;for(const k in NET.remote){if(!Object.prototype.hasOwnProperty.call(NET.remote,k))continue;if(count++===3)break;const r=NET.remote[k];const C=CLASSES[r.cls]||{};const hp=Math.max(0,Math.min(1,r.hp||0));const here=r.zk===zk;const d=here?Math.round(Math.hypot(r.x-P.x,r.z-P.z)):null;
  const peer=NET.host?NET.peers.find(p=>p.pid===r.i):NET.peers[0];const ping=NET.host?(peer&&peer.ping):(NET.pings&&NET.pings[r.i]!=null?NET.pings[r.i]:(r.i===0?NET.ping:null));
  html+=`<div class="pf${r.alive?'':' dead'}${here?'':' away'}" style="--cc:${C.rc||'#ccc'}"><svg viewBox="0 0 48 48">${EMBLEM[r.cls]||''}</svg><div class="pfi"><b>${esc(r.name||'Oyuncu')}${r.i===0?' <u>♛</u>':''}</b><div class="pfh"><i style="width:${(hp*100)|0}%"></i></div><small>Sv ${r.lvl||'?'} · ${here?(d+' m'):(r.zk&&r.zk[0]==='f'?r.zk.slice(1).split(':')[0]+'. kat':r.zk==='town'?'Kale':'başka bölge')}${ping!=null?` · <span class="${ping>220?'bad':ping>120?'mid':''}">${ping} ms</span>`:''}${isP2P10(peer)?' · <span class="p2p">P2P</span>':' · <span class="rly10">RÖLE</span>'}</small></div></div>`;}if(PF_El!==el||PF_Html!==html){el.innerHTML=html;PF_El=el;PF_Html=html;}}
/* ---- harita işaretleri ---- */
function mmParty(ox,oy,s){if(!NET.on)return;const zk=zoneKey();for(const k in NET.remote){const r=NET.remote[k];if(r.zk!==zk||!r.alive)continue;let X=ox+r.x*s,Y=oy+r.z*s;const dx=X-100,dy=Y-100,d=Math.hypot(dx,dy);const C=(CLASSES[r.cls]||{}).rc||'#7fe0ff';
  if(d>86){X=100+dx/d*86;Y=100+dy/d*86;mmc.save();mmc.translate(X,Y);mmc.rotate(Math.atan2(dy,dx));mmc.fillStyle=C;mmc.strokeStyle='#000';mmc.beginPath();mmc.moveTo(7,0);mmc.lineTo(-5,-5);mmc.lineTo(-5,5);mmc.closePath();mmc.fill();mmc.stroke();mmc.restore();continue;}
  mmc.fillStyle=C;mmc.strokeStyle='#000';mmc.lineWidth=1.5;mmc.beginPath();mmc.arc(X,Y,4.5,0,7);mmc.fill();mmc.stroke();mmc.fillStyle='#fff';mmc.font='bold 9px sans-serif';mmc.textAlign='center';mmc.fillText((r.name||'?')[0].toUpperCase(),X,Y-7);}}
/* ---- ping döngüsü ---- */
function pingTick(){if(!NET.on)return;const now=performance.now();if(now-(NET.tpi||0)<1500)return;NET.tpi=now;if(NET.host){bcast({k:'pi',t:now});const pm={};for(const p of NET.peers)if(p.ping!=null)pm[p.pid]=p.ping;bcast({k:'pg',p:pm});}else if(NET.peers[0])sendP(NET.peers[0],{k:'pi',t:now});}
/* ---- dinamik çözünürlük: FPS düşünce iç çözünürlüğü düşür, yükselince geri al ---- */
const DRS={pr:0,t:0,acc:0,n:0,base:0};
function drsTick(raw){if(!DRS.base){DRS.base=renderer.getPixelRatio();DRS.pr=DRS.base;}DRS.acc+=raw;DRS.n++;if(DRS.acc<3)return;const fps=DRS.n/DRS.acc;DRS.acc=0;DRS.n=0;
 let pr=DRS.pr;if(fps<34)pr=Math.max(DRS.base*.8,pr-.05);else if(fps>52)pr=Math.min(DRS.base,pr+.05);if(Math.abs(pr-DRS.pr)>.01){DRS.pr=pr;renderer.setPixelRatio(pr);if(typeof composer!=='undefined'&&composer){composer.setPixelRatio&&composer.setPixelRatio(pr);composer.setSize(innerWidth,innerHeight);}}}
