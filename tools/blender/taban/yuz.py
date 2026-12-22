
e=EYES['l'];er=EYES['r'];hh,ht=J['head'];print('göz',e,er,'baş',hh,ht,'boyun',J['neck_01'])
g=G('Cilt');TX=MD+'/textures/mpfb_'
lips=g.ramp(g.img(TX+'lips.jpg'),.1,.7);lid=g.ramp(g.img(TX+'eyelids.jpg'),.1,.8)
col=g.mix(lin(0xc99a80),lin(0xe0b59a),g.noise(18,5));col=g.mix(col,lin(0xb8806a),g.math('MULTIPLY',g.noise(5,3),.25))
for s in(1,-1):col=g.mix(col,lin(0xc4705c),g.math('MULTIPLY',g.sph((s*.043,e.y+.0,e.z-.034),.034,.1),.33))
col=g.mix(col,lin(0xc4705c),g.math('MULTIPLY',g.sph((0,e.y-.03,e.z-.036),.02,.1),.22))
for q in(e,er):
    sg=1 if q.x>0 else -1
    col=g.mix(col,lin(0x2a1c22),g.math('MULTIPLY',g.sph((q.x+sg*.004,q.y-.012,q.z+.004),.024,.35,(.95,.5,1.5)),.62))
col=g.mix(col,lin(0x151016),g.math('MULTIPLY',lid,.25));col=g.mix(col,lin(0x8e2f32),g.math('MULTIPLY',lips,.85))
r=g.mix((.46,.46,.46,1),(.28,.28,.28,1),lips);po=g.noise(700,2);h=g.math('ADD',g.math('MULTIPLY',po,.5),g.math('MULTIPLY',g.noise(160,3),.5))
SKIN=g.end(col,r,0.,g.bump(h,.12,.0006),Subsurface_Weight=.22,Subsurface_Radius=(.011,.004,.002),Subsurface_Scale=.6,Specular_IOR_Level=.45,Coat_Weight=g.math('MULTIPLY',lips,.25))
body.data.materials.append(SKIN);u=body.modifiers.new('u','SUBSURF');u.levels=u.render_levels=2
# göz: iris yönden, kornea parlak
def eye(q,irisc):
    g=G('Goz');c=g.N.new('ShaderNodeVectorMath');c.operation='SUBTRACT';g.L.new(g.o,c.inputs[0]);c.inputs[1].default_value=(q.x,q.y,q.z);s=g.N.new('ShaderNodeSeparateXYZ');g.L.new(c.outputs[0],s.inputs[0])
    d=g.math('SQRT',g.math('ADD',g.math('MULTIPLY',s.outputs[0],s.outputs[0]),g.math('MULTIPLY',s.outputs[2],s.outputs[2])));an=g.math('ARCTAN2',s.outputs[0],s.outputs[2])
    cb=g.N.new('ShaderNodeCombineXYZ');g.L.new(g.math('MULTIPLY',an,3.),cb.inputs[0]);g.L.new(g.math('MULTIPLY',d,60.),cb.inputs[1]);f=g.noise(4,3,cb.outputs[0])
    ir=g.mix(lin(irisc,.35),lin(irisc,2.4),f);ir=g.mix(ir,lin(irisc,.12),g.ramp(d,.0045,.0058));ir=g.mix((0,0,0,1),ir,g.ramp(d,.0019,.0023))
    w=g.mix(lin(0xd9cfc6),lin(0xb98a80),g.ramp(d,.007,.0125));fr=g.math('LESS_THAN',s.outputs[1],0.);k=g.math('MULTIPLY',g.ramp(d,.0055,.0062,(1,1,1,1),(0,0,0,1)),fr)
    m=g.end(g.mix(w,ir,k),.08,0.,Coat_Weight=1.,Coat_Roughness=.02,Emission_Color=ir,Emission_Strength=g.math('MULTIPLY',k,.1));return prim('uv_sphere',tuple(q),(.0119,)*3,m=m,segments=32,ring_count=20)
EY=[eye(e,0x3f8fae),eye(er,0x3f8fae)]
# yüz kılları ve saç: gerçek tel eğrileri
C.view_layer.update();dg=C.evaluated_depsgraph_get();bv=BVHTree.FromObject(body,dg)
HAIR=hairmat('Sac',lin(0x2c1612));GUM=hairmat('Gumus',lin(0xc9d4dc));KAS=hairmat('Kas',lin(0x24140f))
def onface(x,z):
    h=bv.ray_cast(V(x,-.6,z),V(0,1,0));return h[0],h[1]
br=[]
for s in(1,-1):
    for i in range(330):
        t=random.random();w=(1-abs(2*t-.75)*.45)*(.0042 if t<.7 else .0042*(1-(t-.7)/.36));x=s*(.0125+t*.043);z=e.z+.0205+.0085*math.sin(min(1,t*1.18)*math.pi*.62)-.004*max(0,t-.72)*4+random.uniform(-1,1)*w
        p,n=onface(x,z)
        if p is None:continue
        d=V(s*(.35+t*.9),0,.75-1.15*t).normalized();L=random.uniform(.006,.0095);br.append([tuple(p+n*.0002+(d*u+n*.12*u*(1-u))*L) for u in(0,.33,.66,1)])
strands('Kaslar',br,.00016,KAS)
# kirpik: göz kapağı kenarından
ls=[]
for q,s in((e,1),(er,-1)):
    for up in(1,-1):
        for i in range(85 if up>0 else 45):
            t=i/(84 if up>0 else 44);x=q.x+(t-.5)*.0285;best=None
            for k in range(60):
                z=q.z+up*(.0145-k*.00025);p,n=onface(x,z)
                if p is None:continue
                if (p-q).length<.0142:break
                best=(p,n)
            if not best:continue
            p,n=best;out=s*(t-.5)*2;o=V((t-.5)*.9,-1,0).normalized();L=(.0082+.0025*max(0,out)) if up>0 else .0042
            L*=random.uniform(.8,1.1);ls.append([tuple(p+o*L*u+V(0,0,up)*L*(.05*u+.85*u*u)*(1 if up>0 else .6)) for u in(0,.3,.6,.85,1)])
strands('Kirpik',ls,.00017,hairmat('Kir',(.004,.003,.003,1)),.1)
