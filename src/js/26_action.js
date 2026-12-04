/* ================= SÜPER AKSİYON HAREKETLERİ: her sınıfa 5 =================
   klavye 5-9 · dokunmatik sol sütun · kol: D-pad SOL → hızlı halka (A/B/X/Y/R1 seç) */
const SA_ARCH={
 dash(m){const dx=Math.sin(P.face),dz=Math.cos(P.face);P.ifr=Math.max(P.ifr||0,.45);const hit=new Set();for(let i=0;i<10;i++)after(i*.018,()=>{moveEnt(P,dx*.62,dz*.62,.3);sparks(P.x,.8,P.z,[hexArr(m.c)],4,3,.3,.15,1);for(const e of Z.enemies)if(!e.dead&&!hit.has(e)&&dist(e.x,e.z,P.x,P.z)<1.4+e.r){hit.add(e);dealHit(e,m.s,m.k,{kb:5,fx:P.x,fz:P.z});}});after(.2,()=>{slashFx(P.x,P.z,P.face,m.c,3.2,false);shake(.3);hitstop(.06);});},
 leap(m){const tx=P.x+Math.sin(P.face)*6.5,tz=P.z+Math.cos(P.face)*6.5;P.ifr=Math.max(P.ifr||0,.6);const sx=P.x,sz=P.z;for(let i=1;i<=14;i++)after(i*.025,()=>{const t=i/14;const nx=lerp(sx,tx,t),nz=lerp(sz,tz,t);moveEnt(P,nx-P.x,nz-P.z,.3);if(P.rig)P.rig.root.position.y=Math.sin(t*Math.PI)*2.6;});
  after(.37,()=>{if(P.rig)P.rig.root.position.y=0;hitArea(P.x,P.z,3.6,m.s,m.k,{kb:8});ringFx(P.x,P.z,m.c,.3,4.2,.5);ringFx(P.x,P.z,0xffffff,.3,2.6,.3);smoke(P.x,.2,P.z,20,[.2,.16,.12],1.2,1);shake(.7);hitstop(.12);sfx('slam');decal(TEX.crack,P.x,P.z,3,0xffffff,.7,8);});},
 spin(m){P.ifr=Math.max(P.ifr||0,.3);for(let i=0;i<8;i++)after(i*.13,()=>{hitArea(P.x,P.z,2.8,m.s,m.k/4,{kb:2});arcFx(P.x,P.z,P.face+i*1.6,2.8,m.c);if(P.rig)P.rig.yaw.rotation.y+=1.6;sfx('swing');});after(1.05,()=>{hitArea(P.x,P.z,3.4,m.s,m.k*.6,{kb:9});ringFx(P.x,P.z,m.c,.3,3.8,.4);shake(.5);});},
 nova(m){for(let i=0;i<3;i++)after(i*.16,()=>{const r=2.4+i*1.9;hitArea(P.x,P.z,r,m.s,m.k/2.4,{kb:4+i*2});ringFx(P.x,P.z,m.c,r*.6,r,.45,.3);sparks(P.x,1,P.z,[hexArr(m.c)],22,7+i*3,.5,.2,0);if(i===2){shake(.6);hitstop(.08);sfx('boom');}});},
 lances(m){const n=7;for(let k=0;k<n;k++){const a=P.face+(k-(n-1)/2)*.2;for(let s=1;s<=8;s++)after(s*.035+k*.01,()=>{const x=P.x+Math.sin(a)*s*1.1,z=P.z+Math.cos(a)*s*1.1;if(cellAt(Z,Math.floor(x),Math.floor(z))===1)return;sparks(x,.6,z,[hexArr(m.c)],3,2,.35,.18,0);for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,x,z)<.7+e.r&&!e['_l'+k+m.id]){e['_l'+k+m.id]=1;dealHit(e,m.s,m.k/3,{kb:3,fx:P.x,fz:P.z});after(.6,()=>{e['_l'+k+m.id]=0;});}});}sfx('zap');shake(.3);},
 meteor(m){const cx=P.x+Math.sin(P.face)*5,cz=P.z+Math.cos(P.face)*5;for(let i=0;i<6;i++){const x=cx+R(-2.6,2.6),z=cz+R(-2.6,2.6);ringFx(x,z,m.c,.2,1.5,.5,.05,.5);after(.35+i*.1,()=>{fireBurst(x,.4,z,1.1);hitArea(x,z,1.9,m.s,m.k/3,{kb:5});shake(.25);sfx('boom');});}},
 blink(m){let best=null,bd=12;for(const e of Z.enemies){if(e.dead)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<bd){bd=d;best=e;}}if(!best){SA_ARCH.dash(m);return;}smoke(P.x,.5,P.z,14,[.1,.1,.14],1,.8);const a=Math.atan2(P.x-best.x,P.z-best.z);
  const fp=freeSpot(Z,best.x-Math.sin(a)*1.1,best.z-Math.cos(a)*1.1);P.x=fp.x;P.z=fp.z;P.face=Math.atan2(best.x-P.x,best.z-P.z);P.ifr=Math.max(P.ifr||0,.4);smoke(P.x,.5,P.z,14,[.1,.1,.14],1,.8);
  after(.08,()=>{dealHit(best,m.s,m.k*1.6,{kb:6,crit:1,fx:P.x,fz:P.z});slashFx(best.x,best.z,P.face,m.c,2.6,true);hitArea(best.x,best.z,2,m.s,m.k/3,{kb:3});hitstop(.14);shake(.4);sfx('crit');});},
 chain(m){let cur={x:P.x,z:P.z},used=new Set();for(let i=0;i<8;i++)after(i*.07,()=>{let b=null,bd=7.5;for(const e of Z.enemies){if(e.dead||used.has(e))continue;const d=dist(e.x,e.z,cur.x,cur.z);if(d<bd){bd=d;b=e;}}if(!b)return;used.add(b);
  boltFx([new THREE.Vector3(cur.x,1.1,cur.z),new THREE.Vector3((cur.x+b.x)/2+R(-.4,.4),1.4,(cur.z+b.z)/2+R(-.4,.4)),new THREE.Vector3(b.x,1,b.z)],m.c,2);dealHit(b,m.s,m.k/2.2,{kb:2});sparks(b.x,1,b.z,[hexArr(m.c)],10,4,.3,.15,0);cur={x:b.x,z:b.z};sfx('zap');});},
 vortex(m){const cx=P.x+Math.sin(P.face)*4,cz=P.z+Math.cos(P.face)*4;ringFx(cx,cz,m.c,4,.3,1.1,.1,.7);for(let i=0;i<10;i++)after(i*.09,()=>{for(const e of Z.enemies){if(e.dead||e.boss)continue;const d=dist(e.x,e.z,cx,cz);if(d<6&&d>.4){moveEnt(e,(cx-e.x)/d*.35,(cz-e.z)/d*.35,e.r);if(e.rig)e.rig.root.position.set(e.x,0,e.z);}}PA.emit(cx+R(-3,3),.5,cz+R(-3,3),0,R(1,3),0,.5,.15,[hexArr(m.c)],0,1,0);});
  after(1,()=>{hitArea(cx,cz,3.2,m.s,m.k,{kb:10});ringFx(cx,cz,0xffffff,.2,3.8,.4);ringFx(cx,cz,m.c,.3,4.6,.6);shake(.7);hitstop(.12);sfx('boom');});},
 rain(m){for(let i=0;i<14;i++)after(i*.09,()=>{const a=R(0,6.28),d=R(.5,5.5),x=P.x+Math.cos(a)*d,z=P.z+Math.sin(a)*d;boltFx([new THREE.Vector3(x+R(-.5,.5),7,z),new THREE.Vector3(x,0,z)],m.c,2);hitArea(x,z,1.5,m.s,m.k/5,{kb:2});ringFx(x,z,m.c,.1,1.3,.25);if(i%4===0)shake(.2);});sfx('zap');}};
