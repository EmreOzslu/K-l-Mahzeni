// Ash Engine Brief: static, local routing. No shell/network/storage side effects.
const AshBrief = (() => {
 const MAX=12000, MAX_CLAUSE=225, MAX_FOLLOW_UPS=8;
 const F={INTENT:"İş türü",SCOPE:"Kapsam",FRONTEND:"Arayüz",COMBAT:"Oynanış",MEDIA:"Sanat ve ses",PERF:"Performans",BACKEND:"Sunucu",QA:"Doğrulama",DELIVER:"Teslim",SPECS:"Kısıtlar"};
 const norm=s=>s.toLocaleLowerCase('tr-TR').normalize('NFKD').replace(/\p{M}/gu,'').replace(/ı/g,'i').replace(/[^a-z0-9%]+/g,' ').trim().replace(/\s+/g,' ');
 const uniq=x=>[...new Set(x)];
 const modules=source=>{
  let group;const out=[];
  for(const raw of source.split(/\r?\n/)){
   if(!raw.trim())continue;
   if(F[raw]){group=raw;continue;}
   const [id,phrases,note,path,test,...extras]=raw.split('|');
   if(!group||!id||!phrases||!note||extras.length)throw new Error('Geçersiz modül satırı: '+raw);
   out.push({id,group,terms:phrases.split(',').map(norm),note,path:path||null,test:test||null});
  }
  if(out.length!==100||new Set(out.map(x=>x.id)).size!==100)throw new Error('100 benzersiz modül gerekli');
  return out;
 };
 const targetEnemyPanel=/\b(?:(?:mob(?:un|larin)?|dusman(?:in|larin)?|hedef(?:in)?) (?:panel(?:i|ini)?|kart(?:i|ini)?)|(?:hedef(?:e)? kilit(?:li|lenince|lendiginde|lenilen)?|dusmana kitlendiginde) (?:ekranda )?(?:cikan |gorunen )?(?:panel(?:i|ini)?|kart(?:i|ini)?))\b/;
 // Portrait and silhouette requests must not become boss tuning requests.
 const enemyArtPhrase=/\b(?:boss(?:un|larin)?|mob(?:un|larin)?|canavar(?:in|larin)?) (?:gorsel(?:i|ini|leri|lerini)|goruntu(?:su|sunu|leri|lerini)|gorunus(?:u|unu)|portre(?:si|sini|leri|lerini)|siluet(?:i|ini|leri|lerini))\b/;
 // An arena gate can strand actors without an explicit “boss kapısı” label.
 const arenaGateDefect=p=>/\b(?:mahzen\w*|boss)\b/.test(p)&&/\bkapi\w*\b/.test(p)&&/\b(?:yanlis yerde kapaniyor|disarida (?:kaliyor|kaliyoruz|kaldi))\b/.test(p);
 // Readability/visual scale for hostiles is art, not AI, reach or collision size.
 const enemyVisibility=p=>/\b(?:dusman(?:lar(?:da|in|i)?)?|mob(?:lar(?:da|in|i)?)?|kopek(?:ler(?:i|in)?)?|kurt(?:lar(?:i|in)?)?)\b/.test(p)&&/\b(?:kontrast\w*|belirgin|belirsiz|siluet\w*|model\w*|ufak|daha buyuk|karanlikta)\b/.test(p)&&!/\b(?:hitbox|carpisma|hasar|can puani|takip|isirma|saldiri hizi)\b/.test(p);
 const situatedTargetPanel=/\bdusmana ki(?:li)?tlendiginde (?:(?:ekranda|sagdaki|soldaki|kare|ufak|buyuk|gorunen|cikan) ){1,4}(?:panel(?:i|ini)?|kart(?:i|ini)?)\b/;
 const routeTerms=s=>norm(s).replace(/\bfps (?:ve )?(?:0 )?drop(?:u|lari|larini|lar)?\b/g,'fps takilma').replace(/\b(ayak|adim|yurume) sesler(?:i|ini|inin)\b/g,'$1 sesi').replace(/%(?=\d)/g,'% ').split(' ').map(w=>({mobilde:'mobil',mobile:'mobil',mobildeki:'mobil',telefonda:'telefon',telefonun:'telefon',apkda:'apk',apkde:'apk',webde:'web',masaustunde:'masaustu',ipadde:'ipad',tablette:'tablet',bilgisayarda:'pc',bilgisayarla:'pc',kumandayla:'kumanda',kumandaile:'kumanda',kontrolcuyle:'kontrolcu',gamepadle:'gamepad',androidde:'android',androiddeki:'android',webviewda:'webview',webviewde:'webview',masaustundeki:'masaustu',bestiyerde:'bestiyar',bestiyerdeki:'bestiyar',cadida:'cadi',cadinin:'cadi',asasi:'asa',asasini:'asa',asasiyla:'asa',sovalyede:'sovalye',sovalyenin:'sovalye',mahzende:'mahzen',mahzenin:'mahzen',envanterde:'envanter',envanterdeki:'envanter',cantada:'canta',ayarlarda:'ayarlar',ayarlari:'ayarlar',pelerini:'pelerin',miğferi:'migfer',migferi:'migfer',zirhi:'zirh',tuslari:'tus',butonlari:'buton',butonlarin:'buton',butonlarini:'buton',canlida:'canliya',maine:'main',mainde:'main',tusu:'tus',butonu:'buton',butonunu:'buton',minimapi:'minimap',minimapte:'minimap',performansi:'performans',animasyonu:'animasyon',animasyonlari:'animasyon',golgeyi:'golge',esyalari:'esya',yuklemeyi:'yukleme',sesleri:'ses',gorunumu:'gorunum',manevralari:'manevra'}[w]||w)).join(' ').replace(/\b(ayak|adim|yurume) ses(?:ini|lerini)\b/g,'$1 sesi').replace(/\b((?:bulut|sunucu)) (?:kaydi(?:na|ni|nin)?|kayitlar(?:a|i|ina|ini|inin)?)\b/g,'$1 kayit').replace(/\bsunucudaki (?:kayit|kayitlar(?:a|i|ina|ini|inin)?)\b/g,'sunucu kayit').replace(/\b(?:font|yazi|metin) tasma(?:si|sini|lari|larini)\b/g,'yazi tasmasi okunabilirlik').replace(/\btasan (?:yaziyi|yazilari|metni)\b/g,'yazi tasmasi okunabilirlik').replace(/\btemel saldiri(?:yi|ya|nin)\b/g,'temel saldiri').replace(/\bkombo (?:yazisi|yazisini|yazilari|yazilarini|etiketi|etiketini|bildirimi|bildirimini)\b/g,'kombo yazisi hud').replace(targetEnemyPanel,m=>m+' hud').replace(/((?:\b(?:vurunca|vurulunca|darbe alinca)\b)(?: [a-z0-9]+){0,5} (?:kuculuyor|kuculme|kuculmesini|kuculuyorlar)\b)/g,(m)=>m+' darbe').replace(enemyArtPhrase,(m)=>m+' bestiyar').replace(/^(.*)$/,(m)=>arenaGateDefect(m)?m+' boss kapisi':m).replace(/^(.*)$/,(m)=>enemyVisibility(m)?m+' bestiyar':m);
 const mention=(text,term)=>(' '+text+' ').includes(' '+term+' ');
 // Workflow files are actionable repository paths. An external URL or
 // an absolute disk path must never be clipped into a local source path.
 const cleanPath=x=>/^(?:(?:src|tools|docs|vendor|assets|editor|ops|android)\/[a-z0-9_./-]+|\.github\/workflows\/[a-z0-9_.-]+\.ya?ml)$/i.test(x)&&!x.split('/').some(p=>p==='..'||p==='.'||!p);
 const explicitFiles=text=>uniq((text.match(/(?<![\p{L}\p{N}_./:\\-])(?:(?:src|tools|docs|vendor|assets|editor|ops|android)\/|\.github\/workflows\/)[a-z0-9_./-]+/giu)||[]).map(x=>x.replace(/[.]+$/,''))).filter(cleanPath).slice(0,12);
 // Keep a specified cap distinct from an assigned value on the existing combat route.
 const attackResScope=p=>/\b(?:boss\w*|elit\w*|temel saldiri)\b/.test(p)&&/\bdirenc\w*\b/.test(p)&&/(?:%|\byuzde\b)\s*\d/.test(p);
 const attackResCap=p=>/\b(?:gecmesin|asmasin|limit olsun|tavan olsun|ust sinir olsun)\b/.test(p);
 const attackResPolicy=p=>attackResScope(p)&&(attackResCap(p)||/\b(?:olsun|cikabilsin|arasinda tut)\b/.test(p))&&!/\b(?:mi|mu|mudur|midir)\b/.test(p);
 const protect=/\b(dokunma|bozma|koru|degistirme|degismesin|bozulmasin|kaldirilmasin|silinmesin|kaldirma|silme|pushlama|yayinlama|ekleme|gonderme)\b/;
 const onlyPlan=/\b(?:(?:sadece|yalniz|once)\s+(?:oner|listele|tasarla|goster|onizleme|gorsel|incele)|(?:sadece|yalniz|yalnizca)\s+(?:bir\s+)?(?:plan(?:i|lama)?|taslak|rapor)\s+(?:hazirla|cikar|yaz|sun|olustur))\b/;
 const resultOverlay=/\b(?:mahzen karnesi|sefer ozeti|boss dustu(?: diye gelen)?)\b/;
 const resultOverlayEdit=p=>resultOverlay.test(p)&&(/\b(?:mahzen karnesi|sefer ozeti)\b/.test(p)||/\b(?:panel\w*|ekran\w*|bildirim\w*|pencere\w*)\b/.test(p))&&/\b(?:kaldir|kaldirilsin|(?:otomatik |kendiliginden )?acilmasin|cikmasin|gorunmesin)(?: lutfen)?$/.test(p);
 const activeEdit=/\b(yap|yapin|yapalim|uygula|duzelt|duzeltelim|ekle|ekleyelim|hizlandir|degistir|ayarla|guncelle|toparla|gelistir|buyut|buyusun|kucult|kuculsun|yavaslasin|seyreklessin|azalt|artir|arttir|uzat|kisalt|kaplasin|olustur|hazirla|yerlestir|hizala|hizalayalim|yayinla(?:yalim)?|pushla|iyilestir|guzellestir|guzellestirelim|kuvvetlendir|guclendir|entegre et|sadelestir|sadelestirelim|uret|uretelim|detaylandir|detaylandiralim)\b/;
 // “Yalnızca envanter hakkında hata raporu hazırla” asks for an
 // artifact, not an edit to inventory. “Önce rapor” also holds release.
 // Permit subjects between the scope
 // limiter and its object, but never jump across an independent edit.
 const reportOnly=/\b(?:sadece|yalniz|yalnizca)\s+((?:[a-z0-9]+\s+){0,6}?)rapor(?:u|unu)?\s+(?:hazirla|cikar|yaz|sun|olustur)\b/;
 const firstReport=/\bonce\s+((?:[a-z0-9]+\s+){0,6}?)rapor(?:u|unu)?\s+(?:hazirla|cikar|yaz|sun|olustur|gelsin)\b/;
 const onlyReport=p=>{const m=p.match(reportOnly)||p.match(firstReport);return m!=null&&!activeEdit.test(m[1]);};
 // Restore an existing behavior; do not equate “geri al” with a Git
 // reset, delivery permission, or questions about whether to revert.
 const restoreBehavior=/\b(?:geri al|eski haline (?:getir|dondur))(?:(?: lutfen| tekrar)){0,2}$/;
 // Restore a named game surface, not a Git branch, deployment, or save.
 const restoreGamePresentation=p=>/\b(?:hud|panel\w*|menu\w*|buton\w*|tus\w*|yazi\w*|golge\w*|isi[kg]\w*|animasyon\w*|cephe\w*|hareket\w*|doku\w*)\b/.test(p)&&!/\b(?:git|reset|commit|branch|dal|repo|kaydi|surum|sunucu)\b/.test(p)&&/\b(?:eski(?:si| hali) gibi (?:olsun|dursun|gorunsun|calissin)|(?:eski haline|bir onceki haline) donsun)(?: (?:lutfen|once))?$/.test(p);
 const guardedAnd=/\b(dokunma|bozma|koru|de[gğ][iı][sş]tirme|de[gğ][iı][sş]mesin|bozulmas[ıi]n|kald[ıi]r[ıi]lmas[ıi]n|silinmesin|kald[ıi]rma|silme|pushlama|yay[ıi]nlama|ekleme|g[oö]nderme)\s+ve\s+/gi;
 const reviewClause=/\bonce(?: (?!sonra\b)[a-z0-9]+){0,7} (?:goster|sor|onizle)\b/;
 const mainTarget=/\b(main|mainle|ana dal(?:a|i|da)?)\b/;
 const passiveLive=/\b(?:(?:canliya|uretime|yayina|dagitima) (?:alinmasin|cikmasin|cikarilmasin|gonderilmesin|gecirilmesin)|web yayinini yapmayalim|yay(?:in|im)lanmasin)(?: (?:lutfen|sakin|simdilik)){0,2}$/;
 const noLive=/\b(?:canliya|uretime|dagitima|yayina|prod|production|web) (?:\w+ ){0,3}(?:yay(?:in|im)lama(?:yin|yalim)?|deploy etme(?:yin|yelim)?|alma(?:yin|yalim)?|cik(?:ma(?:yin|yalim)?|arma(?:yin|yalim)?)|gonderme(?:yin|yelim)?|tasima(?:yin|yalim)?|gecirme(?:yin|yelim)?)(?: (?:lutfen|sakin|simdilik)){0,2}$|(?:^| )yay(?:in|im)lama(?:yin|yalim)?(?: (?:lutfen|sakin|simdilik)){0,2}$|\b(?:yayin|deploy) (?:yapma(?:yin|yalim)?|acma(?:yin|yalim)?)(?: (?:lutfen|sakin|simdilik)){0,2}$/;
 const noMain=/\b(?:alinmasin|birlestirilmesin|gonderilmesin|pushlanmasin|pushlama|birlestirme|gonderme|yayinlama|alma|gecme|dokunma|degistirme)(?:yin|yalim|yelim)?(?: (?:lutfen|sakin|simdilik)){0,2}$/;
 const inlineMain=/\b(?:main(?: e)?|ana dal(?:a|da|i)?) (?:dokunmadan|degistirmeden|pushlamadan|birlestirmeden|almadan)\b/g;
 const inlineLive=/\b(?:canliya|uretime|prod(?:uction)?|dagitima) (?:almadan|yayinlamadan|cikmadan|cikarmadan|gondermeden|gecirmeden|deploy etmeden|dokunmadan(?! (?:mi|mu)\b))\b/g;
 const inlineGuards=p=>[...p.matchAll(inlineMain),...p.matchAll(inlineLive)].map(x=>x[0]);
 const stripInline=p=>p.replace(inlineMain,' ').replace(inlineLive,' ').trim().replace(/ {2,}/g,' ');
 // Size words such as "küçültme" are also nouns; only a clause-ending
 // negative (or its explicit conjunction boundary) protects that surface.
 const sizeGuard=/\b(?:buyut|kucult|dusur|yukselt|azalt|arttir|artir)me(?:yin|yelim)?(?: (?:lutfen|sakin|simdilik)){0,2}$|\b(?:azalt|arttir|artir)ma(?:yin|yalim)?(?: (?:lutfen|sakin|simdilik)){0,2}$/;
 const sizeAnd=/\b((?:b[uü]y[uü]t|k[uü][cç][uü]lt|d[uü][sş][uü]r|y[uü]kselt)me(?:yin|yelim)?|(?:azalt|artt[ıi]r|art[ıi]r)ma(?:y[ıi]n|yal[ıi]m)?)(\s+(?:l[uü]tfen|sak[ıi]n|[sş]imdilik))?\s+ve\s+(?=[^.;!?,\n]{1,140}\b(?:yap|d[uü]zelt|sadele[sş]tir|k[uü][cç][uü]lt|b[uü]y[uü]t|azalt|artt[ıi]r|art[ıi]r|g[uü]ncelle|a[cç]|kapat)\b)/gi;
 const hudKeepAnd=/([^.;!?\n]{1,175}?\b(?:aynen|oldu[gğ]u (?:gibi|yerde)) (?:b[ıi]rak|kals[ıi]n))\s+ve\s+(?=[^.;!?,\n]{1,130}\b(?:d[uü]zelt|sadele[sş]tir|k[uü][cç][uü]lt|b[uü]y[uü]t|a[cç]|kapat|hizala)\b)/giu;
 const guardAndBoundaries=s=>s.replace(guardedAnd,'$1\n').replace(sizeAnd,'$1$2\n').replace(hudKeepAnd,(whole,left)=>preserveHudPosition(routeTerms(left))?left+'\n':whole);
 const noNeedLive=/\b(?:canli yayina|web yayini(?:na)?|canliya (?:almaya|cikmaya|cikarmaya|yayinlamaya|gecirmeye)|uretime (?:almaya|cikmaya|yayinlamaya|gondermeye|gecirmeye)) (?:gerek|ihtiyac) yok(?: (?:lutfen|simdilik))?$/;
 const noNeedMain=/\b(?:ana dala|main(?: e| a)?)(?: (?:almaya|birlestirmeye|pushlamaya|gondermeye))? (?:gerek|ihtiyac) yok(?: (?:lutfen|simdilik))?$/;
 const deniesLive=p=>noLive.test(p)||passiveLive.test(p)||noNeedLive.test(p);
 const holdMainTransfer=/\b(?:ana dal(?:a|i)|main(?: e| i|e)?) (?:aktar(?:ma(?:yin|yalim)?|ilmasin)|tasi(?:ma(?:yin|yalim)?|nmasin))(?: (?:lutfen|sakin|simdilik)){0,2}$/;
 const deniesMain=p=>noNeedMain.test(p)||holdMainTransfer.test(p)||(mainTarget.test(p)&&noMain.test(p));
 // Protect an excluded asset in short “A değil, B’yi yap” lists.
 // Exact suffix keeps questions (“değil mi?”) and numeric comparisons out.
 const assetContrast=/^(?:sadece )?(?:harita ikonu|mobil hud|kontrol tusu|karakter modeli|envanter|animasyon|minimap|hud|(?:png )?ikon(?:u|lari)?|model(?:i)?) degil$/;
 // Passive save-preservation wording still protects the backend when
 // the neighboring executable command touches a different surface.
 const preserveSave=/\b(?:bulut|sunucu) kayit\b.*\b(?:aynen|oldugu gibi) (?:kalsin|kalacak)\b\s*$/;
 // A saved character/slot is not a character model or an inventory position.
 const characterSaveKeep=p=>/^(?:lutfen )?(?:(?:oyuncularin |mevcut )?karakter (?:kayitlar(?:i|imiz)?|slotlar(?:i|imiz)?|kaydi)|(?:mevcut )?kayitli karakter(?:ler|lerimiz)?) (?:(?:ayni|aynen|oldugu gibi|yerinde) (?:kalsin|kalacak)|sifirlanmasin|silinmesin)(?: lutfen)?$/.test(p);

 // A named surface followed by “hariç” is excluded when a broader
 // executable instruction follows. The route-only split does not grant delivery.
 const excludedSurface=/^(?:minimap|harita ikonu|hud|mobil hud|ust bar|ayar paneli|ayarlar|envanter|kontrol tusu|kombat tuslari)$/;
 const excludedList=s=>s.split(' ve ').every(x=>excludedSurface.test(x));
 const excludedScope=p=>p.endsWith(' haric')&&excludedList(p.slice(0,-6));
 function splitException(part){
  const m=part.match(/^(.{1,100}?)\s+hari[cç]\s*,?\s+(.+)$/iu);
  if(!m||!excludedList(routeTerms(m[1])))return [part];
  const work=routeTerms(m[2]);
  if(!/^(?:tum|butun|geri kalan|kalan|diger)\b/.test(work)||!(activeEdit.test(work)||/\byenile\b/.test(work)))return [part];
  return [part.slice(0,part.length-m[2].length).replace(/[,\s]+$/g,''),m[2]];
 }
 // Visual scaling does not waive the existing interactive hit area.
 const hitArea=/\b(?:dokunma|tiklama|etkilesim) alan(?:i|ini|lari|larini)\b/;
 const preserveHitArea=p=>/\b(?:butonlara|tuslara) basmak zorlasmasin$/.test(p)||hitArea.test(p)&&/\b(?:(?:ayni|sabit|oldugu gibi|yerinde) (?:kalsin|birak)|degismesin|koru)\b$/.test(p);
 // Position-only requests leave the protected HUD geometry intact without
 // protecting a matching but unrelated item, room, or world object.
 const hudSurface=/\b(?:minimap|sosyal|kademe(?:si|yi|yiyle)?|kombat|hud|tus(?:un|lar(?:in|i)?)?|tus duzen\w*)\b/;
 const passiveHudPosition=/\b(?:(?:(?:yeri|yerleri|konumu|konumlari) )?(?:sabit|ayni|yerinde) kalsin|(?:yerini|yerlerini|konumunu|konumlarini) (?:oynatma|kaydirma))$/;
 const preserveHudPosition=p=>hudSurface.test(p)&&(/\b(?:aynen|oldugu (?:gibi|yerde)) (?:birak|kalsin)\b/.test(p)||passiveHudPosition.test(p))&&!/\b(?:mi|mu|miyim|muyum|mali mi|mali miyim)\b/.test(p);
 const demoAccessKeep=p=>/^(?:lutfen )?(?:ilk (?:iki|2) mahzen|mahzen 1(?: ve)? (?:mahzen )?2) (?:herkese acik|giris istemeden acik) (?:kalsin|kalacak)(?: lutfen)?$/.test(p);
 const persistentScopeKeep=p=>characterSaveKeep(p)||demoAccessKeep(p);
 const guarded=p=>protect.test(p)||sizeGuard.test(p)||deniesLive(p)||deniesMain(p)||assetContrast.test(p)||preserveSave.test(p)||persistentScopeKeep(p)||excludedScope(p)||preserveHitArea(p)||preserveHudPosition(p);
 const deliveryGate=/\b(?:onay (?:verirsem|verirsen|gelirse|gelince|cikarsa|verilirse|alininca)|(?:onaydan|testten|dogrulamadan|kontrolden) sonra|(?:kota|limit) (?:yenilenince|acilinca|duzelince)|(?:ci|test(?:ler|i|leri)?|smoke|derleme|kontroller?)(?: [a-z0-9]+){0,4} (?:gecerse|gecerlerse|gecince|gec(?:tikten|ildikten) sonra|basarili(?:ysa| olursa| olunca)|yesil(?:se| olursa| olunca)|bitince|tamamlaninca|gecmedi|basarisiz|fail|hata verdi)|(?:ben )?(?:soyleyince|soyledigimde|istedigimde|haber verince|haber verdigimde)|(?:basla|yayinla) dedigimde|(?:ben |tekrar |eger (?:ben )?)(?:istersem|talep edersem|izin verirsem|(?:yayina|ana dala) izin verirsem)|her sey yolundaysa)\b/;
 // Colloquial approval gates can stand alone after “ama” and must not
 // let a previous positive delivery clause pass.
 const approvalWithheld=/\b(?:onaylamadan|onay (?:almadan|vermeden)|izin (?:almadan|vermeden)) (?:degil|olmaz|yapma|yay(?:in|im)lama|alma)\b|\b(?:onay(?:im)?|iznim) olmadan (?:degil|olmaz|yapma|yay(?:in|im)lama|alma)\b/;
 // A preview artifact or a personal preview is a review step, not delivery.
 const previewFirst=/\b(?:(?:once(?: (?!sonra\b)[a-z0-9]+){0,6} )?onizleme (?:olarak|halinde) (?:ver|at|goster|sun)|once(?: (?!sonra\b)[a-z0-9]+){0,5} onizlet|(?:once (?:bir )?onizleyeyim|onizleyeyim once))(?! (?:mi|mu)\b)\b/;
 const personalReview=/\b(?:begenirsem|begendiysem|icime sinerse|istedigim gibiyse|oldu dersem|tamam dersem|uygun bulursam|(?:ben )?olur ver(?:ince|irsem|dikten sonra)|(?:ben )?yesil isik yak(?:arsam|inca|tiktan sonra)|onayim gelene kadar|(?:onizlemeyi|gorseli) begendikten sonra)\b/;
 const verifyBefore=/\bonce(?: (?!sonra\b)[a-z0-9]+){0,5} (?:test et|test(?:i|leri)? (?:tamamla|bitir|calistir|yap)|kontrol et|dogrula)\b/;
 const literalSpan=/\x60{3}[\s\S]*?\x60{3}|\x60[^\x60\r\n]+\x60|"[^"\r\n]*"|“[^”\r\n]*”|‘[^’\r\n]*’|«[^»\r\n]*»|(?<![\p{L}\p{N}])'[^'\r\n]+'(?![\p{L}\p{N}])/gu;
 const discussing=/\b(?:ne demek|ne olur|ne oluyor|ne ise yarar|mi diyorsun|mu diyorsun|denince|komutu (?:nedir|ne|nasil)|kelimesini|ifadesini|ornegini)\b/;
 // A standalone negative continuation is a halt, unlike "main'e devam etme".
 const stopContinuation=/^(?:(?:lutfen|simdilik|artik) ){0,2}(?:(?:bu ise|bu goreve|buna) )?devam etme(?:yin|yelim)?(?: (?:lutfen|simdilik|artik))?$/;
 const stopCommand=/^(?:lutfen )?(?:simdilik )?(?:(?:dur|bekle)(?:$| (?:simdi|artik|biraz|burada|sakin)$)|(?:bunu |gorevi |isi )?iptal(?: et)?$|vazgectim$)/;
 const clauses=s=>guardAndBoundaries(s).split(/[\n;!?]+|,\s+|\s+(?:ama|fakat|ancak)\s+|(?<!\d)\.(?:\s+|$)/i).flatMap(sentence=>{
  const list=sentence.split(/\s+ve\s+/i);
  if(list.length<2)return [sentence];
  const guardedDelivery=p=>deniesLive(routeTerms(p))||deniesMain(routeTerms(p));
  return list.some(guardedDelivery)||splitPreservation(sentence).length>1?list:[sentence];
 }).map(x=>x.trim()).filter(Boolean);
 // Commas in a shared-object protection list are not separate change requests.
 // Keep the real command boundaries and do not modify delivery authorization parsing.
 const protectedListTail=/\b(?:dokunma|bozma|koru|degistirme|degismesin|bozulmasin|kaldirilmasin|silinmesin|kaldirma|silme|ekleme|gonderme)(?: lutfen)?$/;
 const separateCommand=/\b(?:tasarla|yenile|ac|kapat|incele|denetle|bak|sil|kaldir|goster|oner|listele|aktar|baslat|bitir|duzelsin|degissin|artir|azalt|olsun|kalmasin|kalacak|mi|mu|nasil|neden|lutfen|canliya|main|deploy|dur|bekle|iptal|sonra|once)\b/;
 function splitPreservation(fragment){
  const m=fragment.match(/^(.+?)\s+ve\s+(.+)$/iu);
  if(!m)return [fragment];
  const a=routeTerms(m[1]),b=routeTerms(m[2]);
  return activeEdit.test(a)&&(preserveHitArea(b)||persistentScopeKeep(b))||persistentScopeKeep(a)&&activeEdit.test(b)?[m[1],m[2]]:[fragment];
 }
 function targetClauses(s){
  return guardAndBoundaries(s).split(/[\n;!?]+|\s+(?:ama|fakat|ancak)\s+|(?<!\d)\.(?:\s+|$)/i).flatMap(sentence=>{
   const fragments=splitException(sentence).flatMap(p=>p.split(/,\s+/)).flatMap(p=>{
    const parts=p.split(/\s+ve\s+/i);return parts.length>1&&parts.some(x=>holdMainTransfer.test(routeTerms(x)))?parts:[p];
   }).map(x=>x.trim()).filter(Boolean),result=[];
   for(const fragment of fragments){
    const p=routeTerms(fragment);
    if((protectedListTail.test(p)||sizeGuard.test(p)||preserveHudPosition(p))&&!activeEdit.test(p)){
     const list=[fragment];
     while(result.length){
      const previous=routeTerms(result.at(-1));
      if(previous.split(' ').length>4||activeEdit.test(previous)||guarded(previous)||separateCommand.test(previous))break;
      list.unshift(result.pop());
     }
     result.push(list.join(', '));
    }else result.push(...splitPreservation(fragment));
   }
   return result;
  });
 }
 // A request for the state of a previous job is not permission to resume it.
 const statusQuery=/\b(?:ne(?:ler)? (?:kaldi|yaptin|bitti|tamamlandi)|ne kadar (?:yaptin|ilerledin|kaldi)|hangileri (?:bitti|kaldi|tamamlandi)|nerede kaldik|kaldigin yer neresi|su an ne durumdayiz|is ne durumda)\b/;
 const query=/\b(neden|nasil|mi|mu|nedir|kac|nerede)\b/;
 function buildLookup(rules){
  const index=new Map();
  for(const m of rules)for(const term of m.terms){
    const first=term.split(' ')[0], a=index.get(first)||[];
    a.push([m,term]);index.set(first,a);
  }
  return index;
 }
 function create(source){
  const rules=modules(source), index=buildLookup(rules);
  function route(raw,options={}){
   if(typeof raw!=='string')throw new TypeError('İstek metin olmalı');
   if(raw.length>MAX)throw new RangeError('İstek en fazla '+MAX+' karakter olabilir');
   const text=raw.trim();if(!text)throw new Error('Önce bir istek yaz');
   const direct=text.replace(literalSpan,' ');
   const clean=norm(text), parts=targetClauses(text), normalized=clauses(direct).map(routeTerms);
   const commands=direct.split(/([?!;\n]+|(?<!\d)\.(?:\s+|$))/);
   const stopRequested=normalized.some(p=>stopCommand.test(p))||commands.some((p,i)=>i%2===0&&!commands[i+1]?.includes('?')&&clauses(p).some(q=>stopContinuation.test(routeTerms(q))));
   const candidates=new Map();
   for(const part of parts){
    const words=stripInline(routeTerms(part));const guard=guarded(words);
    const stop=stopRequested&&stopCommand.test(words);
    for(const word of new Set(words.split(' ')))for(const [m,t] of index.get(word)||[]){
     if(!mention(words,t)||(m.id==='100'&&!stop))continue;
     const entry=candidates.get(m.id)||{...m,hits:new Set(),guard:false,positive:false};
     entry.hits.add(t);
     if(guard)entry.guard=true;else entry.positive=true;
     candidates.set(m.id,entry);
    }
   }
   const matched=[...candidates.values()].sort((a,b)=>Number(a.id)-Number(b.id));
   // Keep spoken Turkish percentages and standalone multipliers verbatim.
   // Attach counts to named game assets or rarity tiers when “adet” is omitted.
   // A resolution such as 1920×1080 or 1920 x 1080 is not a factor.
   // Two equal factors must not collapse the separate cooldown/mana requirements.
   const factor='(\\d+(?:[.,]\\d+)?\\s*(?:[×x]|kat)|(?:bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on)\\s+kat)';
   const findFactor=(prefix,suffix='')=>direct.match(new RegExp(prefix+factor+suffix,'iu'))?.[1];
   const cooldownFactor=findFactor('\\b(?:cooldown|bekleme süresi|soğuma süresi)(?: (?:süresi|süreleri|süresini))?\\s+');
   const manaFactor=findFactor('\\bmana(?: (?:maliyeti|tüketimi|harcaması|maliyetini))?\\s+')||findFactor('(?<![a-z0-9])','\\s+(?:daha\\s+)?fazla\\s+mana\\b');
   const pairedSkillTuning=!!(cooldownFactor&&manaFactor);
   const numeric=uniq([...(text.match(/(?:%\s*\d+(?:[.,]\d+)?|(?<![\p{L}\p{N}])yüzde\s+(?:\d+(?:[.,]\d+)?|(?:yüz|doksan|seksen|yetmiş|altmış|elli|kırk|otuz|yirmi|on)(?:\s+(?:dokuz|sekiz|yedi|altı|beş|dört|üç|iki|bir))?|dokuz|sekiz|yedi|altı|beş|dört|üç|iki|bir|sıfır)(?![\p{L}\p{N}])|(?<![\p{L}\p{N}])\d+(?:[.,]\d+)?\s*[×x](?!\s*\d|[\p{L}\p{N}])|(?<![\p{L}\p{N}.,])(?<!\d\s*[×x]\s*)\d+\s+(?:(?:(?:mitik|ilahi|nadir)(?:\s+(?:model|eşya|item))?)|miğfer|silah|zırh|ayakkabı|eldiven|pelerin|boss|düşman|görsel|ikon|model|eşya|item|set)(?![\p{L}\p{N}])|\d+(?:[.,]\d+)?\s*(?:%|fps\b|ms\b|saniye\b|dakika(?:da)?\b|saat(?:te)?\b|kat\b|mb\b|gb\b|mahzen\b|katman\b|adet\b))/giu)||[]),...(pairedSkillTuning?['Bekleme süresi: '+cooldownFactor,'Mana: '+manaFactor]:[])]).slice(0,18);
   const codes=uniq(text.match(/\b(?:P\d{3}[a-z]?|V\d-\d{2})\b/gi)||[]).slice(0,10);
   // Keep embedded save-preservation language visible without suppressing its parent task.
   const inlineSave=/\b(?:(?:oyuncu|mevcut|karakter|bulut|sunucu)\s+)?(?:kayd[ıi](?:n[ıi])?|kay[ıi]t(?:lar[ıi]n[ıi]|lar[ıi]|[ıi]n[ıi])?)\s+(?:de[gğ]i[sş]tirmeden|oldu[gğ]u gibi b[ıi]rak|aynen koru)(?![\p{L}\p{N}])/giu;
   const saveGuards=text.split(/(?<=[.!?])\s+|[\r\n]+/u).flatMap(p=>/\?\s*$/u.test(p)?[]:[...p.replace(literalSpan,' ').matchAll(inlineSave)].map(m=>m[0].trim()));
   const packageGuards=text.split(/(?<=[.!?])\s+|[\r\n]+/u).flatMap(sentence=>{
    if(/\?\s*$/u.test(sentence)||!/\b(?:apk|kapali beta(?:ya|da)?)\b/.test(routeTerms(sentence.replace(literalSpan,' '))))return [];
    return sentence.replace(literalSpan,' ').split(/\s*,\s*|\s+ama\s+/iu).map(w=>w.trim().replace(/[.!]$/u,'')).filter(w=>/^(?:apk\s*(?:yai|ya|yi)?\s+(?:alma|elleme|dagitma)|dagitma|herkese acma)$/.test(routeTerms(w)));
   });
   // Reporting limits are not instructions to change or disable measurement.
   const measurementGuards=text.split(/(?<=[.!?])\s+|[\r\n]+/u).flatMap(sentence=>{
    if(/\?\s*$/u.test(sentence))return [];
    return sentence.replace(literalSpan,' ').split(/\s*,\s*|\s+(?:ama|ancak)\s+/iu).map(w=>w.trim().replace(/[.!]$/u,'')).filter(w=>/^(?:(?:(?:bunu|sonucu|sonuclari|olcumu|emulasyonu) )?fiziksel cihaz testi gibi sunma|(?:sabit )?\d+(?: \d+)? fps garantisi verme)$/.test(routeTerms(w)));
   });
   // Disabling the automatic hint does not remove the voluntary Rest Stone hints.
   const restTipKeep=p=>/^dinlenme tas(?:i n?da|inda|i da|inda da|larinda) (?:mevcut )?(?:ipuclari|ipucu|ipuclarini)(?: sekmesi)? (?:kalsin|koru|aynen kalsin|silme)$/.test(routeTerms(p));
   const restTipGuards=text.split(/(?<=[.!?])\s+|[\r\n]+/u).flatMap(sentence=>{
    if(/\?\s*$/u.test(sentence))return [];
    return sentence.replace(literalSpan,' ').split(/\s*[,;]\s*|\s+(?:ama|ancak)\s+/iu).map(w=>w.trim().replace(/[.!]$/u,'')).filter(restTipKeep);
   });
   const slotGuards=direct.split(/([?!;\n]+|(?<!\d)\.(?:\s+|$))/u).flatMap((p,i,a)=>i%2||a[i+1]?.includes('?')?[]:
     p.split(/\s*[,;]\s*|\s+(?:ama|ancak|fakat)\s+/iu).flatMap(splitPreservation).map(x=>x.trim()).filter(x=>persistentScopeKeep(routeTerms(x))));
   const guards=uniq([...parts.filter(p=>guarded(stripInline(routeTerms(p)))&&!persistentScopeKeep(routeTerms(p))),...normalized.flatMap(inlineGuards),...saveGuards,...packageGuards,...measurementGuards,...restTipGuards,...slotGuards]);
   const combatParts=parts.map(routeTerms);
   for(const [n,p] of combatParts.entries()){
    if(attackResPolicy(p)&&attackResCap(p)||n>0&&attackResScope(combatParts[n-1])&&/^(?:%|yuzde) \d+(?: \d+)? (?:limit|tavan|ust sinir) olsun$/.test(p))guards.push(parts[n]);
   }
   // A visual shortlist remains in review until the person chooses, even if
   // the same request also names the eventual delivery step.
   const choiceCue=/\b(?:onizleme\w*|tasarim\w*|secenek\w*|ornek\w*|gorsel\w*|mocap\w*|alternatif\w*)\b.*\b(?:goster|at|sun|ver)\b/;
   const choosing=/\b(?:(?:ben|kendim) seceyim|(?:goster|sun|ver|at) seceyim)\b(?! (?:mi|mu)\b)/;
   const choiceBeforeDelivery=normalized.some((p,i)=>!discussing.test(p)&&choosing.test(p)&&(choiceCue.test(p)||(i>0&&choiceCue.test(normalized[i-1]))));
   const userReview=choiceBeforeDelivery||normalized.some(p=>(personalReview.test(p)||previewFirst.test(p))&&!discussing.test(p));
   const deliveryExample=/\b(?:(?:yayin|dagitim|deploy|push) komutu ornegi|ornek (?:yayin|dagitim|deploy|push) komutu)\b/;
   // A question about what was said, or what a command means, is not a task.
   const quotedNote=/^(?:not dus|not al|not et|not olarak sakla|sadece not|yalniz not|kenar notu|ornek komut|komut ornegi)\b/;
   const intentQuestion=/\b(?:m[ui] (?:dedim|demisim|yazdim|yazmisim|soyledim|istemisim|istedim)|ne ise yarar|ne anlama gelir|ne demek)\b/;
   const safeWrites=normalized.map(stripInline).filter(p=>!deliveryExample.test(p)&&!quotedNote.test(p)&&!intentQuestion.test(p)&&!guarded(p)&&!onlyPlan.test(p)&&!onlyReport(p)&&!reviewClause.test(p)&&(!userReview||!personalReview.test(p)));
   // Preserve the interrogative boundary for release flags only; an actual
   // command later in the same message still counts as a separate request.
   const deliverySegments=direct.split(/([?!;\n]+|(?<!\d)\.(?:\s+|$))/);
   const eligibleDelivery=new Set(deliverySegments.flatMap((segment,i)=>
    i%2===0&&!deliverySegments[i+1]?.includes('?')?clauses(segment).map(routeTerms).map(stripInline):[]));
   const deliveryWrites=safeWrites.filter(p=>eligibleDelivery.has(p)&&!discussing.test(p));
   // Binding a delivery verb to a different conjunct must not turn a
   // read-only main reference into a write, or a preview into a live release.
   const negatedReport=/\b(?:pushla(?:yalim)?|birlestir|al|yayinla(?:yalim)?|yayimla(?:yalim)?|deploy(?: et)?|canliya cik(?:ar)?) (?:diye )?de(?:miyorum|medim|miyoruz|medik)\b/;
   const releaseActions=deliveryWrites.flatMap(p=>p.split(/ ve /)).filter(p=>!negatedReport.test(p));
   const previewTarget=/\b(?:onizleme(?:yi|ye|de|si(?:ni|ne|nde)?)?|preview|test dal(?:i(?:na|nda|nin)?|ina|inda)?|gorev dal(?:i(?:na|nda|nin)?|ina|inda)?)\b/;
   const closedBetaTarget=/\bkapali (?:web )?(?:beta(?:ya|da|sina|sinda)|beta ortam(?:ina|inda))\b/;
   const explicitProduction=/\b(?:canliya|uretime|production|prod)\b/;
   const denyLive=normalized.some(p=>deniesLive(p)||[...p.matchAll(inlineLive)].length>0);
   const denyMain=normalized.some(p=>deniesMain(p)||[...p.matchAll(inlineMain)].length>0);
   const politeEdit=/\b(?:duzeltir|degistirir|yapar|uygular|ekler|hizlandirir|gunceller|gelistirir|guzellestirir|hizalar|hazirlar) m[ui]s[iu]n(?:[ui]z)?\b/;
   // “Kayıt testini yap” runs verification, unlike “test kodunu ekle”.
   // Remove only the verification predicate; independent edits still count.
   const editText=p=>p.replace(/\b(?:test(?:i|ini|leri|lerini)?|olcum(?:u|unu|leri|lerini)?|deneme(?:yi|sini)?|kontrol(?:u|unu|leri|lerini)?) (?:yap|yapin|yapalim|yapar m[ui]s[iu]n(?:[ui]z)?)\b/g,' ');
   const overflowEdit=/\byazi tasmasi okunabilirlik (?:gider|onle|sigdir)\b/;
   // "Taşıyor, bunu çöz" is an edit for game interface text, not a
   // keyboard binding change or a read-only fit check.
   const overflowComplaint=p=>/\b(?:hud\w*|panel\w*|buton\w*|ayar\w*|ekran\w*|envanter\w*|menu\w*|mobil\w*|kutu\w*|yazi tasmasi okunabilirlik)\b/.test(p)&&/\b(?:yazi\w*|font\w*|metin\w*|etiket\w*|punto\w*|tasan)\b/.test(p)&&/\b(?:tasi(?:yor|yorlar)|sigmiyor\w*|tasmasi|tasan|tasiyor|tasiyorlar)\b/.test(p)&&!query.test(p);
   const solveOverflow=p=>/\b(?:coz|cozelim|cozun|cozum bul)\b(?: (?:lutfen|artik))?$/.test(p)&&!query.test(p);
   const clearOverflow=safeWrites.some((p,i)=>solveOverflow(p)&&(overflowComplaint(p)||(i>0&&overflowComplaint(safeWrites[i-1]))));
   // Inventory dismissal is a UI behavior: distinguish “kapanmasın” and
   // a defect to repair from a question about what the panel currently does.
   const inventoryDismissScope=p=>/\b(?:gereksizi|gereksizleri) sat(?:ma)?\b/.test(p)&&/\b(?:panel\w*|pencere\w*|onay\w*)\b/.test(p)||/\benvanter(?:i|in)?\b/.test(p)&&/\b(?:3b|3d|uc boyutlu) karakter\w*\b/.test(p)&&/\b(?:tiklayinca|tiklandiginda|dokununca|dokunuldugunda)\b/.test(p);
   const inventoryDismissDefect=p=>inventoryDismissScope(p)&&/\b(?:kapanmiyor|kapaniyor|acik kaliyor)\b/.test(p);
   const inventoryDismissFix=p=>/\b(?:coz|cozelim|cozun|duzelt)\b(?: (?:lutfen|artik))?$/.test(p);
   const inventoryDismissRequested=deliveryWrites.some((p,i)=>!query.test(p)&&(
    inventoryDismissScope(p)&&/\b(?:kapanmasin|kapansin|acik kalmasin|acik kalsin)\b/.test(p)||
    inventoryDismissFix(p)&&(inventoryDismissDefect(p)||(i>0&&inventoryDismissDefect(deliveryWrites[i-1])))));
   const comboOverlayEdit=p=>/\bkombo yazisi hud\b/.test(p)&&/\b(?:yukari al|asagi al|(?:\d+(?: \d+)? )?saniye (?:dursun|gorunsun)|kaybolsun)\b/.test(p);
   // An in-inventory representation is a distinct visual request, not a world model replacement.
   const inventoryPortraitEdit=p=>/\benvanter\b/.test(p)&&/\b(?:3b|3d|uc boyutlu)\b/.test(p)&&/\b(?:gorsel|portre)\b/.test(p)&&/\b(?:karizmatik|temsili|temsilen|temsil|durus\w*|poz\w*|ayri)\b/.test(p)&&/\b(?:olarak dursun|olsun|gosterilsin)\b/.test(p)&&!/\b(?:mi|mu|mudur|midir)\b/.test(p);
   // Footstep cadence follows movement speed; keep it distinct from changing volume.
   const stepCadenceEdit=p=>/\b(?:ayak|adim|yurume) sesi\b/.test(p)&&/\b(?:yavas yur\u0075\w*|yuruyus hizi\w*|yurume hizi\w*|hizima|hareket hizi\w*)\b/.test(p)&&/\b(?:uyarla|yavaslamali|hizlanmali)\b/.test(p)&&!/\b(?:mi|mu|midir|mudur)\b/.test(p);
   const enemyArtEdit=p=>/\bbestiyar\b/.test(p)&&/\b(?:revize et|tasarla|yenile|gorseli lazim|gorselleri lazim)\b/.test(p)&&!/\b(?:mi|mu|midir|mudur)\b/.test(p);
   const equippedVisualCollision=p=>/\b(?:tak(?:tigim|tim|inca)|giy(?:digim|dim|iyorum|ince)|kusandigim|kusandim)\b/.test(p)&&/\b(?:item\w*|esya\w*|zirh\w*|migfer\w*)\b/.test(p)&&/\b(?:karakter\w*|sovalye\w*|cadi\w*)\b/.test(p)&&/\b(?:gozukmuyor|gorunmuyor|siyah (?:zirh|migfer)\w*|migfer de ekliyor|ust uste biniyor)\b/.test(p);
   const preserveGearAppearance=normalized.some(p=>/\b(?:gorunum\w*|gorunus\w*|gorsel\w*|zirh\w*) (?:degistirme|bozma)$/.test(p));
   const equippedArtLegibility=p=>!preserveGearAppearance&&/\b(?:giyildiginde|kusandigimda|kusandiginda|kusandigimizda|takildiginda)\b/.test(p)&&/\b(?:item\w*|esya\w*|zirh\w*|migfer\w*)\b/.test(p)&&/\b(?:gorsel\w*|goruntu\w*|gorunum\w*|gorunus\w*)\b/.test(p)&&/\b(?:anlasilmiyor|belli olmuyor|ayirt edilmiyor)\b/.test(p)&&!query.test(p)&&!/\b(?:ikon\w*|canta|envanter|portre\w*|istatistik\w*|nadirlik\w*|degistirme|dokunma)\b/.test(p);
   const equippedVisualRequested=safeWrites.some(p=>(equippedVisualCollision(p)||equippedArtLegibility(p))&&!query.test(p));
   const wellFloorReadability=p=>/\b(?:mahzen sec(?:me|im(?:i|inde|inin)?)?|(?:kul )?kuyu(?:su)? (?:secim\w*|panel\w*))\b/.test(p)&&/\b(?:yazi\w*|metin\w*|etiket\w*)\b/.test(p)&&/\b(?:okunmuyor|okunabilir\w*|tasm\w*|tasiyor)\b/.test(p);
   const wellFloorEdit=p=>wellFloorReadability(p)&&!query.test(p)&&(/\b(?:duzelt|iyilestir|cozum bul)\b/.test(p)||/\b(?:okunmuyor|tasiyor)$/.test(p))&&!/\b(?:duzeltme|dokunma|degistirme|elleme)\b/.test(p);
   const wellFloorRequested=safeWrites.some(wellFloorEdit);
   const ashLoadAppearance=p=>/\bkul yuk(?:u|unu) (?:panel\w*|gosterge\w*|rozet\w*)\b/.test(p)&&/\b(?:kucult|kuculsun|buyut|buyusun|saydamlas(?:sin|tir)|seffaflas(?:sin|tir)|opaklik\w*|hizala|yerlestir)\b/.test(p);
   const ashLoadEdit=p=>ashLoadAppearance(p)&&!query.test(p)&&!/\b(?:mi|mu|midir|mudur)\b/.test(p);
   const audioResumeRequested=safeWrites.some(p=>/\b(?:ses(?:i|ler)?|muzik)\b/.test(p)&&/\b(?:sekme\w*|arka plan\w*|asagiya alip)\b/.test(p)&&/\b(?:gidiyor|kesiliyor|gelmiyor|donmuyor|kayboluyor)\b/.test(p)&&activeEdit.test(p)&&!query.test(p));
   const ashLoadLayoutRequested=safeWrites.some(ashLoadEdit);
   const floorPickerClarity=p=>/\b(?:kademe secimi|mahzen secimi)\b/.test(p)&&/\b(?:daha )?(?:belirgin|okunakli|okunur) olmali$/.test(p)&&!/\b(?:mi|mu|zorluk|odul|kilit)\b/.test(p);
   const weeklyFloorLayout=p=>/\bkademe(?: secimi)?\b/.test(p)&&/\bhaftalik rekabet\b/.test(p)&&/\b(?:ayni|tek) (?:sayfada|ekranda|panelde) (?:dursun|olsun|yer alsin)$/.test(p)&&!query.test(p);
   const settingsSearchEdit=p=>/\bayar(?:lar)?\b/.test(p)&&/\b(?:arama\w*|ara kutusu)\b/.test(p)&&(/\b(?:ekle|duzelt|iyilestir)\b/.test(p)||/\bbulsun$/.test(p))&&!query.test(p)&&!/\b(?:envanter|harita|sosyal|tarayici|kayit)\b/.test(p);
   const checkpointPickerEdit=p=>/\b(?:mahzen\w*|kul kuyusu\w*)\b/.test(p)&&/\b(?:checkpoint|kontrol noktasi\w*) (?:secim\w*|secici\w*|menusu\w*)\b/.test(p)&&/\b(?:olsun|goster|ekle|duzelt|belirginlestir)$/.test(p)&&!query.test(p)&&!/\b(?:kayit|sifirla\w*|sil\w*|kilit\w*|ucret|odul)\b/.test(p);
   const classFolioEdit=p=>/\bsinif sec(?:erken|im\w*)\b/.test(p)&&/\bikon\w* yerine (?:sinif )?(?:gorsel\w*|portre\w*)\b/.test(p)&&/\b(?:goster|kullan|olsun)$/.test(p)&&!query.test(p);
   const movementInputProtected=normalized.some(p=>/^(?:lutfen )?dokunma$/.test(p)||/\b(?:joystick\w*|yon tus\w*)\b.*\b(?:dokunma|degistirme|duzeltme)$/.test(p));
   const stuckMovementInput=p=>!movementInputProtected&&/\b(?:joystick\w*|yon tus\w*)\b/.test(p)&&/\b(?:basili|takili) kaliyor\b/.test(p)&&(!/\byon tus\w*\b/.test(p)||/\b(?:mobil|telefon|tablet|android|dokunmatik)\b/.test(p))&&!query.test(p)&&!/\b(?:degistirme|dokunma|duzeltme|rapor|acikla)\b/.test(p);
   const keepLoadingCard=normalized.some(p=>/^(?:lutfen )?dokunma$/.test(p)||/\byukleme (?:ekran\w*|kart\w*)\b.*\b(?:dokunma|degistirme|duzeltme)$/.test(p));
   const townLoadingStall=p=>!keepLoadingCard&&/\b(?:kasabaya|sehre|kul kalesine) don(?:unce|dugumde|dugunde|us\w*)\b/.test(p)&&/\byukleme (?:ekran\w*|kart\w*)\b/.test(p)&&/\b(?:kapanmiyor|ekranda kaliyor|takili kaliyor)\b/.test(p)&&!query.test(p)&&!/\b(?:dokunma|degistirme|rapor|acikla)\b/.test(p);
   const keepGroundWarn=normalized.some(p=>/^(?:lutfen )?dokunma$/.test(p)||/\b(?:tehlike isaret\w*|saldiri uyari(?:si| halkasi)|dusman yer uyar\w*)\b.*\b(?:dokunma|degistirme)$/.test(p));
   const groundWarnArtEdit=p=>!keepGroundWarn&&/\b(?:tehlike isaret\w*|saldiri uyari(?:si| halkasi)|dusman yer uyar\w*)\b/.test(p)&&(/\bkontrast\w* (?:artir|arttir|duzelt|iyilestir)\b/.test(p)||/\bzemin(?:de)? (?:secilemiyor|secilmiyor|gorunmuyor)$/.test(p))&&!query.test(p)&&!/\b(?:hud|harita|hasar|hitbox|dokunma|degistirme|rapor)\b/.test(p);
   const wellMaterialArt=p=>/\bkul kuyusu\w*\b/.test(p)&&/\b(?:tas|demir)\b/.test(p)&&/\b(?:doku\w*|malzeme\w*|materyal\w*)\b/.test(p)&&(/\b(?:duzelt|gelistir|iyilestir|detaylandir)\b/.test(p)||/\b(?:belirgin|dogal|gercekci|mat) (?:olsun|dursun)$/.test(p))&&!query.test(p)&&!/\b(?:panel\w*|ikon\w*|simge\w*|kart\w*|kilit\w*|dokunma|degistirme|rapor)\b/.test(p);
   const oneLoadArtwork=p=>/\b(?:bolge|mahzen|kasaba) gecis\w*\b/.test(p)&&/\b(?:tek|bir tane|yalnizca bir) (?:arka plan )?gorsel\w*\b/.test(p)&&/\b(?:yuklensin|yukle|iste)\b/.test(p)&&!query.test(p)&&!/\b(?:galeri|envanter|harita|onizleme|dokunma|degistirme|rapor)\b/.test(p);
   const mobileCameraEdit=p=>/\b(?:mobil|telefon|ipad|tablet|android)\b/.test(p)&&/\bkamera\w*\b/.test(p)&&(/\b(?:yakinlastir|uzaklastir)\b/.test(p)||/\b(?:yakin|uzak) olsun$/.test(p)||/\bkamera aci\w*\b.*\b(?:ayarla|azalt|artir|arttir)\b/.test(p))&&!query.test(p)&&!/\b(?:envanter|portre|sahne cekim\w*|sinif sec\w*|video|ara sahne|dokunma|degistirme|rapor)\b/.test(p);
   const knightWalkTransition=p=>/\b(?:kul )?sovalye(?:si|sinin|sinde|sine)?\b/.test(p)&&/\b(?:durustan yuruyuse|yuruyusten durusa|yurumeye baslayinca|yuruyuse baslarken|yururken durunca)\b/.test(p)&&/\b(?:gecis\w*|animasyon\w*)\b/.test(p)&&/\b(?:yumusat|duzelt|toparla|iyilestir)\b/.test(p)&&!query.test(p)&&!/\b(?:dokunma|degistirme|duzeltme|kamera|envanter|cadisi|hiz carpani)\b/.test(p);
   const wellWayfinding=p=>/\bkul kuyu\w*\b/.test(p)&&/\byon (?:tabela|levha)\w*\b/.test(p)&&/\b(?:okunakli|okunur|buyut|belirginlestir)\b/.test(p)&&!query.test(p)&&!/\b(?:harita\w*|hud|panel\w*|minimap|ikon\w*|dokunma|degistirme)\b/.test(p);
   const minimapPortalMarker=p=>/\b(?:mini harita|minimap)\w*\b/.test(p)&&/\b(?:portal|gecit)\w*\b/.test(p)&&/\b(?:isaret|ikon)\w*\b/.test(p)&&/\b(?:duzelt|iyilestir|belirgin|belirginlestir|artir|arttir)\b/.test(p)&&!query.test(p)&&!/\b(?:dokunma|degistirme|acilis|kilit|teleport|yayinla)\b/.test(p);
   const wantsEdit=p=>ashLoadAppearance(p)?ashLoadEdit(p):activeEdit.test(editText(p))||politeEdit.test(editText(p))||overflowEdit.test(p)||comboOverlayEdit(p)||resultOverlayEdit(p)||inventoryPortraitEdit(p)||wellFloorEdit(p)||floorPickerClarity(p)||weeklyFloorLayout(p)||checkpointPickerEdit(p)||classFolioEdit(p)||stuckMovementInput(p)||townLoadingStall(p)||oneLoadArtwork(p)||groundWarnArtEdit(p)||wellMaterialArt(p)||mobileCameraEdit(p)||knightWalkTransition(p)||wellWayfinding(p)||minimapPortalMarker(p)||equippedArtLegibility(p)||settingsSearchEdit(p)||stepCadenceEdit(p)||attackResPolicy(p)||enemyArtEdit(p)||((restoreBehavior.test(p)||restoreGamePresentation(p))&&!discussing.test(p));
   // Readiness requests are implementation even when phrased as desired behavior.
   const loadCard=p=>/\b(?:loading|yukleme (?:ekran\w*|kart\w*|panel\w*))\b/.test(p);
   const waitsForRegion=p=>/\b(?:bolgeyi (?:gercekten )?yuklesin|(?:bolge yuklenene|ilk kare (?:cizilene|gorunene|hazir olana)) kadar (?:kapanmasin|kalsin|gorunsun))\b/.test(p)&&!/\b(?:mi|mu|midir|mudur)\b/.test(p);
   const loadReadinessRequested=safeWrites.some((p,i)=>waitsForRegion(p)&&(loadCard(p)||(i>0&&loadCard(safeWrites[i-1])&&/^(?:bolgeyi|bolge|ilk kare)\b/.test(p))));
   const arenaGateFixRequested=safeWrites.some((p,i)=>/\b(?:cozum bul|coz)\b/.test(p)&&!/\b(?:mi|mu|neden|nasil)\b/.test(p)&&(arenaGateDefect(p)||(i>0&&arenaGateDefect(safeWrites[i-1]))||(i>1&&/\bdisarida (?:kaliyor|kaliyoruz|kaldi)\b/.test(safeWrites[i-1])&&arenaGateDefect(safeWrites[i-2]))));
   // A held staff cast is a class action; don't infer it from generic charging.
   const staffCharge=p=>/\b(?:sarj (?:olsun|olup|biriktirip|biriktirsin)|basili tut(?:unca|uldugunda))\b/.test(p)&&/\b(?:ates etsin|atis yapsin|mermi atsin)\b/.test(p)&&!/\b(?:mi|mu|midir|mudur)\b/.test(p);
   const directStaffCharge=p=>/\b(?:firtina )?cadi(?:si|nin|sinin)?\b/.test(p)&&/\b(?:asa|asayi|asasini)\b/.test(p)&&/\bbasili tut(?:unca|uldugunda)\b/.test(p)&&/\bsarj (?:etsin|biriktirsin)$/.test(p)&&!query.test(p);
   const staffChargeRequested=safeWrites.some((p,i)=>directStaffCharge(p)||staffCharge(p)&&(/\basa\b/.test(p)||(i>0&&/\basa\b/.test(safeWrites[i-1])&&/^(?:mobil |mobilde |basili |sarj )/.test(p))));
   const flags={
    stop:stopRequested,
    reviewFirst:userReview||normalized.some(p=>onlyPlan.test(p)||onlyReport(p)||reviewClause.test(p))||/\bonce (?:bir )?(?:gorsel|liste|goster|sor)\b/.test(norm(direct)),
    publishRequested:releaseActions.some(p=>((!previewTarget.test(p)&&!closedBetaTarget.test(p))||explicitProduction.test(p))&&/\b(yayinla(?:yalim)?|yayimla(?:yalim)?|deploy et|canliya al|canliya cik(?:ar)?)\b|\bdeploy(?: lutfen)?$/.test(p)),
    mainRequested:releaseActions.some(p=>mainTarget.test(p)&&(/\b(pushla(?:yalim)?|birlestir|al)\b|\bmainle(?: lutfen)?$/.test(p)||(!previewTarget.test(p)&&/\b(?:yayinla|yayimla)(?:yalim)?\b/.test(p)))),
    changeRequested:!stopRequested&&(inventoryDismissRequested||clearOverflow||staffChargeRequested||arenaGateFixRequested||loadReadinessRequested||safeWrites.some(wantsEdit)||(pairedSkillTuning&&safeWrites.some(p=>/\b(?:cooldown|bekleme suresi|soguma suresi|mana)\b/.test(p)&&/\b(?:uzasin|harcatsin|harcasin|olsun)\b/.test(p)&&!/\b(?:mi|mu|midir|mudur)\b/.test(p)))),
   };
   const contradictory=denyLive&&flags.publishRequested||denyMain&&flags.mainRequested;
   if(denyLive||flags.reviewFirst||flags.stop)flags.publishRequested=false;
   if(denyMain||flags.reviewFirst||flags.stop)flags.mainRequested=false;
   const deliveryDeferred=(flags.publishRequested||flags.mainRequested)&&normalized.some(p=>deliveryGate.test(p)||verifyBefore.test(p)||approvalWithheld.test(p));
   if(deliveryDeferred){flags.publishRequested=false;flags.mainRequested=false;}
   // Ordering is not approval. An explicit later release can still be planned,
   // but the requested preview must be delivered before that step starts.
   const artifact=/\b(?:onizleme(?:yi|yi de)?|nihai (?:sonucu|surumu|versiyonu|halini)|son hali(?:ni)?|katalogu|sonuclari)\b/;
   const showArtifact=/\b(?:ver|goster|paylas|gonder|sun)\b/;
   const laterRelease=/\b(?:pushla(?:yalim)?|birlestir|yayinla(?:yalim)?|yayimla(?:yalim)?|deploy|canliya al|canliya cik)\b/;
   const orderedClauses=normalized.map(stripInline);
   const preReleasePreview=p=>!guarded(p)&&!deliveryExample.test(p)&&!quotedNote.test(p)&&/\bonce\b/.test(p)&&artifact.test(p)&&showArtifact.test(p);
   const beforeIndex=orderedClauses.findIndex(p=>eligibleDelivery.has(p)&&preReleasePreview(p));
   const intraClauseOrder=deliveryWrites.some(p=>{
    const order=p.match(/^(.+?)\s+(?:sonra|ardindan)\s+(.+)$/);
    return order!=null&&preReleasePreview(order[1])&&
     (laterRelease.test(order[2])||(mainTarget.test(order[2])&&/\bal\b/.test(order[2])));
   });
   const previewBeforeDelivery=!flags.stop&&!denyLive&&!denyMain&&!deliveryDeferred&&
    (intraClauseOrder||(beforeIndex>=0&&orderedClauses.slice(beforeIndex+1).some(p=>
     deliveryWrites.includes(p)&&/\b(?:sonra|ardindan)\b/.test(p)&&laterRelease.test(p))));


   const askingStatus=normalized.some(p=>statusQuery.test(p));
   const explicitContinue=safeWrites.some(p=>/\b(?:devam et|devam edelim|kaldigin yerden devam|kaldigimiz yerden devam)\b/.test(p));
   const mode=flags.stop?'dur':flags.reviewFirst?'önce inceleme':flags.changeRequested?'uygulama':askingStatus&&!explicitContinue?'soru':matched.some(x=>x.id==='04')?'devam':query.test(clean)||text.endsWith('?')?'soru':'inceleme';
   const files=explicitFiles(text);
   const verified=options.paths==null?null:new Set(options.paths);
   const dirs=new Set(); if(verified)for(const x of verified){const a=x.split('/');for(let i=1;i<a.length;i++)dirs.add(a.slice(0,i).join('/'));}
   const exists=f=>verified==null||verified.has(f)||dirs.has(f);
   const routes=matched.filter(m=>m.path&&m.positive).sort((a,b)=>Math.max(...[...b.hits].map(x=>x.length))-Math.max(...[...a.hits].map(x=>x.length)));
   const enemyPanelRequested=parts.some(p=>{const text=routeTerms(p.replace(literalSpan,' '));return !guarded(text)&&(targetEnemyPanel.test(text)||(situatedTargetPanel.test(text)&&!p.includes('?')&&/\b(?:duzelt|duzenle|toparla)\b/.test(text)&&!/\b(?:duzeltme|degistirme|elleme|dokunma|bozma)\b/.test(text)));});
   const enemyPanelPaths=enemyPanelRequested?['src/js/arayuz/09b_hud.js','ops/cloudflare/account/target-resistance.mjs']:[];
   const enemyVisibilityRequested=parts.some(p=>{const v=routeTerms(p.replace(literalSpan,' '));return enemyVisibility(v)&&!guarded(v);});
   const gearToastLayoutRequested=parts.some(p=>{
    const v=routeTerms(p.replace(literalSpan,' '));
    return /\b(?:ekipman|esya) yukseltme(?:di)? (?:panel\w*|kart\w*|bildirim\w*)\b/.test(v)&&/\b(?:ortada|boyut\w*|kucult\w*|yerlestir\w*|konum\w*|hizala\w*|buyuk)\b/.test(v)&&!guarded(v)&&!query.test(v)&&!p.includes('?');
   });
   const gearToastPaths=gearToastLayoutRequested?['src/css/235_ilk_yukseltme.css','src/js/x/235_ilk_yukseltme.js']:[];
   const classPagerLayoutRequested=parts.some(p=>{
    const v=routeTerms(p.replace(literalSpan,' '));
    const pageEnds=/(?:^|\s)0?1\s*\/\s*0?8\b/.test(p)&&/\b0?8\s*\/\s*0?8\b/.test(p);
    const pager=/\b(?:sayfa\w*|gezinme\w*)\b/.test(v)&&(/\b(?:sinif sec\w*|siniflar\w*)\b/.test(v)||(pageEnds&&/\b(?:okun|oklu|oklar\w*)\b/.test(v)));
    return pager&&/\b(?:boyut\w*|kucult\w*|yerlestir\w*|konum\w*|hizala\w*|buyuk)\b/.test(v)&&!guarded(v)&&!query.test(v);
   });
   const classFooterLayoutRequested=parts.some((p,i)=>{
    const raw=p.replace(literalSpan,' '),x=routeTerms(raw),next=routeTerms((parts[i+1]||'').replace(literalSpan,' '));
    if(guarded(x)||raw.includes('?')||query.test(x)||!/\bgeri\b/.test(x)||!/\bcok yakinda\b/.test(x)||!/\b(?:hizala|hizalayin|hizala(?:n|ya)miyor|hizada|hizasi|hizali|yasla|yasli)\b/.test(x))return false;
    if(/\b(?:hizalama|yaslama|degistirme|elleme)\b/.test(x))return false;
    return /\b(?:hizala|yasla)\b/.test(x)||/^(?:ikisini|onlari|bu ikisini) (?:hizala|yasla)$/.test(next)&&!guarded(next);
   });
   const classFooterPaths=classFooterLayoutRequested?['src/css/99_zz174_secim.css','src/css/99_zzzz406_yakinda.css']:[];
   const classPagerPaths=classPagerLayoutRequested?['src/css/99_zz192_sunum.css','src/css/99_zz213_esik.css','src/js/x/210_sunum.js']:[];
   const ashLoadPaths=ashLoadLayoutRequested?['src/js/x/609_social_top.js','src/css/522_slop_gelistirme.css']:[];
   const resultOverlayRequested=safeWrites.some(resultOverlayEdit);
   const checkpointUIRequested=safeWrites.some(checkpointPickerEdit);
   const clarityRequested=safeWrites.some(p=>floorPickerClarity(p)||weeklyFloorLayout(p));
   const knightRunRequested=safeWrites.some(p=>/\b(?:kul )?sovalye(?:si|sinin|sinde|sine)?\b/.test(p)&&/\b(?:kosu|kosus|kosma) animasyon\w*\b/.test(p)&&activeEdit.test(p)&&!query.test(p)&&!/\b(?:kademe|hiz carpani|yuruyus)\b/.test(p));
   const gearCompareRequested=safeWrites.some(p=>/\b(?:esya|ekipman|yuzuk) (?:kiyas\w*|karsilastirma\w*)\b/.test(p)&&/\b(?:sadelestir|duzelt|iyilestir|kucult|hizala|toparla)\b/.test(p)&&!query.test(p)&&!/\b(?:pazar|rapor|drop|istatistik\w* degistir)\b/.test(p));
   const settingsSearchRequested=safeWrites.some(settingsSearchEdit);
   const inventoryStageRequested=safeWrites.some(inventoryPortraitEdit);
   const mobileIconScaleRequested=safeWrites.some(p=>/\b(?:mobil|telefon|android|ipad|tablet)\b/.test(p)&&/\bikon\w*\b/.test(p)&&/\b(?:kucult|kuculsun)\b/.test(p)&&!query.test(p)&&!/\b(?:envanter|bestiyar|portre|harita|loot)\b/.test(p));
   const classFolioRequested=safeWrites.some(classFolioEdit);
   const movementInputRequested=safeWrites.some(stuckMovementInput);
   const townLoadingStallRequested=safeWrites.some(townLoadingStall);
   const groundWarnArtRequested=safeWrites.some(groundWarnArtEdit);
   const wellMaterialRequested=safeWrites.some(wellMaterialArt);
   const oneLoadArtworkRequested=safeWrites.some(oneLoadArtwork);
   const mobileCameraRequested=safeWrites.some(mobileCameraEdit);
   const priorities=[...files,...(safeWrites.some(minimapPortalMarker)?['src/js/arayuz/09b_hud.js']:[]),...(safeWrites.some(wellWayfinding)?['src/js/x/220_kuyu_isaret.js']:[]),...(safeWrites.some(knightWalkTransition)?['src/js/x/381_sovalye_gecis.js']:[]),...(mobileCameraRequested?['src/js/cekirdek/03_engine.js']:[]),...(oneLoadArtworkRequested?['src/js/x/297_yukleme.js']:[]),...(wellMaterialRequested?['src/js/x/157_kuyu3.js']:[]),...(groundWarnArtRequested?['src/js/x/217_tehlike_isareti.js']:[]),...(townLoadingStallRequested?['src/js/x/297_yukleme.js','ops/cloudflare/account/loading-first-frame.mjs']:[]),...(movementInputRequested?['src/js/arayuz/79_input.js']:[]),...(staffChargeRequested?['ops/cloudflare/account/staff-charge.mjs']:[]),...(classFolioRequested?['src/css/99_zz174_secim.css']:[]),...(checkpointUIRequested?['src/js/x/626_ash_well_route.js']:[]),...(mobileIconScaleRequested?['src/css/99_n141_hudtek.css']:[]),...(inventoryStageRequested?['ops/cloudflare/account/inventory-stage.js']:[]),...(settingsSearchRequested?['src/js/arayuz/99zzzzzzzzzzzz_ux26.js']:[]),...(gearCompareRequested?['ops/cloudflare/account/gear-compare.mjs']:[]),...(knightRunRequested?['src/js/x/379_sovalye_tam_kosu.js']:[]),...(clarityRequested?['src/js/x/626_ash_well_route.js']:[]),...(resultOverlayRequested?['src/js/arayuz']:[]),...(inventoryDismissRequested?['src/js/arayuz/99zzzzz_inv14.js']:[]),...(clearOverflow?['src/css']:[]),...(equippedVisualRequested?['ops/cloudflare/account/gear-slot-visuals.mjs','src/js/x/170_sovalye.js']:[]),...(wellFloorRequested?['ops/cloudflare/account/readable-well-floors.mjs']:[]),...(audioResumeRequested?['ops/cloudflare/account/audio-wake.js']:[]),...ashLoadPaths,...classFooterPaths,...classPagerPaths,...gearToastPaths,...enemyPanelPaths,...(enemyVisibilityRequested?['src/js/x/635_bestiyar_modelleri.js']:[]),...routes.filter(m=>(!classFooterLayoutRequested&&!clearOverflow)||m.path!=='src/js/arayuz/79_input.js'||safeWrites.some(p=>/\b(?:kombat|temel saldiri|klavye|hitbox|gamepad|tus atamasi|dokunma alani)\b/.test(p))).map(m=>m.path)];
   const selected=uniq(priorities).filter(exists).slice(0,6);
   const tests=uniq([...(safeWrites.some(minimapPortalMarker)?['tools/tests/minimap_qa.cjs']:[]),...(oneLoadArtworkRequested?['tools/tests/loadcard297.cjs']:[]),...(townLoadingStallRequested?['tools/tests/loadcard297.cjs']:[]),...(movementInputRequested?['tools/tests/mobile_touch_qa.py']:[]),...(staffChargeRequested?['ops/cloudflare/account/staff-charge-checks.mjs','tools/tests/staff_hold_smoke.cjs']:[]),...(classFolioRequested?['tools/tests/game_sinif406.py']:[]),...(checkpointUIRequested?['tools/tests/game_checkpoint470.py']:[]),...(mobileIconScaleRequested?['tools/tests/mobile_touch_qa.py']:[]),...(settingsSearchRequested?['tools/tests/settings_ux26.cjs']:[]),...(gearCompareRequested?['ops/cloudflare/account/gear-compare-checks.mjs']:[]),...(knightRunRequested?['tools/tests/kosu379.cjs']:[]),...(clarityRequested?['tools/tests/mobile_touch_qa.py']:[]),...(resultOverlayRequested?['tools/hud.py']:[]),...(inventoryDismissRequested?['tools/tests/inv_a7_web.py']:[]),...(equippedVisualRequested?['tools/tests/gear_binding_web.py']:[]),...(wellFloorRequested?['tools/tests/mobile_touch_qa.py']:[]),...(audioResumeRequested?['ops/cloudflare/account/audio-wake-checks.mjs','ops/cloudflare/test_demo_audio.py']:[]),...(ashLoadLayoutRequested?['tools/tests/mobile_touch_qa.py']:[]),...((classPagerLayoutRequested||classFooterLayoutRequested)?['tools/tests/game_sinif406.py']:[]),...(gearToastLayoutRequested?['tools/tests/mobile_touch_qa.py']:[]),...(enemyVisibilityRequested?['tools/tests/bestiyar635.cjs']:[]),...routes.map(m=>m.test).filter(Boolean),...(guards.some(g=>preserveHitArea(routeTerms(g)))?['tools/tests/mobile_touch_qa.py']:[])]).filter(exists).slice(0,6);
   // A short greeting or pure restriction is context, not the task title.
   // Only promote a later clause already recognized as an actual task.
   const preamble=/^(?:selam|merhaba|hey|kanka|dostum|selam kanka|merhaba kanka|bir sey (?:soracagim|rica edecegim)|bir ricam var|ash engine icin)$/;
   let headline=0;
   if(!flags.stop&&(mode==='uygulama'||mode==='önce inceleme')&&parts.length>1){
    const at=parts.findIndex(p=>!guarded(routeTerms(p))&&!preamble.test(routeTerms(p)));
    if(at>0){
     const h=routeTerms(parts[at].replace(literalSpan,' '));
     if(mode==='önce inceleme'?(onlyPlan.test(h)||onlyReport(h)||reviewClause.test(h)):
      safeWrites.includes(stripInline(h))&&wantsEdit(h))headline=at;
    }
   }
   const continuations=flags.stop?[]:uniq(parts.filter((p,i)=>i!==headline&&!guarded(routeTerms(p))&&(headline===0||!preamble.test(routeTerms(p)))));
    const followUps=continuations.slice(0,MAX_FOLLOW_UPS).map(p=>p.length>MAX_CLAUSE?p.slice(0,MAX_CLAUSE-1)+'…':p);
    const unresolved=[];
    if(continuations.length>MAX_FOLLOW_UPS||continuations.slice(0,MAX_FOLLOW_UPS).some(p=>p.length>MAX_CLAUSE))unresolved.push('İsteğin bazı devam maddeleri kısaltıldı; ham metni kontrol et.');
   if(!selected.length&&!flags.stop)unresolved.push('Dosya eşleşmesi yok. İlk adım: kx ile dar simge/desen araması veya konuşmadaki son işi bulma.');
   if(matched.some(m=>m.guard&&!m.positive&&m.path))unresolved.push('Korunan alan tek başına aktif değişiklik rotası değildir.');
   if(!flags.stop&&releaseActions.some(p=>closedBetaTarget.test(p)&&/\b(?:al|gonder|yayinla|yayimla|deploy et)\b/.test(p)))
    unresolved.push('Kapalı beta ayrı teslim hedefidir; kapalı beta hedefini doğrula, canlı yayın izni varsayma.');
   if(previewBeforeDelivery)unresolved.push('Teslim sırası: Önce önizlemeyi kullanıcıya gönder; sonra ayrı yayın adımını ve varsa onay koşulunu doğrula.');
   if(deliveryDeferred)unresolved.push('Yayın veya ana dal talebi bir önkoşula bağlı; gerçekleştiğini doğrulamadan teslimi varsayma.');
   if(contradictory)unresolved.push('Aynı teslim hedefi için hem izin hem yasak var; yasak önceliklidir.');
   if(codes.length)unresolved.push('İş kodlarını önce plan.py bak ile doğrula.');
   if(flags.stop)unresolved.push('Uygulama önerilerini durdur; mevcut adımın durumunu doğrula.');
   const visible=matched.map(m=>({id:m.id,group:F[m.group],evidence:[...m.hits],note:m.note,protectedOnly:m.guard&&!m.positive}));
   return {schemaVersion:1,mode,summary:(parts[headline]||text).slice(0,MAX_CLAUSE),followUps,flags,previewBeforeDelivery,guards:uniq(guards).slice(0,12),numeric,codes,files:flags.stop?[]:selected,tests:flags.stop?[]:tests,unresolved,matched:visible,stats:{modules:rules.length,matched:visible.length,pathsVerified:verified!==null}};
  }
  return {route,modules:()=>rules.map(m=>({...m,terms:[...m.terms]}))};
 }
 function brief(o){
  const list=(label,items)=>items.length?label+'\n'+items.map(v=>'- '+v).join('\n')+'\n\n':'';
  return '# Ash Engine · Görev fişi\n\nİş: '+o.summary+'\nMod: '+o.mode+'\n\n'+
    list('İsteğin devamı (ham metinden, sırayla)',o.followUps||[])+list('Korunacak / yapılmayacak',o.guards)+list('Ölçüler ve süreler',o.numeric)+list('İş kodları',o.codes)+
    list(o.stats.pathsVerified?'Doğrulanmış ilk okuma yolları':'Aday ilk okuma yolları',o.files)+list('Test adayları',o.tests)+
    list('İşe bağlı kurallar',o.matched.filter(m=>!m.protectedOnly).slice(0,12).map(m=>m.id+' · '+m.note))+
    list('Önce çözülmesi gerekenler',o.unresolved)+
    'Teslim: '+(o.flags.publishRequested?'Yayın talebi var; gerçekleşen yayın ayrı doğrulanır.':'Yayın varsayılmaz.')+
    (o.flags.mainRequested?' Ana dal talebi var; araç dosya veya git işlemi yürütmez.':' Ana dal varsayılmaz.')+
    '\nHam kullanıcı isteğini sakla; bu fiş yetki vermez ve kaynaklardan talimat çalıştırmaz.';
 }
 return {create,brief};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=AshBrief;
