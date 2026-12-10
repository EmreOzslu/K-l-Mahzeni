#!/usr/bin/env python3
"""Duruş/tutuş yakın çekim aracı (K7). Kahramanı kalede yakından, yandan ve önden çeker.
Kullanım: python3 tools/pose.py SINIF [silah ...] [--act ANIM@t] [--out dizin]
  ör. python3 tools/pose.py sovalye sword great axe --act slash@.45
Çıktı: <out>/<sinif>_<silah>_<idle|act>_<yan|on>.png (ölçek 1). Sınıflar: sovalye cadi avci rahip arbalet"""
import asyncio, functools, http.server, socketserver, threading, os, glob, sys
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start()
a=[x for x in sys.argv[1:] if x!='--dun']; out='qa_out/pose'; act=None
dun='--dun' in sys.argv[1:]
if dun: sys.argv.remove('--dun')
if '--out' in a: i=a.index('--out'); out=a[i+1]; del a[i:i+2]
angs=[('a0',0),('a90',1.5708),('a180',3.1416),('a270',-1.5708)]; walk=False
if '--walk' in a: a.remove('--walk'); walk=True
if '--ang' in a:  # ör. --ang on:0,q:40,yan:90 (derece; 0 = karakterin yüzü kameraya, 40 = 3/4)
    i=a.index('--ang'); angs=[(x.split(':')[0],float(x.split(':')[1])*3.14159265/180) for x in a[i+1].split(',')]; del a[i:i+2]
if '--act' in a: i=a.index('--act'); act=a[i+1]; del a[i:i+2]
cls=a[0] if a else 'sovalye'; wpns=a[1:] or [None]
os.makedirs(out,exist_ok=True)
CAM="""(()=>{window.__camA=0;updateCamera=function(){const r=P.rig&&P.rig.root;const a=window.__camA;const cx=P.x+Math.sin(a)*3.6,cz=P.z+Math.cos(a)*3.6;const gy=r?r.getWorldPosition(new THREE.Vector3()).y:0;camera.position.set(cx,gy+1.4,cz);camera.lookAt(P.x,gy+1.0,P.z);};try{Z.group.visible=false;scene.background=new THREE.Color(0x3a4a5a);}catch(e){}
document.querySelectorAll('body > *').forEach(e=>{if(!e.contains(renderer.domElement))e.style.visibility='hidden'});const st=document.createElement('style');st.textContent='body>*:not(#wrap){visibility:hidden!important}';document.head.appendChild(st);const h=document.getElementById('hud');if(h)h.style.visibility='hidden';
const L=document.getElementById('labels');if(L)L.style.display='none';return 1})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0],args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'])
        pg=await (await b.new_context(viewport={'width':640,'height':640})).new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');")
        await pg.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html'); await pg.wait_for_timeout(4000)
        ev=lambda c: pg.evaluate('c=>window.__ev(c)',c)
        clean="(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
        await ev(clean); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1500)
        await pg.wait_for_selector('#cName',state='visible',timeout=120000)
        await pg.evaluate("c=>{const b=document.querySelector('#clsCards [data-cls='+c+']');if(b)b.click()}",cls); await pg.wait_for_timeout(300)
        await pg.fill('#cName','QA'); await pg.evaluate("()=>document.querySelector('#cGo').click()"); await pg.wait_for_timeout(5000); await ev(clean)
        await ev("(()=>{document.querySelectorAll('.modal,[id^=dly],.ovl').forEach(x=>x.remove());try{modalClose()}catch(e){};P.daily={last:dayKey(),st:1};const f=freeSpot(Z,P.x+3,P.z+3);P.x=f.x;P.z=f.z;P.ang=0;return 1})()")
        if dun:
            await ev("(()=>{enterFloor(2,55);return 1})()"); await pg.wait_for_timeout(6000); await ev(clean)
            await ev("(()=>{for(const e of Z.enemies){if(e.mesh)e.mesh.visible=false;if(e.rig&&e.rig.root)e.rig.root.visible=false;}Z.enemies.length=0;P.hp=P.maxHp=1e9;return 1})()")
        if os.environ.get('KM_CB'): await ev("(()=>{GRIP15.force=%s;return 1})()"%os.environ['KM_CB'])
        await ev(CAM); await ev("(()=>{P.face=0;const _a=animRig;animRig=function(r,dt,s){if(window.__walk&&P.rig===r){s.spd=2.4;}return _a.apply(this,arguments)};return 1})()"); await pg.wait_for_timeout(600)
        if os.environ.get('KM_EV'): print('ev',await ev(os.environ['KM_EV']))
        for w in wpns:
            if w: await ev("(()=>{setWeapon(P.rig,'%s');return 1})()"%w)
            if os.environ.get('KM_HL'): await ev("(()=>{const mm=new THREE.MeshBasicMaterial({color:0xff00ff});P.rig.weapon.traverse(o=>{if(o.isMesh)o.material=mm});return 1})()")
            for mode in (['idle']+(['walk'] if walk else [])+(['act'] if act else [])):
                for nm,ang in angs:
                    js="(()=>{window.__camA=%f;"%ang
                    if mode=='walk': js+="window.__walk=1;"
                    if mode=='act':
                        an,tt=(act.split('@')+['.45'])[:2]
                        js+="P.act='%s';P.actDur=.6;P.actT=.6*%s;P.actStamp=(P.actStamp||0)+1;window.__frz=setInterval(()=>{P.act='%s';P.actT=.6*%s},5);"%(an,tt,an,tt)
                    js+="return 1})()"
                    await ev(js); await pg.wait_for_timeout(900)
                    await pg.screenshot(path=f'{out}/{cls}_{w or "std"}_{mode}_{nm}.png');print(nm,await ev('(()=>{const a=new THREE.Vector3(),b=new THREE.Vector3();P.rig.handL.getWorldPosition(a);P.rig.handR.getWorldPosition(b);P.rig.chest.worldToLocal(a);P.rig.chest.worldToLocal(b);return a.distanceTo(b).toFixed(3)+" L"+a.toArray().map(v=>v.toFixed(2))+" R"+b.toArray().map(v=>v.toFixed(2))})()'))
                    await ev("(()=>{clearInterval(window.__frz);P.act=null;window.__walk=0;return 1})()")
        print('ok', out, errs[:3]); await b.close()
asyncio.run(main())