const SAM={
 sovalye:[['dash','Kül Hücumu','➶',0xff7a30,3.2,7],['leap','Gökyüzü Darbesi','⤒',0xffa040,4.5,10],['spin','Kasırga Kılıcı','✺',0xff5a20,5,12],['nova','Öfke Patlaması','✹',0xff3a10,4,11],['vortex','Kül Girdabı','◎',0xd04a10,4.5,14]],
 cadi:[['chain','Zincir Şimşek','ϟ',0x8ab8ff,4.6,7],['rain','Fırtına Yağmuru','☈',0x6a9aff,5,12],['nova','Buz Halkası','❄',0x9fe8ff,4,10],['blink','Yıldırım Adım','⚡',0xc0d8ff,3.5,8],['vortex','Kara Bulut','◎',0x4a6aff,4.4,14]],
 avci:[['lances','Ok Yelpazesi','➹',0x9fe07a,4.6,7],['blink','Gölge Adımı','☾',0x6a8a4a,3.8,8],['meteor','Ok Sağanağı','✶',0xc0ff80,4.6,11],['dash','Avcı Kayması','➶',0x7ac05a,3,6],['rain','Gölge Okları','☈',0x5a7a3a,4.4,12]],
 rahip:[['vortex','Kan Girdabı','◎',0xd0103a,4.6,13],['nova','Kan Dalgası','✹',0xff2a4a,4.2,10],['blink','Ruh Çekişi','☾',0x8a0a2a,3.6,8],['chain','Damar Zinciri','ϟ',0xff4a6a,4.4,8],['leap','Kurban Sıçrayışı','⤒',0xb0102a,4.5,11]],
 arbalet:[['lances','Saçma Atışı','➹',0xffc060,4.8,7],['meteor','Barut Bombardımanı','✶',0xff8a2a,5,11],['dash','Geri Sıçrama','➶',0xffd080,2.6,6],['nova','Kara Barut','✹',0xffa040,4.4,10],['chain','Seken Kurşun','ϟ',0xffe080,4,8]],
 rahibe:[['nova','Kutsal Halka','✹',0xffe8a0,4.2,10],['rain','Işık Yağmuru','☈',0xfff0c0,4.6,12],['blink','Melek Adımı','✧',0xffffff,3.4,8],['vortex','Arınma','◎',0xd0b0ff,4.4,13],['chain','İlahi Zincir','ϟ',0xffd870,4.2,8]],
 bekci:[['vortex','Zincir Çekişi','◎',0xa0a0b0,4.8,12],['leap','Demir Düşüş','⤒',0xc0c0d0,4.6,10],['spin','Zincir Fırtınası','✺',0x8a8a9a,5,12],['dash','Bekçi Hücumu','➶',0xb0b0c0,3.2,7],['nova','Pas Dalgası','✹',0xc08050,4.2,10]]};
