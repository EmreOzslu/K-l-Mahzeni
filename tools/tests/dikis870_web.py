#!/usr/bin/env python3
"""870 · Dikişli Beceri: gerçek oyunda görüntü ve dokunma. Kullanım: dikis870_web.py index.html çıktı --sahne=ocak|dovus|hizd [--sinif=cadi|sovalye] [--en] [--masa] [--log]
Tarayıcı kurulumu, sanal saat ve kare yardımcıları sabah830_web.py'den gelir; burada yalnız sahneler var."""
import os,sys
SAHNELER=r'''
MAL="P.gold=9e4;P.mats.demir=99;P.mats.ruh=40;P.mats.kor=9;1"
def gez(sec,ad=None):
    r=pg.evaluate("s=>{const e=document.querySelector(s);if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);return[x,y,!!h&&(h===e||e.contains(h)),h&&h.className]}",sec)
    ok('basılabilir '+sec,bool(r and r[2]),str(r))
    if r: (pg.mouse.click if '--masa' in sys.argv else pg.touchscreen.tap)(r[0],r[1]);pg.wait_for_timeout(260)
if SAHNE=='ocak':
    pg.wait_for_timeout(3000);ev('render=()=>{};1');ev(MAL);ev("document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor,#boonO').forEach(x=>x.remove());openNpc('smith');1");pg.wait_for_timeout(700)
    yolla('1demirci',ham());gez('[data-dkac]');yolla('2bos',ham())
    A,B={'cadi':('c_atestopu','c_buzhalka'),'sovalye':('s_ezici','s_alev')}[CLS]
    gez(f'[data-dkb="{A}"]');gez(f'[data-dkb="{B}"]');yolla('3secili',ham());ad1=ev(f"SKILLS['dk_{A}__{B}'].n")
    gez('[data-dkd]');ok('sıra değişti',ev("OCAK871.S.a")==B);gez('[data-dkd]')
    r=fn("const p=document.querySelector('#pBody').getBoundingClientRect(),o=[];for(const e of document.querySelectorAll('.dk870 button')){if(e.disabled)continue;const r=e.getBoundingClientRect();if(r.width<38||r.height<38)o.push('küçük '+e.className+' '+(r.width|0)+'x'+(r.height|0));if(r.right>p.right+1||r.left<p.left-1)o.push('taşma '+e.className);}for(const e of document.querySelectorAll('.dk870 b,.dk870 small,.dk870 p')){if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')o.push('kesik '+e.textContent.slice(0,24));const f=parseFloat(getComputedStyle(e).fontSize);if(f<11)o.push('ufak yazı '+f);}return[...new Set(o)]");ok('panel ölçüleri',not r,str(r))
    alt=fn("const L=P.gold;return L");gez('[data-dkk]');pg.wait_for_timeout(300);yolla('4dikilirken',ham());pg.wait_for_timeout(900);yolla('5dikildi',ham())
    ok('dikildi ve yuvaya geçti',fn(f"return P.dikis870.length===1&&P.load.includes('dk_{A}__{B}')&&P.gold<{alt}"),ad1)
    ok('kayıtta',fn("save();const d=JSON.parse(localStorage.getItem(SAVEK));return d.dikis870.length===1&&d.load.includes(P.load.find(k=>k&&k.startsWith('dk_')))"))
    ev("closePanel();1");pg.wait_for_timeout(500);yolla('6hud',ham());ev("openPanel('skills');1");pg.wait_for_timeout(600);yolla('7beceriler',ham())
    ev("document.querySelectorAll('#panel details').forEach(d=>d.open=true);document.querySelector('#panel .sup5')?.scrollIntoView();1");pg.wait_for_timeout(400);yolla('8taslar',ham())
    ok('taş satırı kaynaklarda',fn("return !document.querySelector('[data-sock^=\"dk_\"]')&&!document.querySelector('[data-rune^=\"dk_\"]')&&!!document.querySelector('[data-sock]')"))
    ev("closePanel();openX('dikis870');1");pg.wait_for_timeout(500);gez('.dkS');gez('.dkS');ok('söküldü',fn("return P.dikis870.length===0&&!P.load.some(k=>k&&k.startsWith('dk_'))&&P.load.length===5"))
if SAHNE=='dovus':
    kat_git(katlar[0]);C={'cadi':[('c_atestopu','c_buzhalka'),('c_buzhalka','c_atestopu'),('c_zincir','c_goktasi'),('c_ejder','c_kar')],'sovalye':[('s_ezici','s_alev'),('s_hamle','s_gok'),('s_kasirga','s_deprem'),('s_kilic','s_zincir')]}[CLS]
    # Yavaş koşucuda yazılım çizici bağlamı kaybedebilir ya da yükleme kartı geç kapanabilir; oyun o sırada bilerek donar.
    HAL=lambda:fn("const c=document.querySelector('#kmWellLoad297');return[!!(c&&!c.hidden&&c.getClientRects().length),!!GFX69.lost,renderer.getContext().isContextLost(),MODE,document.hidden,PANEL,typeof landscapeBlock87==='function'&&landscapeBlock87(),+(P.cds[P.load[1]]||0).toFixed(2)]")
    def acik():
        for _ in range(60):
            h=HAL()
            if not(h[0] or h[1] or h[2]): return
            print('BEKLE İZ',h,flush=True);ev('window.__dur=0;requestAnimationFrame(loop);1');pg.wait_for_timeout(1000);dondur()
    for n,(a,z) in enumerate(C):
        acik()
        r=fn(f"const k=DIKIS870.ac('{a}','{z}',P.cls);P.dikis870=[['{a}','{z}']];P.skLock=1;P.load=[CLASSES[P.cls].load[0],k,null,null,null];DIKIS870.benim();bos();genis();__tohum(4242);tam();git(orta[0],orta[1]);P.face=Math.PI/2;adim(40,()=>temiz());const M=[...new Set(ACTS[Z.act].mobs)].slice(0,4);[[3.4,.2],[4.4,1.6],[4.6,-1.5],[6.2,.3],[5.8,2.4],[2.4,-1.9]].forEach((q,i)=>dogur(M[i%M.length],q[0],q[1],{{don:1,can:9}}));adim(6,()=>{{temiz();tut();}});tam();P.face=Math.PI/2;const r=useSkill(1);return[r,SKILLS[k].n]")
        ok('atıldı',r[0],r[1]);G=[];t0=fn('return T')
        for i in range(9): ev("adim(%d,()=>{temiz();tut();});1"%(3 if i<6 else 5));G.append((f'{r[1]} {i}',kare()))
        levha(f'{n}',G,gen=560)
        h=HAL();dT=fn('return T')-t0;ok('sahne akıyor',dT>.6 and not(h[0] or h[1] or h[2]),f'{dT:.2f} sn '+str(h))
        if dT<=.6: print('✘ DONMA İZ',fn("return[__vt,FGOV.next,FGOV.vr,FGOV.grace,HZ64&&HZ64.vs,HZ64&&HZ64.last,wake10.native,typeof last==='number'?last:0,typeof HS==='number'?HS:0,P.x,P.z,camera.position.x,camera.position.y,Z.kind,Z.floor,Z.group&&Z.group.visible,!!K21.desc,!!document.querySelector('#kmWellLoad297:not([hidden])')]"),flush=True)
        print('İZ',fn("return[DIKIS870.S.oz,DIKIS870.S.err,DIL773.S.zirve]"),flush=True)
if SAHNE=='hizd':
    kat_git(katlar[0]);a,z=('c_atestopu','c_buzhalka') if CLS=='cadi' else ('s_ezici','s_alev')
    for ad,ld in (('kaynak',f"'{a}'"),('dikis',f"DIKIS870.ac('{a}','{z}',P.cls)"),('kaynak2',f"'{a}'"),('dikis2',f"DIKIS870.ac('{a}','{z}',P.cls)")):
        r=fn(f"P.dikis870=[['{a}','{z}']];DIKIS870.benim();P.skLock=1;P.load=[CLASSES[P.cls].load[0],{ld},null,null,null];bos();genis();__tohum(4242);tam();git(orta[0],orta[1]);adim(30,()=>temiz());const M=[...new Set(ACTS[Z.act].mobs)].slice(0,5);for(let i=0;i<16;i++){{const a=i*.7,d=3+(i%5)*.8;dogur(M[i%M.length],Math.sin(a)*d,Math.cos(a)*d,{{don:1,can:900}});}}adim(10,()=>temiz());const J=[],D=[];for(let i=0;i<60;i++){{temiz();tut();P.hp=ST.maxHp;P.mp=ST.maxMp;if(i%12===0){{P.cds={{}};P.busy=0;P.pend=null;useSkill(1);}}const t0=performance.now0();adim(1);J.push(performance.now0()-t0);if(i%4===0){{render();D.push(renderer.info.render.calls);}}}}const o=(a,q)=>+a.slice().sort((x,y)=>x-y)[Math.floor(a.length*q)].toFixed(2);return{{js:[o(J,.5),o(J,.9)],cagri:[o(D,.5),Math.max(...D)]}}")
        print('HIZ',CLS,ad,json.dumps(r),flush=True)
'''
D=os.path.dirname(os.path.abspath(__file__));s=open(os.path.join(D,'sabah830_web.py')).read();i=s.index("    exec(compile(open(");j=s.index('\n',i)
s=s[:i]+"    exec(SAHNELER)"+s[j:];
# Sahte saat kurulmadan önce istenen gerçek bir kare yavaş makinede geç gelip oyunun kare sayacını sahte saatin ilerisine atıyordu; sayaç o ana dek her kareyi atlıyor, sahne donuyordu.
K0="window.__dur?(window.__cb.push(c),0):r(c)";assert s.count(K0)==1;s=s.replace(K0,"window.__dur?(window.__cb.push(c),0):r(t=>window.__dur?void window.__cb.push(c):c(t))")
s=s.replace("print('sabah830:'","print('dikis870:'").replace('&s830=0','&c870=0')
if '--en' in sys.argv: s=s.replace("lang=tr","lang=en").replace("lang:'tr'","lang:'en'")
exec(compile(s,os.path.join(D,'dikis870_web.py'),'exec'))
