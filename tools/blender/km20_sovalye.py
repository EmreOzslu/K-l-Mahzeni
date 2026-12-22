"""Knight: Yol Andı, Kor Ocağı, Gün Tacı. Original surfaces on the shipped bind pose.
blender -b -t 2 --python-exit-code 1 -P tools/blender/km20_sovalye.py [-- out_dir]
"""
from pathlib import Path
from math import sin, cos, pi
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, blend, boss, faces, finish, head, jewel, join_rows, pack, rib, sp, torso, vert

dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else SOURCE.parent
tar, bark, ox, tan, flax = 0x261c1c, 0x472522, 0x854535, 0xb47243, 0xdbc290
ink, blue, ash, tin, frost = 0x1e2430, 0x31475b, 0x474b51, 0x8f9394, 0xd0d7cd
brass, sun, wine, fire, core = 0xa36b33, 0xffd574, 0x741a24, 0xed4e23, 0xffbf51


def suit(name, slot):
    finish('KM20_Sovalye_'+name+'_'+slot)


def save(name, title):
    pack(dest/('km20_sovalye_'+name.lower()+'.glb'), SOURCE, title)


def mantle(cut, lobes, fold):
    rings = []
    for i,(y,w,d,c) in enumerate(cut):
        row = []
        for j in range(32):
            a = pi*j/16
            dh, dr = fold(i,a)
            h = y+dh
            row.append(vert(((w+dr)*sin(a),h,.025+(d+dr)*cos(a)*(1+.3*sin(a)**2)),
                            c,torso(h),.88+.14*cos(lobes*a)))
        rings.append(row)
    join_rows(rings)


def bonnet(cut, sides, warp):
    rings = []
    for i,(y,w,d,z,c) in enumerate(cut):
        row = []
        for j in range(sides):
            a = 2*pi*j/sides
            dx,dy,dz = warp(i,a)
            row.append(vert((w*sin(a)+dx,y+dy,z+d*cos(a)+dz),c,head,.9+.12*cos(a*6)))
        rings.append(row)
    join_rows(rings)
    faces.append(tuple(rings[-1]))


def leaves(s, section, pigment, weight):
    """Five creases give the crest and the feathers a distinct central ridge."""
    rows = []
    for x,y,z,r in section:
        rows.append([vert((s*x,y+t*r,z+v*r),col,weight)
                     for t,v,col in zip((-1,-.8,.05,.86,1),(0,.18,.63,.22,-.04),pigment)])
    join_rows(rows,False,s<0)


# Yol Andı: overlapping russet jerkin, cord ties and a single rain capelet.
mantle([(1.021,.208,.165,tar),(1.033,.214,.17,tan),(1.055,.211,.172,ox),
        (1.158,.185,.154,bark),(1.24,.183,.15,ox),(1.318,.217,.17,ox),
        (1.405,.237,.175,ox),(1.494,.227,.155,bark),(1.533,.202,.14,ox),
        (1.562,.145,.118,tan),(1.573,.108,.093,tar)], 5,
       lambda i,a: (.027*sin(a) if i<3 else -.035*max(cos(a),0)**3 if i>7 else 0,.003*cos(5*a)))
