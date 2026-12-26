#!/usr/bin/env python3
import hashlib,json,subprocess,tempfile,unittest
from pathlib import Path
import assets_quantization_probe as q

def fixture(quant=True):
    doc={'asset':{'version':'2.0'},'buffers':[{'byteLength':12}],'bufferViews':[{'buffer':0,'byteLength':12}],
         'accessors':[{'bufferView':0,'componentType':5120 if quant else 5126,'count':3,'type':'VEC3','normalized':quant}],
         'meshes':[{'primitives':[{'attributes':{'NORMAL':0}}]}]}
    return q.pack(doc,[(b'BIN\0',b'abcd'*3)])
class Probe(unittest.TestCase):
    def test_non_declaration_json_and_bin_exact(self):
        data=fixture();candidate,ev=q.add_extension(data)
        self.assertTrue(ev['all_nonjson_chunks_equal']);self.assertTrue(ev['non_declaration_json_equal'])
        a,ch=q.parse(candidate);self.assertEqual(a['extensionsUsed'],[q.EXT]);self.assertEqual(a['extensionsRequired'],[q.EXT])
        self.assertEqual(ch,q.parse(data)[1])
    def test_non_quantized_refused(self):
        with self.assertRaises(ValueError):q.add_extension(fixture(False))
    def test_existing_extension_refused(self):
        candidate,_=q.add_extension(fixture())
        with self.assertRaises(ValueError):q.add_extension(candidate)
    def test_malformed_refused(self):
        with self.assertRaises(ValueError):q.add_extension(b'bad')
    def scenario(self,td):
        root=Path(td)/'repo';root.mkdir();out=Path(td)/'out';out.mkdir();p=root/'assets/a.glb';p.parent.mkdir();p.write_bytes(fixture())
        subprocess.run(['git','init','-q',str(root)],check=True)
        subprocess.run(['git','-C',str(root),'add','assets/a.glb'],check=True)
        subprocess.run(['git','-C',str(root),'-c','user.name=QA','-c','user.email=qa@example.invalid','commit','-qm','fixture'],check=True)
        head=subprocess.check_output(['git','-C',str(root),'rev-parse','HEAD'],text=True).strip()
        sha=hashlib.sha256(p.read_bytes()).hexdigest();entry={'path':'assets/a.glb','sha256':sha,'errors':1}
        report={'rows':[{**entry,'truncated':False,'codes':{q.FORMAT:1}}]};allow={'schema':1,'release':head,'entries':[entry]}
        return root,out,p,report,allow
    def test_explicit_allowlist_candidate_preserves_source(self):
        with tempfile.TemporaryDirectory() as td:
            root,out,p,r,a=self.scenario(td);data=p.read_bytes();d=q.audit(root,r,out,a)
            self.assertEqual(len(d['candidates']),1);self.assertEqual(p.read_bytes(),data)
            self.assertTrue((out/'assets/a.glb').is_file())
    def test_release_and_source_sha_gate(self):
        with tempfile.TemporaryDirectory() as td:
            root,out,p,r,a=self.scenario(td);wrong={**a,'release':'f'*40}
            with self.assertRaises(ValueError):q.audit(root,r,out,wrong)
            p.write_bytes(fixture(False))
            with self.assertRaises(ValueError):q.audit(root,r,out,a)
            self.assertEqual(list(out.iterdir()),[])
    def test_nonformat_row_refused(self):
        with tempfile.TemporaryDirectory() as td:
            root,out,p,r,a=self.scenario(td);r['rows'][0]['codes']={'ACCESSOR_VECTOR3_NON_UNIT':1}
            with self.assertRaises(ValueError):q.audit(root,r,out,a)
            self.assertEqual(list(out.iterdir()),[])
    def test_output_not_empty(self):
        with tempfile.TemporaryDirectory() as td:
            root,out,p,r,a=self.scenario(td);(out/'existing').write_text('x')
            with self.assertRaises(ValueError):q.audit(root,r,out,a)
if __name__=='__main__':unittest.main()
