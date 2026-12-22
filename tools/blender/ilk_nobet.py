"""İlk Nöbet · raw iron and canvas field kit for Kül Mızrakçısı.
blender -b -t 2 --python-exit-code 1 -P tools/blender/ilk_nobet.py [-- /tmp/ilknobet.glb]
Original panels and vertex pigments. Only the shipped CC0 Rahibe bind rig is read.
"""
from math import cos, pi, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, blend, faces, finish, head, hip, join_rows, neck, pack, pos, rib, shell, sp, vert

source = SOURCE.with_name('rahibe.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('ilknobet.glb')
coal, scale, tin, pewter, bright = 0x212224, 0x39393b, 0x555858, 0x777b76, 0x999b90
shade, bark, russet, brick, twine = 0x321e19, 0x533021, 0x863f28, 0xa35231, 0xbe9064
flax, wool, felt = 0x91836d, 0x605449, 0x3b3431


def body(y):
    if y < 1.06:
        return blend(hip,'spine_01',(y-.966)/.094)
    if y < 1.131:
        return blend('spine_01','spine_02',(y-1.06)/.071)
    if y < 1.239:
        return blend('spine_02',sp,(y-1.131)/.108)
    return blend(sp,neck,(y-1.43)*6)


# Half-width, forward and back projection of the cropped canvas lining.
# Vertical channels stop at the gorget; cut the sides clear below the arms.
cut = [(1.039,.172,.164,-.097,bark),(1.053,.167,.16,-.09,flax),
       (1.07,.152,.152,-.08,wool),(1.109,.133,.146,-.074,felt),
       (1.167,.127,.158,-.077,wool),(1.217,.119,.18,-.091,wool),
       (1.274,.131,.195,-.104,wool),(1.321,.134,.176,-.108,flax),
       (1.355,.142,.155,-.113,wool),(1.396,.155,.133,-.119,wool),
       (1.43,.142,.107,-.116,felt),(1.455,.104,.088,-.105,shade)]
for s in (-1,1):
    rows = []
    for k,(y,w,f,b,c) in enumerate(cut):
        row = []
        for i in range(33):
            u = (i-16)/16
            channel = (.004 if i%4==2 else -.003 if i%4==0 else .002)
            drop = (.049 if s==1 else .031)*u**4
            if k<4:
                drop += (abs(u)**6)*(.07-.018*k)
            z = (f if s==1 else b)+s*(channel-drop)
            color = bark if abs(u)==1 else felt if i%4==0 else c
            row.append(vert((u*w,y,z),color,body(y),.83+.2*cos(8*pi*u+.4)))
        rows.append(row)
    join_rows(rows,False,s<0)

# Gathered lower wrap, with off-axis folds converging into the right side.
shell([(1.05,.172,.131,.039,shade),(1.058,.174,.135,.039,twine),
       (1.069,.167,.132,.039,brick),(1.094,.156,.126,.039,russet),
       (1.109,.153,.125,.039,bark),(1.115,.156,.132,.039,brick),
       (1.137,.151,.13,.04,russet),(1.149,.147,.128,.04,shade)],
      lambda x,y,z,a,i:((x,y+.003*i*sin(a),z),body(y+.003*i*sin(a))),24)
# The long edge of the shoulder wrap crosses two rows of channels, then
# folds back over itself. Both sides are cropped well above the elbow.
for s in (-1,1):
    fold = []
    for y,x,w,z in [(1.129,-.103,.032,.155),(1.17,-.079,.051,.162),
                    (1.222,-.027,.063,.184),(1.273,.036,.061,.202),
                    (1.323,.079,.055,.18),(1.365,.112,.049,.15),
                    (1.408,.13,.046,.114),(1.452,.127,.039,.084),
                    (1.469,.124,.035,.008)]:
        row = []
        for t,d,c in [(-1,.001,shade),(-.91,.007,brick),(-.77,.008,russet),
                      (-.35,.015,brick),(.09,.007,russet),(.21,.012,bark),
                      (.69,.015,brick),(.86,.01,russet),(1,0,twine)]:
            a = x+t*w
            b = z if s==1 else (.008 if y>1.46 else -.114-.011*cos(14*y))
            p = (a,y,b+s*(d-.018*t*x/.13))
            row.append(vert(p,c,body(y)))
        fold.append(row)
    join_rows(fold,False,s<0)

# Flat-faced, unpolished throat plate with a turned lip and centre break.
shell([(1.374,.149,.14,.005,coal),(1.381,.155,.143,.005,pewter),
       (1.395,.154,.139,.003,scale),(1.442,.122,.116,.002,tin),
       (1.464,.096,.094,.001,scale),(1.474,.099,.097,.001,bright),
       (1.479,.092,.091,.001,coal)],
      lambda x,y,z,a,i:((x,y-.034*max(0,cos(a))**3*(1-i/8),
                         z+.031*max(0,cos(a))**5*(1-i/6)),body(y)),20)
# Broken square shoulder shells. Each is a stepped open sheet, shorter on
# the side under the canvas. No cuff, sleeve geometry or wrist weighting.
for s,limb in [(-1,'r'),(1,'l')]:
    rows = []
    for d,c,lift in [(-.063,coal,-.01),(-.047,tin,0),(-.012,pewter,.003),
                     (.013,scale,.007),(.021,bright,.009),(.028,coal,-.003),
                     (.066,tin,-.003),(.071,pewter,-.003),(.078,coal,-.011)]:
        row = []
        for u,h in [(-1,.01),(-1,.055),(-.8,.08),(-.6,.09),(-.25,.09),
                    (.32,.09),(.65,.089),(.84,.073),(.97,.059),(.97,.011)]:
            t = d+(.005 if u<.6 else -.016)-(.037 if s>0 else 0)
            r = h+lift
            p = (s*(.159+.729*t+.685*r),1.384-.685*t+.729*r,.016+.092*u)
            weight = blend('clavicle_'+limb,'upperarm_'+limb,(t+.112)/.191)
            row.append(vert(p,c,weight,.83+.22*cos(2*u)))
        rows.append(row)
    join_rows(rows,False,s<0)
finish('IlkNobet_armor')

# Segmented skull bowl without crest or cheeks. A low forehead fold, two
# folded seams and split neck flaps leave eyes and rear hairline exposed.
def bowl(x,y,z,a,i):
    return (x,y+.016*max(0,cos(a))**4-.042*max(0,-cos(a))**2*max(0,1-i/5),z),head

shell([(1.621,.103,.135,.025,coal),(1.63,.109,.14,.024,tin),
       (1.638,.108,.141,.024,bright),(1.645,.105,.135,.025,scale),
       (1.684,.093,.121,.032,tin),(1.719,.065,.093,.035,pewter),
       (1.735,.035,.059,.045,tin),(1.74,.005,.009,.05,scale)],bowl,20)
faces.append(tuple(range(len(pos)-20,len(pos))))
for s in (-1,1):
    rows = []
    for y,w,d,c in [(1.504,.107,.155,bark),(1.514,.112,.157,pewter),
                    (1.526,.108,.151,scale),(1.578,.105,.138,tin),
                    (1.62,.106,.137,scale),(1.637,.101,.132,coal)]:
        row = []
        for j in range(11):
            a = 1.37+.137*j
            p = (s*w*sin(a),y+.058*(1-j/10)**3,.024+d*cos(a))
            row.append(vert(p,c,head,.87+.14*cos(a*7)))
        rows.append(row)
    join_rows(rows,False,s<0)
    rib([(s*.093,1.635,.098),(s*.073,1.682,.117),(s*.049,1.713,.108),
         (0,1.739,.084)],.004,pewter,head,4)
finish('IlkNobet_helm')
pack(dest,source,'İlk Nöbet')
