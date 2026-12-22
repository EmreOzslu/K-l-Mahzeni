"""Ayna Dansçısı · five original stage costumes. Reuse the class bind, no new rig.
blender -b -t 2 --python-exit-code 1 -P tools/blender/km20_dansci.py [-- OUTDIR]
"""
import sys
from math import sin, cos, pi
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, faces, finish, head, hip, join_rows, pack, sp, vert, rib, jewel, boss

source=SOURCE.with_name('dansci.glb')
out=Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.parent
ink, indigo, night, slate, steel, frost = 0x1d1923, 0x30315b, 0x212738, 0x465375, 0x8f9eb0, 0xc1dbd9
bark, hide, tan, thread = 0x37221f, 0x76443a, 0xa5674f, 0xd29d77
ox, rose, silk, blush = 0x501c2a, 0x992b3e, 0xd85157, 0xffabaa
deep, pool, jade, mint = 0x133739, 0x206163, 0x52ac97, 0xbceac8
bronze, gold, pearl, plum, violet, lilac = 0x905732, 0xd19b59, 0xf7dfaf, 0x42244a, 0x70487b, 0xd3a3da
sides=((-1,'r'),(1,'l'))


def fit(y):
    if y<1.061: return blend(hip,'spine_01',(y-.988)/.073)
    if y<1.128: return blend('spine_01','spine_02',(y-1.061)/.067)
    return blend('spine_02',sp,(y-1.128)/.111)


def save(key,title):
    stem='km20_dansci_'+key
    finish(stem+'_helm')
    pack(out/(stem+'.glb'),source,title)


# Side openings start at the lower ribs. Both shoulder bridges end before
# the arm joints. U is measured in half-chest widths, not world X.
tailor=[(1.034,.181,.178,-.106,.038),(1.052,.168,.174,-.095,.038),
        (1.081,.151,.16,-.071,.038),(1.115,.139,.155,-.073,.038),
        (1.156,.136,.162,-.078,.062),(1.193,.137,.167,-.091,.091),
        (1.228,.143,.18,-.098,.121),(1.267,.148,.187,-.105,.132),
        (1.30,.15,.171,-.109,.109),(1.343,.154,.145,-.114,.084),
        (1.383,.157,.12,-.11,.074),(1.416,.148,.094,-.107,.07),
        (1.45,.116,.078,-.097,.051)]


def surface(u,y,rear=False,d=.0):
    for a,b in zip(tailor,tailor[1:]):
        if y<=b[0]: break
    t=(y-a[0])/(b[0]-a[0])
    w,front,back,side=[m+(n-m)*t for m,n in zip(a[1:],b[1:])]
    center=back if rear else front
    edge=.038-.45*(side-.038) if rear else side
    return (w*u,y,center+(edge-center)*abs(u)**4+(-d if rear else d))


def lining(base,binding,band,hem,pleats):
    panels=[]
    for rear in (False,True):
        rows=[]
        for k,(y,*_) in enumerate(tailor):
            row=[]
            for i in range(-10,11):
                u=i/10
                wave=cos(pleats*u+.33*k)
                h=y+hem(u)*max(0,1-k/3)
                c=binding if not k or abs(i)==10 else band if k in (1,3,12) else base
                row.append(vert(surface(u,h,rear,.003*wave),c,fit(h),.87+.23*wave))
            rows.append(row)
        join_rows(rows,False,rear)
        panels.append(rows)
    for cut in (slice(0,6),slice(-6,None)):
        join_rows([rows[-1][cut] for rows in panels],False)


def petal(path,wt,colors,rear=False):
    """Folded leaf, quill or silk ribbon; the central vein is raised."""
    rows=[]
    for x,y,z,dx,dy in path:
        row=[]
        for t,d,c in zip((-1,-.86,-.53,-.09,.05,.27,.8,1),(0,.005,.009,.012,.016,.008,.006,0),
                         (0,1,2,0,3,2,1,0)):
            p=(x+dx*t,y+dy*t,z+(-d if rear else d))
            row.append(vert(p,colors[c],wt(p[1]) if callable(wt) else wt,.95-.23*t))
        rows.append(row)
    join_rows(rows,False,rear)


