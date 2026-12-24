/* 810 · İniş: katlar arasındaki yükleme artık bekleme değil, iniş. Kafesin içindesin; kuyunun taş duvarları, kemerli pencereleri, zinciri ve şamdanları yukarı akar,
 aşağıdan kor vurur, fener sallanır. Kasabaya dönerken aynı kuyudan yukarı çıkarsın. Arada bir, karanlıkta iki göz seninle birlikte iner.
 2. kattan sonra pencere biter, kuyu taşa döner: 3+ çıplak taş, 11+ çentikler ve sönmekte olan mühürler, 26+ büyük mühürler ve yanan harf sütunları. 5. kattan sonra duvarda kazınmış sözler geçer.
 Duvar ve zincir bu iş için hesapla çizildi (assets/ui/inis_*.webp, dış kaynak yok). Hareket tarayıcının katman çizicisinde akar; oyun katı kurarken bile takılmaz.
 Sesi önceden kuyruğa yazılır, o da donmaz. Kartın yazısı, süresi ve akışı 297 ve 754'ün. Kapatma: ?c810=0 */
const INIS810=(()=>{
 const off=/[?&]c810=0\b/.test(location.search),S={n:0,k:null,e:null,v:null};if(off)return {S,off};
 /* duvardaki sözler, bölüm bölüm; uydurma vaat yok: muhafız 5'in katlarında bekler, mahkemede üç tanıktan biri yalan söyler, patron 50'nin katındadır */
 const SOZ=[[['BEŞİNCİ BASAMAKTA NÖBET VAR','EVERY FIFTH STEP IS GUARDED'],['ÜÇ TANIK · BİR YALAN','THREE WITNESSES · ONE LIE'],['KÜL BİZDEN ÖNCE DE KÜLDÜ','THE ASH WAS ASH BEFORE US'],['ELLİNCİDE TAÇ OTURUR','AT FIFTY SITS A CROWN'],['ÇENTİKLERİ SEN Mİ ATTIN','WAS IT YOU WHO KEPT COUNT']],
  [['SU ADINI BİLİYOR','THE WATER KNOWS YOUR NAME'],['İLAHİYİ BİTİRME','DO NOT FINISH THE HYMN'],['BOĞULAN SAYMAYI BIRAKMAZ','THE DROWNED KEEP COUNTING'],['O DUA HİÇ SUSMADI','THAT PRAYER NEVER STOPPED']],
  [['KÖK YUKARI BÜYÜR','THE ROOT GROWS UPWARD'],['BURADA GÖK DE GÖMÜLÜ','HERE EVEN THE SKY IS BURIED'],['GEYİK SENİ GÖRDÜ','THE STAG HAS SEEN YOU']],
  [['DEMİR HATIRLAR','IRON REMEMBERS'],['ÇEKİÇ HÂLÂ SICAK','THE HAMMER IS STILL WARM'],['ADIN ÖRSTE YAZILI','YOUR NAME IS ON THE ANVIL']],
  [['DİZ ÇÖKENLERİN DİZİ BU TAŞ','THIS STONE IS MADE OF KNEES'],['MÜHÜR İÇERİDEN VURULDU','THE SEAL WAS SET FROM WITHIN'],['YUKARISI DA BİR KUYU','ABOVE IS ALSO A WELL']]];
 const kat=f=>f<3?0:f<11?1:f<26?2:3,DOKU=[['duvar'],['tas1'],['tas2','iz2'],['tas3','iz3']];
 /* bir sonraki inişin dokusu çözülmüş bekler: kart açılınca duvar yarım gelmez */
 function hazirla(f){for(const a of DOKU[kat(f)].concat('zincir')){S.im=S.im||{};if(S.im[a])continue;const i=S.im[a]=new Image();i.src=ASSET_BASE+'ui/inis_'+a+'.webp';i.decode&&i.decode().catch(()=>{});}}
 function sozler(f,W,T){if(f<5)return;const L=SOZ[clamp(floorAct(f),0,SOZ.length-1)],w=S.e.querySelector('.ark810>i');for(let j=0;j<2;j++)for(let q=0;q<2;q++){const d=document.createElement('span'),m=L[(f*3+j)%L.length];d.textContent=T16(m[0],m[1]);d.style.top=Math.round(T*(.27+j*.5+q))+'px';w.appendChild(d);}}
 const RENK=['transparent','#1c34301f','#2b46201f','#5a160a2e','#3a1c462b'];
 function kur(k){const e=document.createElement('div');e.className='inis810';e.setAttribute('aria-hidden','true');
  e.innerHTML='<div class="oda810"><div class="du810 ark810"><i></i></div><div class="du810 sol810"><i></i></div><div class="du810 sag810"><i></i></div></div><div class="goz810"><i></i><i></i></div><div class="zin810"><i></i></div><div class="pus810"></div><div class="pus810"></div><div class="isi810"></div><div class="fen810"></div><div class="kaf810"><i></i><i></i><i></i><b></b><b></b></div><div class="ton810"></div><div class="yaz810"></div>';
  k.insertBefore(e,k.firstChild);S.e=e;}
 function ses(yuk){const c=AU.ctx;if(!c||!SET.sound||c.state!=='running')return;const o=AU.sfx10||AU.m;if(!o)return;
  try{const t=c.currentTime,v=c.createGain();v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(1,t+.35);v.connect(o);if(AU.rvg)v.connect(AU.rvg);S.v=v;
   const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.nb;s.loop=true;f.type='lowpass';f.frequency.setValueAtTime(yuk?120:190,t);f.frequency.linearRampToValueAtTime(yuk?230:95,t+6);g.gain.value=.34;s.connect(f);f.connect(g);g.connect(v);s.start(t);s.stop(t+16);
   /* zincirin tırnağı: düzenli ama eşit değil */
   for(let i=0,q=.15;q<14;i++){const b=c.createBufferSource(),h=c.createBiquadFilter(),m=c.createGain(),z=t+q;b.buffer=AU.nb;h.type='bandpass';h.frequency.value=(i%4===0?620:1500)+Math.random()*500;h.Q.value=7;m.gain.setValueAtTime(.0001,z);m.gain.exponentialRampToValueAtTime(i%4===0?.30:.13,z+.004);m.gain.exponentialRampToValueAtTime(.0001,z+.09);b.connect(h);h.connect(m);m.connect(v);b.start(z,Math.random());b.stop(z+.1);q+=.21+Math.random()*.035;}
  }catch(e){S.v=null;}}
 function sus(){const v=S.v;S.v=null;if(!v)return;try{const t=AU.ctx.currentTime;v.gain.cancelScheduledValues(t);v.gain.setTargetAtTime(.0001,t,.12);setTimeout(()=>{try{v.disconnect();}catch(e){}},900);}catch(e){}}
 /* kart kalkarken sert kesilmez: oyun hemen başlar, kart onun üstünde erir (tıklama almaz). İlk an tam örtülü: yeni katın ilk karelerindeki ışık oturması görünmez. */
 function topla(k){clearTimeout(S.erT);if(S.e)S.e.remove();S.e=null;k.classList.remove('v810','git810','gel810');}
 function erit(k){k.classList.remove('gel810');k.classList.add('git810');clearTimeout(S.erT);S.erT=setTimeout(()=>topla(k),640);}
 function bak(){const k=S.k,ac=!k.hidden;if(ac===S.ac)return;S.ac=ac;
  if(!ac){sus();const h=Z&&Z.floor||0;setTimeout(()=>hazirla(h+1),2500);erit(k);return;}
  topla(k);k.classList.add('gel810');
  const id=k.dataset.destination||'';hazirla(+(id.split('-')[1]||0)||Z&&Z.floor||1);if(k.dataset.start==='1')return;const yuk=id==='town',f=+(id.split('-')[1]||0),d=f||(yuk&&Z&&Z.floor)||1,z=kat(d);
  kur(k);k.classList.add('v810');S.n++;const G=Math.max(720,innerWidth*1.02),W=z?G*.8:G;S.e.style.setProperty('--w810',Math.round(W)+'px');S.e.style.setProperty('--t810',Math.round(W*2)+'px');S.e.style.setProperty('--g810',Math.round(G)+'px');S.e.style.setProperty('--p810',Math.round(G*.92)+'px');if(z)S.e.classList.add('tas810','k'+z+'_810');if(LOW)S.e.classList.add('sade810');
  /* Derine indikçe kafes biraz hızlanır. Hız bilerek düşük (~200 piksel/sn): 5 saniyelik turda taş derzleri aynı noktadan saniyede 6-8 kez geçiyor, hareket yerine pırpır görünüyordu. */
  S.e.style.setProperty('--s810',(z?13-2*clamp(d/80,0,1):15).toFixed(2)+'s');if(!yuk)sozler(d,W,Math.round(W*2));
  S.e.style.setProperty('--r810',RENK[f?Math.min(4,floorAct(f)):0]);S.e.classList.toggle('yuk810',yuk);S.e.classList.toggle('g810',!yuk&&f>1&&(f===2||f%3===0));ses(yuk);}
 const mo=new MutationObserver(()=>{const k=document.getElementById('kmWellLoad297');if(!k)return;mo.disconnect();S.k=k;new MutationObserver(bak).observe(k,{attributes:true,attributeFilter:['hidden','data-destination','data-start']});bak();});
 mo.observe(document.body,{childList:true});
 /* görseller ilk inişten önce hazır olsun */
 setTimeout(()=>{hazirla(1);if(P&&P.maxFloor)hazirla(P.maxFloor);},4000);
 return {S,off,bak};
})();
