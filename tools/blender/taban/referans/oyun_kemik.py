import sys,os,json
H=os.path.dirname(os.path.abspath(__file__));exec(open(os.path.join(H,'govde.py')).read())
D={}
for b in ARM.pose.bones:
    M=ARM.matrix_world@b.matrix;D[b.name]=dict(R=[list(r) for r in M.to_3x3().normalized()],h=list(J[b.name][0]) if b.name in J else list(bur(M.translation)),t=list(J[b.name][1]) if b.name in J else None,h0=list(M.translation),rest=[list(r) for r in (ARM.matrix_world@b.bone.matrix_local).to_3x3().normalized()],resth=list(b.bone.head_local),p=b.parent.name if b.parent else None)
json.dump(dict(k=D,e=list(e),nz=nz,hy=hy),open(OUT+'k_%s.json'%WHO,'w'))
print('YAZ',len(D),len(J))
