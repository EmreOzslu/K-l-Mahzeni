#!/usr/bin/env python3
"""Real generated game panel and native click/touch interactions, isolated synthetic
characters. No production login, player records or device FPS claim."""
from pathlib import Path
import os,json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
html=(root/'index.html').read_text()
i=html.rfind('})();');assert i>0
html=html[:i]+'window.qa958=s=>eval(s);'+html[i:]
out=Path(os.getenv('KM_958_PROOF','/tmp/build958-proof'));out.mkdir(parents=True,exist_ok=True)
url='http://127.0.0.1:39580/?lang=tr'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM') or os.getenv('KM_CHROME'):opts['executable_path']=os.getenv('KM_CHROMIUM') or os.getenv('KM_CHROME')
setup="""(()=>{
 for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#dly5,#s1intro,#kmnew'))if(e.id!=='panel')e.style.setProperty('display','none','important');
 MODE='play';P=newPlayer(CLS,'QA 958');Z=TOWN;ITAB='all';PANEL=null;SEL=null;
 P.createdAt=1798000000000;P.lvl=16;P.maxFloor=11;P.gold=9000;P.mats={demir:40,ruh:20,kor:9,sir:0};P.eq={};P.inv=[];
 const gear=(id,n,sl,df={},mods=[],more={})=>({id,kind:'gear',name:n,base:'Demir',rar:2,slot:sl,def:df,imp:{},mods,il:9,...more});
 const a=gear(9001,'Demir Zırh A','armor',{armor:42},[{k:'life',v:18}]),b=gear(9002,'Kül Zırh B','armor',{armor:98,es:20},[{k:'life',v:42}]),r1=gear(9003,'Yüzük I','ring',{},[{k:'life',v:12}]),r2=gear(9004,'Yüzük II','ring',{},[{k:'fireRes',v:8}]);
 const wrong=gear(9005,'Yanlış Sınıf','weapon',{},[],{cls:CLS==='cadi'?'sovalye':'cadi'});
 const secret=gear(9006,'GİZLİ ÜST DÜZEY','armor',{armor:199},[]);Object.defineProperty(secret,'unid',{get:()=>true,set(){},configurable:true,enumerable:true});
 P.eq={armor:a,ring1:r1,ring2:r2};P.inv=[b,wrong,secret];calcStats();P.hp=Math.min(P.hp,ST.maxHp-1);
 window.fixture958={a,b,r1,r2,wrong,secret};window.persist958=()=>JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])));
 window.state958=()=>JSON.stringify({items:P.inv.map(x=>x.id).sort(),eq:Object.fromEntries(Object.entries(P.eq).map(([k,v])=>[k,v.id])),hp:P.hp,mp:P.mp,es:P.es,gold:P.gold,mat:P.mats,cls:P.cls,lvl:P.lvl,stats:statSnap()});
 window.rng958=0;let random=Math.random;Math.random=()=>{window.rng958++;return random()};
 openPanel('inv');return 1})()"""
def interact(loc,p,mobile):
 loc.evaluate('e=>e.scrollIntoView({block:"nearest",inline:"nearest",behavior:"instant"})')
 p.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
 b=loc.bounding_box();assert b,b
 x,y=b['x']+b['width']/2,b['y']+b['height']/2
 assert loc.evaluate('(e,xy)=>e.contains(document.elementFromPoint(...xy))',[x,y]),(loc,b,p.evaluate('(xy)=>document.elementFromPoint(...xy)?.outerHTML.slice(0,250)',[x,y]))
 if mobile:p.touchscreen.tap(x,y)
 else:p.mouse.click(x,y)
def checkview(p,loc,w,h):
 b=loc.bounding_box();assert b and b['x']>=-1 and b['x']+b['width']<=w+1,b
 assert loc.evaluate('e=>e.scrollWidth<=e.clientWidth+1'),loc
def font_px(loc):
 return loc.evaluate("e=>parseFloat(getComputedStyle(e).fontSize)*parseFloat(getComputedStyle(document.querySelector('#panel')).zoom||1)")
def mobile_readable(loc,minimum=11.9):
 values=[font_px(loc.nth(i)) for i in range(loc.count())]
 assert values and min(values)>=minimum,(loc,values)
 return min(values)
def touch44(loc):
 dims=[loc.nth(i).bounding_box() for i in range(loc.count())]
 assert dims and all(d and d['height']>=43.9 and d['width']>=43.9 for d in dims),(loc,dims)
 return min(d['height'] for d in dims)
