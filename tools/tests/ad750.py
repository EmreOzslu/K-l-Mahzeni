"""Cümbüş 21 (750–753): 21 maddenin her biri gerçek oyunda tetiklenir ve ölçülür.
Oyun saati sanaldır (her adım 33 ms), bu yüzden yavaş yazılımsal çizimde de aynı sonucu verir.
Kullanım: ad750.py [--foto]   --foto: kareler qa_out/ad750_*.jpg, KM_B64=1 ise günlüğe base64 de yazılır (Actions ekine erişilemeyen yer için)."""
import asyncio, base64, functools, glob, http.server, os, socketserver, sys, threading, time
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TABAN = '&c750=0&c751=0&c752=0&c753=0' if '--taban' in sys.argv else ''
FOTO, B64 = '--foto' in sys.argv, os.environ.get('KM_B64')
AG = ('GL Driver', 'WebSocket', 'net::', 'Failed to load', 'mqtt', 'firebase', 'ERR_', 'gsi', 'identity', 'decode', 'GPU stall')
INIT = """{let s=77;window.__tohum=v=>{s=v};Math.random=()=>{s=Math.imul(s,48271)>>>0;s^=s>>>15;return(s>>>0)/4294967296};}
localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
localStorage.setItem('km2set',JSON.stringify({q:'high',sound:true,k21cin:false,lang:'tr'}));
{const n=performance.now.bind(performance);window.__vt=null;performance.now=()=>window.__vt==null?n():window.__vt;
 const r=window.requestAnimationFrame.bind(window);window.__dur=0;window.requestAnimationFrame=c=>window.__dur?(window.__cb.push(c),0):r(c);window.__cb=[];}"""
KUR = """(()=>{const G=window;
G.adim=(n,f)=>{const R0=render;render=()=>{};try{for(let i=0;i<n;i++){__vt+=33;f&&f(i);__cb.length=0;loop(__vt);}}finally{render=R0;}__cb.length=0;return 1;};
G.ciz=()=>{render();return 1;};
G.temiz=()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){}BOON_OPEN=false;};
G.tam=()=>{MODE='play';BOON_OPEN=false;P.dead=false;P.hp=ST.maxHp;P.mp=ST.maxMp;P.ail={ign:0,ignD:0,shock:0,chill:0,frozen:0};};
G.bos=()=>{for(const e of Z.enemies){e.dead=9;e.rig&&(e.rig.root.visible=false);}Z.enemies.length=0;};
G.dusman=(dx,dz,rar,o)=>{const q=freeSpot(Z,P.x+dx,P.z+dz),e=spawnEnemy(Z,G.tur||ACTS[Z.act].mobs[0],q.x,q.z,rar||0,Object.assign({aggro:1},o||{}));e.rise=e.rise35=0;e.rise10=null;e.rig.root.position.y=0;return e;};
G.sil=(el,c)=>{const s=skillInst(P.load[0]);s.crit=c||0;s.sk=Object.assign({},s.sk,{el:el||'phys',cost:0,a:'proj'});const v=s.pk[ELS.find(k=>s.pk[k]>0)]||10;for(const k of ELS)s.pk[k]=0;s.pk[el||'phys']=Math.max(5,v);return s;};
return 1})()"""
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
PARCA = next((int(a[8:]) for a in sys.argv if a.startswith('--parca=')), 0)  # 1 vuruş ve ölüm · 2 kaçış, çevre, ses · 3 patron · 4 yük; 0 hepsi
AKTIF = [True]
def parca(n): AKTIF[0] = not PARCA or PARCA == n
bad, err = [], []
class Nan(float):
    def __getitem__(s, i): return s
class Yok(list):
    __lt__ = __le__ = __gt__ = __ge__ = lambda s, o: False
    """bölüm hata verdi: her karşılaştırma yanlış çıkar, sonda öbür maddelere devam eder"""
    def __getitem__(s, i): return s if isinstance(i, slice) else Nan('nan')
    def values(s): return [s]
def ok(c, m):
    if not AKTIF[0]: return
    print(('✔ ' if c else '✘ ') + m, flush=True)
    if not c: bad.append(m)
