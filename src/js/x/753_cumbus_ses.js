/* 753 · Cümbüş 21 · ses ve müzik
   19 her vuruşta üç katman (çarpma, malzeme, bas), perdesi her seferinde kayar · 20 kalabalık büyüdükçe davul ve yaylı katmanı girer,
   temizlenince ölçü başında çekilir (736'nın saatine ve akorlarına kilitli) · 7 boru, 11 nadirliğe göre düşme sesi, 12, 13, 14, 16, 18 (gong), 21.
   Hepsi oyun içinde sentezlenir, dosya ve dış örnek yok. Vuruş katmanları 592'nin toplam ses sınırından geçer; büyük anların sesi kendi
   küçük bütçesinden (aynı anda en çok 40 düğüm). iPad ve telefonda aynı yol. Kapatma: ?c753=0 ya da SET.cumbus750=0 */
const SES753=(()=>{
 const C=CMB750,AK=acik710(753),{rr,rnd}=C,S={n:0,son:{},kat:0,vur:0,duz:0,hedef:0,inis:0,nt:0,ad:0,saat:null,tr:0,tara:0,vurus:0,olc:-1};
 const acik=()=>AK&&C.lv()>0&&!!AU.ctx&&SET.sound&&AU.ctx.state==='running';
 const kapi=(k,ms)=>{const n=performance.now();if(n-(S.son[k]||0)<ms)return false;S.son[k]=n;return true;};
 const uzak=(x,z)=>P?Math.max(0,1-Math.hypot(x-P.x,z-P.z)/30):0;
 /* büyük anların kendi düğümleri: önem sınırına takılmaz ama sayılıdır */
 function bagla(s,g,t,d,rv){if(S.n>=40)return false;S.n++;s.onended=()=>{S.n--;try{g.disconnect();}catch(e){}};s.connect(s.f753||g);if(s.f753)s.f753.connect(g);g.connect(AU.m);if(rv&&AU.rv)g.connect(AU.rv);s.start(t);s.stop(t+d+.05);return true;}
 function ton(f,d,tip,v,f2,ge,rv,at){const c=AU.ctx,t=c.currentTime+(ge||0),o=c.createOscillator(),g=c.createGain();o.type=tip||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(at||.006));g.gain.exponentialRampToValueAtTime(.0008,t+d);bagla(o,g,t,d,rv);}
 function gur(d,f,v,q,f2,tip,ge,rv,at){const c=AU.ctx,t=c.currentTime+(ge||0),s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.nb;s.loop=true;b.type=tip||'bandpass';b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);b.Q.value=q||1;s.f753=b;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(at||.004));g.gain.exponentialRampToValueAtTime(.0008,t+d);bagla(s,g,t,d,rv);}
 /* pirinç: testere dişi, açılan alçak geçiren süzgeç */
 function pirinc(f,d,v,ge){const c=AU.ctx,t=c.currentTime+(ge||0);for(const k of[1,1.006]){const o=c.createOscillator(),b=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*k*.985,t);o.frequency.linearRampToValueAtTime(f*k,t+.07);
   b.type='lowpass';b.Q.value=1.1;b.frequency.setValueAtTime(f*1.4,t);b.frequency.linearRampToValueAtTime(f*5.5,t+Math.min(.22,d*.4));b.frequency.linearRampToValueAtTime(f*1.8,t+d);o.f753=b;
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.05);g.gain.setValueAtTime(v,t+d*.55);g.gain.linearRampToValueAtTime(.0001,t+d);bagla(o,g,t,d,true);}}
 const can=(f,d,v,ge)=>{for(const[k,a,b]of[[1,1,1],[2.01,.5,.6],[2.99,.26,.42],[4.16,.16,.28]])ton(f*k,d*b,'sine',v*a,null,ge,true,.003);};
 const dene=f=>function(){if(!acik())return;try{return f.apply(null,arguments);}catch(e){}};

 /* ---------- 19 · üç katmanlı vuruş ---------- */
 const metal=e=>e.armorT||/golem|knight|sovalye|zirh|iron|demir/.test(String(e.t||''));
 ON.add('hit',(e,s,dmg,crit)=>{
  if(!acik()||!e||!s||s.cosm||s.call||!s.sk||!kapi('vur',55))return;const u=uzak(e.x,e.z);if(!(u>.1))return;S.vur++;
  const p=Math.pow(2,rr(-2.6,2.6)/12),w=Math.min(1.25,.5+dmg/Math.max(1,e.max)*1.1+(crit?.3:0)+(e.dead?.15:0)),v=u*w,k=e.rig?.kind||e.d?.rig;
  try{
   nz(.028,3400*p,.10*v,1.4,1500*p);                                                   /* çarpma */
   if(metal(e)){tone(1720*p,.16,'triangle',.034*v,1650*p);tone(2610*p,.1,'sine',.022*v);}  /* malzeme */
   else if(k==='skel'){nz(.035,2500*p,.10*v,5);nz(.03,3300*p,.07*v,6,null,null,.022);}
   else if(k==='golem')nz(.17,430*p,.15*v,.8,120,'lowpass');
   else if(k==='wraith')nz(.16,2600*p,.05*v,1,5200,'highpass');
   else nz(.085,820*p,.13*v,1.1,230,'lowpass');
   tone((crit?70:84)*p,.12+.09*w,'sine',.21*v,36);                                      /* bas */
   if(crit)tone(1240*p,.13,'triangle',.03*v,1860*p,.012);
  }catch(x){}
 },-150,'ses753');

 /* ---------- anlar ---------- */
 const M={
  puf:dene(()=>{if(kapi('puf',170))nz(.16,900*rr(.8,1.25),.045,.7,340,'lowpass');}),
  devril:dene(()=>{if(kapi('dev',120)){nz(.14,300,.12,.8,90,'lowpass');nz(.2,3800,.025,2,1500);}}),
  duvar:dene(()=>{if(!kapi('duv',90))return;ton(66,.32,'sine',.5,30);gur(.3,520,.34,.7,110,'lowpass');for(let i=0;i<4;i++)gur(.05,rr(1300,2600),.08,4,null,null,.09+i*.065);}),
  kirik:dene(()=>{ton(58,.7,'sine',.5,28,0,true);gur(.5,2600,.2,1,600);can(392,1.1,.09,.02);can(587,.9,.06,.05);}),
  kacis:dene(()=>{gur(.22,420,.2,1.6,4200,'bandpass',0,false,.16);for(const[f,g]of[[1318,.17],[1760,.21],[2637,.26]])ton(f,.5,'sine',.07,null,g,true);ton(70,.4,'sine',.22,44,.16);}),
  ult:dene(()=>{if(!kapi('ult',500))return;ton(44,1,'sine',.5,26,.05,true);gur(.6,300,.2,.7,2400,'bandpass',0,true,.3);pirinc(98,.8,.07,.04);pirinc(146.8,.8,.05,.04);}),
  boru:dene(k=>{const f=[0,98,110,130.8][k]||98;pirinc(f,.34,.13);pirinc(f*1.5,.95,.13,.26);if(k>1)pirinc(f*2,1.15,.10,.30);for(let i=0;i<=k;i++){ton(72,.34,'sine',.42,38,i*.13);gur(.09,900,.1,1,200,'lowpass',i*.13);}}),
  gong:dene(()=>{const f=92;for(const[k,a,d]of[[1,.30,3.2],[1.483,.20,2.7],[2.02,.15,2.1],[2.74,.10,1.5],[3.76,.07,1],[5.12,.045,.6]])ton(f*k,d,'sine',a,f*k*.985,0,true,.012);ton(54,.5,'sine',.5,30);gur(.7,3000,.05,.8,900,'bandpass',.01,true,.09);}),
  dusus:dene(r=>{if(!kapi('dus'+r,60))return;if(r<=0)nz(.05,1500,.08,2);else if(r===1){tone(1180,.12,'triangle',.05);tone(1570,.14,'sine',.035,null,.05);}
   else if(r===2){can(784,.5,.07);can(1047,.55,.06,.075);}else if(r===3){ton(70,.35,'sine',.4,38);can(523,1,.10);can(784,1.1,.09,.09);can(1047,1,.05,.18);}
   else{ton(52,.9,'sine',.55,27,0,true);can(r>=5?440:392,2,.13);can(r>=5?660:587,2,.10,.11);can(r>=5?880:784,2.1,.08,.22);can(r>=5?1319:1175,1.6,.05,.34);}}),
  essiz:dene(r=>{if(!kapi('ess',900))return;ton(38,1.5,'sine',.5,30,0,true,.25);const k=r>=5?[220,277.2,329.6,440]:[196,233.1,293.7,392];k.forEach((f,i)=>{for(const q of[.997,1.004])ton(f*q,1.9,'triangle',.05,null,.1+i*.07,true,.5);});gur(.9,1200,.07,1.4,6500,'bandpass',0,true,.5);}),
  giris:dene(()=>{ton(40,1.7,'sine',.65,24,0,true);gur(1.2,240,.38,.6,60,'lowpass',0,true);pirinc(65.4,1.6,.13,.05);pirinc(69.3,1.6,.09,.05);pirinc(98,1.5,.08,.1);for(let i=0;i<7;i++)gur(.06,rr(900,2200),.07,4,null,null,.35+i*.11);}),
  evre:dene(n=>{ton(46,1.3,'sine',.6,24,0,true);gur(1,380,.36,.6,70,'lowpass');for(let i=0;i<3;i++){ton(76,.3,'sine',.44,38,i*.17);gur(.08,800,.12,1,190,'lowpass',i*.17);}pirinc(73.4*(1+.12*n),1.1,.13,.5);pirinc(103.8*(1+.12*n),1.1,.09,.5);}),
  zafer:dene(()=>{pirinc(73.4,1.9,.12,.25);pirinc(110,1.9,.11,.25);pirinc(146.8,1.7,.10,.45);pirinc(220,1.5,.07,.65);can(587,2.2,.08,.65);ton(50,.9,'sine',.5,28,.2,true);}),
  birlesim:dene(k=>{if(!kapi('bir',80))return;if(k==='parca'){for(let i=0;i<5;i++)ton(rr(2100,4600),.22,'sine',.05,null,i*.022,true);gur(.3,5200,.2,1.2,1800,'highpass');gur(.06,6500,.2,1,2200);ton(80,.3,'sine',.35,38);}
   else if(k==='buhar'){gur(.75,3600,.2,.6,900,'highpass',0,false,.03);ton(90,.25,'sine',.22,48);}else if(k==='yuk'){ton(56,.6,'sine',.5,27,0,true);gur(.45,900,.32,.7,120,'lowpass');gur(.08,6000,.14,1.4,2000);}
   else{gur(.2,4800,.16,2,1500);ton(760,.22,'sawtooth',.04,190);}})
 };

 /* ---------- 20 · kalabalıkla büyüyen davul ve yaylı ---------- */
 const mi=[0,3,7],ma=[0,4,7],su=[0,5,7],di=[0,3,6],fl=[0,1,7];
 const AKOR={mahzen:[[38,mi],[46,ma],[43,mi],[45,ma],[38,mi],[41,ma],[43,mi],[45,ma]],buz:[[42,mi],[42,su],[38,ma],[45,ma],[42,mi],[47,mi],[38,ma],[37,su]],bahce:[[45,mi],[50,ma],[45,mi],[43,ma],[45,mi],[52,mi],[50,ma],[43,ma]],
  kor:[[40,fl],[41,ma],[40,mi],[38,mi],[40,fl],[45,mi],[41,ma],[40,su]],bosluk:[[36,di],[42,di],[39,ma],[45,di],[36,di],[38,fl],[42,di],[35,su]],
  vorh:[[38,mi],[38,fl],[34,ma],[33,ma],[38,mi],[41,ma],[39,ma],[33,ma]],muhafiz:[[43,mi],[43,mi],[39,ma],[41,ma],[43,mi],[46,ma],[41,ma],[38,ma]],lord:[[37,mi],[37,di],[33,ma],[40,ma],[37,mi],[42,mi],[44,ma],[44,ma]]};
 /* 16'lık adımlar: [adım, çalgı 0 taiko 1 orta 2 çubuk, güç] */
 const RITIM=[[],[[0,0,1],[6,0,.55],[8,0,.85],[14,1,.45]],[[0,0,1],[3,1,.45],[6,0,.65],[8,0,.95],[10,1,.5],[11,1,.4],[12,2,.4],[14,1,.6]],
  [[0,0,1],[2,2,.35],[3,1,.55],[4,2,.4],[6,0,.8],[7,1,.45],[8,0,1],[10,1,.6],[11,1,.55],[12,0,.7],[13,2,.45],[14,1,.7],[15,1,.75]]];
 let B=null,bus=null;
 function tampon(){if(B)return B;const c=AU.ctx,sr=c.sampleRate,mk=(d,f)=>{const n=Math.floor(d*sr),b=c.createBuffer(1,n,sr),x=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const t=i/sr;l+=(rnd()*2-1-l)*.18;x[i]=f(t,l,rnd()*2-1);}return b;};
  const faz=(f0,f1,k,t)=>6.2832*(f1*t+(f0-f1)*(1-Math.exp(-k*t))/k);
  return B=[mk(.95,(t,l)=>.95*Math.sin(faz(118,52,22,t))*Math.exp(-t*4.6)+l*1.5*Math.exp(-t*34)),mk(.5,(t,l)=>.8*Math.sin(faz(210,104,26,t))*Math.exp(-t*8.5)+l*1.4*Math.exp(-t*42)),mk(.13,(t,l,w)=>(.5*Math.sin(6.2832*820*t)+.4*w)*Math.exp(-t*46))];}
 function davul(i,t,v){const c=AU.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=tampon()[i];s.playbackRate.value=rr(.97,1.03);g.gain.value=v;s.connect(g);g.connect(bus);s.onended=()=>{try{g.disconnect();}catch(e){}};s.start(t);S.vurus++;}
 function yayli(ch,t,d,v,hiz){const c=AU.ctx,f=c.createBiquadFilter(),g=c.createGain(),tr=c.createGain(),lf=c.createOscillator(),lg=c.createGain();f.type='lowpass';f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(1500+500*S.duz,t+d*.8);
  tr.gain.value=.72;lf.type='triangle';lf.frequency.value=hiz;lg.gain.value=.28;lf.connect(lg);lg.connect(tr.gain);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.12);g.gain.setValueAtTime(v,t+d-.1);g.gain.linearRampToValueAtTime(.0001,t+d+.12);
  f.connect(tr);tr.connect(g);g.connect(bus);let ilk=null;ch[1].forEach((k,i)=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=440*Math.pow(2,(ch[0]+k+(i===0?12:24)-69)/12);o.detune.value=(i-1)*7;o.connect(f);o.start(t);o.stop(t+d+.15);ilk=ilk||o;});
  lf.start(t);lf.stop(t+d+.15);ilk.onended=()=>{try{g.disconnect();lg.disconnect();}catch(e){}};}
 function yogun(){let n=0;if(P&&Z&&Z.enemies)for(const e of Z.enemies){if(e.dead||e.ally||!e.aggro)continue;const x=e.x-P.x,z=e.z-P.z;if(x*x+z*z<240)n+=e.rar>=2?3:1;}return n;}
 const seviye=n=>n>=15?3:n>=9?2:n>=4?1:0;
 function muzik(dt){
  const M6=MUZ736.S,x=M6.boss||M6.cur;if(!x||M6.st==='off'||MODE!=='play'||(typeof LOW!=='undefined'&&LOW)){S.duz=0;S.saat=null;if(bus)bus.gain.setTargetAtTime(0,AU.ctx.currentTime,.3);return;}
  S.tara-=dt;if(S.tara<=0){S.tara=.25;let h=M6.boss?Math.min(3,1+(BOSS11.ph|0)):seviye(yogun());if(h>=S.hedef){S.hedef=h;S.inis=0;}else if((S.inis+=.25)>2.5){S.hedef=h;S.inis=0;}}
  const c=AU.ctx,d=x.d,ad16=d.bar/16;
  if(S.saat!==x){S.saat=x;S.ad=Math.max(0,Math.ceil((c.currentTime+.05-x.t0)/ad16));S.duz=0;}
  if(!bus){bus=c.createGain();bus.gain.value=0;bus.connect(AU.mus10||AU.m);}
  if(S.duz||S.hedef)tampon();
  let t=x.t0+S.ad*ad16;if(t<c.currentTime-.02){S.ad=Math.ceil((c.currentTime+.05-x.t0)/ad16);t=x.t0+S.ad*ad16;}
  while(t<c.currentTime+.26){const i=S.ad%16,olcu=Math.floor(S.ad/16);
   if(i===0&&S.duz!==S.hedef){const once=S.duz;S.duz=S.hedef;S.kat++;bus.gain.setTargetAtTime(S.duz?.55+.13*S.duz:.6,t,.08);if(!S.duz&&once)davul(0,t,.9);}/* geçiş hep ölçü başında */
   if(S.duz){for(const[a,b,v]of RITIM[S.duz])if(a===i)davul(b,t,v*(b===2?.35:.85)*rr(.9,1.05));
    if(i===0&&S.duz>=2){const A=AKOR[x.k]||AKOR.mahzen;S.olc=olcu%8;yayli(A[olcu%8],t,d.bar,S.duz===3?.13:.085,d.bpm/60*4);}}
   S.ad++;t+=ad16;}
 }
 XTICK.push(dt=>{if(!acik()||typeof MUZ736==='undefined')return;try{muzik(Math.min(.1,Math.max(dt,.004)));}catch(e){if(!S.hata){S.hata=1;console.warn('753',e);}}});
 return Object.assign(M,{S,AKOR,RITIM,yogun,seviye,muzik,tampon,ton,gur,can,pirinc});
})();
