/* 1112 · Görüntü tek elden: oyuncu 30 ya da 60 FPS seçer, görüntüyü oyun ayarlar.
   Merdiven  Tek basamak listesi (M): önce çözünürlük azıcık, sonra parlama, sonra zemin ve efekt. 0 = Ultra.
   Ölçüm     Yükleme kartının altında gerçek sahne çizilip bitmesi beklenir (754 çağırır). Hedefi payıyla tutan EN YÜKSEK basamak seçilir.
   Oyunda    Yarım saniyelik pencere: kare aralığı, geciken kare, işlemci ve ekran kartı süresi. Kart doluysa basamak iner; işlemci doluysa çözünürlüğe
             dokunulmaz, yalnız yük azalır; ikisi de boşsa (ekran sınırı, başka sekme) hiçbir şey bozulmaz. Pay kalınca geri çıkar.
   Kademe    Doku ve ışık kademesi (HIGH/MID/LOW) açılışta kurulur. Ölçüm iki hedef için de hangisinin uyduğunu yazar, 03_engine sonraki açılışta okur.
   Eski yöneticiler (69 · 31 · 64 · 138 · 474 · 486 · 594 · 674 · 706 · 995 · W2DR · ısı) burada emekli edilir; hiçbiri çözünürlüğe ya da hedefe yazmaz.
   Durum: __km1112() */
