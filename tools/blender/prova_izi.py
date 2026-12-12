"""Prova İzi · hand-sewn rehearsal jacket and linen cap for Ayna Dansçısı.
blender -b -t 2 --python-exit-code 1 -P tools/blender/prova_izi.py [-- /tmp/provaizi.glb]
Original seams, weave and vertex pigment; only the shipped CC0 Dansçı rig is read.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, faces, finish, head, hip, join_rows, pack, rib, sp, vert

source = SOURCE.with_name('dansci.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('provaizi.glb')
ink, wine, plum, damson, dye = 0x251e29, 0x482a3c, 0x64394f, 0x804f61, 0x9b6c73
charcoal, slate, smoke, ash, yarn = 0x242935, 0x414755, 0x646477, 0x90858a, 0xb59b8b


def dart(y):
    if y < 1.061:
        return blend(hip, 'spine_01', (y-.988)/.073)
    if y < 1.128:
        return blend('spine_01', 'spine_02', (y-1.061)/.067)
    return blend('spine_02', sp, (y-1.128)/.111)


# Horizontal cloth courses: height, half width, chest, back, side depth,
# colour. The panels meet low down and across the two shoulder bridges.
courses = [
    (1.024,.184,.176,-.108,.037,wine), (1.035,.181,.175,-.105,.037,wine),
    (1.062,.162,.165,-.086,.037,plum), (1.093,.139,.152,-.069,.038,ink),
    (1.116,.132,.155,-.071,.041,wine), (1.155,.13,.159,-.079,.068,plum),
    (1.196,.133,.163,-.087,.089,wine), (1.231,.137,.181,-.093,.119,plum),
    (1.265,.143,.185,-.101,.13,plum), (1.293,.145,.174,-.104,.115,damson),
    (1.331,.145,.149,-.108,.085,plum), (1.366,.149,.123,-.111,.071,wine),
    (1.398,.15,.099,-.11,.07,plum), (1.43,.136,.082,-.105,.063,damson),
    (1.447,.124,.074,-.096,.056,wine)]


def cut(i, u, back=False, lift=0):
    y, width, front, aft, depth, _ = courses[i]
    edge = depth if not back or i<5 else .038-.4*(depth-.038)
    center = aft if back else front
    # Pressed darts, little fullness at the centre, ease at the armholes.
    z = center+(edge-center)*abs(u)**3.7
    z += (-1 if back else 1)*(.003*cos(u*15)+lift)
    return V((u*width,y,z))


parts = []
for back in (False, True):
    panel = []
    for i, (y,_,_,_,_,c) in enumerate(courses):
        course = []
        for j in range(21):
            u = (j-10)/10
            color = ink if abs(u)==1 else dye if abs(u)==.9 else c
            course.append(vert(cut(i,u,back),color,dart(y),.89+.16*cos(15*u)))
        panel.append(course)
    join_rows(panel,False,back)
    parts.append(panel)
for edge in (slice(0,6),slice(-6,None)):
    join_rows([p[-1][edge] for p in parts],False)

# The grey overpanel is one broad, curved bias wrap, turned in on the
# right and hand-tacked to the opposite hip. No metal trim or hanging ends.
wrap = []
stitch = []
for i,left in enumerate([-.96,-.89,-.86,-.82,-.72,-.62,-.47,-.28,-.06,.09,.27,.4,.51],2):
    row = []
    for j,(t,d,c) in enumerate([(0,.003,ink),(.042,.008,ash),(.13,.012,smoke),
                                (.19,.008,slate),(.41,.009,smoke),(.68,.014,slate),
                                (.84,.009,charcoal),(1,.003,wine)]):
        u = left+t*min(.88,.99-left)
        p = cut(i,u,False,d)
        row.append(vert(p,c,dart(p.y),.8+.19*cos(13*u+i*.23)))
        if j==2:
            stitch.append(p+V((0,0,.003)))
    wrap.append(row)
join_rows(wrap,False)
for a,b in zip(stitch,stitch[1:]):
    for t in (.02,.53):
        rib([a.lerp(b,t),a.lerp(b,t+.27)],.0022,yarn,dart,4)
# Two flat-felled back seams taper at the waist and flare at the shoulder.
for s in (-1,1):
    seam = []
    for i in range(1,len(courses)):
        u = s*(.27+.49*((i-4)/11)**2)
        row = []
        for x,d,c in [(-.09,.001,ink),(-.05,.006,damson),(0,.007,dye),(.07,.002,wine)]:
            p = cut(i,u+x,True,d)
            row.append(vert(p,c,dart(p.y)))
        seam.append(row)
    join_rows(seam,False,True)
# Plain gathered hem and rolled cross-grain belt; no skirt or thigh weights.
belt = []
for y,w,d,c in [(1.059,.168,.135,ink),(1.066,.161,.136,wine),
                (1.085,.157,.133,damson),(1.092,.151,.129,plum),
                (1.105,.149,.126,ink)]:
    row = []
    for j in range(32):
        a = j*pi/16
        h = y+.012*sin(a+.4)
        row.append(vert((w*sin(a),h,.041+d*cos(a)),c,dart(h),.84+.12*sin(11*a)))
    belt.append(row)
join_rows(belt)
finish('ProvaIzi_armor')

# Soft linen skullcap. The back rises above the braid, while the front
# stays above the brow even at the lowest point of the crossing folds.
cap = []
for y,w,d,z,c in [(1.616,.095,.127,.031,charcoal),(1.625,.098,.128,.03,slate),
                  (1.651,.096,.124,.03,smoke),(1.675,.087,.114,.035,slate),
                  (1.699,.067,.091,.041,charcoal),(1.716,.035,.061,.05,slate),
                  (1.721,.007,.012,.047,charcoal)]:
    row = []
    for j in range(28):
        a = j*pi/14
        h = y+max(0,1.671-y)*max(0,-cos(a))**6
        row.append(vert((w*sin(a),h,z+d*cos(a)),c,head,.84+.21*cos(10*a)))
    cap.append(row)
join_rows(cap)
faces.append(tuple(cap[-1]))
for layer in (0,1):
    band = []
    for dy,d,c in [(0,0,charcoal),(.006,.004,ash),(.013,.005,slate),
                   (.026,.003,smoke),(.031,0,charcoal)]:
        row = []
        for j in range(32):
            a = pi*j/16
            lift = max(0,-cos(a))**5
            h = 1.629+dy+.016*(1-2*layer)*sin(a+.52)+.014*layer
            h += max(0,1.666-h)*lift
            w = .097+d+.003*layer-.016*lift
            depth = .13+d+.004*layer-.026*lift
            row.append(vert((w*sin(a),h,.03+depth*cos(a)),c,head,.89+.14*cos(a*7)))
        band.append(row)
    join_rows(band)
finish('ProvaIzi_helm')
pack(dest,source,'Prova İzi')
