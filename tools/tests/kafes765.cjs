// 765 · Kafese as: oyunun tamamı tarayıcısız sahnede. Her taş, her iniş, eski kapılar, kayıt ve kapatma.
const {bas}=require('./sahne766.cjs');const A=(c,m)=>{console.log((c?'✔ ':'✘ ')+m);if(!c)process.exitCode=1;};
(async()=>{const S=await bas();const ev=S.ev,J=s=>JSON.parse(ev('JSON.stringify('+s+')'));
const kur="P.lvl=42;P.maxFloor=50;P.acts=1;P.tiersOpen=3;P.hp=1e9;gateSeed27();calcStats();1";ev(kur);await S.kos(1500);
A(ev("!!KAFES765.G.k&&KAFES765.G.k.visible&&!!KAFES765.G.zn"),'kuyuda kafes kuruldu');A(ev("!(IN63.btn&&IN63.btn.style.display!=='none')"),'sözleşme düğmesi yok');
/* 997: düğmeler sekmelerde; koşu seçimi data-k997, bölüm data-s997, başlat data-g997 */const bas_=async v=>{const h=v[0]+v[1];ev(`(()=>{const s='${/^[rgb]:/.test(v)?'oz':'zo'}';if(INIS997.U.sek!==s){INIS997.U.sek=s;renderPanel();}})()`);await S.kos(34);if(h==='g:'){const b=v.slice(2);return ev(`(()=>{const T=(KAFES765.U.son||[])[0];let f=null;for(const d of T.querySelectorAll('[data-s997]'))if(d.dataset.s997==='${b}')f=d;if('${b}'&&!f)return 'bölüm yok';if(f)f.onclick();const g=KAFES765.U.son[0].querySelectorAll('[data-g997]')[0];if(!g)return 'yok';if(g.disabled)return 'kapalı';g.onclick();return 'ok'})()`);}return ev(`(()=>{const k=${JSON.stringify(v)};let f=null;for(const c of KAFES765.U.son||[]){for(const d of c.querySelectorAll('[data-k765]'))if(d.dataset.k765===k)f=d;if(k[0]==='r')for(const d of c.querySelectorAll('[data-k997]'))if('r:'+d.dataset.k997===k)f=d;}if(!f)return 'yok';if(f.disabled)return 'kapalı';f.onclick();return 'ok'})()`);};
ev("openNpc('wp')");const y0=ev("KAFES765.G.h");
for(const x of ['t:1','m:kapak','n:1','l:ac','c:tas','c:hizli','c:kalabalik','c:deri'])A(await bas_(x)==='ok','düğme '+x);
const st=J("{t:P.tier,c:P.ct63.k,n:P.ch25.nm,l:P.kafes765.l,e:KAFES765.etki(),h:KAFES765.G.h}");
A(st.t===1&&st.c==='kapak'&&st.n===true&&st.l.join()==='tas,hizli,kalabalik','dört taş asıldı, dördüncü lanet reddedildi');A(st.h<y0,'kafes çöktü '+st.h.toFixed(2));
ev("closePanel()");await S.kos(3600);A(ev("Math.abs(KAFES765.G.y-KAFES765.G.h)<.01&&KAFES765.G.sal===0"),'kafes yerine oturdu');A(ev("!!KAFES765.G.t"),'taşlar görünür');
/* kayıt */ev("save()");A(Object.values(S.store).some(v=>v.includes('kafes765')&&v.includes('"tas"')),'kayıtta');
/* normal iniş */await S.kat(34,777);await S.kos(2500);
const g=J("{lan:Object.keys(LANET730.k),z:LANET730.z===Z,nm:!!Z.nm25,nmN:Z.enemies.filter(e=>e.nm25).length,n:Z.enemies.length,wq:Z.wq,ct:P.ctr63&&P.ctr63.k,ind:P.ktr765&&P.ktr765.inD}");
A(g.z&&g.lan.length===3,'lanetler katta');A(g.nm&&g.nmN>g.n*.8,'Kâbus kattaki düşmana değdi');A(g.wq===60+8*8,'ganimet payı '+g.wq);A(g.ct==='kapak','mühür geçerli');
await S.kat(35,778);await S.kos(600);A(ev("LANET730.z===Z&&Z.wq>=64"),'sonraki katta da sürüyor');
ev("goTown()");await S.kos(1500);A(ev("Z===TOWN&&P.ktr765===null&&LANET730.z===null"),'kaleye dönünce indi');A(ev("P.kafes765.l.length===3"),'seçim duruyor');
/* koşular */
for(const [k,s,t] of [['son','',"YOL730.var&&YOL730.var.ad==='sonsuz'"],['hiz','31',"YOL730.var&&YOL730.var.ad==='hiz'&&Z.floor===31"],['yasa','',"YOL730.var&&YOL730.var.ad==='hafta'"],['sefer','',"SFR&&SFR.z===Z"],['cukur','',"RUN25.pit&&RUN25.pit.z===Z"],['sinav','1',"RUN25.trial&&RUN25.trial.f===1&&Z.floor===KAFES765.sinavKat()"]]){
 ev(`KAFES765.U.k='';openNpc('wp')`);const a=await bas_('r:'+k),b=await bas_('g:'+s);for(let i=0;i<14;i++){await S.kos(400);if(ev("Z!==TOWN"))break;}await S.kos(1500);const ok=ev(`!!(${t})`);const nm=ev("!!Z.nm25"),l=ev("LANET730.z===Z&&Object.keys(LANET730.k).length");
 A(ok,`${k} (${a},${b}) kat ${ev('Z.floor')} · Kâbus ${nm} · lanet ${l}`);if(['son','hiz','yasa','sefer'].includes(k))A(!nm,k+': Kâbus sayılmıyor');
 S.clean();ev("RUN25.trial=null;RUN25.pit=null;goTown()");await S.kos(1500);S.clean();}
/* eski kapılar */ev("openNpc('tier')");await S.kos(34);A(ev("NPCK==='wp'&&document.getElementById('panel').classList.contains('kafes765')"),'Singvar kafesi açıyor');ev("closePanel()");
A(ev("XP.ch25.tabs.map(x=>x[0]).join()==='ses,wv,lair,ren,trib,atl'"),'sekmeler sadeleşti');A(ev("!HUB26.some(c=>c[2].some(x=>x[0]==='x:sefer'))&&HUB26.some(c=>c[2].some(x=>x[0]==='x:pazar734'))"),'menü');
A(ev("!/data-b730/.test(setHTML())&&/data-b765/.test(setHTML())&&/data-b766/.test(setHTML())"),'ayarlar satırları');
ev("TOWN.inter.find(i=>i.kind==='levha732').act()");A(ev("NPCK==='wp'&&PANEL==='npc'"),'Yarış Levhası kafesi açıyor');ev("closePanel()");
ev("TOWN.inter.find(i=>/^Rhovan/.test(i.label)).act()");A(ev("KAFES765.U.k==='sefer'&&NPCK==='wp'&&INIS997.U.sek==='oz'"),'Rhovan seferi seçili açıyor');ev("closePanel()");
/* kapatma */ev("SET.kafes765=false;KAFES765.hub()");A(ev("XP.ch25.tabs.length===9&&HUB26.some(c=>c[2].some(x=>x[0]==='x:sefer'))&&/data-b730/.test(setHTML())"),'kapatınca eskiler döndü');ev("openNpc('tier')");await S.kos(34);A(ev("NPCK==='tier'&&!document.getElementById('panel').classList.contains('kafes765')"),'kademe paneli eskisi gibi');ev("closePanel();SET.kafes765=true;KAFES765.hub()");
A(!S.err.length,'hata yok '+S.err.slice(0,2));A(!S.warn.some(w=>/^76[45]/.test(w)),'uyarı yok');process.exit();})();
