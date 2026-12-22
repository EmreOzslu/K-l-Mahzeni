#!/usr/bin/env python3
"""C42 · Düşman denge ölçümü (Alfa 1.2'nin 20 yeni düşmanı, EN12).
Her türü aynı katta (aynı bölge çarpanı) doğurur, sabit bir başvuru vuruşuyla (kritiksiz) kaç vuruşta öldüğünü sayar,
oyuncuya saniye başı hasarını (özellik çarpanlarıyla) tahmin eder. Tehdit = öldürme süresi × saniye başı hasar.
Her EN12 türü kendi taban türüne (tehdit/taban 0,6 altı ya da perde ortancasından güçlüyken 1,8 üstü = aykırı) ve aynı perdedeki eski türlerin ortancasına (0,35 altı = aykırı; ağır tabanlar tasarım gereği ortancanın üstünde olabilir) oranlanır.
Kullanım: python3 tools/denge.py [--json]   (çıkış kodu: aykırı varsa 1)
V8-11 · --sim: sınıf × yükseliş build simülasyonu, kat eğrisi boyunca (12/48/98/148/198/248; patron katları hariç).
  Her build: yeni karakter değerleri + o katın seviyesinde seed'li nadir eşya takımı (silah sınıfa uygun) + yükseliş düğümleri
  (patron başına 2 puan: kat 51+ → 2, 101+ → 4). DPS = sayfa DPS'i: skillInst hasar paketi × düşman direnci × kritik beklentisi × hız (attack: aspd, büyü: cspd),
  iki yüklü beceriden iyisi. EHP = (can+KK) / gerçek alınan hasar oranı (enemyHitPlayer, fiziksel+3 element ortalaması, 40 vuruş seed'li).
  Aynı katta log-uzayda ortalamadan 2 standart sapma dışındaki DPS/EHP ✘ ile işaretlenir. --sim --kapi: işaret varsa çıkış 1.
  Her build öncesi P tam anlık görüntüden geri yüklenir, UID sabitlenir (eşya üretimi UID'ye bağlı).
  Saat deterministik (çağrı başına +0,25 ms, build başına +60 sn): zaman pencereli proc'lar sırayla değişmesin.
  Pasif ağaç, destek taşları, mücevher ve efsanevi eşya simüle EDİLMEZ (hepsi için eşit: sıfır).
  Kullanım: python3 tools/denge.py --sim [--json] [--kapi]"""
import asyncio, functools, http.server, socketserver, threading, os, sys, glob, json
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start()
MEASURE=r"""(()=>{const out=[];const z=Z;const old=z.enemies.slice();
 const TRM={leech:1.12,burn:1.15,chill:1.08,curse:1.1,stagger:1.1,poison:1.12,summon:1.25,mirror:1.15,quick:1,armored:1};
 const ref={pk:{phys:100,fire:0,cold:0,light:0,chaos:0},crit:0,stun:0,key:null,sk:null,cosm:false};
 const one=(t,act)=>{const d=ENEMY[t];if(!d)return null;const e=spawnEnemy(z,t,P.x+40,P.z+40,0,{});if(!e)return null;e.aggro=0;/* kritiksiz başvuru vuruşu (fiziksel, dirençler dahil), sürekli: 0,6 sn'de 100 hasar */
  const ehp=e.hp/(1-Math.max(-100,Math.min(90,(e.res&&e.res.phys)||0))/100);const ttk=ehp/100*.6;const rate=1/((e.d.ai==='ranged'?1.0:1.15)+.55);const dps=e.dmg*rate*(e.spd/(ENEMY[t].spd||e.spd))*(TRM[d.tr12]||1)*(d.tr12==='quick'?1.15:1);
  z.enemies.splice(z.enemies.indexOf(e),1);try{z.group.remove(e.rig.root);}catch(x){}
  return {t,n:d.n,act,base:d.tr12?EN12.find(r=>r[0]===t)[2]:null,tr:d.tr12||'',hp:Math.round(e.max),dmg:+e.dmg.toFixed(1),ttk:+ttk.toFixed(1),dps:+dps.toFixed(1),thr:+(ttk*dps).toFixed(0)};};
 const acts={};for(const r of EN12)acts[r[3]]=1;
 for(const a in acts){const A=ACTS[a];if(!A)continue;const olds=A.mobs.filter(t=>!(ENEMY[t]&&ENEMY[t].tr12));const news=A.mobs.filter(t=>ENEMY[t]&&ENEMY[t].tr12);
  const O=olds.map(t=>one(t,+a)).filter(Boolean);const B={};const med=k=>{const v=O.map(o=>o[k]).sort((x,y)=>x-y);return v.length?v[v.length>>1]:1;};const mt=med('thr'),mk=med('ttk'),md=med('dps');
  for(const t of news){const r=one(t,+a);if(!r)continue;const b=B[r.base]||(B[r.base]=one(r.base,+a));r.rBase=b?+(r.thr/b.thr).toFixed(2):1;r.rThr=+(r.thr/mt).toFixed(2);r.rTtk=+(r.ttk/mk).toFixed(2);r.rDps=+(r.dps/md).toFixed(2);r.medThr=mt;out.push(r);}}
 return JSON.stringify(out);})()"""
