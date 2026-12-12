"""Yıldız Yarığı · embroidered night jacket and forked moon fillet, Fırtına Cadısı.
blender -b -t 2 --python-exit-code 1 -P tools/blender/yildiz_yarigi.py [-- /tmp/yildizyarigi.glb]
Original geometry and vertex embroidery. Only the shipped CC0 Cadı bind rig is read.
"""
from math import cos, sin, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, faces, finish, head, join_rows, neck, pack, rib, sp, vert

source = SOURCE.with_name('cadi.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('yildizyarigi.glb')
ink, dusk, night, iris, silk = 0x161a2b, 0x212847, 0x303c6a, 0x505286, 0x716da4
bronze, brass, sun, pewter, frost, blue = 0x805038, 0xbb864a, 0xe6bd75, 0x808aab, 0xc6e1e9, 0x72bad6


def body(y):
    if y < 1.13:
        return blend('spine_01','spine_02',(y-1.046)/.084)
    if y < 1.237:
        return blend('spine_02',sp,(y-1.13)/.107)
    return blend(sp,neck,(y-1.432)*5)


def pin(p, r, bind, color=blue):
    """Inlaid four-point star, with a bronze bezel."""
    x,y,z = p
    layers = []
    for w,d,col in [(1,0,bronze),(.91,.23,sun),(.71,.27,brass),(.55,.32,color),(.15,.49,frost)]:
        layers.append([vert((x+w*r*u,y+w*r*v,z+d*r),col,bind,.97+.24*v) for u,v in
                       [(0,-1.23),(.34,-.34),(1,0),(.34,.34),(0,1.23),(-.34,.34),(-1,0),(-.34,-.34)]])
    join_rows(layers)
    faces.append(tuple(layers[-1]))


# Shoulder to waist: a deep double V. Each facing is folded back over
# the lining; a negative space at the neckline keeps the braid free.
cut = [(1.054,.024,.13,.157,-.082),(1.092,.007,.129,.155,-.074),
       (1.146,.013,.129,.156,-.078),(1.202,.023,.133,.168,-.081),
       (1.261,.045,.144,.188,-.092),(1.309,.056,.153,.18,-.101),
       (1.357,.067,.154,.147,-.105),(1.406,.079,.167,.12,-.101),
       (1.444,.082,.149,.092,-.086),(1.479,.103,.135,.067,-.068)]


def facing(i,s,u,f,extra=0):
    y,left,right,front,back = cut[i]
    if f<0:
        left = .009+max(0,i-2)*.007
    x = left+(right-left)*u
    z = front-.026*u*u if f>0 else back+.023*u*u
    return s*x, y+.049*(1-u) if i==0 else y, z+f*extra


for s in (-1,1):
    for f in (-1,1):
        rows = []
        for i in range(len(cut)):
            line = []
            for t,d,col in [(0,.004,ink),(.041,.011,brass),(.105,.012,sun),
                            (.15,.009,ink),(.20,.008,night),(.37,.011,iris),
                            (.54,.008,night),(.60,.008,pewter),(.64,.007,dusk),
                            (.79,.005,night),(.95,.008,iris),(1,-.004,ink)]:
                p = facing(i,s,t,f,d)
                line.append(vert(p,col,body(p[1]),.9+.1*cos(2*i)))
            rows.append(line)
        join_rows(rows,False,s*f<0)
    # Small contrasting diamond stitches follow the warp, not a screen-space pattern.
    for k in range(1,8):
        def stitch(u,t,col):
            a,b = [V(facing(i,s,u,1,.014)) for i in (k,k+1)]
            p = a.lerp(b,t)
            return vert(p,col,body(p.y))
        outer = [stitch(u,t,col) for u,t,col in
                 [(.37,.04,sun),(.56,.5,blue),(.37,.96,frost),(.18,.5,brass)]]
        inner = [stitch(u,t,dusk) for u,t in [(.37,.27),(.46,.5),(.37,.73),(.28,.5)]]
        join_rows([outer,inner],reverse=s<0)
    # Fold a narrow double mantle over each shoulder, keeping both arms open.
    for layer in (0,1):
        rows = []
        for j in range(13):
            a = (j-6)*pi/12
            line = []
            for u,c in [(0,ink),(.09,iris),(.35,night),(.68,dusk),(.8,pewter),
                        (.86,brass),(.90,sun),(1,ink)]:
                reach = .144-.027*layer+.022*cos(4*a)
                x = .098+reach*u
                y = 1.355+.125*cos(a)+.014*layer-.047*u*u+.011*cos(a*4)*u
                z = .017-(.106+.008*layer)*sin(a)
                wt = blend('clavicle_l' if s==1 else 'clavicle_r',
                           'upperarm_l' if s==1 else 'upperarm_r',max(0,u-.32))
                line.append(vert((s*x,y,z),c,wt,.88+.12*cos(a*4)))
            rows.append(line)
        join_rows(rows,False,s<0)
    # Raised constellation line with star pins at its turns.
    path = [(s*.086,1.392,.141),(s*.123,1.369,.147),
            (s*.133,1.318,.169),(s*.112,1.286,.194)]
    rib(path,.0027,brass,sp,5)
    for p,r in zip(path,(.012,.017,.009,.011)):
        pin(p,r,sp)
# A central sky-blue pleat lies behind the lapels and stops below the neck.
rows = []
for i in range(1,8):
    y,w,_,z,_ = cut[i]
    rows.append([vert((u*(w+.018),y,z-.003+.003*cos(3*pi*u)),c,body(y))
                 for u,c in [(-1,ink),(-.6,dusk),(-.31,night),(0,iris),(.31,night),(.6,dusk),(1,ink)]])
join_rows(rows)
pin((0,1.225,.184),.035,sp)
pin((0,1.167,.17),.012,body(1.167),sun)
finish('YildizYarigi_armor')


def closed(lines):
    join_rows(lines)
    faces.append(tuple(reversed(lines[0])))
    faces.append(tuple(lines[-1]))


# Open at the nape. No geometry below the top of the ears.
band = []
for j in range(-9,10):
    a = j*.21
    band.append([vert(((.097+v)*sin(a),1.657+.014*cos(2*a)+h,.044+(.114+v)*cos(a)),
                      col,head,.84+.16*cos(3*a)) for v,h,col in
                 [(-.006,0,ink),(0,.011,brass),(.008,.002,frost),(0,-.006,bronze)]])
closed(band)


def fork(s,points):
    lines = []
    for i,(x,y,z,w) in enumerate(points):
        a,b = points[max(0,i-1)],points[min(len(points)-1,i+1)]
        side = V((a[1]-b[1],s*(b[0]-a[0]),0)).normalized()
        lines.append([vert(V((s*x,y,z))+side*(u*w)+V((0,0,v*w)),c,head)
                      for u,v,c in [(1,0,sun),(.06,.72,frost),(-1,0,brass),(0,-.59,night)]])
    closed(lines)


for s in (-1,1):
    # Low inner fork sweeps up from the brow. A second, taller tine
    # bends back inwards and leaves a lens of negative space.
    fork(s,[(.011,1.671,.158,.008),(.061,1.679,.139,.014),(.099,1.705,.108,.015),
            (.119,1.744,.068,.011),(.12,1.788,.036,.007),(.105,1.833,.006,.002)])
    fork(s,[(.091,1.697,.112,.008),(.131,1.712,.071,.014),(.152,1.748,.029,.012),
            (.149,1.798,-.004,.008),(.126,1.852,-.023,.002)])
# Double-ended blue star over the brow.
closed([[vert((x*w,1.675+y*w*1.63,z),c,head) for x,y in [(0,-1),(1,0),(0,1),(-1,0)]]
        for w,z,c in [(.012,.144,ink),(.021,.159,bronze),(.018,.165,sun),
                      (.014,.166,blue),(.003,.176,frost)]])
finish('YildizYarigi_helm')
pack(dest,source,'Yıldız Yarığı')
