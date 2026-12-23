"""628 · Görsel kabul hattı (P100 ilk dilim): şehir + Mahzen 1-5, iki sınıf, sabit tohum/açı.
Kullanım: python3 tools/tests/sanat628_web.py OYUN.html CIKTI_KLASORU [--b64]
Her nokta için: JPEG (aynı görüntünün 640x360 gri tonu ayrıca), çizim çağrısı, üçgen, render() süresi p50/p95/p99 (ms).
Yazılım çizici (swiftshader): süreler yalnız aynı makinedeki önce/sonra için göreli; cihaz ölçümü DEĞİL.
--b64: görüntüleri log'a '@@IMG ad base64' satırı olarak da yazar (artifact kotası dolu olduğunda kanıt yolu)."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import base64, io, json, os, sys, threading, time
from playwright.sync_api import sync_playwright
from PIL import Image

root = Path(__file__).resolve().parents[2]
game = Path(sys.argv[1]).read_text()
out = Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
B64 = '--b64' in sys.argv
ONLY = os.getenv('KM628_ONLY', '')  # ör. "t,1,5"
SEED = 4242
W, H = 851, 393

class Hd(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass
    def copyfile(self, *a):
        try: super().copyfile(*a)
        except (BrokenPipeError, ConnectionResetError): pass

args = ['--autoplay-policy=no-user-gesture-required', '--no-sandbox', '--no-zygote', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
opt = {'args': args}
if os.getenv('KM_CHROMIUM'): opt['executable_path'] = os.environ['KM_CHROMIUM']
end = game.rfind('})();'); page_html = game[:end] + "window.Q628=s=>eval(s);" + game[end:]
metrics = []

def emit(name, png):
    im = Image.open(io.BytesIO(png)).convert('RGB')
    im.save(out / f'{name}.jpg', quality=72)
    g = im.resize((640, int(640 * im.height / im.width))).convert('L')
    g.save(out / f'{name}_gri640.jpg', quality=70)
    if B64:
        buf = io.BytesIO(); im.resize((640, int(640 * im.height / im.width))).save(buf, 'JPEG', quality=60)
        print('@@IMG', name, base64.b64encode(buf.getvalue()).decode(), flush=True)

BOX = r"""(()=>{const B=new THREE.Box3(),v=new THREE.Vector3(),W=innerWidth,H=innerHeight;function bx(o){if(!o)return null;B.setFromObject(o);if(B.isEmpty())return null;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,ok=false;for(let i=0;i<8;i++){v.set(i&1?B.max.x:B.min.x,i&2?B.max.y:B.min.y,i&4?B.max.z:B.min.z).project(camera);if(v.z>1)continue;ok=true;const X=(v.x*.5+.5)*W,Y=(-v.y*.5+.5)*H;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y);}return ok&&x1>0&&y1>0&&x0<W&&y0<H?[x0,y0,x1,y1].map(n=>Math.round(n)):null;}
 return {W,H,pl:bx(P.rig&&P.rig.root),en:(Z&&Z.enemies||[]).filter(e=>!e.dead&&e.hp>0).map(e=>bx(e.rig&&e.rig.root)).filter(Boolean).slice(0,12)};})()"""

# P080: kasabadaki düz renkli (dokusuz) malzemelerin sayımı; sarı-pembe-beyaz yer tutucu ailesi işaretlenir
CENSUS = r"""(()=>{const H=new THREE.Color(),hsl={},out={},fam={sari:0,pembe:0,beyaz:0,diger:0};
 const sinif=c=>{c.getHSL(hsl);const h=hsl.h*360,s=hsl.s,l=hsl.l;if(s<.18&&l>.72)return 'beyaz';if(h>=35&&h<=70&&s>.35&&l>.45)return 'sari';if((h>=290||h<15)&&s>.25&&l>.6)return 'pembe';return 'diger';};
 scene.traverse(o=>{if(!o.isMesh||!o.visible)return;let v=o;while(v){if(v.visible===false)return;v=v.parent;}
  for(const m of [].concat(o.material)){if(!m||!m.color||m.map||m.isShaderMaterial||m.isMeshBasicMaterial&&m.transparent)continue;
   const k=m.uuid;let r=out[k];const tri=o.geometry&&o.geometry.index?o.geometry.index.count/3:(o.geometry&&o.geometry.attributes.position?o.geometry.attributes.position.count/3:0);const n=o.isInstancedMesh?o.count:1;
   if(!r){r=out[k]={renk:m.color.getHexString(),aile:sinif(m.color),tip:m.type,ad:m.name||'',vc:!!m.vertexColors,em:m.emissive?m.emissive.getHexString():null,adet:0,tri:0,ornek:[]};}
   r.adet+=n;r.tri+=tri*n;if(r.ornek.length<3)r.ornek.push((o.name||'?')+'<'+(o.parent&&o.parent.name||'?')+' @'+Math.round(o.getWorldPosition(new THREE.Vector3()).x)+','+Math.round(o.getWorldPosition(new THREE.Vector3()).z));}});
 const a=Object.values(out);for(const r of a)fam[r.aile]+=r.adet;a.sort((x,y)=>y.adet-x.adet);
 return {malzeme:a.length,aile:fam,ilk:a.filter(r=>r.aile!=='diger').slice(0,25),genel:a.slice(0,10)};})()"""
# P080: aile malzemelerini kısa süre macentaya boyar (yalnız kanıt karesi), sonra geri alır
BOYA = r"""(on=>{window.__b080=window.__b080||new Map();const hsl={};
 const sinif=c=>{c.getHSL(hsl);const h=hsl.h*360,s=hsl.s,l=hsl.l;return (s<.18&&l>.72)||(h>=35&&h<=70&&s>.35&&l>.45)||((h>=290||h<15)&&s>.25&&l>.6);};
 if(on){scene.traverse(o=>{if(!o.isMesh)return;for(const m of [].concat(o.material)){if(!m||!m.color||m.map||__b080.has(m)||!sinif(m.color))continue;__b080.set(m,m.color.getHex());m.color.setHex(0xff00ff);}});}
 else{for(const [m,c] of __b080)m.color.setHex(c);__b080.clear();}return __b080.size;})"""

SHOT = """(n=>{updateCamera(0,true);camera.updateMatrixWorld();const t=[];let calls=0,tri=0;renderer.info.autoReset=false;
 for(let i=0;i<4;i++)drawRest628();
 for(let i=0;i<n;i++){renderer.info.reset();const a=performance.now();drawRest628();t.push(performance.now()-a);calls=renderer.info.render.calls;tri=renderer.info.render.triangles;}
 t.sort((a,b)=>a-b);const q=p=>+t[Math.min(t.length-1,Math.floor(p*t.length))].toFixed(2);
 return {p50:q(.5),p95:q(.95),p99:q(.99),max:+t[t.length-1].toFixed(2),calls,tri,geo:renderer.info.memory.geometries,tex:renderer.info.memory.textures};})"""

with ThreadingHTTPServer(('127.0.0.1', 0), partial(Hd, directory=root)) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    with pw.chromium.launch(**opt) as browser:
        for cls in ['sovalye', 'cadi']:
            ctx = browser.new_context(viewport={'width': W, 'height': H}, has_touch=True, is_mobile=True, service_workers='block')
            ctx.route_web_socket('**/*', lambda _: None)
            ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(url) else r.abort())
            p = ctx.new_page(); errors = []; p.on('pageerror', lambda e: errors.append(str(e) + ' | ' + (getattr(e, 'stack', '') or '')[:500]))
            p.route(url + '?lang=tr', lambda r: r.fulfill(body=page_html, content_type='text/html; charset=utf-8'))
            p.add_init_script("""Math.random=(()=>{let s=628;return()=>(s=(s*16807)%2147483647)/2147483647})();
             localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
             Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
            p.goto(url + '?lang=tr', wait_until='domcontentloaded', timeout=60000)
            p.wait_for_function("()=>typeof Q628==='function'", timeout=60000)
            ev = lambda s: p.evaluate('s=>Q628(s)', s)
            ready = lambda e, t=30000: p.wait_for_function("s=>Q628(s)", arg=e, polling=100, timeout=t)
            ev("window.drawRest628=render;render=()=>{};true")
            p.locator('#bNew').click(timeout=20000)
            ev(f"SELCLS='{cls}';renderCreate();true")
            p.locator('#cName').fill('Kanit ' + cls)
            ev("SHIP176&&(SHIP176.pass=1);true")
            p.locator('#cGo').evaluate('el=>el.onclick()')
            ready("MODE==='play'&&Z===TOWN", 40000)
            ev("SET.k21cin=false;P.ifr=1e9;P.hp=P.mhp||P.hp;P.intro27=1;P.prolog10=1;true")
            for _ in range(8):  # gemi/liman girişi (intro27) atlanır; kanıt aynı sabit şehir karesinden alınır
                if not ev("typeof IN27!=='undefined'&&IN27.on"): break
                ev("try{IN27.legend&&document.querySelector('.lg27 button')?.click();end27()}catch(e){};true"); p.wait_for_timeout(600)
            print('sinif', cls, '=', ev("P.cls||P.klass||(P.c&&P.c.id)||'?'"), flush=True)
            p.wait_for_timeout(2500)
            def spot(name, x, z, face=None):
                ev("typeof IN27!=='undefined'&&IN27.on&&end27();true")
                try: p.wait_for_function("()=>{const c=document.getElementById('kmWellLoad297');return !c||c.hidden}", timeout=15000)
                except Exception: ev("(()=>{const c=document.getElementById('kmWellLoad297');if(c)c.hidden=true;return true})()"); print('yukleme karti zorla gizlendi', name, flush=True)
                ev(f"P.x={x};P.z={z};{'P.face='+str(face)+';' if face is not None else ''}true")
                p.wait_for_timeout(700)
                ev("Z&&(Z.vq80=1);typeof modalClose==='function'&&modalClose();document.getElementById('atl7')?.remove();const b=document.getElementById('boonO');if(b&&!b.classList.contains('hide')){b.classList.add('hide');BOON_OPEN=false};true")  # yalnız kanıt: ruh seçimi atlanır  # 80_faz5 Kül Kasası sorusu kareyi örtmesin
                m = ev(SHOT + "(16)"); m.update(name=f'{cls}_{name}', cls=cls, at=[round(x, 2), round(z, 2)])
                metrics.append(m); print('@@M', json.dumps(m, ensure_ascii=False), flush=True)
                emit(f'{cls}_{name}', p.screenshot(type='png', timeout=90000, animations='disabled'))
                try: print('@@BOX', f'{cls}_{name}', json.dumps(ev(BOX)), flush=True)  # P061 ölçümü: oyuncu/düşman ekran kutuları
                except Exception as e: print('@@BOX', f'{cls}_{name}', 'hata', str(e)[:120], flush=True)
            if not ONLY or 't' in ONLY.split(','):
                if cls == 'sovalye':
                    print('@@TOWN', json.dumps(ev("TOWN.inter.map(i=>[i.kind,i.id||i.npc||i.n||'',+i.x.toFixed(1),+i.z.toFixed(1)])"), ensure_ascii=False), flush=True)
                spot('sehir_giris', 30, 32.8)
                for ad, k in [('kuyu', 'xs_kuyu'), ('demirci', 'smith'), ('simya', 'alch'), ('ahir', 'stab'), ('portal', 'portal')]:
                    xz = ev(f"(()=>{{const i=TOWN.inter.find(i=>i.kind==='{k}'||i.id==='{k}'||i.npc==='{k}'||i.n==='{k}');return i?[i.x,i.z+3]:null}})()")
                    if xz: spot('sehir_' + ad, *xz)
            if cls == 'cadi' and ONLY and 'b' in ONLY.split(','):  # P095 taban: beş büyü, şarj/temas/kalıntı kareleri (yalnız elle tetiklemede)
                ev(f"enterFloor(3,{SEED});true"); ready("Z.kind==='dungeon'&&Z.floor===3", 40000)
                ev("P.ifr=1e9;for(const e of Z.enemies||[])e.stun=1e9;true"); p.wait_for_timeout(2000)
                rm = ev("(()=>{const r=Z.rooms||[];const m=r[Math.floor(r.length/2)];return m?[m.cx+.5,m.cy+.5]:null})()")
                def kur():
                    ev(f"P.x={rm[0]};P.z={rm[1]};P.face=0;const L=(Z.enemies||[]).filter(e=>!e.dead).slice(0,4);L.forEach((e,i)=>{{e.x=P.x+(i-1.5)*1.6;e.z=P.z+4.5+(i%2)*1.2;e.stun=1e9;if(e.rig)e.rig.root.position.set(e.x,e.rig.root.position.y,e.z)}});true")
                kur(); p.wait_for_timeout(900)
                spot('b_taban', *rm)
                for i, (k, ad) in enumerate([('c_atestopu', 'ates'), ('c_buzhalka', 'buz'), ('c_zincir', 'zincir'), ('c_isin', 'isin'), ('c_kar', 'kar')]):
                    kur(); p.wait_for_timeout(700)
                    ok = ev(f"(()=>{{P.load[{i}]='{k}';P.cds={{}};P.busy=0;P.pend=0;P.mp=Math.max(P.mp,999);P.face=0;CHG10.fire=true;const ok=useSkill({i});CHG10.fire=false;return ok}})()")
                    t0 = ev("performance.now()")
                    for faz, bek in (('sarj', 60), ('temas', 380), ('kalinti', 1100)):
                        dt = bek - (ev("performance.now()") - t0)
                        if dt > 0: p.wait_for_timeout(dt)
                        ms = ev("(()=>{updateCamera(0,true);drawRest628();return Math.round(performance.now())})()") - t0
                        emit(f'cadi_b_{ad}_{faz}', p.screenshot(type='jpeg', quality=85, timeout=60000, animations='disabled'))
                        print('@@BUYU', ad, faz, json.dumps({'ok': ok, 'ms': round(ms)}), flush=True)
            if cls == 'sovalye' and (not ONLY or 'p' in ONLY.split(',')):  # P080 kasaba malzeme sayımı
                print('@@P080', json.dumps(ev(CENSUS), ensure_ascii=False), flush=True)
                for ad, xz in [('giris', (30, 32.8))] + [(a, ev(f"(()=>{{const i=TOWN.inter.find(i=>i.kind==='{k}'||i.id==='{k}'||i.npc==='{k}'||i.n==='{k}');return i?[i.x,i.z+3]:null}})()")) for a, k in [('kuyu', 'xs_kuyu'), ('demirci', 'smith'), ('ahir', 'stab')]]:
                    if not xz: continue
                    print('@@P080B', ad, ev(BOYA + '(true)'), flush=True); spot('p080_' + ad + '_boyali', *xz)
                    ev(BOYA + '(false)')
            if cls == 'sovalye' and ONLY and 'v' in ONLY.split(','):  # P094 darbe yüzeyi: sayım + gerçek FOLEY281.contact çağrısının başlattığı kayıtlar
                ev(f"enterFloor(3,{SEED});true"); ready("Z.kind==='dungeon'&&Z.floor===3", 40000)
                print('@@P094', json.dumps(ev("typeof __s628!=='undefined'&&__s628.darbe?__s628.darbe():null"), ensure_ascii=False), flush=True)
                ev("SET.sound=true;SET.impact=1;try{auInit()}catch(e){};window.B628=[];const pr=AudioBufferSourceNode.prototype;if(!pr.b628){const o=pr.start;pr.b628=1;pr.start=function(){if(this.buffer)B628.push(+this.buffer.duration.toFixed(3));return o.apply(this,arguments)}};P.ifr=1e9;true")
                p.wait_for_timeout(1500)
                for t in ('zombie', 'wraith', 'choir', 'gargoyle', 'magmaw', 'crawler', 'eel', 'archer', 'knight', 'golem'):
                    for mod in (False, True):
                        r = ev(f"""(()=>{{SET.s628darbe={'true' if mod else 'false'};const e=spawnEnemy(Z,'{t}',P.x+1.2,P.z,0);if(!e)return null;e.stun=1e9;B628.length=0;
                          const s={{key:'s_kes',sk:{{tags:['attack','melee'],a:'arc'}},combo:0}};let r=null,err=null;
                          try{{r=FOLEY281.contact(e,s,{{cue262:1,local272:true,kb:1}},false,'phys')}}catch(x){{err=String(x).slice(0,120)}}
                          const res=e.res,d=e.d;e.dead=true;e.hp=0;try{{scene.remove(e.rig.root)}}catch(_){{}}
                          return {{ok:r,err,kayit:B628.slice(),ctx:AU.ctx?AU.ctx.state:null,ayni:res===e.res&&d===e.d}}}})()""")
                        print('@@P094C', t, 'acik' if mod else 'kapali', json.dumps(r), flush=True)
                        p.wait_for_timeout(250)
            if cls == 'sovalye' and ONLY and 'q' in ONLY.split(','):  # P088 taban: merkezdeki HUD yazıları ve çakışmaları
                OVL = """(()=>{const W=innerWidth,H=innerHeight,out=[];
                  for(const el of document.querySelectorAll('body *')){if(el.closest('canvas,svg,script,style'))continue;
                   const own=[...el.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).map(n=>n.textContent.trim()).join(' ');
                   if(!own&&el.id!=='ctx')continue;const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.05)continue;
                   const r=el.getBoundingClientRect();if(r.width<2||r.height<2||r.right<W*.2||r.left>W*.8||r.bottom<H*.15||r.top>H*.85)continue;
                   let o=1,q=el;while(q&&q!==document.body){o*=+getComputedStyle(q).opacity;q=q.parentElement;}if(o<.05)continue;
                   out.push({ad:(el.id?'#'+el.id:'')+(el.className&&typeof el.className==='string'?'.'+el.className.split(' ')[0]:'')+'<'+(el.parentElement&&el.parentElement.id||'')+'>',
                    yazi:own.slice(0,28),r:[r.left,r.top,r.right,r.bottom].map(v=>Math.round(v))});}
                  const cak=[];for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++){const a=out[i].r,b=out[j].r;
                   const w=Math.min(a[2],b[2])-Math.max(a[0],b[0]),h=Math.min(a[3],b[3])-Math.max(a[1],b[1]);
                   if(w>2&&h>2&&!(a[0]<=b[0]&&a[1]<=b[1]&&a[2]>=b[2]&&a[3]>=b[3])&&!(b[0]<=a[0]&&b[1]<=a[1]&&b[2]>=a[2]&&b[3]>=a[3]))cak.push([out[i].yazi||out[i].ad,out[j].yazi||out[j].ad,w*h]);}
                  return {W,H,n:out.length,ogeler:out,cakisma:cak};})()"""
                ev(f"enterFloor(3,{SEED});true"); ready("Z.kind==='dungeon'&&Z.floor===3", 40000)
                ev("P.ifr=1e9;for(const e of Z.enemies||[])e.stun=1e9;true"); p.wait_for_timeout(1500)
                for ad, sec in (('sandik', "Z.inter.find(i=>/chest|sandik/.test(i.kind||'')&&!i.used)"), ('portal', "Z.exitIt")):
                    xz = ev(f"(()=>{{const it={sec};return it?[it.x+.4,it.z+.4]:null}})()")
                    if not xz: print('@@P088', ad, 'yok', flush=True); continue
                    ev(f"P.x={xz[0]};P.z={xz[1]};true"); p.wait_for_timeout(700)
                    print('@@P088', ad, 'yalin', json.dumps(ev(OVL), ensure_ascii=False), flush=True); spot('q_' + ad + '_yalin', *xz)
                    ev("msg('Nadir: Kül Kılıcı');msg('+120 altın');msg('Kül yükü 3/5');try{banner('Kat 3','Mezar Galerisi')}catch(e){};true"); p.wait_for_timeout(350)
                    for mod in (False, True):  # P088: aynı anda 628 uyarı kapalı/açık
                        ev(f"SET.s628uyari={'true' if mod else 'false'};if(window.__s628&&__s628.uyari)__s628.uyari();true"); p.wait_for_timeout(250)
                        k = 'acik' if mod else 'kapali'
                        print('@@P088', ad, 'yogun_' + k, json.dumps(ev(OVL), ensure_ascii=False), flush=True); spot('q_' + ad + '_yogun_' + k, *xz)
                    SAY = """(()=>{const g=e=>{let q=e,o=1;while(q&&q!==document.body){const c=getComputedStyle(q);if(c.display==='none'||c.visibility==='hidden')return 0;o*=+c.opacity;q=q.parentElement;}return o;};
                      const hud=[...document.querySelectorAll('#ctx,#lootlog .ll,#lootlog .ll9,#msgs>*,#banner')].filter(e=>(e.textContent.trim()||e.id==='ctx')&&g(e)>.05).map(e=>e.getBoundingClientRect()).filter(r=>r.width>2);
                      let n=0,v=0;for(const e of document.querySelectorAll('#labels .lbl:not(.pl)')){if(g(e)<.05)continue;v++;const r=e.getBoundingClientRect();if(hud.some(h=>r.left<h.right-2&&h.left<r.right-2&&r.top<h.bottom-2&&h.top<r.bottom-2))n++;}return [n,v,hud.length];})()"""
                    seri = {False: [], True: []}
                    ev("msg('Nadir: Kül Kılıcı');msg('+120 altın');msg('Kül yükü 3/5');true")
                    for i in range(16):  # aynı sahnede 200 ms arayla kapalı/açık dönüşümlü
                        mod = bool(i % 2); ev(f"SET.s628uyari={'true' if mod else 'false'};if(window.__s628&&__s628.uyari)__s628.uyari();true"); p.wait_for_timeout(120); seri[mod].append(ev(SAY))
                    print('@@P088SERI', ad, json.dumps({'kapali': seri[False], 'acik': seri[True]}), flush=True)
                    p.wait_for_timeout(3500)
                SYN = """((mod)=>{SET.s628uyari=mod;const h=document.createElement('div');h.textContent='Kül yükü 3/5';h.style.cssText='position:fixed;left:40%;top:40%;width:120px;height:20px;z-index:99;opacity:1!important;animation:none!important';
                  const kap=[document.getElementById('msgs'),document.getElementById('lootlog')].find(e=>e&&getComputedStyle(e).display!=='none');(kap.id==='lootlog'&&(h.className='ll'),kap.appendChild(h));
                  const mk=(c,t)=>{const e=document.createElement('div');e.className='lbl '+c;e.textContent='deneme';e.style.cssText='position:fixed;left:'+t+';top:40%;transform:none';document.getElementById('labels').appendChild(e);return e;};
                  const a=mk('x','42%'),b=mk('pl','42%'),c=mk('x','10%');const r=window.__s628&&__s628.uyari?__s628.uyari():{};const op=e=>+getComputedStyle(e).opacity;
                  const zin=e=>{const z=[];let q=e;while(q&&q!==document.body){const c=getComputedStyle(q);z.push((q.id||q.className||q.tagName)+':'+c.display+'/'+c.visibility+'/'+c.opacity);q=q.parentElement;}return z;};
                  const o={kap:kap.id,gizli:r.gizli,dun:typeof Z!=='undefined'&&Z&&Z.kind,hzin:zin(h),hr:h.getBoundingClientRect().width,ust:op(a),sosyal:op(b),uzak:op(c)};for(const e of [h,a,b,c])e.remove();return o;})"""
                for mod in ('false', 'true'):
                    print('@@P088SYN', mod, json.dumps(ev(SYN + f'({mod})')), flush=True)
            if cls == 'sovalye' and ONLY and 'g' in ONLY.split(','):  # P089 taban: boss, kat bekçisi ve elit ölümünden sonra ekran
                KAYIT = """(()=>{const W=innerWidth,H=innerHeight,G={t0:performance.now(),ek:[]};window.__g628=G;
                  const mo=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1&&n.nodeType!==3)continue;const t=(n.textContent||'').trim();if(!t)continue;
                   const el=n.nodeType===1?n:n.parentElement;if(!el)continue;G.ek.push([Math.round(performance.now()-G.t0),(el.id?'#'+el.id:'')+(typeof el.className==='string'?'.'+el.className.split(' ')[0]:'')+'<'+(el.parentElement&&el.parentElement.id||'')+'>',t.slice(0,40)]);}});
                  mo.observe(document.body,{childList:true,subtree:true,characterData:false});G.mo=mo;return true;})()"""
                ORTA = """(()=>{const W=innerWidth,H=innerHeight,c=[W*.35,H*.3,W*.65,H*.7],out=[];
                  for(const el of document.querySelectorAll('body *')){if(el.closest('canvas,svg,script,style,#labels'))continue;const r=el.getBoundingClientRect();
                   const w=Math.min(r.right,c[2])-Math.max(r.left,c[0]),h=Math.min(r.bottom,c[3])-Math.max(r.top,c[1]);if(w<=0||h<=0||w*h<(c[2]-c[0])*(c[3]-c[1])*.06)continue;
                   let o=1,q=el,vis=true;while(q&&q!==document.body){const cs=getComputedStyle(q);if(cs.display==='none'||cs.visibility==='hidden'){vis=false;break;}o*=+cs.opacity;q=q.parentElement;}
                   if(!vis||o<.3)continue;const cs=getComputedStyle(el);const dolu=cs.backgroundColor!=='rgba(0, 0, 0, 0)'||cs.backgroundImage!=='none';if(!dolu&&!(el.textContent||'').trim())continue;
                   out.push([(el.id?'#'+el.id:'')+(typeof el.className==='string'?'.'+el.className.split(' ')[0]:''),Math.round(w*h/((c[2]-c[0])*(c[3]-c[1]))*100),(el.innerText||'').trim().slice(0,30)]);}
                  return out;})()"""
                def akis(ad, bul, hazirla=None):
                    e = ev(f"(()=>{{const e={bul};if(!e)return null;P.x=e.x+1.5;P.z=e.z+1.5;return [e.x,e.z,e.name||e.t,!!e.boss,!!e.guard,e.rar]}})()")
                    if not e: print('@@P089', ad, 'yok', flush=True); return
                    p.wait_for_timeout(900); ev(KAYIT)
                    ev(f"(()=>{{const e={bul};e.hp=0;killEnemy(e);return true}})()")
                    for t in (300, 1000, 2000, 3500):
                        p.wait_for_timeout(t - (0 if t == 300 else {1000: 300, 2000: 1000, 3500: 2000}[t]))
                        print('@@P089', ad, 'orta', t, json.dumps(ev(ORTA), ensure_ascii=False), flush=True)
                        if t == 1000: spot('g_' + ad, e[0], e[1])
                    print('@@P089', ad, 'bilgi', json.dumps(e, ensure_ascii=False), 'ek', json.dumps(ev("(()=>{const G=__g628;G.mo.disconnect();return G.ek})()"), ensure_ascii=False), flush=True)
                    p.wait_for_timeout(2500)
                ev(f"enterFloor(3,{SEED});true"); ready("Z.kind==='dungeon'&&Z.floor===3", 40000)
                ev("P.ifr=1e9;true"); p.wait_for_timeout(1500)
                ev("(()=>{const e=spawnEnemy(Z,'zombie',P.x+3,P.z,2);if(e){e.elite628=1;e.stun=1e9}return !!e})()")
                akis('elit', "Z.enemies.find(e=>e.elite628&&!e.dead)")
                akis('bekci', "Z.enemies.find(e=>e.guard&&!e.dead)")
                for f in (50,):  # bölge patronu her bölümün 50. katında
                    ev(f"enterFloor({f},{SEED});true"); ready(f"Z.kind==='dungeon'&&Z.floor==={f}", 40000)
                    ev("P.ifr=1e9;true"); p.wait_for_timeout(1500)
                    print('@@P089 kat', f, ev("[!!Z.boss,!!(Z.arena&&typeof Z.arena==='object'),Z.act]"), flush=True)
                    if ev("!!(Z.boss&&Z.arena&&typeof Z.arena==='object')"):
                        ev("P.x=Z.arena.x;P.z=Z.arena.z;true"); p.wait_for_timeout(2500)
                    if ev("!!Z.enemies.find(e=>e.boss&&!e.dead)"):
                        akis('boss' + str(f), "Z.enemies.find(e=>e.boss&&!e.dead)"); break
                else: print('@@P089 boss yok', flush=True)
            if cls == 'sovalye' and ONLY and 'k' in ONLY.split(','):  # P096: yükleme kartı, hazır / eksik görsel / asılı görsel, 628 kart kapalı/açık
                p.route('**/assets/artbook/g-07.webp', lambda r: r.fulfill(status=404, body=''))  # eksik görsel
                p.route('**/assets/artbook/g-08.webp', lambda r: None)  # hiç cevap gelmeyen görsel (yavaş bölge)
                KART = """(()=>{const c=document.getElementById('kmWellLoad297');if(!c)return null;const q=c.querySelector('.loadCopy297');
                  return {gizli:c.hidden,hedef:c.dataset.destination,baslik:q.querySelector('h2').textContent,etiket:q.querySelector('small').textContent,
                   not:q.querySelector('p').hidden?'':q.querySelector('p').textContent.slice(0,60),kaynak:q.querySelector('cite').hidden?'':q.querySelector('cite').textContent,
                   gorsel:c.style.getPropertyValue('--load-art297')||'',durum:(q.querySelector('[role=status] em')||{}).textContent};})()"""
                for mod in ('false', 'true'):
                    for ad, git in (('kat51', f"enterFloor(51,{SEED})"), ('kat101_eksik', f"enterFloor(101,{SEED})"), ('kat151_asili', f"enterFloor(151,{SEED})"), ('kasaba', "goTown()")):
                        ev(f"SET.s628kart={mod};if(window.__s628&&__s628.kart)__s628.kart({mod});{git};true")
                        p.wait_for_timeout(1200)
                        k1 = ev(KART); emit(f'k_{ad}_{"acik" if mod == "true" else "kapali"}', p.screenshot())
                        t0 = time.time()
                        try: p.wait_for_function("()=>{const c=document.getElementById('kmWellLoad297');return !c||c.hidden}", timeout=20000); kalk = round(time.time() - t0 + 1.2, 2)
                        except Exception: kalk = None
                        print('@@P096', ad, 'acik' if mod == 'true' else 'kapali', json.dumps({'kart': k1, 'kalkis_sn': kalk}, ensure_ascii=False), flush=True)
                        p.wait_for_timeout(800)
                p.unroute('**/assets/artbook/g-07.webp'); p.unroute('**/assets/artbook/g-08.webp')
            if cls == 'sovalye' and ONLY and 'h' in ONLY.split(','):  # P087 taban: düşük can / mana yok / EXP çizgisi
                ev(f"enterFloor(3,{SEED});true"); ready("Z.kind==='dungeon'&&Z.floor===3", 40000)
                ev("P.ifr=1e9;for(const e of Z.enemies||[])e.stun=1e9;playerDie=function(){P.hp=Math.max(1,P.hp)};window.__h87={vib:[],beat:0,sfx:{}};const v0=navigator.vibrate;navigator.vibrate=function(p){__h87.vib.push([Math.round(performance.now()),JSON.stringify(p)]);try{return v0?v0.apply(navigator,arguments):true}catch(e){return true}};const s0=sfx;sfx=function(k){__h87.sfx[k]=(__h87.sfx[k]||0)+1;return s0.apply(this,arguments)};true")
                rm = ev("(()=>{const r=Z.rooms||[];const m=r[Math.floor(r.length/2)];return m?[m.cx+.5,m.cy+.5]:null})()")
                spot('h_tam', *rm)
                OR = """(()=>{const o=id=>{const e=document.getElementById(id);return e?+(+getComputedStyle(e).opacity).toFixed(2):null};
                  const b=document.getElementById('mbH');return {low:o('lowhp'),ed:o('ed590'),crit:o('critfx'),cls:b?b.className:'',em:(b?.querySelector('em')||{}).textContent||'',
                  pot:document.body.classList.contains('pot590'),f0:getComputedStyle(document.getElementById('f0')).animationName,lo:o('lo628')}})()"""
                def seri(ad, frac, n=20, dt=150):
                    ev(f"__h87.vib=[];__h87.sfx={{}};P.hp=Math.max(1,ST.maxHp*{frac});true"); t = []
                    for _ in range(n):
                        ev("document.body.classList.add('cbt67');for(const k in P.ail)P.ail[k]=0;P.ifr=1e9;true")  # 584 kalp titreşimi yalnız savaşta; düşmanlar uzakta, savaş hali elle tutulur
                        t.append(ev(OR)); p.wait_for_timeout(dt)
                    lows = [x['low'] for x in t]; eds = [x['ed'] for x in t]; los = [x.get('lo') or 0 for x in t]
                    print('@@H87', ad, json.dumps({'son': t[-1], 'low_min': min(lows), 'low_max': max(lows), 'low_ort': round(sum(lows)/len(lows), 3),
                          'ed_max': max(eds), 'lo628_max': max(los), 'lo628_ust': sum(1 for v in los if v > .05), 'titresim': ev("__h87.vib"), 'sfx': ev("__h87.sfx"), 'sure_ms': n*dt}, ensure_ascii=False), flush=True)
                    emit('sovalye_h_' + ad, p.screenshot(type='png', timeout=90000))
                for mod in ('kapali', 'acik'):  # P087 kapalı/açık: aynı oturum, SET.s628can
                    ev(f"SET.s628can={'false' if mod == 'kapali' else 'true'};P.hp=ST.maxHp;true"); p.wait_for_timeout(900)
                    seri(mod + '_az', .28); seri(mod + '_kritik', .10); seri(mod + '_geri', 1.0, n=6)
                    print('@@H87 durum', mod, json.dumps(ev("window.__s628&&__s628.can?__s628.can():null")), flush=True)
                    print('@@H87 yerxp', mod, json.dumps(ev("(()=>{const r=document.getElementById('xpb').getBoundingClientRect(),n=document.getElementById('lvN').getBoundingClientRect(),q=document.getElementById('plate').getBoundingClientRect();return {xpb:[r.left,r.top,r.width,r.height].map(Math.round),ad:[n.left,n.top,n.width].map(Math.round),plaka:[q.left,q.top,q.width,q.height].map(Math.round)}})()")), flush=True)
                    ev("P.hp=ST.maxHp;P.ifr=0;P.shield=0;P.es=0;P.buff.koruma=0;try{enemyHitPlayer(null,Math.max(1,ST.maxHp*.05),'phys','dot')}catch(e){};true"); p.wait_for_timeout(60)
                    v1 = ev(OR); p.wait_for_timeout(500); v2 = ev(OR); ev("P.ifr=1e9;P.hp=ST.maxHp;true")
                    print('@@H87 vurus', mod, json.dumps({'60ms': v1['low'], '560ms': v2['low']}), flush=True)
                ev("SET.s628can=true;true")
                ev("P.fl=P.fl||[];true"); print('@@H87 iksir', json.dumps(ev("({fl:P.fl,f0:document.getElementById('f0').innerText.trim(),dis:document.getElementById('f0').disabled})")), flush=True)
                seri('tam_geri', 1.0, n=8)
                ev("P.mp=0;P.noMana=0;P.cds={};P.busy=0;P.pend=0;__h87.sfx={};true")
                ok = [ev(f"(()=>{{try{{CHG10.fire=true;return useSkill({i})}}catch(e){{return 'hata '+e.message}}finally{{CHG10.fire=false}}}})()") for i in (1, 2, 3)]
                p.wait_for_timeout(250)
                print('@@H87 mana', json.dumps({'ok': ok, 'noMana': ev("P.noMana"), 'msgs': ev("[...document.querySelectorAll('#msgs>*')].map(e=>e.textContent).slice(-3)"),
                      'nm590': ev("(()=>{const e=document.getElementById('nm590');return e?{o:getComputedStyle(e).opacity,t:e.textContent}:null})()"),
                      'mbM': ev("document.getElementById('mbM')?.className"), 'sfx': ev("__h87.sfx")}, ensure_ascii=False), flush=True)
                emit('sovalye_h_mana', p.screenshot(type='png', timeout=90000))
                R = "(id=>{const e=document.getElementById(id);if(!e)return null;const r=e.getBoundingClientRect(),c=getComputedStyle(e);return [Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height),c.display,c.visibility]})"
                print('@@H87 yer', json.dumps({k: ev(R + f"('{k}')") for k in ('plate', 'lvN', 'mbH', 'mbM', 'xpb', 'xpF', 'hgm', 'f0')}), flush=True)
                w0 = ev("document.getElementById('xpF').style.width"); ev("gainXp(Math.ceil(xpNeed(P.lvl)*.3));true"); p.wait_for_timeout(300)
                print('@@H87 xp', json.dumps({'once': w0, 'sonra': ev("document.getElementById('xpF').style.width"), 'gecis': ev("getComputedStyle(document.getElementById('xpF')).transition")}), flush=True)
                p.emulate_media(reduced_motion='reduce'); ev("P.hp=ST.maxHp;true"); p.wait_for_timeout(700); seri('acik_kritik_azhareket', .10, n=10); p.emulate_media(reduced_motion='no-preference')
                ev("P.hp=ST.maxHp;true")
            if cls == 'sovalye' and ONLY and 'c' in ONLY.split(','):  # P084 taban: eşya karşılaştırma ekranı (sabit veri) ve fark = oyun hesabı
                spot('c_sehir', 30, 32.8)
                KUR = """(()=>{const mk=(slot,mods,cl)=>{const it=makeGear(20,1,slot);it.mods=mods.map(([k,v])=>({k,v}));if(cl!==undefined)it.cls=cl;it.unid=false;it.asp=null;nameItem(it);return it;};
                  P.inv=P.inv.filter(i=>i.kind!=='gear');
                  P.eq.weapon=mk('weapon',[['physFlat',4]],P.cls);P.eq.armor=mk('armor',[['life',20]]);P.eq.boots=mk('boots',[['move',5]]);P.eq.gloves=mk('gloves',[['mana',10]]);
                  window.__c84={
                   fiz:mk('weapon',[['physFlat',14],['physP',20]],P.cls),
                   dir:mk('armor',[['fireRes',30],['coldRes',12],['life',5]]),
                   can:mk('armor',[['life',60],['lifeP',8]]),
                   hiz:mk('boots',[['move',-6],['life',35],['allRes',10]]),
                   mana:mk('gloves',[['mana',-10],['aspd',10],['critM',15]])};
                  for(const k in __c84)P.inv.push(__c84[k]);calcStats();return Object.keys(__c84).length})()"""
                print('@@C84 kur', ev(KUR), flush=True)
                OKU = """(k=>{const it=__c84[k];SEL={src:'inv',it};openPanel('inv');renderPanel();const pb=document.querySelector('#panel');
                  const box=[...document.querySelectorAll('#panel .xcmp,#panel .cmpStats,#panel .tip,#panel .tipw,#panel [class*=tip]')].find(e=>e.offsetParent)||pb;
                  const sat=[];for(const el of pb.querySelectorAll('*')){if(!el.offsetParent)continue;const own=[...el.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).map(n=>n.textContent.trim()).join(' ');if(own)sat.push(own);}
                  const cmp=[...pb.querySelectorAll('.cmpStats>div')].map(d=>d.innerText.replace(/\\s+/g,' ').trim());
                  const xc=pb.querySelector('.xcmp');
                  const a=statSnap(),sl=slotFor(it);const old=P.eq[sl];P.eq[sl]=it;P.inv.splice(P.inv.indexOf(it),1);calcStats();const b=statSnap();P.eq[sl]=old;P.inv.push(it);calcStats();
                  const gercek={};for(const q in a){const d=b[q]-a[q];if(Number.isFinite(d)&&Math.abs(d)>=.05)gercek[q]=+d.toFixed(2);}
                  const r=(pb.querySelector('.cmpStats')||pb).getBoundingClientRect();
                  return {ad:it.name,mods:it.mods.map(m=>m.k+':'+m.v),ilk_satirlar:sat.slice(0,14),cmp,ozet:xc?xc.innerText.replace(/\\s+/g,' '):null,gercek,karar:(pb.querySelector('.k628')||{}).innerText||null,karar_ust:pb.querySelector('.k628')?Math.round(pb.querySelector('.k628').getBoundingClientRect().top):null,ad_ust:Math.round((pb.querySelector('.tih')||pb).getBoundingClientRect().top),katli:(pb.querySelector('details.kd628>summary')||{}).innerText||null,cmp_ust:Math.round(r.top),cmp_alt:Math.round(r.bottom),panel_h:Math.round(pb.getBoundingClientRect().height),kaydir:pb.scrollHeight>pb.clientHeight+2}})"""
                for mod in ('kapali', 'acik'):  # P084 kapalı/açık: SET.s628kiyas
                    ev(f"SET.s628kiyas={'false' if mod == 'kapali' else 'true'};true")
                    for k in ('fiz', 'dir', 'can', 'hiz', 'mana'):
                        try:
                            r = ev(OKU + f"('{k}')"); r.pop('ilk_satirlar', None); print('@@C84', mod, k, json.dumps(r, ensure_ascii=False), flush=True)
                        except Exception as e: print('@@C84', mod, k, 'hata', str(e)[:300], flush=True)
                        p.wait_for_timeout(400)
                        if k in ('fiz', 'hiz', 'mana'): emit(f'sovalye_c_{mod}_{k}', p.screenshot(type='png', timeout=90000))
                ev("closePanel();true")
            if ONLY and 'r' in ONLY.split(','):  # P077 taban: Dinlenme Taşı diz çökme -> bağdaş, kemik ve deri yüksekliği (zemine göre)
                ev("window.__r77={K:null,frz:0};const t0=DIN457.tick;DIN457.tick=function(dt){if(__r77.frz){this.w=this.posed()?1:0;return;}return t0.apply(this,arguments)};const d0=DIN457.draw;DIN457.draw=function(K,r){__r77.K=K;__r77.r=r;return d0.apply(this,arguments)};playerDie=function(){P.hp=Math.max(1,P.hp)};true")
                kat = None
                for f in (2, 3, 4, 5, 6, 7, 8, 9):
                    ev(f"enterFloor({f},{SEED});true"); ready(f"Z.kind==='dungeon'&&Z.floor==={f}", 40000); p.wait_for_timeout(800)
                    if ev("DIN457.camps(Z).length>0"): kat = f; break
                print('@@R77', cls, 'kat', kat, flush=True)
                if kat:
                    st = ev("(()=>{const s=DIN457.camps(Z)[0];return [s.x,s.y,!!s.corner]})()")
                    ev(f"P.ifr=1e9;for(const e of Z.enemies||[]){{e.x=P.x+400;e.z=P.z+400;e.stun=1e9}};P.x={st[0]}+1.3;P.z={st[1]}+.9;true"); p.wait_for_timeout(900)
                    OLC = """(()=>{const V=THREE.Vector3;const K=__r77.K||P.rig.K||null,r=P.rig;const o={st:DIN457.st,ph:+(DIN457.ph||0).toFixed(2),w:+(DIN457.w||0).toFixed(2)};
                      let Ks=K&&K.s;if(!Ks){r.root.traverse(m=>{if(!Ks&&m.isSkinnedMesh)Ks=m.parent;});}if(!Ks)return o;
                      const g=r.root.getWorldPosition(new V()).y;Ks.updateMatrixWorld(true);
                      const B=K&&K.din457,names=DIN457_DATA.bones;
                      if(B&&B.length)for(const n of ['pelvis','calf_l','calf_r','foot_l','foot_r','ball_l','ball_r']){const b=B[names.indexOf(n)];o[n]=+(b.getWorldPosition(new V()).y-g).toFixed(3);}
                      let mn=1e9,mnb='',n=0;const per={};Ks.traverse(m=>{if(!m.isSkinnedMesh||!m.visible)return;let mm=1e9;const pos=m.geometry.attributes.position,v=new V(),si=m.geometry.attributes.skinIndex,sw=m.geometry.attributes.skinWeight;const step=Math.max(1,Math.floor(pos.count/3000));
                       for(let i=0;i<pos.count;i+=step){v.fromBufferAttribute(pos,i);m.boneTransform(i,v);v.applyMatrix4(m.matrixWorld);n++;if(v.y<mm)mm=v.y;if(v.y<mn){mn=v.y;let bi=0,bw=0;const W=[sw.getX(i),sw.getY(i),sw.getZ(i),sw.getW(i)],I=[si.getX(i),si.getY(i),si.getZ(i),si.getW(i)];for(let k=0;k<4;k++){if(W[k]>bw){bw=W[k];bi=I[k];}}mnb=(m.skeleton.bones[bi]||{}).name||'';o.mesh=(m.name||m.material?.name||m.uuid.slice(0,6));}}per[(m.name||m.material?.name||m.uuid.slice(0,6))]=+(mm-g).toFixed(3);});o.per=per;
                      o.min=+(mn-g).toFixed(3);o.minKemik=mnb;o.n=n;o.g=+g.toFixed(3);o.minMutlak=+mn.toFixed(3);return o;})()"""
                    ev("typeof modalClose==='function'&&modalClose();document.getElementById('atl7')?.remove();const b=document.getElementById('boonO');if(b)b.classList.add('hide');true")
                    print('@@R77', cls, 'ayakta', json.dumps(ev(OLC)), flush=True)
                    ok = ev("DIN457.sit();DIN457.st")
                    print('@@R77', cls, 'oturdu', ok, flush=True)
                    t0 = ev("performance.now()"); seri = []
                    for hedef in (150, 350, 550, 750, 950, 1150, 1350, 1550, 1800, 2400, 3200):
                        dt = hedef - (ev("performance.now()") - t0)
                        if dt > 0: p.wait_for_timeout(dt)
                        o = ev(OLC); o['t'] = hedef; seri.append(o)
                        if hedef in (550, 1350, 3200):
                            ev("updateCamera(0,true);drawRest628();true"); emit(f'{cls}_r77_{hedef}', p.screenshot(type='png', timeout=90000))
                    for o in seri: print('@@R77', cls, 'otur', json.dumps(o), flush=True)
                    konsol = []; p.on('console', lambda m: konsol.append(m.text[:200]) if m.type == 'error' else None)
                    for mod in ('kapali', 'acik'):  # P077 kapalı/açık: SET.s628dinlen, sabit faz taraması
                        ev(f"SET.s628dinlen={'false' if mod == 'kapali' else 'true'};__r77.frz=1;DIN457.st=1;DIN457.ph=0;true")
                        for ph in (0.6, 1.05, 1.15, 1.3, 1.45, 1.6, 1.75, 'dongu'):
                            if ph == 'dongu': ev("DIN457.st=2;DIN457.ph=1.75;DIN457.lc=1.4;true")
                            else: ev(f"DIN457.st=1;DIN457.ph={ph};true")
                            ev("for(let i=0;i<8;i++)drawRest628();true")  # rig, 170'te yalnız gerçek çizimde güncellenir (render boşta)
                            o = ev(OLC); o['faz'] = ph; o['s628'] = ev("window.__s628&&__s628.dinlen?__s628.dinlen():null")
                            print('@@R77', cls, mod, json.dumps(o), flush=True)
                            if mod == 'acik' and ph in (1.3, 'dongu'):  # aynı kamera, aynı an: önce kapalı sonra açık
                                for m2 in ('kapali', 'acik'):
                                    ev(f"SET.s628dinlen={'false' if m2 == 'kapali' else 'true'};for(let i=0;i<8;i++)drawRest628();true"); ev("updateCamera(0,true);const a=P.face||0;camera.position.set(P.x+Math.sin(a+1.4)*2.2,1.1,P.z+Math.cos(a+1.4)*2.2);camera.lookAt(P.x,.45,P.z);camera.updateMatrixWorld();drawRest628();true"); emit(f'{cls}_r77_cift_{m2}_{ph}', p.screenshot(type='png', timeout=90000))
                    print('@@R77', cls, 'konsol', json.dumps(konsol[-5:]), flush=True)
                    ev("__r77.frz=0;DIN457.st=2;true")
                    ev("DIN457.rise(false);true"); t0 = ev("performance.now()")
                    for hedef in (200, 500, 800, 1100, 1500):
                        dt = hedef - (ev("performance.now()") - t0)
                        if dt > 0: p.wait_for_timeout(dt)
                        o = ev(OLC); o['t'] = hedef; print('@@R77', cls, 'kalk', json.dumps(o), flush=True)
                        if hedef == 500: ev("updateCamera(0,true);drawRest628();true"); emit(f'{cls}_r77_kalk500', p.screenshot(type='png', timeout=90000))
            if cls == 'sovalye' and ONLY and 'l' in ONLY.split(','):  # P069 taban: yerdeki ganimetin boyut/saydamlık/ışık okuması
                ev(f"enterFloor(3,{SEED});true"); ready("Z.kind==='dungeon'&&Z.floor===3", 40000)
                ev("P.ifr=1e9;playerDie=function(){P.hp=Math.max(1,P.hp)};for(const e of Z.enemies||[]){e.x=P.x+400;e.z=P.z+400;e.stun=1e9};true")
                rm = ev("(()=>{const r=Z.rooms||[];const m=r[Math.floor(r.length/2)];return m?[m.cx+.5,m.cy+.5]:null})()")
                ev(f"P.x={rm[0]};P.z={rm[1]};true"); p.wait_for_timeout(800)
                ISIK = "(()=>{let n=0,g=0;scene.traverse(o=>{if(o.isPointLight&&o.visible&&o.intensity>0){n++;if(o.intensity>=1.5)g++;}});return {nokta:n,guclu:g,zl:(Z.lights||[]).length}})()"
                i0 = ev(ISIK)
                KUR = """(()=>{const out=[];const L=[];const il=Z.alvl||5;
                  SET.gn66='all';const add=(ad,fn)=>{L.push([ad,fn()]);};
                  const pos=i=>{const a=i/14*Math.PI*2;return [P.x+Math.cos(a)*5,P.z+Math.sin(a)*5];};let i=0;window.__l69i=P.inv.length;window.__l69g=Z.ground.length;
                  for(const r of [0,1,2,3,4]){const [x,z]=pos(i++);add('zirh_r'+r,()=>{const it=makeGear(il,r,'armor');it.unid=false;dropItem(it,x,z);return {it};});}
                  for(const k of ['wis','trans','alch','chaos','exalt','divine']){const [x,z]=pos(i++);add('cur_'+k,()=>{dropCur(k,x,z);return {ck:k,x,z};});}
                  {const [x,z]=pos(i++);add('destek',()=>{const it=makeSupport();dropItem(it,x,z);return {it};});}
                  {const [x,z]=pos(i++);add('tilsim',()=>{const it=makeCharm(il);dropItem(it,x,z);return {it};});}
                  window.__l69=L;return L.length})()"""
                print('@@L69 kur', ev(KUR), flush=True)
                p.wait_for_timeout(3500)
                OLC = """(()=>{const B=new THREE.Box3(),S=new THREE.Vector3();return __l69.map(([ad,k])=>{const o=Z.ground.find(g=>k.it?g.it===k.it:(g.ck===k.ck&&Math.abs(g.x-k.x)<.01&&Math.abs(g.z-k.z)<.01));if(!o)return {ad,yok:1};let op=1,em=0,isik=0;const core=new THREE.Box3();
                  o.g.updateMatrixWorld(true);o.g.traverse(m=>{if(m.isPointLight)isik++;if(!m.isMesh||m===o.g.userData.bm||m.userData.own)return;core.expandByObject(m);for(const q of [].concat(m.material)){if(q.transparent)op=Math.min(op,q.opacity);if(q.emissiveIntensity!=null&&q.emissive)em=Math.max(em,q.emissiveIntensity*(q.emissive.r+q.emissive.g+q.emissive.b)/3);}});
                  core.getSize(S);const bm=o.g.userData.bm;
                  return {ad,boyut:[+S.x.toFixed(2),+S.y.toFixed(2),+S.z.toFixed(2)],hacim:+(S.x*S.y*S.z).toFixed(4),saydam:+op.toFixed(2),isima:+em.toFixed(2),isik,sutun:bm?+(bm.scale.x).toFixed(1)+'x'+(bm.geometry.parameters.height):null,
                   etiket:o.el?o.el.className+' '+getComputedStyle(o.el).fontSize:null};})})()"""
                for r in ev(OLC): print('@@L69', json.dumps(r, ensure_ascii=False), flush=True)
                print('@@L69 sayac', json.dumps(ev("({inv:P.inv.length-__l69i,yer:Z.ground.length-__l69g,eslesen:__l69.filter(([a,k])=>k.it&&P.inv.includes(k.it)).map(([a])=>a)})")), flush=True)
                print('@@L69 isik', json.dumps({'once': i0, 'sonra': ev(ISIK)}), flush=True)
                ev("(()=>{const c=document.getElementById('kmWellLoad297');if(c)c.hidden=true;typeof modalClose==='function'&&modalClose();return true})()")
                ev("updateCamera(0,true);camera.position.set(P.x,9,P.z+6.5);camera.lookAt(P.x,0,P.z);camera.updateMatrixWorld();drawRest628();true")
                emit('sovalye_l69_ust', p.screenshot(type='png', timeout=90000))
                spot('l69_oyun', P_x := ev("P.x"), ev("P.z"))
            if cls == 'sovalye' and ONLY and 'y' in ONLY.split(','):  # P053 taban: Mahzen 1 ışık sırası, kemer/zemin ipucu, çıkış/sunak etiket-ikon
                ev(f"enterFloor(1,{SEED});true"); ready("Z.kind==='dungeon'&&Z.floor===1", 40000)
                ev("P.ifr=1e9;playerDie=function(){P.hp=Math.max(1,P.hp)};for(const e of Z.enemies||[]){e.x=P.x+400;e.z=P.z+400;e.stun=1e9};(()=>{const c=document.getElementById('kmWellLoad297');if(c)c.hidden=true})();typeof modalClose==='function'&&modalClose();true")
                p.wait_for_timeout(1500)
                print('@@Y53 kat', json.dumps(ev("({el:!!Z.hand557,ad:Z.fl557&&Z.fl557.n,isik:Z.lights.length,start:Z.start,exit:Z.exitIt&&[Z.exitIt.x,Z.exitIt.z,Z.exitIt.hidden,Z.exitIt.label],sunak:Z.inter.filter(i=>i.kind==='shrine').map(i=>[i.x,i.z,i.label]),odalar:(Z.rooms||[]).map(r=>[r.k557,r.n||r.name||'',r.x,r.y,r.w,r.h])})"), ensure_ascii=False), flush=True)
                print('@@Y53 isiklar', json.dumps(ev("Z.lights.map(l=>[+l.x.toFixed(1),+l.z.toFixed(1),+(l.i||0).toFixed(2),l.r,(l.c||0).toString(16)])")), flush=True)
                POI = [('giris', 35.5, 78.2), ('koridor_b', 35.5, 66), ('kavsak', 35.5, 59.5), ('kamp_c', 16, 62.5), ('nis_d', 52.5, 53), ('kapievi_e', 35.5, 46.5),
                       ('karanlik_kor', 33.5, 34.5), ('bekci_h', 35.5, 20.5), ('kemer_gate', 35.5, 9.5), ('cikis_k', 35.5, 4.8), ('sunak_f', 12.5, 32.6), ('bonus_g', 56, 29)]
                SKOR = "(([x,z])=>{let s=0,n=0;for(const l of Z.lights){const d=Math.hypot(l.x-x,l.z-z),r=l.r||6;if(d<r){s+=(l.i||1)*Math.pow(1-d/r,2);n++;}}return [+s.toFixed(2),n];})"
                def ust(ad, x, z, hy=11):
                    ev(f"P.x={x};P.z={z};true"); p.wait_for_timeout(500)
                    ev(f"(()=>{{lightSort=0;const R=P.rig&&P.rig.root;if(R)R.visible=false;updateCamera(0,true);for(let i=0;i<3;i++)drawRest628();camera.position.set({x},{hy},{z}+4);camera.lookAt({x},0,{z});camera.updateMatrixWorld();drawRest628();drawRest628();return true}})()")
                    png = p.screenshot(type='png', timeout=90000)
                    ev("(()=>{const R=P.rig&&P.rig.root;if(R)R.visible=true;return true})()")
                    im = Image.open(io.BytesIO(png)).convert('L'); cx, cy = im.width // 2, im.height // 2
                    c = im.crop((cx - 90, cy - 70, cx + 90, cy + 70)); px = list(c.getdata()); px.sort()
                    m = {'ad': ad, 'at': [x, z], 'ort': round(sum(px) / len(px), 1), 'p90': px[int(.9 * len(px))], 'parlak%': round(100 * sum(1 for v in px if v > 120) / len(px), 1), 'skor': ev(SKOR + f"([{x},{z}])")}
                    print('@@Y53', json.dumps(m, ensure_ascii=False), flush=True)
                    emit('sovalye_y53_' + ad, png)
                for ad, x, z in POI: ust(ad, x, z)
                # çıkış açılınca (test durumu: 557 yedek yolu ile aynı) ve sunak başında bağlam düğmesi
                ev("(()=>{if(Z.exitIt){Z.exitIt.hidden=false;Z.exitIt.g.visible=true;}if(Z.seal)Z.seal.visible=false;Z.gateShut557=0;for(const i of Z.gate557||[])Z.grid[i]=0;return true})()")
                ust('cikis_acik', 35.5, 4.8)
                CTX = """(()=>{const el=document.getElementById('ctx');const it=typeof nearestInter==='function'?nearestInter():null;if(!el)return {yok:1};const cs=getComputedStyle(el),r=el.getBoundingClientRect();
                  const sr=el.querySelector('.sr146');const gor=[...el.querySelectorAll('*')].filter(n=>n.childElementCount===0&&n.textContent.trim()&&n.getBoundingClientRect().width>2).map(n=>n.textContent.trim());
                  const lab=(Z.labels||[]).filter(L=>it&&Math.hypot(L.x-it.x,L.z-it.z)<2.5).map(L=>[L.t,L.el?getComputedStyle(L.el).display:'?']);
                  return {it:it&&[it.kind,it.label],ikon:el.dataset.k146||null,gor,etiketGizli:!!sr&&sr.getBoundingClientRect().width<2,kutu:[r.x,r.y,r.width,r.height].map(Math.round),disp:cs.display,aria:el.getAttribute('aria-label'),dunyaEtiket:lab};})()"""
                for ad, (x, z) in (('cikis', (35.5, 5.6)), ('sunak', (12.5, 32.9))):
                    ev(f"P.x={x};P.z={z};P.face=Math.PI;true"); p.wait_for_timeout(900)
                    ev("typeof hud==='function'&&hud();true"); p.wait_for_timeout(300)
                    print('@@Y53 ctx', ad, json.dumps(ev(CTX), ensure_ascii=False), flush=True)
                    spot('y53_' + ad + '_yakin', x, z, 3.1416)
                if ev("!!(window.__s628&&__s628.isik)"):
                    print('@@Y53 durum', json.dumps(ev("__s628.isik()")), flush=True)
                    ev("SET.s628isik=false;true"); p.wait_for_timeout(600)
                    print('@@Y53 durum_kapali', json.dumps(ev("__s628.isik()")), flush=True)
                    for ad, x, z in POI:
                        if ad in ('bonus_g', 'kemer_gate', 'bekci_h'): ust(ad + '_kapali', x, z)
                    for ad, (x, z) in (('cikis', (35.5, 5.6)), ('sunak', (12.5, 32.9))):
                        ev(f"P.x={x};P.z={z};P.face=Math.PI;true"); p.wait_for_timeout(900)
                        print('@@Y53 ctx_kapali', ad, json.dumps(ev(CTX), ensure_ascii=False), flush=True)
                        spot('y53_' + ad + '_yakin_kapali', x, z, 3.1416)
                    ev("SET.s628isik=true;true"); p.wait_for_timeout(600)
                    print('@@Y53 durum_geri', json.dumps(ev("__s628.isik()")), flush=True)
            if ONLY and 'm' in ONLY.split(',') and (cls == 'cadi' or 'M' in ONLY.split(',')):  # P064 taban: başlık/saç, hayalet miğfer, kafa taşması
                M64 = """(ad=>{const r=P.rig,K=r&&r.kg170;if(!K)return {ad,yok:'K'};eq170(r,K);K.s.updateMatrixWorld(true);r.root.updateMatrixWorld(true);
                  const vis=o=>{let q=o;while(q){if(!q.visible)return false;q=q.parent;}return o.layers.mask!==0;};
                  const gor=[];r.root.traverse(o=>{if(o.isMesh&&vis(o))gor.push(o.name||o.parent?.name||'?');});
                  const bas=gor.filter(n=>/helm|hood|crown|hair|sac|kask|baslik|emanet520|km-helm540|Headwear/i.test(n));
                  const H=KMHELM540.head(K);let tas=null,oran=null;
                  if(H){const hm=[];r.root.traverse(o=>{if(o.isMesh&&vis(o)&&(/helm|hood|crown|kask|baslik|emanet520/i.test(o.name||'')||/km-helm540/.test(o.parent?.name||'')||/km-helm540/.test(o.parent?.parent?.name||'')))hm.push(o);});
                   if(hm.length){const hb=new THREE.Box3();for(const m of hm){m.updateMatrixWorld(true);hb.expandByObject(m);}const e=hb.clone().expandByScalar(.01);
                    const mesh=H.skin,p=mesh.geometry.attributes.position,si=mesh.geometry.attributes.skinIndex,sw=mesh.geometry.attributes.skinWeight,bi=mesh.skeleton.bones.indexOf(H.bone),v=new THREE.Vector3();let n=0,d=0;
                    const hs=new THREE.Vector3();const hbx=new THREE.Box3();
                    for(let i=0;i<p.count;i+=2){let q=0;if(si.getX(i)===bi)q+=sw.getX(i);if(si.getY(i)===bi)q+=sw.getY(i);if(si.getZ(i)===bi)q+=sw.getZ(i);if(si.getW(i)===bi)q+=sw.getW(i);if(q<.7)continue;
                     v.fromBufferAttribute(p,i);mesh.boneTransform(i,v);v.applyMatrix4(mesh.matrixWorld);hbx.expandByPoint(v);n++;if(!e.containsPoint(v))d++;}
                    tas=n?+(d/n).toFixed(3):null;const a=hb.getSize(new THREE.Vector3()),b=hbx.getSize(hs);oran=[+(a.x/b.x).toFixed(2),+(a.y/b.y).toFixed(2),+(a.z/b.z).toFixed(2)];}}
                  return {ad,helm:P.eq.helm?(P.eq.helm.base||'?'):null,secim:P.eq.helm?KMHELM540.currentId(P.eq.helm):null,bas,disari:tas,boyOrani:oran};})"""
                def yakin(ad):
                    for yon, sz in (('on', 1), ('arka', -1)):
                        ev(f"P.face=0;for(let i=0;i<4;i++)drawRest628();updateCamera(0,true);const H=KMHELM540.head(P.rig.kg170);const c=H?H.bone.getWorldPosition(new THREE.Vector3()):new THREE.Vector3(P.x,1.5,P.z);camera.position.set(c.x+.35*{sz},c.y+.08,c.z+.95*{sz});camera.lookAt(c.x,c.y+.02,c.z);camera.near=.05;camera.updateProjectionMatrix();camera.updateMatrixWorld();drawRest628();true")
                        emit(f'{cls}_m64_{ad}_{yon}', p.screenshot(type='png', timeout=90000))
                ev("(()=>{const c=document.getElementById('kmWellLoad297');if(c)c.hidden=true;typeof modalClose==='function'&&modalClose();return true})()")
                ev("SET.s628baslik=false;P.x=30;P.z=32.8;P.face=0;P.eq.helm=null;P.eq.armor=null;calcStats();true"); p.wait_for_timeout(800)
                print('@@M64', cls, json.dumps(ev(M64 + "('ciplak')"), ensure_ascii=False), flush=True)
                yakin('ciplak')
                ev("P.eq.armor=makeGear(20,2,'armor');P.eq.armor.unid=false;calcStats();true")
                print('@@M64', cls, json.dumps(ev(M64 + "('yalniz_govde')"), ensure_ascii=False), flush=True)
                yakin('yalniz_govde')
                goruldu = set()
                for i in range(14):  # her başlık parça türünden (kg_helm, km223_helm) birer örnek
                    ev("P.eq.helm=makeGear(20,2,'helm');P.eq.helm.unid=false;calcStats();true")
                    o = ev(M64 + f"('varsayilan{i}')"); tur = ','.join(sorted(set(o.get('bas') or [])))
                    if tur in goruldu: continue
                    goruldu.add(tur); print('@@M64', cls, json.dumps(o, ensure_ascii=False), flush=True)
                    yakin(f'varsayilan{i}')
                    if 'kg_helm' in tur:  # P064 kapalı/açık: SET.s628baslik
                        ev("SET.s628baslik=true;eq170(P.rig,P.rig.kg170);true")
                        oa = ev(M64 + f"('acik{i}')"); oa['s628'] = ev("window.__s628&&__s628.baslik?__s628.baslik():null")
                        print('@@M64', cls, json.dumps(oa, ensure_ascii=False), flush=True); yakin(f'acik{i}')
                        ev("SET.s628baslik=false;eq170(P.rig,P.rig.kg170);true")
                        print('@@M64', cls, json.dumps(ev(M64 + f"('geri{i}')"), ensure_ascii=False), flush=True)
                ids = [i for i in (ev("KMHELM540.options(P.cls,P.eq.helm).map(d=>d.id)") or []) if i.endswith(('-0', '-1'))][:0]
                print('@@M64', cls, 'secenek', json.dumps(ids), flush=True)
                for k, hid in enumerate(ids):
                    ev(f"KMHELM540.select(P.cls,P.eq.helm,'{hid}');true")
                    o = ev(M64 + f"('{hid}')"); print('@@M64', cls, json.dumps(o, ensure_ascii=False), flush=True)
                    yakin(hid)
                ev("KMHELM540.select(P.cls,P.eq.helm,'');P.eq.helm=null;true")
                print('@@M64', cls, json.dumps(ev(M64 + "('cikarildi')"), ensure_ascii=False), flush=True)
            if not ONLY or 's' in ONLY.split(','):  # P061 sınaması: eski tohumda "Sisli" ruh hali (açık gri boşluk)
                ev(f"enterFloor(3,{SEED});true"); ready("Z.kind==='dungeon'&&Z.floor===3", 40000)
                ev("P.ifr=1e9;for(const e of Z.enemies||[])e.stun=1e9;true"); p.wait_for_timeout(2500)
                print('@@FLOOR', 'sisli', json.dumps(ev("({mood:Z.mood?Z.mood.n:null,fog:scene.fog.color.getHexString(),bg:scene.background.getHexString(),kind:Z.kind,x628:typeof S628==='undefined'?null:[on628('bos'),dun628(),XTICK.some(f=>String(f).includes('cap628')),+(.2126*scene.fog.color.r+.7152*scene.fog.color.g+.0722*scene.fog.color.b).toFixed(3)]})")), flush=True)
                rm = ev("(()=>{const r=Z.rooms||[];const m=r[Math.floor(r.length/2)];return m?[m.cx+.5,m.cy+.5]:null})()")
                if rm: spot('m3_sisli', *rm)
            if cls == 'sovalye' and (not ONLY or 'd' in ONLY.split(',')):  # P058-060 taban: derin katların sessiz kareleri
                for f in ((20, 41) if ONLY == 'd' else (8, 12, 20, 27, 34, 37, 41, 45, 49)):
                    ev(f"SET.s628derin=true;enterFloor({f},{SEED + f});true")
                    ready(f"Z.kind==='dungeon'&&Z.floor==={f}", 40000)
                    ev("P.ifr=1e9;for(const e of Z.enemies||[])e.stun=1e9;true"); p.wait_for_timeout(2200)
                    INF = "({tema:Z.reg9&&Z.reg9.T?Z.reg9.T.n:null,biyom:(typeof biomeOf==='function'&&biomeOf(Z))?biomeOf(Z).n:null,lay:Z.layout||null,big:!!Z.big9,mood:Z.mood?Z.mood.n:null,fog:scene.fog.color.getHexString(),hemi:hemi.color.getHexString(),hi:+hemi.intensity.toFixed(2),start:[+Z.start.x.toFixed(1),+Z.start.z.toFixed(1)],mobs:(Z.enemies||[]).length})"
                    ENV = "applyEnv(Z);if(typeof LB10!=='undefined'){LB10.t=1;LB10.old=null};true"  # render boşta: 99f_light10 geçişi önceki katta asılı kalmasın
                    ev(ENV); info = ev(INF)
                    rm = ev("(()=>{const r=Z.rooms||[];const m=r[Math.floor(r.length/2)];return m?[m.cx+.5,m.cy+.5]:null})()")
                    if rm: spot(f'd{f}_orta', *rm)  # kat geçişinden sonraki ilk kare kararıyor; bu kare atılabilir
                    for mod in ((False, True) if f > 30 else (None,)):  # 31+ : aynı sahnede 628 derin kapalı/açık, yalnız ortam yeniden uygulanır
                        ek = '' if mod is None else ('_acik' if mod else '_kapali')
                        if mod is not None: ev(f"if(window.__s628)Z.mood=__s628.derinMood(Z.floor,Z.seed,{'true' if mod else 'false'});" + ENV)  # aynı sahne, yalnız ruh hali seçimi
                        info = ev(INF); info['derin628'] = mod
                        print('@@DERIN', f, json.dumps(info, ensure_ascii=False), flush=True)
                        spot(f'd{f}_giris{ek}', *info['start'])
                    if f in (20, 27):  # P061: aynı sahnede düşman kenar ışığı kapalı/açık
                        for mod in (False, True):
                            kr = ev(f"(SET.s628kontrast={'true' if mod else 'false'},window.__s628&&__s628.kontrast?__s628.kontrast({'true' if mod else 'false'}):null)")
                            print('@@KONTRAST', f, mod, json.dumps(kr, ensure_ascii=False), flush=True)
                            spot(f"d{f}_kontrast_{'acik' if mod else 'kapali'}", *info['start'])
                    if f in (8, 20, 27, 41):  # P059 duvar üstü: aynı sahnede yalnız üst taş parlama/öz ışık
                        for mod in (False, True):
                            dv = ev(f"(SET.s628duvar={'true' if mod else 'false'},window.__s628&&__s628.duvar?__s628.duvar({'true' if mod else 'false'}):null)")
                            print('@@DUVAR', f, mod, json.dumps(dv, ensure_ascii=False), flush=True)
                            spot(f"d{f}_duvar_{'acik' if mod else 'kapali'}", *info['start'])
            for f in range(1, 6):
                if ONLY and str(f) not in ONLY.split(','): continue
                ev(f"enterFloor({f},{SEED + f});true")
                ready(f"Z.kind==='dungeon'&&Z.floor==={f}", 40000)
                ev("P.ifr=1e9;for(const e of Z.enemies||[])e.stun=1e9;true")
                p.wait_for_timeout(2000)
                info = ev("({W:Z.W,H:Z.H,rooms:(Z.rooms||[]).length,boss:!!Z.boss,hand:!!(window.isHand557&&isHand557(Z)),start:[+Z.start.x.toFixed(1),+Z.start.z.toFixed(1)],exit:Z.exitIt?[+Z.exitIt.x.toFixed(1),+Z.exitIt.z.toFixed(1)]:null,mobs:(Z.enemies||[]).length,mood:Z.mood?Z.mood.n:null,fog:scene.fog.color.getHexString(),bg:scene.background.getHexString()})")
                print('@@FLOOR', f, json.dumps(info), flush=True)
                spot(f'm{f}_giris', info['start'][0], info['start'][1])
                rm = ev("(()=>{const r=Z.rooms||[];const m=r[Math.floor(r.length/2)];return m?[m.cx+.5,m.cy+.5]:null})()")
                if rm: spot(f'm{f}_orta', *rm)
                if rm and f in (3, 4):  # P061: aynı sahnede düşman kenar ışığı kapalı/açık
                    for mod in (False, True):
                        kr = ev(f"(SET.s628kontrast={'true' if mod else 'false'},window.__s628&&__s628.kontrast?__s628.kontrast({'true' if mod else 'false'}):null)")
                        print('@@KONTRAST', f, mod, json.dumps(kr, ensure_ascii=False), flush=True)
                        spot(f"m{f}_kontrast_{'acik' if mod else 'kapali'}", *rm)
                if info['exit']: spot(f'm{f}_cikis', info['exit'][0], info['exit'][1] + 2.5)
                if f == 4:  # P056: aynı tohumla kat yeniden kurulur, 628 kan kapalı/açık; yanına bir düşman ateş havuzu (main'de ikisi de taban)
                    for mod in (False, True):
                        ev(f"SET.s628kan={'true' if mod else 'false'};enterFloor(4,{SEED + 4});true")
                        ready("Z.kind==='dungeon'&&Z.floor===4", 40000)
                        ev("P.ifr=1e9;for(const e of Z.enemies||[])e.stun=1e9;true"); p.wait_for_timeout(1500)
                        sx, sz = ev("[Z.start.x,Z.start.z]")
                        ev(f"hazard({{x:{sx}+.4,z:{sz}-3.6,r:1.3,t:40,s:0,mult:0,own:'e',kind:'fire'}});true")
                        print('@@KAN', cls, mod, json.dumps(ev("(()=>{const L=Z.decals.filter(d=>TEX.blood.includes(d.m.material.map));return {n:L.length,op:[...new Set(L.map(d=>+d.m.material.opacity.toFixed(3)))].slice(0,6)}})()")), flush=True)
                        spot('m4_kan_' + ('acik' if mod else 'kapali'), sx, sz)
                        vs = p.viewport_size or {'width': 1280, 'height': 720}
                        emit(f"{cls}_m4_kan_yakin_{'acik' if mod else 'kapali'}", p.screenshot(type='png', clip={'x': vs['width'] * .25, 'y': vs['height'] * .2, 'width': vs['width'] * .5, 'height': vs['height'] * .5}))
                if f == 5:  # P057: Kat Lordu mahzeni; mühür çizgisinin dışında kalınır (mühür/boss tetiklenmez)
                    if ev("!!(Z.lord&&!Z.lord.dead)"):
                        ev("bossRoomEnter(Z);true")
                        try:
                            ready("Z.lordArena===1&&!!Z.arena", 40000)
                            ev("P.ifr=1e9;true"); p.wait_for_timeout(1500)
                            ar = ev("(()=>{const a=Z.arena,s=Z.rooms[0];let dx=s.cx+.5-a.x,dz=s.cy+.5-a.z;const d=Math.hypot(dx,dz)||1;return {a:[a.x,a.z,a.r],s:[s.cx+.5,s.cy+.5],u:[dx/d,dz/d],x628:!!Z.s628esik}})()")
                            print('@@ARENA', json.dumps(ar), flush=True)
                            (ax, az, r), (ux, uz) = ar['a'], ar['u']
                            for mod in (False, True):
                                ev(f"SET.s628esik={'true' if mod else 'false'};true")
                                spot('m5_esik_' + ('acik' if mod else 'kapali'), ax + ux * (r + .3), az + uz * (r + .3))
                            spot('m5_arena_giris', *ar['s'])
                            print('@@ARENA_SON', json.dumps(ev("({sealed:!!Z.sealed,lordE:!!(Z.lord&&Z.lord.e),wait:Z.lordWait})")), flush=True)
                        except Exception as e:
                            print('@@ERR arena', cls, str(e)[:200], flush=True)
                if f == 1:  # ses yoklaması: 4 sn yürüyüş, başlayan ses kaynağı ve adım çağrısı sayımı (ses cihazı ölçümü DEĞİL)
                    ev(f"P.x={info['start'][0]};P.z={info['start'][1]};SET.sound=true;try{{auInit()}}catch(e){{}};window.A628={{n:0}};"
                       "for(const C of [AudioBufferSourceNode,OscillatorNode]){const pr=C.prototype;if(pr.s628)continue;const o=pr.start;pr.s628=1;"
                       "pr.start=function(){A628.n++;return o.apply(this,arguments)}};"
                       "typeof S628!=='undefined'&&(S628.n={step:0,adim:0,katman:0});window.X628=[P.x,P.z];true")
                    for mod in (False, True):  # aynı sayfada 628 adim kapalı/açık; main'de ikisi de taban
                        ev(f"P.x={info['start'][0]};P.z={info['start'][1]};SET.s628adim={'true' if mod else 'false'};window.X628=[P.x,P.z];typeof S628!=='undefined'&&(S628.n={{step:0,adim:0,katman:0}});true")
                        p.wait_for_timeout(500); ev("A628.n=0;true")
                        p.keyboard.down('KeyW'); p.wait_for_timeout(4000); p.keyboard.up('KeyW')
                        r = ev("({ctx:AU.ctx?AU.ctx.state:null,kaynak:A628.n,yol:+Math.hypot(P.x-X628[0],P.z-X628[1]).toFixed(2),s628:typeof S628!=='undefined'?S628.n:null})")
                        r['adim628'] = mod
                        print('@@SES', cls, json.dumps(r), flush=True)
            if errors: print('@@ERR', cls, errors[:5], flush=True)
            ctx.close()
(out / 'metrics.json').write_text(json.dumps(metrics, ensure_ascii=False, indent=1))
print('bitti', len(metrics), 'nokta', flush=True)