async def main():
    if '--sim' in sys.argv: return await sim()
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0],args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'])
        pg=await (await b.new_context(viewport={'width':640,'height':400})).new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');")
        await pg.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html'); await pg.wait_for_timeout(4000)
        ev=lambda c: pg.evaluate('c=>window.__ev(c)',c)
        clean="(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
        await ev(clean); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1500)
        await pg.wait_for_selector('#cName',state='visible',timeout=120000); await pg.fill('#cName','QA')
        await pg.evaluate("()=>document.querySelector('#cGo').click()"); await pg.wait_for_timeout(5000); await ev(clean)
        await ev("(()=>{enterFloor(5,91);return 1})()"); await pg.wait_for_timeout(5000); await ev(clean)
        rows=json.loads(await ev(MEASURE)); await b.close()
    if '--json' in sys.argv: print(json.dumps(rows,ensure_ascii=False,indent=1))
    bad=0
    print(f"{'tür':<14}{'ad':<22}{'perde':>5}{'can':>7}{'hasar':>7}{'TTK':>7}{'dps':>7} {'/taban':>7} {'/perde':>7} {'TTK/ort':>8} {'dps/ort':>8}  özellik")
    for r in sorted(rows,key=lambda r:-r['rThr']):
        flag=' ✘' if (r['rBase']>1.8 and r['rThr']>1) or r['rBase']<.6 or r['rThr']<.35 else ''
        bad+=bool(flag)
        print(f"{r['t']:<14}{r['n'][:21]:<22}{r['act']:>5}{r['hp']:>7}{r['dmg']:>7}{r['ttk']:>7}{r['dps']:>7} {r['rBase']:>7} {r['rThr']:>7} {r['rTtk']:>8} {r['rDps']:>8}  {r['tr']}{flag}")
    print(f"{'✘' if bad else '✔'} denge: {len(rows)} tür, {bad} aykırı", errs[:3])
    sys.exit(1 if bad else 0)
