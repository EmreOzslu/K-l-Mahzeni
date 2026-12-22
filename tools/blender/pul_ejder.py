"""Two original Knight suits: the salt ward and the bone tide.
blender -b -t 2 --python-exit-code 1 -P tools/blender/pul_ejder.py [-- /tmp/preview_dir]
Only the CC0 bind skeleton is read from the shipped hero. All forms and vertex
pigments below are authored here; there are no texture or external asset inputs.
"""
from math import cos, sin, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import (SOURCE, V, blend, boss, coal, faces, finish, head, hip, join_rows,
                  pack, rib, shell, sp, torso, vert)

dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else SOURCE.parent
steel, slate, edge, hide, stitch, tar = 0x737c82, 0x3e4a53, 0xa6a697, 0x583626, 0xa97846, 0x2a2120
bone, ivory, fossil, sea, deep, jade = 0xc6b391, 0xede3c7, 0x927252, 0x355761, 0x192633, 0x5e8a89


def brow(x, y, z, a, i):
    return (x, y, z), head


def limb(s, joint, a, b, rows, count=12):
    """Short articulated plates, wrapping a single rest-space arm segment."""
    start, end = V((a[0]*s, *a[1:])), V((b[0]*s, *b[1:]))
    d = end-start
    u = d.cross(V((0, 0, 1))).normalized()
    v = u.cross(d).normalized()
    strips = []
    for t, r, c in rows:
        strips.append([vert(start+t*d+r*(u*sin(g)+v*cos(g)), c, joint, .88+.15*cos(4*g))
                       for g in (i*2*pi/count for i in range(count))])
    join_rows(strips)


def tooth(path, joint, colors, sections=6):
    """Tapered raised ridge, with a lit bevel and shadowed underside."""
    rings = []
    for i, (x, y, z, r) in enumerate(path):
        d = (V(path[min(i+1, len(path)-1)][:3])-V(path[max(0, i-1)][:3])).normalized()
        u = d.cross(V((0, 0, 1)) if abs(d.z)<.88 else V((0, 1, 0))).normalized()
        v = d.cross(u)
        wt = joint(y) if callable(joint) else joint
        rings.append([vert(V((x,y,z))+r*(u*cos(g)+v*sin(g)), colors[i], wt, .86+.24*cos(g))
                      for g in (j*2*pi/sections for j in range(sections))])
    join_rows(rings)
    faces.append(tuple(rings[-1]))


# Salt ward. Overlapping, staggered fish-scale rows stitched to a leather coat.
shell([(.919,.211,.154,.023,tar),(.948,.214,.158,.023,stitch),
       (1.025,.209,.157,.023,hide),(1.118,.189,.160,.028,hide),
       (1.203,.188,.148,.023,tar),(1.344,.223,.162,.021,hide),
       (1.436,.252,.155,.022,hide),(1.51,.229,.142,.016,slate),
       (1.565,.146,.112,.023,tar)],lambda x,y,z,a,i:((x,y,z),torso(y)),28)
for level, (y,w,d) in enumerate([(1.107,.212,.180),(1.184,.216,.176),(1.261,.231,.177),
                                 (1.338,.254,.182),(1.415,.264,.18)]):
    for i in range(18):
        a = (i+.5*(level%2))*pi/9
        c = (steel,slate,steel,steel)[(i+2*level)%4]
        rows = []
        for ht, extent, lift, pigment in [(-.014,.61,.004,tar),(0,.94,.017,edge),(.014,1,.017,c),
                                          (.074,1,.007,c),(.095,.91,-.006,slate)]:
            row=[]
            for t in (-1,0,1):
                g=a+t*extent*.17
                h=y+ht-.015*(t==0)+.004*cos(a*4)
                row.append(vert(((w+lift)*sin(g),h,.023+(d+lift)*cos(g)),
                                pigment,torso(h),.77+.25*(t==0)+.08*cos(i*3)))
            rows.append(row)
        join_rows(rows,False)
# Harness over the scales; a single brass clasp instead of a heroic breast crest.
for side in (-1,1):
    panels=[]
    for x,y,z in [(-.185,1.517,.155),(-.122,1.424,.214),(-.043,1.309,.235),
                  (.041,1.216,.233),(.119,1.108,.201),(.157,1.037,.168)]:
        panels.append([vert((x+t*.023,y+t*.013,z*side if side>0 else -z+.042),
                            stitch if abs(t)==1 else hide,torso(y),.86+.1*t)
                       for t in (-1,-.72,.72,1)])
    join_rows(panels,False,side>0)
