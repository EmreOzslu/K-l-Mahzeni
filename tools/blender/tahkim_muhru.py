"""Tahkim Mührü · oxblood jack and flanged brow for Demir Arbaletçi.
blender -b -t 2 --python-exit-code 1 -P tools/blender/tahkim_muhru.py [-- /tmp/tahkimmuhru.glb]
Original reliefs, colour and weighting. Only the shipped CC0 bind skeleton is read.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, boss, faces, finish, head, join_rows, pack, pos, rib, shell, sp, torso, vert

source = SOURCE.with_name('arbalet.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('tahkimmuhru.glb')
coal, iron, slate, steel, tin = 0x23232c, 0x343c46, 0x566779, 0x8a9ba6, 0xc8d6d4
tar, hide, ox, clay, rust, brass = 0x2e191b, 0x4d1e26, 0x742d30, 0x9a4533, 0x794b35, 0xc48c54

# Pressed vest. The courses turn over at the waist, above the original belt.
courses = [(1.085,.195,.154,.036,tar),(1.097,.201,.158,.035,clay),
           (1.111,.193,.152,.035,hide),(1.161,.184,.144,.036,ox),
           (1.22,.185,.141,.037,hide),(1.29,.207,.147,.036,ox),
           (1.355,.237,.159,.029,hide),(1.417,.245,.154,.026,ox),
           (1.473,.234,.145,.021,hide),(1.526,.219,.135,.014,ox),
           (1.551,.168,.108,.018,tar),(1.558,.124,.094,.018,hide),
           (1.573,.115,.092,.02,rust)]

def shape(x,y,z,a,i):
    return (x,y-.023*max(0,cos(a))**2*(i>8),z+.019*cos(a)*sin(a)**2),torso(y)

shell(courses,shape,24)
shell([(1.506,.174,.146,.014,iron),(1.524,.17,.142,.016,slate),
       (1.545,.142,.121,.021,coal),(1.557,.128,.108,.017,hide),
       (1.575,.116,.104,.019,steel)],
      lambda x,y,z,a,i: ((x,y-.038*max(cos(a),0),z),sp),20)
# Hooked leather straps carry the weight of the gate across the shoulders.
for s in (-1,1):
    strap = []
    for x,y,z in [(.099,1.421,.193),(.145,1.47,.161),(.165,1.534,.106),
                  (.165,1.571,.044),(.16,1.572,-.024),(.153,1.534,-.086),
                  (.136,1.463,-.108),(.106,1.421,-.125)]:
        strap.append([vert((s*(x+.028*u),y-.008*u,z-.14*z*u),c,sp)
                      for u,c in [(-1,coal),(-.82,rust),(-.56,tar),(.55,hide),(.85,rust),(1,tar)]])
    join_rows(strap,False,s<0)
    for p in [(s*.145,1.47,.164),(s*.136,1.463,-.11)]:
        boss(p,(.01,.01,.008),brass,sp,5)
for rear in (False,True):
    sign = -1 if rear else 1
    # Stepped diagonal leather tongues carry the inset gate.
    for i in (2,4,6):
        rows = []
        for u,r,color in [(0,.009,tar),(.09,.012,rust),(.17,.012,clay),
                          (.41,.008,ox),(.94,.003,hide),(1,0,tar)]:
            row = []
            for j in range(-8,9):
                a = j*pi/18
                w,d,z = [v+(t-v)*u for v,t in zip(courses[i][1:4],courses[i+2][1:4])]
                y = courses[i][0]*(1-u)+courses[i+2][0]*u+.042*abs(j/8)
                point = ((w+r)*sin(a),y,z+sign*(d+r+.022*sin(a)**2)*cos(a))
                row.append(vert(point,color,torso(y),.88+.12*cos(4*a)))
            rows.append(row)
        join_rows(rows,False,rear)

    # The chamfered hatch follows an arch rather than a flat square shield.
    def gate(x,y,h):
        return (x,1.366+y,.031+sign*(.183-.046*(x/.145)**2-.031*(y/.155)**2+h))

    outline = [(-.106,-.118),(-.059,-.131),(0,-.153),(.059,-.131),(.106,-.118),
               (.131,-.081),(.131,.047),(.104,.097),(.054,.131),(0,.146),
               (-.054,.131),(-.104,.097),(-.131,.047),(-.131,-.081)]
    rings = []
    for k,h,c in [(1,-.017,tar),(1,0,rust),(.94,.006,brass),(.88,.009,iron),
                  (.75,.017,steel),(.67,.02,tin),(.61,.016,iron),(.54,.006,coal),(.1,.011,slate)]:
        rings.append([vert(gate(x*k,y*k,h),c,torso(1.366+y*k),.98+1.6*x+.85*y)
                      for x,y in outline])
    join_rows(rings,reverse=rear)
    faces.append(tuple(rings[-1][::-1] if rear else rings[-1]))
    for j in (-1,0,1):
        rib([gate(j*.034,y,.022) for y in (-.086+.019*abs(j),0,.084-.016*abs(j))],
            .011 if j==0 else .007,steel if j==0 else rust,torso,5)
    for s in (-1,1):
        for y in (-.067,.047):
            p = gate(s*.108,y,.011)
            boss(p,(.009,.009,.009),brass,torso(p[1]),5)

# Overlapping radiating lames. The inner edge rides the clavicle; the
# shorter outer edge follows its own arm. The undersides stay open.
for s,side in [(-1,'r'),(1,'l')]:
    arm,clav = 'upperarm_'+side,'clavicle_'+side
    root = V((s*.21,1.475,.021))
    axis = V((s*.182,-.207,.003))
    up = V((s*.751,.661,0))
    forward = V((0,0,1))
    liner = []
    for t,r,col in [(-.18,.06,hide),(.03,.091,ox),(.31,.101,hide),
                    (.54,.093,ox),(.62,.091,rust),(.67,.083,tar)]:
        liner.append([vert(root+axis*t+r*(up*cos(a)+forward*sin(a)),col,
                           blend(clav,arm,.64+.8*t)) for j in range(14) for a in [j*pi/7]])
    join_rows(liner,reverse=s<0)
    for j in range(-3,4):
        rings = []
        for t,w,band in [(0,.12,tar),(.16,.64,hide),(.43,.96,iron),
                         (.84,1,slate),(.93,.97,steel),(1,.39,iron)]:
            row = []
            for k,r in [(-1,0),(-.83,.007),(-.64,.008),(.29,.011),(.79,.005),(1,0)]:
                a = (.26+.16*t)*j+.37*t+.27*k*w
                d = -.29+(.93-.034*abs(j))*t+.058*k*w
                radius = .105+.018*sin(pi*t)+r-.002*j
                point = root+axis*d+radius*(up*cos(a)+forward*sin(a))
                hue = brass if t==.93 and j%2==0 else tin if k==-.83 else band
                row.append(vert(point,hue,blend(clav,arm,.32+.66*t),1-.1*abs(k)))
            rings.append(row)
        join_rows(rings,False,s<0)
finish('TahkimMuhru_armor')


# A shallow, broken W-shaped flange; a single high folded ridge. The
# temple ends turn back, not down over either cheek.
def flange(x,y,z,a,i):
    front = max(0,cos(a))
    flare = (i in (1,2,3))
    notch = .018*cos(6*a)*front**2 if i<5 else 0
    return (x*(1+.11*abs(sin(2*a))),y+notch-.054*max(0,-cos(a))**2*(i<4),
            z+.036*front**4*flare),head

shell([(1.744,.115,.137,.04,coal),(1.754,.144,.151,.037,iron),
       (1.765,.149,.151,.037,tin),(1.774,.144,.149,.036,steel),
       (1.789,.119,.135,.036,coal),(1.822,.112,.123,.03,iron),
       (1.861,.076,.103,.019,slate),(1.878,.018,.047,.006,iron)],flange,16)
faces.append(tuple(range(len(pos)-16,len(pos))))
ridge = []
for y,z,height in [(1.779,.22,.008),(1.822,.159,.024),(1.875,.102,.036),
                   (1.885,.02,.047),(1.872,-.071,.034),(1.797,-.12,.008)]:
    ridge.append([vert((x,y+h*height,z),c,head) for x,h,c in
                  [(-.035,-.4,iron),(-.025,.1,steel),(-.012,.88,steel),
                   (0,1,slate),(.012,.88,steel),(.025,.1,steel),(.035,-.4,iron)]])
join_rows(ridge,False)
for s in (-1,1):
    rows = []
    for y,x,z,w,col in [(1.651,.092,.027,.021,tar),(1.665,.103,.036,.047,steel),
                        (1.708,.112,.033,.064,slate),(1.741,.125,.037,.068,iron),
                        (1.78,.116,.038,.066,ox)]:
        rows.append([vert((s*(x+.009*(1-u*u)),y+.011*u,z+u*w),
                          brass if u==1 else col,head) for u in (-1,-.8,-.25,.4,.83,1)])
    join_rows(rows,False,s>0)
    boss((s*.135,1.727,.041),(.012,.016,.016),brass,head,6)
    rib([(s*.031,1.77,.217),(s*.079,1.796,.16),(s*.121,1.768,.113),
         (s*.148,1.748,.056)],.006,brass,head)
finish('TahkimMuhru_helm')
pack(dest,source,'Tahkim Mührü')
