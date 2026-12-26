#!/usr/bin/env python3
import copy,hashlib,importlib.util,json,subprocess,tempfile,unittest
from pathlib import Path
import assets_quantization_fullgate as gate

HERE=Path(__file__).resolve().parent
REAL_REPO=Path(__import__('os').environ.get('ASH_FULLGATE_TEST_ROOT',HERE.parents[1]))
# The merged P3 quantization tool is the sole candidate generator.
spec=importlib.util.spec_from_file_location('quant_fixture',REAL_REPO/'tools/repo_excellence/assets_quantization_probe.py')
quant=importlib.util.module_from_spec(spec);spec.loader.exec_module(quant)

def fixture():
    return quant.pack({'asset':{'version':'2.0'},'buffers':[{'byteLength':12}],'bufferViews':[{'buffer':0,'byteLength':12}],
        'accessors':[{'bufferView':0,'componentType':5120,'count':3,'type':'VEC3','normalized':True}],
        'meshes':[{'primitives':[{'attributes':{'NORMAL':0}}]}]},[(b'BIN\0',b'abcd'*3)])

def visual_row(label='assets/a.glb'):
    return {'label':label,'pass':True,'pageErrors':[],'bonesEqual':True,
        'results':[{'pose':pose,'angle':angle,'differentChannels':0,'maxDelta':0,'nonBackground':22,'matrixExact':True,
                    'draws':[1,1],'triangles':[2,2],'gl':[0,0]} for pose in (0,1) for angle in (.35,2.2)]}

class FullgateTest(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.base=Path(self.tmp.name)
        self.root=self.base/'repo';self.root.mkdir();self.stage=self.base/'stage';self.stage.mkdir()
        src=self.root/'assets/a.glb';src.parent.mkdir();src.write_bytes(fixture())
        dst=self.root/'tools/repo_excellence/assets_quantization_probe.py';dst.parent.mkdir(parents=True);dst.write_bytes(Path(quant.__file__).read_bytes())
        subprocess.run(['git','init','-q',str(self.root)],check=True)
        subprocess.run(['git','-C',str(self.root),'add','.'],check=True)
        subprocess.run(['git','-C',str(self.root),'-c','user.name=QA','-c','user.email=qa@example.invalid','commit','-qm','fixture'],check=True)
        self.head=gate.git_head(self.root)
        self.entry={'path':'assets/a.glb','errors':1,'sha256':gate.digest(src)}
        self.old={'schema':1,'release':'a'*40,'entries':[self.entry]}
        self.diag={'rows':[{**self.entry,'codes':{gate.FORMAT:1},'truncated':False}]}
    def tearDown(self):self.tmp.cleanup()
    def prepare(self):
        a=gate.rebind(self.root,self.old,self.diag,1)
        p=quant.audit(self.root,self.diag,self.stage,a)
        v={'files':1,'errorCount':0,'errorFiles':0,'truncatedFiles':0,'rows':[{'path':'assets/a.glb','errors':0,'warnings':0,'truncated':False,'sha256':p['candidates'][0]['candidate_sha']}]}
        return a,p,v
    def test_exact_source_and_candidate_stage(self):
        a,p,v=self.prepare();pairs,bound=gate.preflight(self.root,self.stage,a,p,v,1)
        self.assertEqual(a['release'],self.head);self.assertEqual(len(pairs),1)
        self.assertEqual(bound[0]['candidate_errors'],0);self.assertTrue(bound[0]['binary_exact'])
    def test_rebind_rejects_hash_or_category_change(self):
        d=copy.deepcopy(self.diag);d['rows'][0]['sha256']='b'*64
        with self.assertRaises(ValueError):gate.rebind(self.root,self.old,d,1)
        d=copy.deepcopy(self.diag);d['rows'][0]['codes']={'ACCESSOR_VECTOR3_NON_UNIT':1}
        with self.assertRaises(ValueError):gate.rebind(self.root,self.old,d,1)
    def test_no_explicit_set_expansion(self):
        d=copy.deepcopy(self.diag);d['rows'].append({'path':'assets/unknown.glb','sha256':'b'*64,'errors':1,'codes':{gate.FORMAT:1}})
        self.assertEqual(len(gate.rebind(self.root,self.old,d,1)['entries']),1)
    def test_candidate_tamper_refused(self):
        a,p,v=self.prepare();(self.stage/'assets/a.glb').write_bytes(b'changed')
        with self.assertRaises(ValueError):gate.preflight(self.root,self.stage,a,p,v,1)
    def test_extra_stage_file_refused(self):
        a,p,v=self.prepare();(self.stage/'extra.txt').write_text('x')
        with self.assertRaises(ValueError):gate.preflight(self.root,self.stage,a,p,v,1)
    def test_official_validator_not_all_passed(self):
        a,p,v=self.prepare();v['rows'][0]['errors']=1
        with self.assertRaises(ValueError):gate.preflight(self.root,self.stage,a,p,v,1)
    def test_release_mismatch_refused(self):
        a,p,v=self.prepare();a['release']='b'*40
        with self.assertRaises(ValueError):gate.preflight(self.root,self.stage,a,p,v,1)
    def test_missing_view_and_mesh_matrix_mismatch(self):
        r=visual_row();self.assertTrue(gate.completed_visual(r))
        bad=copy.deepcopy(r);bad['results'][1]=bad['results'][0]
        self.assertFalse(gate.completed_visual(bad))
        bad=copy.deepcopy(r);bad['results'][0]['matrixExact']=False
        self.assertFalse(gate.completed_visual(bad))
    def test_summary_requires_every_bound_path(self):
        bound=[{'path':'assets/a.glb'},{'path':'assets/b.glb'}]
        self.assertFalse(gate.summary(bound,[visual_row()])['pass'])
        self.assertTrue(gate.summary(bound,[visual_row(),visual_row('assets/b.glb')])['pass'])
        with self.assertRaises(ValueError):gate.summary(bound,[visual_row(),visual_row()])
    def test_write_evidence_not_into_assets(self):
        with self.assertRaises(ValueError):gate.atomic_json(self.root/'assets/forbidden.json',{},(self.root,self.stage))
        gate.atomic_json(self.base/'ok.json',{'pass':True},(self.root,self.stage))
        self.assertEqual(json.loads((self.base/'ok.json').read_text()),{'pass':True})
if __name__=='__main__':unittest.main()
