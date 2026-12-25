/* 918 · Kasabada gece ve gündüz (gece 10/10): halkın günlük programını süren saat (clk29, 24 dk'lık gün) artık gökte de görünür.
 1086: ekranı boyayan süzgeç yok. Şafak ve akşam hafif ısınır; gece yansız kurşun ve kısık (Emre mavi süzgeç istemiyor); sıcaklık yalnız fenerden gelir, meşale ve fener havuzları (904) iki kat parlar; öğle: yansız.
 Görüntü 900'ün tek son işlem geçişinde (ek geçiş yok), bulut gölgesi (914) gece söner. Yalnız kasabada; zindan kendi ışığında kalır.
 Geceye geçerken bir kez kısa not ("Kale'ye gece çöktü"), pop-up yığını yok. Kapatma: ?c918=0. */
const GUN918=(()=>{
 const off=/[?&]c918=0/.test(location.search);
 const S={h:12,ex:1,t:[1,1,1],nt:1,last:'',err:0};
 const T=(a,b)=>typeof T16==='function'?T16(a,b):a;
 const K=[[0,.72,[.99,.985,.985],2.1],[4.5,.73,[.99,.985,.985],2.0],[6,.86,[1.03,.985,.95],1.3],[7.5,1,[1,1,1],1],[12,1.03,[1,1,1],1],[16.5,1,[1,1,1],1],
  [18.5,.88,[1.05,.975,.92],1.35],[20,.78,[1.01,.985,.96],1.8],[21.5,.72,[.99,.985,.985],2.1],[24,.72,[.99,.985,.985],2.1]];
 function at(h){for(let i=1;i<K.length;i++)if(h<=K[i][0]){const a=K[i-1],b=K[i],u=(h-a[0])/(b[0]-a[0]||1),s=u*u*(3-2*u);
   return [a[1]+(b[1]-a[1])*s,[0,1,2].map(j=>a[2][j]+(b[2][j]-a[2][j])*s),a[3]+(b[3]-a[3])*s];}return [1,[1,1,1],1];}
 const vakit=h=>h<5||h>=21?'gece':h<7.5?'safak':h<18.5?'gun':'aksam';
 if(!off)XTICK.push(dt=>{try{if(typeof SIN900==='undefined')return;const town=Z&&Z.kind==='town';let ex=1,tt=[1,1,1],nt=1;
  if(town&&typeof clk29==='function'){const h=clk29().h;S.h=h;const r=at(h);ex=r[0];tt=r[1];nt=r[2];
   const v=vakit(h);if(S.last&&v!==S.last&&v==='gece')msg(T('Kale\u2019ye gece çöktü · fenerler yandı','Night falls on the keep · lanterns lit'));S.last=v;}else S.last='';
  const k=Math.min(1,dt*1.5);S.ex+=(ex-S.ex)*k;for(let j=0;j<3;j++)S.t[j]+=(tt[j]-S.t[j])*k;S.nt+=(nt-S.nt)*k;
  SIN900.U.ex.value=S.ex;SIN900.U.tod.value.set(S.t[0],S.t[1],S.t[2]);if(typeof HAVUZ904!=='undefined')HAVUZ904.S.nt.value=S.nt;
  if(typeof ATM914!=='undefined'&&ATM914.S.U&&town)ATM914.S.U.k.value*=Math.min(1,S.ex>.85?1:Math.max(.2,(S.ex-.7)*6));}catch(e){if(++S.err<3)console.warn('gun918',e);}});
 return {S,at,vakit};
})();
