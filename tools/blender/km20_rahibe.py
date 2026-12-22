"""Kül Mızrakçısı · four original watch orders, one inherited bind.
blender -b -t 2 --python-exit-code 1 -P tools/blender/km20_rahibe.py [-- OUTDIR]
"""
import sys
from math import sin, cos, pi
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, blend, faces, finish, head, hip, join_rows, neck, pack, sp, vert, rib, jewel, boss

source = SOURCE.with_name('rahibe.glb')
out = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.parent
jet, ash, iron, tin, snow = 0x1c1a20, 0x30303b, 0x515664, 0x949ba2, 0xe4dfca
bark, hide, ochre, brass, straw = 0x39231c, 0x804932, 0xb87a43, 0xd7a55e, 0xf7d798
teal, reed, cyan = 0x153737, 0x2d6260, 0x7bd2bf
coal, ox, ember, ruby = 0x261621, 0x751f26, 0xdb6236, 0xffab59
sides = [(-1,'r'),(1,'l')]


def bind(y):
    if y < 1.06: return blend(hip, 'spine_01', (y-.966)/.094)
    if y < 1.131: return blend('spine_01', 'spine_02', (y-1.06)/.071)
    if y < 1.239: return blend('spine_02', sp, (y-1.131)/.108)
    return blend(sp, neck, (y-1.43)*6)


def save(key, title):
    stem = 'km20_rahibe_'+key
    finish(stem+'_helm')
    pack(out/(stem+'.glb'), source, title)


def rings(profile, shape, n=32, close=False):
    rows = []
    for k, section in enumerate(profile):
        row = []
        for i in range(n):
            x,y,z,c,light,wt = shape(2*pi*i/n,k,*section)
            row.append(vert((x,y,z),c,wt,light))
        rows.append(row)
    join_rows(rows)
    if close: faces.append(tuple(rows[-1]))


# The hem stays above the original belt. A single skinned lining carries the
# sculpted layers: the pass guard's channels, the vaulted plates, the oath
# collar and the sharply pleated shrine vestment.
def doublet(base, edge, folds, flare, bias=0):
    cut = [(1.052,.174,.143,.041,jet),(1.067,.174,.144,.041,edge),
           (1.08,.161,.133,.038,base),(1.126,.15,.13,.04,jet),
           (1.179,.15,.136,.044,base),(1.219,.156,.144,.045,base),
           (1.27,.17,.155,.047,base),(1.323,.177,.145,.033,base),
           (1.378,.18,.131,.018,base),(1.419,.174,.121,.005,base),
           (1.453,.134,.11,-.006,edge),(1.47,.089,.091,-.003,jet)]
    def point(a,k,y,w,d,z,c):
        wave = cos(folds*a+bias*k)
        h = y + flare*(sin(a)**2-.4)*max(0,1-k/5)
        return (w+.004*wave)*sin(a), h, z+(d+.005*wave)*cos(a)*(1+.38*sin(a)**2), c, .84+.23*wave, bind(h)
    rings(cut,point,40)


def skull(low, high, trim, rear, peak):
    def bowl(a,k,y,w,d,c):
        h = y-rear*max(0,-cos(a))**2*(1-k/7)+peak*max(0,cos(a))**4
        return w*sin(a),h,.029+d*cos(a),c,.85+.17*cos(8*a),head
    rings([(1.631,.103,.137,low),(1.638,.11,.143,trim),(1.647,.108,.14,low),
           (1.673,.104,.138,high),(1.705,.088,.122,high),(1.731,.065,.086,high),
           (1.742,.033,.053,low),(1.746,.005,.012,low)],bowl,24,True)


def vane(sections, wt, dark, field, trim):
    """Fluted folded ridge. x,y,z are the spine; dx,dy span the folded edge."""
    rows = []
    for x,y,z,dx,dy in sections:
        row=[]
        for u,d,c in [(-1,0,dark),(-.84,.004,trim),(-.68,.006,field),
                      (-.24,.011,dark),(0,.016,trim),(.37,.01,field),(.84,.005,field),(1,0,trim)]:
            p = (x+u*dx,y+u*dy,z+d)
            row.append(vert(p,c,wt(p[1]) if callable(wt) else wt))
        rows.append(row)
    join_rows(rows,False)


