#!/usr/bin/env python3
"""Kutsal kuşam oyun içi denetimi: takımları gerçek oyunda giydirir, duruş/koşu/vuruş pozlarında çeker, tek paftada toplar.
Kullanım: python3 tools/blender/kutsal/oyunda.py sovalye|cadi [--no 1,2,3] [--ilahi] [--poz idle,walk,slash@.45] [--ang 20,180] [--dun] [--sahne] [--aura0] [--out dosya.png]"""
import argparse,asyncio,functools,glob,http.server,io,json,os,socketserver,threading
from PIL import Image
from playwright.async_api import async_playwright
R=os.path.abspath(__file__)
for _ in range(4):R=os.path.dirname(R)
a=argparse.ArgumentParser();a.add_argument('cls');a.add_argument('--no',default='1,2,3,4,5,6');a.add_argument('--ilahi',action='store_true');a.add_argument('--poz',default='idle,walk');a.add_argument('--ang',default='20,180');a.add_argument('--dun',action='store_true');a.add_argument('--sahne',action='store_true');a.add_argument('--aura0',action='store_true');a.add_argument('--sorgu',default='');a.add_argument('--ev',default='');a.add_argument('--uz',type=float,default=3.5);a.add_argument('--out',default='/tmp/kutsal/oyun.png');a=a.parse_args()
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*_):pass
socketserver.ThreadingTCPServer.daemon_threads=True
s=socketserver.ThreadingTCPServer(('127.0.0.1',0),functools.partial(Q,directory=R));threading.Thread(target=s.serve_forever,daemon=True).start()
TEM="(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor,[id^=dly],.ovl').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
KAM="""(()=>{window.__A=0;window.__U=%f;const v=new THREE.Vector3();updateCamera=function(){const r=P.rig&&P.rig.root,a=__A,K=P.rig.kg170,gy=K?K.parts.kg_base.skeleton.bones.find(b=>b.name==='pelvis').getWorldPosition(v).y:1;camera.position.set(P.x+Math.sin(a)*__U,gy+.45,P.z+Math.cos(a)*__U);camera.lookAt(P.x,gy+.05,P.z);for(const k of['weapon','shield','weaponL10'])if(P.rig[k])P.rig[k].visible=false;for(const o of GOD.orbs)o.m.visible=false;PA.pts.visible=false;};
const st=document.createElement('style');st.textContent='body>*:not(#wrap){visibility:hidden!important}#hud,#labels{display:none!important}';document.head.appendChild(st);if(%d){Z.group.visible=false;scene.add(new THREE.HemisphereLight(0xcfd8e6,0x4a3c30,.55));const g=new THREE.DirectionalLight(0xfff0dc,1.5);g.position.set(4,7,6);g.target=P.rig.root;scene.add(g);}P.face=0;const _a=animRig;animRig=function(r,dt,s){if(window.__walk&&P.rig===r)s.spd=2.4;return _a.apply(this,arguments)};return 1})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);pg=await b.new_page(viewport=dict(width=460,height=560));H=[]
        pg.on('pageerror',lambda e:H.append(str(e)[:300]));pg.on('console',lambda m:m.type in('error','warning') and any(k in m.text for k in('1074','689','THREE','hader')) and H.append(m.text[:900]))
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');");await pg.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html?{a.sorgu}');await pg.wait_for_timeout(3500);ev=lambda c:pg.evaluate('c=>window.__ev(c)',c)
        await ev(TEM);await pg.evaluate("()=>document.querySelector('#bNew').click()");await pg.wait_for_selector('#cName',state='visible',timeout=120000);await pg.wait_for_timeout(1200);await pg.evaluate("c=>document.querySelector('#clsCards [data-cls='+c+']')?.click()",a.cls);await pg.wait_for_timeout(300);await pg.fill('#cName','QA');await pg.evaluate("()=>document.querySelector('#cGo').click()");
        try:await pg.locator('#shipIntro176 .shipSkip176').click(timeout=20000)
        except Exception:pass
        await pg.wait_for_function("()=>window.__ev(\"typeof P!=='undefined'&&!!(P&&P.rig&&P.rig.kg170&&P.rig.kg170.yb686&&MODE==='play')\")",timeout=60000);await pg.wait_for_timeout(2500);await ev(TEM)
        for _ in range(3):await ev("(()=>{try{if(IN27.on)end27()}catch(e){};return 1})()");await pg.wait_for_timeout(700)
        await ev("(()=>{try{if(IN27.on)end27()}catch(e){};P.daily={last:dayKey(),st:1};const f=freeSpot(Z,P.x+3,P.z+3);P.x=f.x;P.z=f.z;P.ang=0;FGOV.grace=Infinity;return 1})()")
        if a.dun:await ev("(()=>{enterFloor(2,55);return 1})()");await pg.wait_for_timeout(4000);await ev("(()=>{for(const e of Z.enemies){if(e.rig&&e.rig.root)e.rig.root.visible=false;}Z.enemies.length=0;P.hp=1e9;return 1})()")
        await ev(KAM%(a.uz,0 if a.sahne else 1))
        if a.aura0:await ev("(()=>{SET.aura1074=false;return 1})()")
        await pg.wait_for_timeout(1500);print('durum',await ev("JSON.stringify({in27:typeof IN27!=='undefined'&&IN27.on,kam:camera.position.toArray().map(x=>+x.toFixed(1)),p:[P.x,P.z],mode:MODE,z:Z.kind,g:Z.group.visible,kare:renderer.info.render.frame,yk:updateCamera.toString().slice(0,80)})"))
        await pg.wait_for_function("()=>window.__ev('Math.hypot(camera.position.x-P.x,camera.position.z-P.z)<__U+.5')",timeout=60000)
        SA=[];nos=[int(x) for x in a.no.split(',')];nos=[n for n in nos if n<=(3 if a.ilahi else 6)]
        for n in nos:
            await ev("(()=>{for(const y of['armor','helm']){const it=%s;%sit.k1074=%d;P.eq[y]=it;}for(const y of['gloves','boots','belt'])P.eq[y]=makeMythic(60,y,P.cls);calcStats();eq170(P.rig,P.rig.kg170);return 1})()"%('makeDivine(60,y)' if a.ilahi else 'makeMythic(60,y,P.cls)','it.rar=6;' if a.ilahi else '',n))
            for _ in range(40):
                await pg.wait_for_timeout(250);d=json.loads(await ev("(()=>{const U=P.rig.kg170.kutsal1074;return JSON.stringify(U&&U.k)})()"))
                if a.sorgu or d and d['armor'] and d['helm']:break
            if a.ev:print('ev',await ev(a.ev))
            I=[];await pg.wait_for_timeout(500)
            for poz in a.poz.split(','):
                for an in a.ang.split(','):
                    js="(()=>{__A=%f;"%(float(an)*3.14159265/180)
                    if poz=='walk':js+="window.__walk=1;"
                    elif poz!='idle':k,t=(poz.split('@')+['.45'])[:2];js+="window.__f=setInterval(()=>{P.act='%s';P.actDur=.6;P.actT=.6*%s;},5);"%(k,t)
                    await ev(js+"window.__k=renderer.info.render.frame;window.__s=performance.now();return 1})()");await pg.wait_for_function("()=>window.__ev('renderer.info.render.frame-__k>=10&&performance.now()-__s>420')",timeout=30000);I.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'));await ev("(()=>{clearInterval(window.__f);P.act=null;window.__walk=0;return 1})()")
            print(n,d,await ev("P.eq.armor.name+' | '+P.eq.helm.name+' · çağrı '+renderer.info.render.calls"));SA.append(I)
        w,h=SA[0][0].size;c=Image.new('RGB',(w*len(SA[0]),h*len(SA)));[c.paste(x,(i*w,j*h)) for j,r in enumerate(SA) for i,x in enumerate(r)];c.save(a.out);print(a.out,c.size,'hata:',len(H));[print('  ',x) for x in dict.fromkeys(H)];await b.close()
asyncio.run(main())
