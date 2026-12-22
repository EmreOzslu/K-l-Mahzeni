"""Demir Arbaletçi · four original, detachable sets cut on the stock bind.
blender -b -t 2 --python-exit-code 1 -P tools/blender/km20_arbalet.py [-- output_dir]
Uses the common pattern tools in km20_avci; importing them exports no Avcı gear.
"""
from math import cos, sin, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import blend, boss, finish, head, jewel, join_rows, rib, shell, sp, torso, vert
from km20_avci import (forge, jacket, relief, breast, cap, sides, ink, tar, hide, bark,
                       ochre, brass, linen, bone, coal, gun, steel, pewter, reed,
                       pond, kelp, mint, wine, red, plum, iris)


def ulak(prefix):
    # Messenger's green: a diagonal courier case, knotted in two places,
    # with a rolled, waxed rain cloth just under the back collar.
    jacket(reed,linen,hide,.013,-.009)
    for b in sides:
        fold = breast(b)
        strip = []
        for x,y,z in [(-.142,1.104,.117),(-.098,1.215,.159),(-.023,1.323,.178),
                      (.076,1.424,.17),(.138,1.51,.117),(.151,1.568,.049),(.151,1.577,0)]:
            strip.append([vert((x+.034*u,y-.019*u,.022+b*(z+h-.013*x*u/.14)),c,torso(y-.019*u))
                          for u,h,c in [(-1,0,tar),(-.8,.004,ochre),(-.58,.007,hide),
                                        (.59,.007,bark),(.8,.004,ochre),(1,0,tar)]])
        join_rows(strip,False,b<0)
        for y,x in [(1.436,.084),(1.194,-.111)]:
            rib([fold(x-.034,y+.017,.011),fold(x,y,.014),fold(x+.034,y-.017,.013)],.007,brass,torso)
    front = breast(1)
    def case(x,y,h):
        return front(x,y,.034+h)
    relief([(-.089,1.235),(.119,1.157),(.161,1.19),(.186,1.319),(-.049,1.392),(-.11,1.279)],
           case,[tar,hide,ochre,bark,hide])
    relief([(-.063,1.333),(.062,1.252),(.165,1.275),(.18,1.324),(-.056,1.4)],
           lambda x,y,h:case(x,y,h+.018),[ink,tar,linen,hide,bark])
    boss(case(.06,1.286,.038),(.017,.017,.009),brass,torso(1.286))
    roll=[]
    for x,r,c in [(-.204,.01,linen),(-.201,.053,ochre),(-.183,.056,reed),
                  (-.13,.058,reed),(-.124,.061,hide),(-.096,.061,tar),(-.091,.054,reed),
                  (.095,.054,reed),(.101,.061,hide),(.128,.061,tar),(.132,.058,reed),
                  (.184,.056,reed),(.201,.053,ochre),(.204,.01,linen)]:
        roll.append([vert((x,1.455+.12*x+r*sin(a),-.15+.036*(x/.2)**2+r*cos(a)),c,sp,
                          .92+.18*cos(6*a)) for j in range(16) for a in [j*pi/8]])
    join_rows(roll,reverse=True)
    finish(prefix+'_armor')
    # Slouch cap: a rising bill, piped rolled band and sweeping side pleat.
    cap([(1.734,.11,.119,.047,tar),(1.743,.12,.131,.044,hide),
         (1.752,.126,.138,.044,ochre),(1.761,.115,.129,.046,tar),
         (1.792,.149,.148,.034,reed),(1.832,.13,.117,.008,reed),
         (1.851,.085,.089,-.018,hide),(1.857,.022,.039,-.031,reed)],
        lambda x,y,z,a,i:(x-.015*max(0,i-3),y+.019*sin(a)-.026*max(0,-cos(a)),z))
    bill=[]
    for t,c in [(0,tar),(.35,hide),(.88,bark),(1,linen)]:
        bill.append([vert((.119*u,1.754+.022*t-.017*u*u+.02*u,
                           .186-.112*u*u+.082*t*(1-.92*u*u)),c,head) for j in range(-7,8) for u in [j/7]])
    join_rows(bill,False,True)
    boss((.104,1.778,.089),(.014,.016,.015),brass,head,6)


