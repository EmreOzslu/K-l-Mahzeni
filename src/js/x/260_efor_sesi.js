/* 260 · Özgün, kısa itiş nefesleri. Karakter gövdesine uygun ses;
   isabet sesi ve saldırı sesi ayrı olaylar. Her örnek bir kez üretilir. */
const EFFORT276=(()=>{
 const female=new Set(['dansci','rahibe','cadi']);
 const prim={sovalye:'s_yarma',bekci:'z_savur',dansci:'y_kesik',rahibe:'m_durtus',rahip:'r_kesik',
  avci:'a_hizli',arbalet:'b_atis',cadi:'c_kivilcim'};
 const sr=22050,tau=Math.PI*2,clips=new Map();
 let owner=null,num=0,last=-Infinity;
 function synth(c,f,j){
  const id=(f?4:0)+j;if(clips.has(id))return clips.get(id);
  const dur=[.155,.196,.231][j],n=Math.ceil(sr*dur),b=c.createBuffer(1,n,sr),a=b.getChannelData(0);
  const f0=(f?229:133)+[13,-10,-18][j];let phase=0,seed=483+id*401,noiseLow=0,peak=0;
  for(let i=0;i<n;i++){
   const t=i/sr,u=t/dur,g=Math.min(1,t*130)*Math.pow(1-u,1.55);
   const open=Math.min(1,u*4.5)*(1-.28*u),pitch=f0*(.97+.13*Math.sin(Math.PI*u)-.24*u)+1.7*Math.sin(t*79);
   phase+=tau*pitch/sr;seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const white=seed/2147483648-1;noiseLow+=(white-noiseLow)*.19;
   const F1=(f?410:320)+480*open,F2=(f?1120:910)+208*open,F3=f?2820:2460;
   const vocal=Math.min(1,Math.max(0,(t-.019)*42));let v=0;
   for(let h=1;h<=21;h++){
    const hz=h*pitch,a1=(hz-F1)/(f?143:126),a2=(hz-F2)/190,a3=(hz-F3)/251;
    const formant=.36*Math.exp(-a1*a1)+.24*Math.exp(-a2*a2)+.077*Math.exp(-a3*a3);
    v+=Math.sin(h*phase+(.037*h*h))*((h<=2?.21/h:0)+formant/Math.pow(h,.44));
   }
   const breath=(noiseLow*.49+(white-noiseLow)*.15)*(.54*(1-vocal)+.13+.19*u);
   a[i]=(v*vocal+breath)*g;peak=Math.max(peak,Math.abs(a[i]));
  }
  const k=.62/Math.max(.01,peak);for(let i=0;i<n;i++)a[i]*=k;
  clips.set(id,b);return b;
 }
 function play(f,j,stamp,p,z){
  const c=AU.ctx;
  if(P!==p||Z!==z||MODE!=='play'||p.actStamp!==stamp||p.dead||p.hurt>.32||p.roll>0||!p.act||
     !audible10()||!(+SET.sfxVol>0)||!c||c.state!=='running'||!AU.m)return;
  if(c!==owner){owner=c;clips.clear();num=0;last=-Infinity;}
  if(num>=2||c.currentTime-last<(j===2?.26:.48))return;
  try{
   const a=c.createBufferSource(),g=c.createGain();a.buffer=synth(c,f,j);
   g.gain.value=(j===2?.37:j===1?.27:.21)*(VOL10.ok?1:clamp(+SET.sfxVol,0,1));
   a.connect(g);g.connect(AU.m);a.onended=()=>{if(c===owner)num=Math.max(0,num-1);a.disconnect();g.disconnect();};
   a.start();num++;last=c.currentTime;
  }catch(_){}
 }
 return {
  /* yükleme kartında: sınıfın üç nefesi önceden üretilir (dövüşte 8 ms'lik takılmaydı) */
  hazir(j){const c=AU.ctx;if(!c||!P)return;if(c!==owner){owner=c;clips.clear();num=0;last=-Infinity;}const rg=P.rig,model=rg?.kg170||rg?.kgc;synth(c,model?female.has(P.cls):rg?.bd99?.fem??female.has(P.cls),j);},
  accept(s,idx){
   if(MODE!=='play'||Z?.kind!=='dungeon'||NET.cosm||P.dead||P.act==='rollstrike'||
    (!s.atk&&!s.sk.tags?.includes('spell'))||!['arc','line','circle','ground','cone','leap','proj','chain'].includes(s.sk.a))return;
   const base=idx===0,step=s.combo??(P.cls==='rahibe'?cue262.stage(P):s.sk.a==='proj'?P.pc:0)??0;
   if(base&&prim[P.cls]===s.key&&step===1)return; // sustain space between successive blows
   const rank=step>=2||!base&&!s.sk.tags?.includes('projectile')?2:step===1?1:0;
   const p=P,z=Z,stamp=p.actStamp,rg=p.rig;
   // The visible GLB has an authored body; the procedural fallback uses its own anatomy.
   const model=rg?.kg170||rg?.kgc, fem=model?female.has(p.cls):rg?.bd99?.fem??female.has(p.cls);
   const delay=Math.max(.012,Math.min(.18,(p.actContact07||.15)-.076));
   after(delay,()=>play(fem,rank,stamp,p,z));
  }
 };
})();
