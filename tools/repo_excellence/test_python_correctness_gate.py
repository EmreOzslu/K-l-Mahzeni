#!/usr/bin/env python3
import os
from pathlib import Path
import tempfile
import unittest
from python_correctness_gate import compare,scan,baseline,filenames,git
import subprocess

RUFF=Path(os.environ['KM_RUFF_BIN']).resolve() if 'KM_RUFF_BIN' in os.environ else None
@unittest.skipUnless(RUFF and RUFF.is_file(),'set KM_RUFF_BIN to checksum-verified Ruff 0.13.2')
class Fixtures(unittest.TestCase):
    def setUp(self):self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name);(self.root/'tools').mkdir();self.p=self.root/'tools/x.py'
    def tearDown(self):self.tmp.cleanup()
    def check(self,s):self.p.write_text(s);return scan(self.root,['tools/x.py'],RUFF)
    def test_clean(self):self.assertEqual(self.check('x=1\nprint(x)\n')['finding_count'],0)
    def test_undefined_and_shift(self):
        a=self.check('print(ghost)\n');b=self.check('# header\nprint(ghost)\n');self.assertEqual(a['by_code'],{'F821':1});self.assertFalse(compare(a,b))
    def test_new_and_duplicate(self):
        a=self.check('print(ghost)\n');b=self.check('print(ghost)\nprint(ghost)\nprint(new_value)\n');self.assertEqual(len(compare(a,b)),2)
    def test_fixed(self):a=self.check('print(ghost)\n');self.assertFalse(compare(a,self.check('ghost=1\nprint(ghost)\n')))
    def test_secret_message_not_output(self):a=self.check('print(UNREVIEWED_IDENTIFIER)\n');self.assertNotIn('UNREVIEWED_IDENTIFIER',str(a))
    def test_parse(self):self.assertGreater(self.check('def invalid(:\n')['by_code'].get('invalid-syntax',0),0)
    def test_git_baseline(self):
        git(self.root,'init','-q');self.p.write_text('print(ghost)\n');git(self.root,'add','tools/x.py');git(self.root,'-c','user.name=fixture','-c','user.email=fixture@example.invalid','commit','-qm','fixture')
        old=baseline(self.root,'HEAD',RUFF);self.p.write_text('print(ghost)\nprint(other)\n');new=scan(self.root,filenames(self.root),RUFF);self.assertEqual(len(compare(old,new)),1)
    def test_symlink_refused(self):
        self.p.symlink_to('/etc/passwd');self.assertRaises(ValueError,scan,self.root,['tools/x.py'],RUFF)
if __name__=='__main__':unittest.main()
