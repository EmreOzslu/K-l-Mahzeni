"""1078 · Canlı Kuyu: dünya simülasyonu, katlardaki karşılığı, Kuyu Defteri ve kapatma anahtarı.
python3 tools/tests/ad1078.py            hızlı çekirdek: sim + ses
python3 tools/tests/ad1078.py hepsi      bütün bölümler, üçer üçer paralel
python3 tools/tests/ad1078.py sim|kat|kale|ses|mob|en|kapali   tek bölüm (paralel koşulabilir)"""
import sys
from ad710_ortak import kos
G = ("const W=ms=>new Promise(r=>setTimeout(r,ms)),C=CK1078;"
     "const bek=async(f,ad)=>{for(let i=0;i<600;i++){if(f())return;await W(50)}throw Error(ad)};"
     "const git=async(f,seed)=>{await bek(()=>!HAZIR297.is(),'önceki kat kartı');HAZIR297.kur(null);const once=Z;enterFloor(f,seed??(77+(window.__sd=(window.__sd||0)+1)));"
     "await bek(()=>Z!==once&&Z.floor===f&&Z.kind==='dungeon','yeni kat '+f);await bek(()=>!HAZIR297.is(),'kat kartı '+f);"
     "BOON_OPEN=false;P.dead=false;P.lvl=60;calcStats();P.hp=ST.maxHp;await W(250);return Z};"
     "const yak=k=>Z.inter.find(i=>i.kind===k&&!i.used);const dug=()=>[...document.querySelectorAll('.iki719o')];"
     "const perde=async()=>{for(let i=0;i<450;i++){const e=document.getElementById('kmWellLoad297');if(!e||e.hidden)return 1;await W(100);}return 0};")
def J(t, js): return t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
HAZIR = "P.maxFloor=63;P.lvl=60;P.gold=9e6;P.k1078=null;C.rec().s=5;for(let i=0;i<8;i++){P.floor=20+i;C.tik();}"

async def sim(t):
    r = await J(t, """const O=[];const eM=P.maxFloor,eF=P.floor;let grev=0,has=0,kit=0,olu=0,nan=0,ms=[],yas={},hav=[];
for(let s=1;s<=6;s++){P.k1078=null;P.halk721=null;P.maxFloor=1;const r=C.rec();r.s=s*977;const E=[];for(let g=1;g<=200;g++){P.floor=g;P.maxFloor=g;C.tik();ms.push(C.S.ms);grev+=r.grv?1:0;has+=r.has>14?1:0;kit+=r.amb<20?1:0;for(const y in r.ys||{})yas[y]=1;
for(const b of r.b)for(const q of b)if(!(q>=.05&&q<=2.21))nan++;for(const k of ['kul','amb','ofk','has'])if(!(r[k]>=0&&r[k]<=100))nan++;if(g%50===0)E.push([Math.round(r.kul),Math.round(r.amb),Math.round(r.ofk),Math.round(r.has)]);}
hav.push(E);olu+=HALK721.rec().olu.length;}
const b=JSON.stringify(P.k1078).length;P.k1078=null;P.halk721=null;P.maxFloor=eM;P.floor=eF;return{err:C.S.err,nan,grev,has,kit,olu,ms:+ms.sort((a,b)=>a-b)[Math.floor(ms.length*.95)].toFixed(2),yas:Object.keys(yas).length,bayt:b,hav}""")
    print('  1200 gün:', r)
    t.ok(not r['err'] and r['nan'] == 0, 'altı kuyu × 200 gün: hata yok, bütün değerler sınırında')
    t.ok(0 < r['grev'] < 600 and 0 < r['has'] < 700 and r['olu'] <= 30, f"grev {r['grev']}, salgın {r['has']}, kıtlık {r['kit']} gün: oluyor ama sürekli değil; ölen sakin {r['olu']}")
    t.ok(r['yas'] >= 4 and r['ms'] < 5 and r['bayt'] < 30000, f"Konsey {r['yas']} ayrı karar çıkardı, günlerin %95'i {r['ms']} ms altında, kayıt {r['bayt']} bayt")
    r = await J(t, HAZIR + "const s=JSON.stringify(P.k1078);const a=JSON.parse(s);P.k1078=a;C.tik();const g1=JSON.stringify(P.k1078.b);P.k1078=JSON.parse(s);C.tik();return [g1===JSON.stringify(P.k1078.b),P.k1078.g]")
    t.ok(r[0], f'aynı kayıt aynı günü verir (tohumlu) {r}')
    r = await J(t, HAZIR + """const r=C.rec();const out=[];for(const b of [{v:1},{v:1,ol:5,b:'x',rak:null,kon:7,ust:{}},'bozuk',null]){P.k1078=b;let e='';try{for(let i=0;i<3;i++)C.tik();DEF1078.ac('kesit');for(const s of ['konsey','ekip','inis','kale','olay']){DEF1078.U.s=s;XP.kuyu1078.html();}}catch(x){e=String(x);}out.push(e);}closePanel&&closePanel();return [out,C.S.err]""")
    t.ok(not any(r[0]) and not r[1], f'eksik ve bozuk kayıt kendini onarıyor {r}')

