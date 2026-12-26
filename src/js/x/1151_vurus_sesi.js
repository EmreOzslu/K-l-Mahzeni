/* 1151 · Gerçekçi vuruş sesleri (Emre, 26 Ara 2026: "aşırı değiştirme, ekleme yap, güçlü olsun, oyuncak olmasın; yeni kesme biçme çarpma sesleri, baya gerçekçi").
   Eski sesler aynen çalar; üstüne vuruşun cinsine göre TEK gerçek kayıt biner: kesme, biçme, saplama, künt çarpma, gürz, çelik, kemik, taş, kopma, öldürme,
   gövdenin yere yığılması, ağır savuruş, yenen darbe, ateş, buz, yıldırım. Kayıtlar: assets/vurus1151 (tools/ses1151.py, hepsi CC0).
   Oyun kuralına dokunmaz. Kapatma: SET.ses1151=false ya da ?c1151=0. Parçalanma (SET.gore437) 0 iken kopma sesi yok. */
const SES1151=(()=>{
 const N={kes:4,bic:3,sapla:3,carp:3,ez:3,celik:4,kemik:3,tas:3,kop:3,oldur:3,dus:3,savur:3,yedin:3,ates:3,buz:3,simsek:3};
 const GUC={kes:.46,bic:.56,sapla:.48,carp:.5,ez:.62,celik:.5,kemik:.5,tas:.54,kop:.66,oldur:.66,dus:.34,savur:.2,yedin:.5,ates:.5,buz:.52,simsek:.5};
 /* öncelik: kalabalıkta düşük olan yer bulamazsa çalmaz */
 const ONEM={kop:3,oldur:3,yedin:3,ez:2,bic:2,savur:0,dus:0},ARA={savur:.12,dus:.38,kop:.16,oldur:.16,yedin:.22},EN=LOW?3:6,ad=k=>'v1151'+k;
 const acik=typeof acik710==='function'?acik710(1151):true,S={n:0,yut:0,hata:0,err:null,sayi:{},son:null},son={},once={},BAS=new WeakMap(),vur=new WeakSet(),sav=new WeakSet();
 if(acik)for(const k in N)SMPB64[ad(k)]=Array.from({length:LOW?2:N[k]},(_,i)=>`@assets/vurus1151/${k}${i+1}.mp3`);
 const on=()=>acik&&SET.ses1151!==false;
 const canli=()=>on()&&AU.ctx&&AU.ctx.state==='running'&&AU.m&&SET.sound&&+SET.sfxVol>0&&+SET.impact>0&&audible10()&&MODE==='play'&&!!P&&!NET.cosm&&(Z?.kind==='dungeon'||Z?.kind==='map');
 const hazir=k=>!!(typeof SMP!=='undefined'&&SMP[ad(k)]&&SMP[ad(k)].some(Boolean));
 /* mp3 çözücünün baştaki sessizliği: temas anı kaymasın */
 function basla(b){let o=BAS.get(b);if(o===undefined){const d=b.getChannelData(0),n=Math.min(d.length,b.sampleRate*.09|0);let m=0,i=0;for(let j=0;j<n;j++)m=Math.max(m,Math.abs(d[j]));m*=.1;while(i<n&&Math.abs(d[i])<m)i++;o=i<n?Math.max(0,i/b.sampleRate-.0015):0;BAS.set(b,o);}return o;}
 /* Ayrı vuruş yolu: ana sıkıştırıcı üst üste binen sesleri tek seviyeye bastırıp yeni kaydı yutuyordu. Yeni ses kendi yumuşak sınırlayıcısından geçer,
    ana karışım vuruş anında ~0,1 sn geri çekilir (sıkıştırıcının ARKASINDA; önünde olsa sıkıştırıcı geri açar). Konuşma sürerken çekilmez. Efekt ayarı ve konuşma kısması AU.sfx10'dan okunur; sessize alma AU.gate'te kalır. */
 let yol=null;
 function hat(c){
  if(yol&&yol.c===c)return yol;
  const b=c.createGain(),l=c.createDynamicsCompressor();l.threshold.value=-6;l.knee.value=6;l.ratio.value=6;l.attack.value=.002;l.release.value=.14;b.gain.value=1.45;b.connect(l);l.connect(AU.gate||AU.m);yol={c,b,dip:null};if(AU.gate&&AU.out){const d=c.createGain();AU.out.disconnect(AU.gate);AU.out.connect(d);d.connect(AU.gate);yol.dip=d;}return yol;
 }
 function cek(t,on_){const g=yol.dip?.gain;if(!g||VOL10.ok&&AU.sfx10&&AU.sfx10.gain.value<+SET.sfxVol*.92)return;g.cancelScheduledValues(t);g.setTargetAtTime(on_>1?.42:.55,t,.004);g.setTargetAtTime(1,t+(on_>1?.12:.08),.07);}
 const yon=e=>{const m=camera.matrixWorld.elements;return Math.max(-.4,Math.min(.4,((e.x-P.x)*m[0]+(e.z-P.z)*m[2])/12));};
 function cal(k,g,hz,yan,gec){
  if(!canli()||!hazir(k))return false;const c=AU.ctx,t=c.currentTime,on_=ONEM[k]??1;
  if(t-(son[k]??-9)<(ARA[k]||.055))return false;if(S.n>=EN+(on_>2?2:0)-(on_<1?2:0)){S.yut++;return false;}
  const L=SMP[ad(k)];let i=Math.floor(Math.random()*L.length);if(L.length>1&&i===once[k])i=(i+1)%L.length;const b=L[i];if(!b)return false;
  try{const a=c.createBufferSource(),v=c.createGain();a.buffer=b;a.playbackRate.value=(hz||1)*(.965+Math.random()*.07);
   v.gain.value=GUC[k]*g*(.92+Math.random()*.16)*Math.min(1,+SET.impact)*(VOL10.ok&&AU.sfx10?AU.sfx10.gain.value:Math.min(1,+SET.sfxVol));const h=hat(c);a.connect(v);let u=v;
   if(yan&&c.createStereoPanner){u=c.createStereoPanner();u.pan.value=yan;v.connect(u);}u.connect(h.b);if(on_>0&&!gec)cek(t,on_);
   S.n++;a.onended=()=>{S.n=Math.max(0,S.n-1);a.disconnect();v.disconnect();if(u!==v)u.disconnect();};a.start(t+(gec||0),k==='savur'?0:basla(b));son[k]=t+(gec||0);once[k]=i;S.sayi[k]=(S.sayi[k]||0)+1;S.son=k;return true;}catch(x){S.hata++;S.err=String(x);return false;}
 }
 /* vuruşun cinsi: düşmanın gövdesi + silah + ağırlık */
 const KUNT=/mace|hammer|flail|staff/;
 function yuzey(e){const t=e.t||'',r=e.d?.rig;if(/golem|stone|gargoyle/.test(t))return 'tas';if((e.res?.phys||0)>=17||e.armorT>0||/knight|smelter|iron/.test(t))return 'celik';if(r==='skel')return 'kemik';if(r==='construct')return 'tas';return 'et';}
 function sec(e,s,q,crit,el){
  const T=s.sk?.tags||[],agir=!!(s.big||s.combo>=2||q.landing272),/* q.kb değil: geliştirmeler her vuruşta büyütüyor */bitti=e.hp<=0,y=yuzey(e),yakin=T.includes('melee')||q.local272||q.landing272;
  if(!yakin&&el&&el!=='phys')return s.key==='c_kivilcim'?null:el==='fire'?'ates':el==='cold'?'buz':el==='light'?'simsek':null;/* Kıvılcım Oku'nun kendi ağır sesi var (875) */
  if(!yakin)return y==='et'?'sapla':y;
  const r=P.rig,kunt=KUNT.test(r?.wm10||r?.wm498||'');
  if(bitti&&(agir||crit||e.rar>=2)){if(y==='et'&&!kunt&&+(SET.gore437??1)!==0)return 'kop';return 'oldur';}
  if(y!=='et')return agir&&kunt?'ez':y;
  if(kunt)return agir?'ez':'carp';
  if(s.sk?.a==='line')return 'sapla';
  return agir?'bic':'kes';/* ritimli vuruşların çoğu kritik: kritik ayrı tür değil, daha tok kesme */
 }
 function temas(e,s,q,crit,el){
  if(!e||!s||s.cosm||s.call||e.pvp!=null||e.dummy10||!(q?.cue262||q?.local272)||P.dead||!canli())return;if(vur.has(s)&&e.hp>0)return;
  const k=sec(e,s,q,crit,el);if(!k)return;if(vur.has(s)&&k!=='kop'&&k!=='oldur')return;
  const agir=!!(s.big||s.combo>=2);if(cal(k,(agir?1.12:1)*(crit?1.12:1),agir?.94:crit?.9:1,yon(e)))vur.add(s);
 }
 if(acik){
  const c0=FOLEY281.contact,r0=FOLEY281.release;
  FOLEY281.contact=function(e,s,q,crit,el){const r=c0.apply(this,arguments);try{temas(e,s,q,crit,el);}catch(x){S.hata++;S.err=String(x);}return r;};
  FOLEY281.release=function(s){const r=r0.apply(this,arguments);try{if(s&&!sav.has(s)&&!s.cosm&&!s.call&&s.sk?.tags?.includes('melee')&&(s.big||s.combo>=2)&&canli()){sav.add(s);cal('savur',1,1);}}catch(x){S.hata++;S.err=String(x);}return r;};
  /* gövde devrilme animasyonunun sonunda yere iner */
  ON.add('kill',e=>{if(!e||e.summon||e.ally||e.owner||e.gone||/^(skel|construct)$/.test(e.d?.rig||'')||!canli())return;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<11)cal('dus',(1-d/15)*(e.boss||e.rar>=2?1.5:1),e.boss?.78:1,yon(e),.34);},-95,'ses1151');
  ON.add('hurtSon',(src,k)=>{if(k>0&&canli()&&k>=(ST?.maxHp||1e9)*.07)cal('yedin',Math.min(1.25,.75+k/ST.maxHp*2.5),1);},-95,'ses1151');
 }
 return{S,N,on,cal,sec,yuzey,hazir};
})();
