"""Sessiz Pusu · split reed mantle and silver-pine faun mask for Gölge Avcısı.
blender -b -t 2 --python-exit-code 1 -P tools/blender/sessiz_pusu.py [-- /tmp/sessizpusu.glb]
Original surfaces and vertex pigments. Only the shipped CC0 Avcı bind rig is read.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, faces, finish, head, join_rows, pack, rib, sp, torso, vert

source = SOURCE.with_name('avci.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('sessizpusu.glb')
shadow, coal, shingle, dusk = 0x14191f, 0x21262f, 0x343940, 0x55565a
peat, pine, sage, pewter, mist = 0x122728, 0x24514d, 0x45706a, 0x86a498, 0xcad3ba
bark, brass, flax = 0x48311e, 0xad7a40, 0xd6b475


# Sculpt close to the rest profile. The raised pattern lies on a bias, not
# over the arm sockets, and the short lower split sits above the stock belt.
course = [(1.075,.174,.181,-.101,bark),(1.097,.172,.183,-.102,brass),
          (1.104,.171,.18,-.099,shadow),(1.169,.161,.172,-.087,coal),
          (1.236,.161,.164,-.089,shingle),(1.305,.177,.18,-.101,coal),
          (1.365,.193,.19,-.113,peat),(1.425,.203,.174,-.122,shingle),
          (1.486,.205,.154,-.12,coal),(1.537,.168,.124,-.097,pine),
          (1.573,.111,.112,-.077,shadow)]
lining = []
for y,w,f,b,c in course:
    row = []
    for j in range(32):
        a = j*pi/16
        h = y+.022*sin(a)-.015*max(0,cos(a))**2
        z = (f+b+(f-b)*cos(a)*(1+.35*sin(a)**2))*.5
        row.append(vert((w*sin(a),h,z),c,torso(h),.83+.1*cos(7*a)))
    lining.append(row)
join_rows(lining)


def depth(y,back):
    for lo,hi in zip(course,course[1:]):
        if y<=hi[0]:
            k = 3 if back else 2
            return lo[k]+(hi[k]-lo[k])*max(0,(y-lo[0])/(hi[0]-lo[0]))
    return course[-1][3 if back else 2]


# Combed rushes clamped in a diagonal fold. Unequal lengths create an open
# trailing silhouette; the shortened side leaves the drawing elbow free.
for back in (False,True):
    side = -1 if back else 1
    for i in range(13):
        rows = []
        u = i/12
        x0 = -.152+.297*u
        x1 = -.19+.346*u
        y0 = 1.48+.085*u
        y1 = 1.393-.281*u+.018*cos(3*i)
        for t,w in [(0,.013),(.15,.021),(.37,.023),(.65,.02),(.87,.015),(1,.002)]:
            row = []
            for j,(du,d,c) in enumerate([(-1,.002,shadow),(-.66,.009,peat),(-.29,.014,pine),
                                          (.2,.018,sage),(.72,.008,shingle),(1,.002,coal)]):
                x = x0+(x1-x0)*t-.035*sin(t*pi)+du*w
                y = y0+(y1-y0)*t+.011*du-.006*sin(4*pi*t)
                drop = .048*(abs(x)/.19)**2.7
                z = depth(y,back)+side*(.02+d+.023*t-drop+.003*cos(i*4))
                col = (brass if i==8 else pewter) if j==3 and i in (2,5,8,10) else c
                row.append(vert((x,y,z),col,torso(y),.8+.18*cos(2*pi*u+t)))
            rows.append(row)
        join_rows(rows,False,not back)
    # A fine seam also caps the roots of the reeds.
    rib([(-.174,1.475,depth(1.475,back)+side*.011),(-.074,1.493,depth(1.493,back)+side*.045),
         (.063,1.53,depth(1.53,back)+side*.041),(.161,1.552,depth(1.552,back)+side*.007)],
        .005,brass,sp)

# Turn up only one side of the mantle. A restrained cutout on the other
# side leaves the hand and the rear of the bow visibly separate from cloth.
cowl = []
for i,(y,w,d,c) in enumerate([(1.437,.227,.157,shadow),(1.444,.234,.166,pewter),
                             (1.457,.231,.167,peat),(1.495,.219,.166,pine),
                             (1.516,.2,.147,coal),(1.546,.166,.132,shingle),
                             (1.572,.127,.117,sage),(1.584,.113,.11,pewter),
                             (1.568,.091,.092,shadow)]):
    row = []
    for j in range(40):
        a = j*pi/20
        rim = 1-i/9
        x = (w+.035*max(0,sin(a))*rim)*sin(a)
        h = y+.055*rim*sin(a)+.014*cos(4*a)-.012*max(0,cos(a))
        z = .023+(d+.006*sin(9*a))*cos(a)
        bind = blend(sp,'upperarm_l',max(0,x-.2)*6)
        row.append(vert((x,h,z),c,bind,.88+.12*cos(9*a)))
    cowl.append(row)
join_rows(cowl)
finish('SessizPusu_armor')


def bough(s,points):
    """A tapered, forked silver-pine motif. The ridge catches overhead light."""
    rows = []
    path = [V((x*s,y,z)) for x,y,z,_,_ in points]
    for i,(_,_,_,radius,col) in enumerate(points):
        tangent = (path[min(i+1,len(path)-1)]-path[max(i-1,0)]).normalized()
        u = tangent.cross(V((0,0,1))).normalized()
        v = tangent.cross(u)
        rows.append([vert(path[i]+radius*(cos(a)*u+sin(a)*v),col,head,.82+.21*cos(a))
                     for a in (j*pi/4 for j in range(8))])
    join_rows(rows)
    faces.append(tuple(rows[-1]))


# Dark, tight undercap behind a pair of real angular eye openings. Each ring
# interpolates between its aperture and a broken outer contour. No opaque
# visor over the eyes, mouth or jaw.
cap = []
for i,(h,w,d,c) in enumerate([(1.717,.096,.118,shadow),(1.73,.106,.126,peat),
                             (1.754,.108,.131,pine),(1.78,.098,.123,coal),
                             (1.812,.086,.109,shingle),(1.838,.058,.082,coal),
                             (1.85,.019,.033,peat)]):
    cap.append([vert((w*sin(a),h+(.019*cos(a)-.094*max(0,-cos(a)))*(1-i/6),
                      .049+d*cos(a)),c,head,.85+.13*cos(6*a)) for a in (pi*j/12 for j in range(24))])
join_rows(cap)
faces.append(tuple(cap[-1]))
for s in (-1,1):
    face = []
    for t,d,c in [(0,.003,shadow),(.09,.009,brass),(.16,.014,peat),(.48,.021,sage),
                  (.66,.022,pewter),(.86,.013,pine),(.95,.009,mist),(1,0,coal)]:
        row = []
        for x0,h0,x1,h1 in [(.01,1.706,.002,1.646),(.021,1.694,.024,1.673),
                            (.043,1.694,.052,1.637),(.064,1.701,.081,1.69),
                            (.074,1.715,.132,1.724),(.062,1.722,.103,1.749),
                            (.052,1.724,.103,1.804),(.034,1.723,.04,1.773),
                            (.021,1.719,.002,1.809),(.012,1.714,.001,1.749)]:
            x = x0+(x1-x0)*t
            h = h0+(h1-h0)*t
            z = .179-.059*(x/.102)**1.7+d+.016*max(0,1-x/.021)
            row.append(vert((s*x,h,z),c,head,.91+.14*cos(67*x)))
        face.append(row)
    join_rows(face,reverse=s>0)
    bough(s,[(.084,1.754,.128,.022,bark),(.098,1.778,.107,.024,brass),
             (.107,1.814,.075,.02,pine),(.138,1.847,.049,.018,sage),
             (.158,1.898,.009,.013,pewter),(.153,1.962,-.028,.003,mist)])
    bough(s,[(.13,1.841,.051,.014,pine),(.108,1.882,.047,.011,pewter),
             (.104,1.918,.045,.006,mist),(.116,1.943,.039,.002,mist)])
    bough(s,[(.145,1.869,.033,.012,sage),(.188,1.883,.012,.009,pewter),
             (.21,1.914,.002,.002,mist)])
    # Slanted leaf ears behind the branch bases.
    ear = []
    for x,y,z,w in [(.073,1.729,.051,.019),(.115,1.734,.03,.032),
                    (.151,1.757,.016,.036),(.189,1.796,-.004,.024),
                    (.218,1.823,-.025,.003)]:
        ear.append([vert((s*x,y+w*t,z+w*d),c,head) for t,d,c in
                    [(-1,0,coal),(-.68,.34,pewter),(-.43,.27,pine),(0,-.02,shadow),
                     (.67,.24,peat),(1,.28,pewter),(.38,-.44,pine),(-.32,-.39,coal)]])
    join_rows(ear,reverse=s<0)
rib([(0,1.649,.196),(0,1.703,.211),(0,1.751,.212),(0,1.803,.199)],.007,brass,head,7)
finish('SessizPusu_helm')
pack(dest,source,'Sessiz Pusu')