async def kat(t):
    r = await J(t, HAZIR + """const o={};
let r=C.rec();r.b[2]=[1.8,1.8,1.4];let sof=0,alf=0;for(const f of [22,23,24,26,27,28]){await git(f);sof+=EKO1078.S.sofra.length;alf+=EKO1078.S.alfa?1:0;}o.sofra=sof;o.alfa=alf;
r.sk=22;r.b[2]=[.1,.1,.1];await git(22,876543);const az=Z.enemies.length,sd=Z.seed,ck=EKO1078.S.ck;r.b[2]=[2.1,1.2,1];await git(22,876543);o.say=[az,Z.enemies.length];o.density=[sd,Z.seed,ck,EKO1078.S.ek];
await git(23);const b0=C.rec().b[2].slice(),L=Z.enemies.filter(e=>!e.dead&&!e.boss).slice(0,14);for(const e of L)try{killEnemy(e)}catch(x){o.kh=String(x)}o.nuf=[b0,C.rec().b[2].slice()].map(q=>q.map(v=>+v.toFixed(3)));return o""")
    print('  ekoloji:', r)
    t.ok(r['sofra'] > 0 and r['alfa'] > 0, f"altı katta {r['sofra']} sofra, {r['alfa']} alfa kuruldu")
    t.ok(r['say'][1] > r['say'][0] * 1.25 and r['density'][0] == r['density'][1] and r['density'][2] > 0 and r['density'][3] > 0, f"tükenmiş katman {r['say'][0]}, taşan katman {r['say'][1]} düşman")
    t.ok(sum(r['nuf'][1][:2]) < sum(r['nuf'][0][:2]) and 'kh' not in r, f"öldürmek nüfusu düşürüyor {r['nuf']}")
    r = await J(t, HAZIR + """const r=C.rec(),o={};EKP1078.rec();EKP1078.yolla(0,2);const e=r.ekp[0];e.d='kayip';e.f=24;e.s=5;const t0=P.gold;await git(24);const it=yak('ekip1078');o.var=!!it;if(!it)return o;o.uzak=Math.min(...Z.inter.filter(i=>i!==it&&!i.used).map(i=>Math.hypot(i.x-it.x,i.z-it.z)));it.act();o.once=r.ekp.length;const E=Z.enemies.filter(d=>!d.dead&&Math.hypot(d.x-it.x,d.z-it.z)<9);o.kus=E.length;for(const d of EKP1078.S.E)killEnemy(d);it.act();o.sonra=r.ekp.length;o.bag=r.bagU&&r.bagU[e.u];o.gold=P.gold>t0;return o""")
    t.ok(r.get('var') and r['once'] == 1 and r['kus'] >= 3 and r['sonra'] == 0 and r['bag'] and r['gold'] and r['uzak'] > 2, f'kuşatılmış ekip bulunuyor, çember temizlenince kurtuluyor {r}')
    r = await J(t, HAZIR + """const r=C.rec(),o={act:[]};for(let q=0;q<4;q++){r.rak.forEach(a=>{a.p='in';});const a=r.rak[q%r.rak.length];let it=null;for(let i=0;i<8&&!it;i++){r.rak.forEach(z=>{z.k=z===a?25+(i%2)*1+1:90;});a.k=26;await git(26);it=yak('inisci1078');}if(!it){o.act.push('yok');continue;}P.fl[0]=2;it.act();await perde();await W(700);const D=dug().filter(b=>!b.disabled);if(!q)o.dug=D.length;const b=D[Math.min(q,D.length-1)];o.act.push((b&&b.textContent||'').slice(0,38));b&&b.click();await W(80);o.acik=BOON_OPEN;}
return o""")
    t.ok('yok' not in r['act'] and r.get('dug', 0) >= 3 and r.get('acik') is False, f'inişçiyle karşılaşma ve dört seçim {r}')
    r = await J(t, HAZIR + """const r=C.rec(),o={};const a=r.rak.pop();r.gomu.push({i:a.i,k:33,en:a.en,g:r.g,n:0,t:0,al:0});await git(33);const it=yak('ceset1078');o.var=!!it;if(!it)return o;it.act();await perde();await W(700);o.n=dug().length;dug()[0].click();await W(80);o.al=r.gomu[r.gomu.length-1].al;o.acik=BOON_OPEN;
const d=r.rak[0];r.ili[d.i]=4;d.p='in';d.k=33;P.hp=1;Z.enemies.forEach(e=>e.aggro=0);playerDie();await W(100);o.dost=[P.dead,P.hp>10];return o""")
    t.ok(r.get('var') and r['n'] >= 2 and r['al'] and r['acik'] is False, f'ölü inişçinin başında seçim {r}')
    t.ok(r.get('dost') == [False, True], f"dost inişçi ölümden çekiyor {r.get('dost')}")
    r = await J(t, HAZIR + """const r=C.rec(),o={};TOR1078.rec();r.tor[0].n=80;r.tor[0].s={fire:80};r.tor[0].uz=5;for(let i=0;i<14&&!r.tor[0].k;i++)C.tik();o.k=r.tor[0].k;o.gor=0;o.kor=0;for(const f of [31,32,33,34]){await git(f);o.gor=Math.max(o.gor,TOR1078.S.L.length);const it=yak('kork1078');if(it){o.kor++;const b=JSON.stringify(r.tor[0]);it.act();o.kir=b!==JSON.stringify(r.tor[0]);}}
SET.k1100=false;/* kat sırası ayrı sınanır: kat_sirasi950 */TAR1078.rec();r.yal=3;o.yal=0;for(const f of [35-1,36,37,38,39,41,42,43]){await git(f);const e=Z.enemies.find(e=>e.dir1078===1);if(e){o.yal++;killEnemy(e);break;}}return o""")
    t.ok(r['k'] == 'fire' and r['gor'] > 0, f'ateşle öldürünce ateş töresi doğuyor, bedenlerde görünüyor {r}')
    t.ok(r['yal'] > 0, 'Yalancı Dirilen katta çıkıyor')
    r = await J(t, HAZIR + "const g=C.rec().g;await git(29);const a=C.rec().g;await git(29);const b=C.rec().g;return [a-g,b-a,Object.keys(C.S.err)]")
    t.ok(r == [1, 0, []], f'yeni kat bir gün geçirir, aynı kat geçirmez {r}')

