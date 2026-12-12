"""Zincir Bekçisi: Sefer Çanı, Pul Kapısı, Dokuz Halka, Kemik Sırtı.
blender -b -t 2 --python-exit-code 1 -P tools/blender/km20_bekci.py [-- out_dir]
Original surfaces and vertex colours; only the shipped character bind rig is read.
"""
import sys
from pathlib import Path
from math import cos, sin, pi

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, blend, boss, faces, finish, head, join_rows, pack, rib, sp, torso, vert

source = SOURCE.with_name('bekci.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.parent
coal, iron, steel, tin = 0x191e26, 0x384452, 0x686f7e, 0xc6c9bd
peat, moss, sage, hide, rust = 0x272822, 0x415245, 0x828763, 0x4b271e, 0x965337
bronze, amber, honey, wine, bone, snow = 0x966036, 0xc89447, 0xffdb78, 0x76262b, 0xbca684, 0xf0dfba
night, teal, jade = 0x172637, 0x19696e, 0x71dbce


def body(name):
    finish('KM20_Bekci_'+name+'_armor')


def end(name,title):
    finish('KM20_Bekci_'+name+'_helm')
    pack(dest/('km20_bekci_'+name.lower()+'.glb'),source,title)


def coat(cut,warp,segments=28):
    rings = []
    for i,(y,w,d,c) in enumerate(cut):
        row = []
        for j in range(segments):
            a = 2*pi*j/segments
            dh,dr = warp(i,a)
            h = y+dh
            row.append(vert(((w+dr)*sin(a)*(1+.16*cos(a)**2),h,.026+(d+dr)*cos(a)*(1+.31*sin(a)**2)),
                            c,torso(h),.88+.12*cos(6*a)+.06*sin(3*a)))
        rings.append(row)
    join_rows(rings)


def hat(cut,warp,segments):
    rings = []
    for i,(y,w,d,z,c) in enumerate(cut):
        row = []
        for j in range(segments):
            a = 2*pi*j/segments
            dx,dy = warp(i,a)
            row.append(vert((w*sin(a)+dx,y+dy,z+d*cos(a)),c,head,.9+.14*cos(4*a)))
        rings.append(row)
    join_rows(rings)
    faces.append(tuple(rings[-1]))


def link(x,y,z,w,h,r,c,wt,angle=0):
    # Forged chain link; rotate around Z so links follow the collar's sweep.
    rows = []
    for j in range(13):
        a = pi*j/6
        row = []
        for k in range(5):
            b = 2*pi*k/5
            u,v = (w+r*cos(b))*cos(a),(h+r*cos(b))*sin(a)
            row.append(vert((x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle),z+r*sin(b)),
                            c,wt,.84+.13*sin(a)+.23*cos(b)))
        rows.append(row)
    join_rows(rows)


def cap(s,cut,scale=1):
    rows = []
    arm = 'upperarm_l' if s>0 else 'upperarm_r'
    for x,y,r,c in cut:
        row = []
        for j in range(-7,8):
            a = pi*j/10
            p = (s*(x+.024*cos(a)),y+scale*r*cos(a),.021+r*sin(a))
            row.append(vert(p,c,blend(sp,arm,(x-.137)/.172),.87+.12*cos(5*a)))
        rows.append(row)
    join_rows(rows,False,s<0)


# Sefer Çanı. A travel coat and an asymmetric folded weather cape with one bell.
coat([(1.034,.21,.171,peat),(1.06,.207,.168,rust),(1.122,.196,.161,hide),
      (1.231,.176,.15,rust),(1.331,.215,.168,hide),(1.415,.229,.173,rust),
      (1.505,.213,.152,hide),(1.56,.137,.12,peat)],
     lambda i,a: (.021*sin(3*a) if i<2 else 0,.005*sin(7*a)))
