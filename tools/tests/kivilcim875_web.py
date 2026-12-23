#!/usr/bin/env python3
"""875 · Kıvılcım Oku sesi ve efekti gerçek oyunda. dovus770_web.py düzeneğinden.
Kullanım: kivilcim875_web.py --mod=ses|goruntu|hiz [--kok=paket klasörü] [--kat=2] [--eski] [--cikti=qa_out]
ses: gerçek zamanda atış serisi, çalan kayıtlar sayılır ve oyunun kendi ses çıkışı kaydedilir. goruntu: sanal saatle kare dizisi. hiz: eski/yeni A/B.
--kok ile açık demo paketi denenir. --eski: ?k875=0. Kareler ve kayıt günlüğe base64 yazılır."""
import base64,functools,http.server,io,json,os,re,subprocess,sys,threading
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
A=lambda k,v='':next((a.split('=',1)[1] for a in sys.argv if a.startswith('--'+k+'=')),v)
KOK=os.path.abspath(A('kok') or os.path.join(os.path.dirname(__file__),'../..'));HTML=open(KOK+'/index.html','rb').read();OUT=A('cikti','qa_out');os.makedirs(OUT,exist_ok=True)
MOD,ESKI,DEMO,KAT,LOG,Q=A('mod','ses'),'--eski' in sys.argv,bool(A('kok')),int(A('kat','2' if A('kok') else '3')),True,'mid';hata=[]
AD=('demo' if DEMO else 'oyun')+('_eski' if ESKI else '_yeni')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def ok(ad,v,ek=''):
    print('✔' if v else ('·' if ESKI else '✘'),ad,ek,flush=True)
    if not v and not ESKI: hata.append(ad)
def yaz(ad,b):
    v=base64.b64encode(b).decode()
    for i in range(0,len(v),6000): print(f'@@{AD}_{ad}@@{v[i:i+6000]}',flush=True)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