async def kale(t):
    await J(t, 'await perde();return 1'); await t.temiz()
    r = await J(t, HAZIR + """const r=C.rec(),o={};KAL1078.rec();r.kul=70;r.mur=9;TAR1078.rec();KAL1078.kur();KAL1078.yig&&KAL1078.yig();TAR1078.kur();TAR1078.yerles();const L=[];TOWN.group.traverse(m=>{if(m.isInstancedMesh&&/1078/.test(m.name||''))L.push([m.name,m.count])});o.im=L;
const g0=P.gold;r.kul=60;KAL1078.yap('supur');r.amb=10;KAL1078.yap('kervan');r.has=20;KAL1078.yap('ilac');r.grv=r.g;KAL1078.yap('talep');o.son=[r.kur,Math.round(r.amb),Math.round(r.has),r.grv];o.od=P.gold<g0;
r.grv=r.g;const c1=PARA728.kafes(10);r.grv=0;r.amb=60;r.kul=10;o.kafes=+(c1/PARA728.kafes(10)).toFixed(2);
const it=TOWN.inter.find(i=>i.kind==='murit1078');it.act();await perde();await W(700);o.md=dug().length;dug()[0].click();await W(80);o.tut=r.tut;o.acik=BOON_OPEN;return o""")
    t.ok(len(r['im']) >= 2 and all(x[1] > 0 for x in r['im']), f"kül yığını ve diz çökenler sahnede {r['im']}")
    t.ok(r['son'][0] > 0 and r['son'][1] > 30 and r['son'][2] < 12 and r['son'][3] == 0 and r['od'], f"dört kale işi parasıyla çalışıyor {r['son']}")
    t.ok(r['kafes'] >= 1.7 and r['md'] >= 3 and r['tut'] and r['acik'] is False, f'grev kafesi pahalandırıyor, müritlere cevap veriliyor {r}')
    r = await J(t, HAZIR + """const o={};DEF1078.ac('konsey');await perde();await W(700);const K=document.querySelector('#panel');const s0=C.rec().kon.s,q=sel=>K.querySelector(sel);q('[data-yon="-1"]').click();await W(80);q('[data-soz^="kese"]:not([disabled])').click();await W(120);o.soz=[s0,C.rec().kon.s,!!q('.ck8s')];q('[data-gun]:not([disabled])').click();await W(100);o.gd=C.rec().kon.gd;
q('[data-ck8="ekip"]').click();await W(120);q('[data-kb="-1"]').click();await W(80);const n=C.rec().ekp.length;q('[data-yolla]:not([disabled])').click();await W(100);o.ekp=C.rec().ekp.length-n;q('[data-ck8="kesit"]').click();await W(500);const S=KES1078.S;o.kes=[S.w>300,S.kare>0];q('[data-git="0"]').click();o.kart=q('.ck8a').textContent.length>40;closePanel();await W(600);const k=S.kare;await W(500);o.dur=S.kare===k&&!S.raf;return o""")
    t.ok(r['soz'][1] == r['soz'][0] - 1 and r['soz'][2] and r['gd'], f"Konsey'de söz ve gündem işliyor {r}")
    t.ok(r['ekp'] == 1 and r['kes'] == [True, True] and r['kart'] and r['dur'], 'ekip panelden yollanıyor, kesit çiziyor, panel kapanınca duruyor')

