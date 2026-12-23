"""Mahzen kamerası: 34'ün %15 yakınlığı yalnız mahzende; 681 dövüş yakınlaşması gerçekten oturuyor."""
import sys
from ad710_ortak import kos
async def f(t):
    O = "const ol=(f)=>{cam.zoom=1;cam.shake=cam.px=cam.pz=CLA.x=CLA.z=0;updateCamera(0,true);const d=camera.getWorldDirection(new THREE.Vector3());return camera.position.y/-d.y};"
    r = await t.fn(O + "const q=CAMD34.mahzen,a=ol();CAMD34.mahzen=1;const b=ol();CAMD34.mahzen=q;return b/a")
    t.ok(abs(r - 1) < 1e-6, f'kasabada yakınlık değişmedi {r:.3f}')
    for k in (3, 7):
        await t.kat(k)
        for _ in range(60):
            if await t.ev(f"Z.floor==={k}&&!AKICI754.S.on"): break
            await t.bekle(500)
        await t.temiz()
        r = await t.fn(O + """MODE='play';const E=Z.enemies.slice(),y=n=>{Z.enemies.length=0;for(let i=0;i<n;i++){const e=E[i%E.length],c=Object.create(e);c.x=P.x+1+i*.3;c.z=P.z+1;c.aggro=true;c.dead=false;c.boss=0;Z.enemies.push(c)}CAM7.m=1;for(let i=0;i<120;i++){for(const x of XTICK)if(/CAM7/.test(x))x(1/30)}return CAM7.m};
          CAM7.m=1;CAM7.x=CAM7.z=0;const a=ol(),q=CAMD34.mahzen;CAMD34.mahzen=1;const b=ol();CAMD34.mahzen=q;const o=[b/a,y(1),y(5),y(8),y(14),a];Z.enemies.length=0;Z.enemies.push(...E);CAM7.m=1;return o""")
        t.ok(abs(r[0] - 1.15) < .005, f'{k}. kat: kamera %{(r[0]-1)*100:.0f} daha yakın (uzaklık {r[5]:.1f})')
        t.ok(abs(r[1] - .9) < .02 and abs(r[2] - 1) < .01 and r[3] > 1.03 and r[4] > 1.09, f'{k}. kat: tek düşman/5/8/14 düşman çarpanı {[round(x,2) for x in r[1:5]]}')
    if 'foto' in sys.argv:
        await t.foto('kamera_yeni'); await t.fn("CAMD34.mahzen=1;return 1"); await t.bekle(1200); await t.foto('kamera_eski')
kos(f, q='?lang=tr', mob='mob' in sys.argv, w=851 if 'mob' in sys.argv else 960, h=393 if 'mob' in sys.argv else 540)
