import copy,os,subprocess,tempfile,unittest
from pathlib import Path
from workflow_integrity_contract import CHECK,CALLEE,CALLER,GUARD,load,verify
ROOT=Path(os.environ.get('KM_INTEGRITY_ROOT',Path(__file__).resolve().parents[2])); CAND=Path(os.environ.get('KM_INTEGRITY_CANDIDATE',ROOT))
class Fixtures(unittest.TestCase):
 def setUp(self):self.check=load(ROOT/CHECK);self.callee=load(CAND/CALLEE);self.caller=load(CAND/CALLER)
 def test_actual(self):self.assertTrue(verify(self.check,self.callee,self.caller)['ok'])
 def test_trigger(self):self.caller['on']['push']='';self.assertIn('caller_manual_only',verify(self.check,self.callee,self.caller)['errors'])
 def test_secrets(self):self.caller['jobs']['integrity']['secrets']='inherit';self.assertIn('local_static_call',verify(self.check,self.callee,self.caller)['errors'])
 def test_privileges(self):self.callee['permissions']['contents']='write';self.assertIn('workflow_least_privilege',verify(self.check,self.callee,self.caller)['errors'])
 def test_checkout_ref_override(self):self.callee['jobs']['integrity']['steps'][0]['with']['ref']='other';self.assertIn('checkout_scope',verify(self.check,self.callee,self.caller)['errors'])
 def test_mutable_pin(self):self.callee['jobs']['integrity']['steps'][1]['uses']='actions/setup-node@v4';self.assertIn('node_scope',verify(self.check,self.callee,self.caller)['errors'])
 def test_command_drift(self):self.callee['jobs']['integrity']['steps'][3]['run']='python3 tools/build.py';r=verify(self.check,self.callee,self.caller);self.assertIn('check_run_step_parity',r['errors']);self.assertIn('fixed_command_allowlist',r['errors'])
 def test_guard_drift(self):self.callee['jobs']['integrity']['steps'][2]['run']='true';self.assertIn('sha_guard',verify(self.check,self.callee,self.caller)['errors'])
 def test_actual_bash_sha(self):
  sha=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip()
  for supplied,wanted in ((sha,0),('0'*40,1),('invalid; echo unsafe',1),('',1)):
   result=subprocess.run(['/bin/bash','--noprofile','--norc','-c',GUARD],cwd=ROOT,env={'PATH':os.environ['PATH'],'GITHUB_SHA':supplied},capture_output=True,text=True)
   self.assertEqual(result.returncode,wanted);self.assertNotIn('unsafe',result.stdout)
if __name__=='__main__':unittest.main()
