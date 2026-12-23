#!/usr/bin/env python3
"""C2: record/replay fixed-step synthetic local game sessions (NOT live player capture)."""
import argparse
import functools
import hashlib
import http.server
import json
import os
from pathlib import Path
import re
import threading
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
VERSION = 1
CLOCKED_VERSION = 2
STARTUP_EPOCH = 1760000000000
LIMIT = 524288
HEX = re.compile(r"^[a-f0-9]{64}$")
STATUS = {"OK", "QA_ENEMY_LIMIT", "ENGINE_EXCEPTION"}
ACTIONS = [
    {"op":"move","dir":"north","frames":12},
    {"op":"step","frames":18},
    {"op":"skill","slot":0},
    {"op":"step","frames":30},
    {"op":"move","dir":"east","frames":12},
    {"op":"skill","slot":1},
    {"op":"step","frames":48},
]
START = r"""
localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
const raf=requestAnimationFrame.bind(window);
window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
let q=1,clock=100000;window.c2RngCount=0;
window.c2Reset=n=>{q=n>>>0;window.c2RngCount=0};
window.c2Clock=n=>{clock=n};window.c2Time=()=>clock;
Math.random=()=>{window.c2RngCount++;q=(Math.imul(q,1664525)+1013904223)>>>0;return q/4294967296};
window.c2Freeze=()=>{Date.now=()=>1760000000000+Math.round(clock);performance.now=()=>clock};
Element.prototype.requestFullscreen=()=>Promise.reject('fixture');
"""
SETUP = """
SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;
intro27Start=d=>{d?.();return true};
renderer.compile=()=>{};render=()=>{};
c2Reset(%d);
startGame(newPlayer(%s,'Local C2 fixture',0),true);1
"""
FLOOR = """
document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());
P.reh96=1;P.ifr=999;updatePlayer(.016);hud(.016);SET.k21cin=false;K21.go=1;
HAZIR297.kur(null);c2Reset(%d);enterFloor(1,%d);1
"""
PREP = """
document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());
P.reh96=1;P.ifr=0;P.dead=0;P.busy=0;P.roll=0;P.hp=80;P.mp=ST.maxMp;P.es=ST.maxEs;
INP.keys={};INP.hold.fill(false);INP.mDown=false;INP.rDown=false;INP.joy=null;INP.pad=null;
T=0;HS=0;SLOW=0;c2Freeze();c2Reset(%d);
1
"""

def require(ok, label):
    if not ok:
        raise ValueError(label)

def integer(x, lo, hi):
    return type(x) is int and lo <= x <= hi

def keys(obj, expected):
    return isinstance(obj, dict) and set(obj) == set(expected.split())

def validate(trace, expect=True):
    require(isinstance(trace,dict) and type(trace.get("schema")) is int and trace["schema"] in (VERSION,CLOCKED_VERSION), "schema")
    clocked=trace["schema"]==CLOCKED_VERSION
    require(keys(trace, "schema build seed hero floor actions checkpoints"+(" startup_epoch_ms" if clocked else "")), "trace shape")
    if clocked:require(type(trace["startup_epoch_ms"]) is int and trace["startup_epoch_ms"]==STARTUP_EPOCH,"startup epoch")
    require(isinstance(trace["build"], str) and HEX.fullmatch(trace["build"]), "build digest")
    require(integer(trace["seed"], 0, 2**32-1), "seed")
    require(isinstance(trace["hero"],str) and trace["hero"] in (("cadi",) if clocked else ("sovalye",)), "hero")
    require(integer(trace["floor"],1,1), "floor")
    actions=trace["actions"]
    require(isinstance(actions,list) and 1 <= len(actions) <= 64, "action count")
    frames=0
    for a in actions:
        require(isinstance(a,dict), "action type")
        op=a.get("op")
        if op in ("step","move"):
            require(keys(a,"op frames" if op=="step" else "op frames dir"),"step shape")
            require(integer(a["frames"],1,120),"frame count")
            frames+=a["frames"]
            if op=="move": require(a["dir"] in ("north","south","west","east"),"direction")
        elif op=="skill":
            require(keys(a,"op slot") and integer(a["slot"],0,4),"skill slot")
        elif op=="check-enemies":
            require(keys(a,"op max") and integer(a["max"],0,256),"check shape")
        else: raise ValueError("unknown action")
    require(frames<=1200,"total frame count")
    cps=trace["checkpoints"]
    positions=[(-1,0)]
    frame=0
    for i,a in enumerate(actions):
        if a["op"] in ("step","move"):
            for _ in range(a["frames"]):
                frame+=1;positions.append((i,frame))
        else:positions.append((i,frame))
    require(isinstance(cps,list) and (1 <= len(cps) <= len(positions) if expect else cps==[]),"checkpoint count")
    for i,c in enumerate(cps):
        require(keys(c,"action frame status digest rng"),"checkpoint shape")
        require(isinstance(c["status"],str) and c["status"] in STATUS,"checkpoint status")
        require(type(c["action"]) is int and c["action"]==positions[i][0],"checkpoint ordering")
        require(integer(c["frame"],0,1200) and c["frame"]==positions[i][1],"checkpoint frame")
        require(integer(c["rng"],0,10**8),"checkpoint rng")
        require(isinstance(c["digest"],str) and HEX.fullmatch(c["digest"]),"checkpoint digest")
        require(c["status"]=="OK" or i==len(cps)-1,"terminal checkpoint")
    if expect:
        require(cps[0]["status"]=="OK" and (len(cps)==len(positions) or cps[-1]["status"]!="OK"),"incomplete trace")
    return trace

