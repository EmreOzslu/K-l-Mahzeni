"""İşçi Demiri · short tarred bib and riveted work hood for Zincir Bekçisi.
blender -b -t 2 --python-exit-code 1 -P tools/blender/isci_demiri.py [-- /tmp/iscidemiri.glb]
Original surfaces and pigments. Only the shipped CC0 Bekçi bind rig is read.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, blend, boss, faces, finish, head, join_rows, pack, sp, torso, vert

source = SOURCE.with_name('bekci.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('iscidemiri.glb')
soot, tin, slag, iron, wear = 0x1e1e1f, 0x979384, 0x323636, 0x535958, 0x72746c
birch, hide, bark, rust, raw = 0x9b7250, 0x513526, 0x352721, 0x734633, 0xb49269


def jerkin(rows, collar=False):
    # Flat side panels and chamfered corners, with a ragged rolled wool collar.
    loops = []
    for i,(y,w,d,z,c) in enumerate(rows):
        row = []
        for j in range(24):
            a = pi*j/12
            h = y
            if collar:
                h += .009*sin(5*a+i*.4)-.042*max(0,cos(a))**5+.005*cos(9*a)
            x = w*sin(a)*(1+.34*cos(a)**2)
            depth = z+d*cos(a)*(1+.38*sin(a)**2)
            row.append(vert((x,h,depth),c,torso(h),.90+.11*cos(4*a)+.055*sin(7*a+i)))
        loops.append(row)
    join_rows(loops)


jerkin([(1.019,.199,.157,.029,bark),(1.057,.196,.162,.029,hide),
        (1.13,.178,.143,.028,rust),(1.21,.175,.136,.03,hide),
        (1.282,.195,.149,.026,bark),(1.367,.224,.169,.027,hide),
        (1.431,.226,.16,.024,rust),(1.498,.213,.143,.019,hide),
        (1.534,.18,.123,.025,bark),(1.563,.111,.097,.032,soot)])
jerkin([(1.532,.153,.129,.028,bark),(1.553,.17,.146,.031,hide),
        (1.569,.166,.144,.034,birch),(1.579,.152,.137,.035,wear),
        (1.579,.133,.119,.034,bark),(1.55,.115,.099,.032,soot)],True)
for s in (-1,1):
    # Open-cut shoulder ties join in a V on the back. No rigid sleeve.
    strap = []
    for x,y,z,ny,nz in [(.099,1.41,.206,0,1),(.107,1.484,.169,.38,.92),
                         (.135,1.552,.105,.86,.47),(.137,1.574,.022,1,0),
                         (.13,1.556,-.066,.8,-.55),(.107,1.483,-.131,.33,-.94),
                         (.063,1.383,-.149,0,-1),(.022,1.294,-.14,0,-1),
                         (.017,1.206,-.113,0,-1),(.028,1.16,-.11,0,-1)]:
        strap.append([vert((s*(x+dx),y+ny*t,z+nz*t),c,torso(y))
                      for dx,t,c in [(-.028,0,bark),(-.024,.009,birch),(-.018,.008,rust),
                                     (.019,.01,hide),(.023,.009,birch),(.028,0,bark)]])
    join_rows(strap,False,s<0)
    # Two offset blackened half-aprons, independently notched at the waist.
    panel = []
    for i,(y,w,z,c) in enumerate([(1.011,.161,.216,soot),(1.024,.171,.219,wear),
                                  (1.063,.172,.223,iron),(1.137,.164,.206,slag),
                                  (1.196,.165,.195,soot),(1.29,.161,.207,slag),
                                  (1.362,.148,.219,iron),(1.415,.134,.216,slag),
                                  (1.452,.128,.206,wear),(1.461,.121,.196,soot)]):
        row = []
        gap = .002+max(0,1.123-y)*.39
        for j,u in enumerate((0,.06,.17,.48,.79,.92,.98,1)):
            x = gap+(w-gap)*u
            h = y+(.029*s if i<3 else 0)*(.8-u)+.013*u
            depth = z-.037*u*u+(.008 if j in (1,6) else -.009 if j in (0,7) else 0)
            col = (soot if j in (0,7) else wear if j==6 else c)
            row.append(vert((s*x,h,depth),col,torso(h),.95+.14*sin(5*i+j)))
        panel.append(row)
    join_rows(panel,False,s<0)
    boss((s*.099,1.432,.199),(.012,.012,.013),tin,sp,6)
    boss((s*.119,1.055,.207),(.009,.009,.009),tin,torso(1.055),6)
    # Small leather cap folded over the upper arm. Stop above the bicep.
    cap = []
    bone = 'upperarm_l' if s>0 else 'upperarm_r'
    for x,y,r,c,k in [(.177,1.486,.083,bark,.04),(.216,1.464,.109,hide,.23),
                      (.252,1.437,.117,rust,.46),(.277,1.412,.115,birch,.63),
                      (.283,1.406,.107,hide,.69),(.278,1.402,.093,soot,.72)]:
        cap.append([vert((s*(x+.77*r*sin(a)),y+.75*r*sin(a),.015+r*cos(a)),c,
                         blend(sp,bone,k),.86+.11*cos(6*a)) for a in (pi*j/8 for j in range(17))])
    join_rows(cap,False,s>0)
# Retaining band and an off-centre folded keeper.
jerkin([(1.123,.185,.184,.031,bark),(1.132,.195,.194,.031,birch),
        (1.149,.193,.191,.032,hide),(1.172,.191,.188,.03,birch),
        (1.179,.18,.175,.03,bark)])
for j in range(2):
    boss((-.076+.045*j,1.152,.224),(.011,.01,.009),tin,torso(1.152),6)
finish('IsciDemiri_armor')

# A sooted work hood with a kettled rim: the rear fans down over the nape;
# a folded-up front lip leaves the eyes and cheeks entirely open.
hood = []
for y,w,d,c,fall in [(1.754,.103,.123,bark,1),(1.759,.126,.146,slag,1),
                     (1.751,.156,.166,soot,.96),(1.759,.158,.169,tin,.96),
                     (1.768,.147,.161,iron,.94),(1.779,.119,.142,slag,.84),
                     (1.785,.118,.135,wear,.74),(1.806,.114,.128,slag,.51),
                     (1.851,.074,.093,iron,.09),(1.86,.055,.076,wear,0),
                     (1.861,.039,.054,slag,0)]:
    row = []
    for j in range(20):
        a = pi*j/10
        back = (1-cos(a))*.5
        h = y-fall*(.123*back+.011*cos(3*a)*back)
        row.append(vert((w*sin(a),h,.051+d*cos(a)-.024*back),c,head,.94+.12*cos(5*a)))
    hood.append(row)
join_rows(hood)
faces.append(tuple(hood[-1]))
for j in (-2,0,2):
    a = pi*j/10
    boss((.117*sin(a),1.794-.062*(1-cos(a)),.051+.133*cos(a)-.012*(1-cos(a))),
         (.009,.009,.008),tin,head,6)
finish('IsciDemiri_helm')
pack(dest,source,'İşçi Demiri')
