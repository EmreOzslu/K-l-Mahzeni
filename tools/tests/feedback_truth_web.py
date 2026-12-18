"""Test the real floor recap and boss card in an offline Chromium instance.

The harness drives native encounters, combat resolution and portal handlers.
Position and elapsed time are fixture inputs; rendering the 3D world is not
required to verify these DOM claims. No accounts or services are contacted.
"""
from pathlib import Path
from urllib.parse import urlparse
import os

from playwright.sync_api import sync_playwright

ROOT = Path(os.environ.get("KM_GAME_ROOT", Path(__file__).resolve().parents[2]))
ASSETS = [ROOT, *(Path(p) for p in os.getenv("KM_FEEDBACK_ASSETS", "").split(os.pathsep) if p)]
URL = "http://127.0.0.1:38291/"
BEFORE = os.getenv("KM_FEEDBACK_BASELINE") == "1"
SHOW = os.getenv("KM_FEEDBACK_SHOW_METER") == "1"
EVIDENCE = os.getenv("KM_FEEDBACK_EVIDENCE")
source = (ROOT / "index.html").read_text(encoding="utf-8")
if SHOW:
    assert not BEFORE
    marker = "const show=false,dv=show?'flex':'none';"
    assert source.count(marker) == 1
    source = source.replace(marker, marker.replace("show=false", "show=true"), 1)
end = source.rindex("})();")
source = source[:end] + r"""
window.qaFeedback={
 recaps:[],
 boot(cls){
  SET.sound=false;SET.k21cin=false;SET.startLoad473=false;
  startGame(newPlayer(cls,'Feedback QA'),false);
 },
 floor(f){
  if(Z?.kind==='dungeon')FST.t0=performance.now()-12000;
  enterFloor(f,101000+f);
 },
 state(){return {zone:Z.kind,floor:Z.floor,lang:LANG12,p:STY5.p,best:STY5.best,kills:FST.kills,
                 meter:STY5.el&&getComputedStyle(STY5.el).display,letter:STY5.el?.querySelector("b")?.textContent,acts:P.acts||0};},
 card(){const d=$('#bossin');return {title:d?.querySelector('h1')?.textContent,
  caption:d?.querySelector('.mid small')?.textContent,text:d?.querySelector('.bl8 small')?.textContent||'',
  item:d?.querySelector('.bl8 b')?.textContent||''};},
 inLord(){return !!Z.lordArena;},
 guard(){
  P.x=Z.arena.x;P.z=Z.arena.z;
  tick557(.016);
  if(Z.g557.e!==Z.bossE||!Z.g557.st||Z.g557.e.boss)throw Error('wrong guard encounter');
  return this.card();
 },
 kills(n,guard=false){
  const before=FST.kills;
  seeded(1440+Z.floor,()=>{
   if(guard)killEnemy(Z.g557.e);
   const pack=Z.enemies.filter(e=>!e.dead&&!e.ally&&!e.boss&&!e.summon&&!e.guard).slice(0,n);
   if(pack.length!==n)throw Error('fixture needs more enemies');
   for(const e of pack)killEnemy(e);
  });
  if(FST.kills-before!==n+Number(guard))throw Error('kills missed');
  return this.state();
 },
 decay(seconds){const step=XTICK.find(f=>String(f).includes('STY5.idle+=dt'));
  for(let t=0;t<seconds;t+=0.1)step(.1);
  return this.state();
 },
 descend(){
  const c=Z.inter.find(it=>it.kind==='gchest'&&!it.used);
  const before=P.keys||0;
  if(!c||!Z.exitIt.hidden||Z.ground.some(o=>o.it?.uid==='b_vorh'))throw Error('guard reward changed');
  c.act();
  if(Z.exitIt.hidden||P.keys!==before+1)throw Error('guard chest did not unlock the exit');
  FST.t0=performance.now()-12000;Z.exitIt.act();
 },
 openLord(){
  if(!Z.lord||!Z.lord.L.n.includes('Vesta'))throw Error('expected Floor 5 lord');
  P.x=Z.lord.x;P.z=Z.lord.z;
  lordSpawn(Z);
  const door=Z.inter.find(i=>i.kind==='bossdoor');
  if(!door)throw Error('sealed lord door missing');
  door.act();
 },
 lord(){
  P.x=Z.arena.x;P.z=Z.arena.z;
  const tick=XTICK.find(f=>String(f).includes('syncSealDom57(!!'));
  tick(.016);Z.lordAt57=performance.now()-1;tick(.016);
  if(!Z.lord.e?.lord||Z.lord.e.t!=='king'||!Z.lord.e.boss)throw Error('wrong Vesta encounter');
  return this.card();
 },
 region(){
  P.x=Z.arena.x;P.z=Z.arena.z;
  updateEvents(.016);
  XTICK.find(f=>String(f).includes('syncSealDom57(!!'))(.016);
  if(Z.bossE?.t!=='king'||!Z.sealed||Z.act!==0)throw Error('regional boss not active');
  return this.card();
 },
 victory(){
  seeded(4321,()=>killEnemy(Z.bossE));
  return {count:Z.ground.filter(o=>o.it?.uid==='b_vorh'&&o.it.bound).length,acts:P.acts||0,
   exit:Z.inter.some(i=>i.kind==='portal'&&i.pk==='bossexit'&&!i.hidden)};
 }
};
new MutationObserver(records=>{
 // Save one coherent snapshot before the short-lived native card is removed.
 for(const r of records)for(const d of r.addedNodes)if(d.id==='fcard5'){
  qaFeedback.recaps.push({title:d.querySelector(':scope > b').textContent,
   labels:[...d.querySelectorAll('div span')].map(n=>n.textContent),
   values:[...d.querySelectorAll('div em')].map(n=>n.textContent)});
 }
}).observe(document.body,{childList:true});
""" + source[end:]