def canonical(value):
    return json.dumps(value,sort_keys=True,separators=(",",":"),ensure_ascii=True,allow_nan=False).encode()

def checkpoints(values):
    return [{k:v[k] for k in ("action","frame","status")} | {
        "rng": v["state"]["rng"],"digest": hashlib.sha256(canonical(v["state"])).hexdigest()
    } for v in values]

def first_divergence(expected,actual):
    for i in range(max(len(expected),len(actual))):
        e=expected[i] if i<len(expected) else None
        a=actual[i] if i<len(actual) else None
        if e!=a:
            where=e if e is not None else a
            return {"checkpoint":i,"action":where["action"],"frame":where["frame"],"expected":e,"actual":a}
    return None

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass

DECOR_PREP = r"""
const brief=()=>JSON.stringify({P:PERSIST.map(k=>P[k]),hero:[P.x,P.z,P.hp,P.mp,P.es,P.dead],enemy:Z.enemies.map(e=>[e.x,e.z,e.hp,e.dead,e.atk]),ground:Z.ground.map(o=>[o.kind,o.n,o.ck,o.mk,o.it?.id]),time:[T,HS,SLOW]});
const before=brief(),q0=typeof __km702==='function'?__km702():null;
c2Freeze();
const job=XTICK.find(f=>String(f).includes('D.is.t.next()'));
for(let i=0;i<8&&typeof __km702==='function'&&__km702().is;i++){if(!job)throw Error('702 tick unavailable');job();}
const q1=typeof __km702==='function'?__km702():null;
if(q1&&(q1.is||q1.hata))throw Error('702 work remains or failed');
if(before!==brief())throw Error('decor preparation changed gameplay');
"""
def run(browser, root, trace, delay=0):
    validate(trace,expect=bool(trace["checkpoints"]))
    with http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=root)) as srv:
        threading.Thread(target=srv.serve_forever,daemon=True).start()
        origin=f"http://127.0.0.1:{srv.server_port}/"
        ctx=browser.new_context(viewport={"width":640,"height":360},device_scale_factor=1,service_workers="block")
        try:
            ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
            ctx.route_web_socket("**/*",lambda _:None)
            pg=ctx.new_page(); pg.set_default_timeout(90000)
            errors=[];pg.on("pageerror",lambda _:errors.append("PAGE_ERROR"))
            clocked=trace["schema"]==CLOCKED_VERSION
            pg.add_init_script(f"Date.now=()=>{trace['startup_epoch_ms']};\n"+START if clocked else START)
            pg.goto(origin+"index.html",wait_until="domcontentloaded",timeout=180000)
            pg.wait_for_function("()=>typeof __ev==='function'")
            ev=lambda s:pg.evaluate("s=>__ev(s)",s)
            seed=trace["seed"]
            ev(SETUP % (seed,json.dumps(trace["hero"])));print("local synthetic hero",flush=True)
            pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")")
            pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")")
            ev(FLOOR % ((seed+1)&0xffffffff,seed));print("local seeded floor",flush=True)
            pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===1\")")
            pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}")
            if delay:pg.wait_for_timeout(delay)
            js=(HERE/"v10_c2_replay.cjs").read_text()
            if clocked:
                out=ev("(function(){"+DECOR_PREP+";"+PREP % ((seed+2)&0xffffffff)+";"+js+";return {states:replayC2("+json.dumps(trace["actions"])+",true),q0,q1};})()")
                print("decor preparation",out["q0"],out["q1"],flush=True)
                result=out["states"]
            else:
                result=ev("(function(){"+PREP % ((seed+2)&0xffffffff)+";"+js+";return replayC2("+json.dumps(trace["actions"])+");})()")
            require(not errors,"unexpected browser page error")
            return checkpoints(result)
        finally:
            ctx.close()
            srv.shutdown()

def build_digest(root):
    return hashlib.sha256((root/"index.html").read_bytes()).hexdigest()

def fixture(root,seed=85401,hero="sovalye",fault=False,clocked=False):
    actions=[dict(a) for a in ACTIONS]
    if fault: actions.insert(4,{"op":"check-enemies","max":0})
    t={"schema":CLOCKED_VERSION if clocked else VERSION,"build":build_digest(root),"seed":seed,"hero":hero,"floor":1,"actions":actions,"checkpoints":[]}
    if clocked:t["startup_epoch_ms"]=STARTUP_EPOCH
    return t

