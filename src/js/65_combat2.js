/* ================= v1.6 · combat derinliği: duvara çarptırma, aşırı öldürme, arkadan vuruş, kritik zinciri, ruh emme, Öfke Kalbi, nefes anı ================= */
/* 1) Duvara çarptırma: savrulan düşman duvara çarparsa ek hasar + sersemleme */
{let last=0;XTICK.push(()=>{if(!Z||!Z.enemies)return;for(const e of Z.enemies){if(e.dead||!e.kb||e.boss||e.lord)continue;const v=Math.hypot(e.kb[0],e.kb[1]);if(v<3)continue;const nx=e.x+e.kb[0]/v*.55,nz=e.z+e.kb[1]/v*.55;if(blocked(nx,nz,.2)&&!(e.wallT>performance.now())){e.wallT=performance.now()+700;e.kb[0]=e.kb[1]=0;
 const s=skillInst(P.load[0]||CLASSES[P.cls].load[0]);e.ail.stunned=Math.max(e.ail.stunned||0,.6);dealHit(e,s,.6*(e.rar>=2?1.3:1),{noLuck:1,kb:0});smoke(nx,.6,nz,6,[.3,.28,.25],1,.8);sparks(nx,1,nz,[[.7,.65,.6]],10,4,.4,.07);decal(TEX.crack,nx,nz,1.2,0xffffff,.6,6);
 const now=performance.now();if(now-last>120){last=now;sfx('slam');shake(.2);v5Float(e.x,e.z,'ÇARPMA','#e8d0b0');}}}});}
/* 2) Aşırı öldürme: fazla hasar en yakın düşmana sıçrar; %200 üstü parçalanma */
let OVK=0;{const _dh=dealHit;dealHit=function(e,s,m,o){if(!e||e.dead||OVK||P.lvl<20)return _dh.apply(this,arguments);const h0=e.hp;const r=_dh.apply(this,arguments);try{if(e.dead&&h0>0){const raw=(typeof r==='number'&&r>0)?r:0;const over=raw-h0;if(over>e.max*.3){let best=null,bd=6;for(const f of Z.enemies){if(f===e||f.dead)continue;const d=dist(f.x,f.z,e.x,e.z);if(d<bd){bd=d;best=f;}}
 if(best){OVK=1;try{const ratio=Math.min(1.5,over/Math.max(1,raw));_dh.call(this,best,s,(m||1)*ratio,{noLuck:1,fx:e.x,fz:e.z});}finally{OVK=0;}flashFx(best.x,1,best.z,0xffe0a0,.9,.2);ringFx(e.x,e.z,0xffd070,.2,1.6,.25);}
 if(over>e.max*2){sparks(e.x,1,e.z,[[1,.3,.2],[.6,.05,.05]],22,8,.5,.1);v5Float(e.x,e.z,'PARÇALANDI','#ff7a5a');}}}}catch(x){}return r;};}
