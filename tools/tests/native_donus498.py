"""APK bridge lifecycle in Android-UA Chromium (not a physical WebView)."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[2]
html=(root/'index.html').read_text()
end=html.rfind('})();')
html=html[:end]+"window.lifecycleQA=s=>eval(s);"+html[end:]
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36 KulMahzeniAndroid/1'
with sync_playwright() as pw,pw.chromium.launch(**opts) as b:
 c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block')
 c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.is_navigation_request() else r.abort())
 c.route_web_socket('**/*',lambda _:None)
 p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script("""window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return 'tr-TR'}};
 const rf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:rf(cb);""")
 p.goto('http://lifecycle-test.invalid/?lang=tr',wait_until='domcontentloaded',timeout=45000)
 p.wait_for_function("()=>typeof lifecycleQA==='function'")
 data=p.evaluate("""()=>lifecycleQA(`(()=>{
  P=newPlayer('sovalye','Dönüş',0);P.gold=81;P.hp=22;MODE='play';
  P.pend={t:.1,fn(){}};const accepted=P.pend;
  const poison=()=>{
   INP.hold[0]=true;INP.mDown=true;INP.rDown=true;INP.forceAtk=true;INP.auto0=true;INP.lockE={};
   INP.keys.w=true;INP.mv.x=.8;INP.mv.z=-.6;INP.joy={id:12};IN9.ptr.add(12);CLK.kind='move';INP.pad={};INP.padAim=true;
   document.querySelector('#s0').classList.add('on');
  };
  const gone=()=>!INP.hold.some(Boolean)&&!INP.mDown&&!INP.rDown&&!INP.forceAtk&&!INP.auto0&&!INP.lockE&&
   !Object.keys(INP.keys).length&&!INP.mv.x&&!INP.mv.z&&!INP.joy&&!IN9.ptr.size&&!CLK.kind&&!INP.pad&&!INP.padAim&&
   !document.querySelector('#s0').classList.contains('on');
  poison();KMPause();const pause=gone()&&wake10.native&&loadSave()?.gold===81;
  const first=localStorage.getItem(SAVEK);
  P.gold=82;KMPause();const noDuplicate=localStorage.getItem(SAVEK)===first;
  const t=T,h=P.hp;NET.on=false;loop(performance.now());
  const frozen=T===t&&P.hp===h&&P.pend===accepted;
  FGOV.grace=0;poison();KMResume();const resumed=gone()&&!wake10.native&&FGOV.grace>performance.now();
  poison();window.dispatchEvent(new Event('blur'));const blur=gone();
  return {pause,noDuplicate,frozen,resumed,blur};
 })()`)""")
 assert all(data.values()),data
 assert not errors,errors
 print('PASS native pause, one save, frozen simulation, clean resume without visibilitychange, browser blur',flush=True)
