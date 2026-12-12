"""Sarnıç Nöbeti · two original Zincir Bekçisi meshes, no texture imports.
blender -b -t 2 --python-exit-code 1 -P tools/blender/sarnic.py [-- /tmp/sarnic.glb]
The only source asset is the shipped MakeHuman CC0 Bekçi bind skeleton.
"""
from math import cos, sin, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import (SOURCE, V, blend, boss, faces, finish, head, hip, join_rows, pack, pos,
                  rib, shell, sp, torso, vert)

source = SOURCE.with_name('bekci.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('sarnic.glb')
iron, ash, rolled, night = 0x394145, 0x556161, 0x99a392, 0x101a21
copper, nick, strap, canvas, wet, salt = 0x9c5735, 0xd39d6a, 0x422a22, 0x246057, 0x182e32, 0x55b7a8


def forge(rings, wt, centre=0, tilt=0, bevel=.73, n=16):
    """Swaged rectangular cross-sections. Each horizontal strip follows its rib."""
    def shape(x,y,z,a,i):
        def flat(q):
            return (1 if q>=0 else -1)*abs(q)**bevel
        _, w, d, offset, _ = rings[i]
        h = y-tilt*sin(a)*min(1,w/rings[0][1])
        return (centre+w*flat(sin(a)),h,offset+d*flat(cos(a))),wt(h) if callable(wt) else wt
    shell(rings,shape,n)
    if rings[-1][1]<.015:
        faces.append(tuple(range(len(pos)-n,len(pos))))


def ring(p, axis, wt, rx=.039, ry=.024, tube=.008, turn=.0):
    """Forged oval link. Rotate alternate links around the chain tangent."""
    u=V(axis).normalized()
    v=u.cross(V((0,0,1))).normalized()
    v=v*cos(turn)+u.cross(v)*sin(turn)
    normal=u.cross(v)
    rows=[]
    for i in range(10):
        t=2*pi*i/10
        centre=V(p)+u*rx*cos(t)+v*ry*sin(t)
        radial=(u*ry*cos(t)+v*rx*sin(t)).normalized()
        rows.append([vert(centre+tube*(radial*cos(g)+normal*sin(g)),c,wt,.92+.16*cos(t))
                     for g,c in ((0,copper),(1.25,nick),(2.51,copper),(3.77,strap),(5.02,copper))])
    join_rows(rows+[rows[0]])


# Cistern gate: recessed iron bib and a thick, double-rolled collar.
forge([(.979,.211,.164,.023,iron),(1.055,.197,.168,.028,night),
       (1.141,.188,.166,.034,ash),(1.219,.209,.159,.027,iron),
       (1.254,.23,.177,.026,rolled),(1.267,.233,.181,.026,night),
       (1.395,.256,.173,.023,iron),(1.463,.26,.158,.021,ash),
       (1.522,.225,.146,.018,iron),(1.556,.164,.128,.023,night)],torso,n=24)
forge([(1.475,.199,.162,.023,iron),(1.494,.215,.185,.024,copper),
       (1.51,.214,.184,.024,nick),(1.527,.181,.152,.036,night),
       (1.543,.17,.149,.039,ash),(1.574,.16,.148,.039,iron),
       (1.583,.164,.151,.039,rolled),(1.594,.148,.137,.039,night)],sp,n=20)
for s in (-1,1):
    # Raised vertical doorway ribs, echoed on the rear plate.
    for j in range(3):
        x=.038+.046*j
        rib([(s*x,1.23,.185),(s*x,1.296,.208-.003*j),
             (s*x,1.403,.198-.004*j),(s*x,1.471,.176-.003*j)],
            .01,rolled if j==2 else ash,torso)
        rib([(s*x,1.205,-.127),(s*(x+.024),1.285,-.156),
             (s*(x+.042),1.44,-.143),(s*x,1.504,-.134)],.011,ash,torso)
    boss((s*.189,1.481,.172),(.037,.036,.024),copper,sp,8)
# Short linked yoke, not an animated physics chain or another mesh.
for j in range(-4,5):
    a=j/4
    ring((a*.191,1.365+.111*a*a,.243-.052*a*a),(1,1.16*a,-.544*a),
         sp,rx=.042,ry=.025,tube=.009,turn=.12 if j%2==0 else 1.34)
ring((0,1.326,.251),(0,1,0),sp,.033,.022,.008,1.37)
ring((0,1.272,.249),(0,1,0),sp,.042,.036,.011,.01)
# Alternating steel bands and raw hide above the cloth.
for j in range(3):
    h=.93+.093*j
    w=.234-.016*j
    forge([(h,w,.176,.025,night),(h+.012,w+.007,.184,.025,copper),
           (h+.024,w+.006,.183,.025,nick),(h+.047,w,.18,.023,strap),
           (h+.101,w-.007,.174,.023,iron)],torso,n=20)
for s in (-1,1):
    for j in range(3):
        boss((s*(.139+.017*j),1.157-.092*j,.185),(.012,.012,.01),copper,hip,5)
    # Split waxed-canvas apron and two side drapes. Short hems leave room to step.
    for front in (1,-1):
        rows=[]
        for j in range(9):
            t=j/8;row=[]
            for i in range(9):
                u=i/8
                x=s*(.012+.168*u+.03*t)
                z=front*(.219+.057*t-.053*u*u+.013*cos(13*u))+.017
                h=.969-t*(.299+.062*s-.044*u+.018*cos(u*12))
                col=wet if i in (0,8) or j==8 else salt if j==7 else canvas
                row.append(vert((x,h,z),col,hip,.74+.29*cos(13*u)))
            rows.append(row)
        join_rows(rows,False,s*front>0)
    arm='upperarm_l' if s>0 else 'upperarm_r'
    low='lowerarm_l' if s>0 else 'lowerarm_r'
    # Square masonry pauldrons. Only the heavy left cap carries gate teeth.
    for j in range(2):
        y=1.331+j*.079
        w=.122+.022*j
        forge([(y,w,.148,.02,night),(y+.016,w+.006,.155,.02,rolled),
               (y+.03,w+.002,.153,.02,iron),(y+.096,w-.013,.127,.02,ash),
               (y+.135,w-.062,.069,.018,night)],blend(sp,arm,.79-.27*j),
              s*(.326-.021*j),.051*s,.66)
    wt=blend(sp,arm,.31)
    forge([(1.476,.158,.174,.021,night),(1.496,.165,.177,.021,copper),
           (1.511,.163,.177,.021,nick),(1.528,.157,.168,.021,ash),
           (1.583,.142,.152,.021,iron),(1.599,.127,.14,.021,rolled),
           (1.61,.112,.126,.021,iron),(1.614,.008,.011,.021,night)],
          wt,s*.29,.039*s,.55)
    if s>0:
        for k in (-1,0,1):
            z=.018+.092*k
            forge([(1.563,.109,.039,z,iron),(1.599,.114,.037,z,copper),
                   (1.629,.106,.033,z,ash),(1.652,.093,.031,z,rolled),
                   (1.654,.006,.008,z,iron)],wt,.318,.018,.51,8)
    else:
        ring((-.308,1.526,.204),(0,1,0),wt,.069,.052,.014)
        boss((-.308,1.585,.185),(.024,.019,.028),copper,wt)
    # Dark articulated sleeves do not replace gloves or cover the hands.
    for start,end,joint in [((.221*s,1.486,.021),(.412*s,1.274,.026),arm),
                            ((.412*s,1.274,.026),(.546*s,1.144,.218),low)]:
        axis=V(end)-V(start)
        u=axis.cross(V((0,0,1))).normalized();v=u.cross(axis).normalized()
        rows=[]
        for t,r,c in [(.025,.085,strap),(.13,.095,copper),(.18,.095,rolled),(.22,.091,iron),
                      (.57,.076,ash),(.65,.076,strap),(.72,.077,copper),(.81,.068,night)]:
            rows.append([vert(V(start)+axis*t+r*(u*sin(g)+v*cos(g)),c,joint,.85+.16*cos(g*3))
                         for g in (j*pi/6 for j in range(12))])
        join_rows(rows)
finish('Sarnic_armor')

# Flat water-gate mask with a narrow eye band under a projecting stepped brow.
forge([(1.589,.111,.113,.04,night),(1.607,.129,.139,.038,copper),
       (1.618,.135,.148,.036,nick),(1.646,.138,.152,.037,iron),
       (1.71,.138,.151,.037,night),(1.721,.137,.153,.037,rolled),
       (1.727,.122,.142,.039,night),(1.759,.126,.14,.04,night),
       (1.766,.153,.179,.029,copper),(1.781,.151,.176,.029,nick),
       (1.81,.143,.161,.029,ash),(1.858,.133,.148,.026,iron),
       (1.877,.118,.13,.027,rolled),(1.897,.086,.112,.026,iron),
       (1.899,.006,.006,.026,iron)],head,bevel=.64,n=20)
for j in range(-3,4):
    x=j*.031; z=.196-.014*(j/3)**2
    rib([(x*.91,1.615,z-.006),(x,1.675,z),(x,1.716,z-.002)],
        .009,copper if not j%3 else ash,head,4)
for s in (-1,1):
    # Two oxidised enamel brows in the deep eye slot, no emissive material.
    rib([(s*.018,1.735,.185),(s*.07,1.745,.173),(s*.104,1.746,.143)],
        .006,salt,head,4)
    # Paired cast runners pass over the crown and catch light from above.
    rib([(s*.063,1.786,.197),(s*.074,1.857,.17),(s*.064,1.904,.106),
         (s*.064,1.905,-.054),(s*.081,1.858,-.104),(s*.07,1.775,-.13)],
        .014,copper,head,5)
    boss((s*.145,1.765,.034),(.016,.029,.031),copper,head,6)
finish('Sarnic_helm')
pack(dest,source,'Sarnıç Nöbeti')
