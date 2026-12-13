/* 431 · Kadın sınıfların sesi. Cadı, Rahibe ve Dansçı hasar alınca, ölünce ve savaş naralarında
   ElevenLabs'in erkek kayıtlarını (el_hurt, el_die, el_warcry, el_rage) çalıyordu. Bu sınıflarda o kayıtların
   yerine özgün, dosyasız kadın sesi sentezlenir (260 efor sesiyle aynı yöntem: harmonik + formant + nefes).
   Erkek sınıflar ve düşman sesleri değişmez. Uzak oyuncuların çığlığı zaten yerelde çalınmaz. */
const KADIN431=(()=>{
 const female=new Set(['dansci','rahibe','cadi']);
 const sr=22050,tau=Math.PI*2;
 /* tür: 0 hasar (3 çeşit), 1 ölüm (2 çeşit), 2 nara (2 çeşit) */
 const SPEC=[[{f:372,d:.34},{f:348,d:.29},{f:398,d:.4}],[{f:384,d:1.05},{f:356,d:.92}],[{f:318,d:.46},{f:346,d:.4}]];
 function gen(kind,j){
  const s=SPEC[kind][j],dur=s.d,n=Math.ceil(sr*dur),a=new Float32Array(n);
  let phase=0,seed=911+kind*131+j*977,jit=0,nl=0,nb=0,peak=0,nh=1;const W=new Float32Array(17);
  for(let i=0;i<n;i++){
   const t=i/sr,u=t/dur;
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;const w=seed/2147483648-1;
   jit+=(w-jit)*.004;nl+=(w-nl)*.35;nb+=(nl-nb)*.08;
   let p,g,open,breath,rasp;
   if(kind===0){ // kısa acı çığlığı: "ah!" ani yükseliş, hızlı düşüş
    p=s.f*(1+.17*Math.exp(-Math.pow((u-.13)/.1,2))-.3*u);
    g=Math.min(1,t*140)*Math.pow(1-u,1.25);open=Math.min(1,u*6);breath=.2+.25*u;rasp=Math.max(0,1-u*3.5);
   }else if(kind===1){ // ölüm: uzun, titreyen, sönen "aaah"
    p=s.f*(1+.1*Math.exp(-Math.pow((u-.07)/.07,2))-.44*Math.pow(u,.8))*(1+.018*Math.sin(t*tau*5.5)*u);
    g=Math.min(1,t*45)*(u<.18?1:Math.pow(1-(u-.18)/.82,1.35));open=Math.min(1,u*5)*(1-.35*u);breath=.18+.55*u*u;rasp=.25*Math.max(0,1-u*2);
   }else{ // nara: "hah!" sıkı, parlak
    p=s.f*(1+.1*Math.sin(Math.PI*Math.min(1,u*1.6))-.18*u);
    g=Math.min(1,t*110)*(u<.35?1:Math.pow(1-(u-.35)/.65,1.1));open=Math.min(1,u*7);breath=.12+.2*u;rasp=.35*Math.max(0,1-u*2.5);
   }
   p*=1+.02*jit*8;
   phase+=tau*p/sr;if(phase>tau*64)phase-=tau*64;
   if(!(i&15)){ // formant ağırlıkları yavaş değişir: 16 örnekte bir hesapla
    const F1=640+300*open,F2=1250+230*open,F3=2850,F4=3900;nh=Math.min(16,6000/p|0);
    for(let h=1;h<=nh;h++){const hz=h*p,b1=(hz-F1)/115,b2=(hz-F2)/165,b3=(hz-F3)/240,b4=(hz-F4)/300;
     W[h]=(.42*Math.exp(-b1*b1)+.3*Math.exp(-b2*b2)+.12*Math.exp(-b3*b3)+.05*Math.exp(-b4*b4)+.025)/Math.pow(h,.55);}
   }
   const voice=Math.min(1,Math.max(0,(t-.012)*55)),c2=2*Math.cos(phase);
   let s0=0,s1=Math.sin(phase),v=W[1]*s1; // sin(h·faz) özyinelemesi, harmonik başına Math.sin yok
   for(let h=2;h<=nh;h++){const s2=c2*s1-s0;s0=s1;s1=s2;v+=W[h]*s2;}
   v*=1+.12*w*rasp;
   const air=(nl-nb)*(.55*(1-voice)+breath);
   a[i]=(v*voice+air)*g;peak=Math.max(peak,Math.abs(a[i]));
  }
  const k=.7/Math.max(.01,peak);for(let i=0;i<n;i++)a[i]*=k;
  return a;
 }
 let owner=null,bufs=new Map(),lastHurt=-Infinity,lastDie=-Infinity,lastCry=-Infinity,warm=0;
 function buf(c,kind,j){
  if(c!==owner){owner=c;bufs.clear();warm=0;}
  const id=kind*4+j;let b=bufs.get(id);
  if(!b){const d=gen(kind,j);b=c.createBuffer(1,d.length,sr);b.getChannelData(0).set(d);bufs.set(id,b);}
  return b;
 }
 function fem(){
  if(typeof P==='undefined'||!P)return false;const rg=P.rig,model=rg?.kg170||rg?.kgc;
  return model?female.has(P.cls):rg?.bd99?.fem??female.has(P.cls);
 }
 function play(kind,v){
  const c=AU.ctx;if(!c||c.state!=='running'||!AU.m||!audible10()||!(+SET.sfxVol>0))return;
  const now=c.currentTime;
  if(kind===0){if(now-lastHurt<.42)return;lastHurt=now;}
  else if(kind===1){if(now-lastDie<1.5)return;lastDie=now;}
  else{if(now-lastCry<.6)return;lastCry=now;}
  try{
   const s=c.createBufferSource(),g=c.createGain();
   s.buffer=buf(c,kind,Math.random()*SPEC[kind].length|0);s.playbackRate.value=.97+Math.random()*.06;
   g.gain.value=v*(VOL10.ok?1:clamp(+SET.sfxVol,0,1));
   s.connect(g);g.connect(AU.m);if(kind===1&&AU.rv)g.connect(AU.rv);
   s.onended=()=>{s.disconnect();g.disconnect();};s.start();
  }catch(_){}
 }
 /* erkek kayıt → kadın sesi. Hasar kaydı yalnız oyuncuya çalınır; ölüm kaydı düşman ölümünde de çalar, bu yüzden yalnız oyuncu ölüyken. */
 const _ps=playS;playS=function(k,v,rate){
  if((k==='el_hurt'||k==='el_die'||k==='el_warcry'||k==='el_rage')&&MODE==='play'&&fem()){
   if(k==='el_hurt'){play(0,Math.min(.7,v*.9));return true;}
   if(k==='el_die'){if(P.dead){play(1,Math.min(.8,v));return true;}}
   else{play(2,Math.min(.6,v*1.1));return true;}
  }
  return _ps.apply(this,arguments);
 };
 /* ilk çığlık takılmasın: kadın sınıfla oynarken sesleri boşta, her turda bir tane üret */
 setInterval(()=>{try{const c=AU.ctx;if(!c||MODE!=='play'||!fem())return;if(c!==owner){owner=c;bufs.clear();warm=0;}
  const L=[[0,0],[0,1],[0,2],[1,0],[1,1],[2,0],[2,1]];if(warm<L.length){buf(c,L[warm][0],L[warm][1]);warm++;}}catch(_){}},700);
 return {gen,fem,play,sr};
})();
