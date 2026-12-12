"""Kor İzi · raven-hide mantle and an open wolf-pelt hood for Gölge Avcısı.
blender -b -t 2 --python-exit-code 1 -P tools/blender/kor_izi.py [-- /tmp/korizi.glb]
Original sculpted panels and vertex paint. Only the shipped CC0 Avcı bind rig is read.
"""
from math import cos, sin, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import (SOURCE, V, blend, boss, faces, finish, head, hip, join_rows,
                  neck, pack, pos, rib, shell, sp, torso, vert)

source=SOURCE.with_name('avci.glb')
dest=Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('korizi.glb')
pearl, brass, cork, hide, bark = 0xd9d2af, 0xb88f55, 0x935f39, 0x543523, 0x2e211c
raven, pitch, moss, fern, lichen = 0x23363a, 0x111e24, 0x385745, 0x54725b, 0x8d9c72
wolf, smoke, frost, ember = 0x615d54, 0x414341, 0xaeab97, 0xc6642e


def vane(start,mid,tip,width,normal,joint,palette):
    """One folded tapered panel, shaped on a quadratic spine."""
    a,b,c=map(V,(start,mid,tip))
    n=V(normal).normalized()
    rows=[]
    for t,w in [(0,.31),(.27,.95),(.47,1),(.77,.69),(.94,.28),(1,.034)]:
        p=a*(1-t)**2+b*(2*t*(1-t))+c*t*t
        u=((b-a)*(1-t)+(c-b)*t).cross(n).normalized()
        row=[]
        for j,(x,k) in enumerate([(-1,0),(-.77,.11),(-.08,.34),(.22,.21),(1,0)]):
            q=p+width*w*(x*u+k*n)
            row.append(vert(q,palette[j],joint(q.y) if callable(joint) else joint,.82+.19*t))
        rows.append(row)
    join_rows(rows,False)


# Close, short leather jerkin. Bottom meets the belt, no skirt or leg skinning.
shell([(1.037,.195,.151,.024,bark),(1.061,.195,.155,.026,cork),
       (1.081,.188,.155,.028,hide),(1.159,.172,.14,.03,hide),
       (1.258,.188,.147,.029,bark),(1.351,.218,.155,.027,raven),
       (1.432,.23,.146,.025,hide),(1.492,.211,.129,.023,moss),
       (1.543,.168,.107,.018,pitch)],
      lambda x,y,z,a,i:((x,y,z+.012*max(0,cos(a))**5),torso(y)),28)
# Laced gussets with separate edge bands.
for s in (-1,1):
    rows=[]
    for x,y,z in [(.108,1.074,.16),(.11,1.16,.147),(.122,1.247,.155),
                  (.142,1.319,.163),(.161,1.404,.149),(.165,1.476,.117)]:
        rows.append([vert((s*(x+t*.04),y,z+.014-.025*t),c,torso(y))
                     for t,c in [(-1,brass),(-.85,bark),(-.64,cork),(.68,hide),(.88,bark),(1,cork)]])
    join_rows(rows,False,s<0)
    for k in range(5):
        y=1.123+k*.058
        x=.103+.011*k
        z=.164+.008*sin(k*.85)
        rib([(s*(x-.016),y-.013,z+.012),(s*(x+.019),y+.013,z-.001)],.0045,brass,torso,4)
    # Sculpted overlapping throat plumage; the panel edges form two swept wings.
    for k in range(4):
        y=1.218+k*.063
        vane((s*(.136+.012*k),y+.094,.148),(s*.11,y+.012,.222),(s*.015,y-.038,.212),
             .047,(0,0,1),torso,(pitch,raven,fern if k%2 else moss,raven,lichen))
# Two dark folded cowl layers curl down over the back, stopping at the waist.
for k in range(2):
    rows=[]
    for i in range(6):
        t=i/5;row=[]
        for j in range(21):
            u=(j-10)/10
            x=u*(.197+.027*t+.01*k)
            y=1.526-t*(.373-.154*abs(u)-.105*k+.026*cos(13*u))
            z=-.149-.059*t+.067*u*u-.023*k+.012*cos(14*u-k)
            row.append(vert((x,y,z),lichen if i==5 else raven if j in (0,20) else moss,
                            blend(sp,'spine_02',t*.74),.82+.31*cos(14*u)))
        rows.append(row)
    join_rows(rows,False)
# Broad nape fold sweeps into the two shoulder leaves.
shell([(1.441,.196,.153,.024,pitch),(1.467,.211,.16,.022,moss),
       (1.498,.21,.157,.019,fern),(1.51,.199,.154,.019,lichen),
       (1.535,.164,.131,.021,moss),(1.564,.125,.112,.027,pitch)],
      lambda x,y,z,a,i:((x,y-.024*cos(a*2)+.017*sin(a),z),sp),28)