const SACD={};let SAEL=null;
function saList(){return(SAM[P.cls]||SAM.sovalye).map((a,i)=>({id:i,arch:a[0],n:a[1],ic:a[2],c:a[3],k:a[4],cd:a[5]}));}
function saCast(i){if(!P||P.dead||!Z||Z.kind==='town'){if(Z&&Z.kind==='town')msg('Süper hareketler kasabada kapalı');return;}const m=saList()[i];if(!m)return;if((SACD[i]||0)>0){sfx('ui_err');return;}const s=uS();if(!s){msg('Önce bir beceri tak');return;}
 if(P.riding)dismount(true);m.s=s;m.k*=1+Math.min(2,(P.lvl||1)/60);SACD[i]=m.cd*(1-Math.min(.4,(ST.cdr||0)/100));
 /* yön: en yakın düşmana dön */let b=null,bd=10;for(const e of Z.enemies){if(e.dead)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<bd){bd=d;b=e;}}if(b&&m.arch!=='dash')P.face=Math.atan2(b.x-P.x,b.z-P.z);
 try{SA_ARCH[m.arch](m);}catch(e){console.warn(e);}bigMsg(m.n,'#'+m.c.toString(16).padStart(6,'0'));try{stat('super');}catch(x){}rumble&&rumble(.6,.5,160);saUI();}
function saUI(){if(!SAEL){SAEL=document.createElement('div');SAEL.id='sabar';document.body.appendChild(SAEL);SAEL.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-sa]');if(b){e.preventDefault();e.stopPropagation();saCast(+b.dataset.sa);}});}
 const L=saList(),show=P&&Z&&Z.kind!=='town'&&MODE==='play'&&!PANEL&&!BOON_OPEN&&!(P.dead)&&!(typeof padOverlay==='function'&&padOverlay());if(SAEL._sh!==show){SAEL._sh=show;SAEL.style.display=show?'flex':'none';}if(!show)return;let sig=P.cls+L.length;for(let i=0;i<L.length;i++)sig+=','+Math.ceil(SACD[i]||0);if(SAEL.dataset.s===sig)return;SAEL.dataset.s=sig;
 SAEL.innerHTML=L.map((m,i)=>{const cd=SACD[i]||0;const col='#'+m.c.toString(16).padStart(6,'0');return`<button data-sa="${i}" class="${cd>0?'cd':''}" style="--c:${col}" title="${m.n}"><i>${m.ic}</i><b>${cd>0?Math.ceil(cd):['5','6','7','8','9'][i]}</b></button>`;}).join('');}
