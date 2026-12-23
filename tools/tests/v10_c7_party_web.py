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
   pages=[];contexts=[];errors=[];trajectory=os.getenv('KM_C7_TRAJECTORY_ONLY')=='1'
   profiles=[('Host','sovalye',1000,640,False),('Guest','cadi',851,393,True)]
   for name,cls,w,h,mob in profiles[:1] if trajectory else profiles:
    ctx=browser.new_context(viewport={'width':w,'height':h},has_touch=mob,is_mobile=mob,service_workers='block');contexts.append(ctx)
    ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
    ctx.route_web_socket('**/*',lambda _:None)
    pg=ctx.new_page();pages.append(pg);pg.on('pageerror',lambda e:errors.append(str(e)))
    pg.add_init_script(INIT)
    if os.getenv('KM_C7_HTML'):
     pg.route(url+'index.html?lang=tr&c754=0',lambda r:r.fulfill(body=Path(os.environ['KM_C7_HTML']).read_text(),content_type='text/html; charset=utf-8'))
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
     ev("""window.reactionAudits7=[];const originalReaction7=TEP764.partyReactionApply;TEP764.partyReactionApply=function(z,m){const before=JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]]))),raw=localStorage.getItem(SAVEK),hp=Z.enemies.map(e=>e.hp);const r=originalReaction7.apply(this,arguments);reactionAudits7.push({applied:r,same:before===JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])))&&raw===localStorage.getItem(SAVEK)&&hp.every((h,i)=>h===Z.enemies[i].hp)});return r;};1""")
    print(name,'native town initialized',flush=True)
   host=pages[0]
   def ev(pg,s):return pg.evaluate('s=>__ev(s)',s)
   def ready(pg,n):
    pg.wait_for_function('n=>__ev("Z.kind===\'dungeon\'&&Z.floor==="+n)',arg=n,timeout=120000)
    pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=120000)
    ev(pg,CLEAN)
   if trajectory:
    traces={}
    for mode in ('host','solo'):
     enabled=str(mode=='host').lower()
     ev(host,f'NET.on={enabled};NET.host={enabled};NET.peers=[];NET.lock=1;enterFloor(2,4242);NET.lock=0;1')
     ready(host,2)
     if mode=='host':ev(host,'NET.peers=[peer7];onPeerOpen(peer7);q7.length=0;1')
     trace=ev(host,"""(()=>{
       const h=Z.tepL.find(h=>h.k===1),j=Z.brk.find(b=>b.kind==='testi764'&&!b.dead&&b.k==='su')||Z.brk.find(b=>b.kind==='testi764'&&!b.dead);
       const count=P.testi764||0,freeze=P.tep764?.buz||0,step=XTICK.find(f=>String(f).includes('h.yan')&&String(f).includes('S.bu'));
       seeded(733,()=>{breakProp(j);TEP764.deg('cold',h.x,h.z,.01);});const timers=[h.buz];
       for(let i=0;i<4;i++){step(.25);timers.push(h.buz);}
       return {jar:!!j.dead,jarDelta:(P.testi764||0)-count,freezeDelta:(P.tep764?.buz||0)-freeze,timers};
     })()""")
     assert trace=={'jar':True,'jarDelta':1,'freezeDelta':1,'timers':[9,8.75,8.5,8.25,8]},trace
     traces[mode]=trace
     if mode=='host' and ev(host,"typeof TEP764.partyReaction==='function'"):
      metrics=ev(host,"""(()=>{
       const tick=XTICK.find(f=>String(f).includes('lastGate')),step=XTICK.find(f=>String(f).includes('h.yan')&&String(f).includes('S.bu'));
       const nativeNow=performance.now.bind(performance),base=nativeNow()+1000;let now=base,checks=0,rng=0;const frames=[],sizes=[];
       const snap=()=>JSON.stringify({p:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),raw:localStorage.getItem(SAVEK),pools:TEP764.S.L,enemy:Z.enemies.map(e=>e.hp)});
       const capture=()=>{const state=snap(),random=Math.random;Math.random=()=>{rng++;return random();};try{tick();}finally{Math.random=random;}if(state!==snap())throw Error('host publication changed state');checks++;for(const raw of q7.splice(0))if(JSON.parse(raw).k==='react733'){frames.push(now-base);sizes.push(new TextEncoder().encode(raw).length);}};
       const own=Object.getOwnPropertyDescriptor(performance,'now');Object.defineProperty(performance,'now',{value:()=>now,configurable:true});
       try{
        q7.length=0;for(let i=0;i<=120;i++){now=base+i*1000/60;step(1/60);capture();}
        const active=frames.length,largest=Math.max(...sizes),smallest=Math.min(...sizes),gaps=frames.slice(1).map((x,i)=>x-frames[i]);
        for(let i=1;i<=5;i++){now=base+2000+i*250;capture();}
        return {active,unchanged:frames.length-active,largest,smallest,minGap:Math.min(...gaps),checks,rng};
       }finally{if(own)Object.defineProperty(performance,'now',own);else delete performance.now;}
      })()""")
      assert 7<=metrics['active']<=9 and metrics['unchanged']==0 and metrics['minGap']>=249.999 and metrics['rng']==0 and metrics['checks']==126,metrics
      print('REACTION_CADENCE',metrics,flush=True)
    assert not errors,errors
    print('NATIVE_HOST_SOLO_TRAJECTORY',json.dumps(traces,separators=(',',':')),flush=True)
    return
   guest=pages[1]
   def bridge(source,destination):
    packets=ev(source,'q7.splice(0)')
    for payload in packets:
     message=json.loads(payload)
     if os.getenv('KM_C7_OLD_HOST_ONLY')=='1' and message['k']=='pool733':
      message.pop('waterIntent',None);payload=json.dumps(message)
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
    if os.getenv('KM_C7_OLD_HOST_ONLY')=='1':
     jar=ev(guest,"(()=>{const j=Z.brk.find(b=>b.kind==='testi764'&&b.k==='su'&&!b.dead);if(!j)return null;P.x=j.x;P.z=j.z;return [j.x,j.z,j.k];})()")
     if not jar:continue
     jref="Z.brk.find(b=>b.kind==='testi764'&&b.k==='su'&&b.x==="+str(jar[0])+"&&b.z==="+str(jar[1])+")"
     before=ev(host,"JSON.stringify({p:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),raw:localStorage.getItem(SAVEK),hp:Z.enemies.map(e=>e.hp),water:TEP764.S.L})")
     ev(guest,'q7.length=0;1')
     effect=ev(guest,"(()=>{const j="+jref+",n=P.testi764||0;breakProp(j);return {dead:!!j.dead,count:(P.testi764||0)-n};})()")
     assert effect=={'dead':True,'count':1},effect
     assert not any(json.loads(m).get('k')=='water733' for m in ev(guest,'q7.splice(0)'))
     assert not ev(host,"!!("+jref+").dead")
     assert before==ev(host,"JSON.stringify({p:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),raw:localStorage.getItem(SAVEK),hp:Z.enemies.map(e=>e.hp),water:TEP764.S.L})")
     print('OLD_HOST_FALLBACK',floor,effect,'NO_INTENT_HOST_UNCHANGED',flush=True)
     assert not errors,errors
     return
    if os.getenv('KM_C7_GUEST_WATER_ONLY')=='1':
     # Dedicated two-context test: real near guest breakProp creates one intent,
     # no local reaction; host validates against the received native pose.
     jar=ev(guest,"(()=>{const j=Z.brk.find(b=>b.kind==='testi764'&&b.k==='su'&&!b.dead);if(!j)return null;P.x=j.x;P.z=j.z;NET.tps=-10000;netTick(0);return [j.x,j.z,j.k];})()")
     if not jar:continue
     guest_pose=ev(guest,'q7.splice(0)')
     poses=[json.loads(m) for m in guest_pose if json.loads(m).get('k')=='ps']
     assert poses,guest_pose
     for m in poses:ev(host,"netRecv(peer7,"+json.dumps(m)+");1")
     assert ev(host,'(()=>{const r=NET.remote[1];return !!r&&r.via===peer7&&r.alive&&r.zk===zoneKey();})()')
     snapshot="(()=>JSON.stringify({p:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),test:P.testi764||0,tep:P.tep764,ail:P.ail,raw:localStorage.getItem(SAVEK),hp:Z.enemies.map(e=>e.hp),pools:TEP764.S.L.map(h=>[h.x,h.z,h.r,h.k,h.tohum,h.omur,h.yan,h.buz,h.zt,h.bt]),jars:Z.brk.filter(b=>b.kind==='testi764').map(b=>!!b.dead)}))()"
     guest_before=ev(guest,snapshot)
     jref="Z.brk.find(b=>b.kind==='testi764'&&b.k==='su'&&b.x==="+str(jar[0])+"&&b.z==="+str(jar[1])+")"
     ev(guest,"(()=>{const j="+jref+";breakProp(j);breakProp(j);return 1;})()")
     intents=[json.loads(m) for m in ev(guest,'q7.splice(0)') if json.loads(m).get('k')=='water733']
     assert len(intents)==1 and ev(guest,snapshot)==guest_before,intents
     m=intents[0];assert m['jar']==jar
     stale_layout=next(q['seq'] for q in packets if q['k']=='pool733');assert stale_layout!=m['layout']
     base=ev(host,snapshot);packet=json.dumps(m)
     # Control host time for deterministic rejection matrix, without gameplay ticks.
     neg=ev(host,"(()=>{const m="+packet+",r=NET.remote[1],j="+jref+",p=peer7,old=performance.now.bind(performance);let now=old()+100;const own=Object.getOwnPropertyDescriptor(performance,'now');Object.defineProperty(performance,'now',{value:()=>now,configurable:true});const snap=()=>"+snapshot+";const baseline=snap(),results=[];const step=(peer,msg,prep,restore)=>{now+=200;r.t=now;const b=snap();if(prep)prep();netRecv(peer,msg);if(restore)restore();results.push(snap()===b);};try{step({open:true,pid:1},m);step(p,{...m,layout:m.layout+1});step(p,{...m,layout:"+str(stale_layout)+"});step(p,{...m,zone:'f99:99'});step(p,{...m,damage:999});step(p,{...m,jar:[-1,-1,'su']});step(p,m,()=>{r.dead=true;},()=>{r.dead=false;});step(p,m,()=>{r.t=now-1500;});const x=r.tx,y=r.tz;step(p,m,()=>{r.tx=-1;},()=>{r.tx=x;});step(p,m,()=>{r.tx=Z.start.x;r.tz=Z.start.z;},()=>{r.tx=x;r.tz=y;});const priorLength=TEP764.S.L.length;step(p,m,()=>{while(TEP764.S.L.length<34)TEP764.S.L.push({...TEP764.S.L[0]});},()=>{TEP764.S.L.length=priorLength;});let los=null;for(let i=0;i<24&&!los;i++){const a=i*Math.PI/12,lx=j.x+1.8*Math.cos(a),lz=j.z+1.8*Math.sin(a);if(cellAt(Z,Math.floor(lx),Math.floor(lz))!==0||!losClear(lx,lz,j.x,j.z))continue;for(let k=1;k<5;k++){const mx=Math.floor(lx+(j.x-lx)*k/5),mz=Math.floor(lz+(j.z-lz)*k/5);if((mx===Math.floor(lx)&&mz===Math.floor(lz))||(mx===Math.floor(j.x)&&mz===Math.floor(j.z)))continue;const idx=mz*Z.W+mx,v=Z.grid[idx];Z.grid[idx]=1;const blocked=!losClear(lx,lz,j.x,j.z);Z.grid[idx]=v;if(blocked){los={lx,lz,idx,v};break;}}}if(!los)throw Error('no LOS negative fixture');step(p,m,()=>{r.tx=los.lx;r.tz=los.lz;Z.grid[los.idx]=1;},()=>{r.tx=x;r.tz=y;Z.grid[los.idx]=los.v;});const oldVia=r.via;step(p,m,()=>{r.via={};},()=>{r.via=oldVia;});const oldG=p.gone;step(p,m,()=>{p.gone=true;},()=>{p.gone=oldG;});const h=TEP764.S.L[0],hx=h.x,hz=h.z,hy=h.yan;step(p,m,()=>{h.x=j.x;h.z=j.z;h.yan=2;},()=>{h.x=hx;h.z=hz;h.yan=hy;});return {checks:results,atomic:baseline===snap()};}finally{if(own)Object.defineProperty(performance,'now',own);else delete performance.now;r.t=performance.now();}})()")
     after_negative=ev(host,snapshot)
     if after_negative!=base:
      aa,bb=json.loads(base),json.loads(after_negative);print("NEG_SNAPSHOT_DIFF",[k for k in aa if aa[k]!=bb[k]],flush=True)
      if aa["p"]!=bb["p"]:print("NEG_PERSIST_DIFF",sorted(set(aa["p"])^set(bb["p"]))+sorted(k for k in set(aa["p"])&set(bb["p"]) if aa["p"][k]!=bb["p"][k]),flush=True)
     # Each native rejection and the complete matrix are checked in one JS task; unrelated browser intervals between eval calls are not attributed to a rejection.
     assert all(neg["checks"]) and len(neg["checks"])==15 and neg["atomic"],neg
     host.wait_for_timeout(3500)
     # Reissue actual guest native pose. Snapshot hero and reward state;
     # accepted world mutation may add a pool but no host player state or damage.
     ev(guest,'NET.tps=-10000;netTick(0);1')
     for raw in ev(guest,'q7.splice(0)'):
      if json.loads(raw).get('k')=='ps':ev(host,"netRecv(peer7,JSON.parse("+json.dumps(raw)+"));1")
     effect=ev(host,"(()=>{const m="+packet+",j="+jref+",before=JSON.parse("+snapshot+"),r0=Math.random;let rng=0;Math.random=()=>{rng++;return r0();};try{netRecv(peer7,m);netRecv(peer7,m);}finally{Math.random=r0;}const after=JSON.parse("+snapshot+");return {dead:!!j.dead,rng,reward:JSON.stringify(before.p)===JSON.stringify(after.p)&&before.raw===after.raw&&before.test===after.test&&JSON.stringify(before.tep)===JSON.stringify(after.tep)&&JSON.stringify(before.ail)===JSON.stringify(after.ail),hp:JSON.stringify(before.hp)===JSON.stringify(after.hp),pools:after.pools.length-before.pools.length,water:after.pools.some(h=>h[0]===j.x&&h[1]===j.z&&h[2]===1.7&&h[3]===1&&h[5]===16)};})()")
     assert effect=={'dead':True,'rng':0,'reward':True,'hp':True,'pools':1,'water':True},effect
     host.wait_for_timeout(300);ev(host,"XTICK.find(f=>String(f).includes('lastGate'))();1");bridge(host,guest)
     assert ev(guest,"!!("+jref+").dead") and ev(guest,"TEP764.S.L.some(h=>h.x==="+str(jar[0])+"&&h.z==="+str(jar[1])+"&&h.r===1.7&&h.k===1&&h.omur===16)")
     assert ev(guest,'reactionAudits7.every(a=>a.same)')
     # A disconnected peer with same pid cannot replay its old layout token.
     ev(host,"(()=>{const prior=peer7;peerGone(prior);window.peer7={mq:1,open:true,pid:KOLTUK733.al('qaGuest'),cid:'qaGuest'};NET.peers=[peer7];onPeerOpen(peer7);netRecv(prior,"+packet+");netRecv(peer7,"+packet+");return 1;})()")
     bridge(host,guest)
     assert ev(host,"!!("+jref+").dead") and ev(guest,"!!("+jref+").dead")
     print('GUEST_WATER',floor,'REJECT',neg,'EFFECT',effect,'REJOIN_NO_REPLAY',flush=True)
     assert not errors,errors
     return
    if floor==2:
     # Act on a native host pool and jar (not synthetic replacement geometry).
     dyn="""(()=>({pools:Z.tepL.map(h=>[h.x,h.z,h.r,h.k,h.tohum,h.omur,h.yan,h.buz,h.zt,h.bt]),jars:Z.brk.filter(b=>b.kind==='testi764').map(b=>[b.x,b.z,b.k,!!b.dead]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])}))()"""
     preHost,preGuest=ev(host,dyn),ev(guest,dyn)
     assert preHost==preGuest, 'initial static state not equal'
     before=ev(guest,"JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])))")
     hostAction=ev(host,"(()=>{const j=Z.brk.find(b=>b.kind==='testi764'&&!b.dead&&b.k==='su')||Z.brk.find(b=>b.kind==='testi764'&&!b.dead);const h=Z.tepL.find(h=>h.k===1);const before=P.testi764||0;breakProp(j);TEP764.deg('cold',h.x,h.z,.1);return {jar:[j.x,j.z,j.k],dead:!!j.dead,frozen:h.buz,count:(P.testi764||0)-before};})()")
     assert hostAction['dead'] and hostAction['frozen']>0 and hostAction['count']==1,hostAction
     host.wait_for_timeout(300)
     ev(host,"XTICK.find(f=>String(f).includes('lastGate'))();1")
     dynamicPackets=bridge(host,guest)
     postHost,postGuest=ev(host,dyn),ev(guest,dyn)
     resultDyn={'act':hostAction,'jarEqual':postHost['jars']==postGuest['jars'],'poolEqual':postHost['pools']==postGuest['pools'],'packetTypes':[m['k'] for m in dynamicPackets],'guestApplySame':ev(guest,'reactionAudits7.every(a=>a.same)')}
     print('DYNAMIC',json.dumps(resultDyn,separators=(',',':')),flush=True)
     if os.getenv('KM_C7_DYNAMIC_BASELINE')=='1':
      assert not resultDyn['jarEqual'] and not resultDyn['poolEqual'],resultDyn
      return
     assert resultDyn['jarEqual'] and resultDyn['poolEqual'] and resultDyn['guestApplySame'],resultDyn
     msg=next(m for m in dynamicPackets if m['k']=='react733')
     # Wrong sender, wrong zone, stale, unsupported version, malformed relative
     # duration and host-side spoof must not change world or player state.
     packet=json.dumps(msg)
     bad=ev(guest,"(()=>{const m="+packet+",prior=Z.partyReaction733,old=JSON.stringify(TEP764.S.L);netRecv({open:true,pid:0},{...m,seq:m.seq+1,pools:[]});netRecv(peer7,{...m,zone:'f777:777',seq:m.seq+1,pools:[]});netRecv(peer7,{...m,seq:m.seq-1,pools:[]});netRecv(peer7,{...m,version:2,seq:m.seq+1,pools:[]});const p=m.pools.map(a=>a.slice());p[0][7]=999;netRecv(peer7,{...m,seq:m.seq+1,pools:p});return [prior===Z.partyReaction733,old===JSON.stringify(TEP764.S.L)];})()")
     assert bad==[True,True],bad
     beforeHost=ev(host,dyn);ev(host,"netRecv(peer7,{..."+packet+",seq:999999,pools:[],dead:[]});1");assert ev(host,dyn)==beforeHost
     # Reconnect to the same floor: consumed host jar stays dead and no new reward.
     beforeCount=ev(guest,'P.testi764||0')
     ev(host,'onPeerOpen(peer7);1');bridge(host,guest)
     assert ev(guest,dyn)==postHost and ev(guest,'P.testi764||0')==beforeCount
     # A real host oil ignition is mirrored visually, but a recipient does not
     # send a second enemy-damage packet from its replicated burning tick.
     oil=ev(host,"(()=>{const h=Z.tepL.find(h=>h.k===0);if(!h)return null;TEP764.deg('fire',h.x,h.z,.01);return [h.x,h.z,h.yan];})()")
     assert oil and oil[2]>0,oil
     host.wait_for_timeout(300);ev(host,"XTICK.find(f=>String(f).includes('lastGate'))();1");bridge(host,guest)
     resultBurn=ev(guest,"(()=>{const h=Z.tepL.find(q=>q.k===0&&q.x==="+str(oil[0])+"&&q.z==="+str(oil[1])+"),e=Z.enemies.find(e=>!e.dead&&!e.ally&&e.nid!=null);if(!h||!e)return null;e.x=h.x;e.z=h.z;const before=e.hp;h.tik=0;q7.length=0;XTICK.find(f=>String(f).includes('h.yan')&&String(f).includes('S.bu'))(.51);return {owned:h.hostReaction764,burn:h.yan,unchanged:e.hp===before,damage:q7.map(JSON.parse).filter(m=>m.k==='dm').length};})()")
     assert resultBurn and resultBurn['owned'] and resultBurn['burn']>0 and resultBurn['unchanged'] and resultBurn['damage']==0,resultBurn
     print('DYNAMIC_GUARDS',bad,'BURN_NO_DUPLICATE',resultBurn,'RECONNECT_NO_REWARD',beforeCount,flush=True)
     # Preserve legitimate local guest accounting but never let a local-only
     # consumed jar become a fresh host-snapshot object/reward.
     localJar=ev(guest,"(()=>{const j=Z.brk.find(b=>b.kind==='testi764'&&!b.dead);if(!j)return null;const n=P.testi764||0;breakProp(j);return [j.x,j.z,j.k,!!j.dead,(P.testi764||0)-n];})()")
     assert localJar and localJar[3:] == [True,1],localJar
     assert ev(host,"Z.brk.some(b=>b.kind==='testi764'&&!b.dead&&b.x==="+str(localJar[0])+"&&b.z==="+str(localJar[1])+")")
     localCount=ev(guest,'P.testi764||0')
     transitions=ev(host,"(()=>{const h=Z.tepL.find(h=>h.k===1&&h.buz>0);if(!h)return null;TEP764.deg('fire',h.x,h.z,.01);TEP764.deg('light',h.x,h.z,.01);return [h.x,h.z,h.buz,h.bt,h.zt,TEP764.S.bu.length];})()")
     assert transitions and transitions[2]==0 and transitions[3]>0 and transitions[4]>0 and transitions[5]>0,transitions
     host.wait_for_timeout(300);ev(host,"XTICK.find(f=>String(f).includes('lastGate'))();1");lastDynamic=next(m for m in bridge(host,guest) if m['k']=='react733')
     assert ev(host,dyn)['pools']==ev(guest,dyn)['pools']
     assert ev(host,'TEP764.S.bu.map(b=>[b.x,b.z,b.r,b.t])')==ev(guest,'TEP764.S.bu.map(b=>[b.x,b.z,b.r,b.t])')
     assert ev(guest,"(P.testi764||0)==="+str(localCount)+"&&Z.brk.some(b=>b.kind==='testi764'&&b.dead&&b.x==="+str(localJar[0])+"&&b.z==="+str(localJar[1])+")")
     # Advance actual host reaction tick in bounded native 250ms steps;
     # temporary water/oil and steam expire, the recipient must drop them,
     # never recreate either consumed jar or a previous expired effect.
     elapsed=ev(host,"(()=>{const step=XTICK.find(f=>String(f).includes('h.yan')&&String(f).includes('S.bu'));const before=Z.tepL.filter(h=>h.omur<1e8).length;for(let i=0;i<92;i++)step(.25);return [before,Z.tepL.filter(h=>h.omur<1e8).length,TEP764.S.bu.length];})()")
     assert elapsed[1:]==[0,0],elapsed
     host.wait_for_timeout(300);ev(host,"XTICK.find(f=>String(f).includes('lastGate'))();1");lastDynamic=next(m for m in bridge(host,guest) if m['k']=='react733')
     assert ev(host,dyn)['pools']==ev(guest,dyn)['pools']
     assert ev(guest,'TEP764.S.bu.length')==0
     assert ev(guest,"(P.testi764||0)==="+str(localCount)+"&&Z.brk.some(b=>b.kind==='testi764'&&b.dead&&b.x==="+str(localJar[0])+"&&b.z==="+str(localJar[1])+")")
     print('STEAM_ELECTRIC',transitions,'EXPIRED',elapsed,'LOCAL_JAR_NOT_RESURRECTED',localCount,flush=True)
    if floor==5:
     # A previous-floor snapshot cannot overwrite the new floor, even with
     # a valid peer and larger sequence number.
     newBefore=ev(guest,dyn)
     ev(guest,"netRecv(peer7,{..."+json.dumps(lastDynamic)+",seq:999999});1")
     assert ev(guest,dyn)==newBefore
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
   reactions=ev(guest,'reactionAudits7');assert sum(a['applied'] for a in reactions)>=5 and all(a['same'] for a in reactions),reactions
   print('REACTION_APPLY_AUDIT',reactions,flush=True)
   assert not errors,errors
   failures=[(v['floor'],key) for v in findings for key in ('grid','start','water','jars','exit','lord','door') if not v[key]]
   print('MATCHING_FAILURES',failures,flush=True)
   assert not failures,failures

if __name__=='__main__':main()