for s in (-1,1):
    rows = []
    for x,y,z in [(.025,1.104,.197),(.029,1.212,.187),(.03,1.315,.204),
                  (.064,1.412,.207),(.116,1.493,.17),(.142,1.556,.085),
                  (.136,1.571,.01),(.11,1.502,-.117),(.041,1.321,-.147),(.02,1.124,-.136)]:
        rows.append([vert((s*(x+t),y,z+u),c,torso(y))
                     for t,u,c in [(-.021,0,tar),(-.016,.006,tan),(.01,.009,bark),(.022,0,tan)]])
    join_rows(rows,False,s<0)
    for j in range(3):
        y = 1.197+.055*j
        z = .195+.009*j
        rib([(s*.042,y,z),(.0,y+.023,z+.012),(-s*.042,y+.046,z+.007)],.0048,flax,torso)
    # A folded wool guard on the sword side only; the other shoulder has a tied band.
    rows = []
    for x,y,r,c in ([(.118,1.48,.105,bark),(.185,1.481,.118,blue),(.23,1.45,.137,ink),
                      (.272,1.416,.131,blue),(.29,1.39,.126,tan),(.303,1.38,.117,ink)]
                     if s==1 else [(.205,1.461,.093,tar),(.219,1.45,.098,tan),
                                  (.25,1.424,.095,bark),(.257,1.416,.093,tan)]):
        ring = []
        arm = 'upperarm_l' if s==1 else 'upperarm_r'
        for j in range(16):
            a = j*pi/8
            R = r+.006*cos(5*a)
            ring.append(vert((s*(x+.705*R*sin(a)),y+.71*R*sin(a),.023+R*cos(a)),c,
                             blend(sp,arm,(x-.125)/.191),.85+.15*cos(5*a)))
        rows.append(ring)
    join_rows(rows,reverse=s>0)
boss((.14,1.48,.166),(.032,.034,.013),brass,sp)
boss((.14,1.48,.178),(.017,.018,.009),tin,sp)
suit('Yol','armor')

bonnet([(1.698,.102,.122,.045,bark),(1.712,.116,.139,.046,tan),
        (1.733,.12,.143,.047,bark),(1.739,.113,.142,.048,tan),
        (1.779,.116,.139,.047,ox),(1.82,.103,.115,.036,ox),
        (1.851,.061,.071,.018,bark),(1.856,.015,.018,.012,tan)],24,
       lambda i,a: (-.005*max(i-3,0),(.062*max(0,cos(a))**3-.025)*(max(0,1-i/5)),0))
for s in (-1,1):
    rib([(0,1.744,.184),(s*.025,1.804,.17),(s*.031,1.843,.105),
         (s*.021-.014,1.857,.029),(-.017,1.841,-.044)],.005,tan,head)
    flap = []
    for x,y,z,r,c in [(.092,1.62,.047,.01,tar),(.101,1.633,.044,.033,tan),
                      (.111,1.676,.05,.058,ox),(.117,1.728,.047,.068,bark)]:
        flap.append([vert((s*(x-.019*t*t),y,z+r*t),c,head) for t in (-1,-.8,0,.8,1)])
    join_rows(flap,False,s>0)
    boss((s*.113,1.679,.047),(.009,.017,.016),brass,head,6)
suit('Yol','helm')
save('Yol','Yol Andı')


# Kor Ocağı: fluted, blackened cuirass; a warm enamel furnace under the bars.
mantle([(1.088,.196,.161,ink),(1.108,.203,.17,brass),(1.125,.196,.164,ash),
        (1.175,.188,.164,ink),(1.19,.195,.169,tin),(1.202,.189,.161,ash),
        (1.248,.199,.165,ink),(1.294,.215,.182,ash),(1.355,.234,.188,ink),
        (1.428,.24,.183,ash),(1.491,.232,.164,ink),(1.522,.209,.149,tin),
        (1.53,.202,.14,brass),(1.553,.157,.125,ink),(1.575,.128,.109,ash),
        (1.58,.115,.098,tin)],8,
       lambda i,a: (-.042*max(0,cos(a))**4 if i>10 else .023*abs(sin(a)),.009*cos(8*a)))
