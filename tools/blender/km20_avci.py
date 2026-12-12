"""Gölge Avcısı · four separately cut sets. All dimensions in stock hero space.
blender -b -t 2 --python-exit-code 1 -P tools/blender/km20_avci.py [-- output_dir]
Only bind data comes from the shipped Avcı rig; no textures or extra materials.
"""
from math import sin, cos, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import (SOURCE, V, blend, boss, faces, finish, head, jewel, join_rows,
                  pack, pos, rib, shell, sp, torso, vert)

ink, tar, hide, bark, ochre = 0x171921, 0x312523, 0x67402d, 0x885032, 0xbd7444
brass, linen, bone = 0xbd8b52, 0xd8b784, 0xebe0bd
coal, gun, steel, pewter = 0x252931, 0x424757, 0x718299, 0xb3c5cc
reed, pond, kelp, mint = 0x677543, 0x19383e, 0x347173, 0x95d8be
wine, red, berry, plum, iris = 0x4a1b29, 0xa83731, 0x8d4358, 0x382e48, 0x7a668c
sides = (-1, 1)


def forge(cls, sets):
    source = SOURCE.with_name(cls+'.glb')
    folder = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.parent
    folder.mkdir(exist_ok=True, parents=True)
    for make, title in sets:
        prefix = 'Km20_'+cls.title()+'_'+make.__name__.title()
        make(prefix)
        finish(prefix+'_helm')
        pack(folder/(prefix.lower()+'.glb'),source,title)


def jacket(body, trim, seam, flare=0, bias=0, pleat=0):
    """The stock belt remains visible. Slightly squared back and chest."""
    rows = []
    for i,(y,w,d,z,c) in enumerate([
        (1.088,.188,.150,.035,ink),(1.099,.191,.154,.035,trim),
        (1.114,.183,.145,.035,seam),(1.177,.170,.133,.036,body),
        (1.24,.174,.134,.035,seam),(1.310,.194,.146,.034,body),
        (1.387,.211,.153,.031,seam),(1.449,.221,.147,.024,body),
        (1.502,.216,.134,.020,body),(1.542,.19,.113,.016,seam),
        (1.561,.132,.099,.018,trim),(1.571,.101,.087,.022,ink)]):
        ring = []
        for j in range(32):
            a = j*pi/16
            R = .003*pleat*cos(12*a)
            h = y+bias*sin(a)-(.014 if i>7 else 0)*cos(a)**2
            x = (w+R+flare*max(0,1-i/3))*sin(a)
            f = z+(d+R)*cos(a)*(1+.26*sin(a)**2)
            ring.append(vert((x,h,f),c,torso(h),.84+.14*cos(8*a)+.1*sin(3*a)))
        rows.append(ring)
    join_rows(rows)


def relief(outline, project, colors, wt=torso, reverse=False, depth=.009):
    """Cut and chased inlay. project(x,y,depth) bends a pattern onto the garment."""
    cx,cy = (sum(q)/len(q) for q in zip(*outline))
    rows = []
    for (r,h),c in zip([(1,-depth),(1,0),(.88,.007),(.72,.008),(.08,.016)],colors):
        row = []
        for x,y in outline:
            p = project(cx+(x-cx)*r,cy+(y-cy)*r,h)
            row.append(vert(p,c,wt(p[1]) if callable(wt) else wt,1+.5*(y-cy)-.48*(x-cx)))
        rows.append(row)
    join_rows(rows,reverse=reverse)
    faces.append(tuple(rows[-1][::-1] if reverse else rows[-1]))


def breast(side):
    return lambda x,y,h:(x,y,.03+side*(.172+h-.058*(x/.196)**2-.035*((y-1.35)/.23)**2))


def cap(rings, shape, n=16):
    shell(rings,lambda x,y,z,a,i:(shape(x,y,z,a,i),head),n)
    faces.append(tuple(range(len(pos)-n,len(pos))))


