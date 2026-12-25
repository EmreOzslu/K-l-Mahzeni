/* ================= 518 · Büyük geliştirme: lordların sesi, silahın anısı, adlı seçkinler, intikamcının rütbesi, Kül Günlüğü =================
 Var olanlar dokunulmadan kalır (46 lordlar, 61 intikamcı P.nem, 78_r3 seçkin adları, 16_fun AFX, 61 kat kartı). Bu modül:
  1 Lordların sesi   · 32 lordun her birine elle yazılmış giriş ve son söz (TR/EN). Giriş lord uyanınca, son söz ölünce.
  2 Silahın anısı    · silah nerede, kimden düştüğünü, kuşanılıyken kaç can aldığını, hangi lordu devirdiğini hatırlar.
                       Eşikte kazanılmış unvan (lord devirdiyse "<lord> Susturan") ve küçük kalıcı hasar (+%2/%4/%6). Eşya ipucunda görünür.
  3 Adlı seçkinler   · 78_r3'ün rastgele heceleri (Vorgar, Zuldun) yerine ISIMLER kuralına uyan kısa Kuzey adı + özelliğinden gelen
                       Türkçe lakap ("Yanık Brakk", "Kabuklu Velda"). Lakapsızsa eski unvan önde ("Cüruf Yiyen Hrolf").
  4 İntikamcı rütbesi· seni yine deviren intikamcı rütbe atlar (Kinci → Kan Davacısı → Zincir Celladı), güçlenir, kendi sözüyle gelir;
                       öldürünce rütbeye göre ödül. Ad artık "İntikamcı İntikamcı …" diye üst üste binmez.
  5 İniş Günlüğü      · her inişin kısa hikâyesi kaleye dönünce yazılır (son 12 iniş, Defter → İniş Günlüğü). "KAT TEMİZLENDİ"
                       altına o katın tek cümlelik anısı (süre, öldürme, en ağır darbe, kıl payı).
 Karede iş yok: yalnız olaylar (ON kill/hurt/preHit/floor) ve 2 Hz denetim. Misafir (guestNet) yalnız yazı görür, ödül/ad kurmaz.
 Kapatma: SET.g518=false (hepsi), SET.g518s=false (yalnız sözler). Kayıt: P.ng518 (intikamcı rütbesi), P.kg518 (günlük). */