def read_trace(path):
    with path.open("rb") as f:
        raw=f.read(LIMIT+1)
    require(len(raw)<=LIMIT,"trace too large")
    def unique(pairs):
        d={}
        for k,v in pairs:
            require(k not in d,"duplicate JSON key");d[k]=v
        return d
    return validate(json.loads(raw,object_pairs_hook=unique))

def host_tests(root):
    t=fixture(root)
    validate(t,False)
    for bad in [{"op":"eval","source":"x"},{"op":"step","frames":True},{"op":"move","frames":121,"dir":"north"},{"op":"skill","slot":9},{"op":"step","frames":1,"name":"x"}]:
        q=dict(t,actions=[bad])
        try:validate(q,False)
        except ValueError:continue
        raise AssertionError("unsafe action accepted")
    for bad in [
        dict(t,seed=-1), dict(t,hero=["cadi"]), dict(t,hero="cadi"), dict(t,seed=True),
        dict(t,actions=[{"op":"step","frames":120}]*11),
        dict(t,actions=[{"op":"step","frames":1}]*65),
        dict(t,checkpoints=[{"action":-1,"frame":0,"status":"OK","digest":"z"*64,"rng":0}])
    ]:
        try:validate(bad,bool(bad["checkpoints"]))
        except ValueError:continue
        raise AssertionError("malformed trace accepted")
    a=[{"action":-1,"frame":0,"status":"OK","digest":"a"*64,"rng":0}]
    b=[dict(a[0],rng=1)]
    assert first_divergence(a,a) is None and first_divergence(a,b)["action"]==-1
    assert first_divergence(a,a+b)["checkpoint"]==1
    clocked=fixture(root,hero="cadi",clocked=True)
    validate(clocked,False)
    for bad in (dict(clocked,startup_epoch_ms=STARTUP_EPOCH+1),dict(clocked,startup_epoch_ms=True),dict(clocked,hero="other"),dict(clocked,hero="sovalye"),dict(clocked,schema=VERSION)):
        try:validate(bad,False)
        except ValueError:continue
        raise AssertionError("malformed clocked trace accepted")
    print("host replay validation PASS",flush=True)

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root",type=Path,default=ROOT)
    ap.add_argument("--record",type=Path)
    ap.add_argument("--replay",type=Path)
    ap.add_argument("--fault",action="store_true",help="intentional QA assertion, not an observed game bug")
    ap.add_argument("--seed",type=int,default=85401)
    ap.add_argument("--hero",choices=["sovalye","cadi"],default="sovalye")
    ap.add_argument("--clocked",action="store_true",help="schema 2 synthetic startup clock, exact native decor preparation and reward checks")
    ap.add_argument("--host-only",action="store_true")
    args=ap.parse_args();root=args.root.resolve()
    if args.clocked and args.hero!="cadi" and not args.replay:ap.error("clocked QA is verified only for cadi; use legacy for sovalye")
    if args.record and args.replay:ap.error("choose record or replay")
    if args.record and args.record.exists():ap.error("record output already exists")
    host_tests(root)
    if args.host_only:return
    trace=read_trace(args.replay) if args.replay else fixture(root,args.seed,args.hero,args.fault,args.clocked)
    require(trace["build"]==build_digest(root),"trace build mismatch")
    validate(trace,expect=bool(trace["checkpoints"]))
    chrome=os.getenv("KM_CHROMIUM") or os.getenv("KM_CHROME") or "/usr/bin/chromium"
    with sync_playwright() as pw,pw.chromium.launch(executable_path=chrome,args=["--no-sandbox","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as b:
        actual=run(b,root,trace)
        if args.replay:
            delta=first_divergence(trace["checkpoints"],actual)
            print(json.dumps({"first_divergence":delta,"terminal":actual[-1]["status"]}))
            if delta or actual[-1]["status"]=="ENGINE_EXCEPTION":raise SystemExit(1)
        else:
            trace["checkpoints"]=actual;validate(trace)
            delays=(3000,1000,6000) if trace["schema"]==CLOCKED_VERSION else (0,)
            delta=None
            for delay in delays:
                again=run(b,root,trace,delay)
                delta=first_divergence(actual,again)
                if delta:break
            print(json.dumps({"first_divergence":delta,"checkpoints":len(actual),"terminal":actual[-1]["status"],"last":actual[-1]}),flush=True)
            if delta:raise SystemExit(1)
            if args.record:
                with args.record.open("x") as f:json.dump(trace,f,indent=2)
            if actual[-1]["status"]!=("QA_ENEMY_LIMIT" if args.fault else "OK"):raise SystemExit(1)
if __name__=="__main__":main()