def yaban(prefix):
    # Deerskin jerkin, hand-corded front, uneven split yoke and leather toggles.
    jacket(hide,ochre,tar,.012,.006)
    for b in sides:
        fold = breast(b)
        for s in sides:
            relief([(s*x,y) for x,y in [(.018,1.23),(.157,1.344),(.18,1.478),
                    (.107,1.523),(.024,1.441)]],fold,[ink,tar,ochre,bark,hide],reverse=b*s<0,depth=.055)
            rib([fold(s*x,y,.012) for x,y in [(.024,1.128),(.018,1.23),
                 (.024,1.441),(.107,1.523)]],.006,brass,torso)
            for y in (1.16,1.222,1.284,1.346,1.408):
                boss(fold(.029*s,y,.012),(.008,.009,.008),ochre,torso(y),5)
        for i in range(4):
            y = 1.16+.062*i
            for s in sides:
                rib([fold(.029*s,y,.015),fold(0,y+.031,.018+s*.004),
                     fold(-.029*s,y+.062,.015)],.004,linen,torso,4)
    finish(prefix+'_armor')
    # Folded coif, long right-to-left bias roll and twin ear tabs.
    cap([(1.735,.107,.116,.052,tar),(1.751,.122,.129,.051,bark),
         (1.769,.121,.13,.052,ochre),(1.782,.108,.121,.049,tar),
         (1.813,.096,.107,.045,hide),(1.841,.066,.082,.037,bark),
         (1.85,.013,.037,.021,tar)],
        lambda x,y,z,a,i:(x-.006*max(0,i-3),y+.012*sin(a)-.064*max(0,-cos(a))*(i<3),z))
    for s in sides:
        tab = [(0,1.612),(.069,1.663),(.095,1.743),(.049,1.778),
               (-.056,1.745),(-.071,1.678)]
        relief(tab,lambda z,y,h:(s*(.108+h-.014*((y-1.73)/.116)**2),y,z+.017),
               [ink,tar,ochre,hide,bark],head,s>0)
        boss((s*.124,1.692,.027),(.009,.018,.017),brass,head,6)
    rib([(.083,1.799,.122),(.051,1.827,.103),(-.012,1.857,.05),
         (-.067,1.841,-.016),(-.081,1.796,-.047)],.007,ochre,head)


def alabalik(prefix):
    # Overlapping river scales. Staggered rows leave the flanks supple.
    jacket(pond,pewter,gun,.006,0,1)
    for b in sides:
        for i in range(4):
            for j in range(6-i%2):
                a = (j-2.5+.5*(i%2))*.43
                y = 1.128+i*.085+.019*abs(a)
                def scale(u,v,h):
                    t = a+u
                    r = .012+h+.027*(1-v)
                    return ((.183+.009*i+r)*sin(t),y+.119*v,
                            .033+b*(.143+r+.009*sin(t)**2)*cos(t))
                relief([(0,0),(.194,.25),(.244,.58),(.205,1),(-.205,1),
                        (-.244,.58),(-.194,.25)],scale,
                       [ink,gun,brass if (i+j)%4==0 else pewter,kelp,pond],reverse=b<0)
    shell([(1.458,.225,.167,.023,ink),(1.47,.228,.169,.023,brass),
           (1.492,.217,.161,.023,pond),(1.526,.196,.147,.02,kelp),
           (1.554,.148,.111,.021,gun),(1.577,.112,.108,.02,pewter)],
          lambda x,y,z,a,i:((x,y-.036*cos(a)**4,z),sp),24)
    finish(prefix+'_armor')
    # Tipped kettle hat with swept tail and a small hammered dorsal spine.
    cap([(1.736,.121,.125,.053,ink),(1.749,.179,.171,.035,pond),
         (1.759,.182,.174,.035,pewter),(1.783,.131,.141,.032,kelp),
         (1.792,.115,.13,.032,brass),(1.803,.106,.129,.035,gun),
         (1.85,.083,.096,.014,kelp),(1.867,.018,.049,-.035,gun)],
        lambda x,y,z,a,i:(x,y+.025*cos(a)-.016*sin(a)**2,z-.049*max(0,-cos(a))**3*(i<4)),24)
    rows = []
    for y,z,k in [(1.786,.191,.008),(1.845,.107,.03),(1.88,.015,.046),
                  (1.865,-.091,.042),(1.758,-.161,.008)]:
        rows.append([vert((x,y+k*h,z),c,head) for x,h,c in
                     [(-.032,-.3,pond),(-.014,.41,kelp),(0,1,brass),(.014,.41,kelp),(.032,-.3,pond)]])
    join_rows(rows,False)


