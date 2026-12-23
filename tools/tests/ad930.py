"""V9-GORKEM · 930 adlı silahlar + 931 yücelme.  python3 tools/tests/ad930.py [sinif]  ·  ad930.py kapali"""
import sys
from ad710_ortak import kos
ADIM = "const adim=async(n,f)=>{for(let i=0;i<n;i++){f&&f(i);for(const x of XTICK)try{x(.05)}catch(e){}}};"
HAZIR = """await (async()=>{enterFloor(3,7);for(let i=0;i<200&&!(Z.floor===3&&Z.netReady);i++)await new Promise(r=>setTimeout(r,80));await new Promise(r=>setTimeout(r,900));document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());})();MODE='play';yolOpen18=()=>{};Z.enemies.length=0;
const m=BASES.weapon.find(b=>b.cls===P.cls),W=(o={})=>{const it=makeGear(30,3,'weapon');Object.assign(it,{base:m.n,m:m.m,cls:m.cls,rar:3,unid:false,asp:null,mods:[],name:'x'},o);return it};"""
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + ADIM + HAZIR + js + "})()")
    r = await J("const R=o=>{const x=RUH930.ruh(W(o));return x&&x.k};const y=W(),a=[R({asp:{k:'buzul',v:1}}),R({uid:'hasat',rar:4}),R({mods:[{k:'lightP',v:30},{k:'fireP',v:8}]}),R({mods:[{k:'leech',v:2}]}),R({rar:2}),RUH930.ruh(null)];const c={};for(let i=0;i<200;i++)c[R({id:i,name:'s'+i})]=1;return [a,RUH930.ruh(y)===RUH930.ruh(y),Object.keys(c).length]")
    t.ok(r[0] == ['ayaz', 'kan', 'simsek', 'kan', None, None] and r[1] and r[2] == 4, f'ruh: öz, ad, element, ad karması; nadirde yok {r}')
    r = await J("""P.lvl=9;P.eq.weapon=W({asp:{k:'kivilcim',v:1}});calcStats();window.__ciz&&__ciz();await new Promise(r=>setTimeout(r,500));await adim(12);const s=RUH930.S,a=[s.hazir,s.m&&s.m.visible,s.R&&s.R.k,+s.boy.toFixed(2)];
      const e=P.eq.weapon;P.eq.weapon=W({rar:2});await new Promise(r=>setTimeout(r,500));await adim(12);const b=s.m.visible;P.eq.weapon=W({unid:true});await new Promise(r=>setTimeout(r,500));await adim(12);const c=s.m.visible&&!!P.eq.weapon.unid;window.__un=[P.eq.weapon.unid,s.m.visible];P.eq.weapon=e;await new Promise(r=>setTimeout(r,500));await adim(12);return [a,b,c,s.m.visible,s.err,window.__un]""")
    t.ok(r[0][0] == 1 and r[0][1] and r[0][2] == 'kor' and .1 < r[0][3] < 3 and not r[1] and not r[2] and r[3] and not r[4], f'ağız: efsanevide yanar, nadirde ve tanınmamışta yanmaz {r}')
    r = await J("""const n0=RUH930.S.n,L=[],inv=P.inv.length;for(let i=0;i<14;i++){const a=i*.45,c=freeSpot(Z,P.x+Math.cos(a)*4.5,P.z+Math.sin(a)*4.5);if(dist(c.x,c.z,P.x,P.z)<1.4)continue;const n=Z.ground.length;dropMilestone469(W({id:9e5+i,rar:3+i%3}),c.x,c.z);if(Z.ground.length>n)L.push(Z.ground[n]);}
      const px=P.x,pz=P.z;for(let i=0;i<60;i++){for(const o of L)if(o.vy!=null){o.vy=null;o.sx=null;o.y=0}await adim(1);}const w=L.filter(o=>o.s930&&o.s930.w).length,k=RUH930.YER.filter(Boolean).length,gor=L.every(o=>!o.g.children[0].visible),bb=L.map(o=>o.s930&&o.s930.w?new THREE.Box3().setFromObject(o.s930.w):null).filter(Boolean).map(b=>[+b.min.y.toFixed(2),+b.max.y.toFixed(2)]);
      const once=JSON.stringify(P.eq.weapon).length;for(const o of L){const i=Z.ground.indexOf(o);if(i>=0){Z.ground.splice(i,1);o.g.parent&&o.g.parent.remove(o.g);o.el&&o.el.remove()}}await adim(6);return {n:L.length,muhur:RUH930.S.n-n0,w,k,gor,bos:RUH930.YER.filter(Boolean).length,bb:bb.slice(0,3),kayit:/930/.test(JSON.stringify(P.inv)+JSON.stringify(P.eq)),err:RUH930.S.err}""")
    t.ok(r['n'] >= 8 and r['muhur'] >= r['n'] and r['w'] == r['n'] and r['k'] <= 10 and r['gor'] and r['bos'] == 0 and all(b[1] > .3 for b in r['bb']) and not r['kayit'] and not r['err'], f'düşüş: mühür açıldı, silah saplandı, alınınca kapandı, kayda yazılmadı {r}')
    r = await J("""const S=YUCE931.S;P.lvl=9;await adim(40);const a=[S.k,!!(S.m&&S.m.visible)],o=[];for(const l of [10,25,50,75,100]){P.lvl=l;S.son=0;await adim(60);o.push([S.son,S.k,+S.boy.toFixed(2),S.m.visible,+YUCE931.U.tr.value.toFixed(2)])}
      const n=S.n;S.son=0;for(let i=0;i<24;i++){P.x+=.12;await adim(1)}P.x-=2.88;const iz=S.n-n;P.riding=1;await adim(60);const at=S.m.visible;P.riding=0;await adim(20);return {a,o,iz,son:S.son,at,err:S.err}""")
    t.ok(r['a'] == [0, False] and [x[0] for x in r['o']] == [1, 2, 3, 4, 5] and all(x[3] for x in r['o']) and all(p[2] < q[2] for p, q in zip(r['o'], r['o'][1:])) and r['o'][1][4] == 0 and r['o'][2][4] > 0 and 2 <= r['iz'] <= 6 and r['son'] == 0 and not r['at'] and not r['err'], f'yücelme: beş kademe, her biri bir tören; adım izi; binekte gizli {r}')
    await t.ev('window.__ciz&&__ciz(),1')
    r = await t.fn("return renderer.info.programs.filter(p=>p.diagnostics&&!p.diagnostics.runnable).map(p=>(p.diagnostics.fragmentShader.log+p.diagnostics.vertexShader.log).slice(0,200))")
    t.ok(r == [], f'gölgelendiriciler derleniyor {r}')
async def kapali(t):
    r = await t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + ADIM + HAZIR + "P.lvl=100;P.eq.weapon=W({asp:{k:'buzul',v:1}});await adim(30);return [!!RUH930.S.m,!!RUH930.S.yer,!!YUCE931.S.m,!!YUCE931.S.yer,!!YUCE931.S.pel]})()")
    t.ok(not any(r), f'c930=0 ve c931=0 hiçbir şey kurmaz {r}')
if 'kapali' in sys.argv: kos(kapali, 'sovalye', 480, 300, '?c930=0&c931=0', raf=60)
else: kos(f, sys.argv[1] if len(sys.argv) > 1 else 'sovalye', 480, 300, raf=60)