PERSIST.push('ng518','kg518');
const G518={on(){return SET.g518!==false;},lk:null,src:null,run:null,fl:null,tk:0,
 /* --- 1) lord sözleri: [kısa unvan, giriş TR, son söz TR, giriş EN, son söz EN] --- */
 L:{
 'Tırnakçı Vesta':['Tırnakçı','Duvara kazınan her gün benim tırnağımla kazındı. Seninkini de sayacağım.','Say... kaçıncı gündeyiz?','Every day scratched on that wall was my nail. I will count yours too.','Count... what day is it now?'],
 'Zincirli Abbot Kerrick':['Zincirli Abbot','Kapımı kimse çıkmasın diye zincirlediler. Sen içeri girdin.','Zincir... sonunda gevşedi.','They chained my door so no one would leave. You came in.','The chain... finally slack.'],
 'Mum Yiyen Saro':['Mum Yiyen','Karanlıkta mum yemek kolay. Seni yemek daha da kolay.','Son mum bende kalsın.','Eating candles in the dark is easy. Eating you is easier.','Let me keep the last candle.'],
 'Yağmursuz Reis':['Yağmursuz Reis','Bu katta yağmur yağmaz. Kül yağar. Senin üstüne de yağacak.','Bir damla... nihayet.','No rain falls on this floor. Ash does. It will fall on you.','A drop... at last.'],
 'Kör Kemancı Ilvar':['Kör Kemancı','Gözüm yok ama teli duyarım. Senin nefesin akort dışı.','Tel koptu. Şarkı yarım kaldı.','I have no eyes, but I hear the string. Your breath is out of tune.','The string snapped. The song stays unfinished.'],
 'Islak Taşın Annesi':['Islak Taşın Annesi','Çocuklarım bu taşlarda uyur. Uyandırma onları.','Taş kurudu. Çocuklar sessiz.','My children sleep in these stones. Do not wake them.','The stone is dry. The children are quiet.'],
 'Son Mühürcü Dagan':['Son Mühürcü','Altı mühür vurdum. Yedincisini sana vuracağım.','Mühür kırıldı. Elim artık rahat.','I struck six seals. The seventh is for you.','The seal is broken. My hand can rest.'],
 'Kemik Katip Orrin':['Kemik Katip','Adını deftere yazdım bile. Tarihi boş bıraktım.','Defter kapandı. Senin satırın hâlâ boş.','Your name is already in my ledger. I left the date blank.','The ledger is shut. Your line is still empty.'],
 'Boğulmuş Çan Tora':['Boğulmuş Çan','Çanım suyun altında da çalar. Dinle.','Çan sustu. Su durgun.','My bell rings under water too. Listen.','The bell is silent. The water is still.'],
 'Su Gelini Maelis':['Su Gelini','Düğünüm hiç bitmedi. Sen de davetlisin.','Duvağımı suya bırakın.','My wedding never ended. You are invited.','Give my veil to the water.'],
 'Sessiz Kayıkçı':['Sessiz Kayıkçı','(Tek kelime etmez. Küreğini sana doğru çevirir.)','(Küreği bırakır. Su onu geri almaz.)','(He says nothing. He turns the oar toward you.)','(He lets the oar go. The water does not take it back.)'],
 'Taşkın Rahibe Hild':['Taşkın Rahibe','Taşkın gecesi dua ettim. Su yine geldi. Artık dua etmiyorum.','Su çekiliyor. Dua gibi.','I prayed the night of the flood. The water came anyway. I pray no more.','The water recedes. Like a prayer.'],
 'Midye Kral Ottar':['Midye Kral','Tacım kabuktan, tahtım çamurdan. Diz çök.','Kabuk çatladı. İçi boşmuş.','My crown is shell, my throne is mud. Kneel.','The shell cracked. It was empty inside.'],
 'Dipteki Koro':['Dipteki Koro','Biz bir kişiydik. Şimdi on iki sesiz.','Sesler birer birer susuyor.','We were one. Now we are twelve voices.','The voices fall silent, one by one.'],
 'Yosun Taçlı Senna':['Yosun Taçlı','Yosun beni sardı. Ben de seni saracağım.','Yosun bırakıyor beni. Soğuk.','The moss wrapped me. I will wrap you.','The moss lets me go. Cold.'],
 'Batık Piskopos Edvar':['Batık Piskopos','Kilisem battı, cemaatim kaldı. Sen yeni müminimsin.','Çan kulesi hâlâ yukarıda mı?','My church sank, my flock remained. You are my new believer.','Is the bell tower still up there?'],
 'Kızıl Örsçü Borr':['Kızıl Örsçü','Örsüm bin kılıç gördü. Hiçbiri senin kadar yumuşak değildi.','Örs soğudu. Ben de.','My anvil saw a thousand swords. None were as soft as you.','The anvil is cold. So am I.'],
 'Cüruf Ana Hekla':['Cüruf Ana','Ocaktan ne çıkarsa benim çocuğum. Sen de çıkacaksın, cüruf olarak.','Ocağı kimse söndürmesin.','Whatever leaves the furnace is my child. You will leave it as slag.','Let no one put out the furnace.'],
 'Pas Şövalyesi Tolvar':['Pas Şövalyesi','Zırhım paslandı, yeminim paslanmadı.','Yemin de pas tuttu sonunda.','My armour rusted. My oath did not.','The oath rusted too, in the end.'],
 'Erimiş Gelin Asta':['Erimiş Gelin','Yüzüğü erittiler, beni de. Damadım hâlâ ocakta bekliyor.','Duvak yandı. Bekleyen kalmadı.','They melted the ring, and me with it. My groom still waits in the furnace.','The veil burned. No one is left waiting.'],
 'Körük Devi Ymar':['Körük Devi','Bir nefesim ocağı yakar. İkincisi seni.','Körük boşaldı.','One breath lights the furnace. The second lights you.','The bellows are empty.'],
 'Çekiç Kardeşler':['Çekiç Kardeşler','Biri döver, öbürü sayar. Sayı sende bitecek.','Çekiçler aynı anda düştü. İlk kez.','One strikes, the other counts. The count ends with you.','The hammers fell together. For the first time.'],
 'Dökme Melek Lilja':['Dökme Melek','Beni kalıba döktüler, kanatlarım tutmadı. Seninki de tutmayacak.','Kalıp kırıldı. Hafifledim.','They poured me in a mould. My wings never held. Neither will yours.','The mould broke. I am lighter.'],
 'Ocak Bekçisi Eskil':['Ocak Bekçisi','Ateşi ben beklerim. Sen odun olacaksın.','Ateş artık kimin?','I keep the fire. You will be the wood.','Whose fire is it now?'],
 'Kemik Korist Ruven':['Kemik Korist','İlahim kemikten. Seninkini de koroya katacağım.','Nota düştü. Siz tamamlayın.','My hymn is bone. I will add yours to the choir.','The note fell. You finish it.'],
 'Çan Kulesi Hayaleti':['Çan Kulesi Hayaleti','Her saat başı birini çağırırım. Bu saat senin.','Saat durdu. Çan beklesin.','Every hour I call someone. This hour is yours.','The hour stopped. Let the bell wait.'],
 'Mezmurcu Selwyn':['Mezmurcu','Mezmurun son dizesi senin adın.','Son dize hiç yazılmamış.','The psalm ends with your name.','The last verse was never written.'],
 'Haç Taşıyan Sitra':['Haç Taşıyan','Sırtımdakini bir de sen taşı.','Yük indi. Omzum hâlâ eğri.','Carry what is on my back, then.','The weight is down. My shoulder is still bent.'],
 'Mum Ayini Ustası':['Mum Ayini Ustası','Ayin başladı. Kurban sensin, ben yalnız okurum.','Ayin yarıda kaldı. Kül kızacak.','The rite has begun. You are the offering. I only read.','The rite is broken off. The ash will be angry.'],
 'Kemik Org Çalan':['Org Çalan','Borularım kemik, nefesim ölüm. Dinle.','Org sustu. Katedral ilk kez sessiz.','My pipes are bone, my breath is death. Listen.','The organ is silent. The cathedral, quiet for once.'],
 'Son Vaiz Hilmar':['Son Vaiz','Vaazım bitti, dinleyen kalmadı. Sen son dinleyicisin.','Kimse amin demedi.','My sermon is over and no one is left. You are the last listener.','No one said amen.'],
 'Piskoposun Gölgesi':['Piskoposun Gölgesi','Piskopos yukarıda dua ediyor. Ben burada onun yapamadığını yaparım.','Gölge sahibine dönüyor.','The bishop prays above. Down here I do what he cannot.','The shadow returns to its owner.']},
 line(n,i){const a=this.L[n];if(!a)return '';return T16(a[i===0?1:2],a[i===0?3:4]);},
 /* --- 2) silahın anısı --- */
 TIT:[[600,'Mahzen Yorgunu','Cellar-Weary',.06],[200,'Kör Biçen','Blind Reaper',.04],[60,'Kan Tadan','Blood-Tasted',.02]],
 memo(it){if(!it||it.kind!=='gear'||it.slot!=='weapon')return null;const o=it.o518||null,k=it.k518||0,l=it.l518||null;
  let t=null,b=0;if(l){t=(this.L[l]?this.L[l][0]:l)+T16(' Susturan',' Silencer');b=.06;}
  for(const[n,tr,en,bb]of this.TIT)if(k>=n){if(!t)t=T16(tr,en);b=Math.max(b,bb);break;}
  return{o,k,l,t,b};},
 bonus(){const w=P&&P.eq&&P.eq.weapon,m=this.memo(w);return m?m.b:0;},
 /* --- 3) adlı seçkinler --- */
 N:['Brakk','Hrolf','Skeggi','Gorm','Velda','Ormr','Hjalm','Sterk','Gudny','Raska','Varg','Olvir','Rakka','Thrand','Hroa','Asvor','Bodvar','Frid','Gyrd','Ingulf','Jodd','Kolla','Lyrn','Mjoll','Nyr','Sindri','Tyra','Ubba','Vemund','Yngvar','Askel','Borka','Dyri','Eyra','Folki','Grjot','Hallveig','Skuli','Rannveig','Torfa'],
 AE:{hiz:['Çevik','Swift'],kalkan:['Kabuklu','Shelled'],ates:['Yanık','Burnt'],isin:['Kaybolan','Fading'],cagir:['Sürü Çağıran','Pack-Caller'],patla:['Kül Gebe','Ash-Swollen'],dev:['İri','Hulking']},
 elite(e){if(!e||!(e.rar>=1)||e.boss||e.lord||e.nem||e.ally||e.duel7||e.n518)return;const nm=pick(this.N);
  const a=e.afx&&e.afx.length&&this.AE[e.afx[0]],t=a?T16(a[0],a[1]):(e.title8||'');e.n518=nm;e.name=(t?t+' ':'')+nm;e.champ=e.champ&&e.name;},
 /* --- 4) intikamcı rütbesi --- */
 RK:[['Kinci','Grudge-Holder',1,1],['Kan Davacısı','Blood-Feuder',1.3,1.12],['Zincir Celladı','Chain Executioner',1.65,1.25]],
 RL:[['Seni hatırlıyorum. Sen beni unuttun.','I remember you. You forgot me.'],['İkinci kez. Bu sefer kemiğini saklayacağım.','The second time. This time I keep your bones.'],['Adını kül defterine üç kez yazdım. Sayfa doldu.','I have written your name in the ash ledger three times. The page is full.']],
 base(n){return String(n||'').replace(/^(İntikamcı|Kinci|Kan Davacısı|Zincir Celladı|Grudge-Holder|Blood-Feuder|Chain Executioner)\s+/,'').replace(/^(İntikamcı|Kinci|Kan Davacısı|Zincir Celladı)\s+/,'');},
 /* --- 5) Kül Günlüğü --- */
 sec(ms){return Math.max(1,Math.round(ms/1000));},
 floorLine(F){if(!F)return '';const s=this.sec(F.ms),k=F.k||0;let a;
  if(F.near)a=T16(`${k} düşman, ${s} saniye. Bir ara canın ipe asıldı.`,`${k} foes, ${s} seconds. At one point your life hung by a thread.`);
  else if(F.hits===0)a=T16(`${k} düşman, ${s} saniye. Tek yara almadın.`,`${k} foes, ${s} seconds. Not a single wound.`);
  else if(s<=45)a=T16(`${k} düşman, ${s} saniyede. Kül yetişemedi.`,`${k} foes in ${s} seconds. The ash could not keep up.`);
  else a=T16(`${k} düşman, ${s} saniye.`,`${k} foes, ${s} seconds.`);
  if(F.big>0)a+=' '+T16('En ağır darbe ','Heaviest blow ')+Math.round(F.big)+'.';return a;},
 runLine(R){if(!R)return '';const f0=R.f0||0,f1=R.f1||0,k=R.k||0,L=R.lords||[];const p=[];
  p.push(f1>f0?T16(`${f0||1}. kattan ${f1}. kata indin, ${k} düşman devirdin.`,`You went from floor ${f0||1} to ${f1} and felled ${k} foes.`):T16(`${f1}. katta kaldın, ${k} düşman devirdin.`,`You stayed on floor ${f1} and felled ${k} foes.`));
  if(L.length)p.push(T16(`${L.join(', ')} artık konuşmuyor.`,`${L.join(', ')} speak no more.`));
  if(R.nem)p.push(T16(`İntikamcın ${R.nem} toprağa döndü.`,`Your nemesis ${R.nem} went back to the dust.`));
  if(R.near)p.push(R.near>1?T16(`${R.near} kez ölümün kıyısından döndün.`,`${R.near} times you came back from the edge.`):T16('Bir kez ölümün kıyısından döndün.','Once you came back from the edge.'));
  if(R.died)p.push(T16(`Sonunda ${R.died} seni devirdi.`,`In the end ${R.died} brought you down.`));
  else p.push(T16('Kaleye yürüyerek döndün.','You walked back to the keep.'));return p.join(' ');}
};
/* ---- olaylar ---- */
ON.add('hurt',(dmg,src)=>{if(src)G518.src=src;const R=G518.run,F=G518.fl;if(F)F.hits++;return undefined;},-5,'g518h');
ON.add('preHit',(e,s,C)=>{if(!G518.on()||!e||!s||s.cosm||!s.key||!C)return;const b=G518.bonus();if(b>0)C.m=(C.m||1)*(1+b);
},-20,'g518p');
ON.add('kill',e=>{try{if(!e||!G518.on())return;const now=performance.now();G518.lk={n:e.name||(e.d&&e.d.n)||'',t:now,lord:e.lord&&e.lord.n};
 if(!inDungeon()||e.summon||e.ally||guestNet())return;const R=G518.run,F=G518.fl;if(R)R.k++;if(F)F.k++;
 const w=P.eq&&P.eq.weapon;if(w&&w.kind==='gear'){const m0=G518.memo(w);w.k518=(w.k518||0)+1;if(e.lord&&e.lord.n&&!w.l518)w.l518=e.lord.n;
  const m1=G518.memo(w);if(m1&&m1.t&&(!m0||m0.t!==m1.t))msg('<b style="color:#d4ba8a">'+esc(w.name||T16('Silahın','Your weapon'))+'</b> · '+T16('yeni unvan: ','new title: ')+'<i>'+esc(m1.t)+'</i>');}
 if(e.lord&&e.lord.n){if(R&&R.lords.indexOf(e.lord.n)<0)R.lords.push(e.lord.n);if(SET.g518s!==false){const ln=G518.line(e.lord.n,1);if(ln)after(1.4,()=>say(e.lord.n,[ln],'#'+((e.lord.c||0xd4ba8a).toString(16).padStart(6,'0'))));}}
 if(e.nem){const S=P.ng518||{r:0},rk=Math.min(2,S.r||0),lv=Math.max(2,(P.lvl||1)+rk);dropGold(Math.round(80*(1+(P.lvl||1)*.3)*(1+rk)),e.x,e.z);
  dropItem(makeGear(lv,Math.min(4,3+(rk>=2?1:0))),e.x+.8,e.z);if(R)R.nem=G518.base(e.name);P.ng518={r:0,n:''};
  banner(T16('Kan davası kapandı','The feud is over'),esc(G518.base(e.name))+T16(' bir daha dönmeyecek',' will not return'));}
}catch(x){console.warn('g518 kill',x);}},-10,'g518k');
/* 1) lord girişi: 46'nın lordSpawn'u w1Title gösterir; söz ondan sonra */
{const _ls=lordSpawn;lordSpawn=function(z){const r=_ls.apply(this,arguments);try{const l=z&&z.lord;if(G518.on()&&SET.g518s!==false&&l&&l.L){const ln=G518.line(l.L.n,0);
 if(ln)after(2.4,()=>{if(Z===z&&!P.dead)say(l.L.n,[ln],'#'+((l.L.c||0xd4ba8a).toString(16).padStart(6,'0')));});}}catch(x){}return r;};}
