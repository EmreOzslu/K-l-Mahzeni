#!/usr/bin/env python3
"""1152 · Ağır denge: beceri takvimi, eski karakter hakkı, düşüş oranları, kat ve kasaba sadeliği, tek vuruş sınırı, mezar. python3 tools/tests/denge1152.py"""
import json
from ad710_ortak import kos
BOS = "document.querySelectorAll('.modal,#boonO').forEach(x=>x.classList.add('hide'));BOON_OPEN=false;"
async def f(t):
    await t.bekle(1500)
    r = json.loads(await t.fn("""const s=CLASSES[P.cls].sk.map(k=>SKILLS[k].lvl).sort((a,b)=>a-b),q=newPlayer('sovalye','E',0),K=P;delete q.agir1152;q.lvl=10;q.load=['s_yarma','s_ezici','s_kasirga',null,null];P=q;AGIR1152.takvim();autoLoad();const e=q.load.slice();P=K;AGIR1152.takvim();
      return JSON.stringify({s:s.slice(0,3),aura:Math.min(...Object.values(AURAS).map(a=>a.lvl)),load:P.load.filter(Boolean).length,e,ac:TOWN.inter.filter(i=>!i.hidden).length,giz:TOWN.inter.filter(i=>i.hidden).length})"""))
    t.ok(r['s'] == [1, 7, 15] and r['aura'] == 10 and r['load'] == 1, f"yeni karakter: beceriler {r['s']}, aura {r['aura']}, yuva {r['load']}")
    t.ok(r['e'][:3] == ['s_yarma', 's_ezici', 's_kasirga'], f"eski karakter becerisini korur {r['e']}")
    t.ok(r['giz'] > r['ac'], f"kasaba sade: açık {r['ac']}, kapalı {r['giz']}")
    await t.fn("SET.ara940=false;HAZIR297.kur(null);BOT739.gir(3);return 1")
    for _ in range(200):
        await t.bekle(250)
        if await t.ev("Z.floor===3&&MODE==='play'&&!HAZIR297.is()"): break
    await t.temiz(); await t.fn("return BOT739.begin(3,{})"); bos = 0
    for _ in range(120):  # yükleme kartı ikinci kez açılabilir; açıkken oyun hasar vermez
        await t.bekle(250); bos = 0 if await t.ev("!!HAZIR297.is()") else bos + 1
        if bos > 3: break
    r = json.loads(await t.fn("""BOON_OPEN=false;const o={},E=Z.enemies.filter(e=>!e.dead);const hit=(r,h)=>{const e=E[0],b=e.boss,q=e.rar;if(r===3)e.boss=true;else e.rar=r;P.dead=false;P.hp=h||ST.maxHp;P.es=0;P.shield=0;P.buff={};const h0=P.hp;for(let k=0;k<60&&P.hp===h0&&!P.dead;k++){P.ifr=0;P.roll=0;T+=1;enemyHitPlayer(e,ST.maxHp*3,'phys');}e.boss=b;e.rar=q;return +(1-P.hp/ST.maxHp).toFixed(2)};
      P.gold=1000;o.tek=[0,1,2,3].map(r=>hit(r));P.hp=5;Z.sw=1;P.dead=false;playerDie();o.olu=!!P.dead;const g=P.gold,m=P.grave&&P.grave.g;o.mez=[g,m];P.dead=false;P.hp=ST.maxHp;const n=Z.inter.length;placeGrave();Z.inter[n]&&Z.inter[n].act();o.geri=P.gold;P.roll=0;P.rollCd=0;P.ifr=0;doRoll();o.ifr=P.ifr;o.err=K0();return JSON.stringify(o);function K0(){return AGIR1152.S.err}"""))
    t.ok(r['tek'] == [.2, .2, .3, .4], f"tek vuruş sınırı {r['tek']}"); t.ok(r['olu'] and r['mez'][0] + (r['mez'][1] or 0) == 1000 and r['geri'] == 1000, f"mezar kaybın tamamını saklar {r['mez']} → {r['geri']}")
    t.ok(r['ifr'] == .24, f"takla hasarsızlığı {r['ifr']}"); t.ok(r['err'] is None, f"modül hatası {r['err']}")
    await t.bekle(900)
    r = json.loads(await t.fn(BOS + """const K=AGIR1152.S,o={kat:[...new Set(Z.inter.filter(i=>!i.hidden).map(i=>i.kind))].length};K.at.fill(0);let yer=0;
      for(let i=0;i<4000;i++){const e=spawnEnemy(Z,'cultist',P.x+6,P.z,0,{});e.hp=0;killEnemy(e,{});Z.enemies.splice(Z.enemies.indexOf(e),1);Z.group.remove(e.rig.root);if(i%50===49){for(const d of Z.ground)if(d.it&&d.it.kind==='gear')yer++;while(Z.ground.length)removeGround(0);P.lvl=3;}}
      o.at=K.at.slice();o.yer=yer;o.exit=!!Z.exitIt||!!Z.lord;return JSON.stringify(o)"""))
    n = [x / 4000 for x in r['at']]
    t.ok(.17 < n[0] < .23 and .035 < n[1] < .065 and .005 < n[2] < .017 and sum(n[3:]) < .005, 'düşüş payı ' + ' '.join(f'%{x * 100:.2f}' for x in n))
    t.ok(r['yer'] > sum(r['at']) * .75, f"düşen eşya yere ulaşır {r['yer']}/{sum(r['at'])}"); t.ok(r['kat'] <= 12, f"katta {r['kat']} tür etkileşim")
kos(f, cls='sovalye', q='?lang=tr', raf=400)
