"""saç, kaş, sakal tellerini atlasa işler + maskeli kenar taşırma → f_WHO_{A,B}_{renk,orm,norm}.png ; sakal kabarıklığı"""
import sys,json,math,numpy as np,bpy,time
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import distance_transform_edt
OUT=__import__('os').path.join(__import__('os').environ.get('KM_OUT','qa_out/taban'),'');WHO=sys.argv[1];KN=WHO=='sovalye';D=bpy.data;N=2048
bpy.ops.wm.open_mainfile(filepath=OUT+'u_%s.blend'%WHO)
def ad(o):return o.name.split('.')[0]
def tel(names,adim=1):
    P=[];T=[];I=[];F=[];b=0
    for o in D.objects:
        if o.type!='CURVES' or ad(o) not in names:continue
        c=o.data;p=np.empty(len(c.points)*3,'f');c.points.foreach_get('position',p);p=p.reshape(-1,3);of=np.array([x.first_point_index for x in c.curves]+[len(c.points)]);ln=np.diff(of);i=np.repeat(np.arange(len(ln)),ln);t=np.zeros_like(p);t[:-1]=p[1:]-p[:-1];la=of[1:]-1;t[la]=t[np.maximum(la-1,0)]
        u=(np.arange(len(p))-of[:-1][i])/np.maximum(ln[i]-1,1);P.append(p);T.append(t);I.append(i+b);F.append(u);b+=len(ln)
    if not P:return None
    P,T,I,F=map(np.concatenate,(P,T,I,F));T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-9);return P,T,I,F
def yay(o,pay=1.5):
    """uv → konum, normal, teğet, bitanjant haritası"""
    me=o.data;me.calc_loop_triangles();u=np.empty(len(me.loops)*2,'f');me.uv_layers['uv'].data.foreach_get('uv',u);u=u.reshape(-1,2)*N
    co=np.empty(len(me.vertices)*3,'f');me.vertices.foreach_get('co',co);co=co.reshape(-1,3);nr=np.array([tuple(v.normal) for v in me.vertices]);X=[];Y=[];P=[];Q=[];TT=[];BB=[]
    for t in me.loop_triangles:
        a=u[list(t.loops)];v=co[list(t.vertices)];n=nr[list(t.vertices)];lo=np.maximum(np.floor(a.min(0)-pay).astype(int),0);hi_=np.minimum(np.ceil(a.max(0)+pay).astype(int),N-1);gx,gy=np.meshgrid(np.arange(lo[0],hi_[0]+1),np.arange(lo[1],hi_[1]+1));gx=gx.ravel();gy=gy.ravel()
        d1=a[1]-a[0];d2=a[2]-a[0];dt=d1[0]*d2[1]-d1[1]*d2[0]
        if abs(dt)<1e-6:continue
        px=gx+.5-a[0,0];py=gy+.5-a[0,1];b=(px*d2[1]-py*d2[0])/dt;c=(d1[0]*py-d1[1]*px)/dt;e=pay/ (math.sqrt(abs(dt))+1e-6);m=(b>-e)&(c>-e)&(b+c<1+e)
        if not m.any():continue
        b=b[m][:,None];c=c[m][:,None];X.append(gx[m]);Y.append(gy[m]);P.append(v[0]*(1-b-c)+v[1]*b+v[2]*c);Q.append(n[0]*(1-b-c)+n[1]*b+n[2]*c)
        e1=v[1]-v[0];e2=v[2]-v[0];tg=(e1*d2[1]-e2*d1[1])/dt;bt=(e2*d1[0]-e1*d2[0])/dt;TT.append(np.repeat(tg[None],m.sum(),0));BB.append(np.repeat(bt[None],m.sum(),0))
    return [np.concatenate(q) for q in(X,Y,P,Q,TT,BB)]
def oku(k,ch):
    im=np.array(Image.open(OUT+'b_%s_%s_%s.png'%(WHO,k,ch)).convert('RGBA')).astype('f')/255;return im[::-1].copy() # alt satır v=0
def lin(c):return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def srgb(c):c=np.clip(c,0,1);return np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055)
def yaz(k,ch,im,m):
    ix=distance_transform_edt(~m,return_distances=False,return_indices=True);im=im[ix[0],ix[1]];Image.fromarray((np.clip(im[::-1,:,:3],0,1)*255+.5).astype('u1')).save(OUT+'f_%s_%s_%s.png'%(WHO,k,ch))
rn=np.random.default_rng(4)
def canlan(c):
    """izometrik loşlukta kara leke olmasın: koyuları aç, laciverti ve teali doyur"""
    Y_=c@np.array([.2126,.7152,.0722]);k=np.exp(-Y_/.07)[...,None];c=c*(1+.5*k);Y_=(c@np.array([.2126,.7152,.0722]))[...,None];mv=np.clip((c[...,2:3]-c[...,0:1])/np.maximum(c.max(-1,keepdims=True),1e-4)*3,0,1);return np.clip(Y_+(c-Y_)*(1.03+.16*mv),0,1)
