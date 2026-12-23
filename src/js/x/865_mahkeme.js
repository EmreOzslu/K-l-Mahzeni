/* 865 · Kemik Mahkemesi: öldürdüklerin seni yargılar, en çok kullandığın beceri bir kat susar.
   Oyun boyunca nasıl dövüştüğün tutulur (hangi beceri kaç kez, uzak mı yakın mı, iksir, takla, pusu, tür tür ölüler). Yeterince ölü birikince, katın
   ilk dövüşlerinden biri bitip ortalık susunca temizlediğin odanın zemininden kemikten bir mahkeme yükselir: kürsüde en güçlü kurbanın, üç tanık, her ölü için bir kafatası. Tanıkların ikisi doğru, biri yalan söyler;
   sözler gerçek kayıttan kurulur. Üç savunma var:
     boyun eğ       · beceri bu kat mühürlü, sonraki 3 kat %30 sert döner
     yalancıyı bul  · doğru: ceza katın yarısında biter, yalancı eşya bırakır · yanlış: ikinci becerin de mühürlenir
     yargıcı indir  · yargıç kürsüden iner; devirirsen mühür kırılır, ganimeti senindir
   Çekip gidersen gıyabında hüküm: mühür var, karşılığı yok. Temel saldırı hiç mühürlenmez. Mahkeme yalnız olanı yargılar: ortak oyunda kurulmaz, mühür de uyumaz bekler.
   Patron, muhafız (5'in katları), el yapımı, eğitim ve yarış katlarında yok. İlk duruşma en erken 3. kat, sonra en az 5 kat arayla.
   Mühür, becerinin bekleme süresinde yaşar: yeni sarmalayıcı yok. Sahne: 866. Kayıt: P.mah865. Kapatma: ?c865=0 */
