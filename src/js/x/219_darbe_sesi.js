/* 219 · Teyitli temasta 8 silah ailesi × 3 ses yüzeyi.
   Özgün, küçük mono örnekler; zamanlama, hasar, fizik ve kamera değişmez. */
{
 const family={sword:'blade',axe:'blade',great:'blade',dagger:'blade',blades:'blade',
  mace:'blunt',hammer:'blunt',flail:'chain',spear:'pole',bow:'bow',xbow:'bolt',
  staff:'arcane',wand:'arcane',orb:'arcane',scepter:'arcane',scythe:'reaper'};
 // Gövde, üst harmonik, pürüz, kuyruk, küçük hoparlörde duyulan orta bant ve sönümü.
 const voice={blade:[155,1180,.26,.080,394,60],blunt:[92,430,.43,.105,233,40],chain:[123,1650,.32,.110,318,47],
  pole:[169,725,.30,.070,492,74],bow:[208,945,.29,.063,553,87],bolt:[129,880,.47,.079,337,65],
  bowWood:[184,792,.33,.064,474,88],bowFrost:[225,1280,.25,.071,622,83],bowMoon:[158,1035,.23,.085,421,65],
  arcane:[252,1385,.16,.150,630,41],reaper:[102,930,.40,.140,264,38]};
 function bowVoice244(n){return n==='Yel Sürgünü'?'bowWood':n==='Ayaz Dişi'?'bowFrost':n==='Kırık Ayın Yayı'?'bowMoon':'bow';}
 const stamps=new WeakMap(),orig=uCast,bank=new Map(),hz=22050,pi=Math.PI*2;
 let last=-Infinity,owner=null,active=0,pending=null;
 function shape219(c,f,k){
  const id=f+':'+k;if(bank.has(id))return bank.get(id);
  const v=voice[f],d=v[3]*(k===2?1.35:1),n=Math.ceil(hz*d),b=c.createBuffer(1,n,hz),a=b.getChannelData(0);
  let seed=2+v[0]*31+k*147,lp=0,peak=0;
  const attack=k===1?.74:k===2?.91:1,grit=v[2]*(k===1?1.36:1),tail=v[1]*(k===1?1.52:k===2?1.23:.79);
  // Tek tampon: kısa ilk temas, ardından yükselen orta gövde. Ayrı düğüm veya gecikmiş tetik yok.
  const bodyHz=pi*v[4]*(k===1?1.16:k===2?.88:1),weight=k===1?.26:k===2?.42:.34;
  for(let i=0;i<n;i++){
   const t=i/hz,h=t/d,e=Math.min(1,i/22)*Math.pow(1-h,2);
   seed=(Math.imul(1664525,seed)+1013904223)>>>0;
   const noise=(seed/2147483648-1),high=noise-lp;lp+=.13*(noise-lp);
   const bass=Math.sin(pi*v[0]*attack*(t-1.75*t*t))*Math.exp(-t*(k===2?20:32))*.59;
   const snap=Math.sin(pi*tail*t)*(.22+k*.055)*Math.exp(-t*(k===0?46:26));
   const rattle=f==='chain'?(.7+.3*Math.cos(pi*74*t)):1;
   const edge=high*grit*Math.exp(-t*87)*rattle+lp*.18*Math.exp(-t*34);
   const after=f==='arcane'||f==='reaper'?Math.sin(pi*tail*.53*t)*.13*Math.exp(-t*18):
    f==='bowMoon'?Math.sin(pi*tail*.62*t)*.12*Math.exp(-t*29)*Math.min(1,t*170):0;
   const touch=(high*.46+Math.sin(pi*tail*1.94*t)*.20)*Math.max(0,1-t*285);
   const body=weight*Math.sin(bodyHz*t*(1.08-1.6*t))*Math.min(1,t*210)*Math.exp(-v[5]*t);
   a[i]=(bass+snap+edge+after+touch+body)*e*.75;peak=Math.max(peak,Math.abs(a[i]));
  }
  if(peak>.78)for(let i=0;i<n;i++)a[i]*=.78/peak;
  bank.set(id,b);return b;
 }
 function fit219(e,s,q,o){
  if(s.sk.a==='proj'){
   if(o.kb!==3)return false;
   for(let i=PROJ.length-1;i>=0;i--){const p=PROJ[i];
    if(p.s===s&&p.own==='p'&&p.hit.has(e)&&o.fx===p.x-p.vx&&o.fz===p.z-p.vz)return true;
   }
   return false;
  }
  if(P.actStamp!==q.stamp||P.pend||P.roll>0||s.sk!==P.actSk||o.fx!==P.x||o.fz!==P.z)return false;
  return typeof o.noLuck==='boolean'&&o.kb===(s.sk.a==='line'?5:s.sk.a==='cone'?3:s.combo===2?7:3.5);
 }
 uCast=function(s){
  const res=orig.apply(this,arguments);pending=null;
  if(MODE==='play'&&P?.actSk===s?.sk&&s&&['arc','line','cone','proj'].includes(s.sk.a)){
   const m=P.rig?.wm10||P.eq?.weapon?.m,g=m==='bow'?bowVoice244(P.eq?.weapon?.base):family[m];
   if(g){
    pending={g,p:P,z:Z,stamp:P.actStamp,w:P.eq?.weapon,cls:P.cls,step:0,
     rate:m==='blades'||m==='dagger'?1.095:m==='great'?.925:1};
    stamps.set(s,pending);
   }
  }
  return res;
 };
 // uCast sırasında kombo henüz belli değil; uçuşta sıradaki atış bu vurguyu değiştiremez.
 ON.add('skill',slot=>{
  const q=pending;pending=null;
  if(slot===0&&q&&q.p===P&&q.stamp===P.actStamp&&P.act!=='rollstrike')
   q.step=P.actSk.a==='proj'?P.pc:P.act?.startsWith('c17_')?CH17.i:0;
 },0,'darbe219');
 ON.add('hit',(e,s,dmg,crit,o)=>{
  const c=AU.ctx,q=stamps.get(s);
  if(!q||!e||!o||s.cosm||!(dmg>0)||MODE!=='play'||q.p!==P||q.z!==Z||q.cls!==P.cls||P.dead||P.eq?.weapon!==q.w||!fit219(e,s,q,o))return;
  stamps.delete(s); // Çoklu hedef / sekme: kullanım başına bir ağırlık vurgusu.
  if(cue262.handled(s)||!audible10()||!SET.impact||SET.sfxVol===0||!c||c.state!=='running'||!AU.m)return;
  if(owner!==c){owner=c;bank.clear();last=-Infinity;active=0;}
  const now=c.currentTime;if(now-last<.066||active>=3)return;
  const k=crit||e.dead?2:e.boss||e.rar>=2||(e.res?.phys||0)>=18?1:0;
  const source=c.createBufferSource(),g=c.createGain();
  const step=s.combo??(s.big?2:q.step);
  source.buffer=shape219(c,q.g,k);
  // Dönüş kısa ve çevik, bitiriş daha kalın; mobilde de tek kaynak ve aynı tepe sınırı.
  if(source.playbackRate)source.playbackRate.value=q.rate*(step>=2?.91:step===1?1.06:1);
  g.gain.value=Math.min(.65,(k===2?.61:k===1?.51:.45)*SET.impact*(step>=2?1.13:step===1?.94:1));
  source.connect(g);g.connect(AU.m);last=now;active++;
  source.onended=()=>{if(owner===c)active=Math.max(0,active-1);source.disconnect();g.disconnect();};
  source.start();
 },-3,'darbe219');
}