async def ses(t):
    r = await J(t, HAZIR + """const o={},M=[];const _m=msg;msg=function(h){M.push(String(h));return _m.apply(this,arguments)};const s=SES1078.rec();for(const k in SES1078.V)s.p[k]=10;
for(const id in SES1078.L){const n=M.length;SES1078.de(id,1);if(M.length!==n+1)o.eks=id;for(const a of [SES1078.L[id][1],SES1078.L[id][3]||[]])for(const q of a)if(!(q[0]&&q[1]))o.bos=id;}
const n1=M.length;SES1078.de('alfa');o.soguk=M.length===n1;SES1078.sustur();SES1078.de('alfa',1);o.sus=M.length===n1;SES1078.sustur();
await git(22);const w=P.eq.weapon;o.w=!!w;if(w){delete w.b78;w.sahip1078='Kör Nişancı Hordr';const t0=s.p.el;for(let i=0;i<260;i++)BIY1078.yazK({t:'zombie'});BIY1078.yazK({t:'zombie',boss:1,name:'Vorgrim'});o.lak=BIY1078.lakap(w);o.tip=BIY1078.satir(w).replace(/<[^>]+>/g,' ');const e=Z.enemies.find(e=>!e.dead&&!e.boss);const u=w.b78.u;killEnemy(e);o.gercek=w.b78.u===u+1&&s.p.el>t0;w.b78=7;o.boz=BIY1078.satir(w).length>0;}
DEF1078.ac('olay');await perde();await W(700);o.pan=document.querySelectorAll('.ck8v>div').length;document.querySelector('[data-ses8]').click();await W(80);o.dg=SES1078.rec().sus;SES1078.sustur();closePanel();msg=_m;return o""")
    t.ok('eks' not in r and 'bos' not in r and r['soguk'] and r['sus'], f'bütün iç ses satırları iki dilde, ara ve susturma çalışıyor {r}')
    t.ok(r['w'] and r['lak'] == 'zombie' and 'Vorgrim' in r['tip'] and 'Hordr' in r['tip'] and r['gercek'] and r['boz'], 'silahın biyografisi, lakabı ve eski sahibi ipucunda')
    t.ok(r['pan'] == 6 and r['dg'] == 1, 'altı ses panelde, düğmesi susturuyor')

