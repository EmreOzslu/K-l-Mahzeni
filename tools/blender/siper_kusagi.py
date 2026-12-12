"""Siper Kuşağı · original workshop kit for Demir Arbaletçi.
blender -b -t 2 --python-exit-code 1 -P tools/blender/siper_kusagi.py [-- /tmp/siperkusagi.glb]
Only the shipped CC0 arbalet skeleton is read; new geometry, pigment and weights.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, boss, faces, finish, head, join_rows, pack, pos, rib, shell, sp, torso, vert

source = SOURCE.with_name('arbalet.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('siperkusagi.glb')
ink, gun, slate, scale, steel = 0x1f2326, 0x303f49, 0x455c6d, 0x617482, 0x9a9e97
seam, moss, drill, linen = 0x483c2a, 0x6b6043, 0x96845b, 0xb8a379
tar, hide, pin = 0x322219, 0x684732, 0xb08b59

# Cropped padded jacket with a double-fold waistband and narrow standing collar.
shell([(1.063,.207,.161,.028,seam),(1.075,.212,.166,.029,linen),
       (1.086,.209,.165,.028,drill),(1.107,.19,.154,.033,moss),
       (1.146,.182,.149,.034,drill),(1.211,.182,.147,.035,moss),
       (1.29,.208,.155,.032,drill),(1.384,.243,.163,.028,moss),
       (1.461,.24,.151,.022,drill),(1.514,.225,.134,.021,moss),
       (1.551,.173,.116,.021,drill),(1.558,.118,.096,.025,seam),
       (1.578,.113,.096,.026,moss),(1.584,.11,.093,.027,linen)],
      lambda x,y,z,a,i: ((x,y-.017*cos(a)**2 if i>8 else y,z),torso(y)),24)
for s in (-1,1):
    # Heavy canvas tabs pass over the shoulders and into the back plate.
    rows = []
    for y,z in [(1.419,.158),(1.469,.144),(1.535,.11),(1.568,.049),
                (1.573,-.03),(1.537,-.071),(1.475,-.104),(1.39,-.101)]:
        rows.append([vert((s*(.142+.036*u),y-.013*u,z-.16*u*z),c,sp)
                     for u,c in [(-1,seam),(-.81,linen),(-.66,drill),(.77,moss),(1,tar)]])
    join_rows(rows,False,s<0)
    # Quarried blue cloth sleeves, square half-cap only on one upper arm.
    bone = 'upperarm_l' if s>0 else 'upperarm_r'
    start = V((s*.21,1.475,.021))
    axis = V((s*.182,-.207,.003))
    top = V((s*.751,.661,0))
    outer = V((0,0,1))
    rows = []
    for t,r,c in [(-.11,.066,gun),(.15,.099,slate),(.39,.096,gun),
                  (.61,.087,slate),(.68,.088,drill),(.72,.085,seam)]:
        rows.append([vert(start+t*axis+r*(top*cos(a)+outer*sin(a)),c,bone,.88+.15*cos(7*a))
                     for a in (j*pi/8 for j in range(16))])
    join_rows(rows,reverse=s<0)
    if s>0:
        rows = []
        for t,r,c in [(-.14,.073,gun),(.04,.099,scale),(.29,.106,slate),
                      (.49,.104,gun),(.52,.105,steel),(.56,.098,ink)]:
            row = []
            for j in range(11):
                a = (j-5)*.292
                v = start+t*axis+r*(top*cos(a)+outer*sin(a))
                row.append(vert(v,steel if j in (0,10) else c,blend(sp,bone,.82),.9+.12*cos(a)))
            rows.append(row)
        join_rows(rows,False)

# Square stepped breastplate. Both the creases and the recessed border are
# modelled; the upper-left tile is cut away under the moving arm.
def plate(x,y,w,h,back=False,offset=0):
    direction = -1 if back else 1

    def point(u,v,lift):
        a,b = x+w*u,y+h*v
        z = .026+direction*(.179-.99*a*a-.19*(b-1.33)**2+lift+offset)
        return a,b,z

    rings = []
    for scale_x,lift,c in [(1,-.016,ink),(.99,.002,gun),(.93,.009,steel),
                            (.84,.011,slate),(.79,.007,gun),(.68,.009,slate),(.12,.018,scale)]:
        row = []
        for u,v in [(-.88,-1),(0,-1),(.88,-1),(1,-.8),(1,.84),(.88,1),
                    (0,1),(-.88,1),(-1,.86),(-1,-.8)]:
            p = point(u*scale_x,v*scale_x,lift)
            row.append(vert(p,c,torso(p[1]),.9+.11*v+.14*u))
        rings.append(row)
    join_rows(rings,reverse=back)
    faces.append(tuple(rings[-1][::-1] if back else rings[-1]))
    for u in (-.73,.73):
        for v in (-.72,.72):
            p = point(u,v,.011)
            boss(p,(.009,.009,.008),pin,torso(p[1]),5)

plate(.039,1.347,.136,.136)
plate(-.14,1.31,.043,.095,offset=.006)
plate(-.014,1.362,.127,.12,True)
# A wide russet cinch with a short keeper on the left, no hanging tails.
shell([(1.13,.191,.155,.034,tar),(1.14,.193,.158,.034,pin),
       (1.15,.194,.159,.034,hide),(1.193,.194,.159,.034,hide),
       (1.199,.192,.158,.034,seam),(1.205,.188,.156,.034,tar)],
      lambda x,y,z,a,i:((x,y+.013*sin(a),z),torso(y)),24)
rib([(-.096,1.144,.176),(-.096,1.195,.176),(-.028,1.195,.201),
     (-.028,1.144,.201),(-.096,1.144,.176)],.007,pin,torso,5)
finish('SiperKusagi_armor')

# Rolled steel edge, short forward peak and squared crown. The cheek and
# jaw stay open; the edge turns down behind the ears, not over the eyes.
def cap(x,y,z,a,i):
    peak,tail = max(0,cos(a)),max(0,-cos(a))
    return (x*(1+.084*abs(sin(2*a))),y-.043*tail**2*(i<4),
            z+.031*peak**4*(i in (1,2))),head

shell([(1.744,.113,.129,.044,tar),(1.752,.135,.15,.042,ink),
       (1.762,.136,.15,.042,steel),(1.769,.124,.14,.041,slate),
       (1.787,.12,.139,.04,gun),(1.83,.111,.126,.038,slate),
       (1.855,.084,.096,.035,scale),(1.861,.022,.029,.035,slate)],cap,16)
faces.append(tuple(range(len(pos)-16,len(pos))))
nape = []
for y,w,d,c in [(1.641,.099,.12,ink),(1.65,.106,.126,drill),
                (1.707,.11,.123,hide),(1.762,.109,.122,tar)]:
    nape.append([vert((w*sin(a),y+.024*sin(a)**2,.034+d*cos(a)),c,head)
                 for a in (1.17+j*(2*pi-2.34)/12 for j in range(13))])
join_rows(nape,False)
for s in (-1,1):
    boss((s*.116,1.711,.055),(.012,.018,.014),pin,head,6)
    rib([(s*.034,1.777,.179),(s*.034,1.828,.161),(s*.032,1.854,.13),
         (s*.024,1.864,.05),(s*.03,1.858,-.052),(s*.04,1.788,-.096)],.006,scale,head,5)
finish('SiperKusagi_helm')
pack(dest,source,'Siper Kuşağı')
