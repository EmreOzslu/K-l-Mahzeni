import unittest
from perf_natural10_gate import assess

class NaturalGate(unittest.TestCase):
    def setUp(self):
        self.r={"kind":"result","requested_seconds":600,"elapsed_s":600.2,"complete_wall_clock":True,"reason":"deadline","actions":3,"trusted_clicks":4,"host_only":True,"physical_fps_verified":False,"page_errors":0}
        self.a=[{"kind":"action","action":k}for k in ["new character","start adventure","descend via well menu"]]
        self.c={"kind":"checkpoint","zone":"dungeon","mode":"play","floor":1,"loading":False,"game_errors":0}
    def test_scoped_pass(self):self.assertEqual(assess(self.a+[self.c,self.r])[0],"PASS")
    def test_loading_only(self):self.assertEqual(assess(self.a+[dict(self.c,loading=True),self.r])[0],"INCONCLUSIVE")
    def test_short(self):self.assertEqual(assess(self.a+[self.c,dict(self.r,elapsed_s=599)])[0],"INCONCLUSIVE")
    def test_runner_error(self):self.assertEqual(assess(self.a+[self.c,dict(self.r,reason="runner-TimeoutError")])[0],"INCONCLUSIVE")
    def test_game_error(self):self.assertEqual(assess(self.a+[dict(self.c,game_errors=1),self.r])[0],"FAIL")
    def test_page_error(self):self.assertEqual(assess(self.a+[self.c,dict(self.r,page_errors=1)])[0],"FAIL")
    def test_duplicate(self):self.assertEqual(assess(self.a+[self.c,self.r,self.r])[0],"INCONCLUSIVE")
    def test_fps_claim(self):self.assertEqual(assess(self.a+[self.c,dict(self.r,physical_fps_verified=True)])[0],"INCONCLUSIVE")

if __name__=="__main__":unittest.main()
