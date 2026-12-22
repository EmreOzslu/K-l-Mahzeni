"""V9-B25 · bozuk ve sahte kayıt, sahte tablo satırı, bulut çakışması (iki cihaz) ve bulut KAPALIYKEN tek istek gitmediği."""
import sys
from ad710_ortak import kos
G = "const wait=ms=>new Promise(r=>setTimeout(r,ms));const temiz=()=>{document.querySelectorAll('.modal').forEach(x=>x.remove())};"
SAHTE = """window.__ist=[];const D={};window.__D=D;let up=1;accOn=()=>true;accReady=()=>true;accUI=()=>{};accStore=()=>{};ACC.uid='u1';ACC.busy=0;accFS=async(p,o)=>{const m=o&&o.method||'GET';__ist.push(m+' '+p);const[a,q]=p.split('?');if(m==='GET'){if(a==='')return{fields:{}};return{documents:Object.keys(D).map(k=>({name:'x/'+k,fields:D[k].f,updateTime:D[k].up}))}}
  if(a==='')return{};const k=a.split('/').pop(),w=/updateTime=([^&]+)/.exec(q||'');if(w&&(!D[k]||D[k].up!==decodeURIComponent(w[1])))throw new Error('FAILED_PRECONDITION');D[k]={f:JSON.parse(o.body).fields,up:'v'+(++up)};return{updateTime:D[k].up}};"""
