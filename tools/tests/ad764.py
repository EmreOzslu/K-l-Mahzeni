"""764 · Tepkime: ilk 25 kat yerleşimi, sekiz tepkime, şövalyenin testiyle erişimi, sınırlar."""
import sys
from ad710_ortak import kos
CLS = 'cadi' if 'cadi' in sys.argv else 'sovalye'
G = """const git=async f=>{enterFloor(f,77);for(let i=0;i<220&&!(Z.floor===f&&Z.kind==='dungeon'&&TEP764.S.z===Z);i++)await new Promise(r=>setTimeout(r,100));BOON_OPEN=false;P.lvl=20;P.dead=false;calcStats();P.hp=ST.maxHp;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};
const tk=(n,fn)=>{for(let i=0;i<n;i++){MODE='play';P.hp=ST.maxHp;P.dead=false;fn&&fn(i);for(const e of Z.enemies.slice())if(!e.dead)ailTick(e,.05);XTICK.forEach(x=>{try{x(.05)}catch(e){console.warn('764 tick',e)}});updateTimers(.05)}};
const temiz=()=>{Z.enemies.length=0;Z.hazards.length=0;Z.brk=Z.brk.filter(b=>b.kind!=='testi764');TEP764.S.L.length=0;TEP764.S.m.count=0;TEP764.S.bu.length=0;P.ail.ign=0;};
const sp=(x,z)=>{const e=spawnEnemy(Z,'zombie',x,z,0,{});e.hp=e.max=1e7;for(const k in e.res)e.res[k]=0;e.aff=[];e.vr=0;return e;};ON.add("hit",(q,s,d)=>{if(q.vr!=null)q.vr+=d},99,"t764");
const yer=()=>{let b=null,m=-1;for(const r of Z.rooms.slice(1)){const c=freeSpot(Z,r.cx,r.cy);let n=0;for(let a=0;a<16;a++)if(!blocked(c.x+Math.cos(a*.39)*3,c.z+Math.sin(a*.39)*3,.4))n++;if(n>m){m=n;b=c}}return b;};
"""
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    r = await J("""const say=r=>[...Array(r.w*r.h).keys()].filter(i=>cellAt(Z,r.x+i%r.w,r.y+Math.floor(i/r.w))===0).length,o=[];for(let f=1;f<=25;f++){await git(f);if(Z.boss){o.push([f,'patron']);continue}
      const L=Z.rooms.filter(r=>r!==Z.rooms[0]&&r.w>=4&&r.h>=4&&r.k713!=='v'&&say(r)>=20&&Z.enemies.some(e=>!e.dead&&KIR718.inRoom(r,e.x,e.z))&&!(Z.g557&&KIR718.inRoom(r,Z.g557.x0,Z.g557.z0)));
      const H=TEP764.S.L,B=Z.brk.filter(b=>b.kind==='testi764');const d=L.filter(r=>H.some(h=>KIR718.inRoom(r,h.x,h.z)&&B.some(b=>Math.hypot(b.x-h.x,b.z-h.z)<4)));
      o.push([f,L.length,d.length,H.length,B.length,B.filter(b=>cellAt(Z,Math.floor(b.x),Math.floor(b.z))!==0).length,L.filter(r=>!d.includes(r)).map(r=>[r.w,r.h,Math.round(Math.hypot(r.cx-Z.start.x,r.cy-Z.start.z)),[...Array(r.w*r.h).keys()].filter(i=>cellAt(Z,r.x+i%r.w,r.y+Math.floor(i/r.w))===0).length,H.filter(h=>KIR718.inRoom(r,h.x,h.z)).length])])}return o""")
    print('  kat, savaş odası, ikilili, birikinti, testi, duvarda, boş odalar:', r)
    k = [x for x in r if x[1] != 'patron']; top = sum(x[1] for x in k); dolu = sum(x[2] for x in k)
    t.ok(dolu >= top, f'ilk 25 kat: savaş odalarının hepsinde çalışan ikili var ({dolu}/{top})')
    t.ok(all(x[2] >= 1 for x in k) and not sum(x[5] for x in k), 'her katta en az bir ikili, duvar içinde testi yok')
    await J("await git(7);return 1")
    r = await J("""const o={},T0=TEP764,c=yer(),el={yag_ates:[0,'fire'],yag_simsek:[0,'light'],su_simsek:[1,'light'],su_soguk:[1,'cold'],su_ates:[1,'fire']};
      for(const k in el){temiz();P.x=c.x+2.6;P.z=c.z;const h=T0.ekle(el[k][0],c.x,c.z,1.8);const e=sp(c.x,c.z),u=sp(c.x+.8,c.z);T0.deg(el[k][1],c.x,c.z,.2);const fz=u.ail.frozen;tk(24,()=>{e.x=c.x;u.x=c.x+.8;e.z=u.z=c.z});o[k]={hasar:Math.round(u.vr),yan:h.yan>0,buz:h.buz>0,frz:fz,shk:u.ail.shock>0,vul:u.ail.vuln>0,islak:u.islak764>0}}return o""")
    print('  ', r)
    t.ok(r['yag_ates']['hasar'] > 0 and r['yag_ates']['yan'] and r['yag_simsek']['hasar'] > 0, 'yağ ateşle ve şimşekle tutuşup yakıyor')
    t.ok(r['su_simsek']['hasar'] > 0 and r['su_simsek']['shk'], 'su şimşeği içindeki herkese iletiyor')
    t.ok(r['su_soguk']['buz'] and r['su_soguk']['frz'] > 0, 'su donuyor, içindeki de')
    t.ok(r['su_ates']['vul'], 'ateş suyu buhara çeviriyor, düşman savunmasız')
    r = await J("""const o={},c=yer(),T0=TEP764;
      temiz();P.x=c.x+1.5;P.z=c.z;let e=sp(c.x,c.z),u=sp(c.x+1,c.z+.8);e.ail.frozen=2;dealHit(e,Object.assign(skillInst('s_ezici'),{}),1,{fx:P.x,fz:P.z});const bos=e.ail.frozen;tk(4);o.kirik=[bos,Math.round(u.vr)];
      temiz();T0.ekle(0,c.x-1.2,c.z,1.3);const h2=T0.ekle(0,c.x+1.6,c.z,1.3);T0.deg('fire',c.x-1.2,c.z,.1);tk(12);o.atla=h2.yan>0;
      temiz();e=sp(c.x,c.z);u=sp(c.x+2,c.z);e.islak764=u.islak764=T0.S.t+9;const s=skillInst('c_kivilcim');dealHit(e,s,1,{});o.ilet=Math.round(u.vr);
      o.testi={};for(const k of['su','yag','ayaz','kivilcim']){temiz();e=sp(c.x+.9,c.z);T0.testi(Z,k,c.x,c.z);const b=Z.brk[Z.brk.length-1];breakAt(c.x,c.z,.3);tk(3,()=>{e.x=c.x+.9;e.z=c.z});o.testi[k]=[b.dead,T0.S.L.length,e.islak764>T0.S.t,e.ail.frozen>0,e.ail.shock>0]}
      temiz();const h=T0.ekle(0,c.x,c.z,1.7);T0.testi(Z,'kivilcim',c.x+2,c.z);breakAt(c.x+2,c.z,.3);tk(4);o.testiYak=h.yan>0;
      temiz();for(let i=0;i<60;i++)T0.ekle(i%2,c.x,c.z,1,5);o.tavan=T0.S.L.length;tk(130);o.sondu=T0.S.L.length;
      temiz();P.ail.ign=3;T0.ekle(1,P.x,P.z,1.7);tk(8);o.sonduren=P.ail.ign;return o""")
    print('  ', r)
    t.ok(r['kirik'][0] <= 0 and r['kirik'][1] > 0, 'donmuş düşman ağır darbede kırılıyor, kırığı komşuya işliyor')
    t.ok(r['atla'], 'alev yandaki yağa atlıyor'); t.ok(r['ilet'] > 0, 'ıslaktan ıslağa şimşek')
    q = r['testi']; t.ok(q['su'][2] and q['su'][1] == 1 and q['yag'][1] == 1 and q['ayaz'][3] and q['kivilcim'][4] and r['testiYak'], 'dört testi çalışıyor; kıvılcım yağı yakıyor')
    t.ok(r['tavan'] <= 34 and r['sondu'] == 0, 'sayı tavanı ve geçici birikintinin sönmesi'); t.ok(not r['sonduren'], 'su oyuncunun ateşini söndürüyor')
    # gerçek vuruşla uçtan uca + aynı kata dönüş
    r = await J("""await git(7);const n=TEP764.S.L.length,z=Z,cc=renderer.info.render.calls;temiz();const c=yer();const h=TEP764.ekle(0,c.x,c.z,1.8),e=sp(c.x,c.z);const s=skillInst('c_atestopu');dealHit(e,s,1,{});const a=h.yan>0;
      temiz();const g=TEP764.ekle(0,c.x,c.z,1.8);hitArea(c.x,c.z,1.2,s,1);const b=g.yan>0;temiz();const m=TEP764.ekle(0,c.x,c.z,1.8);const q=skillInst('s_yarma');q.pk={phys:100,fire:0,cold:0,light:0};dealHit(sp(c.x,c.z),q,1,{});return[n,a,b,m.yan>0,Z.hz82&&Z.hz82.length]""")
    t.ok(r[1] and r[2] and not r[3] and r[4] == 0, f'ateş topu yakar, boşa atılan da yakar, kılıç yakmaz, eski 82 birikintisi yok {r}')
kos(f, cls=CLS, q='?lang=tr', raf=150)
