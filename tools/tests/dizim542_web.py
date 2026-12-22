"""Real Chromium mobile hero GLBs and Three.js equip sandbox. No external requests."""
import os,threading,json
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(os.getenv('KM_542_ROOT',str(Path(__file__).resolve().parents[2])))
src=Path(os.getenv('KM_542_SOURCE',str(root/'src/js/x')))
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
page=(root/'index.html').read_text()
new=(src/'542_kalip_dengesi.js').read_text().strip()
# Only the in-memory fixture sees the pre/post factory references.
if os.getenv('KM_542_OVERLAY') and new not in page:
 assert new not in page and '542 · Ortak kalıp' not in page
 i=page.rfind('})();')
 page=page[:i]+'\n'+new+'\n'+page[i:]
assert page.count(new)==1,'Rebuild index.html before running this test'
page=page.replace(new,'const oldQA542={makeGear,makeChase,makeMythic};\n'+new+'\nconst liveQA542={makeGear,makeChase,makeMythic};\n')
i=page.rfind('})();')
page=page[:i]+'\nwindow.KMQA542=s=>eval(s);\n'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as http,sync_playwright() as w:
 threading.Thread(target=http.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{http.server_port}/'
 with w.chromium.launch(**opts) as b:
  for cls in os.getenv('KM_542_CLASSES','sovalye,cadi').split(','):
   ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
   with b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith("blob:"+url) or r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/ic12/' in r.request.url or r.request.url.endswith('antique_estoc.glb')) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""const raf542=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf542(cb);
     localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=60000)
    p.wait_for_function("()=>typeof KMQA542==='function'")
    ev=lambda s:p.evaluate('s=>KMQA542(s)',s)
    ev("SHIP176.pass=1;SET.k21cin=false;window.render542=render;render=()=>{};renderer.compile=()=>{};true")
    if os.getenv('KM_542_DIRECT'):
     ev(f"startGame(newPlayer('{cls}','Orin'),false);true")
    else:
     p.locator('#bNew').click(timeout=15000)
     p.locator(f'#clsCards [data-cls="{cls}"]').evaluate('el=>el.onclick({detail:1})')
     p.locator('#cName').fill('Orin')
     p.locator('#cGo').evaluate('el=>el.onclick()')
    p.wait_for_function("expr=>KMQA542(expr)",arg=f"MODE==='play'&&P.cls==='{cls}'&&!!P.rig?.kg170",polling=150,timeout=40000)
    print('entered',cls,flush=True)
    result=ev("""(()=>{
     const cls=P.cls,uid=UID,checks={},spreads={},types=new Set(),skins=new Set(),rows={},proof={},samples={},other=JSON.stringify([P.inv,P.eq]);
     const check=(ok,msg)=>{if(!ok)throw Error(msg)};
     const add=(k,n=1)=>checks[k]=(checks[k]||0)+n;
     const switchTo=t=>{({makeGear,makeChase,makeMythic}=t)};
     function batch(t){
      UID=314159;switchTo(t);
      let calls=0;
      const items=seeded(542,()=>{
       const rnd=Math.random,list=[];
       Math.random=()=>{calls++;return rnd()};
       for(const level of [1,2,10,25,40,60,80,100,101])for(const r of [0,1,2,3,4]){
        for(const sl of ['armor','weapon','helm','gloves','boots','belt','amulet','ring']){
         for(let k=0;k<(sl==='weapon'?112:24);k++)list.push(makeGear(level,r,sl));
        }
       }
       const special=list.length;
       for(const id of Object.keys(Y493.def))list.push(makeUnique(60,null,id));
       for(let k=0;k<12;k++){
        for(const sl of ['weapon','armor','helm']){
         list.push(makeMythic(80,sl,cls),makeDivine(85,sl),buy47(()=>makeGear(40,2,sl))());
        }
        for(const key of Object.keys(CHASE))list.push(makeChase(key,50));
       }
       try{P.cls='avci';for(let k=0;k<100;k++)list.push(makeGear(60,2,k%2?'weapon':'armor'));}finally{P.cls=cls}
       return {list,special};
      });
      return {...items,calls,last:UID};
     }
     const a=batch(oldQA542),b=batch(liveQA542);
     UID=uid;
     check(a.calls===b.calls&&a.last===b.last&&a.list.length===b.list.length,'RNG or UID drift');
     check(other===JSON.stringify([P.inv,P.eq]),'existing gear changed');
     for(let i=0;i<a.list.length;i++){
      const l=a.list[i],r=b.list[i],same=JSON.stringify(l)===JSON.stringify(r);
      if(i>=a.special||l.rar>3||l.il<2||l.il>100||l.uid||l.set||l.setId||l.fate||l.bound||l.cls&&l.cls!==cls||['ring','belt','amulet'].includes(l.slot)){
       check(same,'protected item '+JSON.stringify([l,r]));add('protected');continue;
      }
      const w=l.slot==='weapon',k=w?(cls==='sovalye'?'physFlat':'spellP'):l.def.armor?'armor':l.def.es?'es':'eva';
      const keys=w?[k]:Object.keys(l.def),path=w?'imp':'def';
      const x=l[path][k],y=r[path][k];
      if(x>0&&y>0){
       const b=baseOf(l.km222?.from||l.base),u=spreads[l.slot]||=[0,0,0];
       const expected=w?(b.imp[k][0]+b.imp[k][1])*.5*(FLATK.has(k)?tierM(l.il):1)*(1+l.bt*.1):
        DEFM[l.slot]*(1+l.bt*.18)*(b.d==='armes'?.6:1)*(k==='es'?6+l.il*1.7:12+l.il*4);
       u[0]++;u[1]+=Math.abs(x/expected-1);u[2]+=Math.abs(y/expected-1);
      }
      const after=JSON.parse(JSON.stringify(r));
      for(const key of keys){
       const before=l[path][key],now=r[path][key];
       if(now===before)continue;
       check(Number.isInteger(now)&&now>0&&Math.abs(now-before)<=before*.1,'cap '+[before,now]);
       after[path][key]=before;
      }
      check(JSON.stringify(l)===JSON.stringify(after),'metadata drift '+JSON.stringify([l,r]));
      check(itemValue(l)===itemValue(r),'sale');
      const look=t=>(cls==='sovalye'?OCAK451.choose({...t,unid:false},cls):CADI452.read({...t,unid:false}))?.id;
      check(look(l)===look(r),'finish mismatch');
      if(look(r))skins.add(look(r));
      if(x>0&&y>0&&[10,100].includes(l.il)&&[0,1,2,3].includes(l.rar)&&['weapon','armor','helm'].includes(l.slot)){
       const id=[l.slot,k,l.il].join(':');
       (rows[id]||=[]).push([x,y]);
      }
      if(!same){
       if(l.km222)add('renamed222');
       if(l.cadi452)add('cadi452');
       add('changed');add(l.slot);add('rar'+l.rar);
       if(w)types.add(l.m);
       if(l.il>=10&&l.rar===1&&(w||l.slot==='armor'||l.slot==='helm')&&(w||k==='armor')&&x!==y&&!proof[l.slot]){
        proof[l.slot]={l,r,k,x,y};
       }
       if(l.il===60&&l.rar===3&&!samples.orange)samples.orange=r;
      }
     }
     check(types.size===8,'weapon types '+Array.from(types));
     check(checks.renamed222>0&&skins.size>0,'skins');
     if(cls==='cadi')check(checks.cadi452>0,'Cadı finish');
     for(const k of ['gloves','boots','armor','helm','weapon','rar0','rar1','rar2','rar3'])check(checks[k]>0,k);
     check(Object.keys(proof).length===3,'native samples');
     const tempo=P.tempo418;P.tempo418={3:0,4:0};
     let emits=0;CAD418.emit(()=>emits++,samples.orange,0,0);
     check(emits===0,'418 object lost its mark');P.tempo418=tempo;
     for(const [sl,s] of Object.entries(spreads)){
      check(s[2]<s[1],sl+' spread not reduced');
      s[1]=+(100*s[1]/s[0]).toFixed(2);s[2]=+(100*s[2]/s[0]).toFixed(2);
     }
     const table={};
     for(const [id,pairs] of Object.entries(rows)){
      const quant=f=>{const s=pairs.map(q=>q[f]).sort((a,b)=>a-b);return [s.length,...[.1,.5,.9].map(x=>s[Math.floor(s.length*x)])]};
      table[id]=[quant(0),quant(1)];
     }
     const test=proof.weapon,craft=it=>seeded(37,()=>{
      const base=JSON.stringify([it.imp,it.def]);
      const c=JSON.parse(JSON.stringify(it));CRAFT523.doTemper(c);
      for(let i=0;i<12;i++)CRAFT523.doMasterwork(c);
      check(c.mw523===12&&c.tp523===1&&base===JSON.stringify([c.imp,c.def]),'523 base');
      return JSON.stringify(c.mods);
     });
     check(craft(test.l)===craft(test.r),'craft delta');
     P.inv=Object.values(proof).map(({l})=>l);
     save();const old=loadSave();
     check(JSON.stringify(old.inv)===JSON.stringify(P.inv),'old save changed');
     P.inv=Object.values(proof).map(({r})=>r);
     save();const now=loadSave();
     check(JSON.stringify(now.inv)===JSON.stringify(P.inv),'new save changed');
     const eq=P.eq;
     const view=it=>{P.eq={...eq,[it.slot]:it};calcStats();return [ST.atkBase,ST.inc.spell,ST.armor,ST.maxEs,gatherStats().armor]};
     for(const entry of Object.values(proof)){
      entry.prev=view(entry.l);entry.next=view(entry.r);
      const col=entry.k==='physFlat'?0:entry.k==='spellP'?1:4;
      check(Math.abs(entry.next[col]-entry.prev[col]-(entry.y-entry.x))<1e-4,'real stat '+JSON.stringify([entry.k,entry.prev,entry.next,entry.x,entry.y]));
     }
     P.eq=eq;calcStats();window.equipProof542=proof;
     return {n:a.list.length,uid:a.last,draws:a.calls,checks,types:[...types],skins:skins.size,spreads,table,
      equip:Object.values(proof).map(z=>[z.r.slot,z.r.base,z.k,z.x,z.y,z.prev,z.next,z.r.id])};
    })()""")
    print(json.dumps(result,ensure_ascii=False),flush=True)
    p.locator('#bInv').evaluate('e=>e.click()')
    p.wait_for_timeout(350)
    selector=lambda s:p.locator('#pBody '+s).first
    for sl,name,k,x,y,prev,post,key in result['equip']:
     selector('.bag5 [data-i="0"]').tap(timeout=18000)
     selector('[data-act="eq:'+sl+'"]').tap(timeout=18000)
     assert ev(f"P.eq.{sl}.id")==key,sl
     assert ev(f"P.eq.{sl}."+('imp' if sl=='weapon' else 'def')+'.'+k)==y
     ev('updatePlayerVisual(1/60);true')
    finishes=ev("""(()=>{
     const guard=()=>{calcStats();return JSON.stringify([P.eq,ST.atkBase,ST.inc.spell,ST.armor,ST.maxEs]);};
     const before=guard(),counts={};
     for(const [sl,adapter] of [['weapon',KMLOOK531],['armor',ARMOR539],['helm',KMHELM540]]){
      const it=P.eq[sl],options=adapter.options(P.cls,it);
      if(!options.length||!adapter.select(P.cls,it,options[0].id))throw Error('no compatible '+sl+' finish');
      counts[sl]=options.length;
     }
     updatePlayerVisual(1/60);
     if(before!==guard())throw Error('cosmetic affected power');
     return counts;
    })()""")
    print('appearance options, no power change',finishes,flush=True)
    assert ev("save();JSON.stringify(loadSave().eq)===JSON.stringify(P.eq)")
    assert not errors,errors
    print('PASS native bag equip + save/load',cls,flush=True)
