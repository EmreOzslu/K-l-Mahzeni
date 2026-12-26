import unittest
from perf_phase_profile import profile_summary

class SummaryTest(unittest.TestCase):
    def test_distinguishes_self_inclusive_and_recursive_duplicates(self):
        def node(i,n,children=()):
            return {'id':i,'callFrame':{'functionName':n,'url':'http://local/index.html','lineNumber':9,'columnNumber':1},'children':list(children)}
        d={'nodes':[node(1,'root',[2]),node(2,'a',[3]),node(3,'a',[4]),node(4,'b')],'samples':[3,4,2],'timeDeltas':[1000,2000,3000],'startTime':0,'endTime':6000}
        r=profile_summary(d);own=dict(r['own_ms']);inc=dict(r['inclusive_ms'])
        self.assertEqual(sum(own.values()),6)
        self.assertEqual(own['a @index.html:10:2'],4)
        self.assertEqual(inc['a @index.html:10:2'],6)
        self.assertEqual(inc['b @index.html:10:2'],2)
        self.assertEqual(r['samples'],3)
    def test_empty(self):
        r=profile_summary({'nodes':[],'startTime':0,'endTime':0})
        self.assertEqual(r['own_ms'],[])
        self.assertEqual(r['samples'],0)
if __name__=='__main__':unittest.main()