for s in (-1,1):
    rib([(-.072+s*.025,1.353+s*.013,.242),(-.029+s*.025,1.298+s*.013,.247)],.005,stitch,torso)
    rib([(-.052-.022*s,1.325+.028*s,.246),(-.011-.022*s,1.35+.028*s,.246)],.005,stitch,torso)
shell([(1.028,.213,.181,.022,tar),(1.04,.215,.185,.022,stitch),
       (1.047,.217,.186,.022,hide),(1.101,.211,.183,.022,hide),
       (1.109,.207,.179,.022,tar)],lambda x,y,z,a,i:((x,y,z),hip),24)
for s in (-1,1):
    arm='upperarm_l' if s>0 else 'upperarm_r'
    fore='lowerarm_l' if s>0 else 'lowerarm_r'
    limb(s,arm,(.221,1.486,.021),(.412,1.274,.026),
         [(0,.085,tar),(.15,.101,hide),(.7,.092,slate),(.79,.09,stitch),(.87,.082,tar)])
    limb(s,fore,(.412,1.274,.026),(.546,1.144,.218),
         [(.06,.083,tar),(.19,.087,hide),(.23,.089,stitch),(.27,.088,hide),
          (.68,.07,hide),(.74,.071,stitch),(.84,.063,tar)])
    for i in range(2):
        h=1.383+i*.075; radius=.122+.013*i
        shell([(h,radius,.135,.021,tar),(h+.011,radius+.003,.142,.021,edge),
               (h+.024,radius,.137,.021,slate),(h+.087,radius-.022,.111,.02,steel),
               (h+.115,radius-.085,.041,.02,slate),(h+.12,.007,.007,.02,hide)],
              lambda x,y,z,a,k:((x+s*(.295-.027*i),y-.038*s*sin(a),z),blend(sp,arm,.66-.27*i)),16)
    for j in range(3):
        boss((s*(.157-.017*j),1.437+.037*j,.18-.018*j),(.009,.009,.008),stitch,sp,5)
shell([(1.491,.203,.161,.024,tar),(1.52,.19,.158,.024,hide),
       (1.538,.174,.148,.026,stitch),(1.548,.17,.141,.026,hide),
       (1.588,.132,.129,.031,tar)],lambda x,y,z,a,i:((x,y,z),sp),24)
finish('Pul_armor')

# Low, rolled steel brim; padded coif, folded cheek pieces and a short nasal.
shell([(1.568,.111,.111,.043,tar),(1.588,.12,.128,.044,hide),
       (1.67,.122,.145,.043,tar),(1.683,.126,.152,.042,slate),
       (1.693,.124,.154,.042,edge),(1.697,.122,.151,.042,0x101319),
       (1.753,.115,.144,.042,0x101319)],brow,24)
shell([(1.728,.145,.166,.029,tar),(1.729,.179,.2,.024,slate),
       (1.74,.182,.203,.024,edge),(1.751,.175,.196,.026,steel),
       (1.775,.136,.151,.027,slate),(1.794,.133,.149,.026,steel),
       (1.841,.111,.128,.028,steel),(1.877,.06,.071,.033,slate),
       (1.887,.004,.01,.032,edge)],
      lambda x,y,z,a,i:((x,y-(.045 if i<5 else .017)*max(0,-cos(a)),z),head),24)
rib([(0,1.762,.211),(0,1.808,.177),(0,1.855,.133),(0,1.887,.045),
     (0,1.873,-.034),(0,1.814,-.114),(0,1.735,-.159)],.009,slate,head)
tooth([(0,1.759,.221,.019),(0,1.731,.224,.015),(0,1.679,.209,.012),
       (0,1.66,.205,.009)],head,[edge,steel,slate,steel],5)
for s in (-1,1):
    rows=[]
    for h,w,c in [(1.584,.132,tar),(1.599,.139,edge),(1.612,.14,slate),
                  (1.691,.144,steel),(1.74,.137,slate)]:
        rows.append([vert((s*w*sin(g),h+.024*(g<.9),.043+.171*cos(g)),c,head,k)
                     for g,k in ((.69,.78),(.96,1.06),(1.29,.85),(1.63,.79),(2.01,.68),(2.31,.61))])
    join_rows(rows,False,s<0)
    boss((.137*s,1.678,.09),(.011,.014,.015),stitch,head,6)
