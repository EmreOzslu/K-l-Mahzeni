"""Offline item naming smoke with the game's real name, equip and bag paths."""
from pathlib import Path
from urllib.parse import urlparse
import os

from playwright.sync_api import sync_playwright

ROOT = Path(os.environ.get("KM_GAME_ROOT", Path(__file__).resolve().parents[2]))
ASSETS = [ROOT, *(Path(p) for p in os.getenv("KM_TOME_ASSETS", "").split(os.pathsep) if p)]
URL = "http://127.0.0.1:38292/"
BEFORE = os.getenv("KM_TOME_BASELINE") == "1"
source = (ROOT / "index.html").read_text(encoding="utf-8")
end = source.rindex("})();")
source = source[:end] + r"""
window.tomeQA={
 prep(){
  SET.sound=false;SET.startLoad473=false;
  startGame(newPlayer('cadi','Tome QA'),false);
  const it={id:19051,kind:'gear',slot:'weapon',base:'Büyü Kitabı',m:'tome',cls:'cadi',
   rar:2,il:5,q:0,bt:0,imp:{spellP:16,mana:10},mods:[{k:'mana',v:68},{k:'spellP',v:20},{k:'cspd',v:8}],
   def:{},unid:false,cor:false,asp:null,name:''};
  seeded(830,()=>nameItem(it));
  const old={...it,id:19052,name:'Demir Namlusu',rname:'Demir Namlusu',rname522:'Demir Namlusu'};
  const custom={...it,id:19053,name:"Althea'nın Kayıp Arşivi",rname:"Althea'nın Kayıp Arşivi",rname522:null};
  const hidden={...it,id:19054,unid:true};
  nameItem(old);nameItem(custom);
  const samples=[];
  for(const il of [6,25,49])for(const rar of [2,3])seeded(il*1000+rar,()=>{
   let k=0;
   for(let j=0;j<3000&&k<20;j++){
    const item=makeGear(il,rar,'weapon');
    if(item?.m==='tome'&&item.cls==='cadi'&&item.rname522&&item.rar===rar){
     samples.push([item.base,item.rname522,trItemName12(item.rname522)]);k++;
    }
   }
   if(k!==20)throw Error('not enough generated tomes: '+il+'/'+rar+'/'+k);
  });
  P.inv=[it,old,custom,hidden];window.tomeQA.selected=it;
  save();
  const names=loadSave().inv.map(x=>[x.id,x.name,x.rname522]);
  openPanel('inv');
  return {labels:P.inv.map(labelText),names,samples,m:it.m,cls:it.cls};
 },
 equip(){
  closePanel();quickAct(this.selected);
  const r=P.rig,w=r.weapon;
  return {same:P.eq.weapon===this.selected,book:w?.userData.w498,
   hand:w?.parent===r.handL,liveParts:w?.children.filter(o=>o.isMesh&&o.visible&&o.layers.mask).length};
 }
};
""" + source[end:]


def route(r):
    q = urlparse(r.request.url)
    if q.netloc != "127.0.0.1:38292":
        return r.abort()
    if q.path == "/":
        return r.fulfill(body=source, content_type="text/html; charset=utf-8")
    if q.path.startswith("/assets/") and ".." not in q.path:
        for root in ASSETS:
            p = root / q.path[1:]
            if p.is_file():
                return r.fulfill(path=str(p))
    return r.fulfill(status=404, body="")


def exercise(browser, lang):
    phone = lang == "tr"
    c = browser.new_context(viewport={"width": 850, "height": 393} if phone else {"width": 1152, "height": 648},
                            is_mobile=phone, has_touch=phone, service_workers="block")
    try:
        c.route("**/*", route)
        c.route_web_socket("**/*", lambda _: None)
        p = c.new_page()
        errors = []
        p.on("pageerror", lambda e: errors.append(str(e)))
        p.add_init_script("""const raf=requestAnimationFrame.bind(window);
                              requestAnimationFrame=f=>f.name==='loop'?0:raf(f);""")
        p.goto(URL + "?lang=" + lang, wait_until="domcontentloaded", timeout=60000)
        rows = p.evaluate("()=>tomeQA.prep()")
        expected = "Demir Namlusu" if BEFORE else "Iron Tome" if lang == "en" else "Demir Kitabı"
        stored = "Demir Namlusu" if BEFORE else "Demir Kitabı"
        assert rows["labels"] == [
            "★ "+expected, "★ Demir Namlusu", "★ Althea'nın Kayıp Arşivi",
            "Spell Tome" if lang == "en" else "Büyü Kitabı",
        ], rows["labels"]
        assert rows["names"][:3] == [
            [19051,stored,stored], [19052,"Demir Namlusu","Demir Namlusu"],
            [19053,"Althea'nın Kayıp Arşivi",None]
        ], rows["names"]
        assert len(rows["samples"]) == 120 and {s[0] for s in rows["samples"]} == {
            "Büyü Kitabı", "Fırtına Defteri", "Kıyamet Kitabı"
        }, rows["samples"]
        if not BEFORE:
            assert {n.split()[-1] for _,n,_ in rows["samples"]} == {
                "Yazması","Mecmuası","Cildi","Kodeksi","Külliyatı","Kitabı"
            }, rows["samples"]
            if lang == "en":
                assert all(n!=en for _,n,en in rows["samples"])
                assert {en.split()[-1] for _,_,en in rows["samples"]} == {
                    "Manuscript","Compendium","Volume","Codex","Anthology","Tome"
                }, rows["samples"]

        cell=p.locator("#pBody button[data-i='0']").first
        assert cell.get_attribute("aria-label") == "★ "+expected
        assert cell.get_attribute("title") == "★ "+expected
        portrait = cell.locator(".g744-r")
        p.wait_for_function("()=>[...document.querySelectorAll('.g744-r')].some(e=>getComputedStyle(e).backgroundImage.includes('gear-model-01.png'))")
        assert portrait.is_visible()
        bg = portrait.evaluate("(n)=>[getComputedStyle(n).backgroundImage,n.style.backgroundPosition]")
        assert "gear-model-01.png" in bg[0] and all(
            abs(float(x.rstrip("%"))-66.6667)<0.1 for x in bg[1].split()) and len(bg[1].split())==2, bg
        assert cell.locator("[data-g744^='model:']").count()==1
        cell.dispatch_event("click")
        assert p.locator("#tip .tih h3").first.inner_text()==expected

        live = p.evaluate("()=>tomeQA.equip()")
        assert live["same"] and live["book"]=="tome" and live["hand"] and live["liveParts"]>=4, live
        assert not errors, errors
        print(lang, expected, "| 120 names / 3 bases | names saved, tome icon + model", live, flush=True)
    finally:
        c.close()


if __name__ == "__main__":
    with sync_playwright() as w, w.chromium.launch(executable_path=os.getenv("KM_CHROMIUM"), args=[
        "--no-sandbox", "--no-zygote", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"
    ]) as browser:
        for lang in os.getenv("KM_TOME_LANGS", "tr,en").split(","):
            exercise(browser, lang)
