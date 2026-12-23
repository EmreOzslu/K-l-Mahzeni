#!/usr/bin/env python3
"""C2 native Morwe stale-projectile defect replay; local QA only."""
import argparse, functools, hashlib, http.server, json, os, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
from v10_c2_replay import START, SETUP, canonical, require
OLD_BEFORE=json.loads("{\"floor\":47,\"arena\":\"morwe\",\"heroClass\":\"cadi\",\"heroLevel\":47,\"lord\":{\"hp\":1,\"dead\":false,\"x\":33.5,\"z\":25.5},\"hero\":{\"hp\":644,\"x\":7.5,\"z\":25.5,\"kills\":0},\"projectiles\":[{\"id\":\"enemy1\",\"life\":2,\"x\":37.5,\"z\":29.5,\"owner\":\"e\"},{\"id\":\"enemy2\",\"life\":2,\"x\":29.5,\"z\":21.5,\"owner\":\"e\"},{\"id\":\"hit\",\"life\":2,\"x\":33.5,\"z\":25.5,\"owner\":\"p\"},{\"id\":\"other\",\"life\":2,\"x\":39.5,\"z\":29.5,\"owner\":\"p\"}],\"hitRemoved\":false,\"otherSurvives\":true,\"otherLife\":2,\"otherRemovedFromScene\":false,\"enemyProjectilesRemoved\":false,\"repairCount\":0,\"sameOwner\":true,\"rng\":0}")
OLD_AFTER=json.loads("{\"floor\":47,\"arena\":\"morwe\",\"heroClass\":\"cadi\",\"heroLevel\":47,\"lord\":{\"hp\":0,\"dead\":true,\"x\":33.5,\"z\":25.5},\"hero\":{\"hp\":644,\"x\":7.5,\"z\":25.5,\"kills\":1},\"projectiles\":[{\"id\":\"hit\",\"life\":1.966666667,\"x\":33.5,\"z\":25.5,\"owner\":\"p\"},{\"id\":\"other\",\"life\":1.966666667,\"x\":39.5,\"z\":29.5,\"owner\":\"p\"}],\"hitRemoved\":false,\"otherSurvives\":true,\"otherLife\":1.966666667,\"otherRemovedFromScene\":false,\"enemyProjectilesRemoved\":true,\"repairCount\":0,\"sameOwner\":true,\"rng\":735}")
CLEAN="document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());\ntry{modalClose()}catch(_){};try{if(IN27.on)end27()}catch(_){};"
FLOOR=CLEAN+"P.reh96=1;P.ifr=999;updatePlayer(.016);hud(.016);SET.k21cin=false;K21.go=1;\nP.lvl=47;P.maxFloor=47;calcStats();HAZIR297.kur(null);c2Reset(105347);enterFloor(47,105347);1"
BATTLE="if(!Z.lord.e)lordSpawn(Z);\nconst e=Z.lord.e;\nif(!e||!e.lord||e.sir714!=='morwe')throw Error('fixture lord unavailable');\nif(PROJ.length)throw Error('unexpected preexisting projectiles');\ne.hp=1;e.shieldT=0;P.hp=ST.maxHp;\nconst hero=P,zone=Z,p0=ONAR685.n.mermi||0,k0=P.kills||0;\nconst skill=skillInst('c_kivilcim');\nif(!skill?.pk)throw Error('native skill unavailable');\nconst seed=q=>spawnProj(Object.assign({kind:'bolt',x:e.x,z:e.z,y:1,ang:0,spd:0,life:2,own:'p',s:skill,r:.24,pierce:0,bounce:0},q));\nconst ep1=seed({own:'e',src:e,dmg:e.dmg,el:'fire',x:e.x+4,z:e.z+4});\nconst ep2=seed({own:'e',src:e,dmg:e.dmg,el:'fire',x:e.x-4,z:e.z-4});\nconst hit=seed({x:e.x,z:e.z});\nlet safe=freeSpot(Z,e.x+6,e.z+4);\nif(dist(safe.x,safe.z,e.x,e.z)<e.r+1)safe=freeSpot(Z,e.x-7,e.z-5);\nif(projWall(safe.x,safe.z)||dist(safe.x,safe.z,e.x,e.z)<e.r+1)throw Error('no projectile safe spot');\nconst other=seed({x:safe.x,z:safe.z});\nhit.qa1053='hit';other.qa1053='other';ep1.qa1053='enemy1';ep2.qa1053='enemy2';\nconst round=n=>typeof n==='number'&&Number.isFinite(n)?Math.round(n*1e9)/1e9:null;\nconst state=()=>({\n floor:Z.floor,arena:Z.sir714,heroClass:P.cls,heroLevel:P.lvl,\n lord:{hp:round(e.hp),dead:!!e.dead,x:round(e.x),z:round(e.z)},\n hero:{hp:round(P.hp),x:round(P.x),z:round(P.z),kills:(P.kills||0)-k0},\n projectiles:PROJ.map(q=>({id:q.qa1053||'unlabelled',life:round(q.life),x:round(q.x),z:round(q.z),owner:q.own})),\n hitRemoved:!PROJ.includes(hit),otherSurvives:PROJ.includes(other),otherLife:round(other.life),\n otherRemovedFromScene:!other.m.parent,enemyProjectilesRemoved:!PROJ.includes(ep1)&&!PROJ.includes(ep2),\n repairCount:(ONAR685.n.mermi||0)-p0,sameOwner:P===hero&&Z===zone,rng:c2RngCount\n});\nc2Freeze();c2Reset(105350);\nconst before=state();let directError='NONE';\ntry{updateProj(1/60);}catch(err){directError=err instanceof TypeError&&/reading ['\"]x['\"]/.test(String(err.message))?'PROJECTILE_X_TYPEERROR':'OTHER_ENGINE_ERROR';}\nconst after=state();return {before,after,directError};"
SEEDS={"character":105347,"floor":105347,"arena":105348,"spawn":105349,"impact":105350}
ACTIONS=[{"op":"enter-floor","floor":47,"seed":105347},{"op":"enter-lord","lord":"morwe","seed":105348},{"op":"set-final-hp","hp":1},{"op":"spawn-native-projectiles","order":["enemy1","enemy2","hit","other"],"seed":105349},{"op":"projectile-step","frames":1,"hz":60,"seed":105350}]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
def digest(root):return hashlib.sha256((root/"index.html").read_bytes()).hexdigest()
def signed(body):return dict(body,signature=hashlib.sha256(canonical(body)).hexdigest())
def run(browser,root,startup_epoch=None):
    with http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=root)) as srv:
        threading.Thread(target=srv.serve_forever,daemon=True).start()
        origin=f"http://127.0.0.1:{srv.server_port}/"
        ctx=browser.new_context(viewport={"width":640,"height":360},device_scale_factor=1,service_workers="block")
        try:
            ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
            ctx.route_web_socket("**/*",lambda _:None)
            pg=ctx.new_page();pg.set_default_timeout(120000)
            stage={"active":False,"repair":False,"page":0}
            def console(m):
                if stage["active"] and m.type=="error" and "onarım: mermi" in m.text and "reading 'x'" in m.text:stage["repair"]=True
            pg.on("console",console);pg.on("pageerror",lambda _:stage.__setitem__("page",stage["page"]+1))
            pg.add_init_script(START if startup_epoch is None else f"Date.now=()=>{startup_epoch};\n"+START)
            pg.goto(origin+"index.html?lang=tr",wait_until="domcontentloaded",timeout=180000)
            pg.wait_for_function("()=>typeof __ev==='function'")
            ev=lambda s:pg.evaluate("s=>__ev(s)",s)
            ev(SETUP%(105347,json.dumps("cadi")))
            pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")")
            pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")")
            pg.wait_for_function("()=>__ev('ONAR685.kur===1')")
            ev(FLOOR)
            pg.wait_for_function("()=>__ev(\"Z?.floor===47&&Z.kind==='dungeon'\")")
            pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}")
            ev("c2Reset(105348);SIR714.enter('morwe');1")
            pg.wait_for_function("()=>__ev(\"Z?.sir714==='morwe'&&Z.lordArena\")")
            pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}")
            stage["active"]=True
            battle=BATTLE
            if startup_epoch is not None:
                battle=battle.replace("return {before,after,directError};", "const loot=Z.ground.map(o=>({kind:o.kind,x:round(o.x),z:round(o.z),n:o.n??null,ck:o.ck??null,mk:o.mk??null,ot:o.ot??null,it:o.it?JSON.parse(JSON.stringify(o.it)):null}));const reward={gold:P.gold,xp:P.xp,mats:{...P.mats},cur:{...P.cur}};return {before,after,directError,loot,reward,uid:UID};")
            result=ev("(()=>{"+CLEAN+";c2Reset(105349);"+battle+"})()")
            stage["active"]=False
            require(stage["page"]==0,"unexpected page error")
            result["nativeRepairError"]=stage["repair"]
            print(json.dumps(result),flush=True)
            return signed(result)
        finally:ctx.close();srv.shutdown()
