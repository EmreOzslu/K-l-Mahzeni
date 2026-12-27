import json, hashlib, pathlib, sys
from playwright.sync_api import sync_playwright
if len(sys.argv)!=4:
    raise SystemExit('usage: source_settings_boot_browser.py BASE_REPO CANDIDATE_REPO CHROME_EXECUTABLE')
BASE=pathlib.Path(sys.argv[1]); CAND=pathlib.Path(sys.argv[2]); EXE=sys.argv[3]
def emitted(root):
    x=(root/'index.html').read_text(); a=x.index('const SET={q:'); b=x.index('function qualityBoot489',a); assert x.count('const SET={q:')==1
    return x[a:b]
a,b=emitted(BASE),emitted(CAND)
old="try{Object.assign(SET,JSON.parse(localStorage.getItem('km2set')||'{}'));}catch(e){self.KH&&KH(e)}"
new="try{const d=JSON.parse(localStorage.getItem('km2set')||'{}');if(d&&typeof d==='object'&&!Array.isArray(d))for(const k of Object.keys(d))if(k!=='__proto__')SET[k]=d[k];}catch(e){self.KH&&KH(e)}"
assert a.count(old)==1 and a.replace(old,new)==b
normal=[({},''),({'q':'low','sound':False,'pick':0,'pdWin':0},''),({'q':'mid','kare':1,'fps':30,'future':{'flag':False,'zero':0,'arr':[1,None,'x']}},''),({'q':'high','bat':True,'lang':'tr','m584':{'hs':0}},'?lang=en'),({'q':'bad','fps':120,'bat14':True,'newBool':False},''),({'q':None,'kare':1,'fps':45,'constructor':'own','prototype':{'ok':True}},''),({'1':'numeric ordinary key','unknown':['a','b'],'q':'auto'},''),({'q':'auto','lang':'en','future':{'__proto__':{'nested':True},'x':2}},'')]
raws=['"abc"','[1,2,3]','{"q":"high","__proto__":{"inheritedFixture":true,"fps":30},"constructor":"own","unknown":{"x":0}}']
def capture(p):
    return p.evaluate('''()=>({settings:JSON.stringify(SET),descriptors:JSON.stringify(Object.getOwnPropertyDescriptors(SET)),keys:Object.keys(SET),locale:gameLanguage489(),quality:JSON.stringify(KARE03),storage:Object.entries(localStorage).sort(([a],[b])=>a.localeCompare(b)),ops:window.fixtureOps,prototypeIsNative:Object.getPrototypeOf(SET)===Object.prototype,inherited:SET.inheritedFixture===true,globalInherited:({}).inheritedFixture===true,hasOwnProto:Object.prototype.hasOwnProperty.call(SET,'__proto__')})''')
def run(browser,code,raw,query=''):
    context=browser.new_context(locale='tr-TR'); errors=[]; req=[]
    context.route('**/*',lambda route: route.fulfill(status=200,content_type='text/html',body='<!doctype html><html><body></body></html>') if route.request.url.startswith('http://settings-audit.invalid/') else route.abort())
    page=context.new_page();page.on('pageerror',lambda e: errors.append(str(e))); page.on('request',lambda r:req.append(r.url));url='http://settings-audit.invalid/'+query
    page.goto(url); page.evaluate('''raw=>{localStorage.setItem('km2set',raw);localStorage.setItem('km_net31','old');localStorage.setItem('km_t63','old');localStorage.setItem('unrelated','keep');localStorage.setItem('slot_fixture','KEEP_SLOT')}''',raw)
    stub='''(()=>{Object.defineProperty(navigator,'webdriver',{configurable:true,get:()=>false});window.APK10=false;window.fixtureOps=[];const proto=Storage.prototype;for(const k of ['getItem','setItem','removeItem']){const base=proto[k];proto[k]=function(...args){window.fixtureOps.push([k,String(args[0])]);return base.apply(this,args);};}HTMLCanvasElement.prototype.getContext=function(){return{RENDERER:1,getExtension:n=>n==='WEBGL_debug_renderer_info'?{UNMASKED_RENDERER_WEBGL:2}:n==='WEBGL_lose_context'?{loseContext(){}}:null,getParameter:()=> 'RTX 4090'};};})()'''
    page.evaluate(stub);page.add_script_tag(content=code);first=capture(page);page.evaluate('()=>{SET.preservedFixture={n:0,b:false};saveSet()}');second=capture(page);page.reload();page.evaluate(stub);page.add_script_tag(content=code);third=capture(page);assert not errors,errors;assert all(x.startswith('http://settings-audit.invalid/') for x in req);context.close();return [first,second,third]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=EXE,headless=True,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
    version=browser.version
    results=[]
    for i,(s,q) in enumerate(normal):
        raw=json.dumps(s,ensure_ascii=False,separators=(',',':'));x=run(browser,a,raw,q);y=run(browser,b,raw,q);assert x==y,f'normal parity failed {i}';results.append({'case':i+1,'stages':3,'same':True,'sha256':hashlib.sha256(json.dumps(x,sort_keys=True,ensure_ascii=False).encode()).hexdigest()})
    negative=[]
    for raw in raws:
        x=run(browser,a,raw);y=run(browser,b,raw);xx=json.loads(x[0]['settings']);yy=json.loads(y[0]['settings']);assert y[0]['prototypeIsNative'] and not y[0]['inherited'] and not y[0]['globalInherited'] and not y[0]['hasOwnProto'];assert not any(k.isdigit() for k in yy)
        if raw.startswith('{'):assert not x[0]['prototypeIsNative'] and x[0]['inherited'] and not x[0]['globalInherited'];assert yy['constructor']=='own' and yy['unknown']['x']==0 and yy['q']=='auto';kind='root_proto_key'
        else:assert any(k.isdigit() for k in xx);kind='non_record_string' if raw.startswith('"') else 'non_record_array'
        negative.append({'kind':kind,'legacy_demonstrated':True,'candidate_protected':True,'candidate_reload_native_prototype':y[2]['prototypeIsNative']})
    browser.close()
report={'browser':'Chromium '+version,'scope':'actual emitted index settings boot snippets; real Chromium localStorage, isolated fulfilled origin, renderer identity stub, no actual game or GPU','base_snippet_sha256':hashlib.sha256(a.encode()).hexdigest(),'candidate_snippet_sha256':hashlib.sha256(b.encode()).hexdigest(),'only_expected_assignment_line_changed':True,'normal_cases':len(results),'normal_stage_comparisons':len(results)*3,'normal_results':results,'negative_cases':negative,'page_errors':0,'external_network_requests':0}
print(json.dumps(report,indent=2))