def mk(acik):
    async def f(t):
        J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
        if not acik:
            r = await J("""P.lvl=12;P.gold=100;P.inv.length=0;save();P.gold=500;P.inv.push(makeGear(9,2,'ring'));for(let i=0;i<100;i++){await wait(100);const q=JSON.parse(localStorage.getItem(SAVEK)||'{}');if(q.gold===500&&q.lvl===12)break;}const iyi=localStorage.getItem(SAVEK);const o={};const den=(ad,f)=>{const d=JSON.parse(iyi);f(d);localStorage.setItem(SAVEK,typeof d==='string'?d:JSON.stringify(d));let p=null;try{p=loadSave()}catch(e){o[ad]='ÇÖKTÜ '+e.message;return}o[ad]=p?[p.lvl,p.gold,p.maxFloor,p.kirli735||0,(p.karantina735||[]).length,p.inv.length]:null;};
             const e=makeGear(10,3,'weapon');
             den('temiz',d=>{});o.iyi=JSON.parse(iyi).gold;den('altin',d=>{d.gold=9e9});den('seviye',d=>{d.lvl=9999});den('nan',d=>{d.gold=null;d.lvl='x';d.maxFloor=-4});den('esya',d=>{d.inv.push({kind:'gear',rar:5,slot:'weapon',il:99999,mods:[]},{kind:'gear',rar:2,slot:'weapon',il:5,mods:[{v:1e12}]},{kind:'gear',rar:77})});den('ad',d=>{d.inv.push(Object.assign(JSON.parse(JSON.stringify(e)),{name:'<img src=x onerror=1>'}))});
             localStorage.setItem(SAVEK,iyi.slice(0,200));let y;try{y=loadSave();o.yarim=y?'açıldı':'yok'}catch(e){o.yarim='ÇÖKTÜ '+e.message}localStorage.setItem(SAVEK,iyi);return o""")
            t.ok(r['temiz'][3] == 0 and r['temiz'][:2] == [12, r['iyi']], f'temiz kayıt temiz sayılır {r["temiz"]}')
            t.ok(all(isinstance(r[k], list) and r[k][3] == 1 for k in ('altin', 'seviye', 'nan', 'esya', 'ad')) and r['seviye'][0] <= 100 and r['nan'][0] == 1 and r['nan'][2] >= 1 and r['esya'][4] == 3 and r['ad'][4] == 1 and r['yarim'] == 'yok', f'sahte ve bozuk kayıt işaretlenir, onarılır, oyun çökmez {r}')
            r = await J("""const w=weekNo(),g=Math.floor(Date.now()/864e5),k=['deri','tas'],y=LANET730.yuk(k),iy=(k,x)=>DOGRU735.imzala(k,x),B=x=>Object.assign({n:'Ada',c:'avci',l:30,w},x);
             const ok=[DOGRU735.satir('sonsuz',iy('sonsuz',B({d:12,k:k.join(),y})))],kt=[];const ko=(a,x)=>kt.push(DOGRU735.satir(a,x));
             ko('sonsuz',B({d:12,k:k.join(),y}));ko('sonsuz',iy('sonsuz',B({d:9999,k:'',y:0})));ko('sonsuz',iy('sonsuz',B({d:12,k:k.join(),y:99})));ko('sonsuz',iy('sonsuz',B({d:4,k:k.join(),y})));ko('sonsuz',iy('sonsuz',B({n:'<b>x',d:12,k:'',y:0})));ko('hiz1',iy('hiz1',B({t:3,f:1,g})));ko('hafta',iy('hafta',B({kat:3,t:60,ol:1,p:1e9})));{const z=iy('sonsuz',B({d:12,k:k.join(),y}));z.d=40;ko('sonsuz',z);}ko('sonsuz',null);ko('sonsuz',iy('sonsuz',B({w:w-1,d:12,k:'',y:0})));return [ok,kt]""")
            t.ok(all(r[0]) and not any(r[1]), f'sahte tablo satırı elenir, gerçeği geçer {r}')
            r = await J("""let n=0;const _f=window.fetch;window.fetch=function(u){if(/firestore|identitytoolkit|gist/.test(String(u)))n++;return _f.apply(this,arguments)};accOn=()=>true;accReady=()=>true;ACC.uid='u1';MODE='title';const once=localStorage.getItem(SAVEK);await accPut(0);await accSync();accQueue(0);await accFlushQ();const a=n;ACC.busy=0;await accLogout();return [BULUT735.kapali,a,localStorage.getItem(SAVEK)===once]""")
            t.ok(r == [1, 0, True], f'bulut kapalı kalır, hiç istek gitmez; çıkış yapmak kaydı silmez {r}')
            return
        await J(SAHTE + """P.lvl=20;P.gold=100;{const o={};for(const k of PERSIST)o[k]=P[k];o._t=Date.now();localStorage.setItem(slotKey(SLOT),JSON.stringify(o));}MODE='title';return 1""")
        r = await J("""await accSync();const a=Object.keys(__D).length,k0=slotKey(SLOT),y=__ist.filter(x=>/PATCH \\/slots\\//.test(x)).length;
          const s=JSON.parse(localStorage.getItem(k0));const uz=Object.assign({},s,{lvl:27,_t:s._t+5000});const g=await gz5(JSON.stringify(uz));__D[SLOT]={f:{t:{integerValue:String(uz._t)},del:{booleanValue:false},z:{bytesValue:g.z}},up:'uzak1'};await accSync();const b=JSON.parse(localStorage.getItem(k0)).lvl;
          /* iki yan da ilerler */const s2=JSON.parse(localStorage.getItem(k0));localStorage.setItem(k0,JSON.stringify(Object.assign({},s2,{lvl:28,_t:s2._t+100})));const u3=Object.assign({},s2,{lvl:29,_t:s2._t+90});const g3=await gz5(JSON.stringify(u3));__D[SLOT]={f:{t:{integerValue:String(u3._t)},del:{booleanValue:false},z:{bytesValue:g3.z}},up:'uzak2'};await accSync();await wait(200);
          const n=document.querySelectorAll('[data-c735]').length,yer=JSON.parse(localStorage.getItem(k0)).lvl,bu=__D[SLOT].up;for(let i=0;i<30&&document.getElementById('rcO').classList.contains('gwait');i++)await wait(100);for(let i=0;i<12;i++){const c=document.querySelector('[data-c735=bul]');if(!c)break;c.click();await wait(400)}const son=JSON.parse(localStorage.getItem(k0)).lvl,yed=JSON.parse(JSON.parse(localStorage.getItem('km_yedek735_'+SLOT)).s).lvl;return [a,y,b,n,yer,bu,son,yed]""")
        t.ok(r == [1, 0, 27, 2, 28, 'uzak2', 29, 28], f'çakışmada kimse ezilmez, sorulur, seçilmeyen yedeklenir; eski /slots alanına yazılmaz {r}')
        r = await J("""temiz();const k0=slotKey(SLOT);__D[SLOT]={f:{t:{integerValue:String(Date.now()+9e6)},del:{booleanValue:false},s:{stringValue:'{bozuk'}},up:'uzak3'};const once=localStorage.getItem(k0);await accSync();await wait(300);const a=localStorage.getItem(k0)===once,b=__D[SLOT].up!=='uzak3';
          /* oyun içi yükleme sırasında öbür cihaz yazmış */__D[SLOT].up='baska';let h='';try{await accPut(SLOT)}catch(e){h=e.message}return [a,b,__D[SLOT].up,h]""")
        t.ok(r == [True, True, 'baska', ''], f'buluttaki bozuk kayıt yereli ezmez; araya giren yazma ezilmez {r}')
    return f
a = kos(mk(0), q='?lang=tr', raf=60, cik=False); b = kos(mk(1), q='?lang=tr&bulut735=1', raf=60, cik=False)
sys.exit(1 if a or b else 0)
