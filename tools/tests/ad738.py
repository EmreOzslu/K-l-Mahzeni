"""V9-B28 · İngilizce ekranda kalan Türkçe metin denetimi. Paneller, bütün sekmeler, NPC'ler, seçim kartları, kale ve zindan (otomatik oyuncu oynarken).
python3 tools/tests/ad738.py [--liste dosya.json] [--kat 1,5,12]   Ekranda bir kare bile kalan Türkçe metin sayılır (çeviri aynı karede yapılır)."""
import json, sys
from ad710_ortak import kos
A = lambda k, d='': sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
KAT = [int(x) for x in A('--kat', '1,3,6,12,18,25,28,37,44,50').split(',')]
IZ = r"""(()=>{const W=/(^|[\s"'“(])(ve|bir|ile|için|ama|sen|seni|sana|bu|şu|o|kat|kata|altın|altin|hasar|can|düşman|yok|var|daha|her|gibi|sonra|önce|ya|da|de|mi|mı|ne|kim|aldın|oldu|seviye|sandık|kapat|vazgeç|yenile|gerek|yeni|ilk|son|tekrar|puan)(?=$|[\s,.!?:;"'”)])/i,H=/[ğüşıöçĞÜŞİÖÇ]/;
 /* özel adlar İngilizcede de aynı yazılır */const AD=/Aşkın|Gülrenk|Vael|Şahin|Yıldız|Çınar|Özlem|Gökçe/g;window.__tr=new Map();
 const tr=s=>{s=s.replace(/\s+/g,' ').trim().replace(AD,'');if(s.length<2)return false;if(H.test(s))return true;const m=s.match(new RegExp(W.source,'gi'))||[];const k=m.map(x=>x.trim().toLowerCase().replace(/["'“(]/g,''));const kesin=k.filter(x=>!['can','her','son','ya','o','de','da','var','ne','ama','sen','kim','mi','bu','kat','ile','ve','ilk'].includes(x)).length,az=new Set(k).size;return kesin>0||az>1;};window.__trm=tr;
 window.__yer='?';const bak=n=>{if(n.nodeType===3){const p=n.parentElement;if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.nodeName))return;const t=n.nodeValue.trim();if(tr(t)&&(p.offsetParent||getComputedStyle(p).position==='fixed')&&!p.closest('[data-tr738]')){const v=getComputedStyle(p);if(v.visibility!=='hidden'&&v.display!=='none'&&!window.__tr.has(t))window.__tr.set(t,window.__yer+' <'+(p.id||p.className||p.nodeName)+'>');}}else if(n.nodeType===1){for(const a of['title','aria-label','placeholder'])if(n.getAttribute(a)&&tr(n.getAttribute(a))&&a==='placeholder'&&!window.__tr.has(n.getAttribute(a)))window.__tr.set(n.getAttribute(a),window.__yer+' @'+a);for(const c of n.childNodes)bak(c);}};
 window.__tara=()=>{bak(document.body);return window.__tr.size};new MutationObserver(L=>{const S=new Set();for(const m of L){if(m.type==='characterData')S.add(m.target);else for(const n of m.addedNodes)S.add(n);}requestAnimationFrame(()=>setTimeout(()=>{for(const n of S)if(n.isConnected)bak(n)},0));}).observe(document.body,{subtree:true,childList:true,characterData:true});return LANG12})()"""
