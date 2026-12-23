"""V9-DESEN · Taş Dili: her işaret oynanır, her kol kestirme açar, her fiil çalışır, 26+ aynı dilden türer. ?c767=0 kapatır.
  python3 tools/tests/ad767.py plan   (tarayıcısız, bütün işaretler)   ·   ad767.py ilk   ·   ad767.py dil   ·   ad767.py fiil"""
import subprocess, sys
PLAN = r"""
const fs=require('fs'),s=fs.readFileSync('src/js/x/767_desen.js','utf8'),a=s.indexOf('/*DS767-PLAN*/'),b=s.indexOf('/*DS767-PLANSON*/');
const {I,T}=new Function(s.slice(a,b)+';return{I:ISARET767,T:tuval767}')();let bad=0,n=0;
for(const k in I)for(const ay of[0,1])for(const o of /^(ag|kar|cark)$/.test(k)?[5,6,7,8].map(n=>({n})):[{}]){n++;const c=I[k]((w,h)=>T(w,h,ay),o).bitir(),W=c.W,H=c.H,S=c.rooms[0],E=[];
 const tara=(g,x,y)=>{const s=new Uint8Array(W*H),q=[y*W+x];if(g[q[0]]!==0)return s;s[q[0]]=1;while(q.length){const c=q.pop();for(const d of[1,-1,W,-W])if(!s[c+d]&&g[c+d]===0){s[c+d]=1;q.push(c+d);}}return s;};
 const g=c.g,s0=tara(g,S.x+(S.w>>1),S.y+(S.h>>1)),at=(m,p)=>m[Math.floor(p[1])*W+Math.floor(p[0])];
 if(!c.rooms.some(r=>r.k==='k'))E.push('çıkış yok');
 for(const r of c.rooms){let t=0;for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)t+=s0[y*W+x]||0;if(t<30)E.push('oda kapalı '+r.k+':'+t);}
 const K=c.rooms.find(r=>r.k==='k');let kt=0;for(let y=K.y;y<K.y+K.h;y++)for(let x=K.x;x<K.x+K.w;x++)kt+=s0[y*W+x];if(kt<180)E.push('çıkış meydanı dar '+kt);
 if(!at(s0,c.o.kol))E.push('kola ulaşılmaz');if(c.o.isik.length<3)E.push('iş noktası az');for(const p of c.o.isik)if(!at(s0,p))E.push('iş noktası kapalı '+p.map(v=>v.toFixed(1)));if(!at(s0,c.o.lore))E.push('yazıt kapalı');
 const h=Uint8Array.from(g);let ac=0;for(const[p,q,d,e,w]of c.o.kisa)for(let j=0;j<h.length;j++)if(h[j]===2){const x=j%W+.5,y=Math.floor(j/W)+.5,L=(d-p)**2+(e-q)**2,t=Math.max(0,Math.min(1,((x-p)*(d-p)+(y-q)*(e-q))/L));if(Math.hypot(x-p-t*(d-p),y-q-t*(e-q))<w/2){h[j]=0;ac++;}}
 if(ac<4)E.push('kestirme bir şey açmıyor');const s1=tara(h,S.x+(S.w>>1),S.y+(S.h>>1));let kap=0;for(let j=0;j<h.length;j++)if(h[j]===0&&!s1[j])kap++;if(kap)E.push('köprüden sonra kapalı '+kap);
 for(let i=0;i<W*H;i++)if(g[i]!==1&&(i%W<2||i%W>W-3||i<W*2||i>=W*(H-2))){E.push('kenar açık');break;}
 if(E.length){bad++;console.log('✘',k,ay,JSON.stringify(o),E.join(' · '));}}
console.log((bad?'✘ ':'✔ ')+n+' plan: hepsi ulaşılır, kol, iş noktaları ve kestirme yerinde');process.exit(bad?1:0)"""
TARA = "const tara=()=>{const W=Z.W,s=new Uint8Array(W*Z.H),q=[Math.floor(Z.start.z)*W+Math.floor(Z.start.x)];s[q[0]]=1;while(q.length){const c=q.pop();for(const d of[1,-1,W,-W]){const n=c+d;if(!s[n]&&Z.grid[n]===0){s[n]=1;q.push(n)}}}return s};"
GIT = "const git=async(f,sd)=>{enterFloor(f,sd||77);for(let i=0;i<150&&!(Z.floor===f&&Z.kind==='dungeon'&&Z.netReady);i++)await new Promise(r=>setTimeout(r,80));await new Promise(r=>setTimeout(r,60));BOON_OPEN=false;P.lvl=30;P.dead=false;P.hp=ST.maxHp;};const sim=(s,f)=>{for(let i=0;i<s*20;i++){for(const x of XTICK)try{x(.05)}catch(e){}typeof updateTimers==='function'&&updateTimers(.05);f&&f();}};"
async def ilk(t, liste):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + TARA + GIT + js + "})()")
    for f in liste:
        r = await J("await git(%d);const s=tara(),S=Z.ds767,W=Z.W;const kapali=Z.rooms.filter(r=>{for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)if(s[y*W+x])return false;return true}).map(r=>r.k713);const e=Z.enemies.filter(e=>!s[Math.floor(e.z)*W+Math.floor(e.x)]).length;const a0=s.reduce((a,b)=>a+b,0);const kol=!!S.kolI;S.kolI&&S.kolI.act();const a1=tara().reduce((a,b)=>a+b,0);sim(1.6);return{f:%d,i:S.C.i,fi:S.C.fi,n:S.C.n[0],kapali:kapali.join(','),e,top:Z.enemies.length,bekci:Z.enemies.some(e=>e.guard),kol,ac:a1-a0,kop:Math.max(...S.kopru.map(m=>m.position.y)),biy:(Z.biome5||{}).n,hata:Z.hata767||0,an:S.an.length}" % (f, f))
        t.ok(not r['kapali'] and r['e'] == 0 and 12 <= r['top'] <= 150 and r['bekci'] and r['kol'] and r['ac'] > 3 and abs(r['kop'] + .05) < .02 and not r['hata'], f"{f} · {r['n']} [{r['i']}×{r['fi']}] {r['biy']} · düşman {r['top']} · kestirme +{r['ac']}" + (f" KAPALI {r['kapali']} DUVARDA {r['e']}" if r['kapali'] or r['e'] else ''))
