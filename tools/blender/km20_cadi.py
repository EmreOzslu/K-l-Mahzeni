"""Five original Storm Witch patterns. Blender 3.4+; no imported geometry.
blender -b -t 2 --python-exit-code 1 -P tools/blender/km20_cadi.py [-- OUTPUT_DIR]
"""
from math import cos, sin, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, faces, finish, head, jewel, join_rows, neck, pack, rib, shell, sp, vert

ink, indigo, blue, smoke = 0x191729, 0x33365a, 0x415684, 0x616a84
clay, copper, brass, pearl = 0x51382f, 0x996041, 0xd7a667, 0xeee1ba
moss, sea, spray, ice = 0x183738, 0x22605e, 0x69afa5, 0xa4deec
plum, iris, silk, night = 0x3c2147, 0x694885, 0xaf98c8, 0x1d2845
sides = (-1,1)


def closed(rows):
    join_rows(rows)
    faces.extend((tuple(reversed(rows[0])),tuple(rows[-1])))


def carve(path, colors, weight, depth=.48):
    """Taper a diamond-section fold, horn or quill around its central ridge."""
    rows = []
    for i,(x,y,z,w) in enumerate(path):
        v = V(path[min(i+1,len(path)-1)][:3])-V(path[max(i-1,0)][:3])
        side = V((-v.y,v.x,0)).normalized()
        up = side.cross(v).normalized()
        rows.append([vert(V((x,y,z))+w*(side*u+up*(d*depth)),col,
                          weight(y) if callable(weight) else weight,.82+.18*abs(d))
                     for (u,d),col in zip([(1,0),(.14,-1),(-1,0),(0,.75)],colors)])
    closed(rows)


def band(y,z,wide,long,colors,skew=0,arc=2.21):
    # Open at the back for the braid; both cut ends have solid cross sections.
    lines = []
    for j in range(-12,13):
        a = j*arc/12
        h = y+skew*sin(a)-.012*sin(a)**2
        lines.append([vert(((wide+d)*sin(a),h+b,z+(long+d)*cos(a)),c,head,.89+.11*cos(4*a))
                      for (b,d),c in zip([(-.014,-.006),(-.014,.004),(-.009,.009),
                                          (.009,.007),(.015,.005),(.014,-.006)],colors)])
    closed(lines)


def coif(profile,offset,fold=0,segments=28):
    """Solid swept crown; each course specifies height, radii, shift and tint."""
    lines = []
    for y,w,d,dx,dz,c in profile:
        line = []
        for i in range(segments):
            a = 2*pi*i/segments
            h = y+fold*w*(sin(3*a)+.4*sin(5*a))
            line.append(vert((w*sin(a)+dx,h,offset+d*cos(a)+dz),c,head,.85+.13*cos(5*a)))
        lines.append(line)
    closed(lines)


def save(cls,pattern,title):
    dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else SOURCE.parent
    dest.mkdir(parents=True,exist_ok=True)
    file = "km20_"+cls+"_"+pattern.__name__
    pattern()
    finish(file+'_helm')
    pack(dest/(file+'.glb'),SOURCE.with_name(cls+'.glb'),title)


def bind(y):
    if y<1.13: return blend('spine_01','spine_02',(y-1.046)/.084)
    if y<1.237: return blend('spine_02',sp,(y-1.13)/.107)
    return blend(sp,neck,(y-1.432)*5)


def jacket(colors,pleats,bias):
    # The side darts end at the armholes; the base skirt and belt stay untouched.
    cut = [(1.046,.165,.165,-.101),(1.08,.146,.157,-.085),(1.134,.13,.165,-.077),
           (1.194,.135,.174,-.083),(1.246,.14,.19,-.099),(1.281,.143,.196,-.106),
           (1.328,.146,.175,-.111),(1.37,.15,.157,-.112),(1.416,.15,.126,-.1),
           (1.451,.103,.1,-.091)]
    for f in sides:
        rows = []
        for i,(y,w,a,b) in enumerate(cut):
            line = []
            for j in range(-10,11):
                u = j/10
                fold = cos(pleats*pi*u+bias*(y-1.25))
                h = y+.012*sin(u*pi+bias)*max(0,1-i*.31)
                z = (a if f>0 else b)+f*(.004*fold-(.03+.067*max(0,1-i*.27))*u**4)
                c = colors[0 if abs(j) in (7,10) else 2 if i==0 or abs(j)==6 else 1]
                line.append(vert((w*u,h,z),c,bind(h),.89+.16*fold))
            rows.append(line)
        join_rows(rows,False,f<0)