for s in (-1,1):
    rows = []
    for y,z,w,c in [(1.127,.192,.087,peat),(1.144,.192,.091,bronze),
                    (1.174,.192,.092,rust),(1.299,.207,.095,hide),(1.324,.21,.092,bronze)]:
        rows.append([vert((s*(.018+w*u),y+.022*u,z-.04*u*u),c,torso(y)) for u in (0,.11,.85,1)])
    join_rows(rows,False,s<0)
    cap(s,[(.14,1.488,.1,peat),(.205,1.468,.116,moss),(.254,1.43,.124,sage),
           (.271,1.405,.121,peat),(.277,1.39,.116,rust)])
coat([(1.293,.247,.199,peat),(1.307,.246,.202,sage),(1.328,.245,.2,moss),
      (1.417,.238,.191,moss),(1.497,.226,.168,sage),(1.55,.194,.14,moss),
      (1.581,.139,.112,peat),(1.593,.123,.095,sage)],
     lambda i,a: ((.107*sin(a)+.017*cos(5*a))*max(0,1-i/5),.012*cos(7*a+.24*i)))
link(.082,1.443,.224,.022,.03,.006,bronze,sp)
boss((.082,1.402,.225),(.034,.035,.027),amber,sp)
boss((.082,1.371,.225),(.04,.009,.03),bronze,sp)
boss((.082,1.36,.225),(.009,.014,.009),tin,sp,6)
body('Sefer')
hat([(1.729,.102,.124,.047,peat),(1.727,.187,.194,.047,peat),
     (1.736,.192,.2,.047,sage),(1.751,.142,.158,.047,moss),
     (1.757,.12,.139,.047,hide),(1.78,.118,.137,.045,rust),
     (1.789,.118,.137,.043,peat),(1.838,.107,.117,.03,moss),
     (1.864,.084,.096,.026,sage),(1.85,.047,.054,.024,moss)],
    lambda i,a: (.011*max(i-6,0),(.033*cos(a)+.016*sin(3*a)-.024*sin(a))*max(0,1-i/6)),20)
link(-.082,1.781,.148,.026,.016,.005,amber,head,-.22)
end('Sefer','Sefer Çanı')


# Pul Kapısı. Three rows of staggered iron tongues and two square stepped sleeves.
coat([(1.092,.191,.158,hide),(1.127,.189,.155,iron),(1.224,.18,.155,coal),
      (1.356,.224,.172,iron),(1.458,.231,.17,coal),(1.528,.196,.137,steel),
      (1.559,.129,.108,hide)],lambda i,a: (0,0))
for i in range(3):
    for j in range(12):
        a = pi*(j+.5*(i%2))/6
        rows = []
        w = (.195,.231,.239)[i]
        d = (.172,.182,.183)[i]
        for y,r,k,c in [(0,.006,.49,coal),(.011,.014,.74,tin),(.045,.016,.98,steel),
                        (.101,.006,1,iron),(.136,-.013,.94,coal)]:
            row = []
            for u in (-1,-.81,0,.81,1):
                v = a+.26*u*k
                h = 1.121+i*.112+y+.023*abs(u)
                row.append(vert(((w+r)*sin(v),h,.026+(d+r)*cos(v)*(1+.29*sin(v)**2)),
                                c,torso(h),.71+.24*(1-abs(u))+.09*cos(j*3)))
            rows.append(row)
        join_rows(rows,False)
for s in (-1,1):
    cap(s,[(.137,1.481,.101,iron),(.202,1.466,.128,steel),(.244,1.446,.127,iron),
           (.252,1.433,.13,tin),(.259,1.432,.114,coal),(.274,1.41,.118,steel),
           (.299,1.378,.099,bronze),(.307,1.363,.092,coal)],.93)
    rib([(s*.158,1.516,.139),(s*.102,1.459,.203),(s*.038,1.398,.236)],.015,hide,sp)
