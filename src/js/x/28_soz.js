/* ===== x28 · Kasabanın sesi (motor): halk birbiriyle konuşur, yan hikâyeler ziyaret ziyaret ilerler; okuma süresi metin uzunluğuna göre =====
   Veri: 28_soz_veri.js (SOZ28_HIK, SOZ28_TEK, SOZ28_BARK). Maliyet: eşleştirme taraması 1,5 sn'de bir; konuşma sırasında tek balon konumlanır. */
PERSIST.push('soz28','soz28t');
/* okuma süresi: ~15 harf/sn (dakikada ~180 kelime) + başlangıç payı; çok kısa satır da en az 2,6 sn kalır */
function rt28(s){const n=String(s||'').length;return Math.max(2.6,Math.min(11,1.5+n/15));}
const SZ28={on:false,a:null,b:null,lines:null,i:0,t:0,gap:0,nm:['',''],sid:null,cd:6,scan:0,walk:0,recent:[],bind:{},el:null,v:new THREE.Vector3()};
const NM28={guard:['Kemal','Fikret','Selim','Oya','Ercan'],work:['Recep','Durmuş','Şerife','Halil','Sevim'],ref:['Melek','Yusuf','Hacer','Ali','Döndü']};
const HUM28=o=>o&&(o.kind==='guard'||o.kind==='work'||o.kind==='ref')&&o.rig;
function nm28(o){if(!o.nm28){const L=NM28[o.kind]||['Biri'];o.nm28=L[o.i%L.length];}return o.nm28;}
function sozSt28(){if(!P.soz28||typeof P.soz28!=='object')P.soz28={};if(!P.soz28t||typeof P.soz28t!=='object')P.soz28t={};}
/* isim bağı: bir hikâye karakteri (Bekir…) bu oturumda tek bir aktörde yaşar */
function bound28(name){const o=SZ28.bind[name];if(o&&TL10.act.indexOf(o)>=0)return o;delete SZ28.bind[name];return null;}
function okCond28(x){return (P.lvl||1)>=(x.l||1)&&(P.acts||0)>=(x.a||0);}
/* (a,b) çifti için konuşma seç: önce sıradaki hikâye bölümü, yoksa tek seferlik */
function pick28(a,b){sozSt28();const now=Date.now();const H=[];
 for(const h of SOZ28_HIK){const ci=P.soz28[h.id]||0;const ch=h.ch[ci];if(!ch||!okCond28(ch))continue;if(now-(P.soz28t[h.id]||0)<150000)continue;
  const[c0,c1]=h.cast;let A=null,B=null;
  if(a.kind===c0[1]&&b.kind===c1[1]){A=a;B=b;}else if(b.kind===c0[1]&&a.kind===c1[1]){A=b;B=a;}else continue;
  const x0=bound28(c0[0]),x1=bound28(c1[0]);if(x0&&x0!==A||x1&&x1!==B)continue;
  if(A.nm28b&&A.nm28b!==c0[0]||B.nm28b&&B.nm28b!==c1[0])continue;H.push({h,ci,A,B});}
 if(H.length&&Math.random()<.72){const s=H[RI(0,H.length-1)];return {A:s.A,B:s.B,nA:s.h.cast[0][0],nB:s.h.cast[1][0],d:s.h.ch[s.ci].d,sid:s.h.id};}
 const T1=[];for(let k=0;k<SOZ28_TEK.length;k++){const x=SOZ28_TEK[k];if(SZ28.recent.indexOf(k)>=0||!okCond28(x))continue;
  if(x.c){if(!((x.c[0]===a.kind&&x.c[1]===b.kind)||(x.c[0]===b.kind&&x.c[1]===a.kind)))continue;}T1.push(k);}
 if(!T1.length)return null;const k=T1[RI(0,T1.length-1)],x=SOZ28_TEK[k];SZ28.recent.push(k);if(SZ28.recent.length>14)SZ28.recent.shift();
 let A=a,B=b;if(x.c&&x.c[0]!==a.kind){A=b;B=a;}return {A,B,nA:A.nm28b||nm28(A),nB:B.nm28b||nm28(B),d:x.d,sid:null};}