finish('Pul_helm')
pack(dest/'pul.glb')

# Bone tide. A carapace of angled plates and an off-centre fossil mantle.
def flank(x,y,z,a,i):
    keel=max(0,cos(a))**8
    return (x,y-.04*keel,z+.025*keel),torso(y)

shell([(.941,.235,.178,.026,deep),(1.098,.192,.166,.029,deep),
       (1.216,.201,.164,.024,deep),(1.37,.248,.171,.024,sea),
       (1.473,.259,.163,.015,deep),(1.533,.221,.151,.023,sea),
       (1.584,.144,.133,.029,deep)],flank,32)
shell([(1.498,.18,.149,.029,deep),(1.54,.168,.147,.033,sea),
       (1.558,.151,.145,.038,deep),(1.572,.146,.153,.038,jade),
       (1.584,.139,.149,.038,sea),(1.605,.131,.139,.038,deep)],
      lambda x,y,z,a,k:((x,y,z),sp),24)
# Deep rear scallops with weathered lighter rims; the front is a rib cage.
for j in range(5):
    h=.933+.067*j
    w=.249-.017*min(j,3)
    d=.185-.006*j
    rows=[]
    for k,delta,c in [(0,0,deep),(.14,.006,jade),(.25,.008,sea),(.85,-.005,deep),(1,-.013,sea)]:
        row=[]
        for i in range(40):
            g=i*pi/20
            y=h+.095*k-.051*(i%4==0)*(1-k)-.031*cos(g)
            row.append(vert(((w+delta)*sin(g),y,.024+(d+delta+.025)*cos(g)),c,
                            torso(y),.67+.3*(i%4==2)+.1*cos(i*7)))
        rows.append(row)
    join_rows(rows)
for s in (-1,1):
    for j in range(4):
        h=1.151+j*.079; x=.173+.021*j
        tooth([(s*x,h+.14,.092,.017),(s*x*.94,h+.059,.148,.036),
               (s*x*.68,h+.017,.199,.031),(s*x*.39,h,.237,.021),
               (s*.012,h-.042,.244,.003)],torso,[deep,fossil,bone,bone,ivory])
    # Fluted collar turns backward rather than repeating the crown's geometry.
    tooth([(s*.017,1.43,.233,.014),(s*.129,1.515,.175,.041),
           (s*.185,1.543,.084,.049),(s*.2,1.59,-.048,.05),
           (s*.144,1.67,-.166,.022),(s*.09,1.697,-.2,.004)],sp,
          [ivory,bone,fossil,sea,jade,deep])
for i in range(6):
    h=1.156+i*.058
    tooth([(0,h+.033,.221,.018),(0,h+.005,.247,.025),(0,h-.032,.257,.003)],
          torso,[deep,sea,jade],5)
# Two salt-bleached pennants at the back, with staggered, notched hems.
for s in (-1,1):
    rows=[]
    for j in range(11):
        v=j/10
        row=[]
        for i in range(11):
            u=i/10
            w=.214+.116*v
            y=1.507-v*(.901+.09*s-.182*u+.041*cos(7*u)-.076*(i==1))
            row.append(vert((s*(u*w+.034*v+.02),y,-.225-.145*v-.027*cos(13*u+v)+.049*u*u),
                            fossil if i in (0,10) or j==10 else jade if i in (1,9) else sea,
                            blend(sp,hip,v*1.32),.7+.34*cos(13*u+v)))
        rows.append(row)
    join_rows(rows,False,s<0)
    for k in range(3):
        x=.135-.033*k
        tooth([(s*x,1.453-.097*k,-.234,.023),(s*.057,1.395-.086*k,-.276,.027),
               (s*.004,1.307-.084*k,-.302,.004)],sp,[fossil,bone,ivory])
