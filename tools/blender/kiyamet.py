"""Kıyamet: Kırık Çan. Original paired cuirass and close helm, no imported artwork.
blender -b -t 2 -P tools/blender/kiyamet.py [-- /tmp/preview.glb]
The Blender meshes are in metres. Pack against the shipped MakeHuman CC0 rig:
the same joint order and inverse binds let Three swap geometry without extra draws.
"""
import sys
from math import cos, sin, pi
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import (SOURCE, V, blend, blue, boss, coal, dark, faces, finish, gold,
                  head, hip, iron, jewel, join_rows, lip, pack, red, rib, shell,
                  silver, sp, stone, torso, vert)

DEST = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else SOURCE.with_name('kiyamet.glb')

# Breastplate: deep central keel with overlapping downturned waist lames.
def breast(x,y,z,a,i):
    ridge = max(0, cos(a))**16
    return (x, y-.028*ridge, z+.026*ridge), torso(y)
shell([(1.088,.201,.158,.021,coal),(1.17,.200,.164,.024,iron),
       (1.235,.221,.176,.025,blue),(1.37,.263,.181,.029,blue),
       (1.445,.264,.170,.027,iron),(1.512,.231,.16,.015,iron),
       (1.566,.159,.131,.018,coal)], breast, 32)
for k in range(4):
    h = .935+.066*k
    w = .252-.014*k
    shell([(h,w,.198-.008*k,.018,gold),(h+.009,w+.002,.200-.008*k,.018,lip),
           (h+.019,w,.196-.008*k,.018,blue),(h+.079,w-.018,.189-.008*k,.018,iron),
           (h+.092,w-.022,.18-.008*k,.018,coal)], breast, 24)
for y,w,d,c in [(1.49,.198,.18,iron),(1.53,.187,.175,blue),(1.564,.169,.16,gold)]:
    shell([(y,w,d,.019,coal),(y+.015,w+.006,d+.005,.019,c),
           (y+.031,w-.008,d-.009,.019,c),(y+.037,w-.006,d-.006,.019,lip)],lambda x,y,z,a,i:((x,y,z),sp))
for side in (-1,1):
    # Nested pointed arch with a small pendant at each springing.
    for offset,c,r in [(0,gold,.011),(.028,silver,.005)]:
        rib([(side*x,y+offset,z) for x,y,z in
             [(.19,1.49,.151),(.157,1.417,.183),(.112,1.373,.203),(.052,1.318,.234),(0,1.223,.233)]],r,c,torso)
    for k in range(3):
        boss((side*(.13+.019*k),1.196+.066*k,.159),(.011,.011,.014),gold,sp,6)
jewel((0,1.382,.226),.067,.113,1,sp)
# A wine-red split tabard; two broad scallops echo the broken bell.
for side in (-1,1):
    rows=[]
    for j in range(8):
        v=j/7
        row=[]
        for i in range(7):
            u=i/6
            row.append(vert((side*(.004+.133*u+.019*v),.983-v*(.39-.105*u),
                             .233+.063*v+.009*cos(9*u)-.03*u*u),
                            gold if i in (0,6) or j==7 else dark if i==4 else red,hip,.7+.23*cos(9*u)))
        rows.append(row)
    join_rows(rows,False,side>0)
# Fallen-cloister mantle. The undercloth stays linked to chest and pelvis.
cape=[]
for j in range(12):
    v=j/11
    row=[]
    for i in range(25):
        u=(i-12)/12
        y=1.51-v*(.927-.16*u*u+.033*cos(15*u))
        z=-.205-.14*v-.027*cos(15*u+.8*v)+.063*u*u
        row.append(vert(((.216+.117*v)*u,y,z),gold if i in (0,24) or j==11 else red if i in (2,22) else dark,
                        blend(sp,hip,v*1.35),.89+.46*cos(15*u+.8*v)))
    cape.append(row)
join_rows(cape,False)
for side in (-1,1):
    rib([(side*x,y,z) for x,y,z in [(.216,1.5,-.158),(.156,1.39,-.236),(.08,1.308,-.26),(0,1.18,-.29)]],.008,gold,sp)
