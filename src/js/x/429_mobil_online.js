/* 429 · Online: diğer oyuncu yerel oyuncuyla aynı güncel kahraman modelini kullanır (Emre, 2026-12-13: "karşı karakter eski tasarımla duruyor").
   Eskiden uzak oyuncu yalnız prosedürel gövdeyle (12_net netBuildRemote) çiziliyordu; GLB kahraman (170), okunur boy (172) ve
   ekipmana göre zırh parçaları yalnız yerel oyuncuya bağlıydı. Burada uzak iskelete aynı GLB takılır, aynı boy ölçeği verilir,
   GLB her çizimde prosedürel pozu izler (u170). Yerel oyuncuya özel hareket katmanları (180 gövde/duruş zinciri) uzak iskelette
   çalışmaz: onlar yerel oyuncunun durumunu (P) okur, uzakta yanlış poz üretirdi. Zırh görünürlüğü gönderenin kendi ekipmanından
   (e429 bit maskesi, netLook ile gider); eski istemciden gelmezse başlangıç kıyafeti ve silah görünür. Kare başına yeni nesne yok. */
const NETRIG429={t:0,list:[],owners:new Map(),ownersBusy:false,vrig:null,vrem:null,veq:null,vb:null};
/* gönderen: hangi yuvalar dolu (kask 1, zırh 2, sıradan olmayan zırh 4, eldiven 8, çizme 16, kemer 32, silah 64) */
function eqBits429(){if(!P||!P.eq)return 0;const E=P.eq,a=E.armor;
 return (E.helm?1:0)|(a?2:0)|(a&&!(a.il===1&&a.rar===0)?4:0)|(E.gloves?8:0)|(E.boots?16:0)|(E.belt?32:0)|(E.weapon?64:0);}
{const _nl=netLook;netLook=function(){const o=_nl.apply(this,arguments);try{if(o)o.e429=eqBits429();}catch(e){}return o;};}
/* alıcı: look170'in beklediği biçimde sahte ekipman (yalnız varlık ve sıradan zırh ayrımı) */
function eqOf429(rm){const b=rm&&rm.lk&&rm.lk.e429,N=NETRIG429,cache=!!N.vrig&&N.vrem===rm&&(b==null||Number.isInteger(b));
 if(cache&&N.veq&&Object.is(N.vb,b))return N.veq;
 const E=b==null?{weapon:1}:{helm:b&1?1:0,armor:b&2?(b&4?{il:2,rar:1}:{il:1,rar:0}):null,gloves:b&8?1:0,boots:b&16?1:0,belt:b&32?1:0,weapon:b&64?1:0};
 /* All three equipment-view hooks only read this synthetic object. Reuse it
    during this one u170 call; direct/async consumers still get a fresh view. */
 if(cache){N.vb=b;N.veq=E;}return E;}
function remOf429(rig){const N=NETRIG429,r=N.vrem;
 if(N.vrig===rig&&r&&r.rig===rig&&NET.remote[r.i]===r)return r;
 for(const k in NET.remote){const r=NET.remote[k];if(r.rig===rig)return r;}return null;}
{const _nb=netBuildRemote;netBuildRemote=function(r,m){const out=_nb.apply(this,arguments);try{
 const rig=r&&r.rig,c=m&&m.c;if(!rig||!c)return out;rig.net429=1;
 if(on172()&&rig.yaw)rig.yaw.scale.setScalar(BOY172.P);
 if(KG170.URL[c]&&on170()){bekle170(rig,c);
  /* 170's existing disposal path cancels pending model subscriptions.
     Also require the live wait token: a callback already copied into the
     loader's completion batch cannot be removed by cancellation alone. */
  rig.kgWaitCancel?.();rig.kgWaitCancel=load170(c,()=>{if(r.rig===rig&&rig.kgw&&!rig.kg170)tak170(rig,c);});}
 }catch(e){console.warn('net429',e);}return out;};}
/* uzak iskelette ekipman görünürlüğü gönderenden; yerel oyuncunun P.eq'ye bakan zincir (223, 213, 183, 424) atlanır */
{const _eq=eq170;eq170=function(r,K){if(!r||!r.net429)return _eq.apply(this,arguments);
 const E=eqOf429(remOf429(r));look170(K.parts,K.kafes,E,false);
 const w=!!E.weapon;for(const[k,f]of[['weapon',1],['shield',2],['weaponL10',4]]){const g=r[k];if(!g)continue;
  if(!w&&g.visible){g.visible=false;K.wh|=f;}else if(w&&K.wh&f){g.visible=true;K.wh&=~f;}}};}
{const _b=applyBody180;applyBody180=function(r){if(r&&r.net429)return false;return _b.apply(this,arguments);};}
{const _s=applyStance180;applyStance180=function(r){if(r&&r.net429)return;return _s.apply(this,arguments);};}
/* çizimden hemen önce uzak GLB'leri prosedürel poza oturt; tutuş konumları çizimden sonra eski yerine (170 ile aynı) */
{const _r=renderer.render;renderer.render=function(sc){
 const N=NETRIG429,L=N.list;L.length=0;
 if(sc===scene&&typeof NET!=='undefined'&&NET.on){
  const busy=N.ownersBusy,owners=busy?new Map():N.owners;N.ownersBusy=true;
  try{for(const k in NET.remote){const rm=NET.remote[k],rig=rm.rig;if(!rig||!rig.net429)continue;
   /* Match the original remOf429's first owner for even a duplicated rig. */
   if(!owners.has(rig))owners.set(rig,rm);
   if(rig.kgw)wait170(rig);
   if(rig.kg170&&rig.root.visible){const pr=N.vrig,pm=N.vrem,pe=N.veq,pb=N.vb;N.vrig=rig;N.vrem=owners.get(rig);N.veq=null;N.vb=null;
    try{u170(rig);L.push(rig.kg170);}finally{N.vrig=pr;N.vrem=pm;N.veq=pe;N.vb=pb;}}}
  }catch(e){if(!N.t++)console.warn('net429',e);}finally{owners.clear();N.ownersBusy=busy;}
 }
 try{return _r.apply(this,arguments);}finally{for(let i=0;i<L.length;i++){const K=L[i];if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);}L.length=0;}};}
/* uzak beceri parlaması: eski sabit turkuaz yerine sınıfın kendi kahraman rengi (yerel oyuncunun GLB kenar ışığıyla aynı) */
function remCol429(r){return (r&&typeof RIM170!=='undefined'&&RIM170[r.cls])||0x7fe0ff;}
