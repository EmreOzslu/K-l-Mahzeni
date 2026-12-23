/* 737 · V9-B27 · Mahzenin sesi.
   Yankı    Odanın boyuna göre üç yankı (koridor, oda, salon). Oda değişince yankı kısa bir kısılmanın altında değişir.
   Uzak ses Görünmeyen ya da uzaktaki GERÇEK düşmanlar arada ses verir; ses düşmanın durduğu yönden gelir (ekranın sağı sağ, yukarısı ön). Uydurma ses yok:
            düşman ölürse sesi de biter.
   Boğukluk Arada duvar varsa tiz kaybolur, ses kısılır; kapı açıklığından gelen ses dinleyiciye en yakın açık yoldan duyulur.
   Bütçe: aynı anda en çok 3 uzak ses (düşük kalitede 1), 0,45 sn'de bir seçim; konum ses başlarken bir kez, sonra 0,1 sn'de bir güncellenir. Kapatma: ?c737=0 */
const SES737=(()=>{const AK=acik710(737),S={v:[],son:null,t:0,ut:0,oda:'',z:null,sira:0,gec:new WeakMap(),ir:null,cv:null,gir:null,n:0};
 const AILE={kemik:['el_dc_bone','boneB','skullC','groanF'],et:['groanM','groanF','el_dc_creep','dCreep'],hayalet:['el_dc_ghost','whisp','el_wail','dGhost'],hayvan:['el_howl','bark','bark2','el_bgrowl'],dev:['el_bgrowl','el_stomp','dBig','oEff'],cin:['creepI','creepI2','evilL2','el_cackle'],insan:['chains','chainsC','creakR','effort']};
 const TIP={et:'zombie ghoul drowned bomber plague bloat leech necro horned whiteroot spore',cin:'fiend imp spider crawler siren eel serpent huntress bloodweave vortex',insan:'caster cultist inquis flagell chained bellpriest smelter',kemik:'archer knight rustknight helmskel bonebeast arbalist reaper glass',dev:'brute golem charger treant slag magmaw gargoyle wingarg',hayalet:'wraith shade dryad forgeghost choir angel frostlich',hayvan:'hound wolf gravedog stag lavahound shadowolf'};
 const AT={};for(const k in TIP)for(const x of TIP[k].split(' '))AT[x]=k;
 const aile=e=>AT[String(e.t).replace(/^v_/,'').replace(/\d+$/,'')]||(e.boss?'dev':'et');
 const canli=()=>AK&&AU.ctx&&AU.ctx.state==='running'&&SET.sound&&SET.sfxVol!==0&&MODE==='play'&&Z&&Z.kind==='dungeon'&&P&&!P.dead&&typeof SMP!=='undefined';
 function odaBul(x,z){const R1=Z.rooms||[];for(const r of R1)if(x>=r.x&&x<r.x+r.w&&z>=r.y&&z<r.y+r.h)return r;return null;}
 const sinif=r=>{if(!r)return'koridor';const a=r.w*r.h;return a>=150?'salon':a>=45?'oda':'koridor';};
 const IR={koridor:[.45,9,.2,5200],oda:[1.1,5,.3,4200],salon:[2.8,2.6,.46,3200]};/* süre, sönüm, düzey, tiz sınırı */
 /* her oda boyunun kendi yankı düğümü vardır: oda değişince tampon yeniden yüklenmez (yükleme ana işlemcide onlarca ms), yalnız giriş ona bağlanır */
 function tek(k){const c=AU.ctx;const[d,p,,fc]=IR[k],n=Math.floor(c.sampleRate*d),b=c.createBuffer(2,n,c.sampleRate),a=1-Math.exp(-6.283*fc/c.sampleRate);for(let h=0;h<2;h++){const y=b.getChannelData(h);let l=0,e=0;for(let i=0;i<n;i++){l+=a*((Math.random()*2-1)-l);y[i]=l*Math.exp(-p*i/c.sampleRate)*(i<60?i/60:1);e+=y[i]*y[i];}/* ilk yansımalar: duvar uzaklığı */for(const m of[.011,.017,.029]){const q=Math.floor(m*(d>2?3:d>1?1.6:1)*c.sampleRate)+h*31;if(q<n)y[q]+=.5;}const g=1/Math.sqrt(e+.5);for(let i=0;i<n;i++)y[i]*=g;}S.ir[k]=b;const v=c.createConvolver();v.normalize=false;v.connect(AU.sfx10||AU.m);v.buffer=b;S.cvs[k]=v;}
 function yeni(){const c=AU.ctx;if(S.c===c)return;if(S.gir){kapat();try{S.gir.disconnect();}catch(e){}for(const k in S.cvs)try{S.cvs[k].disconnect();}catch(e){}S.ge=0;}S.c=c;S.ir={};S.cvs={};S.cv=S.gir=null;}
 function kur(){yeni();for(const k in IR)if(!S.cvs[k])tek(k);if(!S.gir){S.gir=AU.ctx.createGain();S.gir.gain.value=.3;S.cv=S.cvs.oda;S.gir.connect(S.cv);S.oda='oda';}}
 /* hazırlık: turda en çok bir yankı. Menüde biter; dövüşe kalmaz */
 function hazir(){yeni();for(const k in IR)if(!S.cvs[k]){tek(k);return false;}if(!S.gir)kur();return true;}
 if(AK&&typeof setInterval==='function')setInterval(()=>{try{if(MODE!=='play'&&AU.ctx&&AU.ctx.state==='running'&&(S.c!==AU.ctx||!S.gir))hazir();}catch(e){}},300);
 function yanki(k){if(S.oda===k)return;S.oda=k;const c=AU.ctx,g=S.gir.gain,t=c.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.05);S.ge=t+.22;S.gk=k;if(AU.rvg)AU.rvg.gain.setTargetAtTime(k==='salon'?.42:k==='oda'?.28:.15,t,.3);}
 /* dinleyiciye göre yön: ekranın sağı +x, ekranın yukarısı −z (ön) */
 let kx=1,kz=0,ox=0,oz=-1;function yon(){camera.updateMatrixWorld();const m=camera.matrixWorld.elements;let a=m[0],b=m[2],l=Math.hypot(a,b)||1;kx=a/l;kz=b/l;ox=kz;oz=-kx;}
 const bagil=(x,z)=>{const dx=x-P.x,dz=z-P.z;return[dx*kx+dz*kz,-(dx*ox+dz*oz)];};
 /* duvar arkası: düz hat kapalıysa oyuncudan 8 yöne bakıp düşmanı gören en yakın açık noktadan duyulur (kapı ağzı) */
 function yol(e){if(losClear(P.x,P.z,e.x,e.z))return{x:e.x,z:e.z,k:0,d:dist(e.x,e.z,P.x,P.z)};let b=null;for(let r=3;r<=9;r+=3)for(let i=0;i<8;i++){const a=i*.7854,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;if(cellAt(Z,Math.floor(x),Math.floor(z))!==0||!losClear(P.x,P.z,x,z)||!losClear(x,z,e.x,e.z))continue;const d=r+dist(x,z,e.x,e.z);if(!b||d<b.d)b={x,z,d};}
  if(b)return{x:P.x+(b.x-P.x)*.6+(e.x-P.x)*.4,z:P.z+(b.z-P.z)*.6+(e.z-P.z)*.4,k:1,d:b.d};return{x:e.x,z:e.z,k:2,d:dist(e.x,e.z,P.x,P.z)*1.25};}
 const KES=[9000,1500,520],DUS=[1,.75,.5];
 function cal(e){const L=AILE[aile(e)].filter(k=>SMP[k]&&SMP[k].length);if(!L.length)return false;const k=L[S.sira++%L.length],b=SMP[k][(S.sira*7)%SMP[k].length];if(!b||b.duration>6)return false;const c=AU.ctx,y=yol(e);if(y.d>26)return false;
  const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),p=c.createPanner();s.buffer=b;s.playbackRate.value=(e.boss?.72:e.rar>=2?.85:1)*(.94+.12*((S.sira*37%10)/10));f.type='lowpass';f.frequency.value=KES[y.k];f.Q.value=.3;
  p.panningModel=LOW?'equalpower':'HRTF';p.distanceModel='linear';p.refDistance=1;p.maxDistance=1e4;p.rolloffFactor=0;/* düzeyi biz veririz: kulaklıkta da hoparlörde de aynı */
  const v={e,s,f,g,p,z:Z,bit:c.currentTime+Math.min(b.duration/s.playbackRate.value,3.2),k};s.connect(f);f.connect(g);g.connect(p);p.connect(AU.sfx10||AU.m);g.connect(S.gir);yer(v,y,1);const t=c.currentTime,son=v.bit;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v.dz,t+.03);g.gain.setValueAtTime(v.dz,Math.max(t+.04,son-.3));g.gain.linearRampToValueAtTime(0,son);
  s.start(t);s.stop(son+.02);s.onended=()=>bitir(v);S.v.push(v);S.gec.set(e,t+3.5+(S.sira%5)*.7);S.son={t:e.t,k,duvar:y.k,d:Math.round(y.d*10)/10,x:v.x,z:v.zz,oda:S.oda};S.n++;return true;}
 function yer(v,y,ilk){const q=bagil(y.x,y.z),l=Math.hypot(q[0],q[1])||1;v.x=q[0]/l;v.zz=q[1]/l;const t=AU.ctx.currentTime;if(v.p.positionX){if(ilk){v.p.positionX.value=v.x*2;v.p.positionY.value=0;v.p.positionZ.value=v.zz*2;}else{v.p.positionX.setTargetAtTime(v.x*2,t,.05);v.p.positionZ.setTargetAtTime(v.zz*2,t,.05);}}else v.p.setPosition(v.x*2,0,v.zz*2);v.dz=.85*DUS[y.k]*Math.pow(1-Math.min(1,y.d/28),1.4);if(!ilk)v.f.frequency.setTargetAtTime(KES[y.k],t,.08);}
 function bitir(v){if(v.done)return;v.done=true;v.s.onended=null;const i=S.v.indexOf(v);if(i>=0)S.v.splice(i,1);for(const n of [v.s,v.f,v.g,v.p])try{n.disconnect();}catch(e){}}
 function kapat(){for(const v of S.v.slice()){try{v.s.stop();}catch(e){}bitir(v);}}
 function adim(dt){if(!canli()){if(S.v.length)kapat();return;}if(!hazir())return;if(Z!==S.z){S.z=Z;kapat();S.t=2;}
  if(S.ge&&AU.ctx.currentTime>S.ge){S.gir.disconnect();S.cv=S.cvs[S.gk];S.gir.connect(S.cv);S.gir.gain.setTargetAtTime(IR[S.gk][2],AU.ctx.currentTime,.12);S.ge=0;}
  if((S.ut-=dt)<=0){S.ut=.1;yon();for(const v of S.v)if(v.e.dead||v.z!==Z){if(!v.dying){v.dying=true;try{v.g.gain.cancelScheduledValues(0);v.g.gain.setTargetAtTime(0,AU.ctx.currentTime,.04);v.s.stop(Math.min(v.bit+.02,AU.ctx.currentTime+.2));}catch(e){bitir(v);}}}else if(!v.dying)yer(v,yol(v.e));}
  if((S.t-=dt)>0)return;S.t=.45;yanki(sinif(odaBul(P.x,P.z)));if(S.v.length>=(LOW?1:3))return;
  let b=null,bs=1e9,yakin=0;const t=AU.ctx.currentTime;for(const e of Z.enemies){if(e.dead||e.ally||e.neutral||e.dummy||e.hp<=0)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<6&&e.aggro)yakin++;if(d>24||d<3.5||(S.gec.get(e)||0)>t)continue;const s=d+(e.aggro?6:0)-(e.boss?9:e.rar>=2?4:0);if(s<bs){bs=s;b=e;}}
  if(b&&yakin<4){cal(b);S.t=yakin?1.8:.7+(S.sira%4)*.35;}}
 if(AK)XTICK.push(dt=>{try{adim(dt);}catch(e){if(!S.h){S.h=1;console.warn('737',e);}}});
 return{S,adim,yol,yon,bagil,sinif,odaBul,cal,kapat,aile,IR,kur};})();
