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
            args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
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
        pg.goto(origin+"?lang=tr",wait_until="domcontentloaded",timeout=25000)
        def ev(s): return pg.evaluate("s=>__aimQA(s)",s)
        ev("renderer.compile=()=>{};SET.k21cin=false;true")
        pg.locator("#bNew").click()
        pg.locator("#cName").fill("Aim QA")
        pg.locator('#createO [data-cls="avci"]').click()
        pg.locator("#cGo").click()
        pg.locator("#shipIntro176 .shipSkip176").click()
        pg.wait_for_function("()=>__aimQA('!!P.rig.kg170&&MODE===\"play\"')",polling=100,timeout=20000)
        # Use a deterministic arena fixture after the real player/HUD are loaded.
        # Reported movements/casts below are still the native entry points.
        ev("""
            Z.kind='dungeon';PANEL=null;P.load[1]='a_yagmur';P.mp=500;P.busy=0;
            P.roll=0;P.whirl=P.dashS=P.leap=null;P.pend=null;
            updateCamera(.2,true);camera.updateMatrixWorld(true);hud(.1);true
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
            cast:P.actStamp||0,visible:AIMO.mesh?.parent===Z.group,world:RIM170?.avci>0})""")
        assert check["on"] and check["visible"] and check["joy"] is not None and check["joyX"]>.2 and check["cast"]==start_stamp, check
        if os.getenv("AIM_SCREENSHOT"):
            ev("renderer.render(scene,camera);true")
            pg.screenshot(path=os.environ["AIM_SCREENSHOT"])
        moved=ev("(()=>{const x=P.x,z=P.z;updatePlayer(.02);return Math.hypot(P.x-x,P.z-z)})()")
        assert moved>.001,moved
        direction=ev("""(()=>{
            const q=AIMO.grab,g=AIMO.mesh,stick=AIMO.stick,k=g.userData.line;
            g.updateMatrixWorld(true);
            const tip=k.localToWorld(new THREE.Vector3(0,1,0)),rect=stick.getBoundingClientRect();
            const offX=tip.x-g.position.x,offZ=tip.z-g.position.z;
            return {along:(offX*q.aim.dx+offZ*q.aim.dz)/Math.hypot(offX,offZ),diameter:rect.width,
                    centerX:rect.left+rect.width/2,centerY:rect.top+rect.height/2,pad:q.padR,knob:Math.hypot(q.dx,q.dy)};
        })()""")
        assert direction["along"]>.999 and abs(direction["centerX"]-x)<2 and abs(direction["centerY"]-y)<2,direction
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
        print("Chromium",width,height,"real two-touch hold + anchored stick; visible shaft and arrow match",flush=True)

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
            gesture("touchMove",point(5,gx-27,gy-19))
            pg.wait_for_function("()=>__aimQA('AIMO.grab?.aim?.kind===\"rain\"')",polling=75,timeout=4000)
        except Exception:
            print("Area native events",pg.evaluate("qaTouch"),ev("({slot:P.load,grab:AIMO.grab?.key})"),flush=True)
            raise
        area=ev("AIMO.grab.aim")
        assert area["kind"]=="rain" and 2<area["distance"]<12,area
        gesture("touchCancel")
        pg.wait_for_function("()=>__aimQA('AIMO.i===-1')",polling=75,timeout=4000)
        assert ev("!AIMO.on&&AIMO.i===-1&&!AIMO.queue&&P.actStamp")==start_stamp+2
        ev("window.aimRain311=null;const nativeRain311=ARCH.rain;ARCH.rain=(s,t)=>{aimRain311={d:Math.hypot(t.x-P.x,t.z-P.z),targets:t};return nativeRain311(s,t)};true")
        gesture("touchStart",point(6,gx,gy))
        pg.wait_for_function("()=>__aimQA('AIMO.grab?.key===\"a_yagmur\"')",polling=75,timeout=4000)
        gesture("touchMove",point(6,gx-27,gy-19))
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
        browser.close()
