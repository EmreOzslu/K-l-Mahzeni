/* 967 · Duyunu takas et: kuyuya bir duyunu bırak, beş kat büyük güç al; beş kat sonra duyun geri gelir.
   Renk: dünya siyah beyaz olur, hasarın %30 artar. Tehlike daireleri bembeyaz yanar; can, eşya adları ve düğmeler renkli kalır.
   Ses : müzik ve efektler susar, %25 daha az yara alırsın. Uyarı yazıları ve titreşim durur; sesi zaten kapalı olan bunu takas edemez.
   Harita: mini harita, büyük harita ve yön okları gider, %15 hızlı yürür, becerilerin %15 çabuk dolar. Patron ve seçkin okları kalır.
   Kaleden dilediğinde geri alabilirsin. Kayıt P.duyu967={k,n,f}. 601'in kül solmasıyla çakışmaz: o yalnız haritayı ve adları soldurur, can ve uyarılar ikisinde de açık. Kapatma: ?c967=0 */
const DUYU967=(()=>{
 const T=KB961.T,AK=acik710(967);PERSIST.push('duyu967');
 const D={renk:{n:T('Renklerin','Your colours'),k:T('Dünya siyah beyaz kalır.','The world turns black and white.'),g:T('Hasarın %30 artar.','You deal 30% more damage.'),don:T('Renkler geri geldi','Your colours have returned'),st:['allMore',30],ch:T('Renksiz','Colourless')},
  ses:{n:T('Seslerin','Your hearing'),k:T('Müzik ve bütün sesler susar.','Music and every sound fall silent.'),g:T('%25 daha az yara alırsın.','You take 25% less damage.'),don:T('Sesler geri geldi','Your hearing has returned'),st:null,ch:T('Sağır','Deaf')},
  harita:{n:T('Yön duygun','Your sense of direction'),k:T('Harita ve çıkış oku kaybolur.','The map and the way out vanish.'),g:T('%15 hızlı yürürsün, beceriler %15 çabuk dolar.','You move 15% faster and skills recover 15% sooner.'),don:T('Yolunu yeniden biliyorsun','You know the way again'),st:['move',15,'cdr',15],ch:T('Yönsüz','Wayless')}};
 const S={son:'',pal:null,ch:null,cz:'',don:0};
 const su=()=>AK&&P&&P.duyu967&&P.duyu967.n>0?P.duyu967.k:null;
 const sesVar=()=>!!SET.sound&&(+SET.sfxVol>0||+SET.musVol>0);
 /* ---------- görünüm: yalnız durum değişince ---------- */
 function uygula(){const k=(MODE==='play'&&su())||'';if(k!==S.son){const e=S.son;S.son=k;const b=document.body.classList;b.toggle('duyu-renk',k==='renk');b.toggle('duyu-harita',k==='harita');
   try{if(k==='renk'&&!S.pal){S.pal={...UYR265.pal};for(const i in UYR265.pal)UYR265.pal[i]=0xffffff;}else if(k!=='renk'&&S.pal){Object.assign(UYR265.pal,S.pal);S.pal=null;}}catch(x){}
   if(k==='ses'||e==='ses')volApply10();if(P&&ST)calcStats();}cip();}
 {const _v=volApply10;volApply10=function(){_v.apply(this,arguments);if(S.son==='ses'&&VOL10.ok){const t=AU.ctx.currentTime;for(const g of[AU.sfx10,AU.mus10]){g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.25);}}};}
 {const _t=tele;tele=function(o){if(S.son==='renk'&&o&&o.own==='e')o.col=0xffffff;return _t.apply(this,arguments);};}
 function cip(){const k=su(),d=P&&P.duyu967,x=k&&Z?`${D[k].ch}|${d.n}`:'';if(x===S.cz)return;S.cz=x;if(!S.ch){S.ch=document.createElement('div');S.ch.id='du967';document.body.appendChild(S.ch);}S.ch.hidden=!x;if(x)S.ch.innerHTML=`<b>${D[k].ch}</b><span>${T(d.n+' kat kaldı',d.n+(d.n>1?' floors left':' floor left'))}</span>`;}
 /* ---------- takas ---------- */
 function ver(k){if(!D[k]||su()||Z!==TOWN)return false;if(k==='ses'&&!sesVar()){msg(T('Kuyu, kapalı bir sesi almaz.','The well will not take a sound that is already off.'));sfx('ui_err');return false;}
  P.duyu967={k,n:5,f:null};save();sfx('summon');const p=KB961.nokta(KB961.A,3);ringFx(p.x,p.z,0xcfe0ff,.3,3,1);shake(.25);hap(30);banner(T('Kuyu aldı','The well has taken it'),D[k].k);uygula();return true;}
 function geri(anlat){const d=P.duyu967;if(!d)return;const k=d.k;P.duyu967=null;uygula();save();if(anlat){banner(D[k].don,T('Kuyu sözünü tuttu','The well kept its word'));sfx('unique');flash();document.body.classList.remove('don967','don967r');void document.body.offsetWidth;document.body.classList.add(k==='renk'?'don967r':'don967');S.don=3.2;}}
 function flash(){if(P)ringFx(P.x,P.z,0xfff0c8,.3,6,1.1);}
 if(AK){
  XSTAT.push(add=>{const k=su(),a=k&&D[k].st;if(a)for(let i=0;i<a.length;i+=2)add(a[i],a[i+1]);});
  ON.add('hurt',d=>su()==='ses'&&d>0?d*.75:undefined,-20,'duyu967');
  ON.add('floor',()=>{const d=P&&P.duyu967;if(d&&d.n>0&&realFloor(Z)&&d.f!==Z.floor){if(d.f!=null)d.n--;d.f=Z.floor;if(d.n<=0){geri(true);return;}}uygula();},4,'duyu967');
  let t=0;XTICK.push(dt=>{if(S.don>0&&(S.don-=dt||.016)<=0)document.body.classList.remove('don967','don967r');if((t+=dt||.016)<.5)return;t=0;uygula();});
  KB961.ekle({id:'duyu',sira:3,ikon:'efsun',ad:()=>T('Duyunu takas et','Trade a sense'),alt:()=>{const k=su();return k?`${D[k].ch} · ${P.duyu967.n} ${T('kat','floors')}`:T('5 kat güç','5 floors of power');},
   html(){const k=su();return `<h3>${T('Bir duyunu bırak, beş kat güçlü in.','Leave a sense behind and go down stronger for five floors.')}</h3><p>${T('Beş kat sonra duyun kendiliğinden geri gelir. Canın ve tehlike işaretleri hep okunur.','After five floors it returns by itself. Your life and danger marks always stay readable.')}</p><div class="d967">${Object.keys(D).map(i=>`<button type="button" class="xwo${k===i?' on':''}" data-duyu="${i}" ${k||i==='ses'&&!sesVar()?'disabled':''}><b>${D[i].n}</b><small>${i==='ses'&&!sesVar()?T('Oyunun sesi kapalı. Kuyu bunu almaz.','Game sound is off. The well will not take it.'):D[i].k}</small><em class="d967g">${D[i].g}</em></button>`).join('')}</div>${k?`<div class="row"><button type="button" class="btn" data-geri="1">${T('Geri iste','Ask for it back')}</button><span>${T('Gücü de geri alır.','It takes the power back too.')}</span></div>`:''}`;},
   bind(B){B.querySelectorAll('[data-duyu]').forEach(b=>b.onclick=()=>{if(ver(b.dataset.duyu))closePanel();});const g=B.querySelector('[data-geri]');if(g)g.onclick=()=>{geri(false);sfx('ui_ok');renderPanel();};}});}
 return{S,D,su,ver,geri,uygula,sesVar};
})();
