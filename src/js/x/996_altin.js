/* 996 · Bedava altın döngüleri (FERAH 5b, 23 Ara). Yeni gelir ya da gider yok; kesenin yüzdesiyle oynanan bahisler o katın gelirine bağlanır (728).
   Önce: bahis kesenin %20'siydi, tavanı yoktu; kazanç servetle katlanıyor, dövüşmeden sonsuz büyüyordu.
   • Kuyu Kasası (80_faz5): riske at, kafesle beş kat aşağı in, iki katını al, tekrarla. Artık beş katın en az üçü yürüyerek inilir; tavan bir katlık gelir.
   • Kader Zarı (63_innov): "%80 temizle" kalanlara bakıyordu, son düşmanın yanında atınca kesin kazanıyordu. Artık katın çoğu ayaktayken atılır; tavan yarım katlık gelir.
   • Cüzdan Hırsızı (21_fun2): çaldığının iki katını verir; tavan yarım katlık gelir.
   • Myrwen'in keşfi (98_town10): "yeni kat" yazıyor, aynı kata üç kez girmeyi sayıyordu, ödülü de sınırsız artıyordu. Artık üç ayrı kat, en derinden en çok on kat yukarıda; artış 20. görevde durur.
   Süren eski bahis eski kuralla biter, kimsenin altını eksilmez. */
function bahis996(oran,kat,f){return Math.max(1,Math.floor(Math.min((P.gold||0)*oran,PARA728.gelir(f||1)*kat)));}
function kasa996(e,z){const V=P&&P.vlt80;if(!V||!V.s||!z||z.kind!=='dungeon'||!realFloor(z)||V.y==null)return;if(e&&e.kind==='dungeon'&&z.floor===V.l+1)V.y++;V.l=z.floor;}
function zar996(z){let a=0;for(const e of z.enemies)if(!e.dead&&!e.summon)a++;if(z.zar996==null||a>=z.zar996*.6)return true;msg(T16('Zar, katın çoğu ayaktayken atılır. Burada iş bitmiş.','The die is cast while most of the floor still stands. The work here is done.'));sfx('ui_err');return false;}
ON.add('floor',()=>{const z=Z;if(z&&z.kind==='dungeon'&&z.zar996==null){let a=0;for(const e of z.enemies)if(!e.dead&&!e.summon)a++;z.zar996=a;}},-995,'altin996');
/* Myrwen: görev başına ayrı katlar */
function kesif996(f){const q=P&&P.tq10&&P.tq10.mira;if(!q||q.s!==1)return true;if(!q.c)q.k=[];const k=q.k||(q.k=[]);if(k.includes(f))return false;if(f<(P.maxFloor||1)-10){msg(T16('Myrwen’in izleri daha derinde.','Myrwen’s trail runs deeper.'));return false;}k.push(f);return true;}
