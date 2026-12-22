"""Bulut Çözgüsü · student mantle and leather fillet for Fırtına Cadısı.
blender -b -t 2 --python-exit-code 1 -P tools/blender/bulut_cozgusu.py [-- /tmp/bulutcozgusu.glb]
Original cloth panels and pigments. Only the shipped CC0 Cadı bind rig is read.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, blend, faces, finish, head, join_rows, neck, pack, rib, sp, vert

source = SOURCE.with_name('cadi.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('bulutcozgusu.glb')
ink, navy, indigo, weave, iris = 0x212133, 0x303349, 0x414568, 0x565b74, 0x797989
peat, olive, sage, hay, linen = 0x333628, 0x464f38, 0x636e4a, 0x8a9366, 0xc1af84
hide, dark, tan = 0x654834, 0x352b24, 0x926a47


def bind(y):
    if y < 1.13:
        return blend('spine_01','spine_02',(y-1.046)/.084)
    if y < 1.237:
        return blend('spine_02',sp,(y-1.13)/.107)
    return blend(sp,neck,(y-1.432)*5)


# A short, tailored canvas doublet. Bias-cut sides taper in from the arms.
courses = [(1.038,.169,.162,-.097,ink),(1.05,.163,.163,-.091,weave),
           (1.074,.145,.151,-.076,indigo),(1.109,.13,.151,-.068,navy),
           (1.158,.126,.161,-.069,indigo),(1.203,.128,.17,-.078,indigo),
           (1.246,.135,.185,-.093,weave),(1.28,.143,.192,-.1,indigo),
           (1.321,.137,.169,-.104,navy),(1.36,.146,.155,-.108,indigo),
           (1.412,.157,.118,-.104,ink),(1.45,.106,.088,-.099,navy)]
for side in (1,-1):
    panel = []
    for i,(y,w,f,b,c) in enumerate(courses):
        row = []
        for j in range(-10,11):
            u = j/10
            z = f-.027*u**4 if side>0 else b+.029*u*u
            if i<5:
                z -= side*(.09-.018*i)*u**4
            dart = .004*cos(3*pi*u)-.005*(abs(j)==6)
            col = ink if abs(j) in (6,10) else navy if abs(j)==5 else c
            row.append(vert((w*u,y,z+side*dart),col,bind(y),.85+.18*cos(3*pi*u)))
        panel.append(row)
    join_rows(panel,False,side<0)
# A bent basket-stitch placket. Each toggle is two plaited cords and a
# small turned wooden dowel, all in the same draw as the lining.
placket = []
for i,(y,w,z,_,_) in enumerate(courses[:9]):
    x = -.031+.052*sin((i-1)*.39)
    if i==8:
        z -= .018  # turn the end under the shawl
    placket.append([vert((x+u,y,z+d),c,bind(y))
                    for u,d,c in [(-.022,.004,ink),(-.016,.01,iris),(.012,.008,navy),
                                  (.016,.009,weave),(.022,.005,ink)]])
    if i not in (3,4,5,6,7):
        continue
    for s in (-1,1):
        rib([(x+.047*t,y+s*.0065*sin(t*2*pi),z+.014+s*.003*cos(t*2*pi))
             for t in (-1,-.75,-.48,-.2,.1,.36,.58,.8,1)],.0035,linen if s>0 else hay,bind,4)
    rib([(x+.031+u*.005,y+.016*u,z+.021) for u in (-1,0,1)],.005,tan,bind,6)
join_rows(placket,False)

# The shawl is gathered over one shoulder. Cross sections morph from a
# broad oblique border into short, uneven pleats at the throat. Only the
# outer cloth follows each upper arm, leaving the elbows entirely free.
rows = []
for i,(h,w,f,b,c) in enumerate([
        (1.334,.231,.188,-.136,peat),(1.341,.233,.188,-.135,hay),
        (1.349,.233,.183,-.134,olive),(1.364,.231,.176,-.133,sage),
        (1.389,.224,.168,-.134,olive),(1.396,.219,.164,-.129,peat),
        (1.414,.212,.162,-.125,sage),(1.429,.192,.143,-.116,olive),
        (1.453,.155,.117,-.11,hay),(1.46,.128,.108,-.104,olive),
        (1.477,.097,.098,-.09,peat)]):
    row = []
    for j in range(30):
        a = 2*pi*j/30
        u,v = sin(a),cos(a)
        t = i/10
        tuck = (.011+.004*cos(5*a))*sin(4*a+.62)*(.7-.3*t)
        y = h+tuck+.042*abs(u)**3*(1-t)-.018*max(0,v)**4+.032*u*(1-t)
        z = (.018+(f-.018)*v if v>0 else .018+(.018-b)*v)+.005*sin(7*a)+.012*max(0,v)**5*(1-t)
        x = (w+.006*sin(6*a))*u
        if abs(u)>.72:
            side = 'l' if u>0 else 'r'
            wt = blend('clavicle_'+side,'upperarm_'+side,max(0,abs(x)-.151)*7)
        else:
            wt = bind(y)
        row.append(vert((x,y,z),c,wt,.88+.13*cos(9*a)+.12*sin(a)))
    rows.append(row)
join_rows(rows)
finish('BulutCozgusu_armor')

# A smooth, rolled leather sun band with a low soft peak. The back is
# open above the braid. A closed cross section avoids paper-thin edges.
band = []
for j in range(-11,12):
    a = j*.207
    forward = max(0,cos(a))
    line = []
    for d,h,c in [(-.008,-.008,ink),(-.001,-.014,dark),(.004,-.014,hide),
                    (.007,-.011,tan),(.005,.004,hide),(.001,.015,dark),
                    (-.008,.013,peat)]:
        peak = .027*forward**6 if c in (hide,tan) and h<0 else 0
        p = ((.099+d)*sin(a),1.668+h-.018*sin(a)**2+.006*sin(2*a),
             .034+(.126+d)*cos(a)+peak)
        line.append(vert(p,c,head,.86+.13*cos(3*a)))
    band.append(line)
join_rows(band)
faces.append(tuple(reversed(band[0])))
faces.append(tuple(band[-1]))
finish('BulutCozgusu_helm')
pack(dest,source,'Bulut Çözgüsü')