const KALITE1112=(()=>{
 /* [etki kademesi (FGOV.lv), yerel çözünürlüğün payı] ve ekran kartına göreli maliyeti */
 const M=[[0,1],[0,.87],[0,.76],[1,.87],[1,.76],[1,.67],[2,.67],[2,.58],[3,.58],[3,.5],[4,.43],[5,.36]],FX=[1,.8,.62,.5,.46,.42];
 const W=M.map(b=>FX[b[0]]*(.18+.82*b[1]*b[1])),SON=M.length-1,KAT={low:.68,mid:1,high:1.5},SIRA=['low','mid','high'];
 const S={i:0,y:0,kotu:0,iyi:0,tut:0,cik:0,bek:8000,dn:null,kare:0,son:0,agir:0,n:0,top:0,gec:0,ct:0,cpu:0,gpu:0,gpuAt:-1,gpuI:-1,gpuLv:-1,qAt:-1,qI:-1,qLv:-1,ort:0,fps:0,z:0,dusuk:0,sag:0,m:0,c:0,sure:0,log:[],q:null,ex:undefined,acik:0,bos:0};
 const D=KARE03.d,hedef=()=>SET.fps===30?30:60,H=()=>1000/(FGOV.hz||60);
 /* --- çözünürlük: yerel yoğunluk, bellek için bir tavan, basamağın payı. Yoğunluğu düşük ekranda pay yumuşar: orada her piksel görünür --- */
 function oran(i){const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight),d=devicePixelRatio||1;
  let n=TV10?Math.min(d,1280/w):Math.min(d,3,Math.sqrt((MOBILE?3.6e6:8.3e6)/(w*h)));if(renderSafe03)n=Math.min(n,1);
  const p=M[i==null?S.i:i][1];return n*(n<1.3?1-(1-p)*.6:p);}
 /* --- uygulama: tuval yalnız gerçekten değişince yeniden kurulur; birleştirici hiç sökülmez, sahne yeniden derlenmez --- */
 const olcu=new THREE.Vector2();
 function uygula(){try{
  S.y=Math.min(FX.length-1,Math.max(0,S.y));const lv=Math.max(M[S.i][0],S.y),pr=oran();FGOV.lv=lv;FGOV.base=pr;
  if(FGOV.comp&&!composer)composer=FGOV.comp;FGOV.comp=null;
  if(typeof TX12!=='undefined'&&TX12.qb!=null)TX12.q.value=Math.min(TX12.qb,[1,1,.5,0,0,0][lv]);
  if(typeof FX13!=='undefined'){if(FX13.max0==null)FX13.max0=FX13.max;FX13.max=lv>=3?Math.min(FX13.max0,35):FX13.max0;}
  let yeni=false;const c=composer;
  if(c){for(const p of c.passes)if(p.isUnrealBloom674||(p.isUnrealBloom674=!!THREE.UnrealBloomPass&&p instanceof THREE.UnrealBloomPass))p.enabled=lv<1;
   const A=c.renderTarget1,B=c.renderTarget2,s=lv<1&&renderer.capabilities.isWebGL2?4:0;
   if(A.samples!==s){A.samples=B.samples=s;A.dispose();B.dispose();}if(c.fx10)c.fx10.enabled=!s;
   yeni=Math.abs((c._pixelRatio||0)-pr)>.004;}
  renderer.getSize(olcu);
  if(yeni||Math.abs(renderer.getPixelRatio()-pr)>.004||olcu.x!==innerWidth||olcu.y!==innerHeight){
   oranHam03.call(renderer,pr);renderer.setSize(innerWidth,innerHeight,false);
   if(c){c.setPixelRatio&&c.setPixelRatio(pr);c.setSize(innerWidth,innerHeight);}
   const sc=renderer.domElement.height/(2*Math.tan(camera.fov*Math.PI/360));if(window.PA){PA.mat.uniforms.scale.value=sc;PN.mat.uniforms.scale.value=sc;}}
 }catch(e){S.hata=String(e);}}
 /* --- hedef: ekran yenilemesinin hedefi karşılayan en küçük böleni (144 → 72 / 36); çok yukarıda kalıyorsa hedefin kendisi --- */
 const hizSec=(ekran,t)=>{let r=t;for(let k=1;k<=16;k++){const h=ekran/k;if(h<t*.985)break;if(h<=t*1.4)r=h;}return Math.round(r*10)/10;};
 /* --- karar: saf işlev (testi tools/tests/kalite1112.cjs). o: now,H,a ort. kare,g geciken pay,c işlemci ms,k kart ms (0 = okunamıyor),tk kart altı ölçümden tahmini kart ms,sakin --- */
 function karar(s,o){
  const{now,H,a,g,c,k}=o,kk=k>0?k:o.tk||0;
  if(s.y>FX.length-1){s.y=FX.length-1;return 1;}
  if(now<s.tut)return 0;
  /* CPU yükünü bir basamak kıs: kare/işlemci kazancı yoksa geri al, gereksiz efekt kaybını kalıcılaştırma. */
  if(s.yD){const d=s.yD;s.yD=null;
   if(d.i===s.i&&s.y===d.y+1&&!(k>H*.75)){
    if(a>=d.a*.95&&c>=d.c*.95&&g>=d.g-.10){s.y=d.once;s.yBosa=(s.yBosa|0)+1;s.yBek=now+Math.min(300000,30000*Math.pow(4,s.yBosa-1));s.tut=now+1500;return 1;}
    s.yBosa=0;s.yBek=0;
   }}
  if(a>H*1.07||g>.14||k>H*.94&&g>.05){
   s.iyi=0;if(++s.kotu<(a>H*1.35?1:2))return 0;s.kotu=0;
   if(s.cik&&now-s.cik<20000){s.bek=Math.min(300000,s.bek*3);s.cik=0;s.on=null;}
   if(!o.sakin&&!s.on)s.on=[s.i,s.y];/* dövüşten önceki yer: bitince tek adımda dönülür */
   const isl=c>H*.8&&!(k>H*.75);
   if(!isl&&k>0&&k<H*.62)return 0;/* kart da işlemci de boş: sebep görüntü değil */
   if(isl||s.i>=SON){const y=Math.max(s.y,M[s.i][0]);if(y>=FX.length-1||isl&&now<(s.yBek||0))return 0;
    if(isl)s.yD={i:s.i,y,once:s.y,a,c,g};s.y=y+1;s.tut=now+2500;return 1;}
   if(!(k>0)){/* kart süresi okunamıyor (Safari, Firefox): üç iniş işe yaramadıysa geri al */
    if(!s.dn||now-s.dn.t>12000)s.dn={a,i:s.i,n:0,t:now};else if(++s.dn.n>=3&&a>s.dn.a*.95){s.i=s.dn.i;s.dn=null;s.bosa=(s.bosa|0)+1;s.tut=now+Math.min(900000,30000*Math.pow(4,s.bosa-1));return 1;}}
   const pay=H*.76/(k>0?Math.max(k,Math.min(a,H*2)*.5):a),en=Math.min(SON,s.i+(k>0?4:2));let j=s.i+1;while(j<en&&W[j]/W[s.i]>pay)j++;
   s.i=j;s.tut=now+1500;return 1;}
  s.kotu=0;if(!s.i&&!s.y){s.iyi=0;return 0;}
  /* geri çıkış: önce kısılan yük, sonra basamak; dövüşün ortasında tuval değişmez */
  const ust=j=>!(kk>0)||kk*W[j]/W[s.i]<H*.74,yuk=s.y>M[s.i][0],bol=c<H*.62&&g<.04&&a<H*1.035&&(yuk||ust(s.i-1));
  if(!bol||!o.sakin){s.iyi=0;return 0;}
  const don=s.on&&s.bek<=8000&&s.on[0]<=s.i&&ust(s.on[0]);
  if(!s.iyi)s.iyi=now;if(now-s.iyi<(don?2000:kk>0?3000*s.bek/8000:s.bek))return 0;
  s.iyi=0;s.cik=now;s.tut=now+1500;
  if(don){s.i=s.on[0];s.y=s.on[1];s.on=null;}
  else if(yuk)s.y=Math.max(M[s.i][0],s.y-2);
  else{let j=s.i-1;if(kk>0)while(j>0&&ust(j-1))j--;s.i=j;}
  if(s.y<=M[s.i][0])s.y=0;return 1;}
 /* --- hangi doku kademesi: ölçülen maliyetten iki hedef için --- */
 const butce=t=>1000/hizSec(HZ64.disp||60,t)*.68;
 /* işlemci payı bütçenin yarısından çok sayılmaz: işlemciden yavaş cihazda çözünürlük ve doku düşürmek yalnız görüntüyü bozar */
 const yuk=(m,c,i,j,B)=>Math.min(c,B*.5)+Math.max(.3,m-c)*W[j]/W[i];
 function kademe(ql,i,m,c,B){const g=Math.max(.3,m-c)/W[i]/KAT[ql];c=Math.min(c,B*.5);
  for(let n=2;n>0;n--){const t=SIRA[n],ust=n>SIRA.indexOf(ql);if(c+g*KAT[t]*W[ust?0:t==='high'?4:7]<=B*(ust?.88:1))return t;}return 'low';}
 function kademeYaz(){if(KARE03.oto||SET.q!=='auto'||TV10||renderSafe03)return;D.b=D.b||{};D.s=D.s||{};
  for(const t of[30,60]){let k=kademe(QL,S.olcI,S.m,S.c,butce(t)),n=SIRA.indexOf(k);const q=SIRA.indexOf(QL),u=D.b[t];
   if(D.tavan==='mid')n=Math.min(n,1);if(MOBILE&&+navigator.deviceMemory<=4)n=Math.min(n,1);if(u!=null)n=Math.min(n,u);n=Math.max(n,KARE03.alt|0);
   if(n<q){if((D.s[t]=(D.s[t]|0)+1)<2)continue;D.b[t]=n;}else D.s[t]=0;/* tek kötü ölçüm kademe düşürmez */
   D.t[t]=SIRA[n];}yaz();}
 function yaz(){if(KARE03.oto)return;D.r=D.r||{};if(S.m>0||S.sag>=40)D.r[hedef()]=S.i;/* yalnız ölçülmüş basamak öğrenilir */try{localStorage.setItem('km_kare1112',JSON.stringify(D));}catch(e){}}
 /* --- kart altı ölçüm --- */
 const px=new Uint8Array(4),kare=()=>new Promise(r=>requestAnimationFrame(r));
 function bekle(){const gl=renderer.getContext();renderer.setRenderTarget(null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);}
 function olcum(B){render();bekle();let t=performance.now();render();S.c=performance.now()-t;bekle();let m=performance.now()-t;
  if(m<70)for(let k=0;k<3;k++){t=performance.now();render();render();bekle();const v=(performance.now()-t)/2;m=k?Math.min(m,v):v;if(m<B*.9)break;}
  S.olcI=S.i;S.c=Math.min(S.c,m);S.log.push([S.i,+m.toFixed(1),+S.c.toFixed(1)]);return S.m=m;}
 async function olc(canli){
  if(/[?&]c995(kal)?=0\b/.test(location.search)||MODE!=='play'||GFX69.lost)return;
  const t0=performance.now(),B=butce(hedef()),dene=async i=>{S.i=i;S.y=0;uygula();await kare();return olcum(B);};S.log=[];FGOV.grace=Math.max(FGOV.grace||0,t0+3000);
  await dene(S.i);let alt=-1;const tah=j=>yuk(S.m,S.c,S.i,j,B);/* alt: hedefi tutamadığı görülen en iyi basamak */
  for(let n=0;n<6&&canli()&&performance.now()-t0<3000;n++){
   if(tah(S.i)>B){alt=S.i;if(S.i>=SON)break;let j=S.i+1;while(j<SON&&tah(j)>B)j++;await dene(j);if(tah(j)<=B)break;}
   else{let j=0;while(j<S.i&&(j<=alt||tah(j)>B*.88))j++;if(j>=S.i)break;const eski=S.i;await dene(j);if(tah(j)>B){await dene(eski);break;}}}
  S.sure=Math.round(performance.now()-t0);sifir(performance.now()+2500);kademeYaz();}
 function sifir(tut){S.kotu=S.iyi=S.n=S.top=S.gec=S.ct=S.dusuk=S.sag=0;S.dn=null;S.cik=0;S.bek=8000;S.bosa=0;S.on=null;S.yD=null;S.yBosa=S.yBek=0;gpuSil();S.qAt=-1;S.tut=tut||0;FGOV.ema=H();S.son=0;}
 /* --- kart süresi: altı karede bir, sonucu beklemeden. Başka ölçüm sürüyorsa karışmaz --- */
 /* Son ölçüm en çok 1,5 saniye yaşar; eski kalite/bağlamdaki sorgu yeni kademeyi düşüremez. */
 const GPU_TAZE=1500;
 const etki=s=>Math.max(M[s.i][0],s.y);
 const gpuTaze=(s,now)=>s.gpu>0&&s.gpuAt>=0&&now>=s.gpuAt&&now-s.gpuAt<=GPU_TAZE&&s.gpuI===s.i&&s.gpuLv===etki(s)?s.gpu:0;
 function gpuSil(){S.gpu=0;S.gpuAt=-1;S.gpuI=S.gpuLv=-1;AKICI706.S.gpu=0;}
 function sorBas(){const gl=renderer.getContext();if(gl.isContextLost()){gpuSil();return false;}if(S.ex===undefined){S.ex=null;try{if(gl.createQuery)S.ex=gl.getExtension('EXT_disjoint_timer_query_webgl2');}catch(e){}}
  const x=S.ex;if(!x){if(S.gpu||S.gpuAt>=0||AKICI706.S.gpu)gpuSil();return false;}
  const now=performance.now();if((S.gpu||S.gpuAt>=0||AKICI706.S.gpu)&&!gpuTaze(S,now))gpuSil();
  if(S.q){if(!gl.getQueryParameter(S.q,gl.QUERY_RESULT_AVAILABLE)){if(++S.bos>120){gl.deleteQuery(S.q);S.q=null;S.ex=null;gpuSil();}return false;}
   const v=gl.getQueryParameter(S.q,gl.QUERY_RESULT)/1e6,d=gl.getParameter(x.GPU_DISJOINT_EXT);gl.deleteQuery(S.q);S.q=null;
   if(!d&&v>.05&&v<400&&S.qAt>=0&&now>=S.qAt&&now-S.qAt<=GPU_TAZE&&S.qI===S.i&&S.qLv===etki(S)){
    S.gpu=S.gpu?S.gpu+(v-S.gpu)*.3:v;S.gpuAt=S.qAt;S.gpuI=S.i;S.gpuLv=etki(S);
   }else gpuSil();}
  if(S.kare%6||gl.getQuery(x.TIME_ELAPSED_EXT,gl.CURRENT_QUERY))return false;
  S.q=gl.createQuery();S.bos=0;S.qAt=now;S.qI=S.i;S.qLv=etki(S);gl.beginQuery(x.TIME_ELAPSED_EXT,S.q);return true;}
 const temiz=()=>{S.q=null;S.ex=undefined;S.bos=0;S.qAt=-1;gpuSil();};renderer.domElement.addEventListener('webglcontextlost',temiz);renderer.domElement.addEventListener('webglcontextrestored',temiz);
 {const _r=render;render=function(){S.kare++;AKICI706.S.ex=null;const a=sorBas();try{return _r.apply(this,arguments);}finally{if(a)try{const gl=renderer.getContext();if(!gl.isContextLost())gl.endQuery(S.ex.TIME_ELAPSED_EXT);}catch(e){}}};}
 const aktif=()=>(MODE==='play'||MODE==='ship176')&&!document.hidden&&!PANEL&&!GFX69.lost&&!GFX69.recover&&!wake10.native&&!(typeof LOADCARD297!=='undefined'&&LOADCARD297.paused?.());
 const sakin=()=>{if(MODE!=='play'||!Z||!Z.enemies||!P)return true;let n=0;for(const e of Z.enemies)if(!e.dead&&!e.ally&&e.aggro&&Math.abs(e.x-P.x)+Math.abs(e.z-P.z)<16&&(e.boss||++n>=4))return false;return true;};
 const O={now:0,H:0,a:0,g:0,c:0,k:0,tk:0,sakin:true};
 {const _l=loop;loop=function(now){const k=S.kare,t=performance.now(),r=_l.apply(this,arguments);if(S.kare!==k)kareSay(now,performance.now()-t);return r;};}
 function kareSay(now,c){const d=now-S.son,ilk=!S.son;S.son=now;const p=performance.now();
  if(ilk||!aktif()||p<FGOV.grace||FGOV.grace===Infinity){S.n=S.top=S.gec=S.ct=0;return;}
  if(d>400){if(++S.agir<3)return;}else S.agir=0;/* tek uzun kare yüklemedir, üst üste üçü yüktür */
  const h=H();S.n++;S.top+=d;S.ct+=c;if(d>h*1.5)S.gec++;if(S.top<500)return;
  const a=S.top/S.n;S.ort=a;S.fps=1000/a;S.cpu=S.ct/S.n;AKICI706.S.cpu=S.cpu;const gpu=gpuTaze(S,p);AKICI706.S.gpu=gpu;
  O.now=p;O.H=h;O.a=a;O.g=S.gec/S.n;O.c=S.cpu;O.k=gpu;O.tk=S.m>0?Math.max(.3,S.m-S.c)*W[S.i]/W[S.olcI]:0;O.sakin=sakin();S.n=S.top=S.gec=S.ct=0;
  const once=S.i,lv=etki(S);if(karar(S,O)){uygula();if(S.i!==once||etki(S)!==lv){gpuSil();S.qAt=-1;}}
  /* öğren: 20 sn düzgün akınca basamağı sakla; bir dakika boyunca en altlarda kalan kademe sonraki açılışta bir iner */
  if(a<h*1.05){if(++S.sag===40)yaz();}else S.sag=0;
  if(!KARE03.oto&&MODE==='play'&&S.i>=8&&SET.q==='auto'){if(++S.dusuk===120){const n=Math.max(KARE03.alt|0,SIRA.indexOf(QL)-1),t=hedef();D.b=D.b||{};D.b[t]=Math.min(D.b[t]??2,n);D.t[t]=SIRA[n];yaz();}}else if(S.i<6)S.dusuk=0;
 }
 /* --- eski yöneticiler emekli --- */
 FGOV.sahip=1;TH10.ref=Infinity;for(const k of['bat','bat14'])SET[k]=false;
 mode132=()=>'dengeli';lock138=()=>false;netOn31=()=>false;auto474=()=>false;deepEligible706=()=>false;deepAuto706=()=>true;deepTick706=()=>0;AKICI706.on=()=>false;AKICI706.taban=()=>0;
 on138=()=>!!composer&&FGOV.lv<2;/* keskinlik geçidi yalnız birleştiriciyle: telefonda doğrudan çizim */
 dprBase10=()=>oran();fgApply=uygula;renderer.setPixelRatio=function(){oranHam03.call(this,oran());};
 hzLadder64=()=>[hizSec(HZ64.disp||60,hedef())];hzDown64=()=>{};
 hzPick64=()=>{const h=hizSec(HZ64.disp||60,hedef());HZ64.r=0;HZ64.low=0;HZ64.tgt=h;if(FGOV.hz!==h){FGOV.hz=h;FGOV.next=0;FGOV.vr=0;FGOV.ema=1000/h;}};
 KAL995.olc=olc;
 /* --- başlangıç: öğrenilen basamak; yoksa kademeye göre (açılış sahnesi ölçümden önce oynar) --- */
 if(D.kart&&HZ64.gpu&&D.kart!==HZ64.gpu&&!KARE03.oto){D.kart=HZ64.gpu;D.t=KARE03.tahmin(HZ64.gpu);D.b={};D.s={};D.r={};D.tavan=null;yaz();}
 const bas=()=>{const r=D.r&&D.r[hedef()];return r>=0&&r<=SON?r|0:typeof FPS486!=='undefined'&&FPS486.weak?7:HIGH?0:MOBILE?5:LOW?4:1;};
 S.i=bas();hzPick64();uygula();
 /* çökme izi: en üst kademede 90 sn oynandıysa ya da sayfa düzgün kapandıysa silinir */
 if(!KARE03.oto){const sil=()=>{try{localStorage.removeItem('km_kare_dene');}catch(e){}};let sn=0;addEventListener('pagehide',sil);document.addEventListener('visibilitychange',()=>{if(document.hidden)sil();});const z=setInterval(()=>{if(MODE==='play'&&++sn>=9){sil();clearInterval(z);}},10000);}
 /* --- hedef değişince: hız hemen, görüntü eldeki ölçümden hesaplanıp hemen --- */
 function sec(v){v=v===30?30:60;if(SET.fps===v)return;yaz();SET.fps=v;saveSet();hzPick64();
  const B=butce(v);if(S.m>0){let j=0;while(j<SON&&yuk(S.m,S.c,S.olcI,j,B)>B)j++;S.i=j;}else S.i=bas();
  S.y=0;sifir(performance.now()+1500);uygula();yaz();}
 const ad=()=>{const n=S.i;return HIGH?(n<=2?0:n<=5?1:n<=7?2:3):MID?(n<=2?1:n<=7?2:3):3;};
 const adlar=[['Ultra','Ultra'],['Yüksek','High'],['Orta','Medium'],['Düşük','Low']],kalite=()=>T16(...adlar[ad()]);
 /* sonraki açılışta başka kademe kurulacaksa haber ver */
 const bekleyen=()=>{if(KARE03.oto||SET.q!=='auto'||renderSafe03||TV10||!D.t)return 0;const a=SIRA.indexOf(D.t[hedef()]),b=SIRA.indexOf(QL);return a<0?0:Math.sign(a-b);};
 function durum(){const f=S.fps?Math.round(S.fps):0,h=Math.round(FGOV.hz||60);let t=T16('Görüntü: ','Graphics: ')+kalite()+T16(' · bu cihaza göre seçildi',' · picked for this device');
  if(f)t+=' · '+T16('son ölçüm ','last measured ')+Math.min(f,h)+' FPS';
  if(hedef()===60&&S.i>=SON-1&&f&&f<52)t+='. '+T16('Bu cihaz 60’ı her yerde tutamıyor; 30 daha düzgün akar.','This device cannot hold 60 everywhere; 30 will run smoother.');return t;}
 /* --- ayar satırı --- */
 {const _sh=setHTML;setHTML=function(){const h=hedef(),b=(v,a)=>`<button type="button" class="kareSec1112" data-fps1112="${v}" aria-pressed="${h===v}"><b>${v} FPS</b><small>${a}</small></button>`,k=bekleyen();
  return _sh.apply(this,arguments)+`<div class="kare1112" role="group" aria-label="${T16('Kare hızı','Frame rate')}"><div class="kareSira1112">${b(30,T16('Görüntü önce gelir, pil az gider','Looks first, easier on battery'))}${b(60,T16('Akıcılık önce gelir','Smoothness first'))}</div><p data-durum1112>${durum()}</p>${k?`<div class="kareBek1112"><span>${k>0?T16('Cihazın daha iyi görüntüyü kaldırıyor.','Your device can handle better graphics.'):T16('Daha hafif dokular bu hızı daha rahat tutar.','Lighter textures will hold this rate better.')}</span><button type="button" class="btn sm" data-uygula1112="1"${NET.on?' disabled':''}>${T16('Yeniden aç ve uygula','Restart and apply')}</button></div>`:''}</div>`;};}
 document.addEventListener('click',e=>{const q=e.target.closest&&e.target.closest('[data-fps1112],[data-uygula1112]');if(!q)return;
  if(q.dataset.uygula1112){if(NET.on)return;try{if(MODE==='play')save();}catch(_){}location.reload();return;}
  sec(+q.dataset.fps1112);renderPanel();document.querySelector('#pBody [data-fps1112="'+hedef()+'"]')?.focus({preventScroll:true});});
 window.__km1112=()=>({hedef:hedef(),hiz:FGOV.hz,basamak:S.i,yuk:S.y,kademe:QL,kalite:adlar[ad()][0],oran:+renderer.getPixelRatio().toFixed(2),fps:+S.fps.toFixed(1),islemci:+S.cpu.toFixed(1),kart:+gpuTaze(S,performance.now()).toFixed(1),olcum:S.log,sure:S.sure,kayit:D,hata:S.hata||null});
 return{S,M,W,O,karar,kademe,hizSec,olc,uygula,sec,durum,kalite,oran,bekleyen};
})();