function hold28(o){if(o.sz28)return;o.sz28={st:o.st,t:o.t};o.st='idle';o.t=99;}
function free28(o){if(!o||!o.sz28)return;const s=o.sz28;o.sz28=null;o.st=s.st==='post'?'post':'idle';o.t=s.st==='post'?0:R(1.5,4);}
function start28(c){SZ28.on=true;SZ28.a=c.A;SZ28.b=c.B;SZ28.nm=[c.nA,c.nB];SZ28.lines=c.d;SZ28.i=-1;SZ28.t=0;SZ28.gap=.2;SZ28.sid=c.sid;
 if(c.sid){SZ28.bind[c.nA]=c.A;SZ28.bind[c.nB]=c.B;c.A.nm28b=c.nA;c.B.nm28b=c.nB;}hold28(c.A);hold28(c.B);}
function end28(done){if(done&&SZ28.sid){sozSt28();P.soz28[SZ28.sid]=(P.soz28[SZ28.sid]||0)+1;P.soz28t[SZ28.sid]=Date.now();try{save();}catch(e){}}
 free28(SZ28.a);free28(SZ28.b);SZ28.on=false;SZ28.a=SZ28.b=null;SZ28.walk=0;SZ28.cd=R(7,13);if(SZ28.el)SZ28.el.style.display='none';}
function el28(){if(!SZ28.el){const d=document.createElement('div');d.id='soz28';d.innerHTML='<b></b><span></span>';document.body.appendChild(d);SZ28.el=d;}return SZ28.el;}
function line28(){SZ28.i++;const L=SZ28.lines;if(SZ28.i>=L.length){end28(true);return;}const s=L[SZ28.i],who=s[0]==='B'?1:0,txt=s.slice(2);
 const e=el28();e.querySelector('b').textContent=SZ28.nm[who];e.querySelector('span').textContent=txt;e.classList.toggle('r28',who===1);SZ28.t=rt28(txt);SZ28.h=0;SZ28.who=who;}
function paused28(){return panelOpen()||(typeof DLG!=='undefined'&&DLG.on)||document.body.classList.contains('cin27')||MODE!=='play';}
/* bir çift bul: oyuncunun yakınındaki biri; en yakın ikinci kişi yanına yürür (nöbet yerindeki bekçi yürümez) */
const post28=o=>o.kind==='guard'&&o.mode==='post';
function scan28(){const L=TL10.act.filter(o=>HUM28(o)&&!o.sz28);
 const near=L.map(o=>[o,Math.hypot(o.x-P.x,o.z-P.z)]).filter(x=>x[1]<12).sort((a,b)=>a[1]-b[1]);
 for(const[best]of near){let mate=null,md=99;
  for(const o of L){if(o===best||post28(o)&&post28(best))continue;const d=Math.hypot(o.x-best.x,o.z-best.z);if(d<12&&d<md&&losClear(o.x,o.z,best.x,best.z)){md=d;mate=o;}}
  if(!mate)continue;let A=best,B=mate;if(post28(B)){A=mate;B=best;}
  const c=pick28(A,B);if(!c)continue;
  if(md<1.9){start28(c);return;}
  const dx=B.x-A.x,dz=B.z-A.z,d=Math.hypot(dx,dz)||1,tx=A.x+dx/d*1.15,tz=A.z+dz/d*1.15;if(blocked(tx,tz,.3)||!losClear(B.x,B.z,tx,tz))continue;
  hold28(A);B.tx=tx;B.tz=tz;B.st='go';B.t=0;SZ28.walk=md/Math.max(.6,B.spd||1)+3;SZ28.pend=c;SZ28.wa=A;SZ28.wb=B;return;}}
