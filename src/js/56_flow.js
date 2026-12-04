/* ================= AKIŞ: mobil ergonomi, tempo, vuruş hissi, performans katmanı ================= */

if(SET.hap==null)SET.hap=true;if(SET.shkM==null)SET.shkM=1;
function hap(ms){try{if(SET.hap&&navigator.vibrate)navigator.vibrate(ms);}catch(e){}}
/* 1) Sezon rozeti: isim bloğunun sağında kompakt amblem */
setInterval(()=>{const b=document.getElementById('s1btn'),pl=document.getElementById('plate');if(b&&pl&&b.parentNode!==pl){pl.appendChild(b);b.classList.add('inplate');}},1000);
/* 2) Girdi tamponu: meşgulken basılan beceri 150 ms saklanır, ilk uygun karede çalışır */
const IBUF={i:-1,t:0};
{const _us=useSkill;useSkill=function(i){const busy=P&&P.busy>0;const r=_us.apply(this,arguments);if(r===false&&busy&&!IBUF.run&&!(i===0&&INP.hold&&INP.hold[0])){IBUF.i=i;IBUF.t=performance.now();}return r;};}
XTICK.push(()=>{if(IBUF.i<0||!P||P.dead)return;const now=performance.now();if(now-IBUF.t>150+Math.max(0,(P.busy||0)*1000)&&now-IBUF.t>400){IBUF.i=-1;return;}if(P.busy<=0){const i=IBUF.i;IBUF.i=-1;IBUF.run=1;try{useSkill(i);}finally{IBUF.run=0;}}});
/* 3) Bekleme bitince parlama + %8 sıçrama + kısa titreşim; son 3 sn ondalıklı */
{const prev={};XTICK.push(()=>{if(!P||!P.load)return;for(let i=0;i<5;i++){const k=P.load[i];if(!k)continue;const c=P.cds[k]||0;const was=prev[k]||0;prev[k]=c;const b=document.getElementById('s'+i);if(!b)continue;
 if(was>0&&c<=0){b.classList.remove('rdy');void b.offsetWidth;b.classList.add('rdy');if(i>0)hap(10);}
 let t=b.querySelector('.cd3');if(c>0&&c<3){if(!t){t=document.createElement('em');t.className='cd3';b.appendChild(t);}t.textContent=c.toFixed(1);}else if(t)t.remove();
 const sk=SKILLS[k];b.classList.toggle('nomana',!!(sk&&sk.cost&&!ST.bloodMagic&&!ST.rage&&P.mp<(sk.cost||0)*(ST.costMul||1)));}});}
{const _fl=flask;flask=function(i){const a=P.fl&&P.fl[i];const r=_fl.apply(this,arguments);if(P.fl&&P.fl[i]<a)hap(18);return r;};}
/* 4) Akış: kesintisiz öldürmede 3 sn %12 hareket; savaş dışı koridorlarda %22 tempo */
const FLW={t:0,calm:0,ck:0,near:false};
{const _ke=killEnemy;killEnemy=function(e){const r=_ke.apply(this,arguments);try{if((P.streak||0)>=3)FLW.t=3;}catch(x){}return r;};}
XTICK.push(dt=>{if(!P||MODE!=='play')return;if(FLW.t>0)FLW.t-=dt;FLW.ck-=dt;if(FLW.ck<=0){FLW.ck=.4;let n=false;const rr=FLW.near?16:13;/* histerezis: sınırda açık/kapalı titremesin */if(Z&&Z.enemies)for(const e of Z.enemies){if(!e.dead&&Math.abs(e.x-P.x)<rr&&Math.abs(e.z-P.z)<rr){n=true;break;}}FLW.near=n;}
 FLW.calm=(!FLW.near&&(P.lastHit||0)>3&&Z&&Z.kind!=='town')?Math.min(1,FLW.calm+dt*.8):Math.max(0,FLW.calm-dt*3);if(document.body.classList.contains('calm')===FLW.near)document.body.classList.toggle('calm',!FLW.near);});
{const _ms=mSpeed;mSpeed=function(){return _ms()*(FLW.t>0?1.12:1)*(1+.22*FLW.calm);};}
/* 5) Köşe düzeltme: köşeye sürtünce açık tarafa kay */
{const _me=moveEnt;moveEnt=function(o,dx,dz,r){if(o!==P)return _me.apply(this,arguments);const x0=o.x,z0=o.z;const hit=_me.apply(this,arguments);try{if(hit){const mvd=Math.hypot(o.x-x0,o.z-z0),want=Math.hypot(dx,dz);if(want>1e-4&&mvd<want*.35){
  const px=-dz/want,pz=dx/want;for(const sg of[1,-1])for(const off of[.18,.32]){const tx=o.x+px*off*sg,tz=o.z+pz*off*sg;if(!blocked(tx,tz,r)&&!blocked(tx+dx,tz+dz,r)){o.x+=px*sg*Math.min(.08,want);o.z+=pz*sg*Math.min(.08,want);return hit;}}}}}catch(e){}return hit;};}
