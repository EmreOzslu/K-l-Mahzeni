"""Kırık Ayna · shattered cobalt bodice and half mask for Ayna Dansçısı.
blender -b -t 2 --python-exit-code 1 -P tools/blender/kirik_ayna.py [-- /tmp/kirikayna.glb]
Original cut, geometry and pigments. Only the shipped CC0 Dansçı bind rig is read.
"""
from math import cos
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, faces, finish, head, hip, join_rows, pack, rib, sp, vert

source = SOURCE.with_name('dansci.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('kirikayna.glb')
ink, wool, slate, blue, ice = 0x171c2d, 0x282940, 0x48587d, 0x3957a3, 0x9dd8fd
deep, lake, pewter, pearl, white = 0x243866, 0x537ccb, 0x8398b4, 0xc2daee, 0xf6f8fb


def fit(y):
    if y < 1.059:
        return blend(hip, 'spine_01', (y-.989)/.07)
    if y < 1.129:
        return blend('spine_01', 'spine_02', (y-1.059)/.07)
    return blend('spine_02', sp, (y-1.129)/.107)


def shard(corners, col, wt, rim=pewter, lift=.009, back=False):
    """Bevel a sliver of smoked glass. Broken glints are pigments, not reflections."""
    pts = [V(p) for p in corners]
    mid = sum(pts, V())/len(pts)
    if ((pts[1]-pts[0]).cross(mid-pts[0]).z < 0) != back:
        pts.reverse()
    def point(v, height, dye, light=1.):
        p = v + V((0, 0, height*lift*(-1 if back else 1)))
        return vert(p, dye, wt(p.y) if callable(wt) else wt, light)
    rows = []
    for k, step, paint in [(1,-.4,ink), (1,0,slate), (.89,.41,rim), (.80,.46,col)]:
        rows.append([point(mid.lerp(p,k),step,paint,[.53,1.43,.92,.66][j%4])
                     for j,p in enumerate(pts)])
    join_rows(rows)
    bottom = point(mid,-.44,ink)
    top = point(mid.lerp(pts[1],.29),1.15,col,1.4)
    for j in range(len(pts)):
        faces.extend([(bottom,rows[0][j],rows[0][j-1]),(top,rows[-1][j-1],rows[-1][j])])


# Fitted lining: leave the deltoids free, closing only at waist and clavicles.
# Each cut is (height, half span, front, back, edge); the long rear slit is
# a staggered silver reflection rather than a separate cloak.
cut = [(1.032,.179,.179,-.108,.039), (1.051,.171,.174,-.097,.039),
       (1.077,.15,.157,-.072,.039), (1.11,.137,.155,-.068,.039),
       (1.148,.13,.158,-.076,.055), (1.19,.132,.166,-.089,.09),
       (1.229,.143,.178,-.099,.117), (1.266,.144,.184,-.104,.13),
       (1.294,.146,.174,-.107,.117), (1.338,.149,.148,-.11,.087),
       (1.382,.156,.118,-.109,.076), (1.419,.142,.092,-.102,.067),
       (1.452,.11,.083,-.097,.048)]


def plate(u, y, back, offset=0):
    for a,b in zip(cut,cut[1:]):
        if y <= b[0]:
            break
    t = (y-a[0])/(b[0]-a[0])
    w,z,r,e = [i+(j-i)*t for i,j in zip(a[1:],b[1:])]
    if back:
        z,e = r,.039-.48*(e-.039)
    z += (e-z)*abs(u)**4 + (-offset if back else offset)
    return (w*u,y,z)


for rear in (False, True):
    rows = []
    for i,(y,*_) in enumerate(cut):
        rows.append([vert(plate(j/9,y,rear), slate if abs(j)==9 else wool if i<4 else ink,
                          fit(y),.92+.14*cos(2*j)) for j in range(-9,10)])
    join_rows(rows,False,rear)
    if not rear:
        shoulders = rows[-1]
    else:
        for edge in (slice(0,5),slice(-5,None)):
            join_rows([shoulders[edge],rows[-1][edge]],False)

    # Narrow waist binding and folded edges.
    for i in (0,1):
        rib([plate(j/9,cut[i][0],rear,.002) for j in range(-9,10)],
            .0035,pewter if i!=1 else blue,fit)

    def mosaic(points, hue, edge, gap):
        # Interpolate across the rounded chest so that long edges follow the body.
        pts = []
        for (x0,y0),(x1,y1) in zip(points[-1:]+points[:-1],points):
            n = 3 if abs(x0-x1)>.86 else 2 if abs(y0-y1)>.069 or abs(x0-x1)>.57 else 1
            for j in reversed(range(n)):
                u,y = x1+(x0-x1)*j/n,y1+(y0-y1)*j/n
                pts.append(plate(u,y,rear,gap))
        shard(pts,hue,fit,edge,.012,rear)

    # The fault line starts above the waist and forks at an off-centre rosette.
    p = (-.26,1.305) if rear else (.19,1.283)
    boundary = [(-.9,1.248),(-.86,1.191),(-.38,1.148),(.13,1.163),
                (.79,1.187),(.93,1.264),(.86,1.338),(.65,1.402),
                (.15,1.368),(-.42,1.402),(-.88,1.353),(-.94,1.302)]
    for i,b in enumerate(boundary):
        hue = [lake,deep,slate,blue,pewter,deep,ice,blue,slate,pearl,deep,lake][i]
        # Stand the long outer pane proud of the lining on the tightest bend.
        gap = .025 if not rear and i==0 else .012+.004*(i%3)
        mosaic([p,boundary[i-1],b],hue,pearl if i%3==0 else slate,gap)
    mosaic([(-.94,1.205),(-.72,1.096),(.11,1.055),(-.17,1.145)],deep,pewter,.02)
    mosaic([(-.03,1.062),(.82,1.112),(.93,1.227),(.22,1.171)],blue,slate,.019)
    mosaic([(-.48,1.166),(.17,1.083),(.38,1.175),p],slate,pearl,.025)
    u,y = p
    mosaic([(u-.18,y+.018),(u+.08,y-.055),(u+.18,y+.012),(u+.01,y+.047)],deep,white,.039)

# A single skewed shoulder fan stands above the joint, not around the arm.
clav = blend(sp, 'clavicle_l', .84)
for x,y,z,c in [(.221,1.471,-.078,slate),(.244,1.51,-.025,pearl),
                (.216,1.532,.025,ice),(.179,1.51,.07,blue)]:
    shard([(.081,1.407,z+.022),(.146,1.405,z+.023),(x,y,z),
           (.126,1.454,z-.014)],c,clav,white,.014)
shard([(.054,1.39,.114),(.146,1.359,.098),(.212,1.469,.077),
       (.134,1.437,.099)],slate,clav,pearl,.015)
shard([(-.142,1.376,.08),(-.025,1.353,.154),(-.116,1.446,.074)],
      blue,sp,pearl,.012)
finish('KirikAyna_armor')

# Theatre half-mask: two completely open eye apertures; short temple
# fastenings stop in front of the braid. Silver is concentrated on the brow.
for sign in (-1,1):
    def facet(points, hue, rim=pearl, lift=.007):
        shard([(sign*x,y,z) for x,y,z in points],hue,head,rim,lift)

    facet([(0,1.604,.164),(.062,1.612,.131),(.087,1.645,.116),
           (.031,1.625,.15)],white,ice)
    facet([(.052,1.609,.134),(.071,1.569,.12),(.106,1.614,.073),
           (.095,1.643,.094)],blue,white)
    facet([(.012,1.576,.156),(.053,1.549,.128),(.082,1.586,.106),
           (.054,1.576,.136)],slate,pearl)
    facet([(.046,1.562,.136),(.066,1.526,.108),(.088,1.595,.098)],
          deep,pewter)
    facet([(.076,1.584,.107),(.102,1.581,.024),(.097,1.628,.043),
           (.081,1.625,.121)],slate,pewter)
    # Uneven splinters break the skyline, with a short counterweight at right.
    tip = .036 if sign==1 else 0
    facet([(.018,1.617,.151),(.072,1.625,.136),(.091+tip,1.669+tip,.104)],
          pearl,white,.009)
    facet([(.06,1.623,.137),(.088,1.596,.116),(.134+tip,1.66,.066)],
          ice if sign==1 else lake,white)
    facet([(.079,1.597,.12),(.094,1.578,.092),(.138,1.62,.049)],slate,ice)
shard([(0,1.554,.168),(.015,1.608,.164),(0,1.644,.159),(-.014,1.612,.164)],
      blue,head,white,.008)
shard([(-.023,1.622,.154),(.013,1.612,.159),(.046,1.683,.137)],
      slate,head,white)
finish('KirikAyna_helm')
pack(dest,source,'Kırık Ayna')
