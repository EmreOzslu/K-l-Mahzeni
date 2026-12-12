/* ================= DALGA 4: hikâye omurgası (4 perde) · sinematik açılış · ilk 10 dakika ================= */
PERSIST.push('story','tut');
/* --- 12) 4 perdelik hikâye: giriş · ihanet (25. kat) · patron öncesi · sonsöz --- */
const STORY=[
 {pro:[['Anlatıcı','Kül ilk yağdığında kimse korkmadı. Sıcaktı. Çocuklar avuçlarına aldı.'],['Anlatıcı','Sonra ateş aşağıdan konuşmaya başladı. Mahzenin kapısı her sabah biraz daha açık bulundu.'],['Demirci Aldrek','O kapıyı ben mühürledim. Üç kez. Aşağıda kim varsa… dışarı çıkmak istemiyor. Bizi içeri çağırıyor.']],
  mid:[['Gölge','Kralı devireceğini mi sanıyorsun? Vorh tahtını korumuyor. Kapıyı tutuyor.'],['Anlatıcı','Muhafızın küllerinde bir mühür parçası: Ozan\'ın damgası. Kapıyı ilk açan da oydu.']],
  pre:[['Mezar Kralı Vorh','Yukarıda hâlâ yağmur yağıyor mu? Ben unuttum. Kül her şeyi unutturur.']],
  epi:[['Mezar Kralı Vorh','Ben… kapıyı tutuyordum. Şimdi kim tutacak?'],['Anlatıcı','Taht boşaldı. Kül durmadı. Daha aşağıdan, boğuk bir çan sesi geliyor.']]},
 {pro:[['Anlatıcı','Boğuk Katakomblar: kazancıların ateşi söndürmek için suyu saldığı yer.'],['Rahibe Ilse\'nin Sesi','Ateşi boğmak için kardeşlerimi boğdum. Su yetmedi. Hiçbir zaman yetmez.']],
  mid:[['Gölge','Ilse ateşi durdurmaya çalıştı. Kasaban ona ne yaptı, biliyor musun? Kapıları üstüne kilitledi.'],['Anlatıcı','Kilidin üstündeki isim tanıdık: Kül Kalesi Konseyi. Ve altında, küçük, Gözcü Aldis\'in işareti.']],
  pre:[['Boğulmuş Rahibe Ilse','Islak taşa basma. Ağlayan biziz.']],
  epi:[['Boğulmuş Rahibe Ilse','Su beni affetti. Sen etme.'],['Anlatıcı','Katakombların dibi kızıl ışıkla yanıyor. Biri aşağıda, külü dövüyor.']]},
 {pro:[['Anlatıcı','Kızıl Dökümhane. Kül burada eritildi, zırha, kılıca, kasabanın zenginliğine döküldü.'],['Demirci Aldrek','Evet. Ben de burada çıraktım. Kethra Ana\'nın elinden öğrendim her şeyi. Bilmiyordum demeyeceğim.']],
  mid:[['Gölge','Kuşandığın zırhın her halkası bir yakarıştan. Kasaba seni bunun için gönderdi: ocağı yeniden yakman için.'],['Anlatıcı','Ozan\'ın çekici muhafızın elinde. İhanet ikiye bölündü: kapıyı açan da, kapatan da oydu.']],
  pre:[['Demirci Ana Kethra','Gel evlat. Senin de içinde biraz kül var. Hepimizin var.']],
  epi:[['Demirci Ana Kethra','Ocağı söndürebilirsin. Ama yaktığı şeyi geri getiremezsin.'],['Anlatıcı','Örsün altında bir merdiven. Kemiklerden örülmüş bir katedrale iniyor.']]},
 {pro:[['Anlatıcı','Kemik Katedrali. Kül\'ün ilk vaazının verildiği yer.'],['Kül Piskoposu Aurel','Sizi korkutmak istemedim. Hatırlatmak istedim. Kül, unuttuğunuz her şeydir.']],
  mid:[['Gölge','Aldis bozkırda fırtınayı saydı: yedi gün, yedi gece. Aurel\'in emriyle. Kervanları o yönlendirdi.'],['Anlatıcı','Herkes bir parça kapıyı açtı. Kimse tamamını değil. Asıl soru şu: kim kapatacak?']],
  pre:[['Kül Piskoposu Aurel','Son kez soruyorum: hatırlamak mı istiyorsun, yoksa yeniden unutmak mı?']],
  epi:[['Kül Piskoposu Aurel','Ateş sönüyor… ve ben hatırlıyorum. Hepsini. Ne kadar ağırmış.'],['Anlatıcı','Kül yağmuru durdu. Kasabada ilk kez gerçek bir yağmur yağıyor. Taşlar ıslak. Bu kez kimsenin gözyaşı değil.']]}];