/* 3) Arkadan vuruş: düşmanın arkasından +%40 */
{const _dh=dealHit;dealHit=function(e,s,m,o){try{if(e&&!e.dead&&e.face!=null&&!e.boss){const ax=P.x-e.x,az=P.z-e.z,l=Math.hypot(ax,az)||1;const fx=Math.sin(e.face),fz=Math.cos(e.face);if((ax*fx+az*fz)/l<-.45){m=(m||1)*1.4;if(!(e.bsT>performance.now())){e.bsT=performance.now()+600;v5Float(e.x,e.z,'ARKADAN','#ffb070');}}}}catch(x){}return _dh.call(this,e,s,m,o);};}
/* 4) Kritik zinciri: art arda kritikler şansı artırır; 5'te altın titreşim, 10'da kritik fırtınası */
const CCH={n:0,t:0};{const _dn=dmgNum;dmgNum=function(x,z,v,type,crit){const r=_dn.apply(this,arguments);try{if(type!=='hurt'&&typeof v==='number'){const now=performance.now();if(crit){if(now-CCH.t>1500)CCH.n=0;CCH.n++;CCH.t=now;if(CCH.n===5){document.body.classList.add('cc5');setTimeout(()=>document.body.classList.remove('cc5'),400);sfx('crit');}if(CCH.n===10&&P.lvl>=35){buff('kfirtina',4,'Kritik Fırtınası','#ffd070');inv5Toast('KRİTİK FIRTINASI','4 sn kritik hasarı +%60','#ffd070');CCH.n=0;}}}}catch(e){}return r;};}
{const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{if(P.buff&&P.buff.kfirtina>0){ST.crit=(ST.crit||0)+25;ST.critM=(ST.critM||0)+60;}if(P.buff&&P.buff.ofke>0){ST.aspd*=1.6;ST.cspd=(ST.cspd||1)*1.6;ST.move*=1.15;ST.more.all*=1.25;}}catch(e){}return r;};}
/* 5) Ruh emme: seçkin/boss ölünce ruh sana akar → kısa güç */
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was&&(e.rar>=2||e.boss||e.lord)){const sx=e.x,sz=e.z,col=e.boss||e.lord?0xffd070:0x9fe8ff;let k=0;const tk=()=>{k+=.06;if(k>=1||!P){if(P){buff(e.boss||e.lord?'ruhB':'ruhE',6,e.boss||e.lord?'Ruh Ziyafeti':'Ruh Emme','#9fe8ff');P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.08);flashFx(P.x,1.2,P.z,col,1.2,.3);sfx('drink');}return;}
  const x=lerp(sx,P.x,k*k),z=lerp(sz,P.z,k*k),y=1+Math.sin(k*Math.PI)*2.2;flashFx(x,y,z,col,.35,.18);requestAnimationFrame(tk);};setTimeout(tk,250);}}catch(x){}return r;};}
{const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{if(P.buff&&P.buff.ruhE>0)ST.aspd*=1.2;if(P.buff&&P.buff.ruhB>0)ST.more.all*=1.2;}catch(e){}return r;};}
/* 6) ÖFKE KALBİ: verdiğin ve aldığın hasarla dolar → 8 sn devleşme (R tuşu / dokunmatik kalp) */
const OFK={v:0,btn:null};
function ofkAdd(n){if(P.buff.ofke>0||P.lvl<32)return;OFK.v=Math.min(100,OFK.v+n);}
{const _dh=dealHit;dealHit=function(e,s,m,o){const h0=e&&e.hp;const r=_dh.apply(this,arguments);try{if(e&&h0>e.hp&&!(s&&s.cosm))ofkAdd(Math.min(2,(h0-e.hp)/(e.max||1)*6));}catch(x){}return r;};}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,d,el,k){const h0=P.hp;const r=_eh.apply(this,arguments);try{if(P.hp<h0)ofkAdd((h0-P.hp)/ST.maxHp*60);}catch(e){}return r;};}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was){if(P.buff.ofke>0)P.buff.ofke=Math.min(14,P.buff.ofke+.5);else ofkAdd(e.rar>=2?6:1.2);}}catch(x){}return r;};}
function ofkGo(){if(OFK.v<100||P.dead||!Z||Z.kind==='town')return;OFK.v=0;buff('ofke',8,'ÖFKE','#ff4a2a');calcStats();sfx('roar');sfx('phase');shake(.9);hitstop(.12);ringFx(P.x,P.z,0xff4a2a,.5,7,.8);flashFx(P.x,1.4,P.z,0xff6a3a,3,.5);if(P.rig&&!P.rig.gm)vPlay(P.rig,'v_nara',.6,true);
 inv5Toast('ÖFKE','8 sn · saldırı hızı +%60, hasar +%25, her öldürme süreyi uzatır','#ff4a2a');try{cam.zoomT=.88;setTimeout(()=>{cam.zoomT=1;},500);}catch(e){}}
