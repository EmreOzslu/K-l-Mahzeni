#!/usr/bin/env python3
"""Paired, offline Ashbelow demo benchmark; results are not a device FPS claim.

Use two locally assembled public-demo folders (each with index.html/assets):
  KM_CHROME=/path/chrome python3 tools/perf_compare60.py ./before ./after --pairs 3
Artifacts may be the same build to measure host noise. Never point this at production.
"""
import argparse
import hashlib
import json
import math
import mimetypes
import os
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit

HOST = 'http://127.0.0.1:9231'
BOOT = r"""
window.__ashCompare60 = async (spec)=>{
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 const can=()=>!document.hidden;
 const p=newPlayer(spec.classId,'Local perf fixture',0);
 startGame(p,true);
 for(let i=0;i<240&&MODE!=='play';i++)await pause(125);
 if(MODE!=='play')throw Error('Town did not load');
 if(spec.floor!==1||!KM2D.permit(spec.floor))throw Error('Demo floor not available');
 enterFloor(1,spec.seed);
 for(let i=0;i<240&&Z.kind!=='dungeon';i++)await pause(125);
 if(Z.kind!=='dungeon'||Z.floor!==1)throw Error('Floor 1 did not load');
 FGOV.grace=Infinity;
 const cx=P.x,cz=P.z,types=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).slice(0,6),before=Z.enemies.length;
 let cellHash=2166136261;for(const v of Z.grid)cellHash=Math.imul(cellHash^v,16777619);
 const layout=[Z.W,Z.H,cellHash>>>0,Z.seed??null];
 const renderConfig={dpr:renderer.getPixelRatio(),shadow:renderer.shadowMap.enabled,bloom:!!composer};
 const tSpawn=performance.now();
 seeded(spec.seed+223,()=>{
  for(let i=0;i<60;i++){
   const a=i*2.4,r=4+(i%6);
   if(!spawnEnemy(Z,types[i%types.length],cx+Math.cos(a)*r,cz+Math.sin(a)*r,i%9===0?2:0))throw Error('Spawn incomplete');
  }
 });
 const spawned=Z.enemies.length-before,spawnMs=performance.now()-tSpawn;
 if(spawned!==60)throw Error('Expected 60 extra enemies, got '+spawned);
 const raw=[],submitted=[],renderCpu=[],enemiesCpu=[],drawCalls=[],triangles=[];
 const r0=render,e0=updateEnemies,info=renderer.info,resetInfo=info.autoReset,rr=renderer.render;
 const spawnState=Z.enemies.map(e=>[e.t,e.rar,e.x,e.z].join(':')).join('|');
 let observed=false,examining=false,previousSubmission=null;
 renderer.render=function(...args){
  if(examining&&!observed){
   observed=true;const at=performance.now();
   if(previousSubmission!==null)submitted.push(at-previousSubmission);
   previousSubmission=at;
  }
  return rr.apply(this,args);
 };
 info.autoReset=false;
 function timed(old,store,after){
  return function(...args){const t=performance.now();try{return old.apply(this,args);}finally{
   store.push(performance.now()-t);after?.();
  }};
 }
 render=timed(function(...args){
  info.reset();observed=false;examining=true;
  try{return r0.apply(this,args);}finally{examining=false;}
 },renderCpu,()=>{if(observed){drawCalls.push(info.render.calls);triangles.push(info.render.triangles);}});
 updateEnemies=timed(e0,enemiesCpu);
 try{
 const meta=await new Promise((resolve,reject)=>{
  let start=null,last=null;
  const guard=setTimeout(()=>reject(Error("No frame samples before timeout")),60000);
  function f(t){
   if(!can()){clearTimeout(guard);return reject(Error('Tab hidden during benchmark'));}
   if(start===null){start=t;last=t;}
   else{raw.push(t-last);last=t;}
   if(t-start>=spec.duration){clearTimeout(guard);return resolve({duration:t-start,remains:Z.enemies.filter(e=>!e.dead).length,playerDead:!!P.dead});}
   requestAnimationFrame(f);
  }
  requestAnimationFrame(f);
 });
 return {spawned,spawnMs,nativeAtStart:before,layout,renderConfig,spawnState,raw,submitted,renderCpu,enemiesCpu,drawCalls,triangles,meta};
 }finally{renderer.render=rr;render=r0;updateEnemies=e0;info.autoReset=resetInfo;info.reset();}
};
"""

def prepared(root, marker=None):
    source = (root / "index.html").read_text(encoding="utf-8")
    if not re.search(r"Ashbelow\s*·\s*Demo", source, re.I):
        raise ValueError("Expected the locally assembled public demo index.html")
    if marker and len(re.findall(r"\bfunction\s+" + re.escape(marker) + r"\s*\(", source)) != 1:
        raise ValueError("Expected exactly one candidate function in local fixture: " + marker)
    tail = list(re.finditer(r"\n\}\)\(\);\s*</script>(?=\s*(?:<script[^>]*km-version|</body>))", source))
    if len(tail) != 1:
        raise ValueError("Unrecognized public game closure; refuse ambiguous injection")
    i = tail[0].start()
    return source[:i] + "\n" + BOOT + source[i:], hashlib.sha256(source.encode()).hexdigest()