SIMF=r"""(f=>{let a=f*7919+13;const R0=Math.random,rnd=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
 const out={f,alvl:Z.alvl,rows:[]};const keep=Z.enemies.splice(0);const U0=UID;const KEYS=['cls','lvl','eq','tree','treePts','asc','ascN','ascPts','load','sup','auras','tier','charms','mythic','buff','buffN','streak','streakT','ail','shield','shieldT','flaskLv','hp','mp','es','ifr','dead','mount','riding'];
 const SV={};for(const k of KEYS)SV[k]=P[k];/* P'nin tam anlık görüntüsü: her build aynı başlangıçtan (beceri yığınları, seri, soğuma vb. KEYS dışı alanlar da) */const SNAP={},JC=v=>JSON.parse(JSON.stringify(v));for(const k of Object.keys(P)){if(k==='gold')continue;const v=P[k];if(v===null||typeof v!=='object'){SNAP[k]=[0,v];continue;}try{const j=JSON.stringify(v);SNAP[k]=j.length<4e4?[1,j]:[0,v];}catch(x){SNAP[k]=[0,v];}}const RST=()=>{for(const k of Object.keys(P))if(!(k in SNAP)&&k!=='gold'&&k!=='para269')delete P[k];for(const k in SNAP)P[k]=SNAP[k][0]?JSON.parse(SNAP[k][1]):SNAP[k][1];};const PN=performance.now,DN=Date.now;let tq=PN.call(performance),td=DN();performance.now=()=>(tq+=.25);Date.now=()=>Math.round(td+=.25);const H0=ON.has('die');
 const med=v=>{v=v.slice().sort((x,y)=>x-y);return v[v.length>>1]||1;};
 try{Math.random=rnd;const L=Math.max(1,Z.alvl||1),nA=f>100?4:f>50?2:0;
  const mk=ACTS[Z.act].mobs.filter(k=>ENEMY[k]);const ref=mk.map(k=>spawnEnemy(Z,k,P.x+30,P.z+30,0,{})).filter(Boolean);
  out.mobHp=Math.round(med(ref.map(e=>e.max)));out.mobDmg=+med(ref.map(e=>e.dmg)).toFixed(1);const src0=ref[0];Z.enemies.length=0;for(const e of ref)try{if(e.rig&&e.rig.root.parent)e.rig.root.parent.remove(e.rig.root);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);}catch(x){}
  const ascs=nA?[null,...Object.keys(ASC)]:[null];
  for(const cls of Object.keys(CLASSES))for(const asc of ascs){a=f*7919+13;tq+=6e4;td+=6e4;RST();UID=9e8;/* eşya üretimi UID'ye bağlı (x/222): her build aynı UID'den *//* her build öncesi 60 sn: zaman pencereli proc'lar her build'e eşit düşsün (yoksa ilk build şişer) */const NP=newPlayer(cls,'Sim',0);for(const k of KEYS)if(k in NP)P[k]=NP[k];
   P.cls=cls;P.lvl=L;P.asc=asc;P.ascN=asc?[0,1,2,3].slice(0,nA):[];P.eq={};
   for(const s of GSLOTS){const mk1=()=>{let it=null;for(let t=0;t<30;t++){it=makeGear(L,2,s);if(s!=='weapon'||it.cls===cls)break;}if(it){it.unid=false;}return it;};
    if(s==='ring'){P.eq.ring1=mk1();P.eq.ring2=mk1();}else P.eq[s]=mk1();}
   calcStats();P.hp=ST.maxHp;P.es=ST.maxEs||0;P.mp=ST.maxMp||0;if('rage' in P)P.rage=0;
   /* DPS */
   let best=0,bk='';for(const k of (CLASSES[cls].load||[]).filter(Boolean).slice(0,2)){const sk=skillInst(k);if(!sk||!sk.pk)continue;
    /* sayfa DPS'i: skillInst paketi × düşman direnci × kritik beklentisi × hız. Gerçek dealHit kullanılmaz: zincirde oyuncu dışı global
       durum (açılış/seri/proc) build'den build'e ×1-3 oynatıyor (ölçüldü, bkz. docs/plan/not/V8-11.md) */
    let base=0;for(const el of ELS)base+=(sk.pk[el]||0)*(1-Math.max(-100,Math.min(90,(src0.res&&src0.res[el])||0))/100);
    const c=Math.max(0,Math.min(1,(ST.crit||0)/100)),cf=1+c*((ST.critM||1.5)-1);const tg=(SKILLS[k]&&SKILLS[k].tags)||[];const sp=tg.includes('attack')?(ST.aspd||1):(ST.cspd||1);const v=base*cf*sp;if(v>best){best=v;bk=k;}}
   /* EHP */
   let tk=0,n=0;const pool=(ST.maxHp||1)+(ST.maxEs||0);for(const el of ['phys','fire','cold','light'])for(let i=0;i<10;i++){P.hp=ST.maxHp;P.es=ST.maxEs||0;P.shield=0;P.ifr=0;P.dead=false;
    const b=P.hp+(P.es||0);try{enemyHitPlayer(src0,out.mobDmg,el,'melee');}catch(x){}tk+=Math.max(0,b-(P.hp+(P.es||0)));n++;}
   const rate=tk/(n*out.mobDmg)||1e-3;
   out.rows.push({cls,asc:asc||'-',sk:bk,dps:+best.toFixed(1),ehp:Math.round(pool/rate),hp:Math.round(ST.maxHp),es:Math.round(ST.maxEs||0),mit:+(1-rate).toFixed(2)});}
 }catch(x){out.hata=String(x&&x.stack||x).slice(0,300);}
 finally{Math.random=R0;performance.now=PN;Date.now=DN;try{RST();}catch(x){}UID=Math.max(U0,UID)+1;for(const k of KEYS)P[k]=SV[k];P.dead=false;calcStats();Z.enemies.length=0;for(const e of keep)Z.enemies.push(e);}
 return JSON.stringify(out);})"""