addEventListener('keydown',e=>{if(MODE==='play'&&!e.repeat&&e.code==='KeyR')ofkGo();});
let OFK5=-1;XTICK.push(dt=>{if(!P||!P.rig)return;const on=P.buff.ofke>0;const sx=P.rig.root.scale.x,tg=on?1.22:1;/* 60 FPS: ölçek hedefteyse ve sınıf değişmediyse dokunma (eskiden her kare body sınıfı + ölçek yazılıyordu) */if(Math.abs(sx-tg)>.001)P.rig.root.scale.setScalar(lerp(sx,tg,.15));else if(sx!==tg)P.rig.root.scale.setScalar(tg);if(on&&PBUD>.5&&chance(dt*20))sparks(P.x+R(-.4,.4),R(.3,1.6),P.z+R(-.4,.4),C_FIRE,1,1.5,.4,.08,-2);if(OFK5!==+on){OFK5=+on;document.body.classList.toggle('ofke5',on);}
 if(!OFK.btn){OFK.btn=document.createElement('button');OFK.btn.id='ofk5';OFK.btn.innerHTML='<i></i><b>R</b>';OFK.btn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ofkGo();});document.body.appendChild(OFK.btn);}
 /* 60 FPS: DOM'a yalnız değer değişince yaz (eskiden her kare 6–8 yazım) */
 const show=MODE==='play'&&Z&&Z.kind!=='town'&&!PANEL&&P.lvl>=32,B=OFK.btn,c=B._c||(B._c={});if(c.sh!==show){c.sh=show;B.style.display=show?'grid':'none';}if(!show)return;
 const f=(on?P.buff.ofke/8:OFK.v/100).toFixed(2);if(c.f!==f){c.f=f;B.style.setProperty('--f',f);}const fu=OFK.v>=100&&!on;if(c.fu!==fu){c.fu=fu;B.classList.toggle('full',fu);}if(c.on!==on){c.on=on;B.classList.toggle('on',on);}
 if(typeof HTH!=='undefined'&&HTH&&document.body.classList.contains('mob')){const T=HTH,l=(innerWidth-52)+'px',t=(T.by-T.R2-T.util-44+innerHeight*.2)+'px';if(c.l!==l||c.t!==t){c.l=l;c.t=t;B.style.left=l;B.style.top=t;B.style.right='auto';B.style.bottom='auto';}}});
/* 7) Nefes anı: paket temizlenince müzik iner, ganimet parlar, can biraz dolar */
{let lastFight=0,wasNear=false;XTICK.push(dt=>{if(!Z||Z.kind==='town'||!P||P.dead||typeof FLW==='undefined')return;if(FLW.near){wasNear=true;lastFight=performance.now();return;}
 if(wasNear&&performance.now()-lastFight>1200){wasNear=false;P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.06);document.body.classList.add('breath5');setTimeout(()=>document.body.classList.remove('breath5'),1800);try{for(const o of Z.ground||[])if(o.kind==='item'&&o.g)flashFx(o.x,.6,o.z,0xfff0c0,.6,.4);}catch(e){}
  try{if(DMG)DMG.gain.setTargetAtTime(.22,AU.ctx.currentTime,.3);setTimeout(()=>{try{if(!BMON&&dmusWant())DMG.gain.setTargetAtTime(.4,AU.ctx.currentTime,1);}catch(e){}},2200);}catch(e){}}});}
/* 8) Element sesleri: vuruşa element katmanı */
{let lt=0;const _dh=dealHit;dealHit=function(e,s,m,o){const r=_dh.apply(this,arguments);try{const now=performance.now();if(now-lt>90&&s&&s.sk){const el=s.sk.el;if(el==='fire'){sfx('fire');lt=now;}else if(el==='cold'){sfx('ice');lt=now;}else if(el==='light'){sfx('zap');lt=now;}}}catch(x){}return r;};}
/* ===== ÇAKIŞMA ÖNLEME ===== */
/* büyük yazılar tek sırada: aynı anda en fazla 1 büyük ortalı yazı, diğerleri yukarı kayar */
setInterval(()=>{const L=[...document.querySelectorAll('.tst5,.ph5,.ach5,#w1title')].filter(x=>x.isConnected);L.forEach((el,i)=>{el.style.marginTop=(i*64)+'px';});},120);