# Geçit Eri: a low, turned kettle rim and a split leather harness.
doublet(iron, tin, 16, .012)
for s,side in sides:
    for rear in (0,1):
        rows = []
        for x,y,z in [(.033,1.091,.173),(.039,1.145,.18),(.052,1.201,.189),
                      (.077,1.273,.201),(.104,1.351,.155),(.129,1.42,.105),(.127,1.466,.008)]:
            back = -.089-.041*min(1,(y-1.09)*4) if y<1.46 else .008
            rows.append([vert((s*(x+t*.027),y,back-d if rear else z+d),c,bind(y))
                         for t,d,c in [(-1,0,bark),(-.85,.006,ochre),(-.72,.004,hide),
                                       (.43,.005,hide),(.83,.007,ochre),(1,0,bark)]])
        join_rows(rows,False,(s<0)!=rear)
    for x,y,z in [(.039,1.145,.185),(.077,1.273,.206),(.129,1.42,.11)]:
        boss((s*x,y,z),(.009,.009,.006),tin,bind(y),6)
    for k in range(3):
        y=1.17+k*.031
        rib([(s*.048,y,.201),(s*.019,y+.009,.206),(0,y,.204)],.004,bark,bind)
    # Unrolled shoulder pieces, no sleeve.
    for k in range(2):
        x=.147+.039*k
        vane([(s*x,1.343,.134,.034,0),(s*x,1.39,.126,.041,0),
              (s*x,1.438,.083,.041,0),(s*x,1.458,.022,.034,0)],
             'clavicle_'+side,ash,iron,tin)
finish('km20_rahibe_gecit_armor')
skull(ash,iron,hide,.045,.009)
rings([(.105,.137,.017,ash),(.129,.156,.007,iron),(.15,.178,-.006,tin),(.151,.18,-.013,bark)],
      lambda a,k,w,d,h,c:(w*sin(a),1.634+h+.017*cos(a),.026+d*cos(a),c,.86+.11*cos(6*a),head),24)
for s,_ in sides:
    rib([(s*.09,1.65,.11),(s*.079,1.698,.084),(s*.052,1.734,.051),(0,1.746,.034)],.005,tin,head)
save('gecit','Geçit Eri')

# Kül Oluğu: six overlapping chevrons, raised spine and split cheek leaves.
doublet(ash,ochre,6,.038)
for k in range(6):
    y = 1.083+.052*k
    w = [.168,.16,.163,.175,.184,.187][k]
    d = [.143,.147,.15,.156,.146,.13][k]
    z = [.04,.04,.044,.048,.033,.016][k]
    def course(a,i,h,r,c):
        t = y+h+.043*abs(sin(a))-.018*max(0,cos(a))**8
        return ((w+r)*sin(a),t,z+(d+r)*cos(a)*(1+.33*sin(a)**2),c,.9+.14*cos(6*a),bind(t))
    rings([(0,.013,jet),(.007,.021,ochre),(.016,.019,tin),(.052,.009,iron),(.076,-.012,ash)],course)
for s,side in sides:
    for k in range(3):
        x=.136+.042*k
        vane([(s*(x-.035),1.329,.148,.027,0),(s*x,1.394,.117,.036,.005),
              (s*x,1.46,.069,.034,.006),(s*(x+.008),1.488-.006*k,.002,.03,.008),
              (s*(x+.014),1.445,-.083,.017,.003)],
             blend('clavicle_'+side,'upperarm_'+side,.15*k),jet,iron,tin if k!=1 else ochre)
finish('km20_rahibe_oluk_armor')
skull(jet,iron,ochre,.081,.004)
for s,_ in sides:
    vane([(s*.072,1.506,.123,.008,0),(s*.091,1.536,.099,.023,-.006),
          (s*.103,1.59,.071,.016,-.008),(s*.095,1.645,.084,.015,0)],head,jet,iron,tin)
    rows=[]
    for z,y,h in [(.171,1.638,.011),(.144,1.69,.036),(.092,1.727,.064),
                  (.04,1.743,.074),(-.035,1.72,.08),(-.096,1.679,.094),(-.163,1.645,.044)]:
        rows.append([vert((s*x,y+h*t,z),c,head) for x,t,c in
                    [(.016,-.2,ash),(.019,.05,ochre),(.011,.7,iron),(.005,.9,tin),(0,1,snow)]])
    join_rows(rows,False,s<0)
save('oluk','Kül Oluğu')

# Yemin Dairesi: a verdigris gorget made from stacked hoops. The empty
# centre of the headdress echoes the clasp, mounted at the two temples.
doublet(teal,brass,9,.016,.34)
for rear in (False,True):
    for k in range(5):
        rows=[]
        for j in range(13):
            t=(j-6)/6
            h=1.128+.047*k+(.125-.011*k)*t**2
            row=[]
            for dy,d,c in [(0,.004,jet),(.005,.012,brass),(.014,.014,reed),(.05,.005,teal),(.055,0,jet)]:
                y=h+dy
                z=(-.106-.025*(y-1.11)/.35+.045*t**4-d if rear else
                    .205-1.86*(y-1.26)**2-.047*t**4+d)
                row.append(vert((t*(.136+.005*k),y,z),c,bind(y),.9+.16*cos(t*8)))
            rows.append(row)
        join_rows(rows,False,not rear)
    for k in range(2):
        path=[]
        for j in range(21):
            a=2*pi*j/20
            r=.064+.016*k
            path.append((r*sin(a),1.28+r*cos(a),-.149 if rear else .224))
        rib(path,.005,brass if k==0 else reed,bind,4)
    jewel((0,1.28,-.145 if rear else .214),.046,.074,-1 if rear else 1,sp,cyan)
