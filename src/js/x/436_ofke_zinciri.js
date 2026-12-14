/* 436 · Öfke zinciri ve dövüş zevki (Emre, 13 Ara: "temel vuruş 3 kombolu ya onu kesilmeden 8 kere ard arda yapınca
   aşırı güçlü yüksek sesli bağırmalı ağır vuruş yapalım, aynı şey cadıda falan da geçerli olsun" + on dövüş önerisi).
   • Zincir: temel saldırının son kombo vuruşu bir düşmana değince +1. 8'de sınıfa özgü bitiriş: nara, kısa toplanma,
     alan hasarı (temel vuruşun 3-3,6 katı), ağır çekim, sarsıntı, katmanlı ses. Iska sayılmaz ama zinciri koparmaz.
     Kopma: 2,4 sn temel saldırı yok, kombo yarıda kaldı, tek vuruşta canın %12'sinden fazlası gitti, sersemleme/donma.
   • Sayaç: temel saldırı düğmesinin (s0) üstünde 8 dilimli çubuk; her artışta yükselen bir ton, 6'dan sonra kızarır.
   • Kırılma ödülü: duruşu kırılan düşmana ilk vuruş kritik ve 1,6 kat, kısa ağır çekimle.
   • Kritik sesi, çoklu isabet (tek vuruşta 3+ düşman), son vuruş vurgusu, öldürme coşkusu (5 ve 12 seride
     kısa saldırı hızı ve hasar artışı), adrenalin (can %30 altında sesler boğuklaşır, hasar +%10).
   Var olanlar korunur: kusursuz zamanlama (15_big), kusursuz kaçış kritiği (17_gfx), duruş kırma (66_combat3),
   vuruş duraklaması ve sarsıntı (62_impact, 428). Çok oyunculuda bitiriş diğer oyunculara görünür (yalnız görüntü ve ses).
   Kozmetik rastgelelik kendi dizisinden gelir. Kare başına DOM yazımı ve tahsis yok.
   Kapatma: SET.zincir436=false (Ayarlar → Öfke zinciri). SET.impact, SET.shake ve hareket azaltma tercihine uyar. */
