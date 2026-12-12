/* 219 · Teyitli temasta 8 silah ailesi × 3 ses yüzeyi.
   Özgün, küçük mono örnekler; zamanlama, hasar, fizik ve kamera değişmez. */
{
 const family={sword:'blade',axe:'blade',great:'blade',dagger:'blade',blades:'blade',
  mace:'blunt',hammer:'blunt',flail:'chain',spear:'pole',bow:'bow',xbow:'bolt',
  staff:'arcane',wand:'arcane',orb:'arcane',scepter:'arcane',scythe:'reaper'};
 // Gövde frekansı, üst harmonik, vurma tınısı, kısa kuyruk.
 const voice={blade:[155,1180,.26,.080],blunt:[92,430,.43,.105],chain:[123,1650,.32,.110],
  pole:[169,725,.30,.070],bow:[208,945,.29,.063],bolt:[129,880,.47,.079],
  arcane:[252,1385,.16,.150],reaper:[102,930,.40,.140]};
 const stamps=new WeakMap(),orig=uCast,bank=new Map(),hz=22050,pi=Math.PI*2;
 let last=-Infinity,owner=null,active=0;
 function shape219(c,f,k){
  const id=f+':'+k;if(bank.has(id))return bank.get(id);
  const v=voice[f],d=v[3]*(k===2?1.35:1),n=Math.ceil(hz*d),b=c.createBuffer(1,n,hz),a=b.getChannelData(0);
  let seed=2+v[0]*31+k*147,lp=0,peak=0;
  const attack=k===1?.74:k===2?.91:1,grit=v[2]*(k===1?1.36:1),tail=v[1]*(k===1?1.52:k===2?1.23:.79);
  for(let i=0;i<n;i++){
   const t=i/hz,h=t/d,e=Math.min(1,i/22)*Math.pow(1-h,2);
   seed=(Math.imul(1664525,seed)+1013904223)>>>0;
   const noise=(seed/2147483648-1),high=noise-lp;lp+=.13*(noise-lp);
   const bass=Math.sin(pi*v[0]*attack*(t-1.75*t*t))*Math.exp(-t*(k===2?20:32))*.59;
   const snap=Math.sin(pi*tail*t)*(.22+k*.055)*Math.exp(-t*(k===0?46:26));
   const rattle=f==='chain'?(.7+.3*Math.cos(pi*74*t)):1;
   const edge=high*grit*Math.exp(-t*87)*rattle+lp*.18*Math.exp(-t*34);
   const after=f==='arcane'||f==='reaper'?Math.sin(pi*tail*.53*t)*.13*Math.exp(-t*18):0;
   a[i]=(bass+snap+edge+after)*e*.75;peak=Math.max(peak,Math.abs(a[i]));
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
  const res=orig.apply(this,arguments);
  if(MODE==='play'&&P?.actSk===s?.sk&&s&&['arc','line','cone','proj'].includes(s.sk.a)){
   const g=family[P.rig?.wm10||P.eq?.weapon?.m];
   if(g)stamps.set(s,{g,p:P,z:Z,stamp:P.actStamp,w:P.eq?.weapon});
  }
  return res;
 };
 ON.add('hit',(e,s,dmg,crit,o)=>{
  const c=AU.ctx,q=stamps.get(s);
  if(!q||!e||!o||!(dmg>0)||MODE!=='play'||q.p!==P||q.z!==Z||P.dead||P.eq?.weapon!==q.w||!fit219(e,s,q,o))return;
  stamps.delete(s); // Çoklu hedef / sekme: kullanım başına bir ağırlık vurgusu.
  if(!SET.sound||!SET.impact||SET.sfxVol===0||!c||c.state!=='running'||!AU.m)return;
  if(owner!==c){owner=c;bank.clear();last=-Infinity;active=0;}
  const now=c.currentTime;if(now-last<.066||active>=3)return;
  const k=crit||e.dead?2:e.boss||e.rar>=2||(e.res?.phys||0)>=18?1:0;
  const source=c.createBufferSource(),g=c.createGain();
  source.buffer=shape219(c,q.g,k);g.gain.value=Math.min(.65,(k===2?.61:k===1?.51:.45)*SET.impact);
  source.connect(g);g.connect(AU.m);last=now;active++;
  source.onended=()=>{if(owner===c)active=Math.max(0,active-1);source.disconnect();g.disconnect();};
  source.start();
 },-3,'darbe219');
}
