"""Actual generated game icon lookup A/B, native inventory markup parity and privacy."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[2]
baseline=os.getenv('KM_ICON48_BASE')=='1'
html=Path(os.getenv('KM_ICON48_HTML',root/'index.html')).read_text()
anchor='const baseOf=n=>{';assert html.count(anchor)==1
html=html.replace(anchor,anchor+'window.qaCounts48.base++;',1)
start=html.index('const KMI548=');idx=html.index('function selected(it){',start)
html=html[:idx]+html[idx:].replace('function selected(it){','function selected(it){window.qaCounts48.selected++;',1)
for module in ['KMART554','KMART556']:
 start=html.index('const '+module+'=')
 i=html.index(' const clean=s=>',start);j=html.index('\n',i);line=html[i:j];expr=line[line.index('=>')+2:-1];assert 'normalize' in expr
 html=html[:i]+' const clean=s=>{window.qaCounts48.clean++;return '+expr+';};'+html[j:]
i=html.rfind('})();');assert i>0
html=html[:i]+'window.qaIcon48=s=>eval(s);'+html[i:]
url='http://127.0.0.1:37648/?lang=tr'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
code=r"""(()=>{
 for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#dly5,#s1intro,#kmnew'))if(e.id!=='panel')e.style.setProperty('display','none','important');
 MODE='play';P=newPlayer(CLS,'QA Icon');Z=TOWN;P.lvl=35;ITAB='all';PANEL=null;SEL=null;P.eq={};P.inv=[];
 const supplied=FIXTURE;const slots=['weapon','armor','helm','gloves','boots','ring','amulet','belt'],limit=Math.min(144,INV_MAX);
 if(supplied)P.inv=supplied;else seeded(48003,()=>{for(let i=0;i<limit;i++){
  const it=makeGear(1+(i*11)%98,i%6,slots[i%slots.length]);if(!it)continue;
  it.id=90000+i;it.unid=i%6===0;if(it.unid)it.name='QA_SECRET_'+i;P.inv.push(it);
 }});
 calcStats();const actual=esyaIkon744;
 function old(it){
  const sil=esyaSiluet744(it);
  if(it?.kind==='gear'&&!it.unid){
   const tam=KMI548.exact(it);if(tam)return KMI548.draw(tam,it,sil);
   const secili=KMI548.selected(it);
   const ozel=it.uid||it.rar>=4||(typeof kmEmanetActive520==='function'&&kmEmanetActive520(it))||KMLOWER546.currentId?.(it,it.slot);
   if(!ozel){const a=secili?null:KMART556.find(it);if(a)return KMART556.draw(a,it,sil);const b=KMART554.find(it);if(b)return KMART554.draw(b,it,sil);}
   const aile=secili?null:KMI548.family(it);if(aile)return KMI548.draw(aile,it,sil);
  }
  const k=KMCATEGORY552.from(it);
  return k&&KMCATEGORY552.has(k[0])?KMCATEGORY552.draw(k[0],k[1],sil):'<span class="g744" aria-hidden="true"><span class="g744-b">'+sil+'</span></span>';
 }
 const state=JSON.stringify(P.inv), L=P.inv.slice();let first=[],second=[],before,after;
 const count=()=>({...window.qaCounts48});
 const zero=()=>{window.qaCounts48.base=window.qaCounts48.selected=window.qaCounts48.clean=0};
 zero();const t0=performance.now();
 for(let n=0;n<4;n++)for(const it of L)first.push(old(it));
 const oldTime=performance.now()-t0;before=count();const pages0=GORSEL744.isler.size;
 zero();const t1=performance.now();
 for(let n=0;n<4;n++)for(const it of L)second.push(actual(it));
 const newTime=performance.now()-t1;after=count();const pages1=GORSEL744.isler.size;
 const directSame=first.length===second.length&&first.every((h,i)=>h===second[i]);
 const proofHash=h12(second.map(h=>h.replace(/g744-s(\d+)/g,(_,i)=>'g744-url:'+GORSEL744.sayfalar[+i]?.u)).join('\u0000'));
 // Both paths warmed; alternate order to avoid first-run/JIT/asset-load bias.
 const warm={old:[],new:[]};
 for(let n=0;n<6;n++)for(const [k,f] of (n%2?[['new',actual],['old',old]]:[['old',old],['new',actual]])){
  const t=performance.now();for(let q=0;q<4;q++)for(const it of L)f(it);warm[k].push(performance.now()-t);
 }
 const hiddenSame=L.filter(it=>it.unid).every(it=>!actual(it).includes('QA_SECRET_'));
 // Exercise the same real native renderPanel entry twice, keeping the native
 // inventory state and cell buttons intact. Only QA temporarily selects the old resolver.
 openPanel('inv');
 const icons=()=>[...document.querySelectorAll('#pBody .bag5 button[data-i]')].map(e=>({id:e.dataset.i,aria:e.getAttribute('aria-label'),icon:e.querySelector('.g744')?.outerHTML||''}));
 let dom0,dom1;
 try{esyaIkon744=old;renderPanel();dom0=icons();esyaIkon744=actual;renderPanel();dom1=icons();}
 finally{esyaIkon744=actual;}
 return {fixture:L,n:L.length,comparisons:first.length,before,after,oldTime,newTime,pages0,pages1,directSame,hiddenSame,
  proofHash,warm,stateSame:state===JSON.stringify(P.inv),domSame:JSON.stringify(dom0)===JSON.stringify(dom1),cells:dom1.length,
  renderedArt:dom1.filter(e=>e.icon).length};
})()"""
with sync_playwright() as pw,pw.chromium.launch(**opts) as b:
 for cls,W,H,mob in [('sovalye',1152,700,False),('cadi',851,393,True)]:
  if os.getenv('KM_ICON48_CLS') not in (None,cls):continue
  with b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.add_init_script("""window.qaCounts48={base:0,selected:0,clean:0};localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Element.prototype.requestFullscreen=()=>Promise.reject('fixture');""")
   p.goto(url,wait_until='domcontentloaded',timeout=90000);p.wait_for_function("typeof qaIcon48==='function'")
   proof=os.getenv('KM_ICON48_WEB_PROOF')
   file=Path(proof+'-'+cls+'.json') if proof else None
   base=json.loads(file.read_text()) if file and not baseline else None
   result=p.evaluate('s=>qaIcon48(s)',code.replace('CLS',json.dumps(cls)).replace('FIXTURE',json.dumps(base['fixture'] if base else None)))
   print(cls,W,H,json.dumps({k:v for k,v in result.items() if k!='fixture'}),flush=True)
   assert result['n']>=40 and result['cells']==result['n'] and result['renderedArt']==result['n'],result
   assert result['directSame'] and result['hiddenSame'] and result['stateSame'] and result['domSame'],result
   assert result['pages0']==result['pages1'],result
   if not baseline:assert result['after']['base']<result['before']['base'] and result['after']['selected']<result['before']['selected'],result
   if file:
    if baseline:file.write_text(json.dumps(result))
    else:
     assert result['proofHash']==base['proofHash'],(result['proofHash'],base['proofHash'])
     assert result['after']['clean']<base['after']['clean'],(result,base)
   assert not err,err
