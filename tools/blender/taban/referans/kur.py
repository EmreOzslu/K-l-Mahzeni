import sys,time,os
BU=os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'')
T0=time.time();exec(open(BU+'govde.py').read())
MOD=sys.argv[2]
exec(open(BU+'ortak.py').read())
_yedek=None
if MOD!='kiyafet':
    body=FULL;_yedek=dict(globals());exec(open(BU+'sac_%s.py'%WHO).read());globals().update(_yedek);body=YB
if MOD!='sac':exec(open(BU+'k_%s.py'%WHO).read())
body=FULL
if MOD!='sac':
    bm=bmesh.new();bm.from_mesh(FULL.data);bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z<.42],context='VERTS');bm.to_mesh(FULL.data);bm.free()
studyo();print('ÜÇGEN',ucgen(),'SÜRE',time.time()-T0);bpy.ops.wm.save_as_mainfile(filepath=OUT+'r_%s_%s.blend'%(WHO,MOD))
