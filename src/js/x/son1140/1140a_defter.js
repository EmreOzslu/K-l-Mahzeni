/* 1140a · Gerçek son (öneri 48): hikâye kapanır, kayıt mühürlenir, yeni oyun aynı kalenin otuz yıl sonrasında başlar.
   Açılış   Kül Kalbi bir kez yenilince Kodeks'in Hikâye sayfasında "Son günü başlat" çıkar.
   Son gün  yedi kişi veda sözü söyler (sözler kaydın kendisinden gelir). Üçüyle konuşan, kuyu başındaki son taşta dört akıbetten birini seçer.
              kapak  kapağı döktür           → otuz yıl sonra kırık kapak, az kül, daha dayanıklı düşman, daha çok nadir eşya
              acik   kolu çevirmeye devam     → büyük vinç, dolu ambar, her gün biriken kül, daha çok deneyim
              nobet  aşağıda kal              → kuyu ağzında halatın; altı günde bir ölümden çeken bir el
              ilsa   Ilsa'yı çıkar (10 sayfa) → kül diner; Ilsa kalededir, günde bir inişine can verir
   Mühür    kayıt silinmez ve bozulmaz: açılınca son sayfa, otuz yıl sonrası ya da "mührü kır" sorulur. Kırılırsa oyun kaldığı yerden sürer.
   Miras    yeni karakter boş bir yuvada açılır; eski dünyadan yalnız P.k1140.m taşınır.
   Kayıt P.k1140={g,v:{ad:1},son,muh,kir,m,al,el,ng}. Kapatma: ?c1140=0; ortak oyunda durur. */