async def fiil(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + TARA + GIT + js + "})()")
    r = await J("await git(3);const S=Z.ds767,n=S.mum.length;P.x=Z.start.x;P.z=Z.start.z;for(let i=0;i<n;i++)S.mum[i].it.act();return [n,S.yanan,!!S.bitti,S.mum.every(m=>m.f.visible)]")
    t.ok(r[0] >= 3 and r[1] == r[0] and r[2] and r[3], f'mum: ateşler yandı, anıt uyandı {r}')
    r = await J("await git(7);const L=Z.brk.filter(b=>b.kind==='koza713');for(const b of L){b.hp=1;b.ht=0;breakProp(b)}return [L.length,L.every(b=>b.dead),!!Z.ds767.bitti]")
    t.ok(r[0] >= 5 and r[1] and r[2], f'koza: hepsi kırıldı, ödül verildi {r}')
    r = await J("await git(9);const S=Z.ds767,e=Z.enemies.find(e=>!e.boss);e.ail.cslow=0;const it=Z.inter.find(i=>i.kind==='sahne713'&&i!==S.kolI);it.act();sim(.6);const y=e.ail.cslow;it.act();return [y,S.cev]")
    t.ok(r[0] > 0 and r[1] == 1, f'çevir: düşman ağırlaştı, bekleme süresi var {r}')
    for f, ad in ((12, 'nabız'), (14, 'nefes'), (16, 'tokmak')):
        r = await J("await git(%d);const S=Z.ds767,k=S.o.kalp,iz=t=>!t.src&&(t.shape==='ring'||t.shape==='line'&&t.len===24);/* düşmanların kendi saldırı izleri sayılmaz */for(const e of Z.enemies){e.x=Z.start.x;e.z=Z.start.z}P.x=k[0];P.z=k[1]+12;P.ifr=9;P.hp=ST.maxHp=1e6;S.bek=0;let g=0;const e=Z.enemies.find(e=>!e.boss&&e.rar<2);sim(2,()=>{P.ifr=9;P.hp=1e6;g=Math.max(g,Z.tele.filter(iz).length)});const D=Z.brk.filter(b=>b.kind==='dugum713');for(const b of D){b.hp=1;b.ht=0;breakProp(b)}S.bek=0;Z.tele.length=0;sim(1);return [g,D.length,!!S.sus,Z.tele.filter(iz).length]" % f)
        t.ok(r[0] > 0 and r[1] == 3 and r[2] and r[3] == 0, f'{ad}: iz bırakıyor, düğümler susturuyor {r}')
    r = await J("await git(21);const S=Z.ds767,k=S.o.kalp;for(const e of Z.enemies){e.x=Z.start.x;e.z=Z.start.z}P.x=k[0];P.z=k[1]+6;let n=0;for(let i=0;i<340;i++){P.hp=ST.maxHp;P.ifr=0;S.kare(.05);if(P.hp<ST.maxHp)n++}S.sus=1;let m=0;for(let i=0;i<340;i++){P.hp=ST.maxHp;S.kare(.05);if(P.hp<ST.maxHp)m++}return [n,m]")
    t.ok(r[0] > 0 and r[1] == 0, f'ışık: yakıyor, sustuktan sonra yakmıyor {r}')
