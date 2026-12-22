"""Four original Blood Priest patterns; shares the witch's solid carving tools only.
blender -b -t 2 --python-exit-code 1 -P tools/blender/km20_rahip.py [-- OUTPUT_DIR]
"""
from math import cos, sin, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import blend, boss, finish, head, jewel, join_rows, neck, rib, sp, vert
from km20_cadi import band, carve, coif, save, sides

coal, rock, iron, steel = 0x211d25,0x39343e,0x565562,0x8d8a8c
ink, wine, ruby, blood = 0x351b29,0x661d33,0xb74153,0x93233b
bark, ochre, brass, bone = 0x563e32,0x966341,0xd5a465,0xe6d2ac
dusk, sable, amethyst, ash = 0x3d304f,0x251e39,0x816395,0xbaaaba


def bind(y):
    if y<1.225: return blend('spine_01','spine_02',(y-1.113)/.112)
    if y<1.316: return blend('spine_02',sp,(y-1.225)/.091)
    return blend(sp,neck,(y-1.546)*5.6)


def cassock(hues,folds,skew,neckline):
    # Shape each lower panel around the waist, never replacing the rigged skirt.
    rings = []
    for i,(h,w,d,z) in enumerate([
        (1.143,.166,.144,.046),(1.159,.16,.134,.044),(1.197,.151,.123,.042),
        (1.254,.153,.126,.046),(1.319,.169,.136,.045),(1.381,.181,.145,.042),
        (1.444,.184,.14,.035),(1.493,.177,.131,.024),(1.536,.16,.108,.023),
        (1.561,.111,.087,.017)]):
        ring = []
        for j in range(40):
            a = j*pi/20
            u,v = sin(a),cos(a)
            crease = cos(folds*a+skew*i)
            y = h+.008*crease+neckline*v*max(0,1-abs(9-i)*.4)
            color = hues[0 if i in (0,9) or abs(u)>.94 else 2 if abs(u)<.16 or i==1 else 1]
            ring.append(vert(((w+.003*crease)*u,y,z+(d+.005*crease)*v*(1+.33*u*u)),
                             color,bind(y),.9+.15*crease))
        rings.append(ring)
    join_rows(rings)


def gorget(rows,drop,tilt=0):
    lines = []
    for i,(h,w,d,c) in enumerate(rows):
        line = []
        for j in range(32):
            a = j*pi/16
            u,v = sin(a),cos(a)
            t = 1-i/(len(rows)-1)
            x = w*u
            z = .027+(d+.005*cos(8*a))*v*(1+.31*u*u)+.029*max(0,v)**3*t
            y = h+t*(tilt*u-drop*abs(v)**3)+.005*cos(6*a)
            arm = 'upperarm_l' if x>0 else 'upperarm_r'
            line.append(vert((x,y,z),c,blend(sp,arm,max(0,abs(x)-.168)*5.6),
                             .88+.15*cos(8*a)))
        lines.append(line)
    join_rows(lines)


def sukut():
    # Vow of silence. Twin long linen stoles meet an uneven twisted flax crown.
    linen, felt, shale = 0xb8a383,0x685950,0x4a403a
    cassock((coal,shale,ink),7,.23,-.014)
    for f in sides:
        for s in sides:
            lines = []
            for h,w,x,d in [(1.168,.035,.057,.149),(1.174,.041,.055,.152),
                            (1.183,.044,.055,.153),(1.193,.043,.056,.151),
                            (1.284,.041,.067,.154),(1.38,.046,.071,.158),
                            (1.443,.049,.092,.15),(1.511,.044,.12,.123),
                            (1.554,.043,.11,.086),(1.568,.033,.106,.018)]:
                lines.append([vert((s*(x+u*w),h+s*.012*u,.04+f*(d+.004*cos(2*pi*u))),
                                   c,bind(h),.9+.1*cos(2*pi*u))
                              for u,c in [(-1,bark),(-.89,linen),(-.71,felt),(-.52,wine),
                                          (0,linen),(.51,linen),(.65,felt),(.83,linen),(1,bark)]])
            join_rows(lines,False,s*f<0)
            for j in range(3):
                y = 1.231+.022*j
                rib([(s*.039,y-.005,.04+f*.156),(s*.057,y+.003,.04+f*.165),
                     (s*.079,y+.007,.04+f*.156)],.003,wine,bind,4)
    gorget([(1.493,.197,.139,bark),(1.504,.202,.143,linen),(1.519,.194,.135,felt),
            (1.548,.178,.118,shale),(1.56,.153,.108,linen),(1.574,.117,.095,felt)],.047,.019)
    rib([(-.129,1.539,.133),(-.078,1.49,.175),(.011,1.46,.193),
         (.103,1.493,.155),(.142,1.531,.11)],.007,bark,sp)
    boss((.011,1.451,.195),(.019,.026,.013),ochre,sp)
    finish('km20_rahip_sukut_armor')
    band(1.768,.046,.102,.129,(shale,linen,ochre,felt,bone,coal),.011,2.87)
    for sign in sides:
        rib([(.107*sin(a),1.778+.011*sin(a)+sign*.009*sin(9*a),.046+.136*cos(a))
             for a in (j*pi/30 for j in range(-30,31))],.006,bone if sign>0 else bark,head,5)
    for j in range(3):
        carve([(.078,1.776,.132,.006),(.1+j*.003,1.796,.124-.018*j,.013),
               (.109+.009*j,1.825+.013*j,.096-.023*j,.003)],(bark,linen,ochre,shale),head)