jewel((0,1.31,-.274),.053,.104,-1,sp,stone)
for s in (-1,1):
    suffix='l' if s>0 else 'r'
    arm,low='upperarm_'+suffix,'lowerarm_'+suffix
    # Stepped spaulders: scalloped skirt and vaulted crown, brass piping.
    for level in range(3):
        y=1.318+.075*level;rad=.131+.008*level
        def pad(x,h,z,a,i):
            out=s*sin(a)
            return (x+s*(.324-.022*level),h-.057*out-.012*cos(4*a),z),blend(sp,arm,.84-.22*level)
        shell([(y,rad,.158,.02,gold),(y+.014,rad+.004,.164,.02,lip),
               (y+.022,rad,.157,.02,iron),(y+.09,rad-.022,.132,.019,blue),
               (y+.111,rad-.045,.104,.02,coal)],pad,16)
    # A ridged shell spanning the upper edge; no disembodied shoulder spikes.
    shell([(1.498,.168,.178,.018,coal),(1.511,.171,.181,.018,gold),(1.523,.169,.18,.018,lip),
           (1.561,.154,.156,.02,blue),(1.613,.105,.116,.018,iron),
           (1.642,.026,.082,.018,gold),(1.65,.005,.009,.018,lip)],
          lambda x,y,z,a,i: ((x+.294*s,y-.024*s*sin(a),z),blend(sp,arm,.30)),20)
    for k in (-1,0,1):
        rib([(s*(.242+.145*t),1.60+.038*sin(t*pi)-.092*t*t,.017+k*(.085-.003*t))
             for t in (0,.2,.4,.6,.8,1)],.008,lip if k==0 else gold,blend(sp,arm,.3))
    # Forearm flutes around the actual A-pose bone axes.
    for a,b,joint,scale in [((.2214*s,1.486,.021),(.4117*s,1.274,.026),arm,1.08),
                             ((.4117*s,1.274,.026),(.546*s,1.144,.218),low,1.)]:
        axis=V(b)-V(a)
        u=axis.cross(V((0,0,1))).normalized();v=u.cross(axis).normalized()
        rows=[]
        for t,r,c in [(0,.088,iron),(.1,.098,gold),(.16,.098,lip),(.21,.094,blue),(.67,.077,iron),(.72,.081,gold),(.77,.08,iron),(.88,.065,coal)]:
            rows.append([vert(V(a)+t*axis+r*scale*(u*sin(g)+v*cos(g)),c,joint,.78+.25*cos(g*5)) for g in [i*pi/7 for i in range(14)]])
        join_rows(rows)
finish('Kiyamet_armor')
# Closed helm. A deep shadow gap between the lower visor and the brow,
# stepped cheek lames, then paired swept, hollow spires (negative space).
def mask(x,y,z,a,i):
    f=max(0,cos(a))
    return (x,y-(.013 if i<6 else .001)*f**5,z+.018*f**12),head
shell([(1.589,.109,.114,.037,coal),(1.603,.134,.139,.035,gold),
       (1.617,.14,.152,.035,blue),(1.676,.146,.161,.034,iron),
       (1.728,.148,.167,.035,blue),(1.74,.147,.169,.034,silver),
       (1.742,.136,.148,.035,coal),(1.765,.138,.151,.035,coal),
       (1.77,.157,.173,.036,gold),(1.782,.154,.172,.036,lip),
       (1.812,.149,.161,.033,blue),(1.872,.129,.134,.032,iron),
       (1.914,.077,.086,.032,blue),(1.928,.014,.028,.031,gold),
       (1.929,.002,.002,.031,lip)],mask,24)
rib([(0,1.601,.169),(0,1.673,.214),(0,1.727,.226),(0,1.785,.226),
     (0,1.867,.193),(0,1.918,.123),(0,1.945,.022),(0,1.913,-.064),(0,1.843,-.126)],.011,lip,head,6)
for s in (-1,1):
    for i in range(3):
        t=i*.024
        rib([(s*(.035+t),1.645+.012*i,.209-t*.35),
             (s*(.046+t),1.70+.005*i,.206-t*.35)],.005,coal,head)
    boss((s*.145,1.75,.026),(.031,.052,.054),gold,head)
    boss((s*.167,1.75,.026),(.017,.036,.037),red,head)
    # Each side is a folded, bevelled lancet with recessed wine enamel.
    for k in range(2):
        x=.136+.029*k
        arc=[(1.751,.063),(1.831,.107),(1.919,.076),(2.067,-.114),
             (1.935,-.067),(1.847,-.108),(1.765,-.064)]
        rings=[]
        for shrink,bevel,c in [(1,0,coal),(.98,.012,gold),(.90,.017,lip),(.82,.019,blue),(.56,.015,iron)]:
            row=[]
            for y,z in arc:
                v=(y-1.75)/.317
                row.append(vert((s*(x+.043*v+bevel),1.856+(y-1.856)*shrink-.075*k*v,
                                 z*shrink-.083*k),c,head))
            rings.append(row)
        join_rows(rings, reverse=s<0)
        if k:
            faces.append(tuple(rings[-1]))
        else:
            rib([(s*.15,1.804,.07),(s*.171,1.897,.057),(s*.188,1.991,-.045)],.008,gold,head)
    rib([(s*.016,1.79,.214),(s*.094,1.805,.173),(s*.155,1.784,.079)],.009,lip,head)
jewel((0,1.823,.211),.035,.057,1,head)
finish('Kiyamet_helm')

pack(DEST)
