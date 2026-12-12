"""Ruh Düğümü · indigo wrap and openwork mitre for Kan Rahibi.
blender -b -t 2 --python-exit-code 1 -P tools/blender/ruh_dugumu.py [-- /tmp/ruhdugumu.glb]
Original cuts, carved beads and vertex colours. Only the shipped CC0 bind rig is read.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, finish, head, jewel, join_rows, neck, pack, rib, shell, sp, vert

source = SOURCE.with_name('rahip.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('ruhdugumu.glb')
ink, smoke, dusk, indigo, iris = 0x181728, 0x37354d, 0x47406a, 0x534c90, 0x807db2
umber, ash, bone, linen = 0x4d3f41, 0xa39080, 0xdac3a2, 0xf2e5c9
rust, brass, wine, garnet = 0x6d4539, 0xc28f5b, 0x541b33, 0x982e49


def wrap(y):
    if y < 1.225:
        return blend('spine_01','spine_02',(y-1.113)/.112)
    if y < 1.316:
        return blend('spine_02',sp,(y-1.225)/.091)
    return blend(sp,neck,(y-1.546)*5.6)


def knot(x, y, z, size, f, weight):
    """Two interlocked loops. Alternating depth gives each crossing its own shadow."""
    for strand in (-1,1):
        points = []
        for j in range(11):
            a = pi*j/5
            points.append((x+size*(.42*strand+.62*cos(a)),y+size*.55*sin(a),
                           z+size*f*(.11+.17*strand*sin(a))))
        rib(points,.095*size,brass if strand<0 else bone,weight,4)
        # Return each angular rune through its eye to anchor it in the wrap.
        if weight is wrap:
            rib([(x+strand*size*u,y+size*v,z+f*d) for u,v,d in
                 [(.5,.1,-.051),(.5,.1,.004),(.76,.26,.008),
                  (.5,-.18,.009),(.22,.01,.006)]],.077*size,ash,weight,4)
    jewel((x,y,z+.008*f),size*.17,size*.35,f,weight(y) if callable(weight) else weight,garnet)


# A short double-breasted lining, open at the underarms. All layers stop
# above the original sash and inherit the same local spine gradient.
courses = [(1.136,.166,.184,-.107,.038),(1.163,.155,.162,-.083,.038),
           (1.206,.148,.157,-.071,.038),(1.25,.148,.17,-.07,.047),
           (1.296,.153,.176,-.078,.056),(1.34,.162,.18,-.089,.086),
           (1.383,.169,.181,-.098,.096),(1.427,.17,.169,-.101,.098),
           (1.472,.17,.151,-.102,.098),(1.515,.176,.137,-.099,.093),
           (1.544,.157,.121,-.085,.078),(1.564,.107,.098,-.069,.048)]


def cloth(y, u, f, height=0):
    for a,b in zip(courses,courses[1:]):
        if y <= b[0]:
            break
    s = (y-a[0])/(b[0]-a[0])
    w,z,back,edge = [i+s*(j-i) for i,j in zip(a[1:],b[1:])]
    if f<0:
        z,edge = back,.038-.54*(edge-.038)
    fold = .003*cos(7*u+16*y)
    return (w*u,y,z+(edge-z)*u**4+f*(height+fold))


for f in (1,-1):
    lining = []
    for y,*_ in courses:
        lining.append([vert(cloth(y,j/6,f),ink if abs(j)>5 else smoke,
                            wrap(y),.9+.16*cos(7*j/6+16*y)) for j in range(-6,7)])
    join_rows(lining,False,f<0)
    if f>0:
        front = lining[-1]
    else:
        for sel in (slice(0,4),slice(-4,None)):
            join_rows([front[sel],lining[-1][sel]],False)

    # Diagonal cut on the front, horizontal return at the back. Slight
    # overlap under the rolled edge keeps the lining out of the bindings.
    for i,(y,rise,hue) in enumerate([(1.177,.029,dusk),(1.243,-.041,indigo),
                                     (1.315,.043,dusk),(1.393,-.037,indigo),
                                     (1.465,.026,dusk)]):
        rows = []
        for t,d,col in [(-.036,0,ink),(-.024,.006,hue),(.017,.01,hue),
                        (.035,.018,iris),(.04,.016,smoke),(.044,.009,ink)]:
            row = []
            for j in range(-7,8):
                u = j/7
                h = y+t+rise*u*(1 if f==1 else .18)+.014*u*u
                row.append(vert(cloth(h,u,f,.009+d),col,wrap(h),.86+.14*cos(14*u+i)))
            rows.append(row)
        join_rows(rows,False,f<0)
    # The offset toggle line alternates warm and cool thread in the clasp.
    for i,(y,x,r) in enumerate([(1.265,-.025,.047),(1.35,0,.057),(1.435,.026,.067)]):
        if f<0 and i!=2:
            continue
        z = cloth(y,0,f,.044)[2]
        knot(x if f==1 else 0,y,z,r,f,wrap)

# Deep gathered collar. The cords and the two mismatched bone beads form
# one yoke carried by the chest, not by either swinging arm.
shell([(1.501,.19,.139,.021,ink),(1.531,.192,.134,.022,dusk),
       (1.548,.168,.126,.021,iris),(1.556,.157,.119,.02,smoke),
       (1.567,.144,.115,.02,indigo),(1.583,.109,.099,.02,ink),
       (1.593,.108,.098,.017,brass)],
      lambda x,y,z,a,i: ((x,y-.049*max(cos(a),0),z),wrap(y)),24)
for s in (-1,1):
    rib([(s*.04,1.466,.185),(s*.117,1.515,.127),(s*.164,1.551,.075),
         (s*.165,1.563,-.004),(s*.13,1.547,-.089),(s*.04,1.47,-.125)],
        .012,wine,sp,7)
    c = V((.165,1.555,.068) if s>0 else (-.134,1.528,.116))
    axis = V((s*.55,.56,-.75)).normalized()
    u = axis.cross(V((0,1,0))).normalized()
    v = u.cross(axis)
    scale = .057 if s>0 else .041
    rings = []
    for t,d,col in [(-1,.22,umber),(-.87,.5,brass),(-.75,.68,ash),
                    (-.42,.9,bone),(-.16,.98,linen),(-.06,.9,umber),
                    (.07,.92,rust),(.16,1,bone),(.48,.91,linen),
                    (.79,.64,ash),(.88,.54,brass),(1,.26,umber)]:
        rings.append([vert(c+scale*(axis*1.32*t+d*(u*cos(a)+v*sin(a))),
                           col,sp,.86+.18*cos(3*a)) for j in range(9) for a in [2*pi*j/9]])
    join_rows(rings)
finish('RuhDugumu_armor')


# The oval grows out of the brow band, not a halo behind the head.
# Low side rails stop above the ears, leaving the entire face exposed.
shell([(1.744,.09,.109,.057,ink),(1.752,.097,.117,.057,brass),
       (1.761,.098,.118,.057,smoke),(1.778,.097,.115,.054,indigo),
       (1.787,.092,.105,.054,ash),(1.794,.082,.093,.054,ink)],
      lambda x,y,z,a,i: ((x,y-.008*cos(a),z),head),24)
for f in (1,-1):
    rows = []
    for j in range(24):
        a = j*pi/12
        x = sin(a)
        y = cos(a)
        strip = []
        for r,d,col in [(.71,-.009,ink),(.71,.004,brass),(.77,.011,linen),
                        (.85,.014,ash),(.9,.011,indigo),(1,.012,iris),
                        (1.05,.004,brass),(1.045,-.009,umber),(.9,-.013,smoke)]:
            h = 1.875+r*y*.124
            z = (.14-.41*(h-1.875) if f>0 else -.06+.18*(h-1.875))
            strip.append(vert((x*r*.078,h,z+f*d),col,head,.9+.13*cos(5*a)))
        rows.append(strip)
    join_rows(rows+[rows[0]],reverse=f<0)
    for s in (-1,1):
        rib([(s*.093,1.761,.056),(s*.084,1.801,.056+f*.042),
             (s*.079,1.864,.045+f*.084),(s*.047,1.958,.03+f*.073)],
            .009,dusk,head,7)
    knot(0,1.776,.184 if f==1 else -.078,.035,f,head)
# A single transverse ridge ties the ovals at their apex.
rib([(0,2.003,-.044),(0,2.021,.013),(0,2.018,.068),(0,2.002,.093)],
    .011,brass,head,8)
finish('RuhDugumu_helm')
pack(dest,source,'Ruh Düğümü')