def ribbon(route,colors,rear=False):
    rows=[]
    for u,y,w,d in route:
        row=[]
        for t,q,k in [(-1,0,0),(-.93,.006,3),(-.74,.007,1),(-.33,.015,2),
                      (-.19,.006,0),(.24,.01,1),(.71,.016,2),(.91,.011,3),(1,0,0)]:
            row.append(vert(surface(u+w*t,y,rear,d+q),colors[k],fit(y)))
        rows.append(row)
    join_rows(rows,False,rear)


def circlet(colors,slant,thickness):
    rows=[]
    for t,r,c in [(0,0,0),(.14,.006,3),(.37,.006,1),(.81,.003,2),(1,0,0)]:
        row=[]
        for i in range(32):
            a=i*pi/16
            h=1.616+t*thickness+slant*sin(a)+.057*max(0,-cos(a))**4
            row.append(vert(((.095+r)*sin(a),h,.03+(.129+r)*cos(a)),colors[c],head,.9+.14*cos(7*a)))
        rows.append(row)
    join_rows(rows)


# Son İlmek: side-stitched fitted leather, narrow back lacing and a
# knotted brow thong. The lacing never crosses the arm openings.
leather=(bark,hide,tan,thread)
lining(hide,bark,tan,lambda u:.028*abs(u),10)
for rear in (False,True):
    for s,_ in sides:
        ribbon([(s*u,y,w,.005) for u,y,w in [(.44,1.057,.14),(.32,1.121,.13),(.29,1.195,.11),
                (.34,1.265,.13),(.46,1.334,.16),(.62,1.385,.17),(.78,1.443,.2)]],leather,rear)
    for i in range(5):
        y=1.108+.038*i
        for s,_ in sides:
            u=.23*s
            rib([surface(u,y,rear,.023),surface(0,y+.017,rear,.018),
                 surface(-u,y+.034,rear,.023)],.003,thread,fit,4)
            boss(surface(u,y,rear,.026),(.007,.007,.006),bronze,fit(y),5)
finish('km20_dansci_ilmek_armor')
circlet(leather,-.013,.036)
for s,_ in sides:
    rib([(0,1.621,.165),(s*.068,1.628-.013*s,.139),(s*.101,1.636-.013*s,.059),
         (s*.094,1.653-.012*s,-.019)],.005,tan,head)
for k in range(2):
    petal([(.094,1.621,.058,.012,0),(.106,1.594,.037,.016,0),
           (.107+.009*k,1.549+.023*k,.018-.047*k,.006,.005)],head,leather)
boss((.095,1.621,.066),(.015,.021,.018),bronze,head)
save('ilmek','Son İlmek')

# Al Perde: asymmetrical gathered velvet, with a folded rosette at the
# pinned shoulder. The tipped cap and jacket lean in opposite directions.
velvet=(ox,rose,silk,blush)
lining(ox,rose,ink,lambda u:.015*(1-u),14)
for rear in (False,True):
    for j in range(3):
        route=[]
        for k in range(11):
            t=k/10
            u=-.69+1.39*t+.24*(j-1)*sin(pi*t)
            route.append((u,1.076+.365*t,.18+.15*sin(pi*t),.006+.013*j))
        ribbon(route,velvet,rear)
for k in range(8):
    a=pi*k/4
    petal([(.13+r*sin(a),1.42+r*cos(a),z,w*cos(a),-w*sin(a))
           for r,z,w in [(.003,.128,.008),(.04,.116,.027),(.069,.106,.017),(.078,.087,.004)]],
          'clavicle_l',velvet)
