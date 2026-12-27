import unittest,tempfile,shutil
from pathlib import Path
from toolchain_contract import inspect,report,R
ROOT=Path(__file__).resolve().parents[2]
FILES=[R+'mise.toml',R+'pyproject.toml',R+'uv.lock','.github/workflows/repo-excellence-200.yml','.github/workflows/check.yml','.github/workflows/repo-integrity-reusable.yml']
class Fixtures(unittest.TestCase):
 def setUp(self):
  self.t=tempfile.TemporaryDirectory();self.root=Path(self.t.name)
  for f in FILES:
   dest=self.root/f;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(ROOT/f,dest)
 def tearDown(self):self.t.cleanup()
 def mutate(self,f,a,b):
  p=self.root/f;s=p.read_text();assert a in s;p.write_text(s.replace(a,b,1))
 def test_actual(self):self.assertTrue(inspect(self.root)['pass'])
 def test_node_drift(self):
  self.mutate('.github/workflows/repo-excellence-200.yml',"'24.24.0'","'24.24.1'");self.assertIn('quality_workflow_node_drift',inspect(self.root)['issues'])
 def test_unpinned(self):
  self.mutate(R+'pyproject.toml','playwright==1.62.0','playwright>=1.62.0');self.assertIn('unpinned_dependency',inspect(self.root)['issues'])
 def test_lock_mismatch(self):
  self.mutate(R+'uv.lock','version = "1.62.0"','version = "1.62.1"');self.assertIn('lock_mismatch:playwright',inspect(self.root)['issues'])
 def test_legacy_reusable_major(self):
  self.mutate('.github/workflows/repo-integrity-reusable.yml',"node-version: '20'","node-version: '24'");self.assertIn('repo-integrity-reusable_node_major_drift',inspect(self.root)['issues'])
 def test_static_never_calls_runtime(self):
  from unittest.mock import patch
  with patch('toolchain_contract.runtime',side_effect=AssertionError('must not execute')):self.assertTrue(report(self.root)['pass'])
if __name__=='__main__':unittest.main()