link(0,1.381,.235,.038,.042,.009,bronze,sp)
body('Pul')
hat([(1.697,.105,.129,.047,coal),(1.709,.12,.145,.047,tin),
     (1.735,.117,.143,.046,iron),(1.743,.122,.147,.045,steel),
     (1.772,.117,.14,.042,iron),(1.837,.089,.109,.032,steel),
     (1.875,.044,.067,.018,iron),(1.891,.012,.02,.011,tin)],
    lambda i,a: (0,(.059*max(0,cos(a))**3-.046*max(0,-cos(a)))*max(0,1-i/5)),16)
for s in (-1,1):
    rows = []
    for x,y,z,c in [(.083,1.626,.136,coal),(.09,1.637,.138,bronze),(.109,1.676,.132,iron),
                    (.119,1.718,.115,steel),(.115,1.747,.098,iron)]:
        rows.append([vert((s*(x+dx),y,z+dz),c,head) for dx,dz in
                     [(-.022,-.158),(.005,-.112),(.016,-.057),(.004,0),(-.018,.019)]])
    join_rows(rows,False,s<0)
    boss((s*.121,1.71,.059),(.013,.021,.024),bronze,head,6)
rib([(0,1.668,.188),(0,1.752,.197),(0,1.831,.15),(0,1.893,.021),(0,1.842,-.074)],
    .012,steel,head,6)
end('Pul','Pul Kapısı')


# Dokuz Halka: interlocked bronze collar over a deeply pleated judicial vest.
coat([(1.007,.211,.175,night),(1.019,.217,.179,honey),(1.034,.214,.176,teal),
      (1.171,.192,.165,night),(1.194,.193,.164,bronze),(1.217,.185,.15,night),
      (1.331,.213,.17,teal),(1.447,.231,.174,night),(1.519,.214,.154,teal),
      (1.558,.17,.136,bronze),(1.579,.149,.124,night),(1.588,.134,.111,honey)],
     lambda i,a: (-.051*max(cos(a),0)**4 if i<3 or i>8 else 0,.01*cos(12*a)),36)
for s in (-1,1):
    for j in range(2):
        cap(s,[(.139+j*.032,1.49,.101,iron),(.192+j*.032,1.48,.135,teal),
               (.231+j*.041,1.448,.128,night),(.248+j*.041,1.431,.13,amber),
               (.261+j*.041,1.406,.117,honey)],1.18-j*.26)
    for j in range(3):
        rib([(s*(.021+j*.025),1.153,.204),(s*(.028+j*.034),1.266,.201),
             (s*(.038+j*.043),1.373,.213-.006*j),(s*(.069+j*.04),1.48,.192-.018*j)],
            .006,amber if j==0 else steel,torso)
    rib([(s*.17,1.502,-.102),(s*.11,1.405,-.148),(0,1.304,-.174)],.014,bronze,torso)
for j in range(-4,5):
    x = .045*j
    y = 1.375+.009*j*j
    z = .242-.0072*j*j
    link(x,y,z,.037,.026,.008,amber if j%2 else honey,sp,j*.26)
link(0,1.292,.225,.055,.061,.012,bronze,torso(1.292))
boss((0,1.293,.227),(.033,.043,.025),jade,torso(1.293))
body('Halka')
hat([(1.698,.108,.127,.044,night),(1.711,.121,.141,.045,teal),
     (1.738,.123,.145,.045,amber),(1.753,.12,.145,.045,night),
     (1.784,.116,.134,.043,teal),(1.832,.1,.12,.023,night),
     (1.87,.074,.083,-.006,teal),(1.876,.021,.029,-.039,night)],
    lambda i,a: (0,(.047*cos(a)-.038*sin(a)**2)*max(0,1-i/6)),16)
for s in (-1,1):
    rib([(s*.073,1.613,.129),(s*.111,1.672,.101),(s*.117,1.738,.065),
         (s*.084,1.803,-.039)],.016,bronze,head)
    link(s*.086,1.748,.151,.027,.028,.006,honey,head)
link(0,1.809,.18,.061,.069,.011,amber,head)
boss((0,1.813,.174),(.027,.041,.016),jade,head)
end('Halka','Dokuz Halka')


