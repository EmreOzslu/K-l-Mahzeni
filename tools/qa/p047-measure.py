from pathlib import Path
from json import dumps
from hashlib import sha256
from playwright.sync_api import sync_playwright
from argparse import ArgumentParser
cli=ArgumentParser(description='Local authorized Ashbelow QA fixture; no external network')
cli.add_argument('html',type=Path)
cli.add_argument('--assets',type=Path,action='append',default=[])
cli.add_argument('--chromium')
opts=cli.parse_args();base=opts.html
src=base.read_text()
print('fixture sha256',sha256(src.encode()).hexdigest(),flush=True)
i=src.rfind('})();\n</script>');assert i>0
probe=r"""
window.QA047={
 data:null,last:0,samples:null,
 init(){
  SET.startLoad473=false;SET.k21cin=false;SET.sound=false;SET.tut25=false;SHIP176.pass=1;
  save=()=>{};startGame(newPlayer('sovalye','QA',0),false);if(IN27.on)end27();P.prolog10=P.intro27=1;
  PRO10.on=PRO10.intro=IN27.on=DLG.on=false;modalClose();closePanel();
  const r=render, me=this;
  render=function(){
   const S=me.data;
   if(!S)return r.apply(this,arguments);
   const cover=LOADCARD297.paused(),t=performance.now();let done=false;
   try{const x=r.apply(this,arguments);done=true;return x;}finally{
    if(done&&S===me.data){
     const cpu=performance.now()-t;
     if(cover)S.cover.push({at:t-S.begin,renderCPU:cpu});
     if(!cover&&Z?.floor===1){
      if(S.first==null)S.first=t-S.begin;
      if(me.last)S.ms.push(t-me.last);
      S.cpu.push(cpu);me.last=t;
      if(S.ms.length>=S.n){S.done=true;me.data=null;}
     }
    }
   }
  };
 },
 info(){
  const gl=renderer.getContext(),d=gl.getExtension('WEBGL_debug_renderer_info');
  return {mode:MODE,kind:Z?.kind,alive:Z?.enemies.filter(e=>!e.dead).length,hp:P.hp,player:P.cls,q:SET.q,auto:FGOV.level,visible:!document.hidden,
   dpr:devicePixelRatio,w:gl.drawingBufferWidth,h:gl.drawingBufferHeight,renderer:gl.getParameter(d?d.UNMASKED_RENDERER_WEBGL:gl.RENDERER)};
 },
 stage(name,n,action){
  const S=this.data=this.samples={name,n,ms:[],cpu:[],cover:[],first:null,begin:performance.now(),done:false};this.last=0;
  if(action==='cold')enterFloor(1,8288);
 },
 contact(){
  const e=Z.enemies.find(e=>e.boss)||Z.enemies[0];
  if(!e)throw Error('no contact target');
  P.x=e.x-.7;P.z=e.z;P.hp=P.maxhp||P.hp;P.ifr=1e5;
  const x=P.x,z=P.z;
  return {x,z,type:e.t};
 },
 stress(){
  const {x,z}=this.contact(), t=Object.keys(ENEMY)[0];
  const count=Z.enemies.length;
  for(let i=0;i<24;i++){
   const a=(i%12)*Math.PI/6,r=i<12?2.25:3.25;
   spawnEnemy(Z,t,x+Math.cos(a)*r,z+Math.sin(a)*r,0);
  }
  return {before:count,after:Z.enemies.length,type:t};
 },
 summary(){
  const q=this.samples, p=(a,qt)=>{let s=[...a].sort((a,b)=>a-b);return s.length?+s[Math.ceil(s.length*qt)-1].toFixed(2):null;};
  const stats=a=>({n:a.length,p50:p(a,.5),p95:p(a,.95),p99:p(a,.99),max:p(a,1),over33:a.filter(x=>x>33).length});
  return {stage:q.name,done:q.done,firstUncoveredMs:q.first,firstCovered:q.cover[0]||null,coveredDraws:q.cover.length,renderSpacingMs:stats(q.ms),renderJsMs:stats(q.cpu),info:this.info()};
 }
};"""
html=src[:i]+probe+'\n'+src[i:]
url='http://127.0.0.1:58347/game'
dirs=opts.assets
args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-zygote']
with sync_playwright() as w,w.chromium.launch(executable_path=opts.chromium,args=args) as b:
 p=b.new_page(viewport={'width':851,'height':393},device_scale_factor=2,has_touch=True,is_mobile=True,user_agent='Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36')
 p.add_init_script("""window.WebSocket=class W{constructor(){this.readyState=3}close(){}send(){}};window.__kmVerifiedSaveScope={localQA:true};localStorage.km2set=JSON.stringify({q:'mid',lang:'tr'});localStorage.km_s1_seen='1';""")
 available,missing,errors=set(),set(),[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  if r.request.url==url:return r.fulfill(body=html,content_type='text/html')
  k=r.request.url.partition('58347/')[2].split('?')[0]
  if k.startswith('assets/'):
   for d in dirs:
    f=d/k
    if f.is_file():available.add(k);return r.fulfill(path=str(f))
   missing.add(k)
  return r.abort()
 p.route('**/*',serve)
 p.goto(url,wait_until='domcontentloaded',timeout=45000);p.wait_for_function('window.QA047',timeout=30000)
 p.evaluate('QA047.init()')
 for name,n,action,setup in [('cold-entry',12,'cold',None),('warm-contact',24,None,'QA047.contact()'),('stress-fight',24,None,'QA047.stress()')]:
  if setup:print('setup',name,p.evaluate(setup),flush=True)
  p.evaluate('([name,n,a])=>QA047.stage(name,n,a)',[name,n,action])
  if name=='stress-fight':
   # Original pointer/skill pipeline when held; no visibility/render or AI stubs.
   p.keyboard.down('Space')
  try:
   p.wait_for_function('()=>QA047.samples.done',timeout=35000,polling=300)
  except Exception as e: print('first failure',name,str(e),flush=True)
  r=p.evaluate('QA047.summary()')
  print(dumps(r,ensure_ascii=False),flush=True)
  if name=='stress-fight':p.keyboard.up('Space')
  if not r['done']:break
 print('asset fixture',len(available),'served',len(missing),'missing; page errors',errors,flush=True)
