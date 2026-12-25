#!/usr/bin/env python3
"""1113 · on altı silah türünün hepsi ocaktan çıkar; çanta açıkken kuşanınca da kaba model kalmaz.
python3 tools/tests/ad1113.py [sovalye|cadi]"""
import sys
C = sys.argv[1] if len(sys.argv) > 1 else 'sovalye'; sys.argv = sys.argv[:1]
from ad710_ortak import kos
async def f(t):
    def ok(k, m):
        print('✔' if k else '✘', C, m)
        if not k: raise AssertionError(m)
    await t.fn("KAM1087.S.bek=false;SET.ara940=false;HAZIR297.kur(null);SHIP176.pass=1;setSlot(0);const p=newPlayer('%s','T',0);p.intro27=1;p.prolog10=1;startGame(p,true);KAM1087.S.bek=false;return 1" % C)
    for _ in range(100):
        await t.bekle(200)
        if await t.ev("MODE==='play'&&!HAZIR297.is()&&!!P.rig&&!!P.rig.kg170"): break
    await t.temiz()
    M = await t.ev("[...new Set(BASES.weapon.filter(b=>b.cls===P.cls).map(b=>b.m))]")
    ok(len(M) == 8, f'sekiz tür: {M}')
    k = await t.fn("""const kotu=[];for(const m of %s)for(let r=0;r<7;r++)for(const y of [.1,.7]){const g=SILAH695.yap(m,P.cls,r,y);if(!g){kotu.push(m+r+' yok');continue;}
      let n=0;for(const q of g.children){const a=q.geometry.attributes.position;n+=a.count/3;if(a.array.some(v=>!Number.isFinite(v)))kotu.push(m+r+' bozuk nokta');}
      const b=new THREE.Box3().setFromObject(g);if(b.max.z-b.min.z>2.6||b.max.x-b.min.x>.9)kotu.push(m+r+' boy');if(n>6500)kotu.push(m+r+' üçgen '+n);}return kotu.join()""" % M)
    ok(not k, 'yedi nadirlikte örgü sağlam ' + k)
    await t.fn("openPanel('inv');return 1"); await t.bekle(800)
    for m in M:
        r = await t.fn("""const b=BASES.weapon.find(b=>b.cls===P.cls&&b.m==='%s'),w=makeGear(20,2,'weapon');Object.assign(w,{base:b.n,m:b.m,cls:b.cls,name:b.n,unid:false});P.eq.weapon=w;calcStats();buildPlayerRig();
          hero673(Y673.cv);const R=P.rig,g=x=>!x||!!x.userData.ocak695;let kaba=0;for(const x of [R.weapon,R.weaponL10,R.weaponL498])if(x)x.traverse(o=>{if(o.isMesh&&!o.userData.ol695&&o.layers.mask&1)kaba++;});return [PANEL,!!(R.weapon&&R.weapon.userData.ocak695)&&g(R.weaponL10)&&g(R.weaponL498),kaba,SILAH695.S.err]""" % m)
        ok(r[0] == 'inv' and r[1] and r[2] == 0 and not r[3], f'{m}: çanta açıkken işlenmiş model {r}')
kos(f, q='?lang=tr', w=960, h=540)