/* panel açıkken oyun duraklıyor: R ve ganimet şeridi panelin üstünde kalmasın */
setInterval(()=>{const pan=!!PANEL;const b=document.getElementById('ofk5');if(b&&pan)b.style.display='none';const l=document.getElementById('lootlog');if(l)l.style.visibility=pan?'hidden':'';},150);
/* ===== ÇANTA 2.0: nadirlik filtresi, sıralama, hızlı işlemler ===== */
let BAGF=-1,BAGS='rar';
{const _io=itabOk;itabOk=it=>{if(!_io(it))return false;if(BAGF<0||!it||it.kind!=='gear')return true;return BAGF===3?it.rar>=3:it.rar===BAGF;};}
function bagSort(){const sc=it=>{try{const c=it.kind==='gear'&&!it.unid&&compareIt(it);return c?c.sc:0;}catch(e){return 0;}};const kind={gear:0,charm:1,support:2,waystone:3};
 P.inv.sort((a,b)=>BAGS==='rar'?((b.rar||0)-(a.rar||0))||((kind[a.kind]||0)-(kind[b.kind]||0)):BAGS==='score'?(sc(b)-sc(a)):BAGS==='slot'?((a.slot||'z').localeCompare(b.slot||'z'))||((b.rar||0)-(a.rar||0)):((b.il||0)-(a.il||0)));}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL==='inv'){const b=$('#pBody');if(b&&!b.querySelector('.bagx')){const RN=['Normal','Büyülü','Nadir','Efsanevi+'];
 const h=`<div class="bagx"><div class="bgxf">${[-1,0,1,2,3].map(k=>`<button class="tg${BAGF===k?' on':''} r${k<0?'':k}" data-bf="${k}">${k<0?'Tümü':RN[k]}</button>`).join('')}</div><div class="bgxs"><small>Sırala</small>${[['rar','Nadirlik'],['score','Uygunluk'],['slot','Yuva'],['il','Seviye']].map(([k,n])=>`<button class="tg${BAGS===k?' on':''}" data-bs="${k}">${n}</button>`).join('')}<button class="tg act" data-bx="smart">ϟ Akıllı kuşan</button><button class="tg act" data-bx="junk">Gereksizi sat</button><button class="tg act" data-bx="salv">Normal+büyülüyü sök</button></div></div>`;
 const q=b.querySelector('#invq');if(q)q.insertAdjacentHTML('afterend',h);else b.insertAdjacentHTML('afterbegin',h);
 b.querySelectorAll('[data-bf]').forEach(x=>x.onclick=()=>{BAGF=+x.dataset.bf;renderPanel();});b.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>{BAGS=x.dataset.bs;bagSort();sfx('ui_tab');renderPanel();});
 b.querySelectorAll('[data-bx]').forEach(x=>x.onclick=()=>{const k=x.dataset.bx;if(k==='smart')smartEquip();else if(k==='junk')sellJunk();else{let n=0;for(const it of P.inv.slice())if(it.kind==='gear'&&it.rar<=1&&!it.lock&&!(it.kind==='gear'&&isUpgrade(it)>0)){salvage(it);n++;}msg(n?n+' eşya söküldü':'Sökülecek eşya yok');renderPanel();}});}}}catch(e){}return r;};}
/* mobilde efekt ölçeği: parlama ve halkalar %25 küçük, parçacık bütçesi tabanı %75 */
{const mob=()=>document.body.classList.contains('mob');const _ff=flashFx;flashFx=function(x,y,z,col,r,life){return _ff.call(this,x,y,z,col,mob()?r*.72:r,life);};const _rf=ringFx;ringFx=function(x,z,col,r0,r1,life,y,op){return _rf.call(this,x,z,col,r0,mob()?r1*.8:r1,life,y,mob()&&op==null?.7:op);};
 setInterval(()=>{if(mob()&&typeof PBUD!=='undefined')PBUD=Math.min(PBUD,.75);},520);}
