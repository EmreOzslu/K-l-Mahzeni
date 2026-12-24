/* 995 · Kalibrasyon: oyun cihazı yükleme kartının altında ölçer, soru sormaz.
   Gerçek sahne kartın arkasında arka arkaya çizilir, ekran kartının işi bitirmesi beklenir (readPixels) ve kare maliyeti bulunur. Yukarıdan aşağıya
   merdivende 60 FPS'i payıyla tutan İLK basamak seçilir: görüntü mümkün olan en yüksekte başlar, oyunun içinde kademe kademe düşerken takılmaz.
   En alt basamak da 60'a yetmiyorsa hedef 45'e sabitlenir (ekran 90/144 Hz ise tam böleni) ve aynı merdivende 45'i tutan en yüksek basamak seçilir.
   Sonuç cihaz + çözünürlük başına saklanır; sonraki kartta oradan başlar, bol pay varsa bir basamak çıkmayı dener. Kapatma: ?c995kal=0 (yalnız kalibrasyon), ?c995=0 (eski ortak anahtar) · durum: __km995() */
const KAL995=(()=>{
 const off=/[?&]c995=0\b/.test(location.search)||new URLSearchParams(location.search).get('c995kal')==='0'||typeof AKICI706==='undefined'||typeof HZ64==='undefined';
 const KEY='km_kal995',S={hz:60,i:-1,m:0,c:0,log:[],n:0,ms:0,yt:0,ay:0};
 const B60=11.8,B45=17;/* ms: durağan sahnenin payı; gerisi dövüş efektleri ve oyun mantığı içindir */
 const oto=()=>(SET.hz64||'oto')==='oto'&&!SET.bat&&!SET.bat14;
 const acik=()=>!off&&AKICI706.on()&&!SET.bat&&!SET.bat14&&!renderSafe03;
 const anahtar=()=>['1',String(HZ64.gpu||'').slice(0,70),Math.round(innerWidth*innerHeight/2e4),(devicePixelRatio||1).toFixed(1),HIGH?3:MID?2:1].join('|');
 const oku=()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||'null');return o&&o.k===anahtar()?o:null;}catch(e){return null;}};
 const yaz=()=>{try{localStorage.setItem(KEY,JSON.stringify({k:anahtar(),i:S.i,hz:S.hz}));}catch(e){}};
 /* basamaklar: [etki kademesi (69), çözünürlük payı 0..1 (706'nın tabanı ile 1 arası), taban bir kademe daha iner mi] */
 const M=[[0,1,0],[0,.5,0],[1,1,0],[1,.5,0],[1,0,0],[2,.5,0],[2,0,0],[3,0,0],[5,0,0],[5,0,1]];
 /* 31'in kapısı ilk kademe düşüşünü yutup yerine çözünürlük tavanını indirir; ölçümde basamak aynen yazılmalı (138'in yaptığı gibi tavan bir an gizlenir) */
 const kademe=v=>{const c=NET31.cap;NET31.cap=NET31.min;try{FGOV.lv=v;}finally{NET31.cap=c;}};
 function uygula(i){const n=performance.now();/* ölçüm sürerken öteki yöneticiler basamağa karışmaz */FGOV.grace=Math.max(FGOV.grace||0,n+3000);FGOV.lockUp=Math.max(FGOV.lockUp||0,n+6000);FGOV.good=FGOV.bad=0;const b=M[i],A=AKICI706.S,z=b[2]?1:0;if(FGOV.lv!==b[0]||(A.zor|0)!==z){kademe(b[0]);A.zor=z;fgApply();}const a=AKICI706.alt();A.s=A.h=a+(1-a)*b[1];A.uyku=0;A.dene=0;A.iyi=0;A.bek=8000;}
 const px=new Uint8Array(4);
 function bekle(){const gl=renderer.getContext();renderer.setRenderTarget(null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);}
 function olcum(){render();bekle();let t=performance.now();render();const c=performance.now()-t;bekle();let m=performance.now()-t;if(m<70){t=performance.now();render();render();render();bekle();m=(performance.now()-t)/3;/* arka planda inen dosyanın gürültüsü sayılmasın */for(let k=0;k<2&&m>B60*.94&&m<40;k++){t=performance.now();render();render();render();bekle();m=Math.min(m,(performance.now()-t)/3);}}S.log.push([S.i,+m.toFixed(1),+c.toFixed(1)]);S.c=c;return S.m=m;}
 const kare=()=>new Promise(r=>requestAnimationFrame(r));
 async function olc(canli){
  if(!acik()||MODE!=='play'||GFX69.lost)return;const t0=performance.now(),dolu=()=>performance.now()-t0>3200;S.log=[];S.n++;
  const son=M.length-1,k=oku(),dene=async i=>{S.i=i;uygula(i);await kare();if(FGOV.lv!==M[i][0])uygula(i);return olcum();};
  let i=S.i>=0?S.i:k?Math.min(son,k.i):0,m=await dene(i),i45=m<=B45?i:-1;
  if(m<=B60){/* pay bolsa yukarı */while(i>0&&m<B60*.62&&canli()&&!dolu()){const y=await dene(i-1);if(y>B60*.94){await dene(i);break;}i--;m=y;}S.hz=60;}
  else{if(m>140&&i<5)i=m>260?son-1:4;/* çok ağır: ara basamaklarla vakit kaybetme */
   while(m>B60&&i<son&&canli()){if(dolu()){i=son-1;}m=await dene(++i);if(i45<0&&m<=B45)i45=i;}
   if(m<=B60)S.hz=60;else{S.hz=45;if(i45>=0&&i45!==i){i=i45;await dene(i);}}}
  S.i=i;S.ms=Math.round(performance.now()-t0);sabitle();yaz();
 }
 /* yüksek yenilemeli ekranda (90/120/144 Hz) hedef de ölçümden seçilir; oyunda deneyip düşmek yerine baştan tutacağı hızda başlar */
 function sabitle(){const n=performance.now();if(oto()&&S.hz===60&&HZ64.disp>65&&S.m>0){const L=hzLadder64();let r=0;while(r<L.length&&S.m>1000/L[r]*.72)r++;if(r!==HZ64.r){HZ64.r=r;HZ64.tgt=0;}HZ64.fall=2;}
  hzPick64();FGOV.ema=1000/(FGOV.hz||60);FGOV.bad=FGOV.good=0;FGOV.lockUp=n+20000;FGOV.need=Math.max(FGOV.need,45);if(typeof T63!=='undefined')T63.bad=T63.good=0;AKICI706.S.ema=0;}
 const yavas=()=>{for(let k=1;k<6;k++){const t=HZ64.disp/k;if(t>=43&&t<=50)return Math.round(t*10)/10;}return 45;};
 if(!off){
  const h0=hzPick64;hzPick64=function(){const r=h0.apply(this,arguments);if(S.hz===45&&oto()&&acik()){FGOV.hz=yavas();FGOV.next=0;}return r;};
  if(typeof T63!=='undefined'&&T63.tik){const t0=T63.tik,b0=T63.taban;T63.taban=()=>FGOV.hz<59?58.5:b0();T63.tik=function(n,f){return t0.call(this,n,FGOV.hz<59?f*60/FGOV.hz:f);};}
  const k=oku();if(k){S.i=clamp(k.i|0,0,M.length-1);S.hz=k.hz===45?45:60;}
  /* oyunda: her şey kısıldığı hâlde 6 sn boyunca 52'nin altındaysa titremek yerine 45'e sabitle; 45'te bolca pay kalırsa 60'a dön */
  setInterval(()=>{if(!acik()||!oto()||MODE!=='play'||document.hidden||PANEL||GFX69.lost)return;const n=performance.now(),A=AKICI706.S;if(n<FGOV.grace){S.ay=S.yt=0;return;}
   if(S.hz!==45){S.ay=FGOV.ema>19.2&&(FGOV.lv>=3||AKICI706.islemci())?S.ay+1:0;if(S.ay>=12){/* 60'a yeni dönmüşken yine düştüyse bekleme uzar */S.bk=S.cik&&n-S.cik<60000?Math.min(240000,(S.bk||15000)*3):15000;S.hz=45;S.ay=0;S.don=n;hzPick64();FGOV.ema=1000/FGOV.hz;yaz();}}
   else{const y=Math.max(A.cpu,A.gpu);S.yt=y>0&&y<10&&FGOV.ema<1000/FGOV.hz*1.06?S.yt+1:0;if(S.yt>=(typeof SAGLIK1015!=='undefined'&&SAGLIK1015.cabuk(n)?10:60)&&n-(S.don||0)>(S.don?S.bk||15000:60000)){S.hz=60;S.yt=0;S.cik=n;hzPick64();FGOV.ema=16.7;yaz();}}},500);
 }
 window.__km995=()=>({basamak:S.i,hedef:FGOV.hz,ms:+S.m.toFixed(1),betik:+S.c.toFixed(1),sure:S.ms,olcum:S.log,kademe:FGOV.lv,olcek:+AKICI706.S.s.toFixed(2),oran:+renderer.getPixelRatio().toFixed(2)});
 return{S,M,olc,uygula,acik,off};
})();
