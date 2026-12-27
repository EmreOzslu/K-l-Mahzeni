#!/usr/bin/env python3
"""Narrow actual tool-function/array parity tests, without launching browsers/Blender."""
import argparse,ast,base64,contextlib,io,json,os,tempfile,types
from pathlib import Path
import numpy as np
from scipy.spatial.transform import Rotation as R,Slerp

def source(root,name):return (root/'tools'/name).read_text()
def interpolate(s,packed):
    # Execute only the reviewed numeric block (not script top-level IO/rigging).
    block=s[s.index('# Sample exact packed/decoded runtime interpolation'):s.index('checks=[]')]
    env={'Slerp':Slerp,'R':R,'np':np,'base64':base64,'out':packed};exec(compile(block,'interpolation-fixture','exec'),env)
    return env['curve'],env['hipframes']
def run_report(s,variant):
    tree=ast.parse(s);func=next(x for x in tree.body if isinstance(x,ast.FunctionDef) and x.name=='rapor')
    with tempfile.TemporaryDirectory() as out:
        env={'os':os,'json':json,'TABAN':out+'/baseline.json','VIEWS':[('fixture',)],'CID':{'K':'K','Y':'Y','O':'O','D':'D'},'OUT':out,'A':[],'ROOT':out}
        if variant is not None:env['ONERI']=variant
        exec(compile(ast.Module(body=[func],type_ignores=[]),'rapor-fixture','exec'),env)
        output=io.StringIO()
        with contextlib.redirect_stdout(output):ret=env['rapor'](types.SimpleNamespace(L=[],seen=set()),9)
        return ret,output.getvalue(),(Path(out)/'rapor.md').read_bytes(),(Path(out)/'bulgular.json').read_bytes()
def verify(old,new):
    rng=np.random.default_rng(512);cases=0
    for name in ('mocap_crouch347.py','mocap_elden_alma380.py'):
        a,b=source(old,name),source(new,name);assert b==a.replace('\nfrom scipy.spatial.transform import Slerp\n','\n');assert Slerp is __import__('scipy.spatial.transform',fromlist=['Slerp']).Slerp
        for n in [2,5,12,20,40]:
            for _ in range(5):
                q=np.rint(R.random(n,random_state=rng).as_quat()*32767).astype('<i2');hip=np.rint(rng.uniform(-.5,.5,(n,3))*12000).astype('<i2');packed={'sn':2.0,'frames':n,'t':[['joint',4,base64.b64encode(q).decode()],['pelvis',3,base64.b64encode(hip).decode()]]}
                x,y=interpolate(a,packed),interpolate(b,packed);assert np.array_equal(x[0]['joint'],y[0]['joint']) and np.array_equal(x[1],y[1]);cases+=1
    a,b=source(old,'deneyim.py'),source(new,'deneyim.py');assert b==a.replace('for a, x, z, nx_, nz_ in ONERI]',"for a, x, z, nx_, nz_ in globals()['ONERI']]")
    for v in (None,[],[('NPC A',1,2,3,4)],[('NPC B',-1.25,2.5,-3.5,4.25),('NPC C',0,0,0,0)]):assert run_report(a,v)==run_report(b,v)
    print({'actual_interpolation_bit_exact_cases':cases,'actual_report_byte_exact_cases':4,'external_browser_or_blender':False})
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--old',required=True,type=Path);p.add_argument('--new',required=True,type=Path);a=p.parse_args();verify(a.old,a.new)
