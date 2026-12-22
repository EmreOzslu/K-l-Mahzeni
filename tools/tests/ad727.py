"""V9-B29 · fotoğraf modu, koşu kartı ve kayıt. python3 tools/tests/ad727.py [masa]  varsayılan: yatay telefon."""
import os, sys
from ad710_ortak import kos, ROOT
MASA = 'masa' in sys.argv
G = "const wait=ms=>new Promise(r=>setTimeout(r,ms));const bek=async(f,n=150)=>{for(let i=0;i<n;i++){if(f())return true;await wait(100)}return false};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    # telefonda paylaşım penceresi: sahte navigator.share dosyayı yakalar
    await J("window.__p=[];{const c=window.__ciz||render;let kd=0;const _k=FOTO727.kare;render=()=>{const s=new Error().stack;if(s.includes('at kare')||performance.now()-kd>4000){c();kd=performance.now();}};}navigator.canShare=d=>!!(d&&d.files&&d.files.length);navigator.share=async d=>{const b=d.files[0],u=new Uint8Array(await b.arrayBuffer()),i=await createImageBitmap(b);__p.push([b.name,b.type,b.size,u[0],u[1],i.width,i.height])};return 1" if not MASA else "window.__p=[];{const c=window.__ciz||render;let kd=0;const _k=FOTO727.kare;render=()=>{const s=new Error().stack;if(s.includes('at kare')||performance.now()-kd>4000){c();kd=performance.now();}};}return 1")
    await t.fn("P.maxFloor=20;P.ifr=1e6;enterFloor(6,9);return 1"); await J("await bek(()=>Z.floor===6);await wait(500);await bek(()=>{const e=document.getElementById('kmWellLoad297');return !e||e.hidden});await wait(700);return 1"); await t.temiz()
    r = await J("const v=document.querySelector('#hud')||document.querySelector('#plate'),o=v&&getComputedStyle(v).visibility;const a=FOTO727.ac();await wait(500);let t0=0;const s0=()=>t0;XTICK.push(dt=>{t0+=dt});await wait(2600);const c=camera.position.clone();return [a,!!document.getElementById('foto727')&&![...document.querySelectorAll('body *')].some(e=>!e.closest('#foto727')&&e.nodeName!=='CANVAS'&&!e.querySelector('canvas')&&e.getBoundingClientRect().width>8&&getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).position==='fixed'),t0<.01,o,v&&getComputedStyle(v).visibility,[...document.querySelectorAll('#foto727 button')].map(b=>{const r=b.getBoundingClientRect();return [b.textContent,Math.round(r.height),r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight]})]")
    t.ok(r[0] and r[1] and r[2] and r[3] == 'visible' and r[4] == 'hidden', f'mod açıldı, oyun durdu, arayüz gizlendi {r[:5]}')
    t.ok(all(b[2] for b in r[5]) and len(r[5]) == 10, f'on düğme ekrana sığıyor {[b[1] for b in r[5]]}')
    vs = t.pg.viewport_size; cx, cy = vs['width'] // 2, vs['height'] // 3
    y0 = await t.ev('[FOTO727.S.yaw,FOTO727.S.d]'); await t.pg.mouse.move(cx, cy); await t.pg.mouse.down(); await t.pg.mouse.move(cx + 90, cy + 20, steps=4); await t.pg.mouse.up(); await t.pg.mouse.wheel(0, -300); await J("await bek(()=>FOTO727.S.yaw!==0&&FOTO727.S.d<7,80);return 1")
    y1 = await t.ev('[FOTO727.S.yaw,FOTO727.S.d]'); t.ok(abs(y1[0] - y0[0]) > .2 and (y1[1] < y0[1]), f'sürükleyince döner, yaklaşır {y0} {y1}')
    await t.pg.screenshot(path=os.path.join(ROOT, 'qa_out/foto727_mod.png'))
    out = []
    for o, z in (('genis', 'kul'), ('dik', 'murekkep'), ('kare', 'yalin')):
        await t.pg.click(f'[data-f727b="o:{o}"]'); await t.pg.click(f'[data-f727b="f:{z}"]'); await t.pg.click('[data-f727b="c:"]'); await J("await bek(()=>document.getElementById('foto727r'));return 1")
        gri = await J("const i=document.querySelector('#foto727r img');await i.decode();const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.drawImage(i,0,0,64,64);const d=g.getImageData(0,0,64,64).data;let s=0,l=0;for(let k=0;k<d.length;k+=4){s+=Math.abs(d[k]-d[k+2]);l+=d[k]}return [Math.round(s/4096),Math.round(l/4096),FOTO727.S.son]")
        if MASA:
            async with t.pg.expect_download() as d: await t.pg.click('[data-r727=k]')
            dl = await d.value; p = os.path.join(ROOT, 'qa_out/foto727_' + o + '.jpg'); await dl.save_as(p); out.append((o, os.path.getsize(p), gri))
        else: await t.pg.click('[data-r727=k]'); await t.bekle(500); out.append((o, await t.ev('__p[__p.length-1]'), gri))
        await t.pg.click('[data-r727=x]')
    if MASA: t.ok(all(x[1] > 8000 for x in out), f'bilgisayarda indirildi {out}')
    else: t.ok(all(x[1] and x[1][1] == 'image/jpeg' and x[1][3:5] == [255, 216] and x[1][2] > 8000 for x in out) and out[0][1][5] > out[0][1][6] and out[1][1][5] < out[1][1][6] and out[2][1][5] == out[2][1][6], f'telefonda gerçek resim dosyası paylaşıma gitti {[x[1] for x in out]}')
    t.ok(out[1][2][0] <= 2 and all(x[2][1] > 4 for x in out), f'süzgeç resme işledi, resim siyah değil {[x[2][:2] for x in out]}')
    r = await J("document.querySelector('[data-f727b=\"x:\"]').click();await wait(400);const v=document.querySelector('#hud')||document.querySelector('#plate'),t0=T;await wait(900);return [getComputedStyle(v).visibility,BOON_OPEN,T>t0,!document.getElementById('foto727'),renderer.domElement.style.filter]")
    t.ok(r[0] == 'visible' and not r[1] and r[2] and r[3] and not r[4], f'çıkınca oyun ve arayüz geri geldi {r}')
    r = await J("Z.enemies.length=0;const e=spawnEnemy(Z,'zombie',P.x+3,P.z,0,{});killEnemy(e);P.dead=false;P.ifr=0;P.hc=0;P.hp=1;P.lastKiller='Mezar Hayaleti';playerDie();await bek(()=>P.dead&&document.querySelector('[data-b727=kart]')&&getComputedStyle(document.querySelector('#deadO')).display!=='none',80);await wait(1200);const b=document.querySelector('[data-b727=kart]');return [P.dead,!!b,FOTO727.S.kart&&{...FOTO727.S.kart,im:!!FOTO727.S.kart.im}]")
    t.ok(r[0] and r[1] and r[2] and r[2]['tur'] == 'olum' and r[2]['im'] and r[2]['kill'] >= 1, f'ölünce kart hazır {r}')
    await t.ev("document.querySelector('[data-b727=kart]').click(),1"); await J("await bek(()=>document.getElementById('foto727r'));await wait(500);return 1"); await t.pg.screenshot(path=os.path.join(ROOT, 'qa_out/foto727_kart.png'))
    k = await t.ev('FOTO727.S.son'); t.ok(k and k['w'] == 1080 and k['h'] == 1350 and k['boy'] > 30000, f'kart resmi {k}')
kos(f, 'avci', raf=60, **(dict(w=1280, h=720) if MASA else dict(w=844, h=390, mob=True)))
