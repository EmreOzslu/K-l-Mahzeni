/* 965 · Huysuz silah: elindeki silahla yeterince düşman devirince uyanır, adını söyler ve bir şeyler istemeye başlar.
   Beş huy (Kanlı, Kibirli, Obur, Korkak, Yaslı), her birinin üç dileği. Her katta en çok bir dilek; iki kat boyunca yaptın yaptın.
   Dinlersen bağ büyür (5 bağ, bağ başına %2 hasar) ve kısa bir sevinç gelir. Dinlemezsen küser: bağı durur, hasar %5 düşer, 20 düşman sonra affeder.
   Kayıt silahın üstünde: hz965={n,h,y,kus,w,s}; sayaç hk965. Konuşma balonu ve dilek satırı yalnız değişince yazılır, kare başına DOM işi yok.
   Konuk oyuncuda yalnız kendi sayıları. Kapatma: ?c965=0 */
const HUY965=(()=>{
 const T=KB961.T,AK=acik710(965),AD=['Skalm','Grimr','Hneit','Vidrik','Thrym','Kolga','Fetil','Ysja','Orma','Hrotti','Svegg','Naegling','Tyrf','Mimung','Laufi','Dreng'];
 const HY={
  kan:{c:'#ff7a5a',p:104,n:T('Kanlı','Bloodthirsty'),u:['Susuz','the Thirsty'],o:T('Sıcaklığı sever. Durunca sıkılır.','It loves warmth and grows bored when you stop.'),sir:T('Beni ilk tutan bir cellattı. Son vuruşunda durdu. Ben durmadım.','The first hand to hold me was a headsman. On the last stroke that hand stopped. I did not.'),
   uy:[['Uyandım. Elin sıcak. Daha da sıcak olsun.','I am awake. Your hand is warm. Make it warmer.']],
   ok:[['Oh. Bir yudum daha versen içerdim.','Ah. I would drink another mouthful.'],['İşte böyle. Seni sevmeye başlıyorum.','Like that. I am beginning to like you.']],
   ks:[['Susuz bıraktın beni. Keskinliğimi kendime saklıyorum.','You left me dry. I keep my edge to myself.'],['Paslanayım bari. Fark etmezsin.','I may as well rust. You would not notice.']],
   br:[['Peki. Kan kanı unutturur.','Fine. Blood washes out blood.']],
   dz:[['Senin kanın olmaz. Onu bana verme!','Not your blood. Do not give me yours!']],
   el:[['Bu iyiydi. Kalındı.','That one was good. Thick.'],['Yenisi yok mu?','No more?']],
   ka:[['Kale mi? Burada kimseyi kesemiyoruz ki.','The castle? We cannot cut anyone here.']],
   bo:[['Sessizlik beni kaşındırıyor.','Silence makes me itch.'],['Ses duydum. Sen de duydun. Yürü.','I heard something. So did you. Walk.']],
   de:[['Onu mu seçtin? Soğuk elle gezersin artık.','You chose that one? Enjoy the cold hand.']]},
  kib:{c:'#ffd77a',p:156,n:T('Kibirli','Proud'),u:['Dik Başlı','the Haughty'],o:T('Kendini krallara layık görür. Senin de öyle dövüşmeni ister.','It thinks itself fit for kings and expects you to fight like one.'),sir:T('Hiçbir kralın elinde olmadım. Hep duvarda asılıydım. Kimseye söyleme.','No king ever held me. I hung on a wall. Tell no one.'),
   uy:[['Nihayet. Seni bekliyordum demeyeceğim, çünkü beklemem.','At last. I will not say I was waiting. I do not wait.']],
   ok:[['Kabul edilebilir. Hatta zarif.','Acceptable. Graceful, even.'],['Bak, istersen oluyormuş.','See, you can when you wish to.']],
   ks:[['Bunu görmemiş olayım. Konuşmuyorum.','I did not see that. I am not speaking to you.'],['Beni odun kesmeye de götür istersen.','Take me to chop firewood next.']],
   br:[['Özrün kabul edildi. Bir daha olmasın.','Apology accepted. Do not repeat it.']],
   dz:[['Dik dur! Yanındayken böyle görünemezsin.','Stand up! You cannot look like that beside me.']],
   el:[['Sonunda adı olan biri.','Someone with a name, at last.'],['Bunu anlatırlar. Beni de anlatırlar.','They will tell of this. They will tell of me.']],
   ka:[['Beni omzunda taşı, kınında değil. Görsünler.','Carry me on your shoulder, not in the sheath. Let them see.']],
   bo:[['Duruşun kaymış. Sol ayak.','Your stance has slipped. Left foot.'],['Bu koridor bana yakışmıyor.','This corridor is beneath me.']],
   de:[['O mu? Ciddi olamazsın.','That one? You cannot be serious.']]},
  obu:{c:'#ffb060',p:88,n:T('Obur','Gluttonous'),u:['Aç Gözlü','the Greedy'],o:T('Sayar, biriktirir, doymaz.','It counts, it hoards, it is never full.'),sir:T('İçimde bir yüzük var. Demirci düşürdü, söylemedim.','There is a ring inside me. The smith dropped it. I never said.'),
   uy:[['Karnım aç. Karnım yok ama aç.','I am hungry. I have no belly, yet I am hungry.']],
   ok:[['Güzeldi. Üstüne tatlı ne var?','Lovely. What is for dessert?'],['Doydum. Şaka yaptım.','I am full. That was a joke.']],
   ks:[['Aç yatırdın beni. Ağırlaşacağım.','You sent me to bed hungry. I shall be heavy.'],['Kırıntı bile yok. Kırıldım.','Not a crumb. I am hurt.']],
   br:[['Tamam, tamam. Ağzıma bir şey değdi, geçti.','All right. I had a bite, it passed.']],
   dz:[['Ölürsen beni kim besleyecek?','Who will feed me if you die?']],
   el:[['Bu bir öğün sayılır.','That counts as a meal.'],['Kemikli ama olsun.','Bony, but fine.']],
   ka:[['Handan bir koku geliyor. Uğrayalım.','I smell the inn. Let us stop there.']],
   bo:[['Şu küpün içinde ne var?','What is in that urn?'],['Bir şey şıngırdadı. Benimdi.','Something jingled. It was mine.']],
   de:[['Peki. O da acıkır, görürsün.','Fine. That one gets hungry too, you will see.']]},
  kor:{c:'#9fd8c8',p:208,n:T('Korkak','Timid'),u:['Ürkek','the Skittish'],o:T('Kırılmaktan korkar. Seni hayatta tutmak işine gelir.','It fears breaking, so it likes you alive.'),sir:T('Bir kere kırıldım. Dikiş yerimi hiç aramadın. Sağ ol.','I broke once. You never looked for the seam. Thank you.'),
   uy:[['Şey… ben uyanığım. Bağırma lütfen.','Um… I am awake. Please do not shout.']],
   ok:[['Hâlâ tek parçayız! İkimiz de!','Still in one piece! Both of us!'],['Seninle biraz daha az korkuyorum.','With you I am a little less afraid.']],
   ks:[['Beni dinlemiyorsun. Gözümü kapatıyorum.','You do not listen. I am closing my eyes.'],['Kırılınca ağlama.','Do not cry when I snap.']],
   br:[['Biraz daha iyiyim. Yavaş ol yine de.','I feel a bit better. Go gently, though.']],
   dz:[['Kaç! Kaç! Kaç!','Run! Run! Run!']],
   el:[['O kocamandı. Bitti mi? Bitti mi?','That was huge. Is it over? Is it over?'],['Bakmadım. Kazandık mı?','I did not look. Did we win?']],
   ka:[['Duvarlar! İnsanlar! Ne güzel.','Walls! People! How lovely.']],
   bo:[['Arkana baktın mı? Bir daha bak.','Did you look behind you? Look again.'],['Şu gölge kıpırdadı.','That shadow moved.']],
   de:[['Beni çantaya mı koyuyorsun? Orası sessiz. Teşekkür ederim.','Into the bag? It is quiet there. Thank you.']]},
  yas:{c:'#b6a8e8',p:130,n:T('Yaslı','Mourning'),u:['Yetim','the Bereaved'],o:T('Eski sahibini unutmadı. Seni ona benzetmek istiyor.','It has not forgotten its last bearer and hopes to see them in you.'),sir:T('Eski sahibimin adı Yrsa idi. Senin gibi yürürdü, aceleyle.','My last bearer was called Yrsa. Yrsa walked like you, always in haste.'),
   uy:[['Bu el başka. Yine de… merhaba.','This is another hand. Even so… hello.']],
   ok:[['Eski sahibim de böyle yapardı.','My last bearer would have done the same.'],['Bu gece daha az ağırım.','I am lighter tonight.']],
   ks:[['Boş ver. Alışkınım.','Never mind. I am used to it.'],['Sormamış olayım.','Forget that I asked.']],
   br:[['Kızgın değildim. Yalnızdım.','I was not angry. I was alone.']],
   dz:[['Bir kez daha olmasın. Lütfen kalk.','Not again. Please, get up.']],
   el:[['Onu bu öldürmüştü. Ya da buna benzeyen biri.','This one did it. Or one that looked like it.'],['Artık uyuyabilirler.','Now they can sleep.']],
   ka:[['Bu kapıdan son geçtiğimde başka bir omuzdaydım.','The last time I passed this gate I lay on another shoulder.']],
   bo:[['Burada bir şarkı söylenirdi. Unuttum.','There was a song for this place. I forgot it.'],['Yavaş. Ölüler dinliyor.','Softly. The dead are listening.']],
   de:[['Beni de mi bırakıyorsun?','You are leaving me too?']]}};
 const HK=Object.keys(HY);
 /* dilekler: g hedef; kill/roll/hurt/tick ilerletir. w.x dileğe özel küçük veri */
 const DL={
  seri:{h:'kan',g:7,t:w=>T('15 saniyede 7 can istiyorum.','I want seven lives in fifteen seconds.'),k:T('15 sn içinde öldür','Kill within 15 s'),kill(e,w){if(!(w.x>0)){w.c=0;w.x=15;}return 1;},tick(dt,w){if(w.x>0&&(w.x-=dt)<=0&&w.c){w.c=0;return 'y';}}},
  seckin:{h:'kan',g:2,t:w=>T('Sıradan kan istemem. İki seçkin.','No common blood. Two elites.'),k:T('Seçkin öldür','Kill elites'),kill:e=>(e.rar||0)>=1||e.boss?1:0},
  yakin:{h:'kan',g:10,t:w=>T('Kokularını alacak kadar yaklaş. On tane.','Get close enough to smell them. Ten.'),k:T('Dibinde öldür','Kill at close range'),kill:e=>Math.hypot(e.x-P.x,e.z-P.z)<3.4?1:0},
  temiz:{h:'kib',g:8,t:w=>T('Sana dokunamadan sekizi düşsün.','Let eight fall without one touching you.'),k:T('Hasar almadan öldür','Kill without being hit'),kill:()=>1,hurt(w){if(w.c){w.c=0;return 'y';}}},
  adli:{h:'kib',g:3,t:w=>T('Adı olmayanları saymıyorum. Üç seçkin.','I do not count the nameless. Three elites.'),k:T('Seçkin öldür','Kill elites'),kill:e=>(e.rar||0)>=1||e.boss?1:0},
  iksirsiz:{h:'kib',g:14,t:w=>T('Şişeye uzanmadan on dört düşman.','Fourteen foes without reaching for a flask.'),k:T('İksir içmeden öldür','Kill without a flask'),kill:()=>1,tick(dt,w){const f=P.fl[0]+P.fl[1];if(w.x!=null&&f<w.x&&w.c){w.x=f;w.c=0;return 'y';}w.x=f;}},
  tabak:{h:'obu',g:26,t:w=>T('Yirmi altı tane. Sonra düşünürüz.','Twenty six. Then we shall see.'),k:T('Düşman öldür','Kill enemies'),kill:()=>1},
  kap:{h:'obu',g:10,t:w=>T('Kapları kır. İçlerinde ne sakladıklarını bilmek istiyorum. On tane.','Break the urns. I want to know what they hide. Ten.'),k:T('Kap kır','Break containers'),tick(dt,w){if(!Z.brk)return;let n=0;for(const b of Z.brk)if(b.dead)n++;const o=w.z===Z.floor?w.x:n;w.x=n;w.z=Z.floor;return n>o?n-o:0;}},
  sikke:{h:'obu',g:100,t:w=>T('Şıngırtı istiyorum. Yerden altın topla.','I want to hear it jingle. Gather gold.'),k:T('Altın topla','Gather gold'),kur(w){w.g=Math.max(60,Math.round(PARA728.gelir(Z.floor||1)*.3));w.x=P.gold;},tick(dt,w){const d=P.gold-w.x;w.x=P.gold;return d>0?d:0;},yaz:1},
  takla:{h:'kor',g:6,t:w=>T('Üstümüze geldiklerinde yuvarlan. Altı kere. Lütfen.','When they come at us, roll. Six times. Please.'),k:T('Düşman yakınken takla at','Roll near enemies'),roll(){for(const e of Z.enemies)if(!e.dead&&Math.hypot(e.x-P.x,e.z-P.z)<6)return 1;return 0;}},
  saglam:{h:'kor',g:12,t:w=>T('Canın yarının altına inmesin. On iki düşman boyunca.','Do not let your life fall below half. For twelve foes.'),k:T('Canın yarıdan yüksekken öldür','Kill above half life'),kill:()=>P.hp>=ST.maxHp*.5?1:0},
  mola:{h:'kor',g:8,t:w=>T('Biraz duralım. Kimse yokken sekiz saniye.','Let us stop a while. Eight seconds with no one near.'),k:T('Sakin bir yerde dur','Stand still in peace'),tick(dt,w){if(P.moving>.1||P.act)return w.c?(w.c=0,'s'):0;for(const e of Z.enemies)if(!e.dead&&Math.hypot(e.x-P.x,e.z-P.z)<8)return 0;return dt;},sn:1},
  intikam:{h:'yas',g:6,t:w=>T('Eski sahibimi bunlar öldürdü: '+w.a+'. Altısını istiyorum.','These killed my last bearer: '+w.a+'. I want six.'),k:T('Öcünü al','Take revenge'),kur(w){const n={};for(const e of Z.enemies){if(e.dead||e.boss||!ENEMY[e.t])continue;n[e.t]=(n[e.t]||0)+1;}const b=Object.keys(n).sort((a,c)=>n[c]-n[a])[0];if(!b||n[b]<3)return false;w.x=b;w.a=ENEMY[b].n;w.g=Math.min(6,n[b]+1);},kill:(e,w)=>e.t===w.x||e.t==='v_'+w.x||'v_'+e.t===w.x?1:0},
  sus:{h:'yas',g:5,t:w=>T('Öldürdüğünün başında dur. Beş saniye, konuşmadan.','Stand over the one you killed. Five seconds, in silence.'),k:T('Ölünün başında dur','Stand by the fallen'),kill(e,w){w.x=[e.x,e.z];return 0;},tick(dt,w){if(!w.x||P.moving>.1||P.act||Math.hypot(P.x-w.x[0],P.z-w.x[1])>3.2)return w.c?(w.c=0,'s'):0;return dt;},sn:1},
  derin:{h:'yas',g:1,t:w=>T('Beni bir kat daha aşağı götür. Orada bir şey bırakmıştım.','Take me one floor deeper. I left something there.'),k:T('Bir kat aşağı in','Go one floor down'),kat:()=>1}};
 const S={id:null,it:null,tk:0,b:null,c:null,sn:0,kuy:0,bos:60,sev:0,cz:'',ka:0,dz:0,sus:false};
 const hz=()=>S.it&&S.it.hz965||null;
 const tam=h=>T(HY[h.h].u[0]+' '+h.n,h.n+' '+HY[h.h].u[1]);
 const pas=()=>!!(NET&&NET.cosm);
 const sayi=it=>{let n=0;for(const c of String(it.id||it.name||'a'))n=(n*31+c.charCodeAt(0))>>>0;return n;};
 /* ---------- ses ve balon ---------- */
 function balon(){if(S.b)return;S.b=document.createElement('div');S.b.id='hz965';S.b.setAttribute('role','status');document.body.appendChild(S.b);S.c=document.createElement('button');S.c.type='button';S.c.id='hc965';S.c.hidden=true;S.c.onclick=()=>{sfx('ui_open');openX('hz965');};document.body.appendChild(S.c);}
 function de(txt,onem){const h=hz();if(!h||!txt)return;if(SET.hz965===false&&!onem)return;if(S.sn>0&&!onem)return;balon();S.b.style.setProperty('--c',HY[h.h].c);S.b.innerHTML=`<b>${esc(tam(h))}</b><span>${esc(txt)}</span>`;S.b.classList.remove('on');void S.b.offsetWidth;S.b.classList.add('on');S.sn=2.4+txt.length*.05;
  const f=HY[h.h].p;KB961.ses(()=>{const n=Math.min(9,2+txt.length/9|0);for(let i=0;i<n;i++)tone(f*(1+((i*7+txt.length)%5)*.09),.055,'triangle',.05,f*.8,i*.085);});}
 const soz=(k,onem)=>{const h=hz();if(!h)return;const L=HY[h.h][k];if(L)de(T(...L[Math.random()*L.length|0]),onem);};
 /* ---------- dilek satırı ---------- */
 function satir(){balon();const h=hz(),w=h&&h.w,gor=!!(w||h&&h.kus>0)&&Z&&Z.kind!=='town'&&!P.dead;let x='';if(gor){if(w){const d=DL[w.i],c=Math.min(w.g,Math.floor(w.c));x=`${HY[h.h].c}|${d.k}${w.a?': '+w.a:''}|${d.yaz?PARA728.yaz(c)+' / '+PARA728.yaz(w.g):c+'/'+w.g+(d.sn?T(' sn',' s'):'')}|${Math.min(1,w.c/w.g).toFixed(2)}`;}else x=`#8a8078|${T('Küstü','Sulking')} · ${h.n}|${h.kus}|${(1-h.kus/20).toFixed(2)}`;}
  if(x===S.cz)return;S.cz=x;if(!x){S.c.hidden=true;return;}const[c,a,b,o]=x.split('|');S.c.hidden=false;S.c.style.setProperty('--c',c);S.c.innerHTML=`<i>${dmg781('silah')}</i><span>${esc(a)}</span><em>${b}</em><u style="transform:scaleX(${o})"></u>`;}
 /* ---------- kurallar ---------- */
 function uyan(it){const n=sayi(it),k=HK[n%HK.length];it.hz965={n:AD[(n>>>3)%AD.length],h:k,y:0,kus:0,w:null,s:0};S.it=it;soz('uy',true);sfx('rare');hap(20);if(P)ringFx(P.x,P.z,parseInt(HY[k].c.slice(1),16),.3,2.2,.7);after(4.5,()=>{if(hz())msg(`<b style="color:${HY[k].c}">${esc(tam(it.hz965))}</b> · ${T('silahın uyandı, huyu','your weapon is awake, temper')}: ${HY[k].n}`);});save();}
 function dile(zor){const h=hz();if(!h||h.w||h.kus>0||!Z||!realFloor(Z))return false;const L=Object.keys(DL).filter(i=>DL[i].h===h.h&&i!==h.son);let i=zor||L[Math.random()*L.length|0];const w={i,c:0,g:DL[i].g,k:2};if(DL[i].kur&&DL[i].kur(w)===false){i=L.find(q=>!DL[q].kur);if(!i)return false;w.i=i;w.g=DL[i].g;}h.w=w;h.son=i;de(DL[i].t(w),true);satir();return true;}
 function ilerle(n){const h=hz(),w=h&&h.w;if(!w||!n)return;if(n==='y'){de(T('Baştan.','From the start.'));satir();return;}if(n==='s'){satir();return;}w.c+=n;if(w.c>=w.g)bitti();else satir();}
 function bitti(){const h=hz();h.w=null;h.s++;const once=h.y;h.y=Math.min(5,h.y+1);S.sev=15;calcStats();sfx('buff');hap(16);ringFx(P.x,P.z,parseInt(HY[h.h].c.slice(1),16),.3,2.6,.7);
  if(h.y===5&&once<5){de(HY[h.h].sir,true);banner(tam(h),T('Bağınız tamamlandı','Your bond is complete'));}else soz('ok',true);satir();save();}
 function kus(){const h=hz();if(!h)return;h.w=null;h.kus=20;h.y=Math.max(0,h.y-1);calcStats();soz('ks',true);sfx('ui_err');satir();}
 if(AK){
  XSTAT.push(add=>{const it=P.eq.weapon,h=it&&it.hz965;if(!h||it.unid)return;add('allMore',h.kus>0?-5:h.y*2+(S.sev>0&&it===S.it?6:0));});
  ON.add('kill',e=>{if(!P||pas()||!e||e.summon||e.owner||e.pvp!=null||Z.kind==='town')return;const it=P.eq.weapon;if(!it||it.unid)return;if(!it.hz965){if((it.rar||0)>=1){it.hk965=(it.hk965||0)+1;if(it.hk965>=((it.rar||0)>=3?15:30)){delete it.hk965;S.id=it.id;uyan(it);}}return;}
   S.it=it;const h=it.hz965;if(h.kus>0){if(--h.kus<=0){h.kus=0;calcStats();soz('br',true);save();}satir();return;}const w=h.w;if(w&&DL[w.i].kill)ilerle(DL[w.i].kill(e,w));if((e.boss||(e.rar||0)>=2)&&Math.random()<.7)soz('el');},-10,'huy965');
  ON.add('roll',()=>{const h=hz(),w=h&&h.w;if(w&&DL[w.i].roll&&Z.enemies)ilerle(DL[w.i].roll(w));},-10,'huy965');
  ON.add('hurt',d=>{const h=hz(),w=h&&h.w;if(d>0&&w&&DL[w.i].hurt)ilerle(DL[w.i].hurt(w));return undefined;},-90,'huy965');
  ON.add('floor',()=>{const h=hz();S.kuy=14;S.ka=0;if(!h||!realFloor(Z))return;const w=h.w;if(w){if(DL[w.i].kat){ilerle(DL[w.i].kat());return;}if(--w.k<=0){kus();return;}}satir();},-10,'huy965');
  XTICK.push(dt=>{if(!dt||!P)return;if(S.sn>0&&(S.sn-=dt)<=0&&S.b)S.b.classList.remove('on');if(S.sev>0&&(S.sev-=dt)<=0)calcStats();if((S.tk+=dt)<.25)return;const d=S.tk;S.tk=0;const dg=!!(typeof DLG!=='undefined'&&DLG.on);if(dg!==S.dg){S.dg=dg;document.body.classList.toggle('konusma961',dg);}const it=P.eq.weapon||null;
   if((it&&it.id)!==S.id){const e=S.it;if(e&&e.hz965&&it&&S.id!=null&&P.inv.includes(e)){S.it=e;soz('de',true);}S.id=it&&it.id;S.it=it;satir();return;}
   S.it=it;const h=hz();if(!h)return;if(P.dead||panelOpen())return;const w=h.w;if(Z.kind==='town'){if(!S.ka){S.ka=1;S.cz=S.cz||'-';satir();after(3,()=>{if(Z&&Z.kind==='town')soz('ka');});}return;}if(!realFloor(Z))return;
   if(w){if(DL[w.i].tick)ilerle(DL[w.i].tick(d,w));}else if(!(h.kus>0)&&S.kuy>0&&(S.kuy-=d)<=0)dile();
   if(P.hp<ST.maxHp*.28){if(S.dz<=0){S.dz=40;soz('dz');}}if(S.dz>0)S.dz-=d;if((S.bos-=d)<=0){S.bos=70+Math.random()*60;soz('bo');}});
  const _t=tipHTML;tipHTML=function(it){const x=_t.apply(this,arguments);const h=it&&it.hz965;if(!h||it.unid)return x;return x+`<div class="hz965t" style="--c:${HY[h.h].c}"><b>${esc(tam(h))}</b> · ${HY[h.h].n}<span>${bag(h.y)} ${h.kus>0?T('küs, hasarın %5 düşük','sulking, 5% less damage'):h.y?T('bağ','bond')+' '+modYaz(h.y*2):T('bağ kurulmadı','no bond yet')}</span></div>`;};}
 const modYaz=v=>T(`%${v} fazla hasar`,`${v}% more damage`),bag=y=>`<i class="hzb">${[0,1,2,3,4].map(i=>`<u class="${i<y?'d':''}"></u>`).join('')}</i>`;
 /* ---------- silahla konuş ---------- */
 XP.hz965={get t(){const h=hz();return h?tam(h):T('Silahın','Your Weapon');},html(){const it=S.it,h=hz();if(!h)return `<p class="xnote">${T('Silahın henüz uyanmadı. Büyülü ya da daha iyi bir silahla dövüşmeye devam et.','Your weapon is not awake yet. Keep fighting with a magic or better one.')}</p>`;const H=HY[h.h],w=h.w;
   return `<div class="hz965p" style="--c:${H.c}"><div class="hz965a">${cellHTML(it,'',false)}</div><div><h3>${esc(tam(h))}</h3><small>${H.n} · ${esc(it.name)}</small><p>${H.o}</p><div class="hz965y">${bag(h.y)}<span>${h.kus>0?T(`Küs. ${h.kus} düşman sonra affeder.`,`Sulking. Forgives you after ${h.kus} more kills.`):h.y?T('Bağ','Bond')+' · '+modYaz(h.y*2):T('Dileğini yap, bağınız büyüsün.','Grant its wish and your bond will grow.')}</span></div>
    ${w?`<blockquote>${esc(DL[w.i].t(w))}</blockquote><p>${DL[w.i].k}: ${DL[w.i].yaz?PARA728.yaz(w.c)+' / '+PARA728.yaz(w.g):Math.floor(w.c)+'/'+w.g} · ${w.k>1?T('bu kat ve sonraki kat','this floor and the next'):T('son kat','last floor for it')}</p>`:`<p>${h.y>=5?`<q>${esc(H.sir)}</q>`:T('Şimdilik bir şey istemiyor.','It wants nothing for now.')}</p>`}
    <div class="row">${w?`<button type="button" class="btn" data-hz="yok">${T('Olmaz de','Say no')}</button>`:''}<button type="button" class="btn" data-hz="sus">${SET.hz965===false?T('Laf atsın','Let it chatter'):T('Boş lafı kessin','No idle chatter')}</button></div><small>${T('Olmaz dersen küser. Lafı kessen de dileklerini söyler.','It sulks if you say no. It still tells you its wishes if you stop the chatter.')}</small></div></div>`;},
  bind(B){B.querySelectorAll('[data-hz]').forEach(b=>b.onclick=()=>{if(b.dataset.hz==='yok'){kus();closePanel();}else{SET.hz965=SET.hz965===false?true:false;try{saveSet();}catch(e){}renderPanel();}});}};
 try{MUHUR780.PAN['x:hz965']='silah';MUHUR780.TUR.hz965='silah';}catch(e){}
 return{S,HY,DL,AD,hz,uyan,dile,bitti,kus,ilerle,de,soz,satir,tam};
})();
