#!/usr/bin/env python3
"""Native game boot/catalog queries, actual generated pages A/B; no live account/storage keys beyond local fixture.
KM_CHROMIUM=/path/chrome python3 tools/tests/p45_03_items_web.py BASE CANDIDATE
"""
from pathlib import Path
import json,sys,os,hashlib
from playwright.sync_api import sync_playwright
P='src/js/oynanis/99zz_items11.js'; C='src/js/x/529_ekipman_koleksiyonu.js'
COUNTERS='window.__itemsQA03={baseRead:0,baseProbe:0,uniqueRead:0,uniqueProbe:0,catRead:0,catProbe:0,witchRead:0,witchProbe:0,legacyAlloc:0,shelfBuild:0};'
START="""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Date.now=()=>1730000000000;"""
def replace(s,a,b,n=1):
 assert s.count(a)==n,(a,s.count(a));return s.replace(a,b)
def instrument(root,candidate):
 html=(root/'index.html').read_text();mod=(root/P).read_text().strip();cat=(root/C).read_text().strip();
 if candidate:
  m=replace(mod,'L.map(b=>b.n)','L.map(b=>(__itemsQA03.baseRead++,b.n))');m=replace(m,'names.has(n)','(__itemsQA03.baseProbe++,names.has(n))');m=replace(m,'UNI.map(u=>u.id)','UNI.map(u=>(__itemsQA03.uniqueRead++,u.id))');m=replace(m,'ids.has(id)','(__itemsQA03.uniqueProbe++,ids.has(id))')
  c=replace(cat,'for(const e of list(cls))if(!index.has(e.id))index.set(e.id,e);','for(const e of list(cls)){__itemsQA03.catRead++;if(!index.has(e.id))index.set(e.id,e);}');c=replace(c,'return lookup.get(cls).get(id)||null;','return (__itemsQA03.catProbe++,lookup.get(cls).get(id))||null;');c=replace(c,"for(const e of CADI452.registry){const k=", "for(const e of CADI452.registry){__itemsQA03.witchRead++;const k=");c=replace(c,"return witchLegacy.get(kind+'-'+L+'-'+F)||null;","return (__itemsQA03.witchProbe++,witchLegacy.get(kind+'-'+L+'-'+F))||null;")
 else:
  m=replace(mod,'x=>x.n===n','x=>(__itemsQA03.baseRead++,x.n===n)',2);m=replace(m,'x=>x.id===id','x=>(__itemsQA03.uniqueRead++,x.id===id)');
  c=replace(cat,'e=>e.id===id','e=>(__itemsQA03.catRead++,e.id===id)');c=replace(c,'e=>e.slot===kind&&e.il===L&&e.f===F','e=>(__itemsQA03.witchRead++,e.slot===kind&&e.il===L&&e.f===F)')
 c=replace(c,'if(!shelf){','if(!shelf){__itemsQA03.shelfBuild++;');c=replace(c,'return {id,cls,kind,name:d.name,','__itemsQA03.legacyAlloc++;return {id,cls,kind,name:d.name,')
 html=replace(html,mod,COUNTERS+'\nwindow.__itemsBefore03=JSON.stringify({BASES,UNI});\n'+m+'\nwindow.__itemsAfter03=JSON.stringify({BASES,UNI,IV11});');html=replace(html,cat,c)
 return html