def civi(prefix):
    # Four vertical stiffeners on each side, with two brass nail courses.
    jacket(gun,steel,coal,.004,0,1)
    for b in sides:
        for j in range(-4,5):
            rows = []
            for y,w,d,c in [(1.121,.187,.145,ink),(1.14,.19,.153,steel),(1.188,.176,.14,gun),
                            (1.263,.184,.149,coal),(1.352,.21,.159,gun),(1.437,.222,.162,steel),
                            (1.479,.218,.146,coal),(1.51,.209,.133,tar)]:
                row = []
                for u,r,col in [(-1,0,ink),(-.74,.014,gun),(-.49,.017,steel),
                                (0,.021,c),(.74,.014,gun),(1,0,coal)]:
                    a = (.29+.015*cos((y-1.11)*14))*j+.14*u
                    row.append(vert(((w+r)*sin(a),y,.027+b*(d+r+.012*sin(a)**2)*cos(a)),col,torso(y)))
                rows.append(row)
            join_rows(rows,False,b<0)
            for y,w,d in [(1.16,.204,.171),(1.43,.245,.188)]:
                a=(.29+.015*cos((y-1.11)*14))*j
                boss((w*sin(a),y,.027+b*(d+.012*sin(a)**2)*cos(a)),(.01,.01,.011),brass,torso(y),5)
    for y,w,d in [(1.249,.211,.17),(1.379,.238,.187)]:
        shell([(y+h,w+r,d+r,.028,c) for h,r,c in [(-.024,0,tar),(-.017,.003,bark),
               (0,.005,hide),(.017,.003,bark),(.024,0,tar)]],
              lambda x,y,z,a,i:((x,y+.024*sin(a),z),torso(y+.024*sin(a))),24)
        for b in sides:
            relief([(-.041,-.034),(.041,-.034),(.041,.034),(-.041,.034)],
                   lambda x,v,h:(x,y+v,.028+b*(d+.011+h)),[ink,brass,linen,tar,hide],reverse=b<0)
    finish(prefix+'_armor')
    cap([(1.731,.116,.13,.041,coal),(1.744,.122,.137,.04,steel),
         (1.78,.123,.135,.039,gun),(1.788,.118,.133,.039,pewter),
         (1.813,.106,.122,.041,coal),(1.862,.061,.076,.039,steel),
         (1.887,.013,.018,.034,gun)],
        lambda x,y,z,a,i:(x,y-.064*max(0,-cos(a))**2*(i<3),z),16)
    for j in range(8):
        a=j*pi/4
        boss((.123*sin(a),1.76-.064*max(0,-cos(a))**2,.039+.137*cos(a)),
             (.009,.009,.009),brass,head,5)
    relief([(-.014,1.665),(.014,1.665),(.019,1.733),(.071,1.767),(.011,1.786),
            (0,1.842),(-.011,1.786),(-.071,1.767),(-.019,1.733)],
           lambda x,y,h:(x,y,.183+h-.036*(x/.077)**2-.04*max(0,(y-1.774)/.065)),
           [ink,gun,pewter,steel,gun],head)



def kuzgun(prefix):
    # The crossed quills on this gorget are solid overlapping facets,
    # each with a narrow silver rachis. Keep the lower arms free.
    jacket(pond,steel,ink,.017,.011,1)
    for b in sides:
        for s in sides:
            for i in range(7):
                x0=.018+.021*i
                y0=1.359+.028*i
                x1=.06+.029*i
                y1=1.105+.048*i
                rows=[]
                for t,k in [(0,.25),(.24,.99),(.56,1),(.82,.62),(1,.032)]:
                    row=[]
                    for u,h,c in [(-1,0,ink),(-.73,.01,gun),(-.09,.015,pond),
                                  (0,.019,pewter if i%2 else kelp),(.13,.016,kelp),
                                  (.81,.007,gun),(1,0,ink)]:
                        x=x0+(x1-x0)*t+.03*u*k-.041*sin(pi*t)
                        y=y0+(y1-y0)*t-.015*u
                        z=.031+b*(.179+h-.063*(x/.212)**2+.018*t+.004*i)
                        weight=blend(sp,'upperarm_l' if s>0 else 'upperarm_r',
                                     (x-.18)*6) if x>.18 else torso(y)
                        row.append(vert((s*x,y,z),c,weight,.83+.25*t))
                    rows.append(row)
                join_rows(rows,False,b*s>0)
            # Folded wing roots carry the primary vanes.
            relief([(.006,1.328),(.18,1.468),(.198,1.531),(.132,1.545),(.017,1.429)],
                   lambda x,y,h:(s*x,y,.031+b*(.207+h-.074*(x/.215)**2)),
                   [ink,steel,pewter,gun,pond],reverse=b*s<0,depth=.083)
        jewel((0,1.375,.031+b*.227),.039,.079,b,sp,mint)
    shell([(1.457,.215,.155,.02,ink),(1.466,.224,.162,.02,steel),
           (1.527,.179,.134,.016,pond),(1.567,.126,.113,.017,coal),
           (1.585,.113,.099,.021,kelp)],
          lambda x,y,z,a,i:((x,y-.026*cos(a),z),sp),24)
    finish(prefix+'_armor')
    cap([(1.726,.114,.121,.041,ink),(1.748,.137,.136,.039,steel),
         (1.766,.119,.138,.039,pond),(1.815,.108,.124,.029,gun),
         (1.851,.086,.104,.017,coal),(1.886,.012,.047,-.026,kelp)],
        lambda x,y,z,a,i:(x,y-.026*max(0,-cos(a)),z+.047*max(0,cos(a))**6*(i<3)),16)
    for s in sides:
        # Two angular pinions on the temple and a low cheek guard.
        for i in range(2):
            relief([(.082,1.752),(.121,1.746),(.194-.023*i,1.814+.088*i),
                    (.136-.024*i,1.806+.058*i),(.087-.015*i,1.789)],
                   lambda x,y,h:(s*x,y,.142+h-.151*(x-.073)/.127-.048*i),
                   [ink,gun,pewter,pond,kelp],head,s<0)
        relief([(.058,1.629),(.108,1.683),(.124,1.748),(.087,1.759),(.073,1.696)],
               lambda x,y,h:(s*x,y,.168+h-.102*(x/.124)**2),[ink,steel,kelp,coal,gun],head,s<0)
    relief([(0,1.661),(.03,1.735),(0,1.799),(-.03,1.735)],
           lambda x,y,h:(x,y,.203+h+.051*(1.753-y)/.092-.027*abs(x/.03)),
           [ink,gun,pewter,steel,coal],head)


