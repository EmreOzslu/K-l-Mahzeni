/* 1133 · Kansız iniş (öneri 23): kuyunun ağzında kılıcını bağlarsın, elli katı kimseyi öldürmeden inersin.
   a: kurallar ve kayıt. Altı aile vardır (gövdenin türüne göre). Her biri bir şey ister, karşılığında bir sonrakinin istediğini verir: altı malın döngüsü kapalıdır.
   Güven beşe varınca aileyle ahit kurulur, bir daha saldırmaz. Aileler üç rakip çifttir: biriyle ahit kurarsan rakibi seni kokundan tanır ve mal almaz. En çok üç ahit olur.
   Kayıt P.k1133={v,on,kat(ardışık geçilen),en,t(torba),g(güven),a(ahit),bo(borç),av(kızgın aile),n(takas),ka(dokunmadan ölen),bd(ödenen can),bit}. Ortak inişte işlemez. Kapatma: ?c1133=0 */
const AHIT1133=(()=>{
 const AK=!/[?&]c1133=0\b/.test(location.search),T=(a,b)=>T16(a,b),KAT=50,YER=12,GUV=5;if(!PERSIST.includes('k1133'))PERSIST.push('k1133');
 const on=()=>AK&&!NET.on;
 const MAL={tuz:['Tuz','Salt'],ip:['Kefen ipliği','Shroud thread'],demir:['Demir','Iron'],kor:['Köz','Live coal'],mum:['Mum','Candle'],et:['Et','Meat']},MK=Object.keys(MAL);
 const F={les:{n:['Leşler','The Rotten'],is:'tuz',ver:'ip',ra:'hayvan',s:['Tuz çürümeyi durduruyor. İpi parmağından söküp verdi.','Salt stops the rot. It pulled the thread out of its own finger.']},
  kemik:{n:['Kemikler','The Bones'],is:'ip',ver:'demir',ra:'tas',s:['İpi dizine doladı. Bir adım attı, dağılmadı.','It wound the thread around its knee, took a step, and did not fall apart.']},
  tas:{n:['Taşlar','The Stones'],is:'demir',ver:'kor',ra:'kemik',s:['Demiri göğsündeki çatlağa itti. Çatlak kapandı.','It pushed the iron into the crack in its chest. The crack closed.']},
  hayal:{n:['Soluklar','The Pale'],is:'kor',ver:'mum',ra:'cuppe',s:['Közü avucunda tuttu. Bir an için eli göründü.','It held the coal in its palm. For a moment there was a hand.']},
  cuppe:{n:['Cüppeliler','The Robed'],is:'mum',ver:'et',ra:'hayal',s:['Mumu yaktı, arkasını döndü. Senin için de bir satır okudu.','It lit the candle and turned away. One line of the prayer was for you.']},
  hayvan:{n:['Hayvanlar','The Beasts'],is:'et',ver:'tuz',ra:'les',s:['Eti aldı, yaladığı tuz taşını önüne bıraktı.','It took the meat and dropped the salt stone it had been licking.']}},FK=Object.keys(F);
 const RIG={hum:'les',skel:'kemik',golem:'tas',wraith:'hayal',robe:'cuppe',beast:'hayvan'},aile=e=>RIG[e&&e.d&&e.d.rig]||'les';
 const bos=()=>({v:1,on:0,kat:0,en:0,t:{},g:{},a:[],bo:[],av:{},n:0,ka:0,bd:0,bit:0});
 function rec(){if(!P||!on())return null;/* ortak inişte kişisel ahit kaydı okunmaz ve değiştirilmez */let r=P.k1133;if(!r||r.v!==1||typeof r!=='object')return null;for(const k of['t','g','av'])if(!r[k]||typeof r[k]!=='object')r[k]={};for(const k of['a','bo'])if(!Array.isArray(r[k]))r[k]=[];return r;}
 const bagli=()=>{const r=rec();return !!(r&&r.on&&on());},say=(r,k)=>r.t[k]|0,yuk=r=>MK.reduce((a,k)=>a+say(r,k),0);
 function bagla(){if(!on())return 0;let r=rec();if(!r)r=P.k1133=bos();if(r.on)return 0;r.on=1;if(!yuk(r)&&!r.kat)for(const k of MK)r.t[k]=1;return 1;}
 /* çözülen düğüm: yol son sağlam ona geri iner, ahitler durur */
 function coz(){const r=rec();if(!r||!r.on)return 0;r.on=0;r.kat-=r.kat%10;r.bd=0;return 1;}
 function koy(r,k,n){const b=Math.min(n||1,YER-yuk(r));if(b<=0)return 0;r.t[k]=say(r,k)+b;return b;}
 const rakip=(r,f)=>r.a.includes(F[f].ra),ahitli=(r,f)=>r.a.includes(f);
 const borcu=(r,f)=>r.bo.find(b=>b.f===f);
 /* sonuç: {k:'ok'|'red'|'yok'|'var', …} */
 function takas(f,seckin,kat){const r=rec();if(!r)return{k:'yok'};if(ahitli(r,f))return{k:'var'};if(rakip(r,f))return{k:'red'};const M=F[f],b=borcu(r,f),n=(b?1:0)+(seckin?2:1);if(say(r,M.is)<n)return{k:'yok',n};
  r.t[M.is]-=n;if(b)r.bo.splice(r.bo.indexOf(b),1);r.n++;const al=koy(r,M.ver,seckin?2:1);const y=guven(r,f,seckin?2:1);return{k:'ok',n,al,mal:M.ver,od:b?1:0,ahit:y};}
 function guven(r,f,n){r.g[f]=Math.max(0,Math.min(GUV,(r.g[f]|0)+n));if(n>0)delete r.av[f];if(r.g[f]>=GUV&&!ahitli(r,f)&&!rakip(r,f)){r.a.push(f);const k=F[f].ra;r.g[k]=0;const b=borcu(r,k);if(b)r.bo.splice(r.bo.indexOf(b),1);return 1;}return 0;}
 function soz(f,kat){const r=rec();if(!r||ahitli(r,f)||rakip(r,f)||borcu(r,f)||r.bo.length>=2)return 0;r.bo.push({f,k:kat+3});return 1;}
 /* tutulmayan söz: güven biter, ahit bozulur, aile üç kat boyunca iz sürer */
 function vade(kat){const r=rec(),o=[];if(!r)return o;for(const b of r.bo.slice())if(kat>b.k){r.bo.splice(r.bo.indexOf(b),1);r.g[b.f]=0;r.av[b.f]=kat+3;o.push(b.f);}for(const f in r.av)if(r.av[f]<kat)delete r.av[f];return o;}
 function boz(f){const r=rec();if(!r||!ahitli(r,f))return 0;r.a.splice(r.a.indexOf(f),1);r.g[f]=0;return 1;}
 /* g katının çıkışından g+1'e inildi */
 function gecti(g){const r=rec();if(!r||!r.on||g!==r.kat+1)return 0;r.kat=g;r.en=Math.max(r.en,g);return 1;}
 const menzil=(r,f,sin)=>{let m=r.av[f]?11:rakip(r,f)?9.5:7;return sin?m*.52:m;};
 return{AK,T,on,rec,bagli,bagla,coz,koy,takas,soz,vade,boz,gecti,guven,menzil,rakip,ahitli,borcu,say,yuk,aile,F,FK,MAL,MK,KAT,YER,GUV,bos};
})();