def cenaze():
    # Pallbearer's riveted mourning plates and low, ridged iron skullcap.
    cassock((coal,rock,iron),4,-.16,0)
    for f in sides:
        for i in range(4):
            rows = []
            for v,dh,c in [(0,-.042,coal),(.012,-.035,ochre),(.016,-.029,steel),
                           (.01,.014,iron),(.003,.028,rock),(-.004,.039,coal)]:
                line = []
                for j in range(-10,11):
                    u = j/10
                    h = 1.213+.073*i+dh-.023*(1-abs(u))
                    d = .148+.005*i-.043*u**4+.007*cos(4*pi*u)+v
                    line.append(vert((u*(.148+.01*i),h,.037+d*f),c,bind(h),.91+.1*cos(4*pi*u)))
                rows.append(line)
            join_rows(rows,False,f<0)
            for s in sides:
                boss((s*(.085+.006*i),1.189+.073*i,.037+f*(.158+.005*i)),
                     (.008,.009,.009),brass,bind(1.189+.073*i),6)
    gorget([(1.478,.232,.157,coal),(1.487,.234,.159,ochre),(1.504,.221,.146,iron),
            (1.529,.211,.142,rock),(1.542,.183,.127,steel),(1.566,.161,.114,iron),
            (1.58,.118,.101,coal)],.055)
    for s in sides:
        carve([(s*.089,1.176,.184,.015),(s*.048,1.285,.223,.021),
               (s*.018,1.362,.237,.021),(s*.078,1.445,.217,.028),
               (s*.14,1.547,.117,.018)],(ochre,wine,ink,coal),bind)
    finish('km20_rahip_cenaze_armor')
    coif([(1.739,.094,.114,0,0,coal),(1.746,.116,.137,0,0,ochre),
           (1.756,.118,.142,0,.006,steel),(1.764,.112,.13,0,0,coal),
           (1.777,.11,.129,0,0,iron),(1.812,.091,.114,0,0,rock),
           (1.84,.067,.083,0,0,iron),(1.854,.027,.038,0,0,steel)],.05,.035,24)
    for s in sides:
        carve([(s*.101,1.743,.087,.012),(s*.094,1.793,.099,.023),
               (s*.069,1.834,.087,.015),(s*.012,1.856,.062,.007)],(coal,steel,ochre,coal),head)
    rib([(0,1.758,.195),(0,1.812,.169),(0,1.849,.129),(0,1.863,.052),
         (0,1.847,-.032),(0,1.812,-.063),(0,1.754,-.082)],.009,ochre,head,7)