for s,side in sides:
    for n in range(3):
        path=[]
        for k in range(8):
            a=pi*k/7
            path.append((s*(.123+.031*n),1.361+(.134-.01*n)*sin(a),.122*cos(a)))
        rib(path,.013,ochre if n==0 else reed,'clavicle_'+side,5)
        rib([(x,y+.008,z) for x,y,z in path],.006,brass,'clavicle_'+side,4)
finish('km20_rahibe_yemin_armor')
for k in range(2):
    r=.131+.017*k
    path=[]
    for i in range(31):
        a=(i-15)*pi/27
        path.append((r*sin(a),1.648+r*cos(a),-.029-.034*cos(a)))
    rib(path,.006 if k else .01,brass if k else teal,head,7)
for s,_ in sides:
    vane([(s*.096,1.577,.076,.007,0),(s*.112,1.604,.048,.016,.009),
          (s*.138,1.63,-.03,.019,.004),(s*.132,1.67,-.029,.012,0)],head,teal,reed,brass)
    rib([(0,1.626,.169),(s*.061,1.639,.14),(s*.104,1.637,.083),(s*.124,1.628,.011),
         (s*.13,1.616,-.024)],.009,brass,head,6)
for i in range(-4,5):
    a=i*.31
    jewel((.14*sin(a),1.648+.14*cos(a),-.024-.034*cos(a)),.013,.021,1,head,cyan)
jewel((0,1.629,.166),.023,.022,1,head,reed)
save('yemin','Yemin Dairesi')

# Kor Mabedi: a procession of vaulted gilt niches rising towards the centre.
# Offset pillars on the shoulders make a second, shorter skyline at distance.
doublet(ox,straw,12,-.025)
for rear in (False,True):
    for k in range(-3,4):
        u=abs(k)/3
        x=.039*k
        v=1.447-.073*u
        path=[]
        for y,r in [(1.075+.04*u,.5),(1.116+.034*u,.93),(1.205,1),
                    (1.269,1),(1.321,.95),(v-.029,.73),(v,.09)]:
            z=-.116-.033*(y-1.1)+.015*u**4 if rear else .207-2.05*(y-1.25)**2-.021*u**4
            path.append((x,y,z,.02*r,0))
        if rear: path=[(x,y,z-.018,w,dy) for x,y,z,w,dy in path]
        vane(path,bind,coal,ember if not k else ox,brass)
        jewel((x,1.266,-.148 if rear else .216-.021*u**4),.013,.028,-1 if rear else 1,sp,ruby)
for s,side in sides:
    for k in range(4):
        x=s*(.132+.032*k)
        vane([(x,1.352,.137,.018,0),(x,1.423,.095,.024,.004),
              (x,1.464,.037,.023,0),(x,1.533-.018*k,-.028,.009,0),
              (x,1.548-.018*k,-.043,.002,0)],'clavicle_'+side,jet,ox,straw)
    rib([(s*.104,1.392,.121),(s*.147,1.398,.129),(s*.196,1.385,.136),
         (s*.237,1.356,.141)],.006,brass,'clavicle_'+side)
finish('km20_rahibe_mabet_armor')
skull(coal,ox,brass,.069,.002)
for i in range(13):
    a=2*pi*i/13
    h=.106+.064*cos(3*a)**2+.039*cos(a)
    rows=[]
    for v,r,c in [(0,1,coal),(.13,1.1,brass),(.22,1,ox),(.54,.73,ember),(.77,.48,brass),(1,.055,straw)]:
        row=[]
        for u,b in [(-1,0),(-.67,.005),(0,.019),(.67,.005),(1,0)]:
            t=a+u*.226*r
            w=.109+.034*sin(v*2.6)+b
            row.append(vert((w*sin(t),1.638+v*h,.027+(w+.031)*cos(t)),c,head,1-.22*u))
        rows.append(row)
    join_rows(rows,False)
for s,_ in sides:
    vane([(s*.067,1.518,.111,.004,0),(s*.094,1.549,.099,.018,-.005),
          (s*.104,1.604,.078,.018,-.011),(s*.096,1.658,.046,.012,0)],head,coal,ox,brass)
jewel((0,1.667,.189),.021,.04,1,head,ruby)
save('mabet','Kor Mabedi')
