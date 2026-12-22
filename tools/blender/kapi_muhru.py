"""Kapı Mührü · cast-iron gate cuirass and arch helm for Zincir Bekçisi.
blender -b -t 2 --python-exit-code 1 -P tools/blender/kapi_muhru.py [-- /tmp/kapimuhru.glb]
Original geometry and vertex paint. Only the shipped CC0 Bekçi bind rig is read.
"""
from math import cos, sin, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, boss, faces, finish, head, hip, join_rows, pack, rib, shell, sp, vert

source = SOURCE.with_name('bekci.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('kapimuhru.glb')
coal, cold, iron, pewter, steel = 0x161721, 0x242837, 0x393f4d, 0x616877, 0x989da5
oak, leather, brass, gilt, sun, blue = 0x302524, 0x57362c, 0x99713d, 0xc49c5a, 0xebcc85, 0x40909d


def chest(y):
    if y < 1.14:
        return blend(hip,'spine_01',(y-1.035)/.105)
    if y < 1.224:
        return blend('spine_01','spine_02',(y-1.14)/.084)
    return blend('spine_02',sp,(y-1.224)/.095)


def octagon(p, normal, radius, bind):
    """Cast surround, recessed channel, raised stops and slotted lock plate."""
    v = V((0,1,0))
    n = V(normal).normalized()
    u = v.cross(n)
    rows = []
    for size,d,c in [(1,0,coal),(1,.065,iron),(.92,.112,steel),(.85,.105,cold),
                     (.82,.055,coal),(.76,.058,brass),(.72,.147,gilt),(.66,.16,sun),
                     (.61,.123,brass),(.53,.118,coal),(.49,.154,iron),(.3,.192,cold)]:
        row = []
        for i in range(8):
            a = (i+.5)*pi/4
            coord = V(p)+radius*(size*(u*cos(a)+v*sin(a))+n*d)
            row.append(vert(coord,c,bind,.88+.17*sin(a)+.14*cos(2*a)))
        rows.append(row)
    join_rows(rows)
    faces.append(tuple(rows[-1]))
    for s in (-1,1):
        # Raised iron jaws leave a dark vertical slot in the middle.
        rung = []
        for h,w,d,c in [(-.36,.09,.19,brass),(-.31,.11,.23,gilt),
                        (.02,.06,.22,brass),(.16,.16,.23,sun),(.29,.085,.19,gilt)]:
            rung.append([vert(V(p)+radius*(s*u*(.046+t*w)+h*v+n*(d+z)),c,bind)
                         for t,z in [(0,0),(.15,.037),(.88,.039),(1,0),(.53,-.039)]])
        join_rows(rung,reverse=s<0)


# Two halves of a gate meet on the sternum. Break each field into bevels,
# a recessed face, a raised pilaster, and the return under the arm.
cut = [(1.097,.169,.177,-.101),(1.143,.169,.18,-.105),
       (1.208,.165,.17,-.091),(1.249,.173,.179,-.106),
       (1.304,.178,.192,-.121),(1.369,.193,.213,-.142),
       (1.427,.198,.206,-.143),(1.486,.203,.179,-.131),
       (1.529,.18,.151,-.108),(1.558,.144,.128,-.095)]
for f in (-1,1):
    for s in (-1,1):
        rows = []
        for i,(y,w,z,b) in enumerate(cut):
            line = []
            for u,lift,c in [(0,.003,coal),(.045,.015,brass),(.09,.014,iron),
                             (.33,.01,pewter),(.59,.0,iron),(.64,.0,cold),(.67,.01,steel),
                             (.72,.012,pewter),(.78,-.004,coal),(.86,-.003,iron),
                             (.96,.0,pewter),(1,-.008,steel),(1.035,-.039,cold),(1.02,-.073,coal)]:
                h = y+(.023*u if i<4 else -.018*u if i>6 else 0)
                depth = ((z if f>0 else b)+f*(lift-.037*u*u))
                line.append(vert((s*w*u,h,depth),c,chest(h),.91+.13*cos(i*1.5)))
            rows.append(line)
        join_rows(rows,False,s*f<0)
        # Diagonal reinforcing bars run below the armholes, not across the joints.
        for k in (3,6):
            path = []
            for j in range(6):
                t = j/5
                y,w,z,b = cut[k]
                path.append((s*(.023+w*t*.79),y+.054*t,(z if f>0 else b)+f*(.022-.034*t*t)))
            rib(path,.009,steel if k==3 else gilt,chest,5)
    octagon((0,1.381,.228 if f==1 else -.159),(0,0,f),.113 if f==1 else .094,sp)

# Short waist cinch and an angular gorget. The belt slot stays separate.
shell([(1.115,.177,.144,.036,oak),(1.128,.182,.148,.036,steel),
       (1.14,.183,.148,.036,cold),(1.192,.179,.145,.034,leather),
       (1.204,.184,.151,.034,brass),(1.218,.179,.148,.034,gilt),
       (1.229,.167,.143,.035,coal)],
      lambda x,y,z,a,i: ((x,y,z),chest(y)),24)
shell([(1.497,.213,.168,.028,cold),(1.515,.21,.17,.027,iron),
       (1.533,.18,.158,.025,pewter),(1.564,.14,.136,.025,cold),
       (1.579,.152,.149,.025,steel),(1.585,.151,.147,.025,gilt)],
      lambda x,y,z,a,i: ((x,y-.032*max(0,cos(a)),z),sp),12)

for s,side in ((1,'l'),(-1,'r')):
    upper = 'upperarm_'+side
    # Bent lintels step down to the sleeve. A split return leaves the elbow free.
    for layer in (0,1):
        lines = []
        for t,r,c in [(0,-.01,cold),(.1,.002,pewter),(.23,.004,iron),
                      (.64,0,cold),(.77,.006,iron),(.83,.012,brass),(.91,.014,gilt),(1,-.006,coal)]:
            line = []
            for i in range(-6,7):
                a = i*pi/10
                dy = .112+.016*layer+r
                x = .151+.156*t-.033*layer-.027*(i/6)**2
                y = 1.482+dy*min(1,1.18*cos(a))-.089*t*t
                z = .024+dy*max(-1,min(1,1.18*sin(a)))
                wt = blend('clavicle_'+side,upper,(x-.132)/.189)
                line.append(vert((s*x,y,z),c,wt,.86+.14*cos(4*a)))
            lines.append(line)
        join_rows(lines,False,s<0)
    octagon((s*.247,1.506,.153),(s*.32,0,.947),.046,blend('clavicle_'+side,upper,.55))
    # Close-fitting upper-arm leather, separate from the removable glove.
    axis = V((s*.191,-.212,.005))
    across = V((s*.743,.669,0))
    lines = []
    for t,r,c in [(.16,.081,cold),(.3,.085,iron),(.36,.085,oak),(.53,.075,leather),
                  (.59,.079,coal),(.63,.078,steel),(.71,.069,iron),(.78,.064,oak)]:
        lines.append([vert(V((s*.221,1.486,.021))+axis*t+
                           r*(across*cos(a)+V((0,0,sin(a)))),c,upper,.9+.1*cos(5*a))
                      for j in range(12) for a in [j*pi/6]])
    join_rows(lines,reverse=s<0)
    for j in range(3):
        boss((s*(.047+.044*j),1.171,.183-.014*j*j),(.009,.009,.009),brass,chest(1.171),6)
finish('KapiMuhru_armor')


# Low iron dome. The nape drops behind the head but never covers the mouth.
shell([(1.731,.116,.137,.05,coal),(1.742,.12,.145,.049,cold),
       (1.759,.125,.15,.047,pewter),(1.78,.123,.149,.046,iron),
       (1.808,.119,.137,.044,iron),(1.844,.083,.107,.044,cold),
       (1.857,.049,.069,.047,brass),(1.861,.006,.009,.047,iron)],
      lambda x,y,z,a,i: ((x,y-.107*max(0,-cos(a))*(1-i/7)+.026*max(0,cos(a))**4*(1-i/7),z),head),16)
for s in (-1,1):
    # Recessed cheek returns under the spring of the brow.
    rows = []
    for y,x,z,c in [(1.599,.078,.119,coal),(1.612,.084,.127,brass),
                    (1.634,.096,.137,iron),(1.724,.112,.139,pewter),
                    (1.756,.111,.139,iron),(1.777,.101,.137,cold)]:
        rows.append([vert((s*(x+dx),y+dy,z+dz),col,head)
                     for dx,dy,dz,col in [(-.017,.003,-.191,coal),(.014,.0,-.129,cold),
                                           (.024,0,-.077,c),(.023,0,-.032,iron),
                                           (.011,0,.004,steel),(-.018,.003,.021,brass),(-.036,.006,.014,gilt)]])
    join_rows(rows,False,s<0)
    boss((s*.129,1.714,.058),(.013,.025,.025),brass,head,7)
# Stepped arch over the eyes: dark inlay, thick outer iron and one gold keystone.
arch = []
for j in range(-8,9):
    a = j*pi/16
    arch.append([vert(((.114+dr)*sin(a),1.707+(.057+dr)*cos(a),
                       .155+.045*cos(a)+d),c,head)
                 for dr,d,c in [(-.007,-.008,cold),(-.005,.006,gilt),(.005,.011,brass),
                                (.011,.004,coal),(.026,.006,iron),(.034,0,steel),
                                (.032,-.014,cold),(.011,-.017,coal)]])
join_rows(arch)
boss((0,1.781,.21),(.023,.03,.014),gilt,head)
boss((0,1.781,.221),(.011,.016,.007),blue,head,6)
finish('KapiMuhru_helm')
pack(dest,source,'Kapı Mührü')
