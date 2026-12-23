#!/usr/bin/env python3
"""Native inventory search A/B, synthetic disposable saves without publishing."""
from pathlib import Path
import os,json,statistics
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_ROOT',str(Path(__file__).resolve().parents[2])))
html=(root/'index.html').read_text()
if os.getenv('KM_OLD') and os.getenv('KM_NEW'):
 s=Path(os.environ['KM_OLD']).read_text().strip();assert html.count(s)==1
 html=html.replace(s,Path(os.environ['KM_NEW']).read_text().strip())
out=Path(os.getenv('KM_UI_PROOF','/tmp/perf45-ui'));out.mkdir(parents=True,exist_ok=True)
i=html.rfind('})();');assert i>0
html=html[:i]+'window.qa45=s=>eval(s);'+html[i:]
url='http://127.0.0.1:39545/?lang=tr'
setup="""(()=>{
 for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#dly5,#s1intro,#kmnew'))if(e.id!=='panel')e.style.setProperty('display','none','important');
 MODE='play';P=newPlayer(CLS,'QA 45');Z=TOWN;ITAB='all';PANEL=null;SEL=null;
 P.lvl=16;P.maxFloor=11;P.gold=9000;P.eq={};P.inv=[];
 for(let i=0;i<144;i++)P.inv.push({id:9000+i,kind:'gear',name:i===1?'GIZLI OZEL METIN':i%2?'Ateş Yüzüğü':'Kül Zırhı',base:i===1?'Demir':i%2?'Yüzük':'Zırh',rar:2,slot:i%2?'ring':'armor',def:{armor:42},imp:{},mods:[{k:'life',v:18+i},{k:'fireRes',v:8+i},{k:'armor',v:16+i},{k:'coldRes',v:5+i}],il:9,unid:i===1});
 calcStats();
 const t=performance.now();openPanel('inv');const open_ms=performance.now()-t;
 window.saved45=()=>JSON.stringify(P.inv);window.search45={
  open_ms,
  run(q){const el=document.querySelector('[data-sr120q]');el.value=q;el.dispatchEvent(new Event('input',{bubbles:true}));return el},
  sample(){
   const el=document.querySelector('[data-sr120q]'), counts=[], queries=['ateş','yüzük','ateş yüzük','gizli ozel metin','tanımsız','demir','a','zırh','boş','','ateş','ateş'];
   const original=srText120;let reads=0;srText120=function(it){reads++;return original(it)};
   const mo=new MutationObserver(()=>{});mo.observe(document.querySelector('#pBody'),{subtree:true,attributes:true,attributeFilter:['class'],childList:true});
   const saved=saved45(), time=performance.now();
   for(let i=0;i<4;i++)for(const q of queries){
    const e=this.run(q);const hits=[...document.querySelectorAll('#pBody .sr120h')].map(n=>[n.dataset.sr120??null,n.textContent]);
    counts.push([q,document.querySelector('.sr120n').textContent,hits]);
    if(el!==e)throw Error('focus node replaced');
   }
   const ms=performance.now()-time,records=mo.takeRecords();mo.disconnect();srText120=original;
   if(saved!==saved45())throw Error('inventory changed');
   if(counts[3][2].some(x=>x[0]!==null))throw Error('secret revealed');
   return {open_ms,ms,reads,attr:records.filter(x=>x.type==='attributes').length,child:records.filter(x=>x.type==='childList').length,counts,items:document.querySelectorAll('[data-sr120]').length};
  }
 };return true})()"""
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROME'):opts['executable_path']=os.getenv('KM_CHROME')
with sync_playwright() as pw,pw.chromium.launch(**opts) as browser:
 for cls,w,h,mob in [('sovalye',1280,720,False),('cadi',851,393,True)]:
  with browser.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,service_workers='block',device_scale_factor=1) as ctx:
   ctx.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   ctx.route_web_socket('**/*',lambda _:None);p=ctx.new_page()
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Element.prototype.requestFullscreen=()=>Promise.reject('fixture');""")
   p.goto(url,wait_until='domcontentloaded',timeout=90000);p.wait_for_function("typeof qa45==='function'")
   ev=lambda s:p.evaluate('s=>qa45(s)',s)
   assert ev(setup.replace('CLS',json.dumps(cls)))
   result=ev('search45.sample()')
   assert result['items']>=30,result['items']
   print(cls,{k:v for k,v in result.items() if k!='counts'},flush=True)
   (out/(os.getenv('KM_AB','current')+'-'+cls+'.json')).write_text(json.dumps(result,ensure_ascii=False))