boss((.13,1.42,.136),(.021,.021,.017),gold,'clavicle_l')
finish('km20_dansci_perde_armor')
circlet(velvet,.009,.032)
rows=[]
for y,w,d,dx,c in [(1.638,.096,.128,0,ox),(1.667,.119,.136,-.024,rose),
                   (1.699,.117,.121,-.033,silk),(1.723,.079,.09,-.028,rose),
                   (1.729,.021,.025,-.018,ox)]:
    row=[]
    for j in range(32):
        a=pi*j/16
        r=1+.049*cos(8*a)
        row.append(vert((dx+w*r*sin(a),y+.014*sin(a)+.03*max(0,-cos(a))**4,
                         .032+d*r*cos(a)),c,head,.8+.22*cos(8*a)))
    rows.append(row)
join_rows(rows)
faces.append(tuple(rows[-1]))
petal([(-.096,1.642,.121,.008,0),(-.126,1.677,.095,.019,.006),
       (-.131,1.721,.069,.015,.002),(-.122,1.748,.045,.002,0)],head,(ink,rose,blush,silk))
boss((-.099,1.647,.126),(.013,.016,.011),bronze,head)
save('perde','Al Perde')

# Gece Tüyü: paired swept quills, with a shorter tail towards each shoulder.
# The folded blades terminate over the clavicles rather than wrapping the arms.
quill=(ink,indigo,slate,steel)
lining(night,slate,indigo,lambda u:.017*(1-abs(u)),8)
for s,side in sides:
    for rear in (False,True):
        for k in range(5):
            path=[]
            for t,w in [(0,.001),(.24,.021),(.58,.031),(.86,.024),(1,.01)]:
                y=1.078+.048*k+.136*t
                u=.012+.94*t**.8
                x,y,z=surface(s*u,y,rear,.02+.005*t)
                path.append((x,y,z,w,.0-w*s*.78))
            petal(path,fit,quill,rear)
    for k in range(4):
        x=s*(.253-.018*k)
        petal([(s*.11,1.356,.12,.01,0),(s*.158,1.406,.103,.032,-s*.024),
               (s*.195,1.441,.052-.022*k,.026,-s*.027),
               (x,1.468+.017*k,-.034-.024*k,.002,0)],'clavicle_'+side,quill)
    rib([(s*.014,1.28,.213),(s*.072,1.343,.173),(s*.13,1.405,.125),
         (s*.189,1.451,.071)],.005,steel,fit)
jewel((0,1.281,.201),.024,.052,1,sp,indigo)
finish('km20_dansci_tuy_armor')
circlet(quill,0,.024)
for s,_ in sides:
    for k in range(4):
        petal([(s*.059,1.603,.136,.007,0),(s*.084,1.62,.103,.018,-s*.008),
               (s*(.115+.012*k),1.679-.024*k,.053,.021,-s*.013),
               (s*(.122+.015*k),1.773-.041*k,-.052-.023*k,.002,0)],head,quill)
    petal([(s*.033,1.544,.146,.004,0),(s*.076,1.557,.115,.021,.003),
           (s*.092,1.591,.088,.018,-s*.011),(s*.081,1.632,.104,.012,0)],head,quill)
    rib([(0,1.61,.165),(s*.048,1.619,.148),(s*.088,1.615,.101)],.008,steel,head)
petal([(0,1.553,.176,.002,0),(0,1.605,.17,.014,0),(0,1.641,.159,.03,0),
       (0,1.674,.155,.001,0)],head,quill)
save('tuy','Gece Tüyü')

# Sırça Girdap: nacre coils scalloped around an offset jade pivot. Each
# strip follows the bust curve; shell discs are fixed to the temples.
glass=(deep,pool,jade,mint)
lining(deep,jade,pool,lambda u:.012*sin(pi*u),11)
for rear in (False,True):
    for k in range(7):
        rows=[]
        for j in range(11):
            t=j/10
            a=k*2*pi/7+1.95*t
            r=.13+.76*t
            row=[]
            for u,d,c in [(-.4,.012,deep),(-.36,.02,mint),(-.25,.026,pool),
                          (.18,.023,jade),(.32,.019,pool),(.42,.012,deep)]:
                b=a+u
                x=.096+r*sin(b)
                h=1.249+r*.214*cos(b)
                row.append(vert(surface(x,h,rear,d),c,fit(h)))
            rows.append(row)
        join_rows(rows,False,rear)
    jewel((.014,1.249,-.127 if rear else .213),.033,.052,-1 if rear else 1,sp,mint)
