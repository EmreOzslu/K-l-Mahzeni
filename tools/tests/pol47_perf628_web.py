"""Native low-health/XP layout callback: desktop skips invisible work, mobile dirty writes."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[2]
html=Path(os.getenv('KM_PERF628_HTML',root/'index.html')).read_text()
i=html.rfind('})();');assert i>0
html=html[:i]+'window.qa628=s=>eval(s);'+html[i:]
url='http://127.0.0.1:37628/?lang=tr'
base=os.getenv('KM_PERF628_BASE')=='1'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as pw,pw.chromium.launch(**opts) as b:
 for W,H,mob in [(1152,700,False),(851,393,True)]:
  if os.getenv('KM_PERF628_WIDTH') not in (None,str(W)):continue
  with b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
   p.goto(url,wait_until='domcontentloaded',timeout=90000);p.wait_for_function("typeof qa628==='function'")
   code="""(()=>{
    const a=$('#lvN'),b=$('#plate'),xp=$('#xpb'),r=document.documentElement,
     A=a.getBoundingClientRect,B=b.getBoundingClientRect,prop=CSSStyleDeclaration.prototype.setProperty;
    const save={mode:MODE,hp:P.hp,dead:P.dead,mob:document.body.classList.contains('hud-mob'),as:a.getAttribute('style'),bs:b.getAttribute('style'),name:a.textContent};
    MODE='play';P.hp=ST.maxHp;P.dead=false;document.body.classList.toggle('hud-mob',MOBILE);
    for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7'))if(e.id!=='hud')e.style.setProperty('display','none','important');
    $('#hud').style.setProperty('display','block','important');a.textContent='QA Hero';
    if(!A.call(a).width||!B.call(b).width)throw Error('QA title HUD has no measurable nameplate');
    const vars=()=>['--x628','--y628','--w628'].map(k=>r.style.getPropertyValue(k));
    const expected=()=>{const x=A.call(a),y=B.call(b);return [Math.round(x.left)+'px',Math.round(y.bottom+2)+'px',Math.max(40,Math.round(y.right-x.left-4))+'px'];};
    window.__s628.can();window.__s628.can();const before=vars(),want=expected(),x0=xp.getBoundingClientRect().toJSON();
    let reads=0,writes=0;
    a.getBoundingClientRect=function(){reads++;return A.apply(this,arguments)};b.getBoundingClientRect=function(){reads++;return B.apply(this,arguments)};
    CSSStyleDeclaration.prototype.setProperty=function(k){if(this===r.style&&/^--[xyw]628$/.test(k))writes++;return prop.apply(this,arguments)};
    try{
     for(let i=0;i<120;i++)window.__s628.can();
     const stable={reads,writes,vars:vars()},x1=xp.getBoundingClientRect().toJSON();
     a.style.setProperty('transform','translateX(11px)','important');b.style.setProperty('transform','translateY(5px)','important');
     reads=0;writes=0;window.__s628.can();const moved={reads,writes,vars:vars(),expected:expected()};
     P.hp=ST.maxHp*.29;const low=window.__s628.can().esik;
     P.hp=ST.maxHp*.14;const critical=window.__s628.can().esik;
     P.hp=ST.maxHp*.6;const recovered=window.__s628.can().esik;
     return {stable,before,want,moved,x0:[x0.x,x0.y,x0.width,x0.height],x1:[x1.x,x1.y,x1.width,x1.height],health:[low,critical,recovered]};
    }finally{delete a.getBoundingClientRect;delete b.getBoundingClientRect;CSSStyleDeclaration.prototype.setProperty=prop;
     if(save.as===null)a.removeAttribute('style');else a.setAttribute('style',save.as);
     if(save.bs===null)b.removeAttribute('style');else b.setAttribute('style',save.bs);
     MODE=save.mode;P.hp=save.hp;P.dead=save.dead;a.textContent=save.name;document.body.classList.toggle('hud-mob',save.mob);}
   })()""".replace('MOBILE',str(mob).lower())
   result=p.evaluate('s=>qa628(s)',code)
   assert result['health']==[1,2,0] and result['x0']==result['x1'],result
   if mob:
    assert result['before']==result['want'] and result['moved']['vars']==result['moved']['expected'],result
    assert result['stable']['reads']==240,result
    assert result['moved']['vars']!=result['before'],result
    assert result['stable']['writes']==(360 if base else 0),result
    assert result['moved']['writes']>0,result
   elif not base:assert result['stable']['reads']==0 and result['stable']['writes']==0 and result['moved']['reads']==0 and result['moved']['writes']==0,result
   else:assert result['stable']['reads']==240 and result['stable']['writes']==360,result
   assert not err,err
   print(W,H,json.dumps(result),flush=True)