for s in (-1,1):
    arm = 'upperarm_l' if s>0 else 'upperarm_r'
    # Curved kiln tiles, independently sliding down the upper arm.
    for j in range(3):
        rows = []
        for t,dr,c in [(0,-.024,ink),(.17,.002,ash),(.68,.006,ink),(.78,.011,tin),
                       (.85,.012,brass),(1,-.003,tar)]:
            line = []
            for k in range(-7,8):
                a = k*pi/11
                r = .151-.017*j+dr
                x = .126+.054*j+.102*t-.02*(k/7)**2
                y = 1.475-.034*j+r*cos(a)-.018*t*t
                line.append(vert((s*x,y,.02+r*sin(a)),c,blend(sp,arm,(x-.139)/.19),.83+.15*cos(5*a)))
            rows.append(line)
        join_rows(rows,False,s<0)
    for y in (1.262,1.345,1.428):
        rib([(s*.062,y,.219),(s*.126,y+.026,.201),(s*.179,y+.061,.139)],
            .008,brass if y==1.345 else tin,torso)
    rib([(s*.121,1.512,-.103),(s*.078,1.402,-.174),(0,1.28,-.161)],.012,brass,torso)
jewel((0,1.374,.226),.104,.147,1,sp,fire)
for j in (-1,0,1):
    y = .103-.044*abs(j)
    rib([(.036*j,1.374-y,.232),(.039*j,1.374,.254),(.036*j,1.374+y,.235)],.009,ash,sp)
    boss((.036*j,1.374+y,.238),(.009,.01,.011),core,sp,6)
suit('Kor','armor')

bonnet([(1.707,.111,.136,.044,ink),(1.717,.124,.148,.047,brass),
        (1.735,.127,.153,.044,ash),(1.772,.122,.144,.046,ink),
        (1.824,.108,.121,.039,ash),(1.855,.08,.097,.023,tin),
        (1.883,.059,.078,.001,ink),(1.892,.013,.034,-.024,brass)],16,
       lambda i,a: (0,(.047*max(cos(a),0)**3-.074*max(-cos(a),0))*max(0,1-i/6),0))
for s in (-1,1):
    # Recessed vented visor, narrow at the chin; visible brow slit above it.
    rows = []
    for x,y,z,c in [(.065,1.599,.185,ink),(.083,1.612,.199,brass),(.108,1.662,.219,ash),
                    (.116,1.702,.214,ink),(.116,1.711,.208,tin)]:
        rows.append([vert((s*x*u,y+.024*u*u,z-.144*u*u),c,head,.86+.13*cos(14*u))
                     for u in (0,.14,.26,.38,.5,.62,.78,.91,1)])
    join_rows(rows,False,s<0)
    for j in range(3):
        u = .14+.19*j
        rib([(s*.087*u,1.631+.023*u*u,.204-.141*u*u),
             (s*.109*u,1.67+.024*u*u,.222-.142*u*u),
             (s*.115*u,1.697+.024*u*u,.216-.141*u*u)],.0058,fire,head)
    boss((s*.123,1.731,.068),(.016,.033,.032),brass,head)
# Swept blade-like sagittal crest.
ridge = []
for y,z,h,c in [(1.77,.188,.016,brass),(1.833,.157,.042,wine),(1.863,.085,.071,fire),
                (1.88,.004,.082,wine),(1.85,-.083,.076,fire),(1.827,-.168,.031,wine),
                (1.85,-.221,.005,core)]:
    ridge.append([vert((x,y+t*h,z),col,head) for x,t,col in
                  [(-.018,-.49,ink),(-.021,.21,c),(-.006,1,core),(.006,1,fire),(.021,.21,c),(.018,-.49,ink)]])
join_rows(ridge)
suit('Kor','helm')
save('Kor','Kor Ocağı')


# Gün Tacı: a bright winged gorget over a navy pleated surcoat.
mantle([(.981,.207,.179,ink),(.994,.21,.181,sun),(1.01,.209,.175,brass),
        (1.073,.201,.172,blue),(1.16,.186,.162,ink),(1.239,.19,.156,blue),
        (1.316,.22,.175,ink),(1.428,.239,.182,blue),(1.49,.224,.16,ink),
        (1.542,.185,.123,blue),(1.569,.109,.105,brass)],12,
       lambda i,a: (-.042*max(0,cos(a))**4 if i<3 or i>8 else 0,.009*cos(12*a)))
