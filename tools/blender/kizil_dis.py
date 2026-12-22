"""Kızıl Diş · stamped maw and split crest for Kül Mızrakçısı.
blender -b -t 2 --python-exit-code 1 -P tools/blender/kizil_dis.py [-- /tmp/kizildis.glb]
Original forms and vertex pigments. Only the shipped CC0 Rahibe bind rig is read.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, blend, faces, finish, head, hip, join_rows, neck, pack, sp, vert

source = SOURCE.with_name('rahibe.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('kizildis.glb')
ash, jet, ore, flint = 0x1a1721, 0x282934, 0x40404b, 0x656273
marrow, bone, ivory = 0x8f6749, 0xd7be91, 0xf4e6bc
blood, lake, red, rust, bronze, brass = 0x431217, 0x7d1b22, 0xb73125, 0x61301e, 0xaf6735, 0xe0a353


def bind(y):
    if y<1.06:
        return blend(hip,'spine_01',(y-.966)/.094)
    if y<1.131:
        return blend('spine_01','spine_02',(y-1.06)/.071)
    if y<1.239:
        return blend('spine_02',sp,(y-1.131)/.108)
    return blend(sp,neck,(y-1.43)*6)


def fang(path,sign,weight):
    """Fluted scrimshaw, blunt root to a curved enamel tip."""
    rows = []
    for x,y,z,r,c in path:
        row = []
        for i in range(7):
            a = i*pi*2/7
            row.append(vert((sign*x+r*sin(a),y,z+.83*r*cos(a)),c,
                            weight(y) if callable(weight) else weight,.89+.22*cos(a)))
        rows.append(row)
    join_rows(rows)
    faces.append(tuple(rows[-1]))


# Stamped core, narrow at the sides and deeper in front. The stepped lower
# course stays above the original girdle; no skirt or upper-arm sleeve.
profile = [(1.048,.17,.141,.042,rust),(1.057,.176,.147,.043,brass),
           (1.067,.17,.141,.041,blood),(1.112,.155,.134,.038,jet),
           (1.166,.151,.135,.043,ore),(1.214,.161,.146,.045,ash),
           (1.268,.176,.154,.048,jet),(1.32,.182,.145,.031,blood),
           (1.375,.185,.13,.016,lake),(1.418,.177,.124,.005,red),
           (1.444,.145,.114,-.004,bronze),(1.463,.094,.101,-.009,ash)]
core = []
for i,(y,w,d,z,c) in enumerate(profile):
    row = []
    for j in range(36):
        a = j*pi/18
        h = y-.016*cos(2*a)-.01*max(0,cos(a))**8
        p = (w*sin(a),h,z+d*cos(a)*(1+.37*sin(a)**2))
        row.append(vert(p,c,bind(h),.87+.14*cos(6*a)))
    core.append(row)
join_rows(core)

# Descending charcoal lozenges, not a fabric skirt. The narrow lower edge
# of one lozenge overlaps the stamped seam of its neighbour.
for k in range(4):
    for j in range(-5,6):
        rows = []
        for t,d,c in [(0,.014,bronze if k==3 else flint),(.19,.015,ore),(.76,.006,jet),(1,-.006,ash)]:
            row = []
            for u in (-1,-.75,0,.75,1):
                a = pi+(j+.48*u)*.354
                h = 1.078+.069*k+.093*t-.032*(1-t)*(1-abs(u))
                l = d-.009*abs(u)
                w = (.165,.156,.163,.176)[k]
                p = ((w+l)*sin(a),h,.019+(.132+l)*cos(a))
                row.append(vert(p,c,bind(h),.75+.36*(1-abs(u))))
            rows.append(row)
        join_rows(rows,False)

# Upturned stamped cheeks under the collar. Teeth grow from the lower
# return. Their spacing matches the two enamel crests above the temples.
for s,side in ((-1,'r'),(1,'l')):
    jaw = []
    for x,y,z,span in [(0,1.135,.187,.07),(.022,1.142,.186,.079),
                       (.064,1.16,.18,.082),(.101,1.204,.171,.075),
                       (.129,1.25,.153,.062),(.145,1.313,.126,.041),
                       (.157,1.38,.1,.023)]:
        row = []
        for k,d,c in [(-1,0,ash),(-.91,.015,bronze),(-.77,.021,red),
                      (-.57,.014,lake),(-.43,.011,blood),(.07,.029,red),
                      (.28,.027,red),(.55,.022,lake),(.62,.032,bronze),
                      (.86,.031,red),(1,.013,blood)]:
            h = y+k*span
            row.append(vert((s*x,h,z+d),c,bind(h),1-.12*k))
        jaw.append(row)
    join_rows(jaw,False,s<0)
    for x,y,z,d in [(.031,1.201,.207,.064),(.07,1.223,.201,.079),(.11,1.25,.192,.108)]:
        fang([(x,y-.013,z,.012,rust),(x,y,z+.01,.018,marrow),
              (x,y+.32*d,z+.014,.014,bone),(x-.006,y+.74*d,z+.009,.008,ivory),
              (x-.019,y+d,z-.001,.002,ivory)],s,bind)
    # A bevelled bronze wedge follows each clavicle, with its outer corner
    # borrowed by the arm. Both sides of the underarm remain open.
    wing = []
    for a,h,w in [(-1.87,1.29,.029),(-1.52,1.358,.054),(-1.06,1.408,.073),
                  (-.47,1.459,.066),(0,1.476,.081),(.52,1.454,.067),
                  (1.01,1.423,.048),(1.55,1.365,.033),(1.88,1.308,.02)]:
        row = []
        for k,m,c in [(-1,.001,ash),(-.85,.013,bronze),(-.71,.015,brass),
                      (-.59,.009,jet),(-.26,.016,red),(.24,.027,lake),
                      (.49,.014,ash),(.74,.023,bronze),(.87,.024,brass),(1,.005,rust)]:
            x = .157+.019*cos(a)+k*w
            y = h+m*cos(a)-.036*max(0,k)
            z = .004+(.122+m)*sin(a)
            wt = blend('clavicle_'+side,'upperarm_'+side,max(0,x-.178)*6)
            row.append(vert((s*x,y,z),c,wt))
        wing.append(row)
    join_rows(wing,False,s>0)
finish('KizilDis_armor')

# Shallow scaled skull; the top divides into two swept, red enamel fins.
cap = []
for i,(y,w,d,c) in enumerate([(1.635,.098,.134,ash),(1.645,.107,.141,bronze),
                               (1.657,.109,.144,red),(1.672,.106,.14,jet),
                               (1.68,.107,.14,flint),(1.711,.088,.118,ore),
                               (1.733,.059,.088,jet),(1.748,.013,.03,ash)]):
    row = []
    for j in range(24):
        a = pi*j/12
        h = y-max(0,-cos(a))**2*.066*(1-i/7)+.008*cos(4*a)
        row.append(vert((w*sin(a),h,.028+d*cos(a)),c,head,.88+.13*cos(6*a)))
    cap.append(row)
join_rows(cap)
faces.append(tuple(cap[-1]))
for s in (-1,1):
    crest = []
    for x,y,z,w,h in [(.014,1.64,.17,.012,.013),(.034,1.68,.157,.023,.026),
                      (.061,1.716,.116,.027,.037),(.079,1.753,.047,.022,.055),
                      (.095,1.786,-.021,.017,.046),(.097,1.817,-.063,.011,.028),
                      (.086,1.85,-.082,.004,.006)]:
        crest.append([vert((s*(x+w*u),y+h*v,z),c,head)
                      for u,v,c in [(-1,-.84,jet),(-.77,.61,lake),(-.44,.87,red),
                                    (0,1,brass),(.59,.62,red),(.72,.08,lake),
                                    (1,-.42,bronze),(.67,-1,ash),(.14,-1.28,jet)]])
    join_rows(crest,reverse=s<0)
    faces.append(tuple(crest[-1][::s]))
    cheek = []
    for x,y,z,w in [(.076,1.505,.118,.019),(.089,1.531,.104,.036),
                    (.1,1.57,.062,.06),(.103,1.609,.035,.073),
                    (.098,1.65,.027,.089),(.085,1.675,.025,.083)]:
        cheek.append([vert((s*(x+dx),y+dy,z+t*w),c,head)
                      for t,dx,dy,c in [(-1,-.021,0,ash),(-.8,.002,0,ore),(-.19,.017,0,red),
                                        (.31,.021,.004,lake),(.69,.012,.007,brass),
                                        (.78,.008,.009,bone),(1,-.008,.012,ivory)]])
    join_rows(cheek,False,s>0)
    fang([(.092,1.537,.126,.009,marrow),(.104,1.564,.121,.014,bone),
          (.108,1.609,.114,.01,ivory),(.106,1.64,.119,.002,ivory)],s,head)
finish('KizilDis_helm')
pack(dest,source,'Kızıl Diş')
