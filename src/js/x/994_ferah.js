/* 994 · Ferah ekran (23 Ara 2026): yeni mekanik yok, dövüşte ekranı boşaltır ve çakışan tuşları ayırır.
   Yazı trafiği: bilgi duyuruları (ustalık, yapı kimliği, kat adı) dövüş bitene kadar bekler; patron, tuzak ve süreli olay duyuruları eskisi gibi anında çıkar.
   Zindanda edilen laf da (patron konuşmaları hariç) dövüşten sonraya kalır. Kalede açılan yenilikler kaleye dönünce tek seferde söylenir.
   İlk kat: rehber sürerken hamle ve fener düğmesi ile av/hava satırları görünmez; rehber bitince ya da geçilince gelir.
   Kumanda: sol çubuğa basmak yalnız feneri kısar (eskiden ganimet etiketini de değiştiriyordu; o ayar Tek Menü ve Ayarlar'da).
   Sınıf yalnız durum değişince yazılır. Kapatma: SET.ferah994=false ya da ?c994=0 */
const FERAH994=(()=>{
 const off=/[?&]c994=0\b/.test(location.search),S={d:[],l:[],t:0,sus:0,ilk:0,ac:0,err:0};
 const on=()=>!off&&SET.ferah994!==false;
 const dovus=()=>!!P&&!P.dead&&!!Z&&Z.kind==='dungeon'&&!!(HUD682.S.dv||HUD682.S.bb);
 const patron=()=>!!(HUD682.S.bos||Z&&Z.bossE&&!Z.bossE.dead&&Z.bossE.aggro);
 /* yalnız "bilsen iyi olur" duyuruları; adı burada olmayan her duyuru anında çıkar */
 const SAKIN=/^(Build Kimliği|Yapı Kimliği|Build Identity|Yeni Ustalık|Yüce Ustalık|New Mastery|Yeni Derinlik Rekoru|New Depth|Dönüm Katı|Milestone|Açıldı$|Unlocked$|Yeni Rütbe|Şöhret|Yeni bölüm açıldı|New chapter)/,KATADI=/^(Elle kurulmuş kat|Hand-?(built|made|crafted) floor)/i;
 const yalin=h=>String(h==null?'':h).replace(/<[^>]*>/g,'').trim();
 const bilgi=(t,s)=>SAKIN.test(yalin(t))||KATADI.test(yalin(s));
 {const _b=banner;banner=function(t,s){if(!S.ac&&on()&&MODE==='play'&&(BOON_OPEN||dovus())&&bilgi(t,s)){const k=yalin(t).split(/[:·]/)[0];S.d=S.d.filter(q=>q.k!==k);S.d.push({k,a:arguments,z:KATADI.test(yalin(s))||/^(Dönüm|Milestone)/.test(k)?Z:null,at:performance.now()});if(S.d.length>3)S.d.shift();return;}
  return _b.apply(this,arguments);};}
 {const _s=say;say=function(n,l){if(!S.ac&&on()&&MODE==='play'&&dovus()&&!patron()&&!DLG.on&&Array.isArray(l)){S.l=[{a:arguments,z:Z,at:performance.now()}];return;}return _s.apply(this,arguments);};}
 /* rehber sürerken ilk katta öğretici dışındaki satırlar */
 const ILKSUS=/^(Diyar \d|Realm \d|☂|☀|❄|≋|☠ Kan Avı|Zifiri$|Sisli$|Kül Yağmuru ·|Ash Rain ·)/;
 {const _m=msg;msg=function(h){if(on()&&P&&!P.reh96&&SET.tut25!==false&&(P.maxFloor||1)<=1&&Z&&Z.kind==='dungeon'&&Z.floor===1&&typeof h==='string'&&ILKSUS.test(yalin(h)))return;return _m.apply(this,arguments);};}
 /* kalede açılanlar: zindanda kutu açmaz; kalede ikiden çoksa tek satırda toplanır */
 {const _g=gateShow27;gateShow27=function(){if(!on()||GB27||!GQ27.length)return _g.apply(this,arguments);if(MODE!=='play'||!Z||Z.kind!=='town'||PANEL||document.querySelector('#rcO')?.children.length)return;
  const L=[...new Set(GQ27)];if(L.length>2){GQ27.length=0;const ad=L.map(i=>gateName27(i)[1]);banner(t27('Açıldı','Unlocked'),esc(ad.slice(0,2).join(', '))+' +'+(ad.length-2));try{sfx('ui_open');}catch(e){}return;}
  return _g.apply(this,arguments);};}
 function bosalt(){const n=performance.now();S.d=S.d.filter(q=>n-q.at<90000&&(!q.z||q.z===Z));S.l=S.l.filter(q=>n-q.at<40000&&q.z===Z);
  if(!S.d.length&&!S.l.length)return;S.ac=1;try{if(S.l.length&&!DLG.on){const q=S.l.shift();say.apply(null,q.a);}if(S.d.length){const q=S.d.shift();banner.apply(null,q.a);S.sus=3.2;}}finally{S.ac=0;}}
 function sinif(){const i=on()&&!!P&&!!Z&&Z.kind==='dungeon'&&Z.floor===1&&(P.maxFloor||1)<=1&&REH96.on&&!!REH96.el&&!REH96.el.hidden?1:0;
  if(i!==S.ilk){S.ilk=i;document.body.classList.toggle('ilk994',!!i);}const b=patron()?1:0;if(b!==S.p){S.p=b;document.body.classList.toggle('bos994',!!b);}
  const f=on()?1:0;if(f!==S.f){S.f=f;document.body.classList.toggle('ferah994',!!f);}}
 XTICK.push(dt=>{if((S.t-=dt)>0)return;S.t=.4;try{sinif();if(MODE!=='play'||!P||!Z)return;if(S.sus>0){S.sus-=.4;return;}if(PANEL||BOON_OPEN)return;
  if(dovus()){S.sus=1.2;return;}bosalt();if(Z.kind==='town'&&GQ27.length&&!GB27)gateShow27();}catch(e){if(++S.err<3)console.warn('994',e);}});
 /* duyuru gerçekten ekrandayken (sınıfı sonra da üstünde kalır) body.dyr994: rehber satırı yalnız o iki saniye yer açar */
 {const b=document.getElementById('banner'),c=v=>document.body.classList.toggle('dyr994',v);if(b){b.addEventListener('animationstart',e=>{if(e.target===b)c(true);});for(const k of ['animationend','animationcancel'])b.addEventListener(k,e=>{if(e.target===b)c(false);});}}
 /* kumanda: L3 kısa basış tek iş yapar */
 {const _v=vcurStep;vcurStep=function(){const r=_v.apply(this,arguments);if(PAD.rel10&&!PANEL&&on()&&typeof FEN952!=='undefined'&&FEN952.izin()){PAD.rel10=false;FEN952.gec(!FEN952.S.on);}return r;};}
 return{S,on,dovus,bilgi,bosalt};
})();