def guve(prefix):
    # A mourning moth. Scalloped double wings and eyespots, not painted decals.
    jacket(plum,brass,ink,.016,.012,1)
    for b in sides:
        for s in sides:
            def wing(x,y,h):
                return (s*x,y,.024+b*(.199+h-.071*(x/.235)**2-.039*((y-1.38)/.218)**2))
            relief([(.015,1.38),(.046,1.253),(.132,1.12),(.122,1.226),(.162,1.209),
                    (.161,1.295),(.193,1.291),(.178,1.363),(.095,1.403)],wing,
                   [ink,plum,linen,berry,plum],reverse=b*s<0)
            relief([(.009,1.404),(.098,1.325),(.165,1.336),(.152,1.38),(.204,1.382),
                    (.191,1.429),(.226,1.441),(.205,1.53),(.149,1.574),(.073,1.506)],
                   wing,[ink,iris,brass,plum,berry],reverse=b*s<0)
            for x,y in [(.191,1.5),(.175,1.41),(.141,1.369),(.116,1.254),(.146,1.301)]:
                rib([wing(.021,1.391,.018),wing((x+.021)/2,(y+1.4)/2,.02),
                     wing(x,y,.014)],.004,iris,torso,4)
            for x,y,r in [(.124,1.456,.038),(.095,1.303,.023)]:
                relief([(x+r*cos(a),y+r*1.16*sin(a)) for i in range(10) for a in [i*pi/5]],
                       lambda x,y,h:wing(x,y,.025+h),[ink,linen,brass,ink,iris],reverse=b*s<0)
                boss(wing(x,y,.04),(.009,.013,.008),linen,torso(y),5)
        jewel((0,1.388,.244 if b>0 else -.196),.032,.085,b,sp,berry)
    finish(prefix+'_armor')
    # Pointed fabric cowl, an open frame for the eyes. The twin curled
    # filaments terminate behind the brow instead of crossing the face.
    rows = []
    for y,w,d,z,gap,c in [(1.584,.127,.123,.039,.54,ink),(1.606,.139,.137,.03,.66,iris),
                           (1.647,.122,.134,.038,.78,plum),(1.716,.116,.153,.041,.64,ink),
                           (1.762,.128,.162,.038,.35,plum),(1.796,.12,.157,.033,.04,iris),
                           (1.839,.11,.139,.012,.03,plum),(1.873,.074,.104,-.029,.02,ink),
                           (1.908,.021,.038,-.108,.02,iris)]:
        row=[]
        for j in range(25):
            a = gap+(2*pi-2*gap)*j/24
            p=(w*sin(a),y-.022*cos(a)+.013*sin(5*a),z+d*cos(a))
            hue = brass if j in (1,23) else ink if j in (0,24) else c
            row.append(vert(p,hue,head,.88+.18*cos(8*a)))
        rows.append(row)
    join_rows(rows,False)
    for lo,hi in zip(rows[5:],rows[6:]):
        faces.append((lo[-1],lo[0],hi[0],hi[-1]))
    faces.append(tuple(rows[-1]))
    for s in sides:
        rib([(s*x,y,z) for x,y,z in [(.012,1.78,.196),(.062,1.822,.144),(.115,1.871,.1),
             (.148,1.89,.024),(.132,1.883,-.061),(.103,1.86,-.075)]],.007,brass,head,6)
        boss((s*.103,1.86,-.075),(.012,.016,.013),berry,head,6)
    jewel((0,1.795,.192),.017,.034,1,head,berry)


