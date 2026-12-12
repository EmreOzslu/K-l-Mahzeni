"""Ay Kırığı · wrap jacket and open moon hood for Ayna Dansçısı.
blender -b -t 2 --python-exit-code 1 -P tools/blender/ay_kirigi.py [-- /tmp/aykirigi.glb]
Original geometry and vertex colours. Only the existing CC0 Dansçı bind rig is read.
"""
from math import cos, sin, pi, copysign
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import (SOURCE, V, blend, finish, head, hip, join_rows, neck, pack,
                  rib, shell, sp, vert)

source = SOURCE.with_name('dansci.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('aykirigi.glb')
ink, smoke, plum, mauve, iris = 0x201e30, 0x363149, 0x594669, 0x85658f, 0xada0c5
lead, steel, silver, ice, glass = 0x384257, 0x7185a0, 0xbfd1dc, 0xf0f4f5, 0x79cbcd


def waist(y):
    # Dansçı spine heights differ from the Knight's. Match the cropped jacket
    # to the sash, not the thighs; roll the standing collar onto the neck.
    if y < 1.04:
        return blend(hip, 'spine_01', .47+(y-1.014)*6)
    if y < 1.118:
        return blend('spine_01', 'spine_02', (y-1.04)/.078)
    if y < 1.238:
        return blend('spine_02', sp, (y-1.118)/.12)
    return blend(sp, neck, (y-1.416)*6)


def moon(center, right, up, radius, width, angle, bone, count=19):
    """A bevelled sickle with two thin points and a dark recessed inner edge."""
    u, v = V(right).normalized(), V(up).normalized()
    n = u.cross(v).normalized()
    rings = []
    for j in range(count):
        f = j/(count-1)
        a = angle+pi*(f-.5)*1.39
        w = width*(.039+.961*sin(pi*f)**1.28)
        r = u*cos(a)+v*sin(a)
        p = V(center)+r*radius
        rings.append([vert(p-r*(t*w)+n*(d*w), c, bone, .95+.13*cos(4*a))
                      for t, d, c in [(0,0,lead),(.05,.16,ice),(.35,.33,silver),
                                      (.83,.18,steel),(1,.06,ice),(.89,-.08,lead)]])
    join_rows(rings)


def mirror(p, size, bone, front=1):
    x,y,z = p
    rings = []
    for scale,depth,col in [(1,0,lead),(.94,.22,ice),(.72,.27,steel),
                            (.55,.33,glass),(.06,.56,ice)]:
        rings.append([vert((x+u*size*scale,y+v*size*scale,z+front*depth*size),
                           col,bone,light) for u,v,light in
                      [(0,-1.36,.44),(1,0,.72),(0,1.36,1.29),(-1,0,1.12)]])
    join_rows(rings,reverse=front<0)


# Front and back have different ease. Follow each course with the bias
# binding, so the tip of the double-breasted wrap stays on the cloth.
cut = [(1.014,.186,.178,-.114,ink), (1.042,.178,.174,-.103,plum),
       (1.071,.145,.151,-.079,smoke), (1.098,.139,.152,-.071,lead),
       (1.135,.138,.156,-.079,smoke), (1.181,.147,.162,-.089,plum),
       (1.226,.154,.173,-.098,plum), (1.262,.166,.184,-.102,smoke),
       (1.304,.169,.158,-.107,plum), (1.343,.175,.133,-.109,smoke),
       (1.381,.179,.109,-.109,plum), (1.414,.166,.093,-.103,mauve),
       (1.438,.118,.086,-.098,smoke), (1.451,.089,.084,-.089,ink)]


def jacket(i, a, extra=0):
    y,w,fore,aft,_ = cut[i]
    def curve(t):
        return copysign(abs(t)**.77,t)
    x = w*curve(sin(a))
    z = (fore+aft)/2+(fore-aft)*curve(cos(a))/2
    return x+extra*sin(a), y, z+extra*cos(a)


# Deep armholes let the arms swing close to the ribs. Front and rear panels
# meet at the waist and the collar. Their edges share the same cut as the trim.
for side in [0, pi]:
    lines = []
    for i, span in enumerate([pi/2, pi/2, 1.26, 1.07, .88, .75, .69,
                              .685, .69, .72, .79, .92, 1.19, pi/2]):
        y,_,_,_,col = cut[i]
        line = []
        for j in range(17):
            a = side+span*(j/8-1)
            c = (steel if j in (0,16) else ink if j in (1,15) else col)
            line.append(vert(jacket(i,a),c,waist(y),.84+.17*cos(4*a)+.06*cos(12*a)))
        lines.append(line)
    join_rows(lines,False)
# Two silk lapels, one reaching down to the opposite side of the waist.
for s, start, end in [(1,2,-.84),(-1,7,-.19)]:
    lines = []
    for i in range(start,13):
        f = (i-start)/(12-start)
        a = s*(end+(.76-end)*f)
        e = .013 if s==1 else .006
        lines.append([vert(jacket(i,a+s*t,e+d),c,waist(cut[i][0])) for t,d,c in
                      [(-.05,0,ink),(0,.004,silver),(.035,.006,ice),(.068,.005,steel),
                       (.11,.004,mauve),(.31,.002,plum),(.37,-.002,ink)]])
    join_rows(lines,False,s<0)
# Folded waistband and the raised collar with its low opening at the throat.
shell([(1.031,.189,.147,.031,ink),(1.051,.181,.148,.031,mauve),
       (1.079,.158,.133,.036,plum),(1.09,.154,.13,.038,silver),
       (1.097,.153,.128,.038,lead)],
      lambda x,y,z,a,i: ((x,y+.012*sin(a),z),waist(y+.012*sin(a))),28)
shell([(1.429,.117,.101,-.004,ink),(1.452,.108,.095,-.005,plum),
       (1.475,.106,.093,-.009,mauve),(1.482,.108,.097,-.008,steel),
       (1.487,.108,.098,-.009,silver)],
      lambda x,y,z,a,i: ((x,y-.043*max(0,cos(a)),z),waist(y)),24)
# One fluted silver sleeve, cut high at the armpit for the two-handed poses.
for layer in range(2):
    rows = []
    for t,lift,col in [(0,-.004,lead),(.23,.003,steel),(.68,.001,lead),
                       (.87,.002,steel),(.94,.004,ice),(1,-.004,lead)]:
        row = []
        for k in range(17):
            a = (k/16-.5)*3.74
            r = .09+lift+.013*layer+.005*cos(6*a)
            d = -.065+.158*t-.028*layer+.011*t*cos(3*a)
            p = (.158+.71*d+.7*r*cos(a),1.366-.7*d+.71*r*cos(a),.02+r*sin(a))
            wt = blend('clavicle_l','upperarm_l',(d+.122)/.212)
            row.append(vert(p,col,wt,.87+.14*cos(6*a)))
        rows.append(row)
    join_rows(rows,False)
moon((.097,1.365,.128),(.82,0,-.55),(0,1,-.47),.071,.027,-1.12,sp)
mirror((.098,1.353,.146),.018,sp)
mirror((-.076,1.066,.179),.023,waist(1.066))
# The wide crescent on the back is visible under the game camera.
moon((-.063,1.334,-.127),(-1,0,.22),(0,1,0),.078,.027,-.66,sp)
finish('AyKirigi_armor')


# Open face, weightless at the nape: the central notch lets the braid pass
# through. The last ring tucks under the crown instead of a long rear drape.
hood = [(1.478,.094,.117,.019,.87,ink),(1.515,.106,.127,.021,.79,smoke),
        (1.569,.111,.144,.023,.72,plum),(1.602,.109,.145,.024,.64,smoke),
        (1.633,.109,.147,.024,.48,plum),(1.653,.105,.141,.026,0,mauve),
        (1.683,.095,.123,.035,0,plum),(1.707,.068,.101,.043,0,smoke),
        (1.721,.041,.067,.046,0,plum),(1.73,.002,.004,.047,0,ink)]
arcs = []
for i,(y,w,d,z,gap,col) in enumerate(hood):
    arc = []
    for j in range(25):
        a = gap+(2*pi-2*gap)*j/24
        h = y+max(0,-cos(a))**10*max(0,1.656-y)*.82
        point = (w*sin(a),h+.004*cos(4*a),z+d*cos(a))
        arc.append(vert(point,col,head,.9+.12*cos(6*a)))
    arcs.append(arc)
join_rows(arcs,False)
for s in [-1,1]:
    brim = [(s*w*sin(a),y+.004*cos(4*a),z+d*cos(a)) for y,w,d,z,a,c in hood[:6]]
    rib(brim,.006,silver,head)
    # Lunar cheek guards frame the temples, clear of the eyes.
    moon((s*.064,1.607,.127),(1,0,-s*.78),(0,1,0),.041,.014,
         -.29 if s>0 else pi+.29,head,14)
moon((-.014,1.696,.158),(1,0,0),(0,1,-.36),.065,.023,-2.26,head)
mirror((.006,1.669,.168),.017,head)
finish('AyKirigi_helm')
pack(dest,source,'Ay Kırığı')
