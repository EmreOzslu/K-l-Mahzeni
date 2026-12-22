import json,struct,numpy as np
def qm(q):
    x,y,z,w=q;return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def oku(p):
    b=open(p,'rb').read();n=struct.unpack('<I',b[12:16])[0];return json.loads(b[20:20+n]),b[28+n:]
CB=np.array([[1,0,0],[0,0,-1],[0,1,0]],float) # gltf→blender
def iskelet(p):
    j,bn=oku(p);N=j['nodes'];par={c:i for i,nd in enumerate(N) for c in nd.get('children',[])};W={}
    def w(i):
        if i in W:return W[i]
        nd=N[i];M=np.eye(4);M[:3,:3]=qm(nd.get('rotation',[0,0,0,1]))*np.array(nd.get('scale',[1,1,1]));M[:3,3]=nd.get('translation',[0,0,0]);W[i]=w(par[i])@M if i in par else M;return W[i]
    S={}
    for i in j['skins'][0]['joints']:M=w(i);S[N[i]['name']]=(CB@M[:3,:3],CB@M[:3,3])
    return S,j,bn
