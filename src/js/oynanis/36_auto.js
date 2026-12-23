/* Y (Tanrı Çağrısı), V (Kül Mızrağı) ve 5-9 süper hareketler ekrandan kalktı: artık otomatik ve kombo ile tetiklenir */
(function(){const st=document.createElement('style');st.textContent='#bCall,#bSpear,#sabar{display:none!important}';document.head.appendChild(st);
 /* Sorgular yalnız tetik hazırken: liste üretme, ilk yeterli hedefte dur.
    Sınırdaki kesin eski Math.hypot karşılaştırması korunur. */
 function near(r,rank=0,count=1){
  if(!Z||!Z.enemies)return false;
  let n=0;
  for(const e of Z.enemies){
   if(e.dead||e.ally||(count===1&&rank&&!e.boss&&!(e.rar>=rank)))continue;
   const dx=e.x-P.x,dz=e.z-P.z;
   if(Math.abs(dx)>r||Math.abs(dz)>r||!(Math.hypot(dx,dz)<r))continue;
   if(++n>=count||(rank&&(e.boss||e.rar>=rank)))return true;
  }
  return false;
 }
 const AU2={sp:2,call:0,hits:0,last:0,next:0,sa:3};
 /* kombo sayacı: art arda vuruşlar (1,4 sn içinde) */
 if(typeof dealHit==='function'){const o=dealHit;dealHit=function(e,s,m,x){const r=o.apply(this,arguments);try{if(r>0&&s&&!s.cosm&&!s.call&&!s.sa&&P&&!P.dead){const n=performance.now();AU2.hits=(n-AU2.last<1400)?AU2.hits+1:1;AU2.last=n;}}catch(_){}return r;};}
 XTICK.push(dt=>{if(!P||P.dead||MODE!=='play'||PANEL||BOON_OPEN||!inDungeon())return;
  /* Tanrı Çağrısı: dolunca, etrafta kalabalık ya da güçlü düşman varken kendiliğinden */
  if(typeof CALL!=='undefined'&&CALL>=100){if(near(7,2,4))godCall();}
  /* Kül Mızrağı: 4,5 sn'de bir en yakın hedefe */
  AU2.sp-=dt;if(AU2.sp<=0&&typeof SPEAR!=='undefined'&&!SPEAR.out){if(near(11)){castSpear();AU2.sp=4.5;}else AU2.sp=.5;}
  /* Süper hareketler: 10'luk kombo zinciri ya da yakındaki patron/elit → sıradaki hazır hareket */
  if(typeof saCast==='function'&&typeof SACD!=='undefined'){AU2.next-=dt;
   if(AU2.next<=0&&(AU2.hits>=10||(AU2.hits>=4&&near(8,3)))){const L=saList();for(let k=0;k<L.length;k++){const i=(AU2.sa+k)%L.length;if(!(SACD[i]>0)&&near(9)){AU2.sa=i+1;AU2.hits=0;AU2.next=2.5;try{saCast(i);}catch(_){}if(typeof bigMsg==='function'&&L[i])bigMsg('KOMBO · '+L[i].n,'#'+L[i].c.toString(16).padStart(6,'0'));break;}}}}});
 if(typeof SYSL!=='undefined')SYSL.push(['ϟ','Otomatik güçler','Tanrı Çağrısı dolunca kalabalıkta kendiliğinden patlar; Kül Mızrağı 4,5 sn\'de bir fırlar; 10 vuruşluk kombo (patron/elite karşı 4) sıradaki süper hareketi tetikler.',null]);
})();
