"""Keçe Mührü · folded felt mantle and close coif for Kan Rahibi.
blender -b -t 2 --python-exit-code 1 -P tools/blender/kece_muhur.py [-- /tmp/kecemuhur.glb]
Original cloth panels, stitches and vertex pigments. Only the shipped CC0 bind rig is read.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, blend, faces, finish, head, join_rows, pack, rib, sp, torso, vert

source = SOURCE.with_name('rahip.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('kecemuhur.glb')
pitch, coal, felt, smoke, marl = 0x211d20, 0x302c2c, 0x41403e, 0x57524e, 0x776d61
linen, bone, dark, wine, warp = 0xb39e7d, 0xd1bd9a, 0x3b1c21, 0x6d2931, 0x894039


def tunic(profile, tilt=0):
    rows = []
    for i,(y,w,d,z,c) in enumerate(profile):
        row = []
        for j in range(32):
            a = pi*j/16
            fold = .003*cos(10*a+.34*i)+.002*sin(7*a)
            x = (w+fold)*sin(a)
            h = y+tilt*sin(a)+.006*cos(3*a-.25*i)
            depth = z+(d+fold)*cos(a)*(1+.36*sin(a)**2)
            row.append(vert((x,h,depth),c,torso(h),.85+.15*cos(10*a+.34*i)))
        rows.append(row)
    join_rows(rows)


# A fitted backing and a narrow woven sash. Both stop above the original girdle.
tunic([(1.126,.165,.143,.048,pitch),(1.161,.158,.126,.041,coal),
       (1.229,.159,.119,.043,felt),(1.298,.174,.126,.047,coal),
       (1.371,.192,.136,.042,smoke),(1.435,.195,.135,.033,felt),
       (1.499,.182,.126,.024,coal),(1.546,.158,.098,.021,felt),
       (1.565,.093,.079,.012,coal)])
tunic([(1.13,.165,.16,.048,dark),(1.141,.169,.167,.047,warp),
       (1.163,.17,.163,.046,wine),(1.178,.171,.156,.044,dark),
       (1.192,.169,.154,.044,warp),(1.22,.165,.145,.044,wine),
       (1.225,.16,.134,.044,dark)],.014)

# Five broad woven tongues per face. Stagger the overlaps so every cut edge
# is visible from above. The central tongue covers the inner corners.
for f in (-1,1):
    for j in (-2,2,-1,1,0):
        tab = []
        for i,(h,x,w,z,edge) in enumerate([
                (1.224,.059,.036,.17,pitch),(1.236,.059,.04,.181,marl),
                (1.255,.059,.042,.184,smoke),(1.274,.059,.043,.183,coal),
                (1.347,.065,.047,.19,felt),(1.419,.07,.05,.177,smoke),
                (1.48,.073,.044,.159,felt),(1.539,.072,.042,.128,coal)]):
            row = []
            for k,u in enumerate((-1,-.87,-.71,-.42,0,.43,.73,.91,1)):
                a = abs(j)
                y = h+max(0,1-i*.2)*(.041*a+.014*u*u+.007*j)
                xx = j*x+w*u+.009*sin(4*h)
                d = z-.029*(xx/.18)**2+.018*(2-a)+.005*cos(2*pi*u)
                c = (marl if k==1 else coal if k in (0,8) else
                     linen if i==2 and k in (3,5) else edge)
                row.append(vert((xx,y,.037+f*(d-.037)),c,torso(y),.84+.13*cos(2*pi*u)))
            tab.append(row)
        join_rows(tab,False,f<0)
    # Hand-sewn crosses, not a metallic clasp.
    for y,z in ((1.309,.228),(1.358,.229)):
        for s in (-1,1):
            rib([(-.012,y-.012*s,.037+f*(z-.045)),(0,y,.037+f*(z-.036+s*.003)),
                 (.012,y+.012*s,.037+f*(z-.045))],.0032,linen,torso,4)

# Half capelet, pleated on the bias. Its outside edge follows the upper arm.
roll = []
for y,w,d,c in [(1.401,.269,.156,coal),(1.408,.279,.165,marl),
                (1.421,.274,.167,smoke),(1.469,.252,.17,felt),
                (1.511,.229,.154,coal),(1.55,.194,.135,smoke),
                (1.579,.151,.114,marl),(1.575,.118,.099,coal),
                (1.552,.09,.082,pitch)]:
    row = []
    for j in range(48):
        a = j*pi/24
        fold = cos(12*a)
        shoulder = abs(sin(a))
        dip = max(0,cos(a))**3
        x = (w+.007*fold)*sin(a)
        z = .029+(d+.011*fold)*cos(a)*(1+.36*sin(a)**2)+.041*dip
        h = y+.021*shoulder**3+(.048-.074*(y-1.4)/.18)*dip+.008*sin(a*5)
        arm = 'upperarm_l' if x>0 else 'upperarm_r'
        wt = blend(sp,arm,max(0,abs(x)-.167)*5.2)
        row.append(vert((x,h,z),c,wt,.84+.2*fold))
    roll.append(row)
join_rows(roll)
finish('KeceMuhur_armor')

# A padded linen coif with cheek cutouts and a low fold behind the ears.
cap = []
for i,(y,w,d,c,lift) in enumerate([
        (1.621,.082,.102,coal,1),(1.63,.091,.114,marl,1),
        (1.65,.099,.118,felt,.87),(1.718,.104,.123,coal,.42),
        (1.755,.103,.121,smoke,.21),(1.795,.097,.113,felt,.04),
        (1.827,.072,.093,smoke,0),(1.842,.045,.067,coal,0),
        (1.844,.023,.034,felt,0)]):
    row = []
    for j in range(32):
        a = j*pi/16
        f = max(0,cos(a))
        h = y+lift*(.127*min(1,1.78*f*f)-.013*cos(3*a))
        row.append(vert((w*sin(a),h,.052+d*cos(a)-.015*(1-lift)),c,head,.87+.09*cos(8*a+.35*i)))
    cap.append(row)
join_rows(cap)
faces.append(tuple(cap[-1]))

# Offset folded binding, doubled over at the temple. Keep the brow clear.
wrap = []
for y,w,d,c,slope in [(1.747,.102,.121,pitch,.006),(1.754,.11,.13,smoke,.007),
                      (1.771,.111,.131,marl,.011),(1.778,.108,.129,coal,.013),
                      (1.783,.112,.13,smoke,.01),(1.793,.11,.128,felt,.003),
                      (1.802,.102,.122,marl,-.005),(1.803,.094,.116,coal,-.008)]:
    wrap.append([vert((w*sin(a),y+slope*sin(a)-.026*max(0,-cos(a)),.046+d*cos(a)),
                      c,head,.84+.13*cos(5*a+y*37)) for a in (pi*j/16 for j in range(32))])
join_rows(wrap)
finish('KeceMuhur_helm')
pack(dest,source,'Keçe Mührü')