def burc(prefix):
    # Twin vaulted walls around a recessed lancet. The raised bronze trim
    # is traced again on each pauldron and the helmet's battlement ridge.
    jacket(wine,brass,red,.009)
    for b in sides:
        fold=breast(b)
        for i in range(-2,3):
            x=.073*i
            y=1.13+.026*abs(i)
            top=1.537-.013*abs(i)
            def arch(u,v,h):
                return fold(x+u,y+(top-y)*v,.008+h)
            relief([(0,0),(.038,.08),(.038,.82),(.024,.92),(0,1),
                    (-.024,.92),(-.038,.82),(-.038,.08)],arch,
                   [ink,brass,linen,gun,coal],reverse=b<0,depth=.058)
            rib([arch(-.021,.19,.017),arch(-.021,.73,.017),arch(0,.856,.017),
                 arch(.021,.73,.017),arch(.021,.19,.017)],.005,ochre,torso,4)
            jewel(arch(0,.54,.019),.018,.066,b,torso(arch(0,.54,.019)[1]),red if i else bone)
        for y in (1.178,1.445):
            rail = [fold(-.175+.0175*i,y-.023*sin(i*pi/20),.035) for i in range(21)]
            x,z = (.184,.1) if y<1.2 else (.213,.12)
            rail.insert(0,(-x,y,.03+b*z))
            rail.append((x,y,.03+b*z))
            rib([(-x,y,.03)]+rail+[(x,y,.03)],.009,brass,torso,6)
    for s,side in [(-1,'r'),(1,'l')]:
        for i in range(3):
            rows=[]
            for t,r,c in [(0,0,coal),(.28,.009,gun),(.68,.015,wine),(.79,.016,red),
                          (.9,.02,brass),(1,.017,linen)]:
                row=[]
                for j in range(17):
                    u=(j-8)/8
                    x=.138+.046*i+.081*t-.04*u*u
                    y=1.544-.052*i-.012*t+.05*sin(t*pi)+r-.123*u*u
                    z=.02+.148*u
                    row.append(vert((s*x,y,z),brass if j%4==0 else c,
                                    blend('clavicle_'+side,'upperarm_'+side,.12+.27*i+.25*t)))
                rows.append(row)
            join_rows(rows,False,s<0)
    finish(prefix+'_armor')
    cap([(1.737,.106,.125,.047,coal),(1.75,.129,.144,.039,brass),
         (1.765,.13,.143,.039,linen),(1.78,.123,.138,.038,wine),
         (1.83,.109,.122,.031,gun),(1.855,.097,.111,.029,brass),
         (1.872,.083,.097,.029,coal),(1.88,.021,.032,.03,steel)],
        lambda x,y,z,a,i:(x,y-.074*max(0,-cos(a))**2*(i<3),z),16)
    for s in sides:
        relief([(.035,1.624),(.102,1.652),(.124,1.739),(.077,1.767),(.064,1.702)],
               lambda x,y,h:(s*x,y,.177+h-.099*(x/.122)**2),[ink,brass,linen,wine,coal],head,s<0)
    for j in range(8):
        a=j*pi/4
        rows=[]
        for h,w,r,c in [(0,.036,.122,wine),(.04,.027,.116,brass),(.052,.031,.119,linen),
                        (.063,.022,.124,gun),(.089+.024*cos(2*a),.004,.141,brass)]:
            rows.append([vert((r*sin(a)+w*u*cos(a),1.817+h,.03+r*cos(a)-w*u*sin(a)),
                              c if u else bone,head) for u in (-1,-.63,0,.63,1)])
        join_rows(rows,False)
    jewel((0,1.787,.181),.022,.043,1,head,red)


if __name__=='__main__':
    forge('arbalet',[(ulak,'Ulak'),(civi,'Çivi'),(kuzgun,'Kuzgun Kanadı'),(burc,'Son Burç')])