def norma(v):return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
A={c:oku('A',c) for c in('renk','orm','norm')};mA=(A['renk'][...,3]>.5)&(A['norm'][...,2]>.56);print('A atılan',1-mA.sum()/(A['renk'][...,3]>.5).sum());rgb=lin(A['renk'][...,:3])
if KN:SR,AK,SK=np.array([.030,.020,.014]),np.array([.24,.22,.20]),np.array([.034,.021,.014])
else:SR,AK,SK=np.array([.0125,.0115,.0135]),np.array([.40,.41,.44]),None
# --- saç kabuğu
S=tel(['Sac']);Sa=tel(['SacAk']);o=D.objects['LG_sac'];X,Y,P,Q,TT,BB=yay(o)
# saç grubundaki metal halkalar bu dokuyu almasın: malzeme yerine en yakın tele uzaklık
def birles(a,b):return tuple(np.concatenate((x,y+(a[2].max()+1 if i==2 else 0))) for i,(x,y) in enumerate(zip(a,b)))
H=birles(S,Sa) if Sa else S;ak=np.zeros(H[2].max()+1,bool)
if Sa:ak[S[2].max()+1:]=True
kd=cKDTree(H[0]);d,i=kd.query(P,k=3,workers=-1);j=i[:,0];n=norma(Q);side=P-H[0][j];t=H[1][j];side-=t*(side*t).sum(1,keepdims=True);side-=n*(side*n).sum(1,keepdims=True)
hr=rn.random(H[2].max()+1);g=.62+.85*hr[H[2][i]].mean(1)*1.0+.25*(hr[H[2][j]]-.5);akk=ak[H[2][i]].mean(1)
c=SR*(1-akk[:,None])+AK*akk[:,None];gir=np.clip(d[:,0]/.0032,0,1);c=c*g[:,None]*(1-.55*gir[:,None]**1.5);rgb[Y,X]=c;mA[Y,X]=True
A['orm'][Y,X,0]=1-.45*gir;A['orm'][Y,X,1]=.46+.16*hr[H[2][j]];A['orm'][Y,X,2]=0
nn=norma(n+.85*side/np.maximum(np.linalg.norm(side,axis=1,keepdims=True),.0009));T_=norma(TT);B_=norma(BB);nt=np.stack([(nn*T_).sum(1),(nn*B_).sum(1),(nn*n).sum(1)],1);nt=norma(nt);nt[:,2]=np.maximum(nt[:,2],.3);A['norm'][Y,X,:3]=norma(nt)*.5+.5
print('saç texel',len(X),'ak',akk.mean())
# --- yüz: saç çizgisi, kaş, kirpik, sakal
ez=json.load(open(OUT+'k_%s.json'%WHO))['e'][2];ey=json.load(open(OUT+'k_%s.json'%WHO))['e']
o=D.objects['LG_bas'];X,Y,P,Q,TT,BB=yay(o);n=norma(Q)
def isle(names,col,r,guc,sik,ton=.5,sinir=None):
    q=tel(names)
    if q is None:return None
    p,t,i,f=q;kd_=cKDTree(p);d,ix=kd_.query(P,k=8,distance_upper_bound=r*3,workers=-1);ok=np.isfinite(d);ix=np.where(ok,ix,0);dv=P[:,None]-p[ix];h=np.abs((dv*n[:,None]).sum(2));ts=t[ix];yan=dv-ts*(dv*ts).sum(2,keepdims=True)-n[:,None]*(dv*n[:,None]).sum(2,keepdims=True);y=np.linalg.norm(yan,axis=2)
    w=np.exp(-(y/r)**2)*ok*(h<sik);cv=1-np.prod(1-np.clip(w*guc,0,1),axis=1);hr=rn.random(i.max()+1);k=ton+(1-ton)*2*hr[i[ix[:,0]]]
    return cv,k[:,None]*col
dg=np.sqrt((np.abs(P[:,0])-abs(ey[0]))**2+(P[:,2]-ez)**2);k_=np.clip((.034-dg)/.012,0,1)[:,None];c_=rgb[Y,X];lm=(c_@np.array([.2126,.7152,.0722]))[:,None];ten_=np.array([1.75,.87,.62])*lm;rgb[Y,X]=c_*(1-.75*k_)+ten_*.75*k_
def kar(r):
    if r is None:return
    cv,c=r;cur=rgb[Y,X];rgb[Y,X]=cur*(1-cv[:,None])+c*cv[:,None];A['orm'][Y,X,1]=A['orm'][Y,X,1]*(1-cv)+.62*cv
r=isle(['Sac'],SR,.00055,.6,.0040);kar((r[0]*np.clip((P[:,2]-(ez-.030))/.012,0,1),r[1]))
kar(isle(['SacAk'],AK,.00035,.5,.0040))
kar(isle(['Kaslar'],SR*1.3,.00050,.80,.0060))
kar(isle(['Kirpik'],SR*.7,.00030,.7,.0030))
if KN:
    r=isle(['Sakal'],SK*1.35,.00060,.60,.0075);kar(r);kar(isle(['SakalKir'],np.array([.11,.095,.08]),.00040,.35,.0075))
yaz('A','renk',srgb(canlan(rgb)),mA);yaz('A','orm',A['orm'][...,:3],mA);yaz('A','norm',A['norm'][...,:3],mA)
B={c:oku('B',c) for c in('renk','orm','norm')};mB=(B['renk'][...,3]>.5)&(B['norm'][...,2]>.56);print('B atılan',1-mB.sum()/(B['renk'][...,3]>.5).sum())
for c in B:yaz('B',c,srgb(canlan(lin(B[c][...,:3]))) if c=='renk' else B[c][...,:3],mB)
print('BOYA')
