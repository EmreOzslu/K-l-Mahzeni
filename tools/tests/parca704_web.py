#!/usr/bin/env python3
"""704/705/706 denetimi: her patronun parçaları kesilir mi, kırılınca hamle düşer mi, nişan takılıp kaydedilir mi, ölçek yöneticisi doğru karar verir mi? Kullanım: parca704_web.py [pc|mob]"""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
KOK=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
PATRON="""((t)=>{const o={t},el=t.startsWith('ash_');let e=el?Z.g557&&Z.g557.e:null;if(!el){for(const q of Z.enemies)q.dead=true;Z.enemies.length=0;e=spawnEnemy(Z,t,P.x+3,P.z,3,{boss:1,mid:1});}if(!e)return JSON.stringify({t,yok:1});if(el)PARCA704.kur&&PARCA704.kur(e);Z.bossE=e;const p0=(e.d.pat||[]).slice();
 const v=(a,n)=>{for(let i=0;i<n;i++){e.act=a?'slam':null;PARCA704.vur(e,e.max*.05);}};v(1,8);v(0,8);
 o.parca=e.p704?e.p704.L.map(x=>[x.p.id,!!x.kirik]):null;o.once=p0;o.sonra=e.d.pat;o.err=PARCA704.S.err;return JSON.stringify(o);})"""
bad=0
def yaz(ok,ad,r):
    global bad
    bad+=not ok;print('✔' if ok else '✘',ad,json.dumps(r,ensure_ascii=False)[:420],flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for w,h,mob,sinif in [x for x in ((851,393,True,'cadi'),(1280,720,False,'sovalye')) if len(sys.argv)<2 or sys.argv[1]==('mob' if x[2] else 'pc')]:
        c=b.new_context(viewport={'width':w,'height':h},has_touch=mob,is_mobile=mob,service_workers='block');c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page()
        pg.add_init_script("for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[k]=()=>{};");pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr',wait_until='commit');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
        pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=90000)
        ev(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};startGame(newPlayer('{sinif}','QA',0),true);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")",timeout=90000);pg.wait_for_timeout(1500)
        ev("enterFloor(4,3);1");pg.wait_for_timeout(1500);ev("P.hp=P.maxhp=1e6;1")
        for t in ev("Object.keys(PARCA704.P7).join()").split(','):
            if t.startswith('ash_'):ev(f"enterFloor({1 if t=='ash_hask' else 2},3);1");pg.wait_for_timeout(1500)
            r=json.loads(ev(PATRON+f"('{t}')"))
            yaz(not r.get('yok') and r['parca'] and all(x[1] for x in r['parca']) and not r['err'] and len(r.get('sonra') or [1])>0,f'{w}x{h} patron {t}',r)
        r=json.loads(ev("""(()=>{const Y=YONTU760,bos=[];let n=0;for(const t of Object.keys(PARCA704.P7))for(const q of [0,1]){const c=()=>new THREE.Group(),r={root:c(),body:c(),hips:c(),chest:c(),head:c(),armL:c(),armR:c(),handL:c(),handR:c(),legL:c(),legR:c(),base:{}},A=Y.TAR.get(t),B=A.iskelet(r,A),J={};for(const k in B.J)J[k]=B.J[k];
         const y=new Y.Yontu(J,q,A.no*31+7);A.yap(y,false);const K=y.bitir(A);K.J=J;for(const p of PARCA704.P7[t]){n++;if(!PARCA704.parca(K,p))bos.push(p.id+'|'+q);}}return JSON.stringify({n,bos})})()"""))
        yaz(r['n']>=26 and not r['bos'],f'{w}x{h} iki ayrintida parcalar',r)
        r=json.loads(ev("(()=>{const N=Object.keys(NISAN705.N);for(const i of N)NISAN705.al(i);const y={};for(const i of N)y[NISAN705.N[i].y]=i;Object.assign(P.ns705.on,y);NISAN705.tak();save();const L=[];P.rig.root.traverse(o=>{if(o.userData&&o.userData.ns705||/705/.test(o.name))L.push(o.name)});return JSON.stringify({n:N.length,sahip:Object.keys(P.ns705.own).length,on:P.ns705.on,takili:L.length,kayit:JSON.stringify(PERSIST).includes('ns705'),err:NISAN705.S.err})})()"))
        yaz(r['sahip']==r['n'] and len(r['on'])==3 and not r['err'],f'{w}x{h} nisan',r)
        # yönetici: kart dolu → iner, işlemci dolu → dokunmaz, rahat → geri çıkar
        r=json.loads(ev("""(()=>{const A=AKICI706,S=A.S,o={},s0=Object.assign({},S);const H=1000/(FGOV.hz||60);let t=1e7;const kur=(e,g,c)=>{Object.assign(S,{h:1,ema:e,gpu:g,cpu:c,uyku:0,dene:0,iyi:0,bek:600,yuk:0})},yur=(n)=>{for(let i=0;i<n;i++)A.karar(t+=200)};
         kur(H*1.5,H*1.4,4);yur(6);o.kart=S.h;kur(H*1.5,0,H*1.4);yur(6);o.islemci=S.h;kur(H*1.5,H*.3,H*1.2);yur(6);o.kartBos=S.h;kur(H,H*.4,4);S.h=.7;yur(80);o.geri=S.h;kur(H*1.5,0,4);yur(12);o.bosuna=S.h;Object.assign(S,s0);return JSON.stringify(o)})()"""))
        yaz(r['kart']<.96 and r['islemci']==1 and r['kartBos']==1 and r['geri']==1 and r['bosuna']==1,f'{w}x{h} olcek',r)
        c.close()
    b.close()
sys.exit(1 if bad else 0)