INIT="""{let s=77;window.__tohum=v=>{s=v};Math.random=()=>{s=Math.imul(s,48271)>>>0;s^=s>>>15;return(s>>>0)/4294967296};}
localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');localStorage.setItem('km2set',JSON.stringify({q:'%Q%',sound:%S%,k21cin:false,lang:'tr'}));
{const n=performance.now.bind(performance);window.__vt=null;performance.now0=n;performance.now=()=>window.__vt==null?n():window.__vt;const r=window.requestAnimationFrame.bind(window);window.__dur=0;window.__cb=[];window.requestAnimationFrame=c=>window.__dur?(window.__cb.push(c),0):r(c);}""".replace('%Q%',Q).replace('%S%','true' if MOD=='ses' else 'false')
KUR="""(()=>{const G=window;
G.adim=(n,f)=>{const R0=render;render=()=>{};try{for(let i=0;i<n;i++){f&&f(i);__vt+=33;__cb.length=0;loop(__vt);}}finally{render=R0;}__cb.length=0;return 1;};
G.temiz=()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){}BOON_OPEN=false;MODE='play';};
G.tam=()=>{P.dead=false;P.hp=ST.maxHp;P.mp=ST.maxMp;P.ail={ign:0,ignD:0,shock:0,chill:0,frozen:0};P.cds={};P.busy=0;P.act=null;P.pend=null;P.roll=0;P.whirl=null;P.leap=null;P.dashS=null;P.orbits=[];P.buff={};P.shield=0;};
G.bos=()=>{for(const e of Z.enemies){e.dead=9;if(e.rig){e.rig.root.visible=false;e.rig.root.parent&&e.rig.root.parent.remove(e.rig.root);}}Z.enemies.length=0;PROJ.length&&PROJ.slice().forEach(p=>scene.remove(p.m));PROJ.length=0;};
G.dogur=(t,dx,dz,o)=>{o=o||{};const e=spawnEnemy(Z,t,P.x+dx,P.z+dz,o.rar||0,{aggro:!!o.ag});if(!e)return null;e.rise=e.rise35=0;e.rise10=null;e.rig.root.position.y=0;e.max*=o.can||1;e.hp=e.max;if(o.don){e.spd=0;e.cd=99;e.k770don=1;}return e;};
G.tut=()=>{for(const e of Z.enemies)if(e.k770don){e.cd=99;e.act=null;}};
return 1})()"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'],executable_path=os.getenv('KM_CHROME') or None)
    c=b.new_context(viewport={'width':915,'height':422},is_mobile=True,has_touch=True,service_workers='block',bypass_csp=True)
    istek=[];c.route('**/*',lambda r:r.abort() if '127.0.0.1' not in r.request.url else (istek.append(r.request.url),r.continue_())[1])
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:300]));pg.on('console',lambda m:js.append(m.type+': '+m.text[:400]) if (m.type in('error','warning') and any(k in m.text for k in ('875','WebGLProgram','shader','ON '))) else None)
    pg.add_init_script(INIT);pg.goto(f"http://127.0.0.1:{srv.server_port}/index.html?lang=tr{'&k875=0' if ESKI else ''}",wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("if(typeof SHIP176!=='undefined')SHIP176.pass=1;if(typeof intro27Start!=='undefined')intro27Start=d=>{d&&d();return true};auInit();startGame(newPlayer('cadi','QA',0),true);1")
    W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=120000)
    ev(f"if(typeof FGOV!=='undefined')FGOV.grace=Infinity;ON.add('die',()=>true,9999,'qa');ON.add('hurt',()=>0,9999,'qa');P.lvl=12;calcStats();P.atl7={{}};for(let i=0;i<20;i++)P.atl7[i]='katedral';enterFloor({KAT},7);1")
    pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={KAT}\")&&"+W,timeout=120000);pg.wait_for_timeout(2500)
    ev('window.__dur=1,1');pg.wait_for_timeout(600);ev(KUR)
    ev("__vt=performance.now();temiz();tam();bos();adim(3);{let q=null,en=-1;for(let y=4;y<Z.H-4;y++)for(let x=7;x<Z.W-7;x++){let n=0;for(let i=-6;i<=6;i++)for(let j=-4;j<=4;j++)if(cellAt(Z,x+i,y+j)===0&&!blocked(x+i+.5,y+j+.5,.45))n+=Math.abs(i)<5?2:1;if(n>en){en=n;q=[x+.5,y+.5];}}window.orta=q;P.x=q[0];P.z=q[1];}adim(45);temiz();1")
    def kare():
        ev('render();1');return Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=88,timeout=90000))).convert('RGB')
    def levha(ad,kareler,sut=3,gen=600,kal=62):
        if not kareler: return
        w,h=kareler[0][1].size;y=int(h*gen/w);sat=(len(kareler)+sut-1)//sut;L=Image.new('RGB',(sut*gen,sat*y));d=ImageDraw.Draw(L)
        for i,(t,k) in enumerate(kareler):
            x0,y0=(i%sut)*gen,(i//sut)*y;L.paste(k.resize((gen,y),Image.LANCZOS),(x0,y0));d.rectangle((x0,y0,x0+8*len(t)+8,y0+14),fill=(0,0,0));d.text((x0+4,y0+1),t,fill=(255,255,255))
        f=f'{OUT}/{AD}_{ad}.jpg';L.save(f,quality=kal)
        if LOG:
            v=base64.b64encode(open(f,'rb').read()).decode()
            for i in range(0,len(v),6000): print(f'@@{AD}_{ad}@@{v[i:i+6000]}',flush=True)
    HEDEF="__tohum(31);bos();tam();P.load=['c_kivilcim','c_atestopu',null,null,null];P.x=orta[0];P.z=orta[1];P.face=Math.PI/2;adim(30,()=>temiz());{const M=[...new Set(ACTS[Z.act].mobs)];[[4.2,0],[5.4,1.3],[5.2,-1.4]].forEach(([x,z],i)=>dogur(M[i%3],x,z,{don:1,can:4000}));}adim(6,()=>{tut();temiz();});P.face=Math.PI/2;"
    if MOD=='ses':
        ev("SET.musVol=0;SET.sfxVol=1;SET.sound=true;volApply10();"+HEDEF+"1")
        pg.wait_for_function("()=>__ev(\"SMP.hit875a?.length===4&&SMP.hit875g?.length===3&&SMP.hit875y?.length===3&&SMP.hit875i?.length===4\")" if not ESKI else "()=>__ev('!!SND10.done||SND10.q.length<1||performance.now()-SND10.t0>25000')",timeout=60000)
        print('KAYIT',json.dumps(ev("({ctx:AU.ctx.state,hz:AU.ctx.sampleRate,bas:typeof KIV875==='undefined'?null:'aigy'.split('').map(k=>(SMP['hit875'+k]||[]).map(b=>[+b.duration.toFixed(3),+(KIV875.basla(b)*1000).toFixed(1),b.numberOfChannels])),eski:typeof SES774==='undefined'?null:(SMP.c774a||[]).map(b=>{const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.08)i++;return+(i/b.sampleRate*1000).toFixed(1)})})")),flush=True)
        # gerçek zaman: çizim kapalı, oyun döngüsü ve ses açık
        ev("""window.__dur=0;__vt=null;render=()=>{};window.KAYL=[];window.KAYR=[];{const s=AU.ctx.createScriptProcessor(4096,2,2);s.onaudioprocess=e=>{KAYL.push(e.inputBuffer.getChannelData(0).slice());KAYR.push(e.inputBuffer.getChannelData(1).slice());};AU.out.connect(s);s.connect(AU.ctx.destination);window.sp=s;}
         window.OL=[];{const _b=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(){let k='?';for(const q in SMP)if((SMP[q]||[]).includes(this.buffer)){k=q;break;}if(k==='?')k='sentez '+(this.buffer?.duration||0).toFixed(3);OL.push([+(AU.ctx.currentTime-window.t0||0).toFixed(3),k]);return _b.apply(this,arguments);};}
         window.t0=AU.ctx.currentTime;let kare=0;XTICK.push(()=>{kare++;if(kare===40){t0=AU.ctx.currentTime;KAYL.length=KAYR.length=OL.length=0;}tut();temiz();P.hp=ST.maxHp;P.face=Math.PI/2;const t=AU.ctx.currentTime-t0;if(kare>40&&P.busy<=0&&!P.act&&(t<5.2||t>7.6&&t<11))useSkill(0);window.kareN=kare;});requestAnimationFrame(loop);1""")
        pg.wait_for_function("()=>__ev('AU.ctx.currentTime-t0>13.5&&kareN>60')",timeout=60000,polling=300);r=ev("({kare:kareN,sure:AU.ctx.currentTime-t0,n:KAYL.length,S:typeof KIV875==='undefined'?null:KIV875.S,OL})");from collections import Counter
        C=Counter(k for _,k in r['OL']);A1=[t for t,k in r['OL'] if k in('hit875a','c774a','sentez 0.218')];print('SES',AD,json.dumps({'kare/sn':round(r['kare']/r['sure'],1),'S':r['S'],'sayi':C.most_common(14),'aralik':[round(y-x,2) for x,y in zip(A1,A1[1:])][:24]}),flush=True);print('SIRA',json.dumps(r['OL'][:60]),flush=True)
        h=ev("(()=>{const f=a=>{const n=a.length*4096,o=new Int16Array(n);a.forEach((x,i)=>{for(let j=0;j<4096;j++)o[i*4096+j]=Math.max(-1,Math.min(1,x[j]))*32767;});let s='';const u=new Uint8Array(o.buffer);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s);};return[AU.ctx.sampleRate,f(KAYL),f(KAYR)]})()")
        import array;L=array.array('h',base64.b64decode(h[1]));R=array.array('h',base64.b64decode(h[2]));V=array.array('h',[0]*(2*len(L)));V[0::2]=L;V[1::2]=R
        m=subprocess.run(['ffmpeg','-v','error','-f','s16le','-ar',str(int(h[0])),'-ac','2','-i','-','-b:a','112k','-f','mp3','-'],input=V.tobytes(),capture_output=True,check=True).stdout;yaz('ses.mp3',m);tepe=max(map(abs,V))/32767;print('TEPE',round(tepe,3),flush=True)
        if not ESKI:
            S=r['S'];ok('atış yeni kayıttan',C['hit875a']>=6,str(C['hit875a']));ok('isabet yeni kayıttan',C['hit875i']>=4);ok('üçüncü vuruş gök gürültüsü',C['hit875g']>=2,str(C['hit875g']));ok('yankı kuyruğu',C['hit875y']>=3);ok('eski kayıt karışmıyor',not C['c774a'] and not C['c774i'] and not C['sentez 0.218']);ok('hata yok',S['hata']==0);ok('ritim yığını sustu',not any(k=='crit' and t<5.2 and any(0<=y-t<.13 and z=='hit875a' for y,z in r['OL']) for t,k in r['OL']),str(S.get('ritim')));ok('kırpma yok',tepe<.999,str(tepe))
            ok('ses dosyaları iniyor',sum('kivilcim875' in u for u in istek)>=14)
    if MOD=='goruntu':
        ev(HEDEF+"1");K=[];t=0
        for a in range(3):
            ev("P.mp=ST.maxMp;P.busy=0;useSkill(0);1")
            for n in ((3,1,1,2,2,3,5) if a<2 else (3,1,1,2,2,2,2,3,4,5,6)):
                ev(f"adim({n},()=>{{tut();temiz();}})");t+=n;k=kare();
                if a!=1:K.append((f'{a+1}. ok  {t*.033:.2f}',k))
            ev("adim(4,()=>{tut();temiz();})");t+=4
        levha('dizi',K,3,720,74);print('GORUNTU',AD,json.dumps(ev("typeof KIV875==='undefined'?null:KIV875.S")),flush=True)
        if not ESKI: s=ev("KIV875.S");ok('damar çiziliyor',s['ark']>20 and s['hata']==0);ok('yankı halkası',s['yanki']>=3);ok('havuz sınırı',s['zirve']<=32)
        if not ESKI: ev("SET.nf12=true;1");ev("P.busy=0;useSkill(0);adim(12,()=>{tut();temiz();});1");k=kare();ok('sakin kipte hata yok',ev("KIV875.S.hata")==0);ev("SET.nf12=false;1")
    if MOD=='hiz':
        r=ev("(()=>{"+HEDEF+"""const J=[],C=[],D=[];for(let i=0;i<45;i++){P.mp=ST.maxMp;const t0=performance.now0();adim(1,()=>{tut();temiz();if(P.busy<=0)useSkill(0);});const t1=performance.now0();render();renderer.getContext().finish();const t2=performance.now0();J.push(t1-t0);C.push(t2-t1);D.push(renderer.info.render.calls);}
         const o=(a,q)=>+a.slice().sort((x,y)=>x-y)[Math.floor(a.length*q)].toFixed(2);return{js:[o(J,.5),o(J,.95)],cizim:[o(C,.5),o(C,.95)],cagri:[o(D,.5),o(D,.95)],prog:renderer.info.programs.length}})()""");print('HIZ',AD,json.dumps(r),flush=True)
        if not ESKI:
            q=ev("(()=>{const f=KIV875.S,t0=performance.now0();let n=0;KIV875.mesh&&0;return f.zirve})()");print('ark zirve',q,flush=True)
    ok('JS hatası yok',not js,str(js[:4]));b.close()
print('kivilcim875:','SORUN '+', '.join(hata) if hata else 'temiz');sys.exit(1 if hata else 0)
