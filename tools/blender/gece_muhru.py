"""Gece Mührü · carved ritual vest and a broken votive halo for Kan Rahibi.
blender -b -t 2 --python-exit-code 1 -P tools/blender/gece_muhru.py [-- /tmp/gecemuhru.glb]
Original geometry and vertex paint. Only the shipped CC0 Rahip bind rig is read.
"""
from math import sin, cos, pi
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, V, blend, finish, head, jewel, join_rows, neck, pack, rib, shell, sp, vert

source = SOURCE.with_name('rahip.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('gecemuhru.glb')
pitch, basalt, slate, lapis, flint = 0x19191f, 0x302c39, 0x494754, 0x554958, 0x8a8080
umber, fossil, ivory, chalk, bronze = 0x503934, 0x977a5a, 0xceba91, 0xeadfbe, 0x95683a
claret, carmine, ruby = 0x59192c, 0x9c253d, 0xc12b48


def vest(y):
    if y < 1.225:
        return blend('spine_01','spine_02',(y-1.113)/.112)
    if y < 1.316:
        return blend('spine_02',sp,(y-1.225)/.091)
    return blend(sp,neck,(y-1.547)*6)


def seal(x,y,z,r,facing,bind):
    """Octagonal stone, inset bronze surround and a faceted centre."""
    rings = []
    for size,d,c in [(1,0,pitch),(.97,.12,bronze),(.89,.21,ivory),(.79,.18,umber),
                     (.72,.09,basalt),(.56,.13,claret),(.48,.25,carmine),(.12,.42,ruby)]:
        rings.append([vert((x+r*size*cos(a),y+1.26*r*size*sin(a),z+facing*r*d),
                           c,bind,.89+.28*sin(a)) for i in range(8) for a in [i*pi/4]])
    join_rows(rings,reverse=facing<0)
    jewel((x,y,z+facing*.36*r),.14*r,.36*r,facing,bind,ruby)


# Sculpt each front/back panel independently of the base robe. Deep armholes
# and a lifted centre hem keep the vest clear of hands and the original sash.
cut = [(1.116,.128,.159,-.087,basalt),(1.156,.138,.153,-.079,lapis),
       (1.212,.131,.161,-.075,basalt),(1.276,.132,.173,-.081,slate),
       (1.338,.143,.183,-.099,basalt),(1.414,.158,.179,-.104,lapis),
       (1.475,.17,.152,-.105,basalt),(1.527,.178,.124,-.087,slate),
       (1.56,.111,.102,-.076,pitch)]


def panel(i,u,facing,lift=0):
    y,w,front,back,_ = cut[i]
    z = front-.038*u**2 if facing==1 else back+.02*u**2
    return u*w,y+max(0,.027-i*.009)*(1-u*u),z+facing*lift


for f in (1,-1):
    rings = []
    for i,(_,_,_,_,c) in enumerate(cut):
        line = []
        for j in range(-10,11):
            p = panel(i,j/10,f,.003*cos(pi*j*.5))
            col = [fossil,umber,pitch][10-abs(j)] if abs(j)>7 else c
            line.append(vert(p,col,vest(p[1]),.87+.1*cos(pi*j*.5)))
        rings.append(line)
    join_rows(rings,False,f<0)
    # The dark silk stole narrows to a point above the waist. Its ridged
    # central channel carries the same split seal as the halo.
    rings = []
    for i in range(9):
        w = (.014,.11,.19,.22,.25,.28,.25,.27,.31)[i]
        rings.append([vert(panel(i,u*w,f,d),col,vest(panel(i,u*w,f)[1]))
                      for u,d,col in [(-1,.008,umber),(-.89,.011,fossil),
                                      (-.81,.013,claret),(0,.019,carmine),(.81,.013,claret),
                                      (.89,.011,fossil),(1,.008,umber)]])
    join_rows(rings,False,f<0)
    for s in (-1,1):
        # Interlocked ivory voussoirs frame the seal. Each tapers under
        # its neighbour; the dark bevel is part of the same draw.
        for k in (2,3,4,5,6):
            lines = []
            for t,h in [(0,.24),(.15,.74),(.47,1),(.79,.88),(.94,.52),(1,.08)]:
                u = s*(.12+.84*t)
                a,b = V(panel(k,u,f)),V(panel(k+1,u,f))
                p = a.lerp(b,.08+.8*t*t)
                lines.append([vert((p.x,p.y+h*dy,p.z+f*dz),c,vest(p.y+h*dy))
                              for dy,dz,c in [(-.016,.006,pitch),(-.011,.018,fossil),
                                              (.003,.024,ivory),(.012,.022,chalk),
                                              (.018,.013,umber),(.008,.005,basalt)]])
            join_rows(lines,reverse=s*f<0)
    seal(0,1.401,.201 if f==1 else -.124,.057,f,sp)

# Layered stone gorget and short fan-shaped clavicle plaques. The torso
# owns the inner border; the arm carries the light outer facets.
shell([(1.519,.164,.122,.015,pitch),(1.546,.158,.116,.016,claret),
       (1.553,.161,.119,.016,fossil),(1.563,.127,.109,.012,basalt),
       (1.593,.106,.094,.011,slate),(1.599,.108,.096,.012,ivory)],
      lambda x,y,z,a,i: ((x,y-.044*max(0,cos(a)),z),vest(y)),24)
for s,side in ((1,'l'),(-1,'r')):
    for j in range(-2,3):
        edges = []
        for t,c in [(0,basalt),(.24,slate),(.64,basalt),(.83,fossil),(.91,ivory),(1,umber)]:
            row = []
            for a,d,light in [(-.5,0,.55),(-.41,.011,.98),(0,.02,1.16),(.41,.011,.86),(.5,0,.56)]:
                b = (j+a)*.52
                r = .102+d+.04*t
                p = (s*(.119+t*(.189-.031*abs(j))),1.476+r*cos(b)-.076*t*t,.023+r*sin(b))
                wt = blend('clavicle_'+side,'upperarm_'+side,t*.75)
                row.append(vert(p,c,wt,light))
            edges.append(row)
        join_rows(edges,False,s<0)
finish('GeceMuhru_armor')


# A low circlet carries an incomplete aureole. Its plane leans back so
# the central slit and separate stone blocks read from the game camera.
shell([(1.724,.091,.111,.057,pitch),(1.73,.096,.115,.057,fossil),
       (1.742,.099,.116,.056,ivory),(1.759,.097,.113,.056,basalt),
       (1.769,.095,.11,.056,bronze)],
      lambda x,y,z,a,i: ((x,y+.012*cos(a),z),head),24)
seal(0,1.757,.171,.023,1,head)
for s in (-1,1):
    rib([(s*.09,1.747,.061),(s*.098,1.728,-.008),(s*.124,1.709,-.061),
         (s*.154,1.694,-.083)],.014,bronze,head,7)
    for k in range(4):
        # Keystones on either side of the missing crown are taller.
        rings = []
        for j in range(7):
            t = j/6
            a = (-23+k*28+t*25)*pi/180
            inner = .139+.005*cos(2*pi*t)
            width = .044+.008*k+.021*(1-abs(2*t-1))
            line = []
            for u,d,c in [(0,-.013,basalt),(0,.008,bronze),(.1,.017,ivory),
                          (.23,.019,fossil),(.3,.013,pitch),(.63,.02,slate),
                          (.85,.017,basalt),(.91,.015,ivory),(1,.007,fossil),
                          (1,-.008,umber),(.87,-.017,fossil),(.5,-.02,slate)]:
                r = inner+u*width
                p = (s*r*cos(a),1.738+r*sin(a),-.081-.27*r*sin(a)+d)
                line.append(vert(p,c if j not in (0,6) else umber,head))
            rings.append(line)
        join_rows(rings,reverse=s<0)
        a = (-10.5+k*28)*pi/180
        r = .172+.004*k
        jewel((s*r*cos(a),1.738+r*sin(a),-.063-.27*r*sin(a)),.008,.013,1,head,ruby)
finish('GeceMuhru_helm')
pack(dest,source,'Gece Mührü')
