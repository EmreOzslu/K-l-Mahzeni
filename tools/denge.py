#!/usr/bin/env python3
"""C42 · Düşman denge ölçümü (Alfa 1.2'nin 20 yeni düşmanı, EN12).
Her türü aynı katta (aynı bölge çarpanı) doğurur, sabit bir başvuru vuruşuyla (kritiksiz) kaç vuruşta öldüğünü sayar,
oyuncuya saniye başı hasarını (özellik çarpanlarıyla) tahmin eder. Tehdit = öldürme süresi × saniye başı hasar.
Her EN12 türü kendi taban türüne (tehdit/taban 0,6 altı ya da perde ortancasından güçlüyken 1,8 üstü = aykırı) ve aynı perdedeki eski türlerin ortancasına (0,35 altı = aykırı; ağır tabanlar tasarım gereği ortancanın üstünde olabilir) oranlanır.
Kullanım: python3 tools/denge.py [--json]   (çıkış kodu: aykırı varsa 1)"""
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
asyncio.run(main())