def fixed_check(r):
    require(r["before"]==OLD_BEFORE,"fixture pre-state diverged")
    a=r["after"]
    require(a["lord"]==OLD_AFTER["lord"] and a["hero"]==OLD_AFTER["hero"] and a["sameOwner"] and a["enemyProjectilesRemoved"],"death/resource parity")
    expected=dict(OLD_BEFORE["projectiles"][3],life=1.983333333)
    require(a["projectiles"]==[expected] and a["hitRemoved"] and a["otherSurvives"] and a["otherLife"]==1.983333333 and not a["otherRemovedFromScene"],"fixed survivor exactly once")
    require(a["repairCount"]==0 and r["directError"]=="NONE" and not r["nativeRepairError"],"fixed engine error")
def behavior(r):
    # This projection is an explicitly scoped gameplay regression, not a full RNG/state replay.
    after=dict(r["after"]);after.pop("rng")
    return {"before":r["before"],"after":after,"directError":r["directError"],"nativeRepairError":r["nativeRepairError"]}

def clocked_main(a,fixed,metadata):
    # Freeze the synthetic clock before any game script initializes. 415's
    # independent loot bucket captures the initial UID (Date.now) at module load.
    # The native RNG, loot tables, reward decisions and game source are untouched.
    require(not a.behavior_only,"clocked replay must use strict validation")
    metadata=dict(metadata,schema=2,startup_epoch_ms=a.startup_epoch)
    if a.record:require(a.old is not None,"clocked record needs exact historical checkout")
    if a.replay:
        with a.replay.open("rb") as f:raw=f.read(65537)
        require(len(raw)<=65536,"trace too large")
        def unique(pairs):
            out={}
            for k,v in pairs:
                require(k not in out,"duplicate JSON key");out[k]=v
            return out
        saved=json.loads(raw,object_pairs_hook=unique)
        require(isinstance(saved,dict) and set(saved)==set(metadata)|{"old","fixed"} and canonical({k:saved[k] for k in metadata})==canonical(metadata),"clocked trace metadata mismatch")
        for r in (saved["old"],saved["fixed"]):
            require(isinstance(r,dict) and set(r)=={"before","after","directError","loot","reward","uid","nativeRepairError","signature"} and r==signed({k:v for k,v in r.items() if k!="signature"}),"clocked trace signature mismatch")
        old_check(saved["old"]);fixed_check(saved["fixed"]);reward_check(saved["old"],saved["fixed"])
    chrome=os.getenv("KM_CHROMIUM") or os.getenv("KM_CHROME") or "/usr/bin/chromium"
    with sync_playwright() as pw,pw.chromium.launch(executable_path=chrome,args=["--no-sandbox","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as b:
        old=None
        if a.old:
            oldroot=a.old.resolve()
            require(digest(oldroot)==metadata["historical_build"],"expected exact historical build")
            old=run(b,oldroot,a.startup_epoch);old2=run(b,oldroot,a.startup_epoch)
            old_check(old);old_check(old2);require(old==old2,"clocked historical replay divergence")
        first=run(b,fixed,a.startup_epoch);second=run(b,fixed,a.startup_epoch)
        fixed_check(first);fixed_check(second)
        require(first==second,"clocked fixed exact replay divergence")
        if old:reward_check(old,first)
        if a.replay:
            require(first==saved["fixed"] and (old is None or old==saved["old"]),"clocked imported replay divergence")
        if a.record:
            result=dict(metadata,old=old,fixed=first)
            require(len(canonical(result))<=65536,"record too large")
            with a.record.open("x") as f:json.dump(result,f,indent=2)
    print(json.dumps({"clocked":True,"startup_epoch_ms":a.startup_epoch,"historical_AA":bool(old),"fixed_AA":True,"full_rng_AA":True,"reward_parity":bool(old) or bool(a.replay),"rng":first["after"]["rng"],"uid":first["uid"],"signature":first["signature"]}))
def old_check(r):
    require(r["before"]==OLD_BEFORE,"clocked historical pre-state divergence")
    a=dict(r["after"]);a.pop("rng")
    expected=dict(OLD_AFTER);expected.pop("rng")
    require(a==expected and r["directError"]=="NONE" and not r["nativeRepairError"],"clocked historical actual defect absent")
def reward_check(old,new):
    require(old["before"]==new["before"] and old["loot"]==new["loot"] and old["reward"]==new["reward"] and old["uid"]==new["uid"] and old["after"]["rng"]==new["after"]["rng"],"clocked old/fixed reward or RNG divergence")

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--fixed",type=Path,required=True);p.add_argument("--old",type=Path)
    p.add_argument("--record",type=Path);p.add_argument("--replay",type=Path)
    p.add_argument("--behavior-only",action="store_true",help="explicitly allow RNG divergence; NOT proof of exact replay")
    p.add_argument("--startup-epoch",type=int,choices=(1760000000000,1760000000001),help="pin synthetic pre-load Date.now; strict RNG and reward replay")
    a=p.parse_args()
    if a.record and a.replay:p.error("choose record or replay")
    if a.record and a.record.exists():p.error("record exists")
    fixed=a.fixed.resolve()
    metadata={"schema":1,"fixture":"morwe-projectile-index","hero":"cadi","level":47,"seeds":SEEDS,"actions":ACTIONS,"historical_commit":"4fc0d141c99727ed2543d0dd367cccfb3c99487f","historical_build":"6ba6d380cd29c70f9246d1287da41250ab039e15cbd1e0dae903f8ff53816a61","fixed_commit":"9f95cb04aba2d138c5eefd56be16d5d3c1a17c2f","fixed_build":digest(fixed),"behavior_only":a.behavior_only}
    require(metadata["fixed_build"]=="c4b975c34e5d68433b43619acbe81a7ab75cdde15e30591622e62059e60615c0","expected exact fixed build")
    if a.startup_epoch is not None:return clocked_main(a,fixed,metadata)
    old=signed({"before":OLD_BEFORE,"after":OLD_AFTER,"directError":"NONE","nativeRepairError":False})
    if a.replay:
        with a.replay.open("rb") as f:raw=f.read(65537)
        require(len(raw)<=65536,"trace too large")
        def unique(pairs):
            out={}
            for k,v in pairs:
                require(k not in out,"duplicate JSON key");out[k]=v
            return out
        saved=json.loads(raw,object_pairs_hook=unique)
        require(isinstance(saved,dict) and set(saved)==set(metadata)|{"old","fixed_a","fixed_b"} and canonical({k:saved[k] for k in metadata})==canonical(metadata) and saved["old"]==old,"trace metadata or historical proof mismatch")
    chrome=os.getenv("KM_CHROMIUM") or os.getenv("KM_CHROME") or "/usr/bin/chromium"
    with sync_playwright() as pw,pw.chromium.launch(executable_path=chrome,args=["--no-sandbox","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as b:
        if a.old:
            require(digest(a.old.resolve())==metadata["historical_build"],"expected exact historical build")
            for i in range(2):require(run(b,a.old.resolve())==old,"historical replay divergence")
        first=run(b,fixed);second=run(b,fixed)
        fixed_check(first);fixed_check(second)
        require(behavior(first)==behavior(second),"fixed independent gameplay divergence")
        exact=first==second
        if not a.behavior_only:require(exact,"fixed independent RNG replay divergence")
        if a.replay:
            for expected in (saved["fixed_a"],saved["fixed_b"]):
                require(expected==signed({k:v for k,v in expected.items() if k!="signature"}),"record signature mismatch")
                fixed_check(expected)
                require(behavior(first)==behavior(expected),"imported gameplay divergence")
                if not a.behavior_only:require(first==expected,"imported exact replay divergence")
    if a.record:
        with a.record.open("x") as f:json.dump(dict(metadata,old=old,fixed_a=first,fixed_b=second),f,indent=2)
    print(json.dumps({"historical_observed_AA":True,"historical_rerun_here":bool(a.old),"fixed_gameplay_AA":True,"full_rng_AA":exact,"behavior_only":a.behavior_only,"rng_counts":[first["after"]["rng"],second["after"]["rng"]],"fixed_signatures":[first["signature"],second["signature"]]}))
if __name__=="__main__":main()
