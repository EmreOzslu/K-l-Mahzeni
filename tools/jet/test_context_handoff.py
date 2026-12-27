"""Offline smoke contract; python3 tools/jet/test_context_handoff.py."""
import importlib.util
import json
import subprocess
import unittest
from pathlib import Path
from context_pack import pack, git
from failure_handoff import handoff

ROOT=Path(__file__).resolve().parents[2]
class JetContextTests(unittest.TestCase):
    def test_real_context_bound_and_candidates(self):
        r=pack(ROOT,'src/js/cekirdek/01_util.js',[], 'HEAD',4000)
        self.assertLessEqual(len(json.dumps(r,ensure_ascii=False,indent=2).encode()),4000)
        self.assertTrue(r['source_excerpts'])
        self.assertTrue(r['dependency_candidates'])
        self.assertTrue(r['test_candidates'])
        self.assertEqual(r['head'],git(ROOT,'rev-parse','HEAD').strip())
    def test_traversal_and_regex_rejected(self):
        with self.assertRaises(ValueError): pack(ROOT,'../secret',[],'HEAD',4000)
        with self.assertRaises(ValueError): pack(ROOT,'src/js/cekirdek/01_util.js',['.*'],'HEAD',4000)
class HandoffTests(unittest.TestCase):
    def setUp(self):
        rev=git(ROOT,'rev-parse','HEAD').strip()
        self.report={'schema':1,'commit':rev,'commit_after':rev,'worktree_clean':False,
                     'seed':123,'passed':0,'failed':1,'results':[{'id':'R200-test-runner','mode':'host','status':'failed','diagnostic':'SECRET','replay':'rm -rf /'}]}
    def test_arguments_regenerated_and_no_diagnostic(self):
        r=handoff(self.report,ROOT)
        self.assertEqual(r['cases'][0]['argv'],['node','tools/repo_excellence/test_runner.cjs','--suite','R200-test-runner','--seed','123'])
        self.assertNotIn('SECRET',json.dumps(r)); self.assertFalse(r['ready_exact_source'])
    def test_forged_suite_and_seed_rejected(self):
        self.report['results'][0]['id']='R200-fake;echo BAD'
        with self.assertRaises(ValueError): handoff(self.report,ROOT)
        self.report['seed']=-1
        with self.assertRaises(ValueError): handoff(self.report,ROOT)
    def test_browser_explicit_opt_in(self):
        self.report['results'][0].update(id='R200-mobile-browser',mode='browser')
        self.assertEqual(handoff(self.report,ROOT)['cases'][0]['argv'][-1],'--include-browser')
    def test_duplicate_suite_rejected(self):
        self.report['results']*=2
        self.report['failed']=2
        with self.assertRaises(ValueError): handoff(self.report,ROOT)
if __name__=='__main__': unittest.main(verbosity=2)
