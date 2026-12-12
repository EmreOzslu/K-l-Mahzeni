"""Ocak Sancağı · lacquered brigandine and cheek helm for Kül Mızrakçısı.
blender -b -t 2 --python-exit-code 1 -P tools/blender/ocak_sancagi.py [-- /tmp/ocaksancagi.glb]
Original geometry and vertex paint. Only the shipped CC0 Rahibe bind rig is read.
"""
from math import cos, sin, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, boss, finish, head, hip, jewel, join_rows, neck, pack, rib, shell, sp, vert

source = SOURCE.with_name('rahibe.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('ocaksancagi.glb')
char, gun, slate, iron, edge = 0x231f23, 0x31303a, 0x4c4e55, 0x7b7d80, 0xbdc3bb
wine, lake, red, cord, copper, gilt, amber = (
    0x391619, 0x671e1b, 0x972f23, 0x563328, 0xb26c36, 0xe0ae65, 0xff922e)


def trunk(y):
    if y < 1.06:
        return blend(hip,'spine_01',(y-.966)/.094)
    if y < 1.131:
        return blend('spine_01','spine_02',(y-1.06)/.071)
    if y < 1.239:
        return blend('spine_02',sp,(y-1.131)/.108)
    return blend(sp,neck,(y-1.43)*6)


# Short cuirass panels. Width, front and rear projection each follow their
# own arc; the armholes and the open rear skirt remain clear of the arms.
courses = [(1.033,.162,.165,-.093,cord),(1.091,.134,.15,-.078,char),
           (1.155,.116,.159,-.075,wine),(1.218,.112,.179,-.087,wine),
           (1.282,.127,.197,-.106,lake),(1.345,.139,.163,-.111,gun),
           (1.409,.154,.118,-.115,slate),(1.455,.101,.092,-.102,char)]


def surface(k, t, u, side, lift=0):
    (y,w,f,b,_),(h,m,g,d,_) = courses[k:k+2]
    mix = lambda a,b: a+(b-a)*t
    w = mix(w,m)
    z = mix(f,g)-.037*u**4 if side>0 else mix(b,d)+.043*u*u
    return u*w, mix(y,h)-.023*(1-u*u)*(k>=4), z+side*lift


for side in (1,-1):
    for k,(_,_,_,_,tone) in enumerate(courses[:-1]):
        # Raised rolled hems sit over the top of the preceding panel.
        rows = []
        for t,d,c in [(0,-.002,char),(.06,.006,copper if k in (0,4,6) else gun),
                      (.14,.008,gilt if k==4 else tone),(.30,.006,tone),(1.15,-.001,tone)]:
            line = []
            for j in range(-7,8):
                u = j/7
                p = surface(k,t,u,side,d)
                col = cord if abs(j)==7 else c
                line.append(vert(p,col,trunk(p[1]),.85+.09*cos(4*pi*u)+.12*cos(2*pi*u)))
            rows.append(line)
        join_rows(rows,False,side<0)
        if side==1 and k in (1,2,3,4):
            for u in (-.79,-.31,.31,.79):
                p = surface(k,.42,u,side,.008)
                boss(p,(.005,.005,.005),gilt,trunk(p[1]),5)

# Narrow belts cap the lower lames; no rigid panels on the moving skirt.
shell([(1.025,.177,.137,.039,char),(1.034,.176,.14,.039,copper),
       (1.064,.165,.132,.038,cord),(1.071,.163,.132,.039,gun)],
      lambda x,y,z,a,i: ((x,y,z),trunk(y)),20)
shell([(1.42,.127,.112,-.004,gun),(1.458,.098,.104,-.005,lake),
       (1.473,.098,.099,-.003,copper),(1.48,.101,.101,-.002,gilt)],
      lambda x,y,z,a,i: ((x,y-.023*max(0,cos(a)),z),trunk(y)),20)
jewel((0,1.327,.181),.03,.044,1,sp,amber)
jewel((0,1.05,.178),.031,.018,1,trunk(1.05),lake)
for s,arm in ((1,'l'),(-1,'r')):
    # Compact stepped shoulder lames. Blend at the hinge, not the elbow.
    for layer in (0,1):
        rows = []
        for t,c in [(0,gun),(.2,slate),(.71,iron),(.81,gun),(.91,copper),(1,gilt)]:
            row = []
            for j in range(-6,7):
                a = j*.291
                d = -.084+.169*t+.011*cos(3*a)-.033*layer
                r = .083+.012*layer+.009*sin(pi*t)+.004*cos(4*a)
                p = (s*(.159+.728*d+.685*r*cos(a)),1.384-.685*d+.728*r*cos(a),.021+r*sin(a))
                wt = blend('clavicle_'+arm,'upperarm_'+arm,(d+.113)/.19)
                row.append(vert(p,c,wt,.9+.12*cos(4*a)))
            rows.append(row)
        join_rows(rows,False,s<0)
    # Raised brass chevrons running beneath the gorget.
    rib([(s*.022,1.32,.188),(s*.068,1.342,.173),(s*.099,1.37,.141),
         (s*.125,1.417,.099),(s*.131,1.435,.06),(s*.128,1.453,.014),
         (s*.121,1.436,-.047),(s*.115,1.391,-.093)],.006,copper,sp,6)

# Forked unit colours. Offset from the central braid, stopping above the waist.
for s in (-1,1):
    rows = []
    for j in range(8):
        t = j/7
        row = []
        for i in range(8):
            u = i/7
            p = (s*(.03+.111*u-.019*t),1.427-(.21+.078*u)*t,
                 -.099-.056*sin(t*pi*.67)-.012*sin(pi*2*u)+.032*u)
            c = gilt if i==6 or j==6 else lake if i in (0,7) else red
            row.append(vert(p,c,sp,.89+.19*cos(pi*2*u)))
        rows.append(row)
    join_rows(rows,False,s<0)
    boss((s*.088,1.414,-.101),(.015,.015,.008),gilt,sp)
finish('OcakSancagi_armor')


# Open iron cap with a stepped brow and a low longitudinal comb.
shell([(1.631,.104,.138,.024,char),(1.639,.114,.148,.023,copper),
       (1.652,.115,.152,.023,gilt),(1.661,.113,.149,.022,gun),
       (1.687,.108,.139,.023,slate),(1.721,.088,.114,.03,iron),
       (1.742,.053,.081,.037,slate),(1.752,.003,.004,.038,gun)],
      lambda x,y,z,a,i: ((x,y-max(0,-cos(a))**2*(.079*max(0,1-i/6)),z),head),24)
for s in (-1,1):
    # Folded cheeks fan out at the temples, then taper clear of the chin.
    rows = []
    for y,x,z,width,col in [(1.505,.069,.106,.027,copper),(1.518,.079,.098,.043,gilt),
                            (1.555,.095,.079,.061,iron),(1.601,.106,.057,.069,slate),
                            (1.642,.106,.054,.074,gun),(1.662,.094,.055,.074,slate)]:
        rows.append([vert((s*(x+dx),y+dy,z+width*u),c,head)
                     for u,dx,dy,c in [(-1,-.019,.004,gun),(-.8,.001,0,slate),
                                      (-.38,.009,0,col),(.39,.009,0,col),
                                      (.8,-.01,.003,iron),(1,-.022,-.006,gilt)]])
    join_rows(rows,False,s<0)
    boss((s*.112,1.611,.048),(.011,.021,.021),copper,head)
    boss((s*.122,1.611,.048),(.007,.012,.012),amber,head)
# Ox-blood crest in a brass channel, sweeping back instead of growing taller.
rows = []
for y,z,w,h in [(1.659,.168,.017,.006),(1.702,.151,.022,.019),(1.737,.11,.023,.029),
                (1.75,.045,.022,.039),(1.747,-.025,.021,.038),(1.723,-.091,.018,.032),
                (1.689,-.137,.014,.024),(1.63,-.159,.007,.005)]:
    rows.append([vert((w*x,y+h*t,z),c,head) for x,t,c in
                 [(-1,-.53,gun),(-1,.18,copper),(-.8,.26,gilt),(-.62,.3,wine),
                  (-.54,.87,red),(0,1,lake),(.54,.87,red),(.62,.3,wine),
                  (.8,.26,gilt),(1,.18,copper),(1,-.53,gun)]])
join_rows(rows)
jewel((0,1.658,.174),.017,.027,1,head,amber)
finish('OcakSancagi_helm')
pack(dest,source,'Ocak Sancağı')