/* 2) düşen silah nerede, kimden düştüğünü yazar */
{const _di=dropItem;dropItem=function(it){try{if(G518.on()&&it&&it.kind==='gear'&&it.slot==='weapon'&&!it.o518&&inDungeon()&&Z.floor>0){const lk=G518.lk;
 it.o518={f:Z.floor,n:lk&&performance.now()-lk.t<600?String(lk.n).slice(0,40):''};}}catch(x){}return _di.apply(this,arguments);};}
{const _tf=tipFull;tipFull=function(S){const out=_tf.apply(this,arguments);try{if(!G518.on())return out;const m=G518.memo(S&&S.it);if(!m||(!m.o&&!m.k))return out;
 const L=[];if(m.o)L.push(m.o.n?T16(`${m.o.f}. katta ${esc(m.o.n)} düşürdü.`,`Dropped by ${esc(m.o.n)} on floor ${m.o.f}.`):T16(`${m.o.f}. katta bulundu.`,`Found on floor ${m.o.f}.`));
 if(m.k)L.push(T16(`${m.k} can aldı.`,`Has taken ${m.k} lives.`));if(m.l)L.push(T16(`${esc(m.l)} bu silahla devrildi.`,`${esc(m.l)} fell to this blade.`));
 const h='<div class="mem518">'+(m.t?'<b>'+esc(m.t)+'</b>'+(m.b?' <small>+%'+Math.round(m.b*100)+T16(' hasar',' damage')+'</small>':''):'')+'<p>'+L.join(' ')+'</p></div>';
 const at=out.indexOf('<div class="acts">');return at<0?out+h:out.slice(0,at)+h+out.slice(at);}catch(x){return out;}};}