def yoke(courses,fall,bias,flutes):
    for_ring = []
    for i,(h,w,d,c) in enumerate(courses):
        line = []
        for j in range(36):
            a = j*pi/18
            u,v = sin(a),cos(a)
            b = 1-i/(len(courses)-1)
            y = h+b*(bias*u-fall*abs(v)**3+.007*cos(flutes*a))
            x = (w+.004*sin(flutes*a))*u
            z = .025+(d+.006*cos(flutes*a))*v+.028*max(0,v)**3*b
            side = 'l' if u>0 else 'r'
            wt = bind(y) if abs(x)<.146 else blend('clavicle_'+side,'upperarm_'+side,(abs(x)-.146)*7)
            line.append(vert((x,y,z),c,wt,.88+.16*cos(flutes*a)))
        for_ring.append(line)
    join_rows(for_ring)


def ruzgar():
    # A storm-beaten straw brim and travelling wool serape, turned up at one side.
    flax,oak,linen = 0xaa8965,0x684530,0xceac7c
    jacket((ink,0x524849,flax),4,5)
    for f in sides:
        for i in range(2):
            path = [(.105,1.409,.156),(.067,1.331,.196),(.016,1.257,.205),
                    (-.054,1.192,.181),(-.109,1.12,.155),(-.133,1.07,.121)]
            rib([(x+i*.013,y,(z if f>0 else -.115)) for x,y,z in path],.008,oak if i else flax,bind,5)
    yoke([(1.366,.225,.159,oak),(1.377,.228,.16,linen),(1.384,.224,.159,oak),
          (1.415,.208,.149,0x8a5940),(1.435,.184,.139,flax),(1.449,.17,.119,oak),
          (1.459,.147,.107,0x977052),(1.474,.106,.095,clay)],.087,.044,9)
    for j in range(4):
        y = 1.126+j*.03
        rib([(-.069+.02*j,y-.007,.188),(-.039+.02*j,y+.007,.196)],.004,linen,bind)
    finish('km20_cadi_ruzgar_armor')
    coif([(1.677,.089,.11,0,0,clay),(1.667,.179,.176,0,0,oak),
           (1.668,.188,.182,0,0,flax),(1.675,.191,.184,0,0,linen),
           (1.681,.181,.179,0,0,oak),(1.699,.122,.135,0,0,flax),
           (1.703,.113,.128,0,0,clay),(1.724,.107,.122,0,0,oak),
           (1.73,.108,.12,0,0,linen),(1.752,.096,.103,-.006,-.004,0x916444),
           (1.776,.067,.083,-.021,-.012,flax),(1.781,.053,.072,-.025,-.011,oak),
           (1.786,.021,.031,-.024,-.008,0x977052)],.037,.087)
    for j in range(3):
        x = .049+j*.011
        rib([(x,1.699,.154-.006*j),(x-.012,1.733,.152-.005*j)],.003,linen,head)


def tufan():
    # Bell-founder: overlapping copper scales, flat visor and raised centre seam.
    jacket((ink,0x5b3d3c,copper),2,-3)
    for f in sides:
        for i in range(4):
            rows = []
            for j,(e,c) in enumerate([(-.036,clay),(-.031,brass),(-.023,copper),
                                      (.007,0x894e36),(.025,clay),(.03,ink)]):
                line = []
                for k in range(-10,11):
                    u = k/10
                    h = 1.126+i*.065+e-.026*(1-abs(u))
                    z = (.18+.013*i if f==1 else .122+.005*i)+.006*cos(4*pi*u)-.057*u**4-j*.003
                    line.append(vert((u*(.13+i*.006),h,z*f),c,bind(h),.91+.14*cos(4*pi*u)))
                rows.append(line)
            join_rows(rows,False,f<0)
    yoke([(1.357,.183,.157,ink),(1.37,.19,.162,copper),(1.378,.19,.16,brass),
          (1.4,.18,.154,clay),(1.432,.16,.141,copper),(1.453,.143,.128,brass),
          (1.474,.114,.1,clay)],.05,0,6)
    for s in sides:
        rib([(s*.062,1.111,.184),(s*.06,1.23,.207),(s*.061,1.325,.216),
             (s*.088,1.397,.173),(s*.136,1.439,.079),(s*.14,1.446,-.03),
             (s*.11,1.399,-.111),(s*.06,1.308,-.139)],.009,night,bind,6)
    finish('km20_cadi_tufan_armor')
    coif([(1.648,.092,.123,0,0,ink),(1.65,.113,.137,0,.001,clay),
           (1.662,.12,.143,0,.004,brass),(1.672,.109,.139,0,0,clay),
           (1.7,.106,.128,0,0,smoke),(1.735,.09,.109,0,0,night),
           (1.764,.063,.079,0,0,smoke),(1.776,.033,.039,0,0,copper),
           (1.794,.016,.019,0,0,brass)],.036,.022,20)
    for i in (-1,0,1):
        a = i*.82
        carve([(sin(a)*w,h,.037+cos(a)*d,r) for w,h,d,r in
               [(.115,1.655,.142,.011),(.11,1.701,.131,.009),(.083,1.749,.099,.007),
                (.03,1.781,.04,.005)]],(clay,brass,copper,ink),head)