for s,side in sides:
    for k in range(3):
        r=.047+.014*k
        path=[(s*(.163+r*sin(j*pi/9)),1.443+r*cos(j*pi/9),.04-.033*k) for j in range(19)]
        rib(path,.009,jade if k==1 else pool,'clavicle_'+side,5)
finish('km20_dansci_girdap_armor')
circlet(glass,.012,.031)
for s,_ in sides:
    path=[]
    for i in range(39):
        a=i*.32
        r=.009+.0015*i
        path.append((s*(.119+.48*r*sin(a)),1.617+r*cos(a),.044+r*sin(a)))
    rib(path,.01,pool,head,6)
    rib([(x+s*.007,y+.005,z) for x,y,z in path],.005,mint,head,4)
    boss((s*.121,1.618,.044),(.019,.018,.018),jade,head)
    petal([(s*.112,1.591,.032,.009,0),(s*.138,1.555,.039,.014,0),
           (s*.119,1.511,.049,.002,0)],head,glass)
jewel((0,1.626,.163),.022,.025,1,head,mint)
save('girdap','Sırça Girdap')

# Yedi Kandil: seven lantern drops at the neckline answer seven open,
# high arcs on the coronet. The thin brass spokes carry vertex colour,
# not seven transparent emitters or lights.
lantern=(plum,violet,lilac,gold)
lining(plum,gold,violet,lambda u:.03*u*u,16)
for rear in (False,True):
    for k in range(-3,4):
        u=k*.263
        v=abs(u)
        path=[]
        for h,w in [(1.056,.003),(1.118,.015),(1.183,.018),(1.248,.012),(1.318,.003)]:
            x,y,z=surface(u*(.68+(h-1.056)*1.22),h,rear,.014)
            path.append((x,y,z,w,0))
        petal(path,fit,lantern,rear)
        t=1.279+.127*v**1.5
        x,y,z=surface(u,t,rear,.038)
        jewel((x,y,z),.016,.033,-1 if rear else 1,fit(y),pearl if k%2==0 else lilac)
    for i in range(3):
        path=[]
        for j in range(-12,13):
            u=j/13
            path.append(surface(u,1.302+.127*abs(u)**1.5+i*.013,rear,.026))
        rib(path,.005,gold if i!=1 else lilac,fit,5)
for s,side in sides:
    for k in range(5):
        petal([(s*.1,1.381,.104,.01,0),(s*.158,1.438,.074-.021*k,.039,-s*.012),
               (s*(.215+.014*k),1.52-.025*k,.043-.028*k,.017,-s*.024),
               (s*(.197+.018*k),1.57-.031*k,-.006-.027*k,.002,0)],
              'clavicle_'+side,lantern)
finish('km20_dansci_raks_armor')
circlet(lantern,0,.04)
for k in range(-3,4):
    a=.445*k
    r=.176-.017*abs(k)
    def point(t,b):
        return ((.1+.07*t)*sin(b),1.631+r*t,.031+(.133+.008*t)*cos(b))
    path=[point(t,a+s) for t,s in [(0,-.18),(.27,-.206),(.61,-.157),(1,0),(.61,.157),(.27,.206),(0,.18)]]
    rib(path,.006,gold,head,6)
    rib([point(.35,a),point(.91,a)],.004,pearl,head)
    jewel(point(.41,a),.016,.033,1,head,lilac if k%2 else pearl)
for s,_ in sides:
    petal([(s*.117,1.522,.067,.002,0),(s*.131,1.557,.067,.017,0),
           (s*.103,1.625,.065,.011,0)],head,lantern)
    boss((s*.101,1.63,.066),(.014,.019,.013),gold,head)
save('raks','Yedi Kandil')
