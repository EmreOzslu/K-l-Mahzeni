import bpy,sys,os
from mathutils import Vector
OUT=os.path.join(os.environ.get('KM_OUT','qa_out/taban'),'')
n,ws,q,m=sys.argv[1],sys.argv[2].split(','),float(sys.argv[3]),int(sys.argv[4])
bpy.ops.wm.open_mainfile(filepath=OUT+'t_'+n+'.blend');S=bpy.context.scene
z=max((o.matrix_world@Vector(c)).z for o in S.objects if o.name=='Beden' for c in o.bound_box)-.118
H={'tam':((0,-6.2,1.15),(0,0,.90),(1150,1100),103),'ark':((0,2.95,1.15),(0,0,.90),(1150,1100),49),'yuz':((-.45,-1.45,z+.02),(0,0,z-.03),(860,1000),100),'yan':((-1.3,-.7,z+.03),(0,0,z-.03),(860,1000),95)}
S.view_settings.exposure=.75
for w in ws:
    p,t,wh,l=H[w];c=S.camera;c.data.lens=l;c.location=p;c.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();S.render.resolution_x,S.render.resolution_y=[int(x*q) for x in wh];S.cycles.samples=m;S.render.filepath=OUT+'t_%s_%s.png'%(n,w);bpy.ops.render.render(write_still=True)