async def mob(t):
    await J(t, 'await perde();return 1'); await t.temiz()
    for s in ['kesit', 'konsey', 'ekip', 'inis', 'kale', 'olay']:
        r = await J(t, (HAZIR if s == 'kesit' else '') + f"DEF1078.ac('{s}');await W(500);const b=document.querySelector('#pBody'),B=[...b.querySelectorAll('.ck8 button')].map(x=>x.getBoundingClientRect()).filter(q=>q.width);return [b.scrollWidth<=b.clientWidth+2,Math.round(Math.min(...B.map(q=>q.height))),B.filter(q=>q.right>innerWidth+1&&q.top<innerHeight).length]")
        t.ok(r[0], f'{s}: yatay taşma yok, en alçak düğme {r[1]} px')
        await t.foto(f'ck_mob_{s}')
    r = await J(t, "closePanel();return drwItems10().some(i=>/Kuyu Defteri/.test(i[1]))"); t.ok(r, 'menü çekmecesinde Kuyu Defteri var')

async def en(t):
    r = await J(t, HAZIR + "for(let i=0;i<40;i++){P.floor=30+i;C.tik();}const o=[];for(const s of ['kesit','konsey','ekip','inis','kale','olay']){DEF1078.ac(s);await W(150);o.push(document.querySelector('.ck8').textContent);}closePanel();return o")
    kotu = [w for x in r for w in x.split() if any(c in w for c in 'ğşıĞŞİ')]
    t.ok(not kotu, f'İngilizce görünümde Türkçe harf kalmadı {kotu[:12]}')
    t.ok(not any(k in x for x in r for k in ('undefined', 'NaN', '[object')), 'metinlerde boş değer yok')

async def kapali(t):
    r = await J(t, "P.k1078=null;await git(22);await git(23);return [CK1078.AK,P.k1078||null,PARA728.kafes(10)>0,drwItems10().some(i=>/Kuyu Defteri/.test(i[1])),Z.inter.filter(i=>/1078/.test(i.kind)).length]")
    t.ok(r == [False, None, True, False, 0], f'?c1078=0: dünya hiç kurulmuyor {r}')

B = {'sim': (sim, {}), 'kat': (kat, {}), 'kale': (kale, {}), 'ses': (ses, {}), 'mob': (mob, dict(w=844, h=390, mob=True)), 'en': (en, dict(q='?lang=en')), 'kapali': (kapali, dict(q='?lang=tr&c1078=0'))}
if __name__ == '__main__':
    if sys.argv[1:] == ['hepsi']:
        import subprocess
        from concurrent.futures import ThreadPoolExecutor
        def tek(k):
            r = subprocess.run([sys.executable, __file__, k], capture_output=True, text=True); print(r.stdout + r.stderr[-600:], flush=True); return r.returncode
        with ThreadPoolExecutor(3) as h: sys.exit(1 if any(list(h.map(tek, B))) else 0)
    bad = []
    for k in sys.argv[1:] or ['sim', 'ses']:
        f, kw = B[k]; kw = dict({'q': '?lang=tr'}, **kw); kw['q'] += '&c1078=1&c1105=1'; print('·', k)
        bad += kos(f, cik=False, raf=60, **kw)
    sys.exit(1 if bad else 0)
