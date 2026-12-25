/* 1106a · Öbür taraf: akıl. On bölüm boyunca kuyunun halkısın; yukarıdan inen zırhlı şey senin kendi kahramanındır, ona Demir derler.
   Demir'in kuralı oyuncunun kuralıdır: sandığa dayanamaz, her testiyi kırar, ölünün üstünü arar, canı azalınca içer, ölünce geri gelir.
   Halk kırk addır. Ölen ad bir daha gelmez; sen ölürsen yanındakinin gözünden sürer. Kimse kalmazsa hikâye orada biter.
   Bu dosyada çizim yok: bölümler, plan okuma, uzaklık alanı, Demir'in ve halkın kararı. Kayıt P.k1106. Ortak oyunda ve ?c1106=0 ile kapalı. */
const OBUR1106=(()=>{
 const T=(a,b)=>T16(a,b),C=CK1078,AK=C.AK&&acik710(1106),PI=Math.PI,kl=(v,a,b)=>v<a?a:v>b?b:v,uz=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 PERSIST.push('k1106');
 KSF950.ayar(1106,['Öbür taraf','The other side'],['Kaledeki kemik maske seni kuyunun halkından biri yapar.','The bone mask at the Keep makes you one of the people of the well.']);
 const on=()=>AK&&!NET.on&&KSF950.acik(1106);
 const AD='Umm Oru Kesh Tal Hıv Morg Sela Dıl Vek Ansa Torm İvi Rukh Bel Osk Nene Gırt Lem Sor Uç Dabb Yel Küm Hesh Ara Zıv Pol Mırıl Eg Tuz Karn Wen Hoş Deb Isk Loru Fım Ped Kav Son'.split(' ');
 function rec(){let r=P.k1106;if(!r||typeof r!=='object'||!Array.isArray(r.h))r=P.k1106={h:[],o:[],b:0,s:null,n:0};return r;}
 const yeni=()=>{const r=rec();r.h=AD.map((_,i)=>i);r.o=[];r.b=0;return r;};
 /* Plan: her harf iki kareye iki karedir. # kaya · . zemin · ~ boşluk · S sen · D Demir'in indiği yer · X aşağı geçit · k halk
    u testi · s sandık · p parlak yığın · m meşale · o ölüler · y yumurta · G parmaklık · v davul · c çatlak taş · A sunak · f ateş */
 const B=[
 {ad:['Ses','The sound'],act:0,tur:['zombie','ghoul12'],gel:9,
  alt:['Yukarıda bir kapı açıldı. Sesi biliyoruz. Aşağıya in, geride kimseyi bırakma.','A door opened above. We know the sound. Go down, and leave no one behind.'],
  p:['######################','#..k..####....####..X#','#.....u.....k.u.....X#','#k....####....####...#','###.######....######.#','###.########.#######.#','#D........u......u...#','#.........S..........#','###.#####.####.#####.#','#k..#####.####.##....#','#...u.........u....k.#','#k..#####k..##.##....#','######################']},
 {ad:['Parlak','Bright things'],act:0,tur:['archer','knight','zombie'],gel:8,
  alt:['Demir parlak şeye dayanamaz. Bir avuç altın, birimizin ömründen uzun sürer.','Iron cannot walk past a bright thing. A handful of gold lasts longer than one of us.'],
  p:['########################','#D....u....####k....####','#..........####.....p###','#..s.......u........####','###.####.######..k..####','###.####.######.########','#p..####.......u.......#','#...####.####.####.....#','#.k.u....####.####..s..#','#...####..k...####.....#','####.###.####.######.###','#....###.####..p#....kX#','#.k..S...####...u.....X#','########################']},
 {ad:['Yuva','The nest'],act:1,tur:['crawler','leech'],gel:9,yu:1,
  alt:['Beş yumurta. Ağızla taşınır, taşıyan koşamaz. Bir kere yakıldı bu yuva, külünden tanıdık.','Five eggs. You carry them in your mouth and you cannot run. This nest was burned once. We knew it by the ash.'],
  p:['######################','#yy.####.....####....#','#.y..u.......u....k..#','#y.y####..k..####....#','##.#####.....#####.###','##.#######.#######.###','#....s.##..S..##..u..#','#......................','#D.....##.....##.....#','##.#####..u..#####.###','#...####.....#####.###','#.k.u.......p#.......#','#...####..k..u......X#','######################']},
 {ad:['Parmaklık','The grates'],act:1,tur:['drowned','ghoul'],gel:7,
  alt:['Üç kapı var, üçü de bir kere iner. Demir hepsini kırar. Mesele ne kadar sürdüğü.','Three gates, and each falls once. Iron breaks them all. What matters is how long it takes.'],
  p:['##########################','#D...#k..#....#......#####','#....#...#.k..#..k...#..X#','#..........G......G.....X#','#....#...#....#......#..X#','#..u.#.k.#..S.#..u...#####','###.##.###.####.####.#####','###.##.###.####.####.#####','#.........G...........####','#..s..#...#..k..#..k..####','#.....#.k.#.....#.....####','##########################']},
 {ad:['Karanlık','The dark'],act:4,tur:['shade','wraith'],gel:8,kr:1,
  alt:['Demir karanlıkta üç adım görür. Işıkta hepimizi. Meşaleleri ağzınla söndür.','In the dark Iron sees three paces. In the light, all of us. Put the torches out with your mouth.'],
  p:['########################','#D....##....m...##..k..#','#....m...........u.....#','#.....##........##..m..#','##.#####........#####.##','##.#####.k..k...#####.##','#...m..####..####......#','#......####..####..k...#','#..k.........m.........#','#......####..####.m....#','##.#####........#####.##','#S..u...........##....X#','#.m..##...m.....u..m..X#','########################']},
 {ad:['Ölüler','The dead'],act:4,tur:['knight','archer'],gel:4,ol:1,
  alt:['Dünkü salon. Kımıldamazsan sen de onlardan birisin. Demir ölüyü bir kere arar, sonra unutur.','Yesterday’s hall. Lie still and you are one of them. Iron searches the dead once, then forgets.'],
  p:['##########################','#S..#######........#######','#..k.....o....o......#####','#.k.###o...........o.#####','###.####.....D....####..X#','###.###..o......o.......X#','#......u.....o.........oX#','#.k.###..............####X','#...###o...o....o....#####','#.k.####...........o.#####','##.######..o.....##.######','##..............k#..k.####','########################.#','##########################']},
 {ad:['Davullar','The drums'],act:3,tur:['imp','fiend'],gel:9,ay:80,
  alt:['Geçit seksen nefeste açılır ve söyleyenler yerinden kalkamaz. Köşelerde dört davul var. Demir sese gider.','The way down takes eighty breaths to open, and the singers cannot rise. There are four drums in the corners. Iron walks toward sound.'],
  p:['########################','#v....##........##....v#','#......................#','#....#####....#####....#','##.#######....#######.##','##.####..........####.##','#......u.k.k.k..u......#','#D.........A...........#','#......u.k.k.k..u......#','##.####...S......####.##','##.#######....#######.##','#....#####....#####....#','#......................#','#v..u.##........##.u..v#','########################']},
 {ad:['Söz','The word'],act:0,tur:['cultist'],gel:0,soz:1,
  alt:['Birimiz onun dilinden üç kelime öğrendi. Bizimkiler ateşin arkasında kaldı, Demir ateşin önünde. Yanına yürü, koşma, söyle.','One of us learned three words of its language. Our people are behind the fire and Iron sits in front of it. Walk up to it. Do not run. Say them.'],
  p:['####################','#######......#######','######..k..k..######','######.k.k..k.######','########....########','########....########','###..............###','###..............###','###......D.......###','###......f.......###','###..............###','####............####','#######.....########','########...#########','########.S.#########','####################']},
 {ad:['Geri dönen','What comes back'],act:3,tur:['hound','slag'],gel:7,ca:1,
  alt:['Çatlak taşlar bizi taşır, demiri taşımaz. Dün düştü. Bugün yine geldi.','The cracked slabs hold us. They do not hold iron. It fell yesterday. Today it came again.'],
  p:['##########################','#D....####..k...####.....#','#..........c......c......#','#.....####.c....##c...k..#','##.#######..cc..#####.####','##.####~~~~~cc~~~~~##.####','#.....#~~~~~cc~~~~~#.....#','#..k..c.....cc.....c..k..#','#.....#~~~~~cc~~~~~#.....#','##.####~~~~~cc~~~~~##.####','##.######...cc..######.###','#......c.k......k.c.....X#','#..S..##....u...###..s..X#','##########################']},
 {ad:['Dip','The bottom'],act:3,tur:['magmaw'],gel:3,dip:1,
  alt:['Buradan aşağısı yok. Kalanlar arkanda. İlk defa biz bekliyoruz.','There is nothing below this. Those who are left stand behind you. For once it is we who wait.'],
  p:['##################','######......######','####...k..k...####','###..k......k..###','##..............##','#...#........#...#','#................#','#.......S........#','#................#','#...#........#...#','##..............##','###............###','####..........####','######..D...######','##################']}];
 function oku(b){const L=b.p,W=Math.max(...L.map(s=>s.length)),o={W:W*2,H:L.length*2,g:null,n:{}};o.g=new Uint8Array(o.W*o.H).fill(1);L.forEach((s,y)=>{for(let x=0;x<s.length;x++){const h=s[x];if(h==='#'||x===0||y===0||x===W-1||y===L.length-1)continue;const v=h==='~'?2:0;for(let i=0;i<2;i++)for(let j=0;j<2;j++)o.g[(y*2+j)*o.W+x*2+i]=v;if(h!=='.'&&h!=='~')(o.n[h]||(o.n[h]=[])).push({x:x*2+1,z:y*2+1});}});return o;}
 /* uzaklık alanı: hedefe kaç adım; kapalı kareler kapali kümesinde */
 function alan(z,x,y,kapali){const W=z.W,H=z.H,d=new Int16Array(W*H).fill(-1),q=[(y|0)*W+(x|0)];if(z.grid[q[0]]!==0)return d;d[q[0]]=0;for(let i=0;i<q.length;i++){const k=q[i],u=d[k]+1;for(const n of[k-1,k+1,k-W,k+W])if(d[n]<0&&z.grid[n]===0&&!(kapali&&kapali.has(n))){d[n]=u;q.push(n);}}return d;}
 /* alandan iniş yönü: birkaç kare ileriye bakar ki köşede takılmasın */
 function yon(z,d,o){const W=z.W;let k=(o.z|0)*W+(o.x|0);if(!(d[k]>0))return null;let s=k;for(let i=0;i<4;i++){let en=s;for(const n of[s-1,s+1,s-W,s+W,s-W-1,s-W+1,s+W-1,s+W+1]){if(d[n]<0)continue;const cap=Math.abs(n-s)!==1&&Math.abs(n-s)!==W;if(cap){const a=(n%W)-(s%W);if(d[s+a]<0||d[n-a]<0)continue;}if(d[n]<d[en])en=n;}if(en===s)break;const x=en%W+.5,y=(en/W|0)+.5;if(i&&!acikYol(z,d,o,x,y))break;s=en;}return{x:s%W+.5,z:(s/W|0)+.5};}
 function acikYol(z,d,o,x,y){const n=Math.ceil(Math.hypot(x-o.x,y-o.z)/.25);for(let i=1;i<=n;i++){const t=i/n,a=o.x+(x-o.x)*t,b=o.z+(y-o.z)*t;for(const[p,q]of[[.3,.3],[-.3,.3],[.3,-.3],[-.3,-.3]])if(d[((b+q)|0)*z.W+((a+p)|0)]<0)return false;}return true;}
 /* ---------- Demir'in kararı ----------
    Aday listesinden birini seçer; ağırlık küçükse çekici. d: uzaklık. Parlak şey canlıdan önce gelir, ama aynı oyuna her düşüşünde daha az bakar. */
 const CEK={canli:1,parlak:.42,sandik:.38,olu:1.5,testi:1.7,ses:.9};
 function sec(L){let en=null,m=1e9;for(const o of L){const v=o.d*(CEK[o.t]||1)*(o.u||1);if(v<m){m=v;en=o;}}return en;}
 const SURE={sandik:6,parlak:4.2,olu:1.7,testi:.75,ic:1.4};
 const goru=(b,isik)=>b.kr?(isik?12:3.6):11.5;
 return{T,C,AK,on,PI,kl,uz,AD,rec,yeni,B,oku,alan,yon,sec,SURE,CEK,goru};
})();
