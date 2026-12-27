import unittest
from assets_atlas_audit import embedded,check_rect,overlaps

class AtlasTest(unittest.TestCase):
    def test_edge(self):
        self.assertEqual(check_rect({'x':32,'y':32,'w':32,'h':32},64,64),(32,32,32,32))
    def test_full(self):
        self.assertEqual(check_rect({'x':0,'y':0,'w':64,'h':64},64,64),(0,0,64,64))
    def test_outside(self):
        with self.assertRaises(ValueError):check_rect({'x':33,'y':32,'w':32,'h':32},64,64)
    def test_degenerate_and_float(self):
        for r in [dict(x=-1,y=0,w=1,h=2),dict(x=0,y=0,w=0,h=1),dict(x=0.,y=0,w=1,h=1)]:
            with self.assertRaises(ValueError):check_rect(r,64,64)
    def test_alias_and_adjacent(self):
        self.assertEqual(overlaps({('a',(0,0,16,16)):['ownerA','ownerB'],('a',(16,0,16,16)):['ownerC']}),[])
    def test_partial_overlap(self):
        self.assertEqual(len(overlaps({('a',(0,0,16,16)):['a'],('a',(15,0,16,16)):['b'],('b',(0,0,16,16)):['c']})),1)
    def test_strict_literal(self):
        self.assertEqual(embedded('const x={"a":1};','x'),{'a':1})
        with self.assertRaises(ValueError):embedded('const y={};','x')

if __name__=='__main__':unittest.main()