function face28(o,t,dt){if(!o||!o.rig||!t)return;const yw=Math.atan2(t.x-o.x,t.z-o.z);o.rig.yaw.rotation.y+=angDiff(yw,o.rig.yaw.rotation.y)*Math.min(1,dt*6);}
XTICK.push(dt=>{try{
 const inTown=P&&TOWN&&Z===TOWN&&MODE==='play';
 if(!inTown){if(SZ28.on)end28(false);if(SZ28.walk){free28(SZ28.wa);SZ28.walk=0;}return;}
 /* ikinci kişi yürüyor */
 if(SZ28.walk>0){SZ28.walk-=dt;const A=SZ28.wa,B=SZ28.wb;if(!A||!B||TL10.act.indexOf(B)<0){free28(A);SZ28.walk=0;return;}
  if(Math.hypot(B.x-A.x,B.z-A.z)<1.6||B.st!=='go'){SZ28.walk=0;start28(SZ28.pend);}else if(SZ28.walk<=0){free28(A);SZ28.cd=4;}face28(A,B,dt);return;}
 if(!SZ28.on){SZ28.cd-=dt;if(SZ28.cd>0||paused28())return;if((SZ28.scan-=dt)>0)return;SZ28.scan=1.5;scan28();return;}
 const A=SZ28.a,B=SZ28.b;if(TL10.act.indexOf(A)<0||TL10.act.indexOf(B)<0||Math.hypot(A.x-P.x,A.z-P.z)>18){end28(false);return;}
 face28(A,B,dt);face28(B,A,dt);
 const e=el28();if(paused28()){e.style.display='none';return;}
 if(SZ28.gap>0){SZ28.gap-=dt;e.style.display='none';if(SZ28.gap<=0)line28();return;}
 SZ28.t-=dt;if(SZ28.t<=0){SZ28.gap=.35;return;}
 const o=SZ28.who?B:A;SZ28.v.set(o.x,2.45*(o.root.scale.y||1),o.z).project(camera);
 if(SZ28.v.z>1){e.style.display='none';return;}e.style.display='block';if(!SZ28.h)SZ28.h=e.offsetHeight||40,SZ28.w=e.offsetWidth||160;
 const hw=SZ28.w/2+6;e.style.left=Math.max(hw,Math.min(innerWidth-hw,(SZ28.v.x+1)/2*innerWidth))+'px';e.style.top=Math.max(SZ28.h+8,Math.min(innerHeight-8,(1-SZ28.v.y)/2*innerHeight))+'px';
}catch(err){SZ28.on=false;}});
/* balona dokununca sonraki satır (okuması hızlı olan beklemesin) */
document.addEventListener('pointerdown',e=>{if(SZ28.on&&e.target&&e.target.closest&&e.target.closest('#soz28'))SZ28.t=0;},true);
/* eski tek replikler: havuz zenginleşir, konuşma sürerken replik çıkmaz, okuma süresi uzunluğa göre */
{const _bl=barkLine10;barkLine10=function(o){if(Math.random()<.5){const L=SOZ28_BARK.filter(x=>x[0]==='*'||x[0]===o.kind);if(L.length)return L[RI(0,L.length-1)][1];}return _bl.apply(this,arguments);};}
{const _bs=barkShow10;barkShow10=function(o){if(SZ28.on||SZ28.walk>0){TL10.barkCd=4;return;}const r=_bs.apply(this,arguments);try{TL10.barkT=rt28(TL10.bark.textContent);}catch(e){}return r;};}
/* ana diyalog kutusu (say): otomatik geçiş süresi satır uzunluğuna göre */
{const _dn=dlgNext;dlgNext=function(){const r=_dn.apply(this,arguments);try{if(DLG.on){const p=document.querySelector('#dlg p');if(p)DLG.t=rt28(p.textContent);}}catch(e){}return r;};}