# Kemik Sırtı. A raised vertebral ridge with tapered fossil ribs and horned spaulders.
def tusk(s,path,wt):
    rings = []
    for x,y,z,r,c in path:
        rings.append([vert((s*x+r*sin(a),y,z+r*cos(a)),c,wt,.87+.17*cos(3*a))
                      for a in (j*pi/3 for j in range(6))])
    join_rows(rings)
    faces.append(tuple(rings[-1]))


coat([(1.09,.197,.16,coal),(1.12,.199,.163,bronze),(1.154,.185,.156,hide),
      (1.226,.184,.156,wine),(1.323,.219,.174,coal),(1.435,.232,.174,wine),
      (1.503,.21,.159,hide),(1.554,.172,.131,bone),(1.566,.123,.106,coal)],
     lambda i,a: (-.032*max(0,cos(a))**4 if i>5 else 0,.004*sin(8*a)))
for s in (-1,1):
    cap(s,[(.141,1.49,.097,coal),(.189,1.476,.124,wine),(.224,1.454,.145,hide),
           (.25,1.44,.153,bone),(.289,1.412,.14,bronze),(.302,1.38,.103,iron)],1.08)
    for j in range(3):
        x = .192+.045*j
        wt = blend(sp,'upperarm_l' if s>0 else 'upperarm_r',.31+.23*j)
        tusk(s,[(x,1.508-.03*j,.021,.042,bronze),(x,1.591-.038*j,.021,.04,bone),
                (x+.021,1.647-.044*j,.007,.026,snow),(x+.046,1.699-.053*j,-.035,.004,bone)],wt)
    for j in range(5):
        y = 1.166+.065*j
        z = .205+.022*sin(j*pi/5)
        rows = []
        for x,h,d,r in [(.012,0,z,.027),(.075,.021,z-.004,.039),(.135,.061,z-.035,.031),
                        (.174,.07,z-.072,.019),(.191,.054,z-.126,.004)]:
            rows.append([vert((s*x,y+h+r*t,d+r*v),col,torso(y+h+r*t))
                         for t,v,col in [(-1,0,hide),(-.69,.51,bronze),(.21,.69,bone),(.82,.43,snow),(1,0,hide)]])
        join_rows(rows,False,s<0)
        rib([(s*.015,y,-z+.054),(s*.105,y+.029,-z+.074),(s*.17,y+.054,-z+.126)],.011,bone,torso)
for j in range(5):
    y = 1.17+.068*j
    boss((0,y,.207+.021*sin(j*pi/5)),(.028,.041,.023),bronze,torso(y),6)
    boss((0,y,-.146-.021*sin(j*pi/5)),(.031,.041,.026),bone,torso(y),6)
body('Sirt')
hat([(1.709,.109,.136,.046,coal),(1.721,.126,.147,.044,bone),
     (1.737,.125,.15,.045,bronze),(1.764,.119,.143,.044,iron),
     (1.808,.115,.129,.035,hide),(1.849,.076,.105,.022,bone),
     (1.86,.013,.034,.009,bronze)],
    lambda i,a: (0,(.043*cos(a)-.027*sin(a)**2)*max(0,1-i/5)),16)
for s in (-1,1):
    tusk(s,[(.076,1.75,.029,.046,hide),(.109,1.792,.019,.049,bronze),
            (.152,1.822,.005,.043,bone),(.186,1.895,-.041,.031,snow),
            (.185,1.943,-.093,.019,bone),(.159,1.973,-.144,.003,snow)],head)
    tusk(s,[(.052,1.602,.146,.004,snow),(.091,1.644,.13,.02,bone),
            (.113,1.718,.09,.027,bronze),(.097,1.759,.088,.021,hide)],head)
    rib([(s*.11,1.733,.128),(s*.041,1.764,.191),(0,1.833,.143)],.013,bone,head)
rib([(0,1.737,.199),(0,1.838,.135),(0,1.881,.022),(0,1.824,-.091)],.021,bronze,head)
end('Sirt','Kemik Sırtı')