/* 6) Akıllı hedefleme (dokunmatik/kol): düşük can yüzdesi > yakınlık > seçkin */
/* hedef yapışkanlığı: sürü içinde her vuruşta başka düşmana dönüp fırıl fırıl dönmesin (son hedef 1.5 sn tercih edilir) */
const STK17={e:null,t:0};
{const _at=aimTarget;aimTarget=function(range){if(INP.lockE&&!INP.lockE.dead)return _at.apply(this,arguments);if(INP.mouse&&INP.mAim)return _at.apply(this,arguments);let best=null,bs=1e9;
 for(const e of Z.enemies){if(e.dead||!e.rig.root.visible)continue;const d=dist(e.x,e.z,P.x,P.z);if(d>range)continue;if(d>=2.5&&!losClear(P.x,P.z,e.x,e.z))continue;const sc=d*.55+(e.hp/Math.max(1,e.max))*2.2-(e.rar>=2||e.boss?.4:0)-(e===STK17.e&&performance.now()-STK17.t<1500?2.6:0);if(sc<bs){bs=sc;best=e;}}
 if(best){STK17.e=best;STK17.t=performance.now();}return best?{x:best.x,z:best.z,e:best}:null;};}
/* 7) Vuruş duraksaması bütçesi: küçük duraksamalar 250 ms'de bir */
{let last=0;const _hs=hitstop;hitstop=function(t){const now=performance.now();if(t<.07&&now-last<140)return;last=now;return _hs.call(this,Math.min(t,.11));};}
{const _sh=shake;shake=function(a){return _sh.call(this,a*(SET.shkM==null?1:SET.shkM));};}
/* 8) Hasar sayıları: aynı noktaya 150 ms içinde gelen vuruşlar tek sayıda toplanır; kritikte kısa titreşim */
{const MRG=new Map();let hc=0;const _dn=dmgNum;dmgNum=function(x,z,v,type,crit,size,dx,dz){const now=performance.now();if(crit&&now-hc>140){hc=now;hap(12);}
 if(!crit&&typeof v==='number'){const k=Math.round(x*2)+','+Math.round(z*2)+','+type;const m=MRG.get(k);if(m&&now-m.t<150&&m.el.isConnected){m.v+=v;m.t=now;m.el.textContent=Math.round(m.v);return;}const r=_dn.apply(this,arguments);try{const L=DNS[DNS.length-1];if(L&&L.el)MRG.set(k,{el:L.el,v,t:now});if(MRG.size>80)MRG.clear();}catch(e){}return r;}
 return _dn.apply(this,arguments);};}
/* 9) Gölgelendirici ön ısıtma: her bölge girişinde sahne bir kez derlenir (ilk efekt takılması yok) */
{const _sz=switchZone;switchZone=function(){const r=_sz.apply(this,arguments);try{requestAnimationFrame(()=>{try{renderer.compile(scene,camera);}catch(e){}});}catch(e){}return r;};}
/* 10) Performans katmanı: FPS, kare süresi, %1 düşük, çizim çağrısı, bellek + ilk açılışta cihaz profili */
const PFO={on:false,ft:[],el:null,last:performance.now()};
(function loop(){const now=performance.now();const d=now-PFO.last;PFO.last=now;if(MODE==='play'&&d<500){PFO.ft.push(d);if(PFO.ft.length>240)PFO.ft.shift();}if(PFO.on)pfoDraw();requestAnimationFrame(loop);})();
function pfoStats(){const a=PFO.ft.slice();if(a.length<30)return null;const avg=a.reduce((x,y)=>x+y,0)/a.length;const s=a.slice().sort((x,y)=>y-x);const p1=s.slice(0,Math.max(1,Math.floor(a.length*.01)));const low=1000/(p1.reduce((x,y)=>x+y,0)/p1.length);return{fps:1000/avg,ms:avg,low,max:s[0]};}
let pfoT=0;function pfoDraw(){const now=performance.now();if(now-pfoT<250)return;pfoT=now;if(!PFO.el){PFO.el=document.createElement('div');PFO.el.id='pfo';PFO.el.innerHTML='<span></span><canvas width="120" height="30"></canvas>';document.body.appendChild(PFO.el);}
 const S=pfoStats();if(!S)return;const inf=renderer.info;const mem=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+' MB':'';
 PFO.el.querySelector('span').textContent=`${S.fps.toFixed(0)} FPS · ${S.ms.toFixed(1)} ms · %1 düşük ${S.low.toFixed(0)} · çizim ${inf.render.calls} · ${mem}`;
 const c=PFO.el.querySelector('canvas').getContext('2d');c.clearRect(0,0,120,30);const a=PFO.ft.slice(-120);a.forEach((v,i)=>{c.fillStyle=v>33?'#ff4a3a':v>20?'#ffb040':'#5fef6a';const h=Math.min(30,v/50*30);c.fillRect(i,30-h,1,h);});}