function w4Story(a,k){X3();P.story=P.story||{};const id=a+':'+k;if(P.story[id])return;const S=STORY[a]&&STORY[a][k];if(!S)return;P.story[id]=1;after(k==='pro'?2.5:1.2,()=>{for(const[n,l]of S)say(n,[l],n==='Anlatıcı'?'#c9b48a':n==='Gölge'?'#ff6a4a':'#ffb060');});save();}
{const _ef4=enterFloor;enterFloor=function(f,s){const b=Z;_ef4(f,s);if(Z===b||!Z||guestNet()||!realFloor(Z))return;const a=Z.act;if(Z.ff===1)w4Story(a,'pro');if(Z.ff===FLOORS_PER_ACT)w4Story(a,'pre');if(Z.ff===1&&!(P.tut&&P.tut.boss))w4FirstFloor(Z);};}
{const _k4=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_k4(e,s,i);if(!e||w||!Z||!realFloor(Z))return;if(e.mid)w4Story(Z.act,'mid');else if(e.boss&&Z.boss)w4Story(Z.act,'epi');if(e.w4gate)w4GateDown(e);};}
/* --- 13) Sinematik açılış (yalnızca yeni karakter) --- */
function w4Intro(done){let o=document.getElementById('w4intro');if(!o){o=document.createElement('div');o.id='w4intro';document.body.appendChild(o);}
 const L=['Kül ilk yağdığında kimse korkmadı.','Sıcaktı. Çocuklar avuçlarına aldı.','Sonra ateş aşağıdan konuşmaya başladı.'];
 o.innerHTML='<div class="rain"></div>'+L.map((t,i)=>`<p style="animation-delay:${.6+i*2.4}s">${t}</p>`).join('')+'<h1 style="animation-delay:8s">KÜL MAHZENİ</h1><button class="sk">Geç ›</button>';o.classList.add('on');
 try{sfx('bell');setTimeout(()=>sfx('thunder'),5200);}catch(e){}
 let fin=false;const end=()=>{if(fin)return;fin=true;o.classList.add('out');setTimeout(()=>{o.remove();done&&done();},900);};o.querySelector('.sk').onclick=end;o.onclick=e=>{if(e.target===o)end();};setTimeout(end,11500);}
{const _sg=startGame;startGame=function(p,fresh){_sg.apply(this,arguments);if(fresh){X3();P.tut={mv:0,k:0,pot:0,sa:0,boss:0,ox:P.x,oz:P.z};w4Intro(()=>{say('Demirci Aldrek',['Uyandın demek. Mahzenin kapısı yine açık. Kasabanın güneyindeki portal seni doğrudan girişe götürür.','Yanına iksir al. Aşağıda kimse sana su vermez.'],'#ffb060');});}};}
/* --- ilk 10 dakika: rehber hedefler + sahnelenmiş ilk karşılaşma --- */
const TUT=[['mv','Etrafı keşfet (hareket et)'],['k','3 düşman öldür'],['pot','Bir iksir iç'],['sa','Art arda vurarak bir KOMBO süper hareketi tetikle'],['boss','Kapı Bekçisi Hask\'ı yen']];
function w4TutStep(k){if(!P.tut||P.tut[k]===1)return;P.tut[k]=1;const d=TUT.find(t=>t[0]===k);if(d){msg('<b style="color:#9fe07a">✓ '+d[1]+'</b>');sfx('ui_tab');}if(TUT.every(t=>P.tut[t[0]]===1)){P.tut.done=1;after(1,()=>{banner('İlk Adımlar tamamlandı','Artık mahzen seni tanıyor');sfx('vo_lvl');dropGold(80,P.x+1,P.z);});}save();}
{const _fl=flask;flask=function(i){const n=P.fl&&P.fl[i];_fl(i);if(P.fl&&P.fl[i]<n)w4TutStep('pot');};}
{const _sa=saCast;saCast=function(i){const c=SACD[i]||0;_sa(i);if(!(c>0)&&(SACD[i]||0)>0)w4TutStep('sa');};}
{const _k5=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_k5(e,s,i);if(!e||w||!P.tut||P.tut.done)return;P.tut.kc=(P.tut.kc||0)+1;if(P.tut.kc>=3)w4TutStep('k');};}
XTICK.push(()=>{const t=P&&P.tut;if(!t||t.done||MODE!=='play')return;if(t.mv!==1&&Math.hypot(P.x-(t.ox||0),P.z-(t.oz||0))>10)w4TutStep('mv');});
{const _xh4=xhud;xhud=function(dt){_xh4(dt);const el=$('#xhud');const t=P&&P.tut;let ex=el&&el.querySelector('.xtut');if(!el)return;if(!t||t.done){if(ex)ex.remove();return;}const nx=TUT.find(q=>t[q[0]]!==1);const s=nx?'➤ '+nx[1]:'';if(!ex){el.insertAdjacentHTML('afterbegin',`<span class="xc x2 xtut" style="color:#9fe07a"></span>`);ex=el.querySelector('.xtut');}if(ex.textContent!==s)ex.textContent=s;};}
function w4FirstFloor(z){const r=z.rooms[Math.min(2,z.rooms.length-1)];if(!r)return;const p=randIn(z,r,1.5)||{x:r.cx+.5,z:r.cy+.5};const big=ACTS[z.act].mobs.filter(m=>ENEMY[m]&&(ENEMY[m].sc||1)>=1.15);
 const e=spawnEnemy(z,pick(big.length?big:ACTS[z.act].mobs),p.x,p.z,2,{});if(!e)return;e.w4gate=1;e.name='Kapı Bekçisi Hask';e.champ=e.name;e.max*=2.2;e.hp=e.max;if(e.rig)e.rig.root.scale.multiplyScalar(1.35);e.r*=1.3;
 z.labels.push({x:p.x,y:3.2,z:p.z,t:'☠ Kapı Bekçisi Hask',sub:'ilk sınavın'});z.w4g={x:p.x,z:p.z,e};}