for s in (-1,1):
    arm='upperarm_l' if s>0 else 'upperarm_r'
    w=.109 if s>0 else .126
    shell([(1.377,w,.12,.021,bark),(1.396,w+.003,.127,.021,cork),
           (1.421,w,.124,.021,raven),(1.497,w-.004,.116,.023,moss),
           (1.547,w-.033,.091,.024,raven),(1.57,.017,.019,.024,fern)],
          lambda x,y,z,a,i:((x+s*.265,y-.033*x*s/w,z),blend(sp,arm,.51)),16)
    faces.append(tuple(range(len(pos)-16,len(pos))))
    # Hand-cut leather vanes fan down one shoulder, shorter on the drawing side.
    for j in range(2):
        wt=blend(sp,arm,.63-.24*j)
        for k in range(6):
            u=k/5
            g=-1.27+2.74*u
            a=(s*(.177+.041*cos(g)),1.527+.019*j,.02+.079*sin(g))
            b=(s*(.3+(.101+.028*j)*cos(g)),1.557+.048*j,.019+(.175+.016*j)*sin(g))
            c=(s*(.287+(.135+.019*j)*cos(g)),1.32+.084*j+.035*cos(4*g)+(.064 if s>0 else 0),
               -.008+(.151+.021*j)*sin(g))
            vane(a,b,c,.053,(s*cos(g),.38,sin(g)),wt,
                 (pitch,raven,fern if j else smoke,moss if j else raven,lichen if j else wolf))
# Small bone clasp set into the folded chest lames.
for s in (-1,1):
    rib([(s*.088,1.457,.184),(s*.051,1.427,.214),(0,1.41,.227)],.008,brass,sp)
    vane((0,1.421,.232),(s*.034,1.406,.24),(s*.053,1.365,.232),
         .013,(0,0,1),sp,(bark,cork,pearl,brass,cork))
boss((0,1.407,.239),(.018,.024,.013),ember,sp)
# A short field pouch, slung flat over the back folds.
shell([(1.082,.053,.024,-.205,bark),(1.1,.067,.032,-.208,cork),
       (1.299,.068,.039,-.218,hide),(1.321,.074,.04,-.216,brass),
       (1.354,.067,.038,-.213,hide),(1.358,.006,.004,-.214,bark)],
      lambda x,y,z,a,i:((x+.047-.34*(y-1.2),y,z),torso(y)),12)
faces.append(tuple(range(len(pos)-12,len(pos))))
finish('KorIzi_armor')

# Cutaway pelt hood. Build the edge around the actual face, leaving the eyes
# and the mouth unobstructed. Crown arcs close over the forehead, not through it.
def hood_wt(y):
    return blend(neck,head,(y-1.525)/.108)

arcs=[]
for y,width,depth,centre,gap,c in [
    (1.536,.143,.134,.037,.27,raven),(1.566,.155,.153,.037,.37,moss),
    (1.603,.138,.149,.039,.51,raven),(1.666,.125,.151,.038,.62,moss),
    (1.723,.123,.148,.037,.65,fern),(1.761,.13,.159,.033,.47,moss),
    (1.795,.132,.17,.025,.22,raven),(1.832,.121,.159,.017,.11,moss),
    (1.878,.097,.119,-.002,.055,fern),(1.898,.058,.073,-.03,.04,moss),
    (1.903,.008,.011,-.054,.02,raven)]:
    row=[]
    for j in range(29):
        a=gap+(2*pi-2*gap)*j/28
        p=(width*sin(a),y-.012*cos(3*a),centre+depth*cos(a)-.021*max(0,-cos(a)))
        row.append(vert(p,c,hood_wt(y),.8+.22*cos(8*a)))
    arcs.append(row)
join_rows(arcs,False)
for lo,hi in zip(arcs[6:],arcs[7:]):
    faces.append((lo[-1],lo[0],hi[0],hi[-1]))
faces.append(tuple(arcs[-1]))
# A raised double seam follows the hood opening. Short fur tufts make a broken outline.
fur=(smoke,wolf,frost,wolf,smoke)
for s in (-1,1):
    path=[(s*x,y,z) for x,y,z in [(.042,1.531,.167),(.059,1.563,.191),(.074,1.61,.175),
          (.082,1.672,.168),(.081,1.728,.166),(.062,1.759,.186),(.024,1.784,.207),(0,1.774,.211)]]
    rib(path,.014,wolf,hood_wt,7)
    rib([(x,y,z+.011) for x,y,z in path],.005,lichen,hood_wt,5)
    for i in range(6):
        t=i/5
        vane((s*(.086-.032*t),1.68+.091*t,.16+.019*t),
             (s*(.113-.032*t),1.66+.093*t,.158+.025*t),
             (s*(.109-.025*t),1.61+.107*t,.141+.03*t),
             .017,(s*.4,0,1),hood_wt,fur)
    for i in range(5):
        t=i/4
        vane((s*(.02+.08*t),1.789-.024*t,.197-.032*t),
             (s*(.05+.076*t),1.835-.029*t,.184-.039*t),
             (s*(.081+.053*t),1.847-.045*t,.121-.04*t),
             .021,(s*.3,.5,1),head,fur)
    # Worn-in ridge laid back against the crown; no ears or horns.
    rib([(s*.017,1.788,.205),(s*.049,1.852,.161),(s*.057,1.893,.071),
         (s*.044,1.91,-.04),(s*.052,1.871,-.109),(s*.068,1.818,-.14)],
        .012,lichen,head,6)
    boss((s*.091,1.604,.149),(.014,.017,.012),brass,hood_wt(1.604))
# Under-chin wrap sits below the mouth and conforms to the separate neck joint.
shell([(1.522,.14,.123,.03,raven),(1.544,.157,.14,.028,moss),
       (1.564,.151,.142,.032,fern),(1.579,.129,.138,.031,raven),
       (1.59,.108,.124,.036,moss)],
      lambda x,y,z,a,i:((x,y-.018*max(0,cos(a))+.005*sin(a*4),z),hood_wt(y)),24)
finish('KorIzi_helm')
pack(dest,source,'Kor İzi')
