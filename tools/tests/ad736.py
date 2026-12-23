"""V9-B26 · diyar müziği: beş diyar ayrı parça, geçişler ölçü başına yazılır, patron teması, ses gerçekten çıkıyor."""
from ad710_ortak import kos
G = "const wait=ms=>new Promise(r=>setTimeout(r,ms));const bek=async(f,n=200)=>{for(let i=0;i<n;i++){if(f())return true;await wait(100)}return false};const temiz=()=>{BOON_OPEN=false;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    await t.pg.mouse.click(5, 5)
    r = await J("try{audioInit&&audioInit()}catch(e){}try{AU.ctx&&AU.ctx.resume()}catch(e){}SET.sound=true;SET.mus603='katmanli';P.lvl=40;P.ifr=1e5;calcStats();return [!!AU.ctx,AU.ctx&&AU.ctx.state,KM603.mode(),LOW]")
    if not r[0]: await t.pg.keyboard.press('Space'); r = await J("return [!!AU.ctx,AU.ctx&&AU.ctx.state,KM603.mode(),LOW]")
    t.ok(r[0] and r[1] == 'running' and r[2] == 'katmanli', f'ses açık {r}')
    r = await J("""const o={};for(const k of ['mahzen','buz','bahce','kor','bosluk','vorh','muhafiz','lord']){MUZ736.yukle(k);await bek(()=>Array.isArray(MUZ736.S.b[k])||MUZ736.S.b[k]===null,100);const b=MUZ736.S.b[k];if(!Array.isArray(b)){o[k]=null;continue;}
       const d=MUZ736.D[k];o[k]=b.map(x=>{const c=x.getChannelData(0),r=x.sampleRate;let e=0;for(let i=0;i<c.length;i+=7)e+=c[i]*c[i];const a=Math.round(.5*r),n=Math.round(d.len*r);let q=0,w=0;for(let i=0;i<r/4;i++){q+=(c[a+i]-c[a+n+i])**2;w+=c[a+i]**2;}return [Math.round(Math.sqrt(e/(c.length/7))*1000)/1000,Math.round(Math.sqrt(q/w)*100)/100];});delete MUZ736.S.b[k];}return o""")
    t.ok(all(v and all(x[0] > .02 and x[1] < .35 for x in v) for v in r.values()), f'sekiz parça çözülüyor, sessiz değil, döngü başı ile sonu örtüşüyor {r}')
    r = await J("""const w=KM603.decide;let st='explore';KM603.decide=()=>st;const S=MUZ736.S;NET.lock=0;enterFloor(4,9);await bek(()=>Z.floor===4);temiz();await bek(()=>S.cur&&S.st==='explore',150);const out=[S.realm,!!S.cur];
      const g=()=>S.cur.g.map(x=>Math.round(x.gain.value*100)/100);await wait(5200);out.push(g());st='combat';await wait(6500);out.push(g());st='tension';await wait(9000);out.push(g());
      const r0=S.realm;for(const q of [6,11,16,21]){enterFloor(q,9);await bek(()=>Z.floor===q);temiz();await bek(()=>S.cur&&S.cur.k===S.realm&&S.z===Z,150);out.push([q,S.realm,S.cur&&S.cur.k]);await wait(400);}
      out.push(S.olay.map(o=>[o.ne,Math.round(Math.min(o.faz,1-o.faz)*1e4)/1e4]));window.__st=x=>{st=x};return out""")
    t.ok(r[1] and r[2][0] > 1 and r[2][2] < .05 and r[3][2] > .8 and r[4][2] < .2 and r[4][1] > .8, f'sakin, dövüş, gerilim katmanları {r[2:5]}')
    t.ok(len({x[1] for x in r[5:9]} | {r[0]}) == 5 and all(x[1] == x[2] for x in r[5:9]), f'beş diyarın beş parçası {r[0]} {r[5:9]}')
    t.ok(len(r[9]) >= 5 and all(x[1] < .01 for x in r[9]), f'bütün geçişler ölçü başında {r[9]}')
    r = await J("""const S=MUZ736.S;enterFloor(50,3);await bek(()=>Z.floor===50);temiz();__st('explore');await bek(()=>S.cur&&Array.isArray(S.b.vorh),200);await wait(500);__st('boss');await bek(()=>S.boss,60);await wait(5000);const a=[S.pat,S.boss&&S.boss.k,S.boss&&S.boss.g[0].gain.value>.9,Math.max(...S.cur.g.map(x=>x.gain.value))<.1];__st('explore');await wait(5000);return [a,S.boss,S.cur.g[0].gain.value>.6,dmusWant(),S.olay.slice(-3).map(o=>[o.ne,Math.round(Math.min(o.faz,1-o.faz)*1e4)/1e4]),Object.keys(S.b).filter(k=>Array.isArray(S.b[k]))]""")
    t.ok(r[0] == ['vorh', 'vorh', True, True] and r[1] is None and r[2] and r[3] is False and len(r[5]) <= 3, f'patron teması girer, bitince diyar döner, bellekte en çok iki takım {r}')
    r = await J("goTown();await bek(()=>Z===TOWN);__st('off');await bek(()=>!MUZ736.S.cur,600);return [MUZ736.S.cur,MUZ736.S.st]")
    t.ok(r == [None, 'off'], f'kalede susar {r}')
kos(f, q='?lang=tr', raf=60)