def omurga(prefix):
    # Recurved bones descend from the throat to a narrow waist. The last
    # pair keys into two high articulated pauldrons.
    jacket(wine,brass,coal,.011,0,1)
    for b in sides:
        for s in sides:
            for i in range(5):
                h = 1.145+i*.073
                def arc(t,v,r):
                    x = .014+(.136+.011*i)*t
                    y = h+.048*t+.022*sin(t*pi)+v
                    return (s*x,y,.03+b*(.188+r-.063*(x/.205)**2-.019*((h-1.32)/.2)**2))
                relief([(0,.012),(.21,-.019),(.62,-.029),(.92,-.026),(1,.027),
                        (.62,.008),(.19,.028)],arc,[tar,brass,bone,linen,ochre],reverse=b*s<0,depth=.067)
        # Recessed leather spine anchors the stones between the bone courses.
        relief([(0,1.084),(.031,1.115),(.031,1.513),(0,1.546),(-.031,1.513),(-.031,1.115)],
               lambda x,y,h:(x,y,.03+b*(.179+h-.021*((y-1.32)/.2)**2)),
               [ink,tar,wine,tar,red],reverse=b<0,depth=.058)
        for i in range(6):
            y = 1.124+.076*i
            jewel((0,y,.03+b*(.19-.019*((y-1.32)/.2)**2)),.027,.045,b,torso(y),red)
    for s,label in [(-1,'r'),(1,'l')]:
        clav,arm = 'clavicle_'+label,'upperarm_'+label
        for i in range(3):
            rows=[]
            for t,w,c in [(0,.4,ink),(.17,.86,wine),(.38,1,red),(.76,.66,tar),
                          (.87,.49,brass),(1,.07,bone)]:
                row=[]
                for u in (-1,-.74,-.44,0,.44,.74,1):
                    x=.117+.047*i+.088*t+.024*sin(pi*t)-.039*u*u*w
                    y=1.526-.049*i+.078*sin(pi*t)+(.055-.021*i)*t-.086*u*u*w
                    z=.019+.149*u*w-.095*t
                    row.append(vert((s*x,y,z),bone if u==0 else c,blend(clav,arm,.16+.25*i+.25*t)))
                rows.append(row)
            join_rows(rows,False,s>0)
    finish(prefix+'_armor')
    cap([(1.733,.118,.123,.051,tar),(1.748,.13,.137,.049,brass),
         (1.764,.122,.134,.045,wine),(1.806,.112,.118,.032,coal),
         (1.851,.078,.105,.011,wine),(1.874,.026,.072,-.007,red)],
        lambda x,y,z,a,i:(x,y+.018*cos(a)-.044*max(0,-cos(a))**2*(i<3),z),20)
    for s in sides:
        # Paired conical horns curve away from the bowstring.
        for i in range(2):
            rows=[]
            for t,r,c in [(0,.041,tar),(.13,.039,brass),(.2,.034,tar),(.27,.032,linen),
                          (.48,.026,bone),(.72,.018,ochre),(.91,.007,linen),(1,.0015,bone)]:
                x=.073+.089*sin(t*2.24)+.021*i
                y=1.77+.173*t-.049*i-.037*sin(pi*t)
                z=.074-.248*t+.033*i
                rows.append([vert((s*(x+r*cos(a)),y+r*sin(a),z+.3*r*sin(a)),c,head,
                                  .88+.14*cos(a)) for j in range(10) for a in [pi*j/5]])
            join_rows(rows,reverse=s>0)
            faces.append(tuple(rows[-1] if s<0 else rows[-1][::-1]))
        relief([(.051,1.644),(.112,1.711),(.119,1.775),(.065,1.766),(.076,1.709)],
               lambda x,y,h:(s*x,y,.166+h-.095*(x/.116)**2),[tar,red,brass,coal,wine],head,s<0)
    jewel((0,1.79,.181),.026,.046,1,head,red)


if __name__=='__main__':
    forge('avci',[(yaban,'Yaban'),(alabalik,'Alabalık'),(guve,'Gece Güvesi'),(omurga,'Ejder Omurgası')])