def yildiz():
    # Measured cycles: a miniature astrolabe and crescent ridges over the night cowl.
    cassock((sable,dusk,amethyst),9,.33,-.021)
    gorget([(1.439,.259,.164,sable),(1.448,.267,.169,brass),(1.457,.263,.169,dusk),
            (1.479,.251,.162,amethyst),(1.504,.242,.158,dusk),(1.514,.235,.147,ash),
            (1.532,.208,.142,dusk),(1.559,.178,.122,amethyst),(1.589,.109,.105,sable)],.082,-.04)
    for f in sides:
        z = .245 if f>0 else -.159
        for j in range(3):
            path = []
            for i in range(25):
                a = i*pi/12
                path.append(((.078+.009*j)*sin(a),1.379+(.102-.023*j)*cos(a),
                             z+f*(.018*sin(a+j*2*pi/3)-.018)))
            rib(path,.005,brass if j==0 else ash if j==1 else amethyst,bind,6)
        for i in range(8):
            a = i*pi/4
            boss((.078*sin(a),1.379+.102*cos(a),z+f*(.018*sin(a)-.018)),
                 (.008,.008,.009),bone if i%2==0 else ochre,bind(1.379+.102*cos(a)),6)
        for s in sides:
            carve([(s*.027,1.151,.039+f*.142,.003),(s*.076,1.239,.039+f*.158,.021),
                   (s*.058,1.286,z-.032*f,.014),(s*.012,1.371,z-.014*f,.012),
                   (s*.101,1.468,z-.044*f,.014),(s*.166,1.522,.026+f*.103,.009)],
                  (ochre,amethyst,brass,sable),bind)
        jewel((0,1.378,z),.04,.057,f,sp,amethyst)
    finish('km20_rahip_yildiz_armor')
    coif([(1.756,.095,.118,0,0,sable),(1.76,.111,.139,0,0,brass),
           (1.775,.122,.149,0,0,dusk),(1.817,.116,.134,0,-.006,amethyst),
           (1.849,.091,.106,0,-.016,dusk),(1.886,.051,.08,0,-.028,sable),
           (1.926,.014,.044,0,-.049,amethyst)],.042,.048)
    for s in sides:
        carve([(s*.026,1.762,.185,.008),(s*.099,1.8,.146,.023),
               (s*.144,1.853,.082,.023),(s*.151,1.915,.034,.016),
               (s*.127,1.962,.011,.009),(s*.095,1.979,.005,.002)],
              (ochre,bone,amethyst,sable),head)
        rib([(s*.017,1.778,.193),(s*.081,1.814,.159),
             (s*.101,1.846,.113),(s*.044,1.901,.061)],.004,brass,head)
    jewel((0,1.79,.19),.023,.044,1,head,amethyst)


def kizil():
    # Red reliquary. Concentric fluted ribs surround the heart; broken spires echo the crown.
    cassock((ink,wine,brass),11,-.15,.01)
    gorget([(1.429,.265,.167,coal),(1.438,.269,.17,brass),(1.46,.267,.166,blood),
            (1.491,.252,.162,wine),(1.504,.232,.158,ochre),(1.509,.228,.156,bone),
            (1.535,.203,.149,blood),(1.557,.178,.135,wine),(1.58,.137,.112,brass),
            (1.59,.108,.102,ink)],.095)
    for f in sides:
        z = .238 if f>0 else -.159
        for s in sides:
            for i in range(5):
                h = 1.186+.053*i
                w = .13+.011*i
                carve([(s*.01,h,z-.018*f,.005),(s*.064,h+.029,z-.014*f,.017),
                       (s*(w-.025),h+.05,z-.057*f,.024),(s*w,h+.102,z-.11*f,.011),
                       (s*(w-.009),h+.128,z-.142*f,.003)],(ochre,bone,brass,ink),bind,.63)
        carve([(0,1.129,z-.065*f,.006),(0,1.206,z-.027*f,.027),
               (0,1.291,z-.007*f,.032),(0,1.4,z-.004*f,.047),(0,1.514,z-.042*f,.018)],
              (brass,blood,ruby,ink),bind,.35)
        jewel((0,1.378,z+.012*f),.043,.085,f,sp,ruby)
        for j in range(3):
            jewel((0,1.196+.045*j,z+f*(-.019+.007*j)),.011,.019,f,bind(1.196+.045*j),blood)
    for s in sides:
        wt = 'clavicle_l' if s==1 else 'clavicle_r'
        for i in range(3):
            z = .086-.079*i
            carve([(s*.127,1.527,z,.01),(s*.211,1.515,z,.042),
                   (s*(.26-.011*i),1.557+.016*i,z-.012,.024),
                   (s*(.264-.016*i),1.609+.032*i,z-.025,.003)],(brass,bone,ochre,wine),wt,.76)
    finish('km20_rahip_kizil_armor')
    band(1.774,.047,.107,.133,(coal,brass,bone,wine,brass,ink),0,pi-.035)
    for i in range(12):
        a = i*pi/6
        peak = .163 if i%3==0 else .095 if i%2 else .121
        carve([(w*sin(a),1.767+rise,.047+d*cos(a),r) for w,d,rise,r in [
            (.11,.136,0,.02),(.113,.136,.042,.024),(.112,.124,.058,.014),
            (.139,.157,peak*.83,.012),(.147,.17,peak,.002)]],
            (ochre,bone if i%3==0 else blood,brass,ink),head,.77)
        boss((.117*sin(a),1.802,.047+.139*cos(a)),(.009,.015,.01),ruby,head,6)
    for f in sides:
        jewel((0,1.803,.047+f*.15),.022,.049,f,head,ruby)


if __name__=='__main__':
    for pattern,title in [(sukut,'Sükût Yemini'),(cenaze,'Cenaze Alayı'),
                          (yildiz,'Yıldız Saati'),(kizil,'Kızıl Emanet')]:
        save('rahip',pattern,title)