PERSIST.push('k1140');
const SON1140=(()=>{
 const T=(a,b)=>T16(a,b),t2=o=>T(o[0],o[1]),C=CK1078,AK=acik710(1140)&&C.AK,ANA='km_miras1140',GER=3;
 const on=()=>AK&&!!P&&C.on(),dizi=v=>Array.isArray(v)?v:[],say=v=>Number.isFinite(+v)?+v:0,nes=v=>v&&typeof v==='object'?v:{};
 function rec(){let r=P.k1140;if(!r||typeof r!=='object')r=P.k1140={};if(!r.v||typeof r.v!=='object')r.v={};return r;}
 /* kayıtta gerçekten ne olduysa; hiçbir alan zorunlu değil */
 function olan(){const r=nes(P.k1078),k=nes(P.k1094),s=nes(P.k1130),d=nes(P.k1092);return{ad:P.name,cls:P.cls,lvl:P.lvl|0,kat:say(P.maxFloor)|0,olum:say(P.deaths)|0,gun:say(r.g)|0,kul:say(r.kul),amb:r.amb>=0?+r.amb:60,atl:say(r.atl)|0,mur:say(r.mur)|0,
   ekip:dizi(r.oluU).filter(x=>typeof x==='string'),olu:dizi(nes(P.halk721).olu).map(o=>o&&o.n).filter(Boolean),as:dizi(k.eski).filter(e=>e&&e.as!=null&&e.as!==false).length,
   cirak:s.c&&s.c.ad||'',kusak:dizi(s.a).length,dik:['R','L','B'].filter(y=>d[y]).length,kansiz:nes(P.k1133).bit?1:0,yil7:nes(P.k1103).y?1:0,usta:Object.keys(nes(nes(P.us1134).l)).length,sondaj:say(nes(P.k1135).n)|0,not:Object.keys(nes(P.notes)).length};}
 const liste=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+T(' ve ',' and ')+L[L.length-1];
 const AKI={
  kapak:{n:['Kapağı döktür','Cast the lid'],d:['Kuyunun üstü bir daha örtülür. Bu sefer dilimleri sen sayarsın.','The well is covered again. This time you count the segments.'],o:['Otuz yıl sonra: az kül, aç bir kuyu.','Thirty years on: little ash, a hungry well.'],s:['Kapak o akşam indi. Sekiz dilim, altmış dört perçin. Sonuncuyu sen çaktın. Sesi aşağıda uzun sürdü.','The lid came down that evening. Eight segments, sixty-four rivets. You drove the last one. It rang for a long time below.']},
  acik:{n:['Kolu çevirmeye devam','Keep the crank turning'],d:['Hiçbir şeyi kapatmazsın. Yarın sabah kafes yine iner.','You close nothing. Tomorrow morning the cage goes down again.'],o:['Otuz yıl sonra: dolu ambar, dizde kül.','Thirty years on: full granaries, ash to the knee.'],s:['Kolu kimse durdurmadı. Ertesi sabah kafes her zamanki saatinde indi. İçinde üç kişi vardı, biri ilk kez iniyordu.','No one stopped the crank. The next morning the cage went down at its usual hour. Three people were in it, one of them for the first time.']},
  nobet:{n:['Aşağıda kal','Stay below'],d:['Kalbin yerinde biri durmalı. İp bir kişilik.','Someone has to stand where the heart was. The rope holds one.'],o:['Otuz yıl sonra: aşağıda hâlâ biri var.','Thirty years on: someone is still down there.'],s:['İndiğini gördüler. Kimse beklemedi, çünkü beklemeyin demiştin. Halatı kesmeye de kimse yanaşmadı.','They saw you go. No one waited, because you had told them not to. No one would cut the rope either.']},
  ilsa:{n:['Ilsa’yı çıkar','Bring Ilsa up'],d:['On sayfanın hepsi aynı kişiyi anlatıyordu. Hâlâ orada.','All ten pages were about one person. She is still there.'],o:['Otuz yıl sonra: kül yok. Ilsa var.','Thirty years on: no ash. Ilsa is here.'],s:['Ilsa yukarı çıktı. Gözlerini kıstı, yağan şeyin yağmur olup olmadığını sordu. Küldü. Akşama doğru o da kesildi.','Ilsa came up. She squinted and asked if that was rain falling. It was ash. Towards evening that stopped too.'],sart:o=>o.not>=10}};
 const acikMi=k=>!AKI[k].sart||!!AKI[k].sart(olan());
 /* veda sözleri: ilk tutan koşul söylenir */
 const VEDA={
  Hollis:[[o=>o.sondaj>0,['Sana ipi anlattım, değil mi? İyi. O zaman ben de bir şey bıraktım demektir.','I told you about the rope, did I not? Good. Then I have left something behind too.']],[()=>1,['Bu kuyunun açıldığı günü gördüm. Kapandığını görmeyi beklemiyordum. Hâlâ beklemiyorum, darılma.','I saw the day this well was opened. I never expected to see it end. I still do not, no offence.']]],
  Unn:[[o=>o.olu.length>2,['Komşularımın yarısı defterde. Sen de git, ama defterin öbür tarafına bir şey yaz.','Half my neighbours are in that book. Go, then, but write something on the other side of the page.']],[()=>1,['Otuz yıldır o deliğe bakıyorum. Bugün sana baktım. Fark ettin mi?','I have looked at that hole for thirty years. Today I looked at you. Did you notice?']]],
  Asger:[[o=>o.as>0,['Senin sözünle asılanların adları aynı sayfada. Doğru muydu diye bir sütun açmadım. İsteyen olmadı.','The names of those hanged on your word are on one page. I made no column for whether it was right. No one asked for one.']],[o=>o.olum>20,o=>[`Defterde adın ${o.olum} kere geçiyor. Hep aynı satıra yazmaktan kâğıt delindi.`,`Your name is in the ledger ${o.olum} times. I wrote on the same line so often that the paper gave way.`]],[()=>1,['Bugünün tarihini iki kere yazdım. Elim durmak istemedi.','I wrote today’s date twice. My hand did not want to stop.']]],
  Dagny:[[o=>o.amb<25,['Ambarın dibini görüyorum. Bunu konuşmak için kötü bir gün seçtin.','I can see the bottom of the granary. You chose a poor day for this talk.']],[()=>1,['Konsey yedi kişi. Hiçbirimiz senin yerine imza atamayız. Denedik, mürekkep tuttu, imza tutmadı.','There are seven of us on the Council. None of us can sign in your place. We tried. The ink held, the signature did not.']]],
  Vali:[[o=>o.atl>0,o=>[`${o.atl} kişi sen dönüyorsun diye atladı. Onlara da veda edecek misin?`,`${o.atl} people jumped because you come back. Will you say goodbye to them as well?`]],[o=>o.kul>50,['Kül dizime geldi. Kapat şunu. Yalvarmıyorum, boyumu söylüyorum.','The ash is up to my knee. Close it. I am not begging. I am telling you my height.']],[()=>1,['Yirmi üç yıldır kapatın diyorum. Biri dinlerse ne yaparım, hiç düşünmedim.','I have been saying close it for twenty-three years. I never thought about what I would do if someone listened.']]],
  Bodil:[[o=>o.cirak,o=>[`${o.cirak} sabah iki tabak aldı. Birini senin yerine koydu. Söylememi istemedi.`,`${o.cirak} took two plates this morning and set one at your place. I was not meant to tell you.`]],[()=>1,['Aç gidilmez. Neye gidiyorsan git, önce bunu ye. Ekmeğin dibi yanık, orasını bırak.','No one leaves hungry. Go wherever you are going, but eat this first. The bottom is burnt. Leave that part.']]],
  Odd:[[o=>o.kat>=100,o=>[`Bugünün haberi sensin. “${o.kat}. kat” diyeceğim, sonra susacağım. Gerisini soran olursa sana yollarım.`,`You are today’s news. I will say “floor ${o.kat}” and then stop. If anyone asks for the rest, I will send them to you.`]],[()=>1,['Meydanda ne bağırayım? “Gidiyor” mu, “bitiyor” mu? İkisi farklı fiyat.','What do I shout in the square? “Leaving” or “ending”? They cost different.']]]};
 const veda=n=>{const o=olan(),v=(VEDA[n]||[]).find(q=>q[0](o));if(!v)return '';return t2(typeof v[1]==='function'?v[1](o):v[1]);};
 const veN=()=>Object.keys(rec().v).filter(n=>VEDA[n]).length,yasar=()=>{const o=new Set(olan().olu);return Object.keys(VEDA).filter(n=>!o.has(n));},gerek=()=>Math.min(GER,yasar().length);
 /* defterin son sayfası */
 function sayfa(k,o){o=o||olan();const L=[t2(AKI[k].s)],E=(c,a,b)=>{if(c)L.push(T(a,b));};
  E(1,`${o.gun} gün, ${o.kat} kat, ${o.olum} ölüm. Asger üçünü de yazdı, toplamını almadı.`,`${o.gun} days, ${o.kat} floors, ${o.olum} deaths. Asger wrote down all three and did not add them up.`);
  if(o.olu.length)E(1,o.olu.length>4?`Kaleden ${o.olu.length} kişi eksildi. İlki ${o.olu[0]}, sonuncusu ${o.olu[o.olu.length-1]}.`:`Kaleden eksilenler: ${liste(o.olu)}.`,o.olu.length>4?`The keep lost ${o.olu.length} people. The first was ${o.olu[0]}, the last ${o.olu[o.olu.length-1]}.`:`Those the keep lost: ${liste(o.olu)}.`);else E(1,'Kaleden kimse eksilmedi. Asger bu satırı iki kere okudu.','The keep lost no one. Asger read that line twice.');
  E(o.as,`Senin sözünle ${o.as} kişi asıldı. Sayfada başka bilgi yok.`,`${o.as} ${o.as>1?'people were':'person was'} hanged on your word. The page says nothing more.`);
  E(o.atl,`${o.atl} kişi dönerim sanıp atladı. Dönmediler.`,`${o.atl} jumped, thinking they would come back. They did not.`);
  E(o.ekip.length,`Kazıdan çıkmayan ustalar: ${liste(o.ekip.slice(-4))}.`,`Foremen who never came up: ${liste(o.ekip.slice(-4))}.`);
  E(o.kansiz,'Elli kat kimseyi öldürmeden inildiği de yazıyor. Kenarına biri “hadi canım” diye not düşmüş.','It also says that fifty floors were once walked without a killing. Someone wrote “surely not” in the margin.');
  E(o.dik,'Bedeninde sana ait olmayan bir parça vardı. Terzi hiç para istemedi.','Part of your body was not yours. The tailor never asked to be paid.');
  E(o.yil7,'Yıl 7 sayfasında tek bir gece duruyor. Onu sen seçtin.','One night stands on the Year 7 page. You chose it.');
  E(o.usta,`${o.usta} usta bildiğini sana bıraktı. Sen kime bıraktın, yazmıyor.`,`${o.usta} ${o.usta>1?'masters':'master'} left you what they knew. To whom you left it is not written.`);
  E(o.kusak,'Bu adla kuyuya inen ilk kişi sen değildin. Pervazda yer kalmadı.','You were not the first to go down under this house. There is no room left on the door frame.');
  E(o.cirak,`${o.cirak} pervazın önünde uzun süre durdu. Sonra kendi boyunu kendi çizdi.`,`${o.cirak} stood before the door frame for a long time, then marked their own height.`);
  E(o.kul>60,'O gün sokaklarda diz boyu kül vardı.','That day the ash in the streets was knee-deep.');
  return L;}
 function mirasYap(k){const o=olan(),e=nes(P.k1140).m,L=e?dizi(e.eski).concat([[e.ad,e.son]]).slice(-5):[];
  return{v:1,son:k,ad:String(o.ad||'').slice(0,24),cls:o.cls,lvl:o.lvl,kat:o.kat,olum:o.olum,gun:o.gun,olu:o.olu.length,as:o.as,cirak:String(o.cirak||'').slice(0,24),sil:P.eq&&P.eq.weapon?String(P.eq.weapon.name||'').slice(0,48):'',yil:60+30*L.length,eski:L};}
 const gecerli=m=>!!(m&&typeof m==='object'&&m.v===1&&Object.hasOwn(AKI,m.son)&&typeof m.ad==='string'&&Object.hasOwn(CLASSES,m.cls));
 function muhurle(k){const r=rec(),m=mirasYap(k);r.son=k;r.muh=1;r.kir=0;r.g=0;r.sy=sayfa(k);r.ms=m;save();bekleyen(m);return m;}
 function bekleyen(m){try{localStorage.setItem(ANA,JSON.stringify({t:Date.now(),m}));}catch(e){}}
 function bekle(){try{const q=JSON.parse(localStorage.getItem(ANA)||'null');return q&&gecerli(q.m)?q:null;}catch(e){return null;}}
 const birak=()=>{try{localStorage.removeItem(ANA);}catch(e){}};
 const miras=()=>{const m=P&&P.k1140&&P.k1140.m;return gecerli(m)?m:null;};
 const hak=()=>!!(P&&(P.heartDone||P.ngp>0)),bitik=()=>!!(P&&P.k1140&&P.k1140.muh&&!P.k1140.kir);
 /* Kodeks > Hikâye altındaki satır */
 function kart(){if(!on()||!hak())return '';const r=rec();if(r.muh)return '';return `<div class="xheart sn-k"><b>${T('Son gün','The last day')}</b><p>${r.g?T(`Kalede vedalaş, sonra kuyu başındaki son taşa git. Konuştuğun: ${veN()}/${gerek()}`,`Say your goodbyes, then go to the last stone by the well. Spoken to: ${veN()}/${gerek()}`):T('Hikâyeyi kapatır. Seçimini yapıp mührü basana kadar vazgeçebilirsin.','Closes the story. You can turn back until you choose and set the seal.')}</p><button class="btn" data-sn="${r.g?'vaz':'bas'}">${r.g?T('Vazgeç','Turn back'):T('Son günü başlat','Begin the last day')}</button></div>`;}
 if(AK){document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-sn]');if(!b||!on()||!hak())return;const r=rec();if(b.dataset.sn==='bas'&&!r.muh){r.g=1;r.v={};save();closePanel();banner(T('Son gün','The last day'),T('Kalede vedalaş, sonra kuyu başına dön','Say your goodbyes, then return to the well'));sfx('chapel');}else if(b.dataset.sn==='vaz'){r.g=0;save();closePanel();msg(T('Bugün değil.','Not today.'));}});
  ON.add('kill',e=>{if(e&&e.heart&&on())after(7,()=>msg(`<b style="color:#e0c890">${T('Kodeks, Hikâye','Codex, Story')}</b> · ${T('hikâyeyi artık kapatabilirsin','you can now close the story')}`));},-460,'son1140');}
 return{T,t2,AK,on,rec,olan,AKI,VEDA,acikMi,veda,veN,yasar,gerek,sayfa,mirasYap,gecerli,muhurle,bekleyen,bekle,birak,miras,hak,bitik,kart,C};
})();
