import math
import unittest
from perf_natural_first10 import choose_well_target,path_step

def fixture():
    return {"well":{"x":30,"z":31.3,"cx":30,"cz":26},"W":60,"H":60,"grid":[0]*(60*60),"inter":[{"x":30,"z":31.3,"kind":"wp"}]}

class WellRoute(unittest.TestCase):
    def test_native_priority_ring(self):
        z=fixture();p={"x":30,"z":32.8};x,y=choose_well_target(z,p)
        self.assertAlmostEqual(math.hypot(x-30,y-26),4.75)
        self.assertGreater(y,26)
    def test_avoid_rope_and_other_npc(self):
        z=fixture();p={"x":30,"z":32.8}
        z["inter"].append({"kind":"kb961","x":30,"z":30.75})
        x,y=choose_well_target(z,p)
        self.assertGreater(math.hypot(x-30,y-30.75),1.45)
    def test_do_not_repeat_failed_ring_point(self):
        z=fixture();p={"x":30,"z":32.8};a=choose_well_target(z,p);b=choose_well_target(z,p,[a])
        self.assertGreaterEqual(math.dist(a,b),.7)
    def test_blocked_point_avoided(self):
        z=fixture();p={"x":30,"z":32.8};a=choose_well_target(z,p)
        z["grid"][int(a[1])*60+int(a[0])]=1
        b=choose_well_target(z,p)
        self.assertNotEqual(a,b)
        self.assertEqual(z["grid"][int(b[1])*60+int(b[0])],0)
    def test_missing_center_backward_fallback(self):
        z=fixture();z["well"]={"x":30,"z":31.3};p={"x":30,"z":32.8}
        a=choose_well_target(z,p);self.assertAlmostEqual(math.hypot(a[0]-30,a[1]-26),4.75)
    def test_route_not_through_wall(self):
        z={"W":5,"H":5,"grid":[0]*25}
        z["grid"][2*5+2]=1
        p={"x":1.5,"z":2.5};a=path_step(z,p,(3.5,2.5),.5)
        self.assertNotEqual(a,(2.5,2.5))
        self.assertEqual(z["grid"][int(a[1])*5+int(a[0])],0)
if __name__=="__main__":unittest.main()
