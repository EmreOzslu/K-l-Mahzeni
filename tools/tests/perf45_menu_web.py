#!/usr/bin/env python3
"""Protected compact menu search A/B against local synthetic account; no live mutations."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,hashlib,mimetypes,os
from urllib.parse import urlsplit
root=Path(os.getenv('KM_BETA_DIR',str(Path(__file__).resolve().parents[2]/'ops/cloudflare/out-beta')))
out=Path(os.getenv('KM_UI_PROOF','/tmp/perf45-ui'));out.mkdir(parents=True,exist_ok=True)
account='dot-perf45-menu';origin='http://127.0.0.1:39945';scope=hashlib.sha256(account.encode()).hexdigest()
html=Path(os.getenv('KM_MENU_HTML',str(root/'index.html'))).read_text().replace('<!--KM_PRIVATE_SAVE_BOOTSTRAP-->',f'<meta name="km-beta-save-scope" content="{scope}"><meta name="km-beta-save-mode" content="cloud"><script src="/save-scope.js"></script>')
j=html.rfind('})();');assert j>0;html=html[:j]+'window.qaMenu45=s=>eval(s);'+html[j:]
setup="""(()=>{
 for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#dly5,#s1intro,#kmnew'))if(e.id!=='panel')e.style.setProperty('display','none','important');
 MODE='play';P=newPlayer(CLS,'Menu 45');Z=TOWN;PANEL=null;SEL=null;P.lvl=16;P.maxFloor=11;P.gold=9000;P.eq={};P.inv=[];calcStats();SET.detailedHUDAsh=false;
 hubToggle26();return PANEL==='x'&&XK==='hub26';
})()"""
queries=['a','ayar','ayarlar','ses','sound','çanta','inventory','demirci','xyz qwerty','','fps','fps']
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROME'):opts['executable_path']=os.getenv('KM_CHROME')
with sync_playwright() as pw,pw.chromium.launch(**opts) as browser:
 for profile,cls,w,h,mob in [('desktop','sovalye',1280,720,False),('android','cadi',851,393,True),('tablet','sovalye',1180,820,True)]:
  if os.getenv('KM_PROFILE') not in (None,'',profile):continue
  with browser.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,service_workers='block',device_scale_factor=1) as ctx:
   def route(r):
    req=r.request;p=urlsplit(req.url).path
    if not req.url.startswith(origin+'/'):return r.abort()
    if p=='/':return r.fulfill(body=html,content_type='text/html; charset=utf-8')
    if p=='/api/account':return r.fulfill(json={'accountId':account,'email':'qa@example.invalid','isAdmin':False})
    if p.startswith('/api/saves/'):return r.fulfill(json={'rev':0,'data':None},headers={'X-KM-Save-Account':account})
    f=(root/p.lstrip('/')).resolve();assert f.is_relative_to(root.resolve())
    if f.is_file():return r.fulfill(path=str(f),content_type=('text/javascript' if p.endswith('.mjs') else (mimetypes.guess_type(str(f))[0] or 'application/octet-stream')))
    return r.fulfill(status=404,body='not found')
   ctx.route('**/*',route);ctx.route_web_socket('**/*',lambda _:None);p=ctx.new_page()
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Element.prototype.requestFullscreen=()=>Promise.reject('fixture');""")
   print(profile,'load',flush=True);p.goto(origin+'/?lang=tr',wait_until='domcontentloaded',timeout=90000);p.wait_for_function("typeof qaMenu45==='function'")
   p.wait_for_function("window.__kmCloudSaveGame && !document.querySelector('#bSlots').disabled",timeout=35000)
   ev=lambda s:p.evaluate('s=>qaMenu45(s)',s)
   assert ev(setup.replace('CLS',json.dumps(cls)))
   # The game loop is deliberately parked; age the synthetic panel's guard timestamp
   # rather than disabling the real click guard in production.
   ev("gScan();GSHOW.set($('#panel'),performance.now()-GUARD_MS-1);1")
   assert ev("!!document.querySelector('[data-home617=all]')");ev("document.querySelector('[data-home617=all]').click();1")
   assert ev("!!$('#hq26')");ev("$('#hq26').focus();1");print(profile,'catalog',flush=True)
   q=json.dumps(queries)
   result=ev("""(()=>{
    const q="""+q+""",first=$('#hq26'),wrapper=first.closest('.ashQuietMenu'),pref=wrapper.querySelector('.ashMenuPref'),body=$('#pBody');
    const orig=renderPanel;let renders=0;renderPanel=function(){renders++;return orig.apply(this,arguments)};
    const mo=new MutationObserver(()=>{});mo.observe(body,{subtree:true,childList:true});
    let same=0,focus=0,prefSame=0,rows=[];
    const t=performance.now(),before=JSON.stringify(P.inv);
    for(let i=0;i<3;i++)for(const k of q){
      const f=$('#hq26');f.value=k;f.dispatchEvent(new InputEvent('input',{bubbles:true,data:k,inputType:'insertText'}));
      const x=$('#hq26');if(x===first)same++;if(document.activeElement===x)focus++;if(body.querySelector('.ashMenuPref')===pref)prefSame++;
      rows.push([k,[...body.querySelectorAll('[data-hub26]')].map(n=>[n.dataset.hub26,n.textContent,n.classList.contains('lk')]),!!body.querySelector('[data-ash-search-clear]'),body.querySelector('[role=status]')?.textContent||'']);
    }
    const ms=performance.now()-t,records=mo.takeRecords();mo.disconnect();renderPanel=orig;
    if(before!==JSON.stringify(P.inv))throw Error('inventory mutated');
    return {ms,renders,same,focus,prefSame,bodyReplacements:records.filter(r=>r.target===body).length,rows};
   })()""")
   # Native clear and result actions, no new controls or navigation.
   assert ev("(()=>{const i=$('#hq26');i.value='ayar';i.dispatchEvent(new Event('input',{bubbles:true}));return !!document.querySelector('[data-hub26=set]')})()")
   assert ev("(()=>{GSHOW.set($('#panel'),performance.now()-GUARD_MS-1);document.querySelector('[data-ash-search-clear]').click();return $('#hq26').value===''})()")
   assert ev("(()=>{const i=$('#hq26');i.value='ayar';i.dispatchEvent(new Event('input',{bubbles:true}));const j=$('#hq26');GSHOW.set($('#panel'),performance.now()-GUARD_MS-1);j.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));return PANEL==='set'})()")
   assert ev("!!$('#pBody').textContent")
   assert ev("(()=>{const i=$('#pBody .sq26 input');if(!i)return false;i.value='ses';i.dispatchEvent(new Event('input',{bubbles:true}));return i===$('#pBody .sq26 input')})()")
   assert ev("(()=>{GSHOW.set($('#panel'),performance.now()-GUARD_MS-1);$('#pBack26').click();return PANEL==='x'&&XK==='hub26'})()")
   assert ev("document.querySelectorAll('#hq26').length===1")
   result['escapeClosed']=ev("(()=>{$('#hq26').blur();window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true}));return PANEL===null})()")
   # Both paths preserve existing Escape behavior; compare separately, not invent a new key.
   if os.getenv('KM_EXPECT_STABLE')=='1':
    assert result['renders']==0 and result['same']==36 and result['prefSame']==36 and result['focus']==36 and result['bodyReplacements']==0,result
   reference=out/('old-menu-'+profile+'.json')
   if os.getenv('KM_EXPECT_STABLE')=='1' and reference.exists():assert result['rows']==json.loads(reference.read_text())['rows'],profile
   (out/(os.getenv('KM_AB','current')+'-menu-'+profile+'.json')).write_text(json.dumps(result,ensure_ascii=False))
   print(profile,{k:v for k,v in result.items() if k!='rows'},flush=True)
