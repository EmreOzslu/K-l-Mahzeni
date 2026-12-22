"""Patika Derisi · Gölge Avcısı travel leathers. Original panels, no textures.
blender -b -t 2 --python-exit-code 1 -P tools/blender/patika_derisi.py [-- /tmp/patikaderisi.glb]
Only the shipped CC0 avci.glb skeleton and bind matrices are copied.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, boss, faces, finish, head, join_rows, neck, pack, rib, shell, torso, vert

source = SOURCE.with_name('avci.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('patikaderisi.glb')
ink, tar, brown, hide, tan, flax = 0x201b1a, 0x362821, 0x573724, 0x764932, 0xa86b3f, 0xcba975
slate, rain, wax, seam, brass = 0x273337, 0x364951, 0x526769, 0x74807a, 0x9f7849

# Two cut-away sides. The band above the belt stays closed; the neckline
# opens into a V and the high armholes stay out of the upper-arm weights.
for s in (-1, 1):
    panels = [[], []]
    for y, w, d, z, front, cut, c in [
            (1.061,.201,.154,.032,0,0,ink), (1.073,.201,.155,.032,0,0,tan),
            (1.089,.193,.159,.032,0,0,brown), (1.164,.178,.142,.035,0,0,hide),
            (1.246,.189,.146,.034,0,0,brown), (1.312,.216,.155,.033,0,.07,hide),
            (1.385,.229,.157,.032,.08,.31,brown), (1.456,.239,.15,.027,.25,.45,brown),
            (1.506,.233,.134,.021,.39,.43,hide), (1.546,.213,.107,.015,.48,.37,brown),
            (1.568,.201,.079,.014,.54,.26,tar)]:
        for back, strip in enumerate(panels):
            gap = 0 if back else front
            row = []
            for j in range(13):
                a = gap+(pi/2-gap-cut)*j/12
                x = s*w*sin(a)
                h = y-.015*(j/12)**2 if cut else y
                depth = z+(-1 if back else 1)*d*cos(a)
                col = tar if j==0 else tan if j==1 else ink if j==12 else c
                row.append(vert((x,h,depth),col,torso(h),.77+.27*cos(2*a)+.12*sin(7*a)))
            strip.append(row)
    for back, strip in enumerate(panels):
        join_rows(strip, False, (s<0) != bool(back))
    join_rows([p[-1] for p in panels], False, s<0)

for j in range(3):
    y = 1.136+j*.074
    rib([(-.029,y,.18),(.032,y,.183)],.006,tar,torso,5)
    for s in (-1,1):
        boss((s*.026,y,.186),(.008,.008,.006),brass,torso(y),5)

# A single worn sling around the shoulder and opposite flank. The contrasting
# loops are separate folded leather, stitched along the outer edge.
sling = [(-.154,1.091,.145),(-.112,1.153,.165),(-.062,1.227,.191),
         (.002,1.307,.21),(.059,1.389,.208),(.113,1.478,.168),
         (.137,1.531,.114),(.147,1.582,.04),(.144,1.568,-.063),
         (.123,1.49,-.123),(.061,1.399,-.151),(-.003,1.303,-.15),
         (-.072,1.208,-.127),(-.123,1.139,-.106),(-.158,1.089,-.092)]
strap = []
selvage = []
for i, p in enumerate(sling):
    u = V((1,-.48 if i<6 else .47 if i>8 else 0,.34 if i in (0,1) else -.28 if i>12 else 0)).normalized()
    n = V((0,1 if 6<=i<=8 else 0,1 if i<7 else -1 if i>7 else 0)).normalized()
    row = []
    for a, b, c in [(-.036,0,ink),(-.031,.006,tan),(-.024,.009,brown),
                    (.024,.009,hide),(.031,.006,tan),(.036,0,tar)]:
        v = V(p)+a*u+b*n
        row.append(vert(v,c,torso(v.y)))
    strap.append(row)
    selvage.append(V(p)+.023*u+.011*n)
join_rows(strap, False)
for p, q in zip(selvage,selvage[1:]):
    for t in (.08,.58):
        rib([p.lerp(q,t),p.lerp(q,t+.27)],.0027,flax,torso,4)

# Flat envelope pouch, turned flap and one dark stud.
pouch = []
for y,z,w,c in [(1.078,.145,.051,tar),(1.087,.167,.066,hide),(1.184,.174,.067,brown),
                (1.203,.156,.063,tan),(1.192,.183,.07,tar),(1.169,.19,.064,hide),
                (1.151,.194,.06,tan),(1.145,.184,.058,ink)]:
    pouch.append([vert((.108+w*u,y+(.018*abs(u) if y<1.17 and z>.18 else 0),z-.036*u-.012*u*u),
                       c,torso(y),1-.36*abs(u)) for u in (-1,-.83,0,.83,1)])
join_rows(pouch,False)
boss((.108,1.164,.198),(.012,.012,.008),brass,torso(1.164),6)
finish('PatikaDerisi_armor')

# Coarse waxed canvas. The centre seam bends to the rear and ends in a
# short asymmetric wedge, not a tuft. The lip rolls outward round the face.
def cloth(y):
    return blend(neck,head,(y-1.51)/.112)

rows, ridge, lip = [], [], [[],[]]
for y,w,d,z,gap,shift,c in [
        (1.524,.147,.134,.021,.32,0,ink),(1.537,.154,.138,.024,.33,0,wax),
        (1.592,.128,.137,.038,.53,0,slate),(1.674,.111,.136,.041,.71,0,rain),
        (1.729,.117,.15,.04,.68,0,rain),(1.778,.126,.162,.035,.38,0,slate),
        (1.799,.125,.161,.032,.15,0,rain),(1.831,.113,.145,.024,.09,.005,wax),
        (1.861,.092,.108,-.015,.064,.012,rain),(1.882,.05,.067,-.072,.036,.02,rain),
        (1.89,.009,.013,-.15,.025,.031,slate)]:
    row = []
    for i in range(21):
        a = gap+(2*pi-2*gap)*i/20
        p = (shift+w*sin(a),y-.012*cos(a)-.013*sin(2*a),z+d*cos(a)-.018*max(0,-cos(a)))
        col = ink if i in (0,20) else wax if i in (1,19) else c
        row.append(vert(p,col,cloth(p[1]),.82+.28*cos(6*a)))
        if i==10:
            ridge.append((p[0],p[1],p[2]-.002))
        if i in (0,20) and len(rows)<7:
            lip[i//20].append(p)
    rows.append(row)
join_rows(rows,False)
for a,b in zip(rows[6:],rows[7:]):
    faces.append((a[-1],a[0],b[0],b[-1]))
faces.append(tuple(rows[-1]))
rib(ridge,.006,slate,cloth,5)
rib(lip[0]+[(0,1.786,.198)]+lip[1][::-1],.009,seam,cloth,6)
shell([(1.513,.127,.119,.034,slate),(1.531,.153,.135,.033,wax),
       (1.552,.149,.141,.031,rain),(1.562,.114,.128,.033,slate)],
      lambda x,y,z,a,i:((x,y-.019*cos(a)+.013*sin(a),z),cloth(y)),20)
finish('PatikaDerisi_helm')
pack(dest,source,'Patika Derisi')