ACTION="""(()=>{const api=KMEQUIP200,c=__itemsQA03,boot={baseRead:c.baseRead,baseProbe:c.baseProbe,uniqueRead:c.uniqueRead,uniqueProbe:c.uniqueProbe};
 const validEmpty=api.list('avci').length===0,proto=['__proto__','constructor','toString'].map(k=>Array.isArray(api.list(k))&&api.list(k).length===0),cold=c.shelfBuild;
 const out=[],legacy=[],ids=[];for(const cls of ['sovalye','cadi']){
  const rows=api.list(cls);if(rows.length!==130)throw Error('rows');for(const d of rows){if(api.get(d.id)!==d)throw Error('identity');ids.push(d.id);out.push([d.id,d.cls,d.kind,d.name,d.tier]);}
  for(const d of cls==='sovalye'?OCAK451.designs:CADI452.registry){const id='old-'+cls+'-'+d.slot+'-'+(d.level||d.il)+'-'+d.f,old=api.get(id);if(!old||old.name!==d.name||old.tier!==(d.level||d.il)/10)throw Error('legacy');legacy.push([old.id,old.cls,old.kind,old.name,old.tier,old.legacy]);}}
 if(new Set(ids).size!==260||new Set(legacy.map(r=>r[0])).size!==300)throw Error('duplicates');
 const warm={...c};let miss=0;for(let rep=0;rep<10;rep++){
  for(const id of ids)if(!api.get(id))throw Error(id);
  for(const r of legacy)if(!api.canShow(r[0]))throw Error(r[0]);
  for(const id of ['knight-no-such','witch-no-such','sovalye-no-such','cadi-no-such','old-cadi-weapon-0-0','old-cadi-armor-50-5',null,42]){if(api.canShow(id)||api.get(id)!==null)throw Error('miss');miss++;}}
 const work=Object.fromEntries(Object.keys(c).map(k=>[k,c[k]-warm[k]]));
 const final=JSON.stringify({BASES,UNI});const rolls=seeded(40503,()=>{let calls=0;const rnd=Math.random;Math.random=()=>{calls++;return rnd()};UID=990000;const row=[];for(const cls of ['sovalye','cadi','avci','rahip']){P=newPlayer(cls,'QA');for(const il of [1,10,30,60])for(const rar of [0,1,2,3,4])for(const sl of ['weapon','armor','helm','ring'])row.push(makeGear(il,rar,sl));}return {row,calls};});
 return {boot,proto,validEmpty,cold,warm,work,miss,lists:JSON.stringify({out,legacy}),final,rolls:JSON.stringify(rolls),rollCount:JSON.parse(JSON.stringify(rolls)).row.length,before:window.__itemsBefore03,after:window.__itemsAfter03};})()"""
def run(browser,root,candidate):
 html=instrument(root,candidate);url='http://items03.test/index.html';ctx=browser.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block');ctx.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort());ctx.route_web_socket('**/*',lambda _:None)
 page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script(START);page.goto(url,wait_until='domcontentloaded',timeout=120000);page.wait_for_function("typeof __ev==='function'&&!!window.__itemsAfter03",timeout=60000);result=page.evaluate('s=>__ev(s)',ACTION);assert not errors,errors;ctx.close();return result

def main():
 with sync_playwright() as w,w.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
  a,c=[run(b,Path(p).resolve(),i==1) for i,p in enumerate(sys.argv[1:3])]
 for k in ['before','after','lists','final','rolls','rollCount','miss','validEmpty']:
  assert a[k]==c[k],k
 assert a['proto']==[False]*3 and c['proto']==[True]*3 and a['cold']==1 and c['cold']==0,(a['proto'],c['proto'],a['cold'],c['cold'])
 assert a['boot']['baseRead']>c['boot']['baseRead'] and a['boot']['uniqueRead']>c['boot']['uniqueRead']
 assert a['work']['catRead']>0 and c['work']['catRead']==0 and a['work']['witchRead']>0 and c['work']['witchRead']==0
 assert a['work']['legacyAlloc']==3000 and c['work']['legacyAlloc']==0
 def brief(x):return {k:x[k] for k in ['boot','proto','cold','warm','work','rollCount','miss']}
 print(json.dumps({'before':brief(a),'after':brief(c),'exact':{k:hashlib.sha256(a[k].encode()).hexdigest() for k in ['before','after','lists','final','rolls']},'rng':json.loads(a['rolls'])['calls']},ensure_ascii=False),flush=True)
if __name__=='__main__':main()