let SAT26=0;XTICK.push(dt=>{for(const k in SACD)if(SACD[k]>0)SACD[k]-=dt;/* 60 FPS: çubuk saniyede 10 kez yeterli (sayaç tam saniye gösterir) */SAT26-=dt;if(SAT26>0)return;SAT26=.1;saUI();});
setInterval(()=>saUI(),400);
addEventListener('keydown',e=>{if(e.repeat||(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)))return;const i={Digit5:0,Digit6:1,Digit7:2,Digit8:3,Digit9:4}[e.code];if(i!=null&&MODE==='play'&&!PANEL)saCast(i);});
/* kol: D-pad SOL (kısa bas-bırak) → süper halka. Halka açıkken ✕/○/□/△/R1 hareket seçer.
   seçimde kullanılan tuş BIRAKILANA kadar oyundan gizlenir → saldırı/takla/iksir asla aynı anda tetiklenmez */
let SAR=null;const SWAL=new Set();const SAMAP={0:0,1:1,2:2,3:3,5:4};const SAMASK=[0,1,2,3,5,12,13,14,15];
const _gp=navigator.getGamepads?navigator.getGamepads.bind(navigator):null;
function gpRaw(){return _gp?Array.from(_gp()).find(x=>x&&x.connected!==false):null;}
if(_gp){const OFF={pressed:false,value:0,touched:false};navigator.getGamepads=function(){const L=_gp();if(!SAR&&!SWAL.size)return L;return Array.from(L).map(g=>{if(!g)return g;
  return new Proxy(g,{get(t,k){if(k==='buttons')return t.buttons.map((b,i)=>(SAR&&SAMASK.includes(i))||SWAL.has(i)?OFF:b);const v=t[k];return typeof v==='function'?v.bind(t):v;}});});};
 let prev=[];const poll=()=>{const g=gpRaw();if(g){const pr=i=>!!(g.buttons[i]&&g.buttons[i].pressed);const dn=i=>pr(i)&&!prev[i];
   for(const b of [...SWAL])if(!pr(b))SWAL.delete(b);
   if(SAR){if(MODE!=='play'||PANEL||P.dead){SAR=null;radial();}else{for(const b in SAMAP)if(dn(+b)){SWAL.add(+b);const i=SAMAP[b];SAR=null;radial();saCast(i);break;}
     if(SAR&&dn(14)){SWAL.add(14);SAR=null;radial();}if(SAR&&performance.now()-SAR>5000){SAR=null;radial();}}}
   prev=g.buttons.map(b=>b&&b.pressed);}requestAnimationFrame(poll);};requestAnimationFrame(poll);}
function saRing(){if(MODE!=='play'||PANEL||!Z||Z.kind==='town'){if(Z&&Z.kind==='town')msg('Süper hareketler kasabada kapalı');return;}SAR=SAR?null:performance.now();if(SAR){const g=gpRaw();if(g)SAMASK.forEach(i=>{if(g.buttons[i]&&g.buttons[i].pressed)SWAL.add(i);});sfx('ui_open');}radial();}
function radial(){let el=document.getElementById('sarad');if(!SAR){if(el)el.remove();return;}if(!el){el=document.createElement('div');el.id='sarad';document.body.appendChild(el);}const L=saList(),keys=['✕','○','□','△','R1'];
 el.innerHTML='<div class="t">SÜPER HAREKET</div>'+L.map((m,i)=>`<div class="o ${SACD[i]>0?'cd':''}" style="--c:#${m.c.toString(16).padStart(6,'0')};--a:${i/5*360-90}deg"><b>${keys[i]}</b><i>${m.ic}</i><span>${m.n}${SACD[i]>0?' · '+Math.ceil(SACD[i]):''}</span></div>`).join('');}
SYSL.push(['✺','Süper Hareketler','Her sınıfa 5 aksiyon hareketi: klavye 5-9, ekranın solundaki yuvarlak tuşlar, kolda D-pad SOL ile halka.',null]);
window.__sa={saCast,saList,SAM};