# Lamellar sleeves. One heavy left shoulder; the other is articulated and low.
for s in (-1,1):
    arm='upperarm_l' if s>0 else 'upperarm_r'
    fore='lowerarm_l' if s>0 else 'lowerarm_r'
    limb(s,arm,(.221,1.486,.021),(.412,1.274,.026),
         [(0,.084,deep),(.19,.104,sea),(.27,.106,jade),(.35,.101,deep),(.75,.095,sea),
          (.86,.097,fossil),(.91,.083,deep)])
    limb(s,fore,(.412,1.274,.026),(.546,1.144,.218),
         [(.075,.089,deep),(.16,.094,fossil),(.25,.094,bone),(.33,.093,deep),
          (.61,.079,sea),(.75,.077,jade),(.81,.071,deep),(.89,.061,fossil)])
    for j in range(2):
        t=.027*j
        tooth([(s*(.435+t),1.302-t,.053,.019),(s*(.503+t),1.244-t,.139,.021),
               (s*(.548+t),1.193-t,.214,.003)],fore,[fossil,bone,ivory])
    for j in range(3):
        y=1.343+.065*j
        W=.122+.019*j+(.016 if s>0 else 0)
        H=.18 if s>0 else .119
        shell([(y,W,.153,.021,deep),(y+.015,W+.007,.156,.021,jade),
               (y+.033,W,.151,.02,sea),(y+H*.66,W*.84,.132,.02,deep),
               (y+H*.9,W*.51,.078,.02,sea),(y+H,.009,.008,.02,jade)],
              lambda x,h,z,a,k:((x+s*(.338-.022*j),h-.047*s*sin(a)-.012*cos(3*a),z),
                                 blend(sp,arm,.76-.224*j)),20)
    # Eroded ribs form a sweep over the pauldron. The longer left prongs
    # point outward, keeping the head silhouette clear during shoulder rolls.
    joint=blend(sp,arm,.312)
    for j in range(3):
        z=.121-.108*j
        m=1-abs(1-j)*.23
        y=1.56+(1 if s>0 else .31)*.07
        path=[(.19,y-.036,z,.023),(.271,y+.031*m,z-.014,.039),
              (.372,y+.019*m,z-.033,.034),(.449,y-.037,z-.04,.026)]
        if s>0:
            path.extend([(.489+.025*m,y+.01*m,z-.093,.015),(.516+.044*m,y+.142*m,z-.171,.003)])
        else:
            path.extend([(.454,y-.078,z-.025,.014),(.419,y-.137,z+.002,.004)])
        tooth([(s*x,h,p,w) for x,h,p,w in path],joint,[deep,fossil,bone,bone,ivory,ivory],7)
finish('Ejder_armor')

# Low dragon skull with a pointed muzzle; the crest travels fore to aft.
def muzzle(x,y,z,a,i):
    keel=max(0,cos(a))**7
    return (x,y-.022*keel,z+.054*keel),head

shell([(1.588,.096,.121,.04,deep),(1.63,.125,.13,.038,sea),
       (1.696,.142,.145,.035,sea),(1.708,.126,.142,.035,deep),
       (1.747,.126,.137,.035,coal),(1.765,.15,.157,.028,fossil),
       (1.79,.15,.161,.022,sea),(1.863,.131,.143,.012,deep),
       (1.91,.073,.108,.006,sea),(1.927,.008,.017,-.008,jade)],muzzle,28)
for s in (-1,1):
    tooth([(s*.012,1.747,.243,.011),(s*.071,1.776,.204,.031),
           (s*.138,1.794,.094,.043),(s*.147,1.808,-.035,.039),
           (s*.176,1.846,-.146,.024),(s*.177,1.91,-.222,.005)],head,
          [ivory,bone,fossil,bone,bone,ivory],7)
    tooth([(s*.143,1.777,.041,.029),(s*.14,1.694,.076,.029),
           (s*.104,1.648,.143,.022),(s*.032,1.601,.204,.005)],head,
          [sea,fossil,bone,ivory])
    for j in range(3):
        t=j*.021
        tooth([(s*(.064+t),1.697+t*.27,.182-1.27*t,.012),
               (s*(.064+t),1.664+t*.35,.198-1.2*t,.014),
               (s*(.047+t),1.62+t*.52,.217-1.14*t,.003)],head,[fossil,bone,ivory],5)
for j,(y,z) in enumerate([(1.78,.216),(1.856,.157),(1.903,.074),(1.907,-.031),(1.87,-.123)]):
    k=1-.12*abs(j-2)
    tooth([(0,y-.037,z-.04,.031),(0,y+.015,z,.034),(0,y+.072*k,z-.034,.024),
           (0,y+.114*k,z-.118,.003)],head,[deep,fossil,bone,ivory],7)
tooth([(0,1.82,.224,.029),(0,1.739,.249,.02),(0,1.68,.252,.026),
       (0,1.598,.224,.004)],head,[sea,fossil,bone,ivory])
finish('Ejder_helm')
pack(dest/'ejder.glb')
