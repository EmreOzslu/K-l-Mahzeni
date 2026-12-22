import bpy,sys,os
from mathutils import Vector
OUT=os.path.join(os.environ.get('KM_OUT','qa_out/taban'),'')
f,ws,h,m=sys.argv[1],sys.argv[2].split(','),int(sys.argv[3]),int(sys.argv[4]);KN='sovalye' in f
bpy.ops.wm.open_mainfile(filepath=OUT+'r_'+f+'.blend');S=bpy.context.scene;c=S.camera;K=427. if KN else 469.;zc=((828 if KN else 862)-443.5)/K;hs=887/K
c.data.type='ORTHO';ez=1.795 if KN else 1.667
# ad: (yön, orta z, dikey ölçü, en/boy, yana kaydır)
D={'on':((0,-1),zc,hs,.80,0),'arka':((0,1),zc,hs,.80,0),'sol':((-1,0),zc,hs,.42,0),'sag':((1,0),zc,hs,.42,0),'yuz':((-.42,-1),ez-.03,.42,.86,0),'yuzon':((0,-1),ez-.03,.42,.86,0),'yuzyan':((-1,-.05),ez-.03,.46,.86,0),'gogus':((-.3,-1),ez-.42,.80,1.0,0),'bacak':((-.35,-1),.42,.95,.8,0),'capraz':((-.55,-1),zc,hs,.62,0),'sirt':((.35,1),ez-.35,.95,1.,0)}
for w in ws:
    d,z,H,ar,sx=D[w];v=Vector((d[0],d[1],0)).normalized();c.location=v*5+Vector((0,0,z));c.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler();c.data.ortho_scale=max(H,H*ar);S.render.resolution_x,S.render.resolution_y=int(h*ar),h;S.cycles.samples=m
    for o in S.objects:
        if o.get('stud') is not None:
            if 'p0' not in o:o['p0']=list(o.location)
            import math;a=math.atan2(v.x,-v.y);p=Vector(o['p0']);q=Vector((p.x*math.cos(a)-p.y*math.sin(a),p.x*math.sin(a)+p.y*math.cos(a),p.z));o.location=q;o.rotation_euler=(Vector((0,0,1.2))-q).to_track_quat('-Z','Y').to_euler()
    S.render.filepath=OUT+'r_%s_%s.png'%(f,w);bpy.ops.render.render(write_still=True)
    from PIL import Image
    i=Image.open(S.render.filepath).convert('RGBA');b=Image.new('RGBA',i.size,(203,194,190,255));b.alpha_composite(i);b.convert('RGB').save(S.render.filepath)