const ZINCIR436=(()=>{
 const NEED=8;
 let seed=0x436a11;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),rr=(a,b)=>a+(b-a)*rnd();
 const S={n:0,last:0,pend:0,lastHit:0,prev:-1,fin:2,z:null,el:null,shown:-1,own:0,ownT:0,
  fx:{t:0,x:0,z:0,r:0},ks:0,ksT:0,adr:0,adrMsg:0,lp:null,lpCtx:null,crT:0,mhT:0,lhT:0,brT:0,auraT:0};
 /* 490 (slop #27): n490 = sınıfa özgü, tekrarsız bitiriş adı; SET.slop490=false eski adları geri getirir. */
 const CL={
  sovalye:{n:['KÜL YARMASI','ASH CLEAVE'],n490:['YANIK YARMA','SEARING CLEAVE'],c:0xff6a2a,css:'#ff9a5a',r:4.4,m:3.6,fw:1.2,kind:'slam',fire:1},
  cadi:{n:['FIRTINA HÜKMÜ','STORM VERDICT'],n490:['ŞİMŞEK ÇİVİSİ','THUNDER NAIL'],c:0xa8c0ff,css:'#c8d6ff',r:5.2,m:3.2,fw:0,kind:'storm'},
  avci:{n:['KUZGUN SAĞANAĞI','RAVEN DOWNPOUR'],c:0x9fe07a,css:'#bdf0a0',r:4.4,m:3.0,fw:2.6,kind:'rain'},
  rahip:{n:['KAN DALGASI','BLOOD TIDE'],n490:['SON AYİN','LAST RITE'],c:0xd04a7a,css:'#e888aa',r:4.8,m:3.0,fw:0,kind:'nova'},
  arbalet:{n:['BARUT KIYAMETİ','POWDER RUIN'],n490:['BARUT FIÇISI','POWDER KEG'],c:0xe0b050,css:'#f2cc78',r:4.0,m:3.6,fw:3,kind:'blast',fire:1},
  dansci:{n:['AY KASIRGASI','MOON GALE'],n490:['HİLAL DÖNÜŞÜ','CRESCENT TURN'],c:0xbfe8ff,css:'#dcf4ff',r:4.6,m:3.0,fw:0,kind:'whirl'},
  rahibe:{n:['RUH FIRTINASI','SOUL STORM'],n490:['SESSİZ İLAHİ','SILENT HYMN'],c:0xc8a0ff,css:'#dcc4ff',r:4.8,m:3.0,fw:0,kind:'nova'},
  bekci:{n:['ZİNCİR KIYAMETİ','CHAIN RUIN'],n490:['PRANGA DARBESİ','SHACKLE BLOW'],c:0xb0bccc,css:'#d0d8e4',r:4.6,m:3.4,fw:.8,kind:'slam'}
 };
 const on=()=>SET.zincir436!==false&&MODE==='play'&&!!P&&!P.dead;
 const lv=()=>{const v=SET.impact==null?1:+SET.impact;return v<=0?0:v<1?.6:1;};
 const calm=()=>SET.shake===false||!!KOR182?.reduce?.matches;
 const snd=()=>!!(AU.ctx&&SET.sound&&AU.ctx.state==='running');
 const tr=a=>typeof LANG12!=='undefined'&&LANG12==='en'?a[1]:a[0];
 const rgb=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255];
 const fxOk=()=>FX13.on&&!SET.nf12&&fxLv110()>0;

 /* ---- sayaç (s0 düğmesinde) ---- */
 function ui(){
  const s0=document.getElementById('s0');if(!s0)return;
  let el=S.el;
  if(!el||el.parentNode!==s0){el=S.el=document.createElement('div');el.className='oz436';el.innerHTML='<b></b><u><i></i></u>';s0.appendChild(el);S.shown=-1;}
  if(S.shown===S.n)return;S.shown=S.n;
  el.firstChild.textContent=S.n?S.n+'/'+NEED:'';
  el.lastChild.firstChild.style.transform='scaleX('+(S.n/NEED).toFixed(3)+')';
  el.classList.toggle('on',S.n>0);el.classList.toggle('hot',S.n>=NEED-2);
 }
 function pulse(){ui();const el=S.el;if(!el)return;el.classList.remove('p');void el.offsetWidth;el.classList.add('p');}
 setInterval(()=>{try{if(MODE==='play')ui();}catch(_){}},500);

 /* ---- ses ---- */
 function tick(n){
  if(!snd())return;const f=300*Math.pow(1.105,n);
  tone(f,.1,'triangle',.05+.012*n);tone(f*1.5,.08,'sine',.025+.006*n,null,.02);
  if(n>=NEED-2){tone(f*2,.14,'triangle',.04,f*2.2,.04);nz(.08,f*4,.05,4);}
 }
 function shout(){
  const fem=typeof KADIN431!=='undefined'&&KADIN431.fem();
  let ok=false;try{ok=!!playS('el_rage',1);}catch(_){}
  if(!ok&&fem&&typeof KADIN431!=='undefined'){KADIN431.play(2,.7);ok=true;}
  if(!ok&&snd()){tone(150,.55,'sawtooth',.11,92);tone(226,.5,'sawtooth',.05,140);nz(.5,820,.2,3,520);nz(.42,1500,.08,4,900);}
  if(snd()){nz(.5,300,.12,.7,1400,'lowpass');tone(42,.5,'sine',.18,60);}/* güç toplanma uğultusu */
 }
 function boom(kind,v){
  if(!snd())return;v=v==null?1:v;
  tone(52,.95,'sine',.55*v,27,0,true);nz(.85,420,.45*v,.7,55,'lowpass');tone(105,.28,'square',.06*v,38);
  nz(.32,2600,.14*v,1.4,500);
  if(kind==='storm'){nz(.22,5200,.2*v,2,1600,'highpass');tone(1100,.14,'sawtooth',.05*v,140);nz(1.6,240,.28*v,.6,50,'lowpass',.18);}
  else if(kind==='blast'||kind==='slam'&&CL[P?.cls]?.fire){nz(.7,900,.22*v,.6,150,'lowpass',.04);nz(.9,5200,.04*v,1,2600,'highpass',.08);}
  else if(kind==='rain'){for(let i=0;i<6;i++)nz(.05,3400+i*260,.07*v,5,1200,null,.05+i*.045);}
  else if(kind==='nova'||kind==='whirl'){tone(220,.7,'sine',.08*v,110,.02,true);tone(330,.6,'sine',.05*v,165,.05,true);}
  for(let i=0;i<4;i++)nz(.05,1900+i*380,.06*v,5,null,null,.2+i*.09);/* düşen taş ve parçalar */
 }

 /* ---- zincir ---- */
 function stage(){
  const key=P.load[0],sk=key&&SKILLS[key];if(!sk)return null;
  if(P.act==='rollstrike')return null;
  if(sk.a==='arc')return[P.combo||0,hasM('combo4')?3:2];
  if(sk.a==='proj')return[P.pc||0,2];
  const now=performance.now();S.own=now-S.ownT<1300?(S.own+1)%3:0;S.ownT=now;return[S.own,2];
 }
 function brk(){
  if(S.n>=3&&snd()){nz(.2,520,.08,1,180,'lowpass');tone(240,.16,'triangle',.03,150);}
  S.n=0;S.pend=0;S.prev=-1;ui();
 }
 function count(){
  S.n++;S.last=performance.now();tick(S.n);pulse();
  if(S.n>=NEED){S.n=0;S.prev=-1;ui();finisher();}
 }
 ON.add('skill',idx=>{
  if(idx!==0||!on()||Z?.kind==='town')return;
  const st=stage();if(!st)return;
  const now=performance.now();
  if(st[0]===0&&S.prev>=0&&S.prev!==S.fin&&S.n>0)brk();
  S.prev=st[0];S.fin=st[1];S.last=now;
  if(st[0]===st[1]){if(now-S.lastHit<70)count();else S.pend=now;}
 },0,'zincir436');
 ON.add('hurt',dmg=>{if(S.n>0&&P&&dmg>(ST.maxHp||100)*.12)brk();},0,'zincir436');
 XTICK.push(dt=>{
  if(!P)return;
  if(S.z!==Z){S.z=Z;if(S.n)brk();}
  const now=performance.now();
  if(S.n>0&&(now-S.last>2400||P.dead||P.ail?.stunned>0||P.ail?.frozen>0))brk();
  if(S.pend&&now-S.pend>750)S.pend=0;
  coskuTick(now,dt);adrTick(now);
 });

 /* ---- bitiriş ---- */
 function finisher(){
  const c=CL[P.cls]||CL.sovalye,f=P.face||0,x=P.x+Math.sin(f)*c.fw,z=P.z+Math.cos(f)*c.fw;
  S.fx.t=performance.now()+200;S.fx.x=x;S.fx.z=z;S.fx.r=c.r;
  P.busy=Math.max(P.busy||0,.32);
  shout();
  if(P.rig&&!P.rig.gm)try{vPlay(P.rig,c.kind==='storm'||c.kind==='nova'?'v_nara':'v_balyoz',.5,true);}catch(_){}
  gather(P.x,P.z,c);
  if(!calm())camPunch(-Math.sin(f),-Math.cos(f),.18*lv());
  bigMsg(tr(SET.slop490!==false&&c.n490||c.n),c.css);
  if(NET?.on)try{bcast({k:'oz436',i:NET.pid,zk:zoneKey(),x:+x.toFixed(2),z:+z.toFixed(2),c:P.cls});}catch(_){}
  after(.2,()=>{if(!P||P.dead)return;impact(c,x,z,false);});
 }
 function gather(x,z,c){
  if(!fxOk())return;const col=rgb(c.c),n=LOW?8:MOBILE||MID?14:22;
  for(let i=0;i<n;i++){const a=rnd()*6.283,d=rr(1.6,2.6);
   PA.emit(x+Math.sin(a)*d,rr(.3,1.8),z+Math.cos(a)*d,-Math.sin(a)*d*4.5,rr(-.5,.8),-Math.cos(a)*d*4.5,.22,rr(.07,.13),col,0,2,0);}
  flashFx(x,1.3,z,c.c,1.1,.16);ringFx(x,z,c.c,2.6,.4,.2,.08,.6);
 }
 function impact(c,x,z,cosm){
  const k=cosm?.45:(lv()||.35),col=rgb(c.c),hot=[1,.95,.82];
  if(!cosm){
   const s=skillInst(P.load[0]);
   if(s){const s2=Object.assign({},s,{fin436:1,stun:(s.stun||0)*3+1});hitArea(x,z,c.r,s2,c.m,{kb:12,fx:x,fz:z,fin436:1});}
   hitstop(.12);slowmo(.3);
   if(!calm()){shake(.95*k);camPunch(Math.sin(P.face||0),Math.cos(P.face||0),.4*k);}
   rumble(1,1,320);
   try{critFlash();}catch(_){}
  }
  S.fx.t=performance.now();S.fx.x=x;S.fx.z=z;S.fx.r=c.r;
  boom(c.kind,cosm?.5:1);
  flashFx(x,1,z,c.c,c.r*.75,.3);
  ringFx(x,z,c.c,.4,c.r*1.15,.5);ringFx(x,z,0xfff0c0,.2,c.r*.7,.34,.15);
  if(!LOW)ringFx(x,z,c.c,.3,c.r*1.6,.75,.05,.5);
  try{impactDecal(c.fire?TEX.scorch:(TEX.crack||TEX.scorch),x,z,c.r*1.5,0xffffff,.85,12);}catch(_){}
  smoke(x,.2,z,14,null,1.4,1.2,SURFACE_HAZE276);
  if(!fxOk())return;
  const n=LOW?14:MOBILE||MID?26:44;
  sparks(x,.8,z,[col,hot],n,9,.6,.11,6);
  if(c.kind==='slam'){if(c.fire)fireBurst(x,.5,z,2.5);
   for(let i=0;i<n*.5;i++){const a=rnd()*6.283,s=rr(4,9);PN.emit(x,.2,z,Math.sin(a)*s,rr(2,6),Math.cos(a)*s,rr(.5,.9),rr(.08,.16),[.2,.17,.14],14,1,0);}}
  else if(c.kind==='storm'){
   const L=Z.enemies.filter(e=>!e.dead&&Math.hypot(e.x-x,e.z-z)<c.r+1).slice(0,LOW?3:6);
   const pts=L.map(e=>[e.x,e.z]);while(pts.length<(LOW?3:5)){const a=rnd()*6.283,d=rr(1,c.r);pts.push([x+Math.sin(a)*d,z+Math.cos(a)*d]);}
   for(const[px,pz]of pts){try{boltFx([[px+rr(-.6,.6),9,pz+rr(-.6,.6)],[px,.2,pz]],c.c,3,true);}catch(_){}
    sparks(px,.3,pz,[col,hot],LOW?4:9,6,.4,.08,4);}}
  else if(c.kind==='rain'){
   for(let i=0;i<n*.6;i++){const a=rnd()*6.283,d=rr(0,c.r);PA.emit(x+Math.sin(a)*d,rr(5,8),z+Math.cos(a)*d,0,-26,0,.28,.07,col,0,0,0);}}
  else if(c.kind==='nova'||c.kind==='whirl'){
   for(let i=0;i<n;i++){const a=i/n*6.283,s=c.kind==='whirl'?7:9;
    PA.emit(x,c.kind==='whirl'?rr(.4,1.6):.9,z,Math.sin(a)*s+(c.kind==='whirl'?Math.cos(a)*4:0),rr(-.3,1.2),Math.cos(a)*s-(c.kind==='whirl'?Math.sin(a)*4:0),.55,rr(.1,.16),col,0,1.5,0);}}
  else if(c.kind==='blast'){fireBurst(x,.6,z,2.55);after(.08,()=>fireBurst(x+rr(-1,1),.5,z+rr(-1,1),1.8));smoke(x,.4,z,10,[.09,.07,.05],1.6,1.4,.6);}
 }
 /* diğer oyuncunun bitirişi: yalnız görüntü ve ses, mesafeyle kısılır */
 function remote(m){
  const c=CL[m.c];if(!c||!Number.isFinite(m.x)||!Number.isFinite(m.z))return;
  const d=Math.hypot(m.x-P.x,m.z-P.z);if(d>40)return;
  const r=NET.remote?.[m.i];if(r)gather(r.x,r.z,c);
  after(.2,()=>{const v=Math.max(.15,1-d/40);if(snd()){nz(.45,820,.12*v,3,520);tone(150,.4,'sawtooth',.05*v,95);}impact(c,m.x,m.z,true);if(!calm()&&d<14)shake(.35*(1-d/14));});
 }
 {const _nr=netRecv;netRecv=function(p,m){
  if(m&&m.k==='oz436'){try{if(NET.host)bcast(m,false,p);if(m.zk===zoneKey()&&m.i!==NET.pid)remote(m);}catch(_){}return true;}
  return _nr.apply(this,arguments);};}

 /* ---- vuruş dinleyicileri ---- */
 const multi=new WeakMap();
 ON.add('preHit',(e,s,C)=>{
  if(!on()||!e||!s||s.cosm||!s.key||!C)return;
  const now=performance.now();e.lh436=now;
  if(e.brkT>now&&e.bf436!==e.brkT){e.bf436=e.brkT;e.bh436=1;C.m=(C.m||1)*1.6;C.crit=true;}
  if(S.adr)C.m=(C.m||1)*1.1;
  if(S.ksT>now&&S.ks)C.m=(C.m||1)*(S.ks>=2?1.12:1.06);
 },0,'zincir436');
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!on()||!e||!s||s.cosm||!s.key||!(dmg>0))return;
  const now=performance.now();
  if(s.key===P.load[0]&&!s.fin436){S.lastHit=now;if(S.pend&&now-S.pend<750){S.pend=0;count();}}
  /* kırılma ödülü */
  if(e.bh436){e.bh436=0;if(now-S.brT>300){S.brT=now;slowmo(.26);hitstop(.1);
   flashFx(e.x,1.2,e.z,0xfff2c8,2,.22);ringFx(e.x,e.z,0xffe8aa,.3,3,.4);
   try{v5Float(e.x,e.z,T16('BİTİRİCİ','FINISHER'),'#ffe8aa');}catch(_){}
   if(snd()){tone(70,.5,'sine',.4,32,0,true);nz(.3,1800,.18,1.2,300);tone(880,.35,'triangle',.05,660,.04,true);}}}
  /* kritik: ayrı, tok bir ses */
  if(crit&&now-S.crT>90&&snd()){S.crT=now;tone(96,.17,'sine',.28,44);nz(.06,3300,.12,3);tone(1760,.12,'triangle',.028,1320,.01);}
  /* çoklu isabet: aynı kullanım 3+ düşmana */
  if(!s.sk?.tags?.includes('dot')&&!s.sk?.tags?.includes('totem')){
   let h=multi.get(s);if(!h||now-h.t>250){h={n:0,t:now,done:0};multi.set(s,h);}
   h.n++;
   if(h.n>=3&&!h.done&&now-S.mhT>600){h.done=1;S.mhT=now;
    ringFx(P.x,P.z,0xfff0c0,.4,2.8,.3,.06,.7);hitstop(.03);
    if(fxOk())sparks(P.x,1,P.z,[[1,.95,.8],[1,.8,.5]],LOW?6:12,6,.35,.07,2);
    if(snd()){nz(.2,1600,.1,1.5,500);tone(392,.18,'triangle',.04);tone(587,.2,'triangle',.03,null,.03);}}
  }
 },0,'zincir436');
 /* son vuruş vurgusu: yerel vuruşla ölen düşman */
 ON.add('kill',e=>{
  if(!on()||!e||e.summon)return;const now=performance.now();
  if(!(now-(e.lh436||0)<90)||now-S.lhT<110)return;S.lhT=now;
  const v428=typeof VURUS428!=='undefined'&&VURUS428.on();
  if(!v428&&!e.boss)hitstop(.035);
  flashFx(e.x,1.1,e.z,0xfff0d0,.9,.12);
  if(snd()){tone(62,.22,'sine',.26,34);nz(.1,700,.12,.9,200,'lowpass');}
 },0,'zincir436');

 /* ---- öldürme coşkusu ---- */
 function coskuTick(now,dt){
  const st=P.streak||0,want=P.dead?0:st>=12?2:st>=5?1:0;
  if(want>S.ks||(want&&want===S.ks)){if(want>S.ks){S.ks=want;try{calcStats();}catch(_){}
    try{v5Float(P.x,P.z,want>=2?T16('KAN COŞKUSU II','BLOODLUST II'):T16('KAN COŞKUSU','BLOODLUST'),'#ff9a6a');}catch(_){}
    if(snd()){tone(196,.3,'sawtooth',.05,262);nz(.3,1200,.08,1,2400);}}
   S.ksT=now+4000;}
  if(S.ks&&now>S.ksT){S.ks=0;try{calcStats();}catch(_){}}
  if(S.ks&&fxOk()&&!LOW&&now-S.auraT>140){S.auraT=now;const a=rnd()*6.283;
   PA.emit(P.x+Math.sin(a)*.45,.15,P.z+Math.cos(a)*.45,0,rr(.8,1.6),0,.5,rr(.05,.09),S.ks>=2?[1,.35,.12]:[1,.6,.25],-.4,.5,0);}
 }
 {const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{if(S.ks&&ST)ST.aspd*=S.ks>=2?1.12:1.08;}catch(_){}return r;};}

 /* ---- adrenalin ---- */
 function lpf(){
  const c=AU.ctx;if(!c||typeof VOL10==='undefined'||!VOL10.ok||!AU.sfx10)return null;
  if(S.lp&&S.lpCtx===c)return S.lp;
  try{const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=20000;f.Q.value=.4;
   AU.sfx10.disconnect();AU.sfx10.connect(f);f.connect(AU.out);S.lp=f;S.lpCtx=c;}catch(_){S.lp=null;}
  return S.lp;
 }
 function adrTick(now){
  const low=on()&&SET.adr436!==false&&Z?.kind!=='town'&&P.hp>0&&P.hp<(ST.maxHp||1)*.3;
  if(low===!!S.adr)return;S.adr=low?1:0;
  if(low&&now-S.adrMsg>20000){S.adrMsg=now;try{v5Float(P.x,P.z,T16('ADRENALİN','ADRENALINE'),'#ff6a5a');}catch(_){}}
  const f=lpf();if(f)try{f.frequency.setTargetAtTime(low?1500:20000,AU.ctx.currentTime,low?.12:.35);}catch(_){}
 }

 /* 437 ve uzak bitiriş için: bu düşman az önceki bitirişin içinde mi? */
 function near(e){const F=S.fx,now=performance.now();return now-F.t<450&&now-F.t>-260&&Math.hypot(e.x-F.x,e.z-F.z)<F.r+1.2;}
 return {S,CL,NEED,near,count,brk,finisher,impact,ui};
})();