def sarmal():
    # Double spiral at the temples; tide lines return through an aquamarine clasp.
    jacket((moss,sea,spray),5,9)
    for f in sides:
        for i in range(3):
            for s in sides:
                h = 1.128+.083*i
                z = .187+.016*i if f==1 else .118+.01*i
                carve([(s*x,h+rise,f*(z+d),w) for x,rise,d,w in [
                    (0,-.017,0,.008),(.035,.007,.004,.024),(.095,.027,-.001,.032),
                    (.132,.063,-.029,.018),(.14,.094,-.056,.003)]],
                    (spray,sea,ice,moss),bind)
            jewel((0,h-.013,z*f),.024,.036,f,bind(h),spray)
    yoke([(1.377,.208,.15,moss),(1.389,.215,.156,ice),(1.411,.205,.148,sea),
          (1.429,.192,.136,spray),(1.448,.169,.13,moss),(1.463,.14,.11,sea),
          (1.488,.111,.099,spray)],.049,0,8)
    for s in sides:
        # Tall spiral flanges carried by clavicles, not by the sleeves.
        wt = 'clavicle_'+('l' if s==1 else 'r')
        for j in range(3):
            carve([(s*.098,1.414,.1-.033*j,.011),(s*.166,1.437,.094-.045*j,.037),
                   (s*.223,1.47+.015*j,.044-.048*j,.018),
                   (s*(.236-.009*j),1.515+.018*j,.01-.049*j,.002)],
                  (moss,spray,ice,sea),wt)
    finish('km20_cadi_sarmal_armor')
    band(1.669,.037,.102,.13,(ink,brass,ice,sea,spray,moss))
    for s in sides:
        spiral = []
        for j in range(23):
            a = .32+j*.29
            r = .083-.0029*j
            spiral.append((s*(.116-r*cos(a)),1.754-r*sin(a),.076+.069*cos(a)-j*.002,
                           .022-.00088*j))
        # The stepped stems carry the coils clear of the face.
        carve([(s*.082,1.657,.11,.014),(s*.108,1.699,.096,.019),
               (s*.075,1.726,.119,.016),spiral[0]],(moss,sea,ice,ink),head)
        carve(spiral,(brass,spray,ice,moss),head,.69)
    jewel((0,1.683,.171),.019,.038,1,head,spray)