XTICK.push(()=>{const g=Z&&Z.w4g;if(!g||g.seen||!P)return;if(Math.hypot(P.x-g.x,P.z-g.z)<10){g.seen=1;try{cine(1.8);}catch(_){}hitstop(.3);shake(.5);sfx('bgrowl');w1Title('Kapı Bekçisi Hask','Mahzenin ilk kapısı');say('Kapı Bekçisi Hask',['Ozan seni mi gönderdi? Kapıyı kapatmaya mı? Ha! Kapı içeriden açılır, evlat.'],'#ff6a4a');}});
function w4GateDown(e){SLOW=Math.max(SLOW||0,.9);hitstop(.4);shake(.9);bigMsg('İLK KAN','#ff5a3a');sfx('elitekill');for(let k=0;k<3;k++)after(.2*k,()=>fireBurst(e.x+R(-1,1),.6,e.z+R(-1,1),1.2));after(.6,()=>{dropItem(makeGear(Math.max(2,Z.alvl+1),3),e.x,e.z);w4TutStep('boss');});}
SYSL.push(['❡','Hikâye','4 perde: Kül Mahzeni, Boğuk Katakomblar, Kızıl Dökümhane, Kemik Katedrali. Her bölümün girişi, 25. kattaki ihaneti, patron öncesi ve sonrası anlatılır. Yanık sayfalar ve davetiyeler dünyanın hikâyesini tamamlar.',null]);
