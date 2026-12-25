/* ON · Alfa 1.4 · Öncelikli olay sistemi (sarmalama zincirinin yerini alır)
 Neden: 850+ sarmalayıcı zinciri sırası dosya adına bağlı, okunmuyor, her katman kare/vuruş başına ek çağrı.
 Yeni kod için kural: oyun olayına tepki vereceksen sarmalama yerine ON.add kullan.
   ON.add('kill',e=>{…},prio,'kimlik')   prio büyük olan önce çalışır (varsayılan 0). kimlik verirsen aynı kimlik ikinci kez eklenmez.
   ON.off('kill','kimlik'|fn)
 Olaylar (her biri TEK sarmalayıcıyla tetiklenir; dinleyici yoksa maliyet ~0):
   preHit(e,s,C)          vuruş öncesi; C={m:çarpan,crit:zorla kritik,nocrit:kritiği kapat,add:düz ek hasar}
   hit(e,s,dmg,crit,o)    hasar verildikten sonra (dmg>0)
   hurt(dmg,src,el,kind)  oyuncuya hasar gelmeden; yeni dmg döndür (undefined = aynı). 0/negatif → hasar iptal
   hurtSon(src,kayıp)     oyuncuya vuruş işlendikten sonra; kayıp = eksilen can + enerji kalkanı (0 olabilir)
   roll()                 başarılı takla sonrası
   skill(idx)             başarılı beceri sonrası
   preSkill(idx)          beceri denemesinden önce (başarısız da olabilir); postSkill(idx,r) her denemenin sonunda, r=sonuç
   kill(e)                düşman bu çağrıda öldüyse (e.owner/summon filtrelemesi dinleyicide)
   cost(c)                beceri bedeli; undefined dışı (true/false) dönen ilk dinleyici sonucu payCost sonucudur
   die()                  oyuncu ölmeden; true dönen ilk dinleyici ölümü iptal eder (iptal etmiyorsan undefined döndür)
   skillYerine(idx)       beceriden önce; undefined dışı dönen ilk sonuç useSkill'in sonucudur, beceri hiç çalışmaz (583)
   katYerine(f,tohum)     enterFloor'dan önce; undefined dışı dönerse kata bu çağrıyla inilmez (628)
   bolgeOnce(yeni,eski) / bolge(yeni,eski)  switchZone öncesi ve sonrası (690)
   enemies(dt)            updateEnemies sonrası (oyun modunda)
   panel()                renderPanel bitince (1119); hangi pencere olduğunu PANEL / PTAB / XK / NPCK söyler
 Hata yalıtımı: dinleyici hatası yutulur, konsola bir kez yazılır; diğerleri çalışmaya devam eder. */
const ON={_:{},err:{},cf:0,
 add(ev,fn,prio,id){const L=this._[ev]||(this._[ev]=[]);if(id&&L.some(h=>h.id===id))return fn;L.push({fn,p:prio||0,id:id||null});L.sort((a,b)=>b.p-a.p);return fn;},
 off(ev,k){const L=this._[ev];if(!L)return;const i=L.findIndex(h=>h.id===k||h.fn===k);if(i>=0)L.splice(i,1);},
 has(ev){const L=this._[ev];return!!(L&&L.length);},
 _e(ev,h,x){if(!this.err[ev+(h.id||'')]){this.err[ev+(h.id||'')]=1;console.warn('ON',ev,h.id||'',x);}},
 emit(ev,a,b,c,d,e){const L=this._[ev];if(!L)return;for(let i=0;i<L.length;i++){const h=L[i];try{h.fn(a,b,c,d,e);}catch(x){this._e(ev,h,x);}}},
 reduce(ev,v,a,b,c){const L=this._[ev];if(!L)return v;for(let i=0;i<L.length;i++){const h=L[i];try{const r=h.fn(v,a,b,c);if(r!==undefined)v=r;}catch(x){this._e(ev,h,x);}if(!(v>0))return v;}return v;},
 first(ev,a,b){/* undefined dönmeyen ilk sonuç */const L=this._[ev];if(!L)return undefined;for(let i=0;i<L.length;i++){const h=L[i];try{const r=h.fn(a,b);if(r!==undefined)return r;}catch(x){this._e(ev,h,x);}}return undefined;},
 list(){const o={};for(const k in this._)o[k]=this._[k].map(h=>(h.id||'?')+':'+h.p);return o;}};