for s in (-1,1):
    arm = 'upperarm_l' if s>0 else 'upperarm_r'
    # Two scalloped pauldrons and five graduated feather vanes on each side.
    epaulet = []
    for x,y,r,c in [(.125,1.485,.085,brass),(.169,1.491,.11,frost),
                    (.209,1.484,.123,tin),(.237,1.451,.132,blue),
                    (.287,1.413,.121,brass),(.298,1.396,.118,sun),(.293,1.382,.098,ink)]:
        epaulet.append([vert((s*(x+.65*r*sin(a)),y+.83*r*sin(a),.022+r*cos(a)),c,
                             blend(sp,arm,(x-.128)/.172),.88+.1*cos(6*a)) for a in (pi*j/10 for j in range(20))])
    join_rows(epaulet,reverse=s>0)
    for j in range(5):
        y = 1.277+.039*j
        leaves(s,[(.02,y,.223,.022),(.081,y+.023,.219,.048),(.171,y+.065,.169,.047),
                  (.215+.017*j,y+.097,.132,.023),(.252+.02*j,y+.126,.102,.004)],
               (ink,brass,tin if j%2 else frost,sun,brass),blend(sp,arm,.15))
    rib([(s*.14,1.501,-.103),(s*.097,1.439,-.158),
         (s*.038,1.339,-.17),(s*.009,1.16,-.147)],.012,sun,torso)
    for j in range(3):
        y = 1.149+.04*j
        rib([(0,y,.202),(s*.102,y+.029,.18),(s*.169,y+.049,.131)],.009,brass,torso)
jewel((0,1.365,.241),.072,.134,1,sp,wine)
boss((0,1.365,.264),(.031,.049,.012),sun,sp)
suit('Gun','armor')

bonnet([(1.715,.108,.132,.046,ink),(1.727,.123,.142,.047,sun),
        (1.738,.124,.145,.047,brass),(1.749,.115,.138,.045,blue),
        (1.779,.116,.137,.041,tin),(1.82,.099,.115,.041,frost),
        (1.854,.067,.086,.035,tin),(1.865,.014,.02,.024,brass)],24,
       lambda i,a: (0,(.037*max(cos(a),0)**3-.083*max(-cos(a),0))*max(0,1-i/5),0))
for s in (-1,1):
    for j in range(3):
        y = 1.705+.042*j
        leaves(s,[(.097,y,.091,.02),(.124,y+.008,.081,.036),(.147,y+.041,-.002,.033),
                  (.154+.009*j,y+.069+.016*j,-.079,.024),(.163+.015*j,y+.091+.038*j,-.134,.003)],
               (ink,brass,frost,sun,brass),head)
    boss((s*.116,1.75,.094),(.018,.031,.031),brass,head)
    rib([(s*.102,1.744,.129),(s*.053,1.794,.177),(0,1.869,.14)],.008,sun,head)
    rib([(s*.111,1.725,.069),(s*.102,1.663,.105),(s*.067,1.626,.143)],.015,tin,head)
# A half-sun at the back, tipped rays are carried by the arc, not the neck.
rib([(.139*sin(a),1.765+.154*cos(a),-.084) for a in (pi*j/20 for j in range(-10,11))],.008,sun,head)
for j in range(-4,5):
    a = j*pi/10
    rays = []
    for r,w,c in [(.138,.007,brass),(.155,.019,sun),(.177,.012,brass),(.207-.012*(j%2),.002,sun)]:
        rays.append([vert((r*sin(a)+w*u*cos(a),1.765+r*cos(a)-w*u*sin(a),-.084+v*w),c,head)
                     for u,v in [(-1,0),(0,1),(1,0),(0,-1)]])
    join_rows(rays)
jewel((0,1.802,.184),.027,.061,1,head,wine)
suit('Gun','helm')
save('Gun','Gün Tacı')