/* 3) adlı seçkinler: en dış sarmalayıcı (78_r3 adı koyduktan sonra) */
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&G518.on()&&e.title8&&!guestNet())G518.elite(e);}catch(_){}return e;};}
/* 4) intikamcı: ölümde rütbe, doğuşta güç ve söz (61 doğuşu 1,8 sn sonra yapar; 2 Hz denetim) */
{const _pd=playerDie;playerDie=function(){const was=P.dead,src=G518.src,prev=P.ng518;const r=_pd.apply(this,arguments);try{
 if(!was&&P.dead&&G518.on()&&!guestNet()&&P.nem){const S=prev||{r:0,n:''};const b=G518.base(P.nem.n);
  if(src&&src.nem&&S.n){P.ng518={r:Math.min(2,(S.r||0)+1),n:S.n};P.nem.n=S.n;}else P.ng518={r:0,n:b};P.nem.n=P.ng518.n;
  const R=G518.run;if(R)R.died=G518.base(src&&src.name||P.nem.n);}}catch(x){}return r;};}
XTICK.push(dt=>{if((G518.tk-=dt)>0)return;G518.tk=.5;try{if(!G518.on()||!Z||Z.kind!=='dungeon'||!Z.enemies)return;
 for(const e of Z.enemies){if(!e.nem||e.dead||e.r518)continue;e.r518=1;const S=P.ng518||{r:0,n:''},i=Math.min(2,S.r||0),K=G518.RK[i];
  e.max*=K[2];e.hp=e.max;e.dmg*=K[3];e.name=T16(K[0],K[1])+' '+(S.n||G518.base(e.name));e.champ=e.name;
  if(SET.g518s!==false)after(.8,()=>{if(!e.dead)say(e.name,[T16(G518.RL[i][0],G518.RL[i][1])],'#ff6a4a');});}
 /* kıl payı: canın %15 altına inip 5 sn yaşarsan */
 const F=G518.fl,lo=P.hp>0&&ST.maxHp&&P.hp/ST.maxHp<.15;if(F){if(lo&&!F.lowT)F.lowT=performance.now();if(!lo&&F.lowT){if(performance.now()-F.lowT>1500){F.near=1;if(G518.run)G518.run.near++;}F.lowT=0;}}
}catch(x){}});
/* 5) Kül Günlüğü: iniş başı, kat başı, dönüş */
ON.add('floor',n=>{try{if(!G518.on()||!realFloor(Z))return;if(!G518.run)G518.run={f0:Z.floor,f1:Z.floor,k:0,lords:[],near:0,nem:'',died:'',t:Date.now()};
 G518.run.f1=Math.max(G518.run.f1,Z.floor);G518.fl={f:Z.floor,t0:performance.now(),k:0,hits:0,big:0,near:0,lowT:0};}catch(x){}},-10,'g518f');