PERSIST.push('mah865');
const MAH865=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(865),EL=['phys','fire','cold','light'];
 const S={z:null,t:0,J:null,mh:new Set(),ps:0,zl:[],fl:null,uy:0,isit:0};
 const yeni=()=>({n:0,c:{},t:{},e:{phys:0,fire:0,cold:0,light:0},uz:0,yk:0,pu:0,ik:0,ta:0,ya:0,zn:0,mn:1,y:null});
 const K=()=>{const m=P.mah865||(P.mah865={});m.r=Object.assign(yeni(),m.r||{});m.r.e=Object.assign(yeni().e,m.r.e||{});m.ara=m.ara==null?9:m.ara;m.no=m.no||0;return m;};
 const gercek=z=>!!(z&&z.kind==='dungeon'&&realFloor(z)&&!z.train&&!z.pvp);
 const say=()=>AK&&P&&!P.dead&&gercek(Z)&&!guestNet();
 const ad=k=>SKILLS[k]?SKILLS[k].n:k,duz=s=>String(s||'').replace(/<[^>]*>/g,'').trim();
 /* ---- kayıt: nasıl dövüştün ---- */
 ON.add('skill',i=>{if(!i||!say())return;const k=P.load[i];/* 870 sayımı taşıyandan dikişe kendisi aktarır */if(k&&SKILLS[k]&&!SKILLS[k].gen){const c=K().r.c;c[k]=(c[k]||0)+1;}},0,'mah865');
 ON.add('roll',()=>{if(say())K().r.ta++;},0,'mah865');
 ON.add('hurt',d=>{if(d>0&&say()){const r=K().r;r.ya++;r.mn=Math.min(r.mn,Math.max(0,(P.hp-d)/Math.max(1,ST.maxHp)));}return undefined;},-900,'mah865');
 ON.add('preHit',(e,s,C)=>{if(e.p865===undefined)e.p865=e.aggro?0:1;if(s.pk){let b='phys',v=0;for(const q of EL)if((s.pk[q]||0)>v){v=s.pk[q];b=q;}e.e865=b;}
  const a=P.mah865&&P.mah865.ar;if(a&&s.key===a.k)C.m*=1.3;},0,'mah865');
 ON.add('kill',e=>{
  if(!say())return;S.kk=(S.kk||0)+1;S.sus=0;const J=S.J;
  if(J&&J.yar===e){yargicDustu(e);return;}
  if(e.ally||e.owner||e.dummy||e.pvp||e.net&&!NET.host)return;const m=K(),b=m.ban;
  if(b){b.say=(b.say||0)+1;if(b.kat===Z.floor&&b.yari&&b.say>=b.yari||Z.floor<b.kat&&b.say>=40)kaldir('yari');}
  if(e.summon)return;const r=m.r;r.n++;const el=e.e865||'phys';r.e[el]++;if(e.p865)r.pu++;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d>5)r.uz++;else if(d<3)r.yk++;
  if(ENEMY[e.t]&&!e.boss){const q=r.t[e.t]||(r.t[e.t]=[0,el]);q[0]++;q[1]=el;const g=(e.rar||0)*100+(e.lord?500:0)+(Z.floor|0);if(!r.y||g>=r.y.g)r.y={t:e.t,n:duz(e.rar>0||e.lord?e.name:ENEMY[e.t].n).replace(/^.*?·\s*/,''),f:Z.floor|0,g,e:el};}
  const n=performance.now();S.zl.push(n);while(S.zl.length&&n-S.zl[0]>1100)S.zl.shift();r.zn=Math.max(r.zn,S.zl.length);
 },0,'mah865');
 /* ---- tanık sözleri: [aile, doğruysa (ağırlık, söz), yalansa (ağırlık, söz)]. Yalan, kayıtla açıkça çelişen sözdür: oynayan bilir ---- */
 const ELN={phys:[T('Çoğumuz çelikle gitti.','Most of us went by steel.')],fire:[T('Çoğumuz yanarak gitti.','Most of us burned.')],cold:[T('Çoğumuz donarak gitti.','Most of us froze.')],light:[T('Çoğumuzu yıldırım aldı.','Lightning took most of us.')]};
 function sozler(r,tur){
  const n=Math.max(1,r.n),L=[],c=(r.t[tur]||[0])[0],top=EL.slice().sort((a,b)=>r.e[b]-r.e[a])[0],yok=EL.filter(q=>r.e[q]<=n*.04&&q!==top),q=(k,d,y)=>L.push({k,d,y});
  q('iksir',r.ik>=3?[3,T(`Her düştüğünde içtin. ${r.ik} iksir saydım. Bize bir yudum veren olmadı.`,`You drank each time you faltered. I counted ${r.ik} potions. No one offered us a sip.`)]:r.ik===0?[2,T('Bir damla iksir içmedin. Bize acımanı bekledik, sen kendine bile acımadın.','Not a drop of potion. We hoped for mercy, and you had none even for yourself.')]:null,
   r.ik>=4?[5,T('Bir damla iksir içmedin. Yemin ederim, elin kemerine hiç gitmedi.','You never drank a drop. I swear your hand never touched your belt.')]:r.ik===0?[4,T('Gözümün önünde sekiz iksir içtin. Şişeleri de üstüme attın.','You drank eight potions before my eyes, and threw the bottles at me.')]:null);
  q('yara',r.ya>=14?[2,T(`Sana ${r.ya} kez vurduk. Yine de ayakta kalan sendin.`,`We struck you ${r.ya} times. You were still the one left standing.`)]:r.ya<=4?[3,T('Elimiz sana neredeyse hiç değmedi. Buna dövüş denmez.','We hardly laid a hand on you. That is no fight.')]:null,
   r.ya>=16?[5,T('Sana bir kez bile dokunamadık. Ne bir çizik, ne bir damla kan.','We never touched you. Not a scratch, not a drop of blood.')]:r.ya<=4?[4,T('Seni kırk kez yaraladık. Kanını yerden biz sildik.','We wounded you forty times. We mopped up your blood ourselves.')]:null);
  q('takla',r.ta>=12?[2,T(`${r.ta} kez yere yuvarlandın. Biz ölürken sen toz yutuyordun.`,`You rolled on the floor ${r.ta} times. We died while you ate dust.`)]:r.ta<=2?[2,T('Bir adım bile kaçmadın. Üstümüze yürüdün.','You never dodged. You walked right over us.')]:null,
   r.ta>=14?[5,T('Bir kez bile yuvarlanmadın. Kaya gibi durdun karşımızda.','You never rolled, not once. You stood before us like a rock.')]:r.ta<=1?[5,T('Yerden kalkmadın ki. Otuz kez yuvarlandın, başımız döndü.','You never got off the floor. Thirty rolls. It made us dizzy.')]:null);
  q('uzak',r.uz>=n*.55?[3,T(`${r.uz} canı uzaktan aldın. Yüzümüzü bir kez olsun görmedin.`,`You took ${r.uz} lives from afar. You never once saw our faces.`)]:r.yk>=n*.6?[3,T(`${r.yk} kişi dibinde öldü. Nefesini yüzümüzde duyduk.`,`${r.yk} of us died within your reach. We felt your breath.`)]:null,
   r.uz>=n*.6?[4,T('Hep burnumuzun dibindeydin. Uzaktan ölen tek kişi yok.','You were always right on top of us. Not one of us died from afar.')]:r.yk>=n*.65?[4,T('Yanımıza hiç yaklaşmadın. Hepimiz uzaktan öldük.','You never came near. All of us died from afar.')]:null);
  q('pusu',r.pu>=n*.3?[3,T(`${r.pu} kişi seni görmeden öldü. Arkamızdan geldin.`,`${r.pu} of us died before we saw you. You came from behind.`)]:r.pu<=n*.06?[1,T('Bir hakkını vereyim: hepimiz öldüğümüzde yüzün bize dönüktü.','I will grant you this: you faced every one of us as we died.')]:null,
   r.pu<=n*.05?[2,T('Hepimiz uykuda öldük. Daha seni görmemiştik bile.','We all died asleep. We had not even seen you.')]:null);
  q('oge',r.e[top]>=n*.5?[2,`${ELN[top][0]} ${T(`${r.e[top]} kişi. Hâlâ kokusu üstümde.`,`${r.e[top]} of us. I still smell of it.`)}`]:null,
   r.e[top]>=n*.5&&yok.length?[5,`${ELN[pick(yok)][0]} ${T(`${Math.round(n*.6)} kişi. Hâlâ titriyorum.`,`${Math.round(n*.6)} of us. I still tremble.`)}`]:null);
  q('soy',c>=2?[2,T(`Soyumdan ${c} kişi öldürdün. Birinin bile adını sormadın.`,`You killed ${c} of my kin. You never asked a single name.`)]:null,
   c>=9?[3,T('Soyumdan yalnız beni öldürdün. Neden ben?','I am the only one of my kin you killed. Why me?')]:null);
  q('toplu',r.zn>=5?[2,T(`Bir solukta ${r.zn} kişi düştük. Vedalaşamadık.`,`${r.zn} of us fell in one breath. We had no time for goodbyes.`)]:null,
   r.zn>=6?[3,T('Bizi teker teker öldürdün. Hiçbir zaman ikimiz birlikte düşmedik.','You killed us one at a time. Never two of us together.')]:null);
  q('can',r.mn<=.2?[2,T('Bir ara canın pamuk ipliğindeydi. O ipi kesemediğimize yanıyorum.','Your life once hung by a thread. I still burn that we could not cut it.')]:null,
   r.mn>=.62?[2,T('Bir ara dizlerinin üstündeydin. Bir vuruş daha yetecekti.','You were once on your knees. One more blow would have done it.')]:null);
  q('n',[.5,T(`Bu kapıdan ${r.n} ölü girdi. Hepsi seni tarif etti.`,`${r.n} dead came through that door. Every one of them described you.`)],null);
  return L;}
 const agir=(L,f)=>{let s=0;for(const x of L)s+=f(x);let v=Math.random()*s;for(const x of L){v-=f(x);if(v<=0)return x;}return L[L.length-1];};
 function tanikSec(r){
  const tur=Object.keys(r.t).filter(k=>ENEMY[k]).sort((a,b)=>r.t[b][0]-r.t[a][0]);if(!tur.length)return null;
  const W=[0,1,2].map(i=>({t:tur[i%tur.length],el:(r.t[tur[i%tur.length]]||[0,'phys'])[1]})),y=Math.floor(Math.random()*3),al=new Set();
  const sira=[y,(y+1)%3,(y+2)%3];
  for(const i of sira){const w=W[i],yal=i===y,L=sozler(r,w.t).filter(x=>!al.has(x.k)&&(yal?x.y:x.d));if(!L.length)return null;const x=agir(L,x=>(yal?x.y:x.d)[0]);al.add(x.k);w.k=x.k;w.s=(yal?x.y:x.d)[1];w.yalan=yal;w.n=ENEMY[w.t].n;}
  for(let i=0;i<3;i++){const e=W.filter(w=>w.t===W[i].t);if(e.length>1)e.forEach((w,j)=>w.n=ENEMY[w.t].n+' '+['I','II','III'][j]);}
  return W;}
 /* en çok kullanılan: temel saldırı dışında, şu an takılı beceriler arasında */
 const sirali=()=>{const c=K().r.c;return[1,2,3,4].map(i=>P.load[i]).filter((k,i,a)=>k&&SKILLS[k]&&!SKILLS[k].gen&&a.indexOf(k)===i).sort((a,b)=>(c[b]||0)-(c[a]||0));};
 /* ---- mühür ---- */
 /* dikişli beceri (870, dk_a__b): içinden biri yasaksa dikiş de susar */
 const kapsar=(L,k)=>L.some(q=>q===k||typeof k==='string'&&k.startsWith('dk_')&&k.slice(3).split('__').includes(q));
 const uyar=k=>{const b=P.mah865&&P.mah865.ban;return!!(b&&k&&kapsar(b.k,k)&&!NET.on&&gercek(Z)&&(Z.floor<=b.kat));};
 function muhurle(o){const m=K();m.ban=Object.assign({k:[],kat:Z.floor,say:0},o);m.ara=0;m.r=yeni();m.no++;boya();save();}
 function kaldir(n){const m=K(),b=m.ban;if(!b)return;m.ban=null;for(const k of new Set([...b.k,...S.mh])){P.cds[k]=0;S.mh.delete(k);}boya();
  const A=b.k.map(ad).join(', ');if(b.odul){m.ar={k:b.k[0],n:3};banner(T('Ceza doldu','Sentence served'),T(`${ad(b.k[0])} 3 kat boyunca %30 sert vurur`,`${ad(b.k[0])} hits 30% harder for 3 floors`));}
  else if(n!=='sessiz')banner(T('Mühür kırıldı','The seal breaks'),A);
  if(typeof SAH866!=='undefined')SAH866.ses('kir');ringFx(P.x,P.z,0xe8dcc0,.3,2.6,.5);save();}
 function boya(){for(let i=0;i<5;i++){const e=document.getElementById('s'+i);if(!e)continue;const v=!!(P&&P.load&&P.load[i]&&uyar(P.load[i])),q=e.querySelector('.mu865');e.classList.toggle('muh865',v);if(v&&!q)e.insertAdjacentHTML('beforeend','<i class="mu865" aria-hidden="true"></i>');else if(!v&&q)q.remove();}}
 ON.add('preSkill',i=>{const k=P.load[i];if(!k||!uyar(k))return;const n=performance.now();if(n-S.ps<1400)return;S.ps=n;msg(`<b style="color:#e0d2b4">${T('Kemik mühür','Bone seal')}</b> · ${esc(ad(k))} ${T('bu kat yasak','is forbidden on this floor')}`);if(typeof SAH866!=='undefined')SAH866.ses('red');},0,'mah865');
 /* ---- ne zaman kurulur ---- */
 const uygun=z=>AK&&gercek(z)&&!NET.on&&!z.boss&&!z.ara940&&!z.eski955&&!z.sirt972&&!z.sir714&&!z.hand557&&!(z.el713&&!z.ds767)&&!z.prolog10&&(z.ff||0)>=3&&(z.ff||0)%5!==0&&!(typeof YOL730!=='undefined'&&YOL730.var)&&!(P.nem&&P.nem.f===z.floor)&&!(P.iki719&&(P.iki719.kuyruk||[]).some(q=>z.floor>=q.kat));
 const sirasi=()=>{const m=K(),r=m.r,L=sirali();return!m.ban&&m.ara>=(m.no?5:0)&&r.n>=(m.no?70:45)&&L.length>=2&&(r.c[L[0]]||0)>=12;};
 ON.add('floor',()=>{
  if(!AK||!P||!gercek(Z)||S.fl===Z)return;S.fl=Z;const m=K(),yk=Z.floor!==m.sk;
  if(S.J&&!S.J.bit)giyap();S.J=null;
  if(yk){m.sk=Z.floor;m.ara++;if(m.ar&&--m.ar.n<1)m.ar=null;}
  if(m.ban&&Z.floor>m.ban.kat)after(2.2,()=>kaldir());
  S.t=uygun(Z)&&sirasi()?1:0;S.sus=0;S.kk=0;S.tot=0;
 },40,'mah865');
 /* ---- duruşma ---- */
 function kurul(z,zorla){if(typeof SAH866==='undefined')return null;const m=K(),y=SAH866.yer(z);if(!y)return null;const W=tanikSec(m.r);if(!W)return null;const L=sirali();if(!L.length)return null;
  const j=m.r.y&&ENEMY[m.r.y.t]?m.r.y:{t:W[0].t,n:ENEMY[W[0].t].n,f:Math.max(1,z.floor-1),e:W[0].el};
  const J=S.J={z,x:y.x,zz:y.y,ol:y.o,j,W,k:L[0],k2:L.find(k=>k!==L[0]&&!kapsar([L[0]],k))||null,c:m.r.c[L[0]]||0,n:m.r.n,top:Object.values(m.r.c).reduce((a,b)=>a+b,0),bit:0,yar:null,uz:0};
  SAH866.kur(J);const it={kind:'mah865',x:y.x,z:y.y+1.35*y.o,r:1.7,label:T('Sanık taşı','The accused’s stone'),act(){if(J.acik||J.bit||!J.haz)return;if(Z.enemies.some(e=>!e.dead&&!e.ally&&!e.hidden&&e.aggro&&Math.hypot(e.x-P.x,e.z-P.z)<10)){msg(T('Mahkeme, dövüşün bitmesini bekliyor.','The court waits for the fight to end.'));return;}J.acik=1;ac(J);}};J.it=it;z.inter.push(it);J.lb={x:it.x,y:1.1,z:it.z,t:T('Sanık taşı','The accused’s stone'),sub:T('duruşman var','you are on trial')};z.labels.push(J.lb);
  banner(T('Kemik Mahkemesi','The Bone Court'),T(`${J.n} ölü davacı`,`${J.n} dead press charges`));return J;}
 const kapat=()=>{const o=document.getElementById('rcO');if(o)o.classList.remove('m865o');BOON_OPEN=false;modalClose();SAH866.durdu(0);};
 /* seçim düğmeleri ilk 0,35 sn dokunuş almaz: "Sıradaki"ye hızlı basan yanlışlıkla hüküm vermesin */
 const erken=()=>performance.now()-S.ac<350;
 const ac_=(h,f)=>{BOON_OPEN=true;S.ac=performance.now();SAH866.durdu(1);modal(h,o=>{o.classList.add('m865o');f(o);});};
 const satir=(kim,soz,alt)=>`<div class="rcw m865 ince" data-dur><small>${esc(kim)}</small><p>${soz}</p><button class="m865i" data-n>${alt}</button></div>`;
 function ac(J){J.it.used=true;J.lb.t='';J.lb.sub='';let i=-1;const L=J.W,b=esc(ad(J.k));
  const ile=()=>{J.adim=++i;if(i===0){SAH866.konus(3);SAH866.ses('tokmak');return ac_(satir(J.j.n+' · '+T('yargıç','the judge'),T(`Beni ${J.j.f}. katta öldürdün, kürsü bana düştü. Suç aleti belli: <b>${b}</b>, ${J.c} kez.`,`You killed me on floor ${J.j.f}, so the bench fell to me. The weapon is known: <b>${b}</b>, ${J.c} times.`),T('Tanıkları dinle','Hear the witnesses')),o=>o.querySelector('[data-n]').onclick=ile);}
   if(i<=3){const w=L[i-1];SAH866.konus(i-1);SAH866.tart(i/3*Math.min(1,.35+J.c/Math.max(1,J.top)));return ac_(satir(w.n+' · '+T(`${i}. tanık`,`witness ${i}`),w.s,i<3?T('Sıradaki','Next'):T('Savunmaya geç','To your defence')),o=>o.querySelector('[data-n]').onclick=ile);}
   savun(J);};
  ile();}
 function savun(J){SAH866.konus(-1);const b=esc(ad(J.k)),B=(s,a,c)=>`<button class="m865b" data-s="${s}"><b>${a}</b><small>${c}</small></button>`;
  ac_(`<div class="rcw m865 sav" data-dur><small>${T('Kemik Mahkemesi','The Bone Court')}</small><h3>${T(`${b} bu kat yasak`,`${b} is forbidden on this floor`)}</h3><p>${T('Üç tanıktan biri yalan söyledi. Son sözün?','One of the three witnesses lied. Your last word?')}</p><div class="m865s">${
   B(0,T('Boyun eğ','Accept'),T('Mühür bu kat sürer. Sonra beceri 3 kat %30 sert döner.','The seal lasts this floor. Then the skill returns 30% stronger for 3 floors.'))}${
   B(1,T('Yalancıyı göster','Name the liar'),T(`Bilirsen ceza yarıya iner, yalancı eşya bırakır. Bilemezsen ${J.k2?esc(ad(J.k2))+' de yasak':'ceza bir kat uzar'}.`,`Right: half the sentence, and the liar pays in loot. Wrong: ${J.k2?esc(ad(J.k2))+' is sealed too':'one more floor'}.`))}${
   B(2,T('Yargıcı indir','Drag down the judge'),T('Mühür hemen basılır, yargıç kürsüden iner. Devirirsen mühür kırılır, ganimeti senin.','The seal falls now and the judge steps down. Defeat it to break the seal and take its loot.'))}</div></div>`,
   o=>o.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{if(erken())return;const s=+x.dataset.s;if(s===1)yalanci(J);else hukum(J,s);}));}
 function yalanci(J){ac_(`<div class="rcw m865 sav" data-dur><small>${T('Kim yalan söyledi?','Who lied?')}</small><div class="m865s">${J.W.map((w,i)=>`<button class="m865b" data-w="${i}"><b>${esc(w.n)}</b><small>${w.s}</small></button>`).join('')}</div><button class="m865i" data-g>${T('Geri dön','Go back')}</button></div>`,
   o=>{o.querySelector('[data-g]').onclick=()=>savun(J);o.querySelectorAll('[data-w]').forEach(x=>{const i=+x.dataset.w;x.onpointerenter=x.onfocus=()=>SAH866.konus(i);x.onclick=()=>{if(!erken())hukum(J,1,i);};});});}
 const canli=()=>Z.enemies.filter(e=>!e.dead&&!e.ally&&!e.summon).length;
 function hukum(J,s,w){if(J.bit)return;J.bit=1;J.s=s;const b=ad(J.k),y=J.W.findIndex(q=>q.yalan);let soz;SAH866.konus(3);SAH866.ses('hukum');SAH866.vur();
  if(s===0){muhurle({k:[J.k],odul:1});soz=T(`Boyun eğdi. <b>${esc(b)}</b> bu kat susacak.`,`The accused submits. <b>${esc(b)}</b> stays silent on this floor.`);}
  else if(s===1){J.ok=w===y;if(J.ok){muhurle({k:[J.k],yari:Math.max(6,Math.ceil(canli()/2))});soz=T(`Kemikler tartıldı, yalan ${esc(J.W[y].n)} tarafında ağır bastı. Ceza yarıya indi.`,`The bones are weighed. The lie was ${esc(J.W[y].n)}’s. The sentence is halved.`);SAH866.dagit(y);}
   else{muhurle(J.k2?{k:[J.k,J.k2]}:{k:[J.k],kat:Z.floor+1});soz=T(`Doğruyu yalan saydın. Yalancı ${esc(J.W[y].n)} idi. ${J.k2?`<b>${esc(ad(J.k2))}</b> de susacak.`:'Ceza bir kat uzadı.'}`,`You called the truth a lie. The liar was ${esc(J.W[y].n)}. ${J.k2?`<b>${esc(ad(J.k2))}</b> is silenced too.`:'One more floor.'}`);}}
  else{muhurle({k:[J.k],yargic:1});soz=T('Cübbemi tutun.','Somebody hold my robe.');}
  ac_(satir(J.j.n+' · '+T('hüküm','verdict'),soz,s===2?T('Silahını çek','Draw your weapon'):T('Mahkemeden çık','Leave the court')),o=>o.querySelector('[data-n]').onclick=()=>{kapat();son(J);});}
 function son(J){if(J.sn)return;J.sn=1;const x=J.x,z=J.zz;if(J.s===1&&J.ok){const p=SAH866.tanik(J.W.findIndex(q=>q.yalan));CAD418.fixed(makeGear(Z.alvl+1,2),p.x,p.z,true);}
  if(J.s===2){const p=freeSpot(Z,x,z-1.2*J.ol),e=spawnEnemy(Z,J.j.t,p.x,p.z,2,{aggro:1,hpMul:2.6,summon:1});if(e){e.name=T('Yargıç ','Judge ')+J.j.n;e.champ=e.name;e.dmg*=1.1;J.yar=e;e.yar865=1;sfx('summon');shake(.3);}else kaldir();}
  SAH866.coz(J.s===2?1.6:.5);save();}
 function yargicDustu(e){const J=S.J;J.yar=null;const m=K();if(m.ban&&m.ban.yargic)kaldir();CAD418.fixed(makeGear(Z.alvl+2,3),e.x,e.z,true);dropGold(Math.round(140*(1+Z.alvl*.5)),e.x+.6,e.z+.4);after(.8,()=>msg(`<i style="color:#cbbf9f">${T('Kürsü boş kaldı. Bir sonraki ölü oturacak.','The bench stands empty. The next to die will sit.')}</i>`));}
 function giyap(){const J=S.J;if(!J||J.bit)return;J.bit=1;J.s=3;J.sn=1;if(J.it)J.it.used=true;if(J.lb)J.lb.t=J.lb.sub='';muhurle({k:[J.k]});banner(T('Gıyabında hüküm','Judged in absence'),T(`${ad(J.k)} bu kat yasak`,`${ad(J.k)} is forbidden on this floor`));if(typeof SAH866!=='undefined'){SAH866.ses('hukum');SAH866.coz(0);}}
 /* ilk kan döküldükten sonra, çevre susunca ve katın yarısı dolmadan kurulur; yer yoksa oyuncu yürüdükçe yeniden bakılır */
 function bekle(){if(!S.tot)S.tot=Math.max(1,Z.enemies.filter(e=>!e.dead&&!e.ally).length+S.kk);if(S.kk>S.tot*.45){S.t=0;return;}if(S.kk<3||P.dead||NET.on||BOON_OPEN||PANEL||P.roll>0)return;
  if(Z.enemies.some(e=>{if(e.dead||e.ally||e.hidden)return false;const d=Math.hypot(e.x-P.x,e.z-P.z);return d<(e.aggro?14:8.5);})){S.sus=0;return;}if((S.sus+=.2)<1.6)return;S.sus=0;if(kurul(Z))S.t=0;}
 let ac7=0;XTICK.push(dt=>{
  if(!AK||!P)return;
  if((ac7+=dt)<.2)return;ac7=0;
  if(S.t&&Z===S.fl)bekle();
  const m=P.mah865,b=m&&m.ban;
  if(b||S.mh.size)for(const k of new Set([...S.mh,...P.load.filter(k=>k&&uyar(k))])){if(uyar(k)){if((P.cds[k]||0)<60){P.cds[k]=99;P.cdMax[k]=99;if(!S.mh.has(k)){S.mh.add(k);boya();}}}else if(S.mh.has(k)){S.mh.delete(k);P.cds[k]=0;boya();}}
  if(P.fl){const f=P.fl[0]|0;if(S.ik!=null&&f<S.ik&&say())K().r.ik+=S.ik-f;S.ik=f;}
  if((S.uy=(S.uy+1)%5)===0)boya();
  /* telefonun geri tuşu pencereyi kapatırsa: karar verilmediyse taş yeniden açılır, verildiyse sonucu işler */
  const J=S.J;if(J&&J.acik&&!BOON_OPEN&&Z===J.z){if(J.bit){if(!J.sn){SAH866.durdu(0);son(J);}}else{J.acik=0;J.it.used=false;SAH866.durdu(0);SAH866.konus(-1);SAH866.tart(0);}}
  /* kasabaya gidip dönünce sahne yeniden kurulur, duruşma kaldığı yerden bekler */
  if(J&&!J.bit&&Z===J.z&&!SAH866.S.J){J.haz=0;SAH866.kur(J);}
  if(J&&!J.bit&&Z===J.z&&J.haz){const d=Math.hypot(P.x-J.x,P.z-J.zz);if(d>18)giyap();else if(d>10&&!J.uz){J.uz=1;msg(`<b style="color:#e0d2b4">${T('Duruşma bitmedi.','The trial is not over.')}</b> ${T('Gidersen gıyabında hüküm verilir.','Leave, and you are judged in absence.')}`);}}
 });
 return{S,K,yeni,sozler,tanikSec,sirali,kurul,ac,hukum,giyap,kaldir,muhurle,uygun,sirasi,uyar,boya};
})();