def route(r):
    q = urlparse(r.request.url)
    if q.netloc != "127.0.0.1:38291":
        return r.abort()
    if q.path == "/":
        return r.fulfill(body=source, content_type="text/html; charset=utf-8")
    if q.path.startswith("/assets/") and ".." not in q.path:
        for root in ASSETS:
            target = root / q.path[1:]
            if target.is_file():
                return r.fulfill(path=str(target))
    return r.fulfill(status=404, body="")


def exercise(browser, lang, cls):
    phone = lang == "tr"
    dims = {"width": 640, "height": 360} if phone else {"width": 1180, "height": 680}
    c = browser.new_context(viewport=dims, is_mobile=phone, has_touch=phone, service_workers="block")
    try:
        c.route("**/*", route)
        c.route_web_socket("**/*", lambda _: None)
        p = c.new_page()
        errors = []
        p.on("pageerror", lambda e: errors.append(str(e)))
        p.add_init_script("""const raf=requestAnimationFrame.bind(window);
            requestAnimationFrame=f=>f.name==='loop'?0:raf(f);""")
        p.goto(URL + "?lang=" + lang, wait_until="domcontentloaded", timeout=60000)
        p.wait_for_function("()=>!!window.qaFeedback")
        if SHOW:
            # Exercise the dormant painter in this page only, not in the released HUD.
            p.add_style_tag(content="html body #sty5#sty5{display:flex!important}")
        do = lambda fn, *args: p.evaluate("([fn,args])=>window.qaFeedback[fn](...args)", [fn, args])
        def shot(name):
            if EVIDENCE:
                p.wait_for_timeout(500)  # let the native card entrance finish
                p.screenshot(path=str(Path(EVIDENCE) / f"{lang}-{name}.jpg"),
                             type="jpeg", quality=90)
        snap = lambda f: p.wait_for_function("(f)=>qaFeedback.state().floor===f", arg=f, timeout=55000)
        recap = p.locator("#fcard5").last

        def expect_floor(rank, kills):
            p.wait_for_function("()=>qaFeedback.recaps.length>0", timeout=5000)
            data = p.evaluate("()=>qaFeedback.recaps.shift()")
            labels, values = data["labels"], data["values"]
            assert len(values)==5 and values[1].split(" ")[0] == str(kills) and values[-1] == rank, data
            if not BEFORE:
                assert labels[-1] == ("En iyi stil" if lang == "tr" else "Best style"), data
                assert data["title"] == ("KAT ÖZETİ" if lang == "tr" else "FLOOR SUMMARY"), data
            print(lang, "rank", kills, rank, flush=True)
            if recap.is_visible():
                shot("rank-" + str(kills))

        do("boot", cls)
        do("floor", 1)
        snap(1)
        h = do("guard")
        assert "hask" in h["title"].lower() and bool(h["item"]) == BEFORE, h
        print(lang, "Hask card", h, flush=True)
        shot("hask")
        first = do("kills", 5, True)
        assert (first["p"], first["best"], first["kills"]) == (60, 0 if BEFORE else 1, 6), first
        if SHOW:
            current = do("decay", .001)
            assert (current["meter"], current["letter"], current["best"]) == ("flex", "C", 1), current
        faded = do("decay", 9)
        assert (faded["p"], faded["best"], faded["meter"]) == (
            0, 0 if BEFORE else 1, "flex" if SHOW else "none"), faded
        do("descend")
        snap(2)
        expect_floor("D" if BEFORE else "C", 6)
        assert do("state")["best"] == 0
        g = do("guard")
        assert "gisli" in g["title"].lower() and bool(g["item"]) == BEFORE, g
        print(lang, "Gisli card", g, flush=True)
        second = do("kills", 14, True)
        assert (second["p"], second["best"], second["kills"]) == (150, 0 if BEFORE else 2, 15), second
        do("descend")
        snap(3)
        expect_floor("D" if BEFORE else "B", 15)
        clean = do("state")
        if not BEFORE:
            assert (clean["p"], clean["best"], clean["kills"]) == (0, 0, 0), clean
        do("kills", 3)
        do("floor", 4)
        snap(4)
        expect_floor("D", 3)
        do("floor", 5)
        snap(5)
        do("openLord")
        p.wait_for_function("()=>qaFeedback.inLord()", timeout=15000)
        lord = do("lord")
        assert "vesta" in lord["title"].lower() and bool(lord["item"]) == BEFORE, lord
        print(lang, "Vesta card", lord, flush=True)
        shot("vesta")
        do("floor", 50)
        snap(50)
        v = do("region")
        assert "vorh" in v["title"].lower() and v["item"] == "Vorh'un Taç Dişi", v
        if not BEFORE:
            assert v["text"] == ("YALNIZCA BU BOSS DÜŞÜRÜR" if lang == "tr"
                                  else "ONLY THIS BOSS DROPS IT"), v
        shot("vorh")
        reward = do("victory")
        assert reward == {"count": 1, "acts": 1, "exit": True}, reward
        assert not errors, errors
        print(lang, cls, "guard cards", bool(h["item"]), bool(g["item"]), bool(lord["item"]),
              "recaps", "D,D,D" if BEFORE else "C,B,D",
              "meter", faded["meter"], "Vorh reward", reward, flush=True)
    finally:
        c.close()


if __name__ == "__main__":
    with sync_playwright() as w, w.chromium.launch(executable_path=os.getenv("KM_CHROMIUM"), args=[
        "--no-sandbox", "--no-zygote", "--use-gl=angle", "--use-angle=swiftshader",
        "--enable-unsafe-swiftshader"
    ]) as browser:
        for lang in os.getenv("KM_FEEDBACK_LANGS", "tr,en").split(","):
            exercise(browser, lang, "cadi" if lang == "tr" else "sovalye")
