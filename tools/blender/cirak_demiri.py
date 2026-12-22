"""Çırak Demiri · quilted gambeson and shallow cap for Kül Şövalyesi.
blender -b -t 2 --python-exit-code 1 -P tools/blender/cirak_demiri.py [-- /tmp/cirakdemiri.glb]
Original surfaces and pigments. Only the shipped CC0 Knight bind rig is read.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, blend, boss, faces, finish, head, join_rows, pack, rib, sp, torso, vert

dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else SOURCE.with_name('cirakdemiri.glb')
flax, ecru, straw, piping = 0x998569, 0xc6b99e, 0xb29d7d, 0x665241
ash, hide, sienna, fawn = 0x282421, 0x492b20, 0x754431, 0xa2744c
soot, pewter, iron, dull, nick = 0x20252a, 0x515b60, 0x393f47, 0x6f7979, 0x9b9d95

# Diamond quilting is modelled directly in the skin, with a darker stitch at
# each join. Alternating rows of padded linen break the long straight seams.
cut = [(1.006,.204,.169,.024,hide),(1.015,.21,.174,.026,sienna),
       (1.033,.205,.168,.027,straw),(1.078,.196,.172,.031,ecru),
       (1.112,.189,.166,.031,straw),(1.154,.182,.148,.035,ecru),
       (1.196,.182,.145,.034,straw),(1.236,.183,.145,.034,ecru),
       (1.276,.187,.153,.031,straw),(1.316,.207,.163,.03,ecru),
       (1.356,.225,.169,.026,straw),(1.396,.23,.169,.023,ecru),
       (1.436,.233,.165,.02,straw),(1.477,.23,.153,.017,ecru),
       (1.517,.213,.139,.015,straw),(1.546,.186,.123,.018,ecru),
       (1.56,.131,.108,.021,piping),(1.575,.119,.099,.023,hide),
       (1.58,.107,.088,.023,sienna),(1.564,.094,.081,.023,ash)]
rows = []
for i,(y,w,d,z,c) in enumerate(cut):
    ring = []
    for j in range(48):
        a = pi*j/24
        quilt = 2<=i<=15
        pad = (i+j)%2 if quilt else 0
        seam = quilt and (j-i)%4==0
        rise = .011*pad-.006*seam
        h = y-.037*max(0,cos(a))**3*max(0,min(1,(i-13)/3))
        p = ((w+rise)*sin(a),h,z+(d+rise)*cos(a)*(1+.31*sin(a)**2))
        ring.append(vert(p,piping if seam else c,torso(h),.8+.2*pad+.07*cos(5*a)))
    rows.append(ring)
join_rows(rows)

# Cropped padded sleeves. The body controls the neckline; only the sleeve
# ends turn with the upper arm. Leave the stock glove and elbow uncovered.
for s in (-1,1):
    sleeve = []
    arm = 'upperarm_l' if s>0 else 'upperarm_r'
    for i,(x,y,r,k,c) in enumerate([
            (.125,1.473,.087,0,flax),(.171,1.485,.095,.07,ecru),
            (.206,1.47,.099,.23,straw),(.24,1.44,.101,.48,ecru),
            (.267,1.411,.095,.74,straw),(.298,1.378,.09,.87,ecru),
            (.314,1.361,.09,.94,piping),(.321,1.354,.09,.96,sienna),
            (.329,1.346,.084,.98,hide),(.316,1.35,.073,1,ash)]):
        row = []
        for j in range(18):
            a = j*pi/9
            radius = r+.007*sin(6*a+.5*i) if i<6 else r
            p = (s*(x+.745*radius*sin(a)),y+.694*radius*sin(a),.021+radius*cos(a))
            row.append(vert(p,c,blend(sp,arm,k),.88+.13*cos(6*a+.5*i)))
        sleeve.append(row)
    join_rows(sleeve,reverse=s>0)

# One worn, shield-shaped iron patch. The folded edge and the darker
# recessed face are separate bevels on the same surface.
plate = []
for scale,bump,c in [(1,0,ash),(.974,.011,iron),(.93,.016,nick),
                     (.893,.016,dull),(.865,.008,soot),(.817,.013,pewter),
                     (.47,.019,iron),(.14,.02,pewter)]:
    line = []
    for x,v in [(0,-.167),(.057,-.128),(.099,-.082),(.133,-.016),
                (.141,.087),(.131,.106),(.079,.114),(0,.096),
                (-.079,.114),(-.131,.106),(-.141,.087),(-.133,-.016),
                (-.099,-.082),(-.057,-.128)]:
        y = 1.381+v*scale
        z = .208+bump-.031*(x*scale/.141)**2-.021*(v*scale/.15)**2
        line.append(vert((x*scale,y,z),c,torso(y),.89+.11*sin(33*x+44*v)))
    plate.append(line)
join_rows(plate)
faces.append(tuple(plate[-1]))
for s in (-1,1):
    boss((s*.107,1.452,.2),(.009,.009,.009),dull,sp,6)
    # Two broad canvas laces pinch the centre seam at the back.
    for y in (1.329,1.393,1.457):
        rib([(s*.052,y-.023,-.121),(.002*s,y,-.16-.004*s),
             (-s*.052,y+.023,-.122)],.006,sienna,torso,5)
finish('CirakDemiri_armor')

# Rounded cap with a narrow level brim and a folded buff lining. The ears
# remain free below the brim; no mask or raised crest.
cap = []
for i,(y,w,d,z,c) in enumerate([
        (1.707,.088,.11,.047,ash),(1.711,.107,.131,.047,hide),
        (1.729,.115,.138,.048,fawn),(1.733,.139,.161,.048,soot),
        (1.741,.141,.162,.048,nick),(1.752,.116,.138,.047,dull),
        (1.76,.111,.131,.047,iron),(1.771,.109,.129,.047,pewter),
        (1.807,.096,.117,.045,dull),(1.837,.073,.09,.044,pewter),
        (1.854,.044,.055,.043,iron),(1.859,.017,.022,.043,pewter)]):
    row = []
    for j in range(24):
        a = j*pi/12
        h = y+max(0,1-i/8)*(.031*cos(a)+.016*max(0,cos(a))**2)
        row.append(vert((w*sin(a),h,z+d*cos(a)),c,head,.88+.085*cos(4*a)+.052*sin(7*a)))
    cap.append(row)
join_rows(cap)
faces.append(tuple(cap[-1]))
for s in (-1,1):
    # Short leather knots sit at the temples rather than across the face.
    rib([(s*.108,1.739,.074),(s*.102,1.674,.066),(s*.085,1.644,.074)],.008,hide,head,6)
    boss((s*.106,1.716,.074),(.009,.014,.013),dull,head,6)
finish('CirakDemiri_helm')
pack(dest,SOURCE,'Çırak Demiri')