async def ana(cls, mob):
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        ex = os.environ.get('KM_CHROME') or (sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')) or [None])[0]
        b = await p.chromium.launch(executable_path=ex, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
        kw = dict(is_mobile=True, has_touch=True) if mob else {}
        c = await b.new_context(viewport={'width': 915, 'height': 422} if mob else {'width': 960, 'height': 540}, service_workers='block', **kw)
        await c.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        pg = await c.new_page()
        pg.on('pageerror', lambda e: err.append(str(e)[:300]))
        pg.on('console', lambda m: err.append(m.type + ': ' + m.text[:400]) if (m.type == 'error' or m.type == 'warning' and any(k in m.text for k in ('74', 'ON ', 'WebGLProgram', 'shader'))) and not any(k in m.text for k in AG) else None)
        await pg.add_init_script(INIT)
        ev = lambda s: pg.evaluate('s=>window.__ev(s)', s)
        async def fn(s):
            if not AKTIF[0]: return Yok()
            try: return await ev('(()=>{' + s + '})()')
            except Exception as e: ok(False, 'bölüm hatası: ' + str(e).split('\n')[0][:200]); return Yok()
        async def foto(ad):
            if not FOTO or not AKTIF[0]: return
            d = os.path.join(ROOT, 'qa_out'); os.makedirs(d, exist_ok=True); y = f'{d}/ad750_{"m_" if mob else ""}{cls}_{ad}.jpg'
            await ev('ciz()'); await pg.screenshot(path=y, type='jpeg', quality=62, timeout=90000)
            if B64:
                v = base64.b64encode(open(y, 'rb').read()).decode()
                for i in range(0, len(v), 6000): print(f'@@{os.path.basename(y)}@@{v[i:i+6000]}', flush=True)
        await pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/index.html?lang=tr{TABAN}', wait_until='domcontentloaded', timeout=120000)
        await pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'", timeout=120000)
        await fn(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};auInit();startGame(newPlayer('{cls}','QA',0),true);return 1")
        W = "!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
        await pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&" + W, timeout=120000)
        async def kat(f, tohum=7):
            await ev('window.__dur=0,window.__vt=null,window.__cb.splice(0).forEach(c=>requestAnimationFrame(c)),1')
            await fn(f"FGOV.grace=Infinity;ON.off('die','qa');ON.add('die',()=>true,9999,'qa');P.lvl={max(8,f)};calcStats();P.atl7={{}};for(let i=0;i<20;i++)P.atl7[i]='katedral';enterFloor({f},{tohum});return 1")
            await pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={f}\")&&" + W, timeout=120000)
            await pg.wait_for_timeout(2500)
            await ev('window.__dur=1,1'); await pg.wait_for_timeout(1200)
            await ev(KUR); await fn("__vt=performance.now();temiz();tam();bos();adim(3);return 1")
        t0 = time.time(); await kat(3)
        # açık alan: odanın ortası
        await fn("const r=Z.rooms.slice(1).sort((a,b)=>b.w*b.h-a.w*a.h)[0];const q=freeSpot(Z,r.x+r.w/2,r.y+r.h/2);P.x=q.x;P.z=q.z;window.orta=[q.x,q.z];adim(20);return 1")
        await foto('0_bas')
        ok(TABAN or await ev('CMB750.lv()===2&&CMB750.fxOk()'), f'{cls} gösteri açık ({time.time()-t0:.0f} sn)')
        parca(1)
        # 1
        r = await fn("const e=dusman(1.6,0),L=[],vur=(s)=>{HS=0;CMB750.S.hsT=CMB750.S.crT=-1e9;dealHit(e,s,.01,{fx:P.x,fz:P.z,cue262:1});L.push(+HS.toFixed(3))};e.max=e.hp=1e6;const s=sil('phys',0);s.sk.tags=['attack','melee'];vur(s);const k=sil('phys',100);k.sk.tags=['attack','melee'];vur(k);SET.impact=0;vur(s);SET.impact=1;bos();return L")
        ok(r[0] == .03 and r[1] == .07 and r[2] == 0, f'1 duraklama normal/kritik/kapalı {r}')
        # 2, 8
        r = await fn("tam();const o=[];const ks=CLASSES[P.cls].sk.filter(k=>SKILLS[k].cost>0&&SKILLS[k].mult>1&&['arc','leap','slam','nova','circle','meteor','proj'].includes(SKILLS[k].a));P.load[1]=ks[0];P.act='cast';P.actT=.01;P.actDur=.6;P.actStamp=(P.actStamp||0)+1;const u=CMB750.S.ult;ON.emit('skill',1);o.push(ks[0],!!CMB750.S.row);let mx=0;const K=P.rig.kg170||P.rig;adim(6,()=>{mx=Math.max(mx,Math.abs(ACRO434.v[1][0]))});o.push(+mx.toFixed(1));const c=CLASSES[P.cls].sk.find(k=>SKILLS[k].a==='cap10');P.load[2]=c;SLOW=0;ON.emit('skill',2);o.push(CMB750.S.ult-u,+SLOW.toFixed(2),+ZP34.t.toFixed(2));SLOW=0;P.act=null;return o")
        ok(r[1], f'2 ağır beceride hazırlık ve takip {r[:3]}'); ok(r[3] == 1 and .28 <= r[4] <= .5 and r[5] > .3, f'8 nihai: yakınlaşma ve ağır çekim {r[3:]}')
        # 3
        r = await fn("const w=P.eq.weapon,o=w.rar,L=[0,2,3,5].map(q=>{w.rar=q;return CMB750.izRengi(0x123456).toString(16)});w.rar=o;return L")
        ok(r == ['123456', 'ffd94a', 'ff7a1a', '3dffd0'], f'3 iz rengi {r}')
        # 4: duvara yakın düşman
        r = await fn("""tam();let q=null;for(let y=2;y<Z.H-2&&!q;y++)for(let x=2;x<Z.W-6&&!q;x++)if([0,1,2,3,4].every(i=>cellAt(Z,x+i,y)===0&&!blocked(x+i+.5,y+.5,.45))&&cellAt(Z,x+5,y)===1)q=[x+.5,y+.5];
P.x=q[0];P.z=q[1];const e=spawnEnemy(Z,ACTS[Z.act].mobs[0],q[0]+1.6,q[1],0,{aggro:1});e.rise=0;e.hp=e.max=10;SET.gore437=0;const x0=e.x,d0=OLM751.S.duvar,s=sil('phys',0);s.pk.phys=24/ (1-Math.min(.9,(e.res.phys||0)/100));dealHit(e,s,1,{fx:P.x,fz:P.z,kb:4});const v=[e.dead>0,!!e.uc751,+(e.fvy||0).toFixed(1)];adim(4);window.__k=e;adim(16);v.push(+(e.x-x0).toFixed(2),OLM751.S.duvar-d0);SET.gore437=2;return v""")
        ok(r[0] and r[1] and r[3] > 1 and r[4] == 1, f'4 taşma: uçtu ve duvara çarptı {r}')
        # 5, 6
        r = await fn("""tam();P.x=orta[0];P.z=orta[1];adim(4);OLM751.temizle();SET.gore437=0;window.L5=[];const D=[['fire',2,-.4],['light',-2,-.6],['cold',.2,-2.2],['phys',-.6,2]];for(const[el,x,z]of D){const e=dusman(x,z);e.hp=e.max=10;const s=sil(el,0);s.pk[el]=60;dealHit(e,s,1,{fx:P.x,fz:P.z});L5.push(e)}
adim(13);return L5.map(e=>[!!e.dead,!!e.ash,!!e.km751,!!e.gone])""")
        if TABAN: await foto('5_taban'); await fn('adim(70);return 1'); await foto('6_taban'); await b.close(); return
        ok(r[0][1] and r[1][2] and r[2][3], f'5 ateş kül, şimşek kömür, buz kırık {r}'); await foto('5_olum')
        r = await fn("adim(70);return [OLM751.sayi(),!L5[0].gone,OLM751.mesh().count]")
        ok(r[0] >= 3 and not r[1], f'6 kül yığını birikti, yanan beden kül oldu {r}'); await foto('6_kul')
        r = await fn("const n=OLM751.S.savur,q=OLM751.yigin(0);P.x=q[0]-1.2;P.z=q[1];adim(2);for(let i=0;i<16;i++){P.x+=.16;adim(1);}SET.gore437=2;return [OLM751.S.savur-n,OLM751.yigin(0).map(x=>+x.toFixed(2))]")
        ok(r[0] >= 1, f'6 içinden geçince savruldu {r}'); await foto('6_savur')
        # 7
        r = await fn("tam();const v=mSpeed(),o=[];for(const n of[10,25,50]){P.streak=n-1;P.streakT=3;const e=dusman(2,0);e.hp=1;killEnemy(e);o.push(P.streak,OLM751.S.kat);}requestAnimationFrame=(f=>c=>{c();return 0})();const el=document.getElementById('kat750');el.classList.add('on');o.push(+(mSpeed()/v).toFixed(2),el.className);return o")
        ok(r[1] == 1 and r[3] == 2 and r[5] == 3 and r[6] >= 1.13, f'7 katliam kademeleri ve hız {r}'); await foto('7_katliam')
        r = await fn("window.requestAnimationFrame=c=>{__cb.push(c);return 0};adim(300);return [OLM751.S.kat,document.getElementById('kat750').className]")
        ok(r[0] == 0 and 'on' not in str(r[1]).split(), f'7 sönüyor {r}')
        # 9, 10
        r = await fn("tam();bos();P.x=orta[0];P.z=orta[1];adim(2);const e=dusman(1.8,.4,2);e.max=e.hp=1e6;e.act=null;e.spd=0;const s=sil('phys',0);s.combo=2;s.key=P.load[0];dealHit(e,s,1,{fx:P.x,fz:P.z});const a=[e.kn437>0,CMB750.S.diz];e.stag=99.9;const n=CMB750.S.brk,rr=dealHit(e,s,1,{fx:P.x,fz:P.z});a.push('v'+rr,e.stag,!!e.dead,e.hp,NET.cosm,e.inv11||0,e.t);window.__pr=a.splice(2);adim(16);a.push(CMB750.S.brk-n,+(e.stun||0).toFixed(1),+e.rig.root.position.y.toFixed(2),document.querySelector('#bb .sb').style.cssText,...__pr);window.__e=e;return a")
        ok(r[0], f'9 seçkin diz çöktü {r[:2]}'); ok(r[2] == 1 and r[3] > 2 and r[4] < -.05, f'10 denge kırıldı, savunmasız {r[2:]}'); await foto('10_denge')
        r = await fn("adim(130);return [+__e.rig.root.position.y.toFixed(2),__e.k750]"); ok(abs(r[0]) < .2 and not r[1], f'10 kalktı {r}')
        parca(2)
        # 16
        r = await fn("tam();bos();P.x=orta[0];P.z=orta[1];const e=dusman(1.4,0);PDC=0;adim(2);P.roll=.3;P.ifr=.3;SLOW=0;enemyHitPlayer(e,5,'phys','attack');adim(1);const a=[CMB750.S.kpN,CMB750.S.kp>2.5,+SLOW.toFixed(2),P.hp>=ST.maxHp];P.roll=0;const C={m:1};ON.emit('preHit',e,sil(),C);a.push(+C.m.toFixed(2));SLOW=0;return a")
        ok(r[0] == 1 and r[1] and r[2] > .2 and r[3] and r[4] >= 1.2, f'16 kıl payı {r}'); await foto('16_kacis')
        # 21
        r = await fn("""tam();bos();const o={};for(const[k,st,el]of[['parca','frozen','light'],['buhar','ign','cold'],['yuk','shock','fire'],['plazma','ign','light']]){bos();__vt+=600;T+=2;const e=dusman(2,0),y=dusman(3,.4);e.max=e.hp=y.max=y.hp=1e5;e.ail[st]=2;const h=y.hp,s=sil(el,0),n=OLM751.S.bir[k]||0;dealHit(e,s,1,{fx:P.x,fz:P.z});o[k]=[(OLM751.S.bir[k]||0)-n,y.hp<h];if(k==='parca'){adim(3);}}return o""")
        ok(all(v[0] == 1 and v[1] for v in r.values()), f'21 birleşimler {r}')
        await fn("bos();__vt+=600;T+=2;const e=dusman(1.8,-.6);e.max=e.hp=1e5;e.ail.frozen=2;dealHit(e,sil('light',0),1,{fx:P.x,fz:P.z});adim(3);return 1"); await foto('21_parca')
        # 17
        r = await fn("bos();P.x=orta[0];P.z=orta[1];adim(3);const a=[PTR752.S.zn,Z.anim.filter(x=>x.t==='flame'||x.t==='flick').length];const f=Z.anim.find(x=>x.t==='flame');if(f){const e=f.o.matrixWorld.elements;const q=freeSpot(Z,e[12]+.8,e[14]+1);P.x=q.x;P.z=q.z;}adim(12);CMB750.dalga(P.x,P.z,9,1.1);adim(4);a.push(PTR752.AL.length,f?+f.o.rotation.x.toFixed(2)+' '+f.o.rotation.z.toFixed(2):'');return a")
        ok((r[0] > 0 or mob) and (r[1] == 0 or r[2] > 0), f'17 zincir ve mum {r}'); await foto('17_cevre')
        # 18
        r = await fn("P.x=orta[0];P.z=orta[1];tam();adim(3);const e=dusman(2,0);e.max=e.hp=1e6;const n=PTR752.S.isin,l=P.lvl;for(let i=0;i<9&&P.lvl===l;i++)gainXp(xpNeed(P.lvl));const k=Math.hypot(...e.kb);adim(5);return [P.lvl-l,PTR752.S.isin-n,+k.toFixed(1),PTR752.sok()?.visible]")
        ok(r[0] == 1 and r[1] == 1 and r[2] > 2, f'18 seviye şok dalgası {r}'); await foto('18_seviye')
        # 12
        r = await fn("bos();adim(60);SLOW=0;const it=makeGear(6,4);it.rar=4;it._k=1;CAD418.fixed(it,P.x+1.6,P.z-.8);adim(9);__cb.splice(0).forEach(c=>{});const o=PTR752.S.ao,k=document.getElementById('kar752');return [PTR752.S.aniN,!!PTR752.sutun()?.visible,!!o,it.kind,it.rar,Z.ground.map(o=>o.kind+(o.it?.rar??''))]")
        ok(r[0] == 1 and r[1], f'12 eşsiz anı {r}')
        if FOTO:
            await fn("let k=document.getElementById('kar752');if(!k){k=document.createElement('div');k.id='kar752';document.body.appendChild(k);}const o=PTR752.S.ao,V=new THREE.Vector3(o.x,.4,o.z).project(camera);k.style.setProperty('--x',(V.x*50+50)+'%');k.style.setProperty('--y',(50-V.y*50)+'%');k.style.opacity=1;return 1"); await foto('12_essiz'); await fn("document.getElementById('kar752').style.opacity='';return 1")
        # 19, 20
        r = await fn("bos();adim(60);const c=AU.ctx,a=[c?.state];const e=dusman(1.5,0);e.max=e.hp=1e6;const n=SES753.S.vur;for(let i=0;i<4;i++){__vt+=80;dealHit(e,sil('phys',0),1,{});}a.push(SES753.S.vur-n);const h=[];for(const f of['puf','devril','duvar','kirik','kacis','ult','gong','giris','zafer']){try{SES753[f]();}catch(x){h.push(f+x)}}for(let i=0;i<6;i++)SES753.dusus(i);for(let i=1;i<4;i++){SES753.boru(i);SES753.evre(i);}for(const k of['parca','buhar','yuk','plazma'])SES753.birlesim(k);SES753.essiz(4);a.push(h.length,SES753.S.n);return a")
        ok(r[0] == 'running' and r[1] == 4 and r[2] == 0 and 0 < r[3] <= 40, f'19 ses katmanları {r}')
        r = await fn("bos();for(let i=0;i<16;i++)dusman(Math.sin(i)*3,Math.cos(i)*3);return [SES753.yogun(),[0,4,9,15].map(SES753.seviye)]")
        await fn("const S=MUZ736.S;S.cur={k:'mahzen',d:MUZ736.D.mahzen,t0:AU.ctx.currentTime};S.st='combat';S.boss=null;for(const e of Z.enemies)e.aggro=1;return 1")
        q = []
        for i in range(30 if AKTIF[0] else 1):
            q.append(await fn("MUZ736.S.st='combat';SES753.muzik(.25);return [SES753.S.duz,SES753.S.vurus]")); await pg.wait_for_timeout(230)
        ok(r[0] >= 15 and r[1] == [0, 1, 2, 3] and q[-1][0] == 3 and q[-1][1] > 8, f'20 kalabalık davulu {r} → {q[-1]}')
        for i in range(36 if AKTIF[0] else 1): z = await fn("Z.enemies.length=0;MUZ736.S.st='combat';SES753.muzik(.25);return SES753.S.duz"); await pg.wait_for_timeout(200)
        ok(z == 0, f'20 temizlenince çekildi {z}'); await ev("MUZ736.S.cur=null,1")
        parca(3)
        # 11, 13, 14, 15: bölüm patronu
        r = await fn("""tam();bos();adim(4);P.lvl=20;calcStats();tam();const q=freeSpot(Z,P.x+3,P.z-2.5),e=spawnEnemy(Z,ACTS[Z.act].boss,q.x,q.z,3,{boss:true,aggro:1});e.boss=true;e.rise=0;Z.bossE=e;e.max=e.hp=1e7;window.__b=e;const c=PTR752.S.cat;adim(16,tam);return [PTR752.S.cat-c,PTR752.catlak().visible,+PTR752.catlak().material.uniforms.o.value.toFixed(2)]""")
        ok(r[0] == 1 and r[1], f'13 giriş: zemin çatladı {r}'); await foto('13_giris')
        r = await fn("""adim(80,tam);__b.inv11=0;__b.hp=__b.max*.6;const n=PTR752.S.n;adim(14,tam);return [PTR752.S.n-n,BOSS11.ph]"""); ok(r[0] == 1, f'14 evre geçişi {r}'); await foto('14_evre')
        r = await fn("""const L=[];for(let i=0;i<3;i++){adim(90,()=>{tam();__b.act=null;__b.stun=0});Z.tele.length=0;const y=PTR752.YENI[i];y[3](__b);const n=Z.tele.length;adim(8,tam);PTR752.runTik();L.push([y[0],n,PTR752.S.rn]);}return L""")
        ok(all(x[1] >= 2 and x[2] >= 1 for x in r), f'14 yeni saldırılar, 15 rün {r}')
        r = await fn("adim(80,tam);for(const o of Z.tele){Z.group.remove(o.g)}Z.tele.length=0;PTR752.YENI[1][3](__b);tele({own:'e',src:__b,shape:'line',x:P.x-3,z:P.z-3,ang:.6,len:6,w:1.3,delay:1.2,dmg:1});adim(16,tam);return [PTR752.S.rn,PTR752.RN.filter(m=>m.visible).length]"); ok(r[0] > 2, f'15 rünler çizili {r}'); await foto('15_run')
        r = await fn("adim(9,tam);return PTR752.RN[0]?.material.uniforms.s.value"); await foto('15_parla')
        n0 = await fn("const s=PTR752.S.sv;adim(420,()=>{tam();__b.act=null;__b.stun=0;__b.inv11=0;__b.ail.stunned=0;P.x=orta[0];P.z=orta[1]});return PTR752.S.sv-s"); ok(n0 >= 1, f'14 patron yeni saldırıyı kendisi kullandı {n0}')
        r = await fn("tam();if(__b.bm?.pil)for(const p of __b.bm.pil)p.dead=1;adim(60,()=>{tam();__b.act=null});P.x=orta[0];P.z=orta[1];__b.x=P.x+2;__b.z=P.z-1;__b.shieldT=0;__b.inv11=0;__b.hp=1;HS=0;const n=PTR752.S.fisN,s=sil('phys',0);dealHit(__b,s,50,{fx:P.x,fz:P.z});const h=+HS.toFixed(3);adim(1);const f=PTR752.S.fisN-n;adim(9);return [__b.dead>0,h,f,Z.ground.length]")
        ok(r[0] and abs(r[1] - .15) < .002 and r[2] >= 1, f'1 patron ölümü 150 ms, 11 ganimet fışkırdı {r}'); await foto('11_ganimet')
        await fn("adim(60);return 1"); await foto('11_yerde')
        # yük: 40 düşmanlı kesintisiz ölüm sahnesi, gösteri kapalı/açık; render hariç oyun JS'i ve bir karenin çizim çağrısı
        parca(4); L = {}
        for tur in range(2):
            for v in (0, 2):
                await fn(f"SET.cumbus750={v};OLM751.temizle();bos();adim(200);bos();clearDebris();__tohum(41+{tur});P.x=orta[0];P.z=orta[1];tam();for(let i=0;i<40;i++)dusman(Math.sin(i*2.4)*(2+i%5),Math.cos(i*2.4)*(2+i%5));adim(30,tam);return 1")
                t = time.time(); await fn("let k=0;const E=['fire','light','cold','phys'];adim(150,i=>{tam();if(i%5===0){const e=Z.enemies.find(e=>!e.dead);if(e){const el=E[k++%4],s=sil(el,k%3?0:100);s.pk[el]=e.hp*3+50;dealHit(e,s,1,{fx:P.x,fz:P.z});dusman(Math.sin(k)*4,Math.cos(k)*4)}}});return 1"); d = (time.time() - t) / 150 * 1000
                c = await fn("for(const e of Z.enemies)if(!e.dead&&(e.x-P.x)**2+(e.z-P.z)**2>1e4)e.rig.root.visible=false;const I=renderer.info,a=I.autoReset;I.autoReset=false;I.reset();render();const o=[I.render.calls,I.render.triangles,DEB.length,Z.enemies.length];I.autoReset=a;return o")
                L.setdefault(v, []).append((round(d, 2), c[0], c[1], f'kırık {c[2]} beden {c[3]}'))
        if AKTIF[0]:
            print('· yük (ms/kare, çağrı, üçgen) kapalı', L[0], 'açık', L[2])
            ort = lambda v, i: sum(x[i] for x in L[v]) / len(L[v])  # sahne her turda rastgele ±100 çağrı oynar: ortalamalar karşılaştırılır
            ok(ort(2, 0) < ort(0, 0) + 2.5 and ort(2, 1) < ort(0, 1) + 60, f'yük farkı sınır içinde (JS {ort(2,0)-ort(0,0):+.2f} ms, çağrı {ort(2,1)-ort(0,1):+.0f})')
        parca(PARCA)
        # ayar: kapalı iken hiçbir şey çalışmaz
        r = await fn("SET.cumbus750=0;bos();adim(4);const a=[OLM751.S.n,CMB750.S.kpN],e=dusman(1.6,0);e.hp=1;killEnemy(e);adim(80);const v=[OLM751.S.n-a[0],CMB750.lv(),PTR752.S.rn];SET.cumbus750=2;return v"); ok(r == [0, 0, 0], f'ayar kapalıyken sessiz {r}')
        r = await fn("const h=setHTML();return [h.includes('data-cmb750'),h.includes('data-agr750')]"); ok(all(r), 'ayar satırları var')
        inf = await fn("render();return [renderer.info.render.calls,renderer.info.programs.length,renderer.info.render.triangles]"); print('· çizim', inf)
        for e in dict.fromkeys(err): print('  hata:', e)
        ok(not err, 'sayfa hatası yok'); err.clear(); await b.close()
cls = next((a for a in sys.argv[1:] if a in ('sovalye', 'cadi')), 'sovalye')
asyncio.run(ana(cls, '--mob' in sys.argv)); sys.exit(1 if bad else 0)
