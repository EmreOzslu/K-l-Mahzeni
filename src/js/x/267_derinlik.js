/* DERINLIK267 · V8-08 · Derinlik serisi: "bir kat daha mı, kaleye mi?" kararına gerçek bedel
 Önce: kaleye dönüş bedelsizdi (goTown konumu saklar, kapı aynı kata geri götürür); "in ya da dön" gerilimi yalnız ölüm korkusundan geliyordu.
 Şimdi: kaleye uğramadan art arda inilen her kat seriyi büyütür; 2. kattan itibaren her kat ganimet miktarına +%8 (en çok +%60, Z.wq).
 Kaleye dönmek ya da ölmek seriyi sıfırlar. HUD'da sade bir çip: "Derinlik ×1,24 · seri 4". Online misafirde çalışmaz (ganimeti ev sahibi üretir).
 Kapatma: SET.derin267=false. Kare başına iş: 0,25 sn'de bir küçük kontrol; DOM yalnız değer değişince yazılır. */
const DRN267={seri:0,prev:0,el:null,txt:'',t:0};
function on267(){return typeof SET!=='undefined'&&SET.derin267!==false;}
function bonus267(s){return Math.min(60,Math.max(0,s-1)*8);}
ON.add('floor',n=>{if(!on267()||(typeof guestNet==='function'&&guestNet())||!Z||Z.kind==='town')return;
 if(n>DRN267.prev)DRN267.seri++;else DRN267.seri=Math.max(1,DRN267.seri);DRN267.prev=n;const b=bonus267(DRN267.seri);
 if(b>0){Z.wq=(Z.wq||0)+b;Z.drn267=b;msg(T16(`<b style="color:#d4ba8a">Derinlik serisi ${DRN267.seri}</b> · ganimet +%${b} · kaleye dönersen sıfırlanır`,`<b style="color:#d4ba8a">Depth streak ${DRN267.seri}</b> · loot +${b}% · resets if you return to the keep`));}},0,'derin267');
function reset267(why){if(DRN267.seri>=3)msg(T16(`Derinlik serisi bitti (${why})`,`Depth streak ended (${why})`));DRN267.seri=0;DRN267.prev=0;}
XTICK.push(dt=>{DRN267.t-=dt;if(DRN267.t>0)return;DRN267.t=.25;if(!P||MODE!=='play')return;
 if(DRN267.seri>0){if(Z===TOWN)reset267(T16('kaleye döndün','back at the keep'));else if(P.dead)reset267(T16('öldün','you died'));}
 const show=on267()&&Z&&Z.kind!=='town'&&DRN267.seri>=2;const txt=show?`${markSVG16('well')} ${T16('Derinlik','Depth')} ×${(1+bonus267(DRN267.seri)/100).toFixed(2).replace('.',T16(',','.'))}<small>${T16('seri','streak')} ${DRN267.seri}</small>`:'';
 const host=document.getElementById('xhud');if(!host)return;
 if(!DRN267.el){DRN267.el=document.createElement('span');DRN267.el.className='xc dr267';DRN267.el.title=T16('Kaleye uğramadan inilen her kat ganimeti artırır; kaleye dönmek ya da ölmek sıfırlar','Each floor descended without returning raises loot; returning or dying resets it');}
 if(txt!==DRN267.txt){DRN267.txt=txt;DRN267.el.innerHTML=txt;DRN267.el.style.display=txt?'':'none';}
 if(txt&&DRN267.el.parentNode!==host)host.appendChild(DRN267.el);});
