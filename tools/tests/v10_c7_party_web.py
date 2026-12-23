#!/usr/bin/env python3
"""Two independent real game contexts; native party packets over local serialized bridge.

No live broker, accounts or physical devices. Shader prewarm/render and free-running
simulation are disabled in this QA fixture to make native floor generation repeatable.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os, json, threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
CHROME=os.getenv('KM_CHROMIUM') or os.getenv('KM_CHROME') or '/usr/bin/chromium'
class Server(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass

INIT="""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
localStorage.setItem('km_exp77','3');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,k21cin:false,startLoad473:false}));
Element.prototype.requestFullscreen=()=>Promise.reject('fixture');"""
CLEAN="""(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor,#soft64,#hi64').forEach(x=>x.remove());
try{modalClose()}catch(e){};BOON_OPEN=false;PANEL=null;MODE='play';P.dead=false;SET.k21cin=false;return 1;})()"""
SNAP="""(()=>{const key=i=>[i.kind,i.pk||'',i.x,i.z,!!i.hidden,!!i.used];const goal=navGoal11(Z);
return {floor:Z.floor,seed:Z.seed,zone:zoneKey(),dim:[Z.W,Z.H],grid:Array.from(Z.grid),
 rooms:Z.rooms?.length,start:[Z.start.x,Z.start.z],exit:Z.exitIt?key(Z.exitIt):null,
 lord:Z.lord?{x:Z.lord.x,z:Z.lord.z,dead:!!Z.lord.dead}:Z.partyGate733?.phase!=='none'&&Z.partyGate733?.gate?{x:Z.partyGate733.gate[0],z:Z.partyGate733.gate[1],dead:false}:null,
 door:Z.inter.filter(i=>i.kind==='bossdoor'||i.pk==='bossexit').map(key),
 water:(Z.tepL||[]).filter(i=>i.k===1).map(i=>[i.x,i.z,i.r,i.k]),
 jars:(Z.brk||[]).filter(i=>i.kind==='testi764').map(i=>[i.x,i.z,i.k,!!i.dead]),
 route:goal&&[goal.x,goal.z,goal.marker||'',!!goal.lordRoute11],
 waterRoute:WATER607.route(performance.now()).map(q=>[q.x,q.z]),
 gate:Z.partyGate733?{phase:Z.partyGate733.phase,door:Z.partyGate733.door,eligible:Z.partyGate733.hostCanEnter}:null,
 P:[P.x,P.z]};})()"""

def main():
 with ThreadingHTTPServer(('127.0.0.1',0),partial(Server,directory=ROOT)) as server, sync_playwright() as p:
  server.handle_error=lambda *a:None
  threading.Thread(target=server.serve_forever,daemon=True).start()
  url=f'http://127.0.0.1:{server.server_port}/'
  with p.chromium.launch(executable_path=CHROME,args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as browser:
   pages=[];contexts=[];errors=[]
   for name,cls,w,h,mob in [('Host','sovalye',1000,640,False),('Guest','cadi',851,393,True)]:
    ctx=browser.new_context(viewport={'width':w,'height':h},has_touch=mob,is_mobile=mob,service_workers='block');contexts.append(ctx)
    ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
    ctx.route_web_socket('**/*',lambda _:None)
    pg=ctx.new_page();pages.append(pg);pg.on('pageerror',lambda e:errors.append(str(e)))
    pg.add_init_script(INIT)
    pg.goto(url+'index.html?lang=tr&c754=0',wait_until='domcontentloaded',timeout=150000)
    pg.wait_for_function("()=>!!window.__ev&&typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev=lambda s:pg.evaluate('s=>__ev(s)',s)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};warm17=()=>{};warmRig17=()=>{};isit674=()=>{};renderer.compile=()=>{};render=()=>{};FGOV.grace=Infinity;SET.startLoad473=false;1")
    ev(f"startGame(newPlayer('{cls}','C7 {name}',0),false);1")
    pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P.rig\")",timeout=120000)
    ev("FGOV.grace=Infinity;P.lvl=12;calcStats();SET.k21cin=false;K21.go=1;HAZIR297.kur(null);loop=()=>{};1")
    ev(CLEAN)
    ev(f"""window.q7=[];sendP=(peer,m)=>q7.push(typeof m==='string'?m:JSON.stringify(m));
      NET.on=true;NET.host={str(name=='Host').lower()};NET.pid={0 if name=='Host' else 1};NET.room='QAAA';NET.code='QAAA1';
      NET.peers=[];NET.remote={{}};window.peer7={{mq:1,open:true,pid:{1 if name=='Host' else 0},cid:'qaGuest'}};1""")
    if name=='Guest':
     ev("""window.poolAudits7=[];const originalPool7=TEP764.partyApply;TEP764.partyApply=function(z,m){const before=JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]]))),raw=localStorage.getItem(SAVEK);const r=originalPool7.apply(this,arguments);poolAudits7.push({applied:r,same:before===JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])))&&raw===localStorage.getItem(SAVEK)});return r;};1""")
    print(name,'native town initialized',flush=True)
   host,guest=pages
   def ev(pg,s):return pg.evaluate('s=>__ev(s)',s)
   def ready(pg,n):
    pg.wait_for_function('n=>__ev("Z.kind===\'dungeon\'&&Z.floor==="+n)',arg=n,timeout=120000)
    pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=120000)
    ev(pg,CLEAN)
   def bridge(source,destination):
    packets=ev(source,'q7.splice(0)')
    for payload in packets:
     message=json.loads(payload)
     if message['k']=='pool733' and message['pools']:
      # A malformed same-sequence packet and wrong host cannot poison
      # a subsequent genuine packet, including during deferred floor loading.
      bad={**message,'pools':[[-5,-5,2,1,.5]]}
      ev(destination,"netRecv(peer7,"+json.dumps(bad)+");netRecv({open:true,pid:0},"+json.dumps(message)+");1")
     ev(destination,"netRecv(peer7,JSON.parse("+json.dumps(payload)+"));1")
    return [json.loads(x) for x in packets]
   findings=[]
   for floor,seed in [(2,4242),(5,95601),(12,733123)]:
    ev(host,f'NET.peers=[];NET.lock=1;enterFloor({floor},{seed});NET.lock=0;1');ready(host,floor)
    ev(guest,'NET.peers=[peer7];1')
    ev(host,'NET.peers=[peer7];onPeerOpen(peer7);1')
    packets=bridge(host,guest);ready(guest,floor)
    assert any(m['k']=='wel' for m in packets),packets
    assert any(m['k']=='fl' and m['f']==floor and m['seed']==seed for m in packets),packets
    assert ev(guest,'NET.pid')==1
    a,b=ev(host,SNAP),ev(guest,SNAP)
    assert len(a['water'])>0 and len(b['water'])>0, 'no active water examined'
    assert ev(guest,'!Z.lord&&!Z.inter.some(i=>i.kind===\'bossdoor\')'), 'guest gained interactive boss authority'
    assert ev(guest,'!!Z.partySync764'), 'host pool packet not applied'
    assert ev(guest,'poolAudits7.every(a=>a.same)'), 'pool apply changed persisted state'
    assert a['seed']==b['seed']==seed and a['zone']==b['zone'],(a['zone'],b['zone'])
    result={'floor':floor,'rooms':[a['rooms'],b['rooms']],'grid':a['grid']==b['grid'] and a['dim']==b['dim'],'start':a['start']==b['start'],
      'water':a['water']==b['water'],'jars':a['jars']==b['jars'],'waterHost':a['water'],'waterGuest':b['water'],
      'exit':a['exit']==b['exit'],'lord':a.get('lord')==b.get('lord'),'door':a['door']==b['door'],
      'routeHost':a['route'],'routeGuest':b['route'],'waterRouteHost':a['waterRoute'],'waterRouteGuest':b['waterRoute']}
    if floor==5:assert a['route']==b['route'] and a['waterRoute']==b['waterRoute'] and a['route'],result
    print('FLOOR',json.dumps(result,separators=(',',':')),flush=True);findings.append(result)
    # Transient loss: actual seat retention and native same-floor welcome packets
    ev(guest,'window.zoneBefore7=Z;1')
    seat=ev(host,"peerGone(peer7);const held=KOLTUK733.H.get('qaGuest');const pid=KOLTUK733.al('qaGuest');window.peer7={mq:1,open:true,pid,cid:'qaGuest'};NET.peers=[peer7];onPeerOpen(peer7);[held?.pid,pid]")
    assert seat==[1,1],seat
    frames=bridge(host,guest)
    assert any(m['k']=='wel' and m['pid']==1 for m in frames)
    assert ev(guest,'Z===zoneBefore7&&NET.pid===1'), 'same floor rebuilt or changed identity'
    assert ev(guest,SNAP)==b,'duplicate welcome altered native floor'
    print('REJOIN',floor,'same player number and same native floor object',flush=True)
    if floor==5:
     # Native host creates the actual visual gate; the guest receives a
     # read-only representation, no local interactive bossdoor/reward.
     ev(host,'lordSpawn(Z);1')
     ev(host,"XTICK.find(f=>String(f).includes('lastGate'))();1")
     if not ev(host,"q7.some(s=>JSON.parse(s).k==='gate733')"):
      host.wait_for_timeout(300);ev(host,"XTICK.find(f=>String(f).includes('lastGate'))();1")
     before=ev(guest,"JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])))")
     doorPackets=bridge(host,guest)
     descriptor=next(m for m in doorPackets if m['k']=='gate733')
     assert descriptor['door'] and descriptor['hostCanEnter']
     assert ev(guest,'navGoal11(Z)===navGoal11(Z)'), 'guest route memo missing'
     assert ev(guest,"!!Z.partyGate733?.door&&Z.partyGate733.hostCanEnter&&!Z.lord&&!Z.inter.some(i=>i.kind==='bossdoor')&&!Z.lordArena")
     visual=ev(guest,"(()=>{const [x,y]=Z.partyGate733.gate;return Z.group.children.filter(g=>g.position.x===x&&g.position.z===y&&g.userData?.tor&&g.userData?.rn).length;})()")
     assert visual==1,visual
     assert ev(guest,"JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])))")==before
     # Wrong peer, wrong zone, stale sequence, malformed coordinates. All leave
     # guest authoritative preview and static pool layout untouched.
     attack=ev(guest,"(()=>{const old=Z.partyGate733,pool=JSON.stringify(Z.tepL.map(h=>[h.x,h.z,h.r,h.k]));const data="+json.dumps(descriptor)+";netRecv({open:true,pid:0},{...data,seq:data.seq+1,phase:'none'});netRecv(peer7,{...data,zone:'f777:777',seq:data.seq+1,phase:'none'});netRecv(peer7,{...data,seq:data.seq-1,phase:'none'});netRecv(peer7,{...data,seq:data.seq+1,gate:[-5,-5]});netRecv(peer7,{k:'pool733',zone:'f777:777',seq:999,pools:[],jars:[]});return [Z.partyGate733===old,JSON.stringify(Z.tepL.map(h=>[h.x,h.z,h.r,h.k]))===pool];})()")
     assert attack==[True,True],attack
     # Repeated welcome never creates another door or reinitializes jars.
     ev(host,'onPeerOpen(peer7);1');bridge(host,guest)
     assert ev(guest,"(()=>{const [x,y]=Z.partyGate733.gate;return Z.group.children.filter(g=>g.position.x===x&&g.position.z===y&&g.userData?.tor&&g.userData?.rn).length;})()")==1
     assert ev(guest,"JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])))")==before
     print('GATE visual only, host eligibility, stale/wrong peer/wrong zone/malformed ignored, no guest reward',flush=True)
   # Expired and deliberate leave must not reserve old seat.
   state=ev(host,"(()=>{const prev=Date.now;const p={mq:1,open:true,pid:1,cid:'expiry'};peerGone(p);const held=KOLTUK733.H.has('expiry');try{Date.now=()=>prev()+61000;KOLTUK733.bos();}finally{Date.now=prev;}const expired=!KOLTUK733.H.has('expiry');const q={mq:1,open:true,pid:2,cid:'explicit',bye733:1};peerGone(q);return [held,expired,!KOLTUK733.H.has('explicit')];})()")
   assert state==[True,True,True],state
   print('SEATS',state,flush=True)
   audit=ev(guest,'poolAudits7');assert sum(a['applied'] for a in audit)==3 and all(a['same'] for a in audit),audit
   print('POOL_APPLY_AUDIT',audit,flush=True)
   assert not errors,errors
   failures=[(v['floor'],key) for v in findings for key in ('grid','start','water','jars','exit','lord','door') if not v[key]]
   print('MATCHING_FAILURES',failures,flush=True)
   assert not failures,failures

if __name__=='__main__':main()
