"""İs Perdesi · original shadow-hide harness and mask for Demir Arbaletçi.
blender -b -t 2 --python-exit-code 1 -P tools/blender/is_perdesi.py [-- /tmp/isperdesi.glb]
New surfaces/vertex paint, only the existing CC0 arbalet bind skeleton is read.
"""
from math import cos, sin, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import (SOURCE, V, blend, boss, faces, finish, head, hip, join_rows,
                  pack, pos, rib, shell, sp, torso, vert)

source = SOURCE.with_name('arbalet.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('isperdesi.glb')
iron, smoke, ash, dark = 0x3d4149, 0x585666, 0x938e86, 0x14151e
hide, cord, tan, seam = 0x57312a, 0x331e21, 0x945338, 0xbf8657
ochre, brass, amber, linen = 0xae6126, 0xd3a15a, 0xffbf4a, 0xecd4a5


def panel(path,width,colors,joint,back=False):
    """A turned leather strap with separate raised welts."""
    rows=[]
    for i,p in enumerate(path):
        d=V(path[min(len(path)-1,i+1)])-V(path[max(i-1,0)])
        side=V((-d.y,d.x,0)).normalized()
        row=[]
        for d,c,k in zip((-1,-.78,-.53,.6,.82,1),colors,(0,.006,.004,.004,.006,0)):
            v=V(p)+side*width*d
            v.z+=-k if back else k
            row.append(vert(v,c,joint(v.y) if callable(joint) else joint))
        rows.append(row)
    join_rows(rows,False,not back)


def crescent(x,y,z,side,size,wt):
    """Raised, offset bronze eclipse; the dark centre is another inset ring."""
    rows=[]
    for r,h,c in [(1,0,cord),(.94,.012,brass),(.84,.016,ochre),(.72,.015,brass),
                       (.62,.018,linen),(.55,.019,dark),(.08,.027,iron)]:
        u=(1-r)*.34
        rows.append([vert((x+size*(cos(g)*r+u),y+size*(sin(g)*r+u*.53),z+side*h),
                          c,wt,.86+.23*cos(g-.4)) for g in (j*pi/8 for j in range(16))])
    join_rows(rows,reverse=side<0)
    faces.append(tuple(rows[-1]) if side>0 else tuple(reversed(rows[-1])))


# Flexible brigandine, light on the shoulders and clear of both glove slots.
shell([(.977,.202,.157,.022,cord),(1.105,.19,.16,.032,hide),
       (1.18,.179,.146,.034,iron),(1.286,.202,.153,.033,hide),
       (1.383,.233,.155,.026,cord),(1.452,.237,.145,.024,hide),
       (1.513,.205,.136,.018,iron),(1.564,.134,.098,.025,dark)],
      lambda x,y,z,a,i:((x,y,z),torso(y)),28)
# Four diagonal, interrupted lames, sloping across the reverse as well.
for k in range(4):
    y=1.113+k*.077
    width=(.199,.204,.221,.238)[k]
    rows=[]
    for h,flare,c in [(0,.0,cord),(.008,.008,seam),(.019,.011,tan),
                      (.032,.008,hide),(.096,-.004,iron),(.105,-.01,cord)]:
        row=[]
        for j in range(28):
            g=j*pi/14
            x=(width+flare)*sin(g)
            z=.028+(.168+flare)*cos(g)
            v=y+h+.059*sin(g)-.012*cos(3*g)
            row.append(vert((x,v,z),c,torso(v),.82+.08*cos(j*5)+.16*cos(g*4)))
        rows.append(row)
    join_rows(rows)
    for s in (-1,1):
        boss((s*.125,y+.029+s*.034,.17+.005*k),(.01,.01,.012),brass,torso(y+.04),6)
# Off-centre clipped cross-belt. Distinct small eclipse on the back for iso view.
stripes=[seam,cord,tan,hide,cord,seam]
panel([(.178,1.515,.119),(.15,1.476,.167),(.094,1.397,.212),(.024,1.313,.222),
       (-.042,1.23,.219),(-.113,1.149,.187),(-.162,1.092,.142)],.04,stripes,torso)
panel([(.18,1.512,-.087),(.128,1.431,-.141),(.067,1.34,-.166),
       (-.019,1.248,-.174),(-.137,1.108,-.118)],.042,stripes,torso,True)
crescent(.095,1.404,.221,1,.06,sp)
crescent(.078,1.392,-.166,-1,.061,sp)
# Folded scarf and two narrow ochre tails tucked through the shoulder clasp.
for i in range(2):
    h=1.464+.048*i
    w=.202-.027*i
    shell([(h,w-.012,.157,.021,cord),(h+.016,w,.164,.023,ochre),
           (h+.042,w-.006,.158,.027,tan),(h+.063,w-.037,.133,.03,cord),
           (h+.074,w-.052,.121,.033,smoke)],
          lambda x,y,z,a,k:((x,y-.028*cos(a*2+i)+.018*sin(a),z),sp),24)
for j in range(2):
    rows=[]
    for i in range(8):
        t=i/7;row=[]
        for k in range(6):
            u=k/5
            p=(-.12+.032*j+.082*u-.127*t-.027*sin(t*pi),
               1.534-(.413+.126*j)*t+.04*(u-.5)*t,
               -.174-.089*t-.042*j+.011*cos(u*7+t*3))
            row.append(vert(p,ochre if 0<k<5 else brass,blend(sp,'spine_02',t*.76),.8+.19*cos(u*7+t)))
        rows.append(row)
    join_rows(rows,False)
# Slim hip tassets; the centre and belt remain open for the base equipment.
for s in (-1,1):
    for back in (0,1):
        rows=[]
        for j in range(8):
            t=j/7;row=[]
            for k in range(10):
                u=k/9
                a=.26+1.26*u
                x=s*(.211+.068*t)*sin(a)
                y=1.064-t*(.365+.032*s-.09*u+.07*sin(u*pi))
                z=.022+(1 if not back else -1)*(.188+.077*t)*cos(a)
                c=(cord,seam,hide,tan,hide,cord,hide,hide,ochre,cord)[k] if j!=7 else seam
                row.append(vert((x,y,z),c,hip,.87+.1*cos(u*11)))
            rows.append(row)
        join_rows(rows,False,(s>0)!=bool(back))
    # Upper sleeves end before the elbow; two sloping, low-profile iron shells.
    limb='upperarm_l' if s>0 else 'upperarm_r'
    start=V((s*.2098,1.4753,.0213));axis=V((s*.3923,1.2681,.024))-start
    u=axis.cross(V((0,0,1))).normalized();v=u.cross(axis).normalized()
    rings=[]
    for t,r,c in [(.02,.084,iron),(.18,.097,dark),(.33,.099,smoke),(.51,.091,hide),
                  (.59,.086,seam),(.66,.083,cord),(.8,.077,iron)]:
        rings.append([vert(start+axis*t+r*(u*sin(a)+v*cos(a)),c,limb,.85+.13*cos(6*a))
                      for a in (j*pi/7 for j in range(14))])
    join_rows(rings)
    for j in range(2):
        h=1.361+j*.07
        w=.11+.017*j
        def shoulder(x,y,z,a,i):
            x0=s*(.308-.028*j)
            return (x0+x,y-.037*s*x/w-.012*cos(a)*min(1,abs(x/w)),z),blend(sp,limb,.76-.34*j)
        shell([(h,w,.128,.02,cord),(h+.011,w+.005,.136,.02,brass),
               (h+.022,w,.131,.019,iron),(h+.077,w-.014,.11,.02,iron),
               (h+.119,w-.039,.073,.024,smoke),(h+.134,.041,.048,.026,ash),
               (h+.138,.008,.008,.03,iron)],shoulder,16)
        faces.append(tuple(range(len(pos)-16,len(pos))))
    for i in range(2):
        x=.275+.042*i
        boss((s*x,1.47-.012*i,.149),(.009,.009,.009),brass,blend(sp,limb,.42),6)
finish('IsPerdesi_armor')

# Low swept iron mask. The angular nose crease projects ahead of the face,
# while the rear brim flares down behind the ear rather than over the shoulder.
def mask(x,y,z,a,i):
    f=max(0,cos(a))
    sweep=max(0,-cos(a))
    return (x,y-.028*f**5*(i<7)-.064*sweep**2*(i in (7,8,9)),
            z+.024*f**9-.054*sweep**4*(i in (7,8,9))),head
shell([(1.575,.103,.11,.048,cord),(1.594,.116,.13,.05,hide),
       (1.64,.124,.146,.044,tan),(1.666,.129,.154,.04,cord),
       (1.69,.131,.15,.039,iron),(1.714,.13,.15,.038,ash),
       (1.719,.122,.139,.041,dark),(1.746,.123,.143,.04,dark),
       (1.759,.143,.163,.034,brass),(1.769,.147,.171,.032,iron),
       (1.785,.138,.147,.035,smoke),(1.85,.111,.12,.031,iron),
       (1.88,.059,.092,.022,smoke),(1.892,.005,.009,.025,iron)],mask,16)
faces.append(tuple(range(len(pos)-16,len(pos))))
for s in (-1,1):
    rib([(s*.016,1.715,.207),(s*.054,1.728,.193),(s*.091,1.739,.156)],
        .006,amber,head,4)
    rib([(s*.028,1.773,.219),(s*.062,1.841,.158),(s*.041,1.886,.07),
         (s*.039,1.882,-.046),(s*.082,1.802,-.096)],.008,ash,head,4)
    boss((s*.135,1.752,.034),(.014,.023,.022),brass,head,6)
rib([(0,1.635,.209),(0,1.682,.218),(0,1.721,.222),(0,1.772,.23)],.011,brass,head,5)
finish('IsPerdesi_helm')
pack(dest,source,'İs Perdesi')