with sync_playwright() as pw,pw.chromium.launch(**opts) as browser:
 for cls,w,h,mob in [('sovalye',1280,720,False),('cadi',851,393,True)]:
  if os.getenv('KM_958_PROFILE') not in (None,'',cls):continue
  print('START',cls,w,h,flush=True)
  with browser.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,service_workers='block',device_scale_factor=1,**({'user_agent':'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'} if mob else {})) as ctx:
   ctx.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   ctx.route_web_socket('**/*',lambda _:None);p=ctx.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.set_default_timeout(50000)
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Element.prototype.requestFullscreen=()=>Promise.reject('fixture');""")
   p.goto(url,wait_until='domcontentloaded',timeout=90000);p.wait_for_function("typeof qa958==='function'")
   ev=lambda s:p.evaluate('s=>qa958(s)',s)
   assert ev(setup.replace('CLS',json.dumps(cls)))
   p.add_style_tag(content='#panel,.tipw{animation:none!important;transition:none!important}')
   entry=p.locator('[data-entry958]');entry.wait_for();assert p.locator('.inv5 .bagw').count()==1
   # Legacy asynchronous session initializers populate these existing save fields.
   p.wait_for_function("qa958('!!P.qc8&&!!P.par25&&!!P.br25&&!!P.asp25&&!!P.s1&&P.tiersOpen===4')",timeout=18000)
   checkview(p,entry,w,h);metrics={}
   if mob:metrics['sets_entry_height']=touch44(entry);metrics['sets_entry_font']=mobile_readable(entry)
   before=ev('persist958()')
   interact(entry,p,mob);assert ev("PANEL==='x'&&XK==='safe958'")
   setroot=p.locator('.set958');setroot.wait_for();checkview(p,setroot,w,h)
   assert ev('persist958()')==before
   ev("window.actions958=[];document.addEventListener('click',e=>{if(e.target.closest('.setbuttons958 button')){const p=persist958(),n=rng958;queueMicrotask(()=>window.actions958.push([p,persist958(),n,rng958]));}},true);1")
   cards=setroot.locator('.setcard958');assert cards.count()==2
   if mob:
    metrics['sets_note_font']=mobile_readable(setroot.locator('.setnote958'));metrics['sets_card_header_font']=mobile_readable(cards.locator('header'));metrics['sets_button_font']=mobile_readable(cards.locator('button'));metrics['sets_button_height']=touch44(cards.locator('button'))
   interact(cards.nth(0).locator('button').first,p,mob)
   assert ev('SET958.load()[0].items.armor')==9001
   capt=ev('window.actions958.at(-1)');assert capt[0]==capt[1] and capt[2]==capt[3],('native save event',capt[2:])
   # Use the actual game's native back and equip actions.
   interact(p.locator('#pBack26'),p,mob);assert ev("PANEL==='inv'")
   interact(p.locator('.bag5 [data-i="0"]'),p,mob)
   p.wait_for_function("qa958('SEL?.it===fixture958.b')")
   interact(p.locator('#tip [data-act="eq:armor"]'),p,mob)
   assert ev('P.eq.armor===fixture958.b')
   p.wait_for_function("qa958('GUN959.list().some(x=>x.gear.armor?.id===9002)')")
   if mob:
    close_tip=p.locator('.x593');close_tip.wait_for();interact(close_tip,p,mob);assert ev('SEL===null')
   engage=p.locator('[data-entry958]');engage.wait_for();interact(engage,p,mob)
   assert ev("PANEL==='x'&&XK==='safe958'")
   interact(cards.nth(1).locator('button').first,p,mob)
   assert ev('SET958.load()[1].items.armor')==9002
   if mob:metrics['sets_items_font']=mobile_readable(cards.locator('.setitems958 span'))
   stateB=json.loads(ev('state958()'));assert stateB['eq']['armor']==9002
   p.screenshot(path=str(out/f'{cls}-sets.png'))
   interact(cards.nth(0).locator('button').last,p,mob)
   assert ev('P.eq.armor===fixture958.a&&P.inv.includes(fixture958.b)&&!P.inv.includes(fixture958.a)')
   assert ev('P.gold===9000&&P.mats.demir===40&&P.cls!==fixture958.wrong.cls')
   stateA=json.loads(ev('state958()'))
   assert stateA['eq']['armor']==9001 and stateA['gold']==stateB['gold'] and stateA['mat']==stateB['mat'] and stateA['lvl']==stateB['lvl']
   # Apply B again, remove saved A in fixture, and confirm no partial load.
   interact(cards.nth(1).locator('button').last,p,mob);assert ev('P.eq.armor===fixture958.b')
   ev('P.inv.splice(P.inv.indexOf(fixture958.a),1);SEL=null;renderPanel()')
   assert cards.nth(0).locator('button').last.is_disabled()
   assert 'yanında değil' in cards.nth(0).inner_text();checkview(p,setroot,w,h)
   # Fault injection: native operations call save and the third operation throws
   # after altering gold. A/B must retain the exact persisted bytes, item
   # identities, current resources and state. All operations use synthetic QA.
   rollback=ev("""(()=>{P.inv.push(fixture958.a);save();const raw=localStorage.getItem(SAVEK),pre=persist958(),life=[P.hp,P.mp,P.es],orig=itemAction;let calls=0,res;
    itemAction=function(a){const r=orig.apply(this,arguments);save();if(++calls===3){P.gold-=70;throw Error('QA forced failure');}return r;};
    try{res=SET958.apply({items:{armor:fixture958.a.id,ring1:fixture958.r2.id,ring2:fixture958.r1.id}});}finally{itemAction=orig;}
    return {why:res.why,calls,same:persist958()===pre,raw:localStorage.getItem(SAVEK)===raw,life:JSON.stringify([P.hp,P.mp,P.es])===JSON.stringify(life),gear:P.eq.armor===fixture958.b&&P.eq.ring1===fixture958.r1&&P.eq.ring2===fixture958.r2&&P.inv.includes(fixture958.a)};})()""")
   assert rollback=={'why':'native','calls':3,'same':True,'raw':True,'life':True,'gear':True},rollback
   # Existing native level-up path; verify the true resulting level and stats.
   ev('for(let i=0;i<6&&P.lvl===16;i++)gainXp(xpNeed(P.lvl));SEL=null;closePanel();openPanel("pas","char");1')
   lv=ev('P.lvl');assert lv>16,lv
   link=p.locator('[data-entry959]');link.wait_for();p.wait_for_timeout(100)
   ev("document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew').forEach(x=>x.remove());1")
   if mob:metrics['journal_entry_height']=touch44(link);metrics['journal_entry_font']=mobile_readable(link)
   interact(link,p,mob);assert ev("PANEL==='x'&&XK==='diary959'")
   dia=p.locator('.diary959');dia.wait_for()
   latest=ev('GUN959.list().at(-1)');assert latest['lvl']==lv and latest['gear']['armor']['id']==9002
   snap=ev('statSnap()');assert latest['stats']['maxHp']==snap['maxHp'] and latest['stats']['armor']==snap['armor']
   assert dia.locator('.diaCard959').count()>=3
   if mob:
    metrics['journal_note_font']=mobile_readable(dia.locator('.diaNote959'));metrics['journal_title_font']=mobile_readable(dia.locator('h3'),14.9);metrics['journal_label_font']=mobile_readable(dia.locator('.diaStats959 small'));metrics['journal_value_font']=mobile_readable(dia.locator('.diaStats959 b'),12.9)
   p.screenshot(path=str(out/f'{cls}-diary.png'));checkview(p,dia,w,h)
   # Native smith/bench enhancement tab, not a simulated preview screen.
   ev("closePanel();openX('tezgah');1")
   interact(p.locator('#pTabs [data-tab="u"]'),p,mob)
   assert ev("PANEL==='x'&&XK==='tezgah'&&PTAB==='u'")
   prev=p.locator('.prev960');prev.wait_for();assert p.locator('.ug160 [data-ugo]').count()==1
   item=ev("(()=>{const L=upList160();return (L.find(x=>x.it.id===UG160.id)||L[0]).it.id})()")
   p.wait_for_timeout(100)
   before=ev('persist958()');q=ev('window.rng958')
   checked=ev("(()=>{const a=persist958(),n=rng958,L=upList160(),value=ONIZ960.preview((L.find(x=>x.it.id===UG160.id)||L[0]).it,P);return {value,same:persist958()===a&&rng958===n}})()")
   report=checked['value'];assert checked['same']
   assert report['chance']==100 and report['costs'][0]['need']==200
   assert '90 A / 2 A' in prev.inner_text() and '88 A' in prev.inner_text()
   assert ev('persist958()')==before
   if mob:
    metrics['forge_title_font']=mobile_readable(prev.locator('h3'),13.9);metrics['forge_label_font']=mobile_readable(prev.locator('small'));metrics['forge_value_font']=mobile_readable(prev.locator('strong'),12.9);metrics['forge_note_font']=mobile_readable(prev.locator('p'))
   checkview(p,prev,w,h);p.screenshot(path=str(out/f'{cls}-forge.png'))
   btn=p.locator('.ug160 [data-ugo]');assert not btn.is_disabled()
   oldGold=ev('P.gold');oldDemir=ev('P.mats.demir')
   interact(btn,p,mob)
   assert ev(f"upList160().find(x=>x.it.id==={item}).it.up")==1
   assert ev('P.gold')==oldGold-200 and ev('P.mats.demir')==oldDemir-2
   assert not err,err
   (out/f'{cls}-results.json').write_text(json.dumps({'first':stateA,'second':stateB,'journal':latest,'rollback':rollback,'forge':report,'upgraded':item,'errors':err,'readability':metrics},ensure_ascii=False,indent=2))
   print('PASS',cls,w,h,'native sets/gear roundtrip, missing guard, exact saved stats diary, no preview payment or RNG, real native +1 cost',flush=True)
