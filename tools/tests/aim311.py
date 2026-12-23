#!/usr/bin/env python3
"""Native two-touch Chromium test for anchored skill aiming (not physical hardware)."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
import math
import os
import threading

root = Path(__file__).resolve().parents[2]
html = (root / "index.html").read_text()
end = html.rfind("})();")
assert end > 0
html = html[:end] + "window.__aimQA=s=>eval(s);" + html[end:]


class Local(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except (BrokenPipeError, ConnectionResetError):
            pass


with ThreadingHTTPServer(("127.0.0.1", 0), partial(Local, directory=root)) as server:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    origin = f"http://127.0.0.1:{server.server_port}/"
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM"),
            args=["--no-sandbox", "--no-zygote", "--disable-dev-shm-usage", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        width, height = (int(x) for x in os.getenv("KM_SIZE", "851,393").split(","))
        c = browser.new_context(viewport={"width": width, "height": height}, has_touch=True,
                                is_mobile=True, service_workers="block")
        def local(r):
            url = r.request.url
            if url.startswith(origin) and ("/assets/" not in url or "/assets/hero/avci.glb" in url):
                return r.continue_()
            return r.abort()
        c.route("**/*", local)
        c.route_web_socket("**/*", lambda sock: sock.close())
        pg = c.new_page()
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.route(origin+"?lang=tr", lambda r: r.fulfill(body=html, content_type="text/html; charset=utf-8"))
        pg.add_init_script("""
            const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
            localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));localStorage.setItem('km_s1_seen','1');
            localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
            Element.prototype.requestFullscreen=()=>Promise.reject('test');
        """)
        pg.add_init_script("""window.qaTouch=[];
            for(const k of ['pointerdown','pointermove','pointerup','pointercancel','gotpointercapture','lostpointercapture'])
            addEventListener(k,e=>qaTouch.push([k,e.pointerId,e.target.id,e.clientX,e.clientY]),true);
        """)
        pg.goto(origin+"?lang=tr",wait_until="domcontentloaded",timeout=80000)
        def ev(s): return pg.evaluate("s=>__aimQA(s)",s)
        ev("renderer.compile=()=>{};SET.k21cin=false;true")
        pg.locator("#bNew").click()
        pg.locator("#cName").fill("Aim QA")
        pg.locator('#createO [data-cls="avci"]').click()
        pg.locator("#cGo").click()
        pg.locator("#shipIntro176 .shipSkip176").click()
        pg.wait_for_function("()=>__aimQA('!!P.rig.kg170&&MODE===\"play\"')",polling=100,timeout=90000)
        # Use a deterministic arena fixture after the real player/HUD are loaded.
        # Reported movements/casts below are still the native entry points.
        ev("""
            Z.kind='dungeon';PANEL=null;P.load[1]='a_yagmur';P.mp=500;P.busy=0;
            P.roll=0;P.whirl=P.dashS=P.leap=null;P.pend=null;
            updateCamera(.2,true);camera.updateMatrixWorld(true);hud(.1);odak127();true
        """)
        cdp=c.new_cdp_session(pg)
        def point(i,x,y): return {"id":i,"x":x,"y":y}
        def gesture(kind,*points):
            cdp.send("Input.dispatchTouchEvent",{"type":kind,"touchPoints":list(points)})
        def center(sel):
            r=pg.locator(sel).bounding_box()
            assert r and r["width"] and r["height"],(sel,r)
            return (round(r["x"]+r["width"]/2),round(r["y"]+r["height"]/2))
        x,y=center("#s0")
        left=point(1,round(width*.16),round(height*.66))
        start_stamp=ev("P.actStamp||0")
        gesture("touchStart",left)
        gesture("touchMove",point(1,left["x"]+25,left["y"]))
        left["x"]+=25
        gesture("touchStart",left,point(2,x,y))
        pg.wait_for_timeout(170)  # Historical hold threshold was 70/110 ms.
        assert ev("AIMO.i===0&&!!INP.joy&&((P.actStamp||0)==="+str(start_stamp)+")")
        gesture("touchMove",left,point(2,x-77,y-48))

        try:
            pg.wait_for_function("()=>__aimQA('AIMO.on')",polling=75,timeout=4200)
        except Exception:
            print("Native events",pg.evaluate("qaTouch"),flush=True)
            raise
        check=ev("""({grab:AIMO.i,on:AIMO.on,joy:INP.joy?.id,joyX:INP.joy?.vx,aim:AIMO.grab.aim,
            cast:P.actStamp||0,stick:!!AIMO.stick&&!AIMO.stick.hidden,guide:!!AIMO.mesh?.parent,world:RIM170?.avci>0})""")
        assert check["on"] and check["stick"] and not check["guide"] and check["joy"] is not None and check["joyX"]>.2 and check["cast"]==start_stamp, check
        if os.getenv("AIM_SCREENSHOT"):
            ev("renderer.render(scene,camera);true")
            pg.screenshot(path=os.environ["AIM_SCREENSHOT"])
        moved=ev("(()=>{const x=P.x,z=P.z;updatePlayer(.02);return Math.hypot(P.x-x,P.z-z)})()")
        assert moved>.001,moved
        direction=ev("""(()=>{
            const q=AIMO.grab,rect=AIMO.stick.getBoundingClientRect();
            return {diameter:rect.width,centerX:rect.left+rect.width/2,centerY:rect.top+rect.height/2,
                    pad:q.padR,knob:Math.hypot(q.dx,q.dy)};
        })()""")
        assert abs(direction["centerX"]-x)<2 and abs(direction["centerY"]-y)<2,direction
        assert abs(direction["diameter"]-direction["pad"]*2)<=3 and direction["knob"]<=direction["pad"]+.001,direction
        dx,dz=check["aim"]["dx"],check["aim"]["dz"]
        assert dx<-.2 and abs(dz)>.2,check
        # Ending the gesture commits precisely one skill on the measured vector.
        gesture("touchEnd")
        pg.wait_for_function("()=>__aimQA('AIMO.i===-1')",polling=75,timeout=4000)
        result=ev("""(()=>{
            for(let f=0;f<24;f++){const dt=1/60;T+=dt;last+=1000*dt;updatePlayer(dt);updateTimers(dt);updatePlayerVisual(dt);}
            const a=PROJ.find(o=>o.own==='p'&&o.kind.startsWith('arrow'));
            return {stamp:P.actStamp,aimStamp:P.skillAimStamp311,face:P.face,id:AIMO.i,on:AIMO.on,
                held:INP.hold.some(Boolean),arrow:a?[a.vx,a.vz]:null};
        })()""")
        assert result["stamp"]==start_stamp+1 and result["aimStamp"]==result["stamp"],result
        assert result["id"]==-1 and not result["on"] and not result["held"] and result["arrow"],result
        ax,az=result["arrow"]
        assert (ax*dx+az*dz)/math.hypot(ax,az)>.99,result
        print("Chromium",width,height,"real two-touch hold + anchored stick; directional guide absent; arrow follows thumb",flush=True)

        ev("P.busy=0;P.pend=null;P.act=null;P.cds[P.load[0]]=0;true")
        gesture("touchStart",point(2,x,y))
        gesture("touchEnd")
        assert ev("P.actStamp") == start_stamp+2
        assert ev("P.skillAimStamp311!==P.actStamp")
        print("Quick tap casts once without retaining old direction",flush=True)

        ev("P.busy=0;P.pend=null;P.act=null;P.cds[P.load[1]]=0;true")
        ev("P.lvl=Math.max(P.lvl,20);refreshSkillBtns();hud(.1);true")
        slot=f"#s{ev("P.load.indexOf('a_yagmur')")}"
        gx,gy=center(slot)
        loc=pg.evaluate("([x,y])=>document.elementFromPoint(x,y)?.closest('[id]')?.id", [gx,gy])
        if "#"+loc!=slot:
            print("slot boxes",[pg.locator(f'#s{i}').bounding_box() for i in range(5)],"hit",loc,flush=True)
        assert "#"+loc==slot, (gx,gy,loc,slot)
        gesture("touchStart",point(5,gx,gy))
        try:
            pg.wait_for_function("()=>__aimQA('AIMO.grab?.key===\"a_yagmur\"')",polling=75,timeout=4000)
            pad=ev("AIMO.grab.padR")
            adx,ady=round(pad*.53),round(pad*.37)
            gesture("touchMove",point(5,gx-adx,gy-ady))
            pg.wait_for_function("()=>__aimQA('AIMO.grab?.aim?.kind===\"rain\"')",polling=75,timeout=4000)
        except Exception:
            print("Area native events",pg.evaluate("qaTouch"),ev("({slot:P.load,grab:AIMO.grab?.key})"),flush=True)
            raise
        area=ev("AIMO.grab.aim")
        assert ev("AIMO.mesh.parent===Z.group&&AIMO.mesh.userData.ring.visible&&AIMO.mesh.children.length===2")
        assert area["kind"]=="rain" and 2<area["distance"]<12,area
        gesture("touchCancel")
        pg.wait_for_function("()=>__aimQA('AIMO.i===-1')",polling=75,timeout=4000)
        assert ev("!AIMO.on&&AIMO.i===-1&&!AIMO.queue&&P.actStamp")==start_stamp+2
        ev("window.aimRain311=null;const nativeRain311=ARCH.rain;ARCH.rain=(s,t)=>{aimRain311={d:Math.hypot(t.x-P.x,t.z-P.z),targets:t};return nativeRain311(s,t)};true")
        gesture("touchStart",point(6,gx,gy))
        pg.wait_for_function("()=>__aimQA('AIMO.grab?.key===\"a_yagmur\"')",polling=75,timeout=4000)
        gesture("touchMove",point(6,gx-adx,gy-ady))
        pg.wait_for_function("()=>__aimQA('AIMO.grab?.aim?.kind===\"rain\"')",polling=75,timeout=4000)
        gesture("touchEnd")
        pg.wait_for_function("()=>__aimQA('P.actStamp&&!!aimRain311')",polling=75,timeout=4000)
        assert ev("P.actStamp")==start_stamp+3
        assert abs(ev("aimRain311.d")-area["distance"])<.01
        ev("P.busy=0;P.pend=null;P.act=null;true")
        gesture("touchStart",point(7,x,y))
        pg.wait_for_function("()=>__aimQA('AIMO.i===0')",polling=75,timeout=4000)
        pos=ev("({x:AIMO.grab.cancelX,y:AIMO.grab.cancelY})")
        gesture("touchMove",point(7,pos["x"],pos["y"]))
        pg.wait_for_function("()=>__aimQA('AIMO.grab?.cancel')",polling=75,timeout=4000)
        gesture("touchEnd")
        pg.wait_for_function("()=>__aimQA('AIMO.i===-1')",polling=75,timeout=4000)
        assert ev("P.actStamp") == start_stamp+3
        assert ev("AIMO.stick.hidden")
        assert not errors,errors
        print("Area cast matches shown range; touchcancel and cancel target both stayed silent",flush=True)
        # Keep a real touch active across native readiness changes; only the
        # fixture clocks are stepped manually, not the casts or joystick events.
        ev("P.busy=0;P.pend=null;P.act=null;P.cds[P.load[0]]=0;true")
        gesture("touchStart",point(12,x,y))
        pg.wait_for_function("()=>__aimQA('AIMO.i===0')",polling=75,timeout=4000)
        pg.wait_for_timeout(155)
        gesture("touchMove",point(12,x-45,y-24))
        pg.wait_for_timeout(30)
        gesture("touchMove",point(12,x-58,y-29))
        try:
            pg.wait_for_function("()=>__aimQA('AIMO.on&&performance.now()>=AIMO.grab.holdAt')",polling=75,timeout=4000)
        except Exception:
            print("Hold events",pg.evaluate("qaTouch.slice(-20)"),ev("({i:AIMO.i,q:!!AIMO.grab,on:AIMO.on})"),flush=True)
            raise
        ev("AIM311.tick();true")
        assert ev("P.actStamp")==start_stamp+4
        ev("AIM311.tick();true")
        assert ev("P.actStamp")==start_stamp+4
        gesture("touchMove",point(12,x-29,y-64))
        pg.wait_for_function("()=>__aimQA('AIMO.grab&&AIMO.grab.dy<-AIMO.grab.padR*.8')",polling=75,timeout=4000)
        new=ev("AIMO.grab.aim")
        pg.wait_for_timeout(48)
        count=ev("""(()=>{
            const stamp=P.actStamp;
            for(let f=0;f<95&&P.actStamp===stamp;f++){
                const dt=1/60;T+=dt;last+=1000*dt;updatePlayer(dt);updateTimers(dt);
            }
            return P.actStamp;
        })()""")
        assert count==start_stamp+5, (count,start_stamp)
        assert ev(f"Math.cos(P.face-Math.atan2({new['dx']},{new['dz']}))")>.999
        gesture("touchEnd")
        pg.wait_for_function("()=>__aimQA('AIMO.i===-1')",polling=75,timeout=4000)
        ev("for(let f=0;f<95;f++){const dt=1/60;T+=dt;last+=1000*dt;updatePlayer(dt);updateTimers(dt);AIM311.tick();}true")
        assert ev("P.actStamp")==start_stamp+5 and ev("!AIMO.queue")
        assert not errors,errors
        print("Held skill fired twice without lift; native lockout respected; direction updated; lift stopped repeats",flush=True)

        # 954: actual touch held longer than repeat threshold but blocked for
        # the entire hold. Release must queue its FINAL direction exactly once.
        ev("modalClose();odak127();P.busy=.15;P.pend=null;P.act=null;P.roll=P.rollCd=0;P.cds[P.load[0]]=0;true")
        before=ev("P.actStamp")
        x,y=center("#s0")
        print("954 pre",ev("({mode:MODE,panel:PANEL,dead:P.dead,focus:OD127.on,boon:BOON_OPEN,dlg:DLG.on,portal:P.tpCast,mount:P.mountCast,tpBack:P.tpBack,aim:AIMO.i,zone:Z.kind,cd:P.cds[P.load[0]]})"),pg.evaluate("([x,y])=>document.elementFromPoint(x,y)?.closest('[id]')?.id",[x,y]),flush=True)
        gesture("touchStart",point(21,x,y))
        try:pg.wait_for_function("()=>__aimQA('AIMO.i===0')",polling=75,timeout=5000)
        except Exception:
            print("954 touch failure",pg.evaluate("qaTouch.slice(-15)"),ev("({mode:MODE,panel:PANEL,focus:OD127.on,dlg:DLG.on,boon:BOON_OPEN,dead:P.dead,aim:AIMO.i})"),flush=True);raise
        pg.wait_for_timeout(135)
        ev("AIM311.tick();true")
        assert ev("!AIMO.grab.attempted&&!AIMO.grab.repeating") and ev("P.actStamp")==before
        gesture("touchMove",point(21,x-40,y-35))
        pg.wait_for_function("()=>__aimQA('AIMO.grab?.aim')",polling=75,timeout=5000)
        gesture("touchMove",point(21,x-25,y-60))
        pg.wait_for_function("()=>__aimQA('AIMO.grab?.dy<-AIMO.grab.padR*.8')",polling=75,timeout=5000)
        latest=ev("AIMO.grab.aim")
        gesture("touchEnd")
        assert ev("!!AIMO.queue&&document.querySelector('#s0').classList.contains('aimWait954')") and ev("P.actStamp")==before
        assert pg.locator("#s0").evaluate("b=>getComputedStyle(b).outlineStyle==='dotted'&&getComputedStyle(b).outlineOffset==='2px'")
        result=ev("""(()=>{const start=P.actStamp;for(let f=0;f<40&&P.actStamp===start;f++){const dt=1/60;T+=dt;last+=1000*dt;updatePlayer(dt);updateTimers(dt);AIM311.tick();}
            return {stamp:P.actStamp,face:P.face,aimStamp:P.skillAimStamp311,queue:!!AIMO.queue,mark:document.querySelector('#s0').classList.contains('aimWait954'),held:INP.hold.some(Boolean)};})()""")
        assert result["stamp"]==before+1 and result["aimStamp"]==result["stamp"] and not result["queue"] and not result["mark"] and not result["held"],result
        assert math.cos(result["face"]-math.atan2(latest["dx"],latest["dz"]))>.999,result
        ev("for(let f=0;f<80;f++){const dt=1/60;T+=dt;last+=1000*dt;updatePlayer(dt);updateTimers(dt);AIM311.tick();}true")
        assert ev("P.actStamp")==before+1

        # Real touch dodge supersedes a pending skill before its lockout ends.
        ev("P.busy=.2;P.pend=null;P.act=null;P.roll=P.rollCd=0;P.cds[P.load[0]]=0;true")
        gesture("touchStart",point(22,x,y));gesture("touchEnd")
        assert ev("!!AIMO.queue")
        rx,ry=center("#sR")
        gesture("touchStart",point(23,rx,ry));gesture("touchEnd")
        assert ev("!AIMO.queue&&!document.querySelector('#s0').classList.contains('aimWait954')")
        ev("P.busy=0;P.roll=0;AIM311.tick();true")
        assert ev("P.actStamp")==before+1

        # Opening a real native panel cannot later release an old attack.
        ev("P.busy=.2;P.roll=0;P.pend=null;P.act=null;P.cds[P.load[0]]=0;true")
        gesture("touchStart",point(24,x,y));gesture("touchEnd")
        assert ev("!!AIMO.queue")
        ev("openPanel('inv');AIM311.tick();closePanel();P.busy=0;AIM311.tick();true")
        assert ev("!AIMO.queue") and ev("P.actStamp")==before+1
        assert not errors,errors
        print("954 native held recovery release: one exact final-direction cast; dodge and inventory cancel pending; no stale repeat",flush=True)
        browser.close()
