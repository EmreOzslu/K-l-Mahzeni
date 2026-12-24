"""Offline native settings/search/menu A/B. No physical-device FPS claim."""
from pathlib import Path
import os,json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
base=Path(os.environ.get('KM_BASE','/tmp/v10-pol45-base/index.html'))
out=Path(os.environ.get('KM_PROOF','/tmp/pol50-panels-proof'));out.mkdir(exist_ok=True)
url='http://127.0.0.1:39550/?lang=tr'
sample=r"""(()=>{
 const B=$('#pBody'), S=()=>JSON.stringify({inv:P.inv,eq:P.eq,settings:SET});
 openPanel('set');
 const snapshot=S(),qs=['ses','görsel','bloom','bloom','bloom','kamera','kamera','asdasdasd','asdasdasd','','','ses'];
 const mo=new MutationObserver(()=>{});mo.observe(B,{subtree:true,attributes:true});
 const c0=Element.prototype.querySelectorAll;let normVisits=0;
 Element.prototype.querySelectorAll=function(s){const a=c0.call(this,s);if(this===B&&s.startsWith('.clw'))normVisits+=a.length;return a};
 let t=performance.now();for(let i=0;i<35;i++)setNorm26(B);const normMs=performance.now()-t;
 Element.prototype.querySelectorAll=c0;
 mo.takeRecords();
 const snaps=[];let textReads=0;const td=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');
 Object.defineProperty(Node.prototype,'textContent',{...td,get:function(){if(B.contains(this))textReads++;return td.get.call(this)}});
 t=performance.now();
 for(let i=0;i<5;i++)for(const q of qs){setFind26(B,q);snaps.push([q,B.dataset.ashSettings,[...B.querySelectorAll('[data-t14],details.adv15,details.adv33,.clw,.li')].map(e=>[e.hidden,e.tagName==='DETAILS'?e.open:null]), B.querySelector('.nf26').style.display]);}
 const filterMs=performance.now()-t,mutations=mo.takeRecords().length;mo.disconnect();Object.defineProperty(Node.prototype,'textContent',td);
 setFind26(B,'');
 const r=B.querySelector('.pane616 [data-t14]');setFind26(B,'cacheqaz');
 const beforeLive=r.hidden,tnode=document.createTextNode(' cacheqaz');r.append(tnode);setFind26(B,'cacheqaz');const afterLive=!r.hidden;tnode.remove();setFind26(B,'cacheqaz');const liveMutation=beforeLive&&afterLive&&r.hidden;setFind26(B,'');
 const sq=B.querySelector('.sq26 input');sq.value='ses';sq.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true}));const settingsIME=SQ26.q!=='ses';
 sq.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'ses'}));const settingsCommit=SQ26.q==='ses';SQ26.q='';sq.value='';setFind26(B,'');
 if(S()!==snapshot)throw Error('settings mutated');
 hubToggle26();B.querySelector('[data-home617=all]')?.click();
 const h=()=>B.querySelector('#hq26');if(!h())throw Error('no hub');
 let renders=0,old=renderPanel;renderPanel=function(){renders++;return old.apply(this,arguments)};
 t=performance.now();for(let j=0;j<12;j++){h().value='beceri';h().dispatchEvent(new Event('input',{bubbles:true}));}
 const hubMs=performance.now()-t;renderPanel=old;
 const hub=[...B.querySelectorAll('[data-hub26]')].map(n=>n.dataset.hub26);
 const cards=[...B.querySelectorAll('[data-hub26]')];let fired='';cards[0].style.display='none';cards[0].onclick=()=>{fired='hidden'};cards[1].onclick=()=>{fired='visible'};
 h().dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',bubbles:true,cancelable:true}));const hubVisible=fired==='visible',hubRects=cards.map(c=>[c.getClientRects().length,getComputedStyle(c).visibility,c.disabled]);
 h().value='büyü';h().dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true}));const hubIME=HB26.q==='beceri';h().dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'büyü'}));const hubCommit=HB26.q==='büyü';
 // Actual search focus/rebuild tests on a disposable inventory.
 P.inv=Array.from({length:36},(_,i)=>({id:8000+i,kind:'gear',name:i%2?'Ateş Yüzüğü':'Kül Zırhı',base:i%2?'Yüzük':'Zırh',rar:2,slot:i%2?'ring':'armor',def:{armor:42},imp:{},mods:[{k:'life',v:8+i}],il:9}));
 P.eq={};calcStats();closePanel();openPanel('inv');
 const f=()=>B.querySelector('[data-sr120q]');
 const inp=(v,composing=false)=>{const e=f();e.value=v;e.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:composing}));};
 inp('ateş'); const hits=()=>B.querySelector('.sr120n')?.textContent;
 const oldHits=hits(),inv=JSON.stringify(P.inv);
 inp('zırh',true);const imeHeld=hits()===oldHits&&SR120.q[srKey120()]==='ateş';
 f().dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'zırh'}));const imeEnd=SR120.q[srKey120()]==='zırh';
 inp('123456789012345678901234567890abcd');const length=f().value.length;
 inp('ateş');f().focus();f().setSelectionRange(1,3,'backward');renderPanel();const focusSame=document.activeElement===f()&&f().selectionStart===1,rangeSame=f().selectionEnd===3&&f().selectionDirection==='backward';
 f().focus();openX('hub26');const focusCross=document.activeElement!==B.querySelector('[data-sr120q]');closePanel();openPanel('inv');
 f().focus();f().dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true}));const escape=PANEL==='inv'&&document.activeElement!==f();
 const clear=B.querySelector('.sr120x');clear.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:0}));const clearFocus=document.activeElement===f()&&f().value==='';
 if(JSON.stringify(P.inv)!==inv)throw Error('inventory mutated');
 inp('ateş');f().focus();const priorP=P;P=newPlayer('sovalye','QA2');P.inv=priorP.inv.slice();P.eq={};calcStats();SEL=null;renderPanel();const ownerClean=f().value===''&&SR120.q[srKey120()]===undefined;
 return {normVisits,normMs,filterMs,mutations,textReads,snaps,renders,hubMs,hub,hubRects,liveMutation,settingsIME,settingsCommit,hubVisible,hubIME,hubCommit,imeHeld,imeEnd,length,focusSame,rangeSame,ownerClean,focusCross,escape,clearFocus}
})()"""
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for name,path in [('base',base),('new',root/'index.html')]:
  html=path.read_text();idx=html.rfind('})();');html=html[:idx]+'window.qa50=s=>eval(s);'+html[idx:]
  for width,height,mob in [(1280,720,False),(851,393,True)]:
   with b.new_context(viewport={'width':width,'height':height},has_touch=mob,is_mobile=mob,service_workers='block') as c:
    c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort());c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
    p.goto(url,wait_until='domcontentloaded',timeout=90000);p.wait_for_function("typeof qa50==='function'")
    ev=lambda s:p.evaluate('s=>qa50(s)',s)
    ev("""for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#dly5,#s1intro,#kmnew'))if(e.id!=='panel')e.style.setProperty('display','none','important');MODE='play';P=newPlayer('sovalye','QA');Z=TOWN;document.querySelector('#hud').classList.remove('hide');hudLayout();true""")
    result=ev(sample);result['errors']=errors
    (out/f'{name}-{width}.json').write_text(json.dumps(result,ensure_ascii=False))
    print(name,width,{k:v for k,v in result.items() if k!='snaps'},flush=True)
for width in (1280,851):
 a=json.loads((out/f'base-{width}.json').read_text());b=json.loads((out/f'new-{width}.json').read_text())
 assert a['snaps']==b['snaps'] and a['hub']==b['hub'],width
 assert b['textReads']<a['textReads'] and b['normVisits']<a['normVisits'] and b['renders']<a['renders']
 assert all(b[k] for k in ('liveMutation','settingsIME','settingsCommit','hubIME','hubCommit','imeHeld','imeEnd','focusSame','rangeSame','ownerClean','focusCross','escape')) and b['length']==30,{k:v for k,v in b.items() if k!='snaps'}
 assert not b['errors'],b['errors']
print('Native desktop/mobile parity and isolated fixes PASS')