def summary(values):
    a = sorted(values)
    if not a:
        return {"n": 0}
    q = lambda x: round(a[max(0, math.ceil(len(a)*x)-1)], 3)
    return {"n":len(a),"p50":q(.5),"p95":q(.95),"p99":q(.99),"max":q(1)}


def trial(browser, root, config, name, marker=None):
    entry, sha = prepared(root, marker)
    ctx = browser.new_context(viewport={"width":851,"height":393},device_scale_factor=1,service_workers="block")
    page = ctx.new_page()
    errors = []
    page.on("pageerror",lambda e: errors.append(str(e).splitlines()[0]))

    def local(route):
        url = urlsplit(route.request.url)
        if url.scheme != "http" or url.netloc != "127.0.0.1:9231" or route.request.method != "GET":
            return route.abort()
        if url.path in ("/", "/index.html"):
            return route.fulfill(status=200, content_type="text/html; charset=utf-8", body=entry)
        target = (root / unquote(url.path.lstrip("/"))).resolve()
        if not target.is_relative_to(root) or not target.is_file():
            return route.fulfill(status=404, body="")
        return route.fulfill(path=str(target),content_type=mimetypes.guess_type(target)[0] or "application/octet-stream")

    try:
        page.route("**/*",local)
        page.goto(HOST+"/",wait_until="domcontentloaded",timeout=60_000)
        if not page.evaluate("()=>typeof window.__ashCompare60==='function'"):
            raise RuntimeError("The local demo did not initialize: "+str(errors[:8]))
        outcome=page.evaluate("spec=>window.__ashCompare60(spec).then(value=>({value}),e=>({error:String(e)}))",config)
        if outcome.get("error") or errors:
            raise RuntimeError(str(outcome.get("error") or errors[:8]))
        s=outcome["value"]
        return dict(name=name,sha256=sha,seed=config["seed"],floor=1,class_id=config["classId"],
                    engine=browser.version,spawned=s["spawned"],spawn_ms=round(s["spawnMs"],2),
                    native_at_start=s["nativeAtStart"],layout=s["layout"],render_config=s["renderConfig"],
                    spawn_state=hashlib.sha256(s["spawnState"].encode()).hexdigest(),
                    callback_ms=summary(s["raw"]),submitted_ms=summary(s["submitted"]),
                    submitted_over_50ms=sum(x>50 for x in s["submitted"]),render_cpu_ms=summary(s["renderCpu"]),
                    enemies_cpu_ms=summary(s["enemiesCpu"]),draw_calls=summary(s["drawCalls"]),triangles=summary(s["triangles"]),**s["meta"])
    finally:
        ctx.close()


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("before",type=Path);p.add_argument("after",type=Path)
    p.add_argument("--pairs",type=int,default=3,choices=range(1,6))
    p.add_argument("--duration-ms",type=int,default=8000,choices=range(3000,15001),metavar="3000..15000")
    p.add_argument("--class-id",choices=["sovalye","cadi"],default="sovalye")
    p.add_argument("--seed",type=int,default=55)
    p.add_argument("--output",type=Path)
    p.add_argument("--expected-after-function", help="Refuse a local candidate missing this function")
    args=p.parse_args()
    roots={"before":args.before.resolve(),"after":args.after.resolve()}
    markers={"before":None,"after":args.expected_after_function}
    for name,path in roots.items(): prepared(path, markers[name])
    config={"seed":args.seed,"floor":1,"classId":args.class_id,"duration":args.duration_ms}
    flags=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--no-sandbox","--disable-dev-shm-usage"]
    all_trials=[]
    from playwright.sync_api import sync_playwright
    with sync_playwright() as driver:
        browser=driver.chromium.launch(executable_path=os.environ.get("KM_CHROME"),args=flags)
        for pair in range(args.pairs):
            for name in (("before","after") if pair%2==0 else ("after","before")):
                row=trial(browser,roots[name],config,name,markers[name])
                row["pair"]=pair+1;all_trials.append(row)
                print(json.dumps(row,ensure_ascii=False),flush=True)
        browser.close()
    comparability=[]
    for x,y in zip(all_trials[::2],all_trials[1::2]):
        same=all(x[k]==y[k] for k in ("layout","seed","class_id","native_at_start","render_config","spawn_state"))
        n=min(x["submitted_ms"]["n"],y["submitted_ms"]["n"])
        check={"pair":x["pair"],"same_fixture":same,"min_frame_samples":n,"p99_has_100_samples":n>=100}
        comparability.append(check);print(json.dumps(check),flush=True)
    if args.output:
        args.output.write_text(json.dumps({"renderer":"Chromium SwiftShader (host only; not a device FPS test)","sample_basis":"renderer-submissions/v2","comparability":comparability,"trials":all_trials},indent=2)+"\n",encoding="utf-8")


if __name__=="__main__":
    main()