def gece():
    # Hood of the nocturne: a dusk fan of pleated silk, moon phases and an offset clasp.
    jacket((night,plum,iris),4,-16)
    for f in sides:
        for j in range(6):
            x = (j-2.5)*.041
            carve([(x*1.05,1.07+.014*(j%2),f*.127,.005),(x,1.169,f*(.173 if f>0 else .104),.023),
                   (x*.78,1.287,f*(.199 if f>0 else .118),.028),
                   (x*.6,1.377,f*(.17 if f>0 else .121),.015)],(ink,iris,plum,indigo),bind)
    yoke([(1.348,.206,.166,ink),(1.359,.216,.172,silk),(1.388,.219,.162,plum),
          (1.409,.218,.153,iris),(1.447,.182,.139,plum),(1.47,.121,.1,ink)],.053,-.029,12)
    for s in sides:
        for j in range(6):
            a = .33+j*.245
            x,y = sin(a),cos(a)
            q = .152+.015*sin(2*a)
            carve([(s*.08,1.387,-.092,.021),(s*(.095+.071*x),1.416+.08*y,-.133,.04),
                   (s*(.098+q*x),1.41+q*y,-.15+.056*x,.019),
                   (s*(.098+(q+.027)*x),1.41+(q+.027)*y,-.16+.056*x,.003)],
                  (brass,iris,plum,night),sp)
        for j in range(2):
            rib([(s*u,1.307+.038*j+.092*(u/.174)**2,z) for u,z in
                 [(0,.232),(.056,.215),(.117,.174),(.165,.116)]],.004,brass if j else silk,bind)
    jewel((0,1.325,.231),.038,.052,1,sp,iris)
    finish('km20_cadi_gece_armor')
    coif([(1.657,.096,.12,0,0,ink),(1.656,.12,.143,0,0,brass),
           (1.668,.129,.147,0,0,silk),(1.699,.129,.149,0,0,iris),
           (1.731,.123,.14,0,-.004,plum),(1.771,.112,.131,.007,-.014,indigo),
           (1.801,.092,.101,.016,-.031,plum),(1.831,.069,.078,.018,-.053,iris),
           (1.841,.041,.051,.014,-.084,plum),(1.843,.014,.029,.005,-.117,brass)],
          .036,.071)
    for s in sides:
        carve([(s*.101,1.658,.096,.013),(s*.087,1.715,.149,.024),
               (s*.06,1.754,.157,.019),(s*.023,1.795,.112,.006)],(ink,silk,brass,plum),head)
    jewel((0,1.702,.19),.021,.04,1,head,iris)


def simsek():
    # Forked lightning. Four swept quills on each shoulder, a hinged half-mask and a split sun.
    jacket((ink,night,brass),6,-5)
    for f in sides:
        for s in sides:
            for j in range(3):
                carve([(s*x,y,f*(z if f>0 else z*.66),w) for x,y,z,w in [
                      (.026*j,1.065+.033*j,.172,.003),(.052+.023*j,1.181,.187,.018),
                      (.034+.028*j,1.203,.197,.024),(.078+.023*j,1.289,.201,.02),
                      (.046+.027*j,1.321,.195,.016),(.106+.013*j,1.408,.149,.007)]],
                      (brass,blue if j%2 else smoke,ice,night),bind)
        jewel((0,1.267,.211 if f>0 else -.133),.035,.075,f,sp,0x4782a9)
    yoke([(1.35,.232,.178,ink),(1.363,.234,.17,brass),(1.383,.225,.169,blue),
          (1.41,.207,.151,night),(1.424,.2,.145,ice),(1.448,.18,.138,smoke),
          (1.463,.166,.126,brass),(1.485,.105,.104,night)],.075,0,10)
    for s in sides:
        wt = 'clavicle_'+('l' if s==1 else 'r')
        for j in range(4):
            z = .118-.064*j
            carve([(s*.095,1.386,z,.009),(s*.178,1.422,z-.002,.038),
                   (s*.223,1.48+.011*j,z-.017,.027),(s*(.291-.013*j),1.509+.032*j,z-.057,.002)],
                  (brass,ice if j%2 else blue,smoke,night),wt,.64)
            rib([(s*.126,1.403,z+.015),(s*.18,1.429,z+.024),(s*.223,1.48+.011*j,z-.001)],
                .003,brass,wt)
        jewel((s*.113,1.395,.162),.023,.035,1,sp,0x467ea7)
    finish('km20_cadi_simsek_armor')
    band(1.667,.036,.106,.134,(ink,brass,ice,night,brass,ink))
    for s in sides:
        for j in range(3):
            z = .166-j*.034
            carve([(s*(.011+.033*j),1.664,z,.008),(s*(.076+.032*j),1.704,z-.01,.027),
                   (s*(.063+.032*j),1.731,z-.02,.018),
                   (s*(.109+.03*j),1.793-.009*j,z-.068,.019),
                   (s*(.119+.049*j),1.908-.047*j,z-.142,.002)],
                  (brass,ice,blue if j else smoke,night),head,.63)
        carve([(s*.098,1.635,.103,.006),(s*.093,1.668,.127,.019),
               (s*.043,1.676,.166,.011),(0,1.654,.176,.005)],(night,smoke,brass,ink),head)
    jewel((0,1.687,.178),.024,.052,1,head,0x4286ae)


if __name__=='__main__':
    for pattern,title in [(ruzgar,'Kırık Rüzgâr'),(tufan,'Tufan Zili'),(sarmal,'Ruh Sarmalı'),
                          (gece,'Gece Yelpazesi'),(simsek,'Şimşek Kanadı')]:
        save('cadi',pattern,title)