G = "const wait=ms=>new Promise(r=>setTimeout(r,ms));const bek=async(f,n=200)=>{for(let i=0;i<n;i++){if(f())return true;await wait(100)}return false};const temiz=()=>{BOON_OPEN=false;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());try{modalClose()}catch(e){}};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    r = await t.ev(IZ); t.ok(r == 'en', 'İngilizce kip')
    await J("P.lvl=34;P.acts=1;P.maxFloor=50;P.gold=90000;calcStats();for(let i=0;i<14;i++){const it=makeGear(20,1+i%5);if(it){it.unid=false;P.inv.push(it);}}for(const s of ['weapon','helm','chest','ring'])P.inv.push(makeUnique(20,s));return 1")
    pn = await J("return Object.keys(XP)")
    for k in ['inv', 'skill', 'skills', 'pas', 'set', 'codex', 'quest', 'map', 'net', 'char', 'stat']:
        await J(f"temiz();window.__yer='panel:{k}';try{{openPanel('{k}');await wait(350);__tara();const n=document.querySelectorAll('#pTabs [data-tab]').length;for(let i=0;i<n;i++){{document.querySelectorAll('#pTabs [data-tab]')[i]?.click();await wait(180);__tara();}}{'for(const d of document.querySelectorAll(`#pBody details,#pBody summary,#pBody [data-cat],#pBody [data-set14]`)){try{d.open=true;}catch(e){}}' if k=='set' else ''}__tara();closePanel()}}catch(e){{}}return 1")
    for k in pn: await J(f"temiz();window.__yer='x:{k}';try{{openX('{k}');await wait(250);__tara();const n=document.querySelectorAll('#pTabs [data-tab]').length;for(let i=1;i<n;i++){{document.querySelectorAll('#pTabs [data-tab]')[i]?.click();await wait(150);__tara();}}closePanel()}}catch(e){{}}return 1")
    for k in ['smith', 'alch', 'device', 'occ', 'wp', 'tier', 'stash', 'shop', 'merc']: await J(f"temiz();window.__yer='npc:{k}';try{{openNpc('{k}');await wait(300);__tara();const n=document.querySelectorAll('#pTabs [data-tab]').length;for(let i=1;i<n;i++){{document.querySelectorAll('#pTabs [data-tab]')[i]?.click();await wait(150);__tara();}}closePanel()}}catch(e){{}}return 1")
    r = await J("""const F={sonsuz:()=>SON730.pano(),lanet:()=>SON730.sec(()=>{}),hiz:()=>HIZ731.pano(),hafta:()=>HAFTA732.pano(),levha:()=>HAFTA732.levha(),hikaye:()=>HIK722.book(),son:()=>{P.hik722=null;HIK722.choose()},foto:()=>FOTO727.ac(),kart:()=>FOTO727.kart('zafer')};const h=[];for(const k in F){temiz();window.__yer='kart:'+k;try{F[k]();await wait(400);__tara();}catch(e){h.push(k+': '+e.message)}}try{FOTO727.kapat()}catch(e){}temiz();
      window.__yer='olay';for(let i=0;i<TIERS.length&&i<4;i++)msg(TIERS[i].n);if(typeof IKI719!=='undefined'){for(const k of IKI719.L||IKI719.K||[]){try{temiz();window.__yer='karar:'+(k.k||k.id);IKI719.ac(k);await wait(250);__tara();}catch(e){}}}temiz();return h""")
    print('  açılamayan kart:', r)
    await J("window.__yer='kale';goTown();await bek(()=>Z===TOWN);for(const i of TOWN.inter.slice(0,60)){P.x=i.x+.8;P.z=i.z+.8;await wait(120);}__tara();for(const l of TOWN.labels)if(l.t){const d=document.createElement('div');d.textContent=l.t;document.body.append(d);if(l.sub){const e=document.createElement('div');e.textContent=l.sub;document.body.append(e);}}await wait(400);return 1")
    gez = []
    for k in KAT:
        await J(f"temiz();window.__yer='kat {k}';try{{BOT739.gir({k});await bek(()=>Z.floor==={k}&&Z.enemies.length&&MODE==='play');temiz();BOT739.begin({k},{{temiz:false}});for(let i=0;i<20;i++){{P.hp=ST.maxHp;const s=BOT739.tick(4);await wait(60);__tara();temiz();if(s)break;}}window.__o=BOT739.end();}}catch(e){{window.__o=String(e)}}await wait(300);__tara();return 1")
        o = await t.ev("window.__o"); gez.append((o.get('sn', 0)) if isinstance(o, dict) else str(o)[:80])
    t.ok(all(isinstance(x, (int, float)) and x > 5 for x in gez), f'katlar gerçekten oynandı, saniye: {gez}')
    r = await J("""const T=/[ğüşıöçĞÜŞİÖÇ]/,SL=['weapon','helm','armor','gloves','boots','belt','amulet','ring'],ad=new Set(),k=new Set();for(let b=0;b<20;b++){for(let i=0;i<1500;i++){let it;try{it=i%5?makeGear(RI(1,60),RI(0,5),pick(SL)):makeUnique(RI(1,60),pick(SL))}catch(e){continue}for(const s of[it.name,it.base])if(s&&!ad.has(s)){ad.add(s);const r=trStr12(s)||s;if(T.test(r))k.add(r)}}await wait(5)}return [ad.size,[...k].slice(0,20)]""")
    t.ok(r[0] > 5000 and not r[1], f'{r[0]} ayrı eşya adı üretildi, Türkçe kalan: {r[1]}')
    r = await J("""const T=/[ğüşıöçĞÜŞİÖÇ]/,k=new Set();let n=0;temiz();goTown();await bek(()=>Z===TOWN);await bek(()=>HK29.list.length);for(const o of HK29.list){for(let i=0;i<4;i++)talk29(o);for(const b of['ben','kuyu','kul','efs','kapak','para','tarih','haber','sir']){answer29(b);trNode12(HK29.el);n++;for(const e of HK29.el.querySelectorAll('small,p,button'))if(T.test(e.textContent))k.add(e.textContent.slice(0,120))}}HK29.el.style.display='none';return [n,[...k].slice(0,20)]""")
    t.ok(r[0] > 300 and not r[1], f'kale sakinleriyle {r[0]} konuşma, Türkçe kalan: {r[1]}')
    L = await J("return [...window.__tr]")
    if '--liste' in sys.argv: json.dump(L, open(A('--liste'), 'w'), ensure_ascii=False, indent=0)
    for a, b in L[:60]: print('   ', b, '·', a[:140])
    t.ok(not L, f'İngilizce ekranda Türkçe metin: {len(L)}')
kos(f, q='?lang=en', raf=30, w=1280, h=720)