function pfoToggle(){PFO.on=!PFO.on;if(!PFO.on&&PFO.el){PFO.el.remove();PFO.el=null;}}
addEventListener('keydown',e=>{if(e.code==='F3'){e.preventDefault();pfoToggle();}});
setTimeout(function bench(){try{if(localStorage.getItem('km_bench'))return;if(MODE!=='play'||!Z||Z.kind==='town'){setTimeout(bench,4000);return;}
 PFO.ft=[];setTimeout(()=>{const S=pfoStats();if(!S)return;localStorage.setItem('km_bench',JSON.stringify({fps:Math.round(S.fps),low:Math.round(S.low)}));
  if((SET.q||'auto')==='auto'&&S.fps<38){SET.q=S.fps<24?'low':'mid';saveSet();msg(`<b style="color:#7fe0ff">Cihaz profili</b> · ortalama ${Math.round(S.fps)} FPS ölçüldü, kalite “${SET.q==='low'?'düşük':'orta'}” yapıldı (sonraki açılışta). Ayarlardan değiştirebilirsin.`);}},8000);}catch(e){}},6000);
/* 11) Ayarlar: sarsıntı, titreşim, ileri görüş, performans katmanı */
{const _sh2=setHTML;setHTML=function(){return _sh2.apply(this,arguments)+`<div class="sub">Akış ve his</div><div class="clw"><div class="row">Ekran sarsıntısı ${[0,.5,1].map(v=>`<button class="btn sm${SET.shkM===v?' pri':''}" data-flw="shk:${v}">%${v*100}</button>`).join('')}</div>
 <div class="row"><button class="btn sm${SET.hap?' pri':''}" data-flw="hap">Titreşim: ${SET.hap?'açık':'kapalı'}</button><button class="btn sm${CLA.m>0?' pri':''}" data-flw="la">İleri görüş kamerası: ${CLA.m>0?'açık':'kapalı'}</button><button class="btn sm${PFO.on?' pri':''}" data-flw="pfo">Performans katmanı (F3)</button></div></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-flw]');if(!b)return;const[k,v]=b.dataset.flw.split(':');if(k==='shk')SET.shkM=+v;if(k==='hap'){SET.hap=!SET.hap;hap(20);}if(k==='la'){CLA.m=CLA.m>0?0:1.5;SET.la=CLA.m;}if(k==='pfo')pfoToggle();saveSet();renderPanel();});
if(SET.la!=null)CLA.m=SET.la;
/* 12) Ses: aynı örnekten aynı anda en fazla 4 ses (perde varyasyonu zaten ±%7) */
{const VC={};const _ps=playS;playS=function(k,v,rate){if((VC[k]||0)>=4)return true;const r=_ps.apply(this,arguments);if(r){VC[k]=(VC[k]||0)+1;let dur=.4;try{dur=SMP[k][0].duration||.4;}catch(e){}setTimeout(()=>{VC[k]=Math.max(0,(VC[k]||1)-1);},Math.min(3000,dur*1000));}return r;};}
/* 13) Mobil: çift iksir podu (can + mana), %22 küçük, beceri yayının iç-sol kenarında; mini haritayla sıfır çakışma */
(function(){const m2=document.createElement('button');m2.id='mpot2';m2.innerHTML='<i></i><b></b>';document.body.appendChild(m2);
 m2.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();flask(1);m2.classList.remove('hit');void m2.offsetWidth;m2.classList.add('hit');});
 setInterval(()=>{const a=document.getElementById('mpot');const show=a&&a.style.display!=='none';m2.style.display=show?'flex':'none';if(!show||!HTH)return;if(typeof PT10!=='undefined'&&HMODE==='touch'&&document.body.classList.contains('mob')){const n=P&&P.fl?P.fl[1]:0;m2.querySelector('b').textContent=n;m2.classList.toggle('empty',n<1);return;}
  const T=HTH,z=Math.round(38*T.u*.8);const P2=(ang)=>[T.bx+Math.cos(ang*Math.PI/180)*T.R2,T.by-Math.sin(ang*Math.PI/180)*T.R2];const[x1,y1]=P2(152),[xm,y2]=P2(133);const x=x1;
  a.style.cssText+=`;left:${x1-z/2}px;top:${y1-z/2}px;right:auto;bottom:auto;width:${z}px;height:${z}px`;m2.style.left=(xm-z/2)+'px';m2.style.top=(y2-z/2)+'px';m2.style.width=z+'px';m2.style.height=z+'px';
  const n=P&&P.fl?P.fl[1]:0;m2.querySelector('b').textContent=n;m2.classList.toggle('empty',n<1);},300);})();
/* takla güvenliği: takla bölünürse gövde konumu sıfırlanır */
XTICK.push(()=>{try{if(P&&P.rig&&!(P.roll>0)){const Y=P.rig.yaw;if(Y.position.x||Y.position.y||Y.position.z){Y.position.set(0,0,0);P.rig.body.scale.set(1,1,1);}if(P.rig.body.rotation.x&&!P.leap)P.rig.body.rotation.x=0;}}catch(e){}});