async def sim():
    import math
    FL=[int(x) for x in sys.argv[sys.argv.index('--kat')+1].split(',')] if '--kat' in sys.argv else [4,12,22,32,42,48]; res=[]  # 485: yalnız 1-50 açık, üstü 49'a iner  # perde patron katları (50, 100…) temsil etmez: sıradan katlar
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0],args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'])
        pg=await (await b.new_context(viewport={'width':640,'height':400})).new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');")
        await pg.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html'); await pg.wait_for_timeout(4000)
        ev=lambda c: pg.evaluate('c=>window.__ev(c)',c)
        clean="(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
        skip="(()=>{try{if(MODE==='ship176'&&typeof shipFinish176==='function')shipFinish176();}catch(e){}try{if(typeof IN27!=='undefined'&&IN27.on)end27();}catch(e){}return 1})()"
        await ev(clean); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1500)
        await pg.wait_for_selector('#cName',state='visible',timeout=120000); await pg.fill('#cName','QA')
        await pg.evaluate("()=>document.querySelector('#cGo').click()"); await pg.wait_for_timeout(5000); await ev(clean); await ev(skip); await pg.wait_for_timeout(2000); await ev(clean); await ev(skip)
        await ev("(()=>{ON.add('die',()=>0,9999,'denge-sim');return 1})()")
        for f in FL:
            await ev(f"(()=>{{enterFloor({f},{f*31+5});return 1}})()"); await pg.wait_for_timeout(3000)
            await pg.wait_for_function("()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)",timeout=60000); await ev(clean)  # yükleme kartı (297) açıkken düşman vuruşu yok sayılır
            await ev("(()=>{for(const e of Z.enemies){e.aggro=0;}return 1})()")
            res.append(json.loads(await ev(f"({SIMF})({f})")))
        await b.close()
    if any(x['mit']>=1 for r in res for x in r['rows']): print('✘ denge --sim: düşman vuruşu 0 hasar ölçüldü, EHP geçersiz (yükleme kartı ya da koruma açık)'); sys.exit(1)
    if '--json' in sys.argv: print(json.dumps(res,ensure_ascii=False,indent=1)); return
    bad=0
    for r in res:
        if r.get('hata'): print('✘ kat',r['f'],'hata:',r['hata']); bad+=1; continue
        R=r['rows']
        def z(key):
            v=[math.log(max(1e-6,x[key])) for x in R]; m=sum(v)/len(v); sd=(sum((x-m)**2 for x in v)/len(v))**.5 or 1
            return [(math.log(max(1e-6,x[key]))-m)/sd for x in R], math.exp(m)
        zd,gd=z('dps'); ze,ge=z('ehp')
        print(f"\nKat {r['f']} · bölge sv {r['alvl']} · tipik düşman can {r['mobHp']} vuruş {r['mobDmg']} · geometrik ort. DPS {gd:.0f} EHP {ge:.0f}")
        print(f"{'sınıf':<10}{'yükseliş':<10}{'beceri':<14}{'DPS':>8}{'/ort':>6}{'z':>6}{'EHP':>8}{'/ort':>6}{'z':>6}{'azalt':>7}{'öldürme sn':>11}{'dayanır vuruş':>14}")
        for x,a1,a2 in zip(R,zd,ze):
            fl=(' ✘DPS' if abs(a1)>2 else '')+(' ✘EHP' if abs(a2)>2 else ''); bad+=bool(fl)
            print(f"{x['cls']:<10}{x['asc']:<10}{x['sk'][:13]:<14}{x['dps']:>8}{x['dps']/gd:>6.2f}{a1:>6.1f}{x['ehp']:>8}{x['ehp']/ge:>6.2f}{a2:>6.1f}{x['mit']:>7}{r['mobHp']/max(.1,x['dps']):>11.1f}{x['ehp']/max(.1,r['mobDmg']):>14.0f}{fl}")
    print(f"\n{'✘' if bad else '✔'} denge --sim: {sum(len(r.get('rows',[])) for r in res)} satır, {bad} işaret (±2σ, log)", errs[:3])
    if '--kapi' in sys.argv: sys.exit(1 if bad else 0)

asyncio.run(main())