async def dil(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + TARA + GIT + js + "})()")
    r = await J("const L=[];for(let f=26;f<=250;f++){const c=DESEN767.cumle(f);if(c)L.push([f,c.i,c.fi,c.an,c.ay,JSON.stringify(c.o),c.n[0]])}const son={};let tek=0;for(const[f,i]of L){if(son[i]&&f-son[i]<14)tek++;son[i]=f}return{n:L.length,ayri:new Set(L.map(x=>x.slice(1,6).join('|')+'|'+Math.floor((x[0]-1)/5)%5)).size,ad:new Set(L.map(x=>x[6])).size,isaret:new Set(L.map(x=>x[1])).size,tek,ilk:L.slice(0,8).map(x=>x[6])}")
    t.ok(r['n'] == 180 and r['isaret'] == 18 and r['tek'] == 0 and r['ayri'] >= 150, f"dil: 180 kat, {r['ayri']} ayrı cümle, {r['ad']} ayrı ad, aynı işaret 14 kattan önce dönmüyor · {r['ilk']}")
    r = await J("await git(27,5);const a=Z.ds767.ana.join(''),g=Z.grid.slice(),e=Z.enemies.length;await git(3,5);await git(27,5);let n=0;for(let i=0;i<g.length;i++)if(g[i]!==Z.grid[i])n++;return [a===Z.ds767.ana.join(''),n,e,Z.enemies.length]")
    t.ok(r[0], f'aynı kat aynı tohum: aynı plan (parti) {r}')
if __name__ == '__main__':
    k = sys.argv[1] if len(sys.argv) > 1 else 'plan'
    if k == 'plan': sys.exit(subprocess.run(['node', '-e', PLAN]).returncode)
    from ad710_ortak import kos
    if k == 'ilk': kos(lambda t: ilk(t, [int(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else [3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17, 18, 19, 21, 22, 23, 24]), 'sovalye', 480, 300, raf=60)
    if k == 'dil': kos(dil, 'sovalye', 480, 300, raf=60)
    if k == 'fiil': kos(fiil, 'cadi', 480, 300, raf=60)