ON.yd=0;ON.yE=[];ON.yS=[];ON.yM=[];ON.critFlag=0;
/* Roll once per original hit; overrides never mutate the shared skill or player buff. */
ON.critRoll=function(s){const f=ON.critFlag;return chance(f===-1?0:s.crit/100)||!!P.buff.olum||f===1;};
/* ---------- tek sarmalayıcılı tetikleyiciler ---------- */
{const _dh=dealHit;dealHit=function(e,s,mult,o){const H=ON._;if(!e||e.dead||!s)return _dh.apply(this,arguments);
  if(!((H.preHit&&H.preHit.length)||(H.hit&&H.hit.length))&&!ON.critFlag)return _dh.apply(this,arguments);
  /* Nested chain/kill-nova hits and their listeners must not overwrite the parent critical flag. */
  const parentCrit=ON.cf,parentFlag=ON.critFlag;ON.critFlag=0;try{
  const C={m:1,crit:0,nocrit:0,add:0};ON.emit('preHit',e,s,C);
  let res;ON.critFlag=C.crit?1:C.nocrit?-1:0;
  let m=(mult==null?1:mult)*C.m;if(C.add>0){const pk=s.pk;let base=0;if(pk)for(const el of ELS)base+=pk[el]||0;if(base>0)m+=C.add/base;}
  const y9=ON.yd++;ON.yE[y9]=e;ON.yS[y9]=s;ON.yM[y9]=mult==null?1:mult;/* 994: ilk çarpan, iç içe vuruşta karışmasın */ON.cf=0;try{res=_dh.call(this,e,s,m,o);}finally{ON.yd=y9;ON.yE[y9]=null;ON.critFlag=0;}
  if(res>0)ON.emit('hit',e,s,res,!!(ON.cf||(C.crit&&!(o&&o.ashStaffEcho6))),o);return res;
  }finally{ON.cf=parentCrit;ON.critFlag=parentFlag;}};}
/* kritik bilgisi: dmgNum'un crit argümanı (dealHit içinden çağrılır) */
{const _dn=dmgNum;dmgNum=function(x,z,v,type,crit){if(crit&&typeof v==='number')ON.cf=1;return _dn.apply(this,arguments);};}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){if(ON.has('hurt')&&!(NET.tg&&!(src&&src.net))&&!P.dead&&!(P.ifr>0)){dmg=ON.reduce('hurt',dmg,src,el,kind);if(!(dmg>0))return;}const olc=P&&ON.has('hurtSon'),h=olc?P.hp+(P.es||0):0,r=_eh.call(this,src,dmg,el,kind);if(olc&&P)ON.emit('hurtSon',src,h-P.hp-(P.es||0));return r;};}
{const _dr=doRoll;doRoll=function(){if(!ON.has('roll'))return _dr.apply(this,arguments);const ok=!(P.dead||P.roll>0||P.rollCd>0||(P.ail&&P.ail.frozen>0));const r=_dr.apply(this,arguments);if(ok&&P.roll>0)ON.emit('roll');return r;};}
{const _us=useSkill;useSkill=function(idx){const H=ON._.preSkill;if(!(H&&H.length)){const r=_us.apply(this,arguments);if(r)ON.emit('skill',idx);return r;}
  ON.emit('preSkill',idx);let r;try{r=_us.apply(this,arguments);}finally{ON.emit('postSkill',idx,r);}if(r)ON.emit('skill',idx);return r;};}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);if(was&&e.dead)ON.emit('kill',e);return r;};}
{const _pc=payCost;payCost=function(c){if(ON.has('cost')){const r=ON.first('cost',c);if(r!==undefined)return r;}return _pc.apply(this,arguments);};}
{const _pd=playerDie;playerDie=function(){if(!P.dead&&ON.has('die')&&ON.first('die'))return;return _pd.apply(this,arguments);};}
{const _ue=updateEnemies;updateEnemies=function(dt){const r=_ue.apply(this,arguments);if(MODE==='play')ON.emit('enemies',dt);return r;};}