ON.add('hit',(e,s,dmg)=>{const F=G518.fl;if(F&&s&&s.key&&dmg>F.big)F.big=dmg;},-30,'g518b');
{const _wt=w1Title;w1Title=function(n,sub){try{if(G518.on()&&n==='KAT TEMİZLENDİ'&&G518.fl&&Z&&G518.fl.f===Z.floor){const F=G518.fl;F.ms=performance.now()-F.t0;const l=G518.floorLine(F);if(l)sub=(sub?sub+' · ':'')+l;}}catch(x){}return _wt.call(this,n,sub);};}
/* kaleye dönüş: switchZone sıcak, sarmalamak yerine kare başında bölge değişimine bakılır (tek karşılaştırma) */
{let lz=null;XTICK.push(()=>{if(Z===lz)return;const from=lz,z=lz=Z;try{if(G518.on()&&z===TOWN&&from&&from.kind==='dungeon'&&G518.run){const R=G518.run;G518.run=null;G518.fl=null;
 if(R.k>0||R.f1>R.f0||R.died){const t=G518.runLine(R);P.kg518=(P.kg518||[]);P.kg518.unshift({d:Date.now(),t,f:R.f1});P.kg518.length=Math.min(P.kg518.length,12);
  msg('<b style="color:#b89b6a">'+T16('İniş Günlüğü','Descent Journal')+'</b> · '+esc(t));}}}catch(x){}});}
XP.kg518={t:'İniş Günlüğü',html(){const L=P.kg518||[];if(!L.length)return '<p class="kg518e">'+T16('Henüz yazılmış bir iniş yok. Aşağı in, kale dönüşünü yazar.','No descent written yet. Go down; the keep writes your return.')+'</p>';
 return '<ol class="kg518">'+L.map(x=>'<li><b>'+T16('En derin ','Deepest ')+(x.f|0)+'</b><p>'+esc(x.t)+'</p></li>').join('')+'</ol>';}};
try{const c=HUB26.find(c=>c[2].some(it=>it[0]==='x:sig63'))||HUB26[HUB26.length-1];if(!c[2].some(it=>it[0]==='x:kg518'))c[2].push(['x:kg518','❖','İniş Günlüğü','İnişlerinin kısa hikâyesi']);}catch(e){}
