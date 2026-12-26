#!/usr/bin/env python3
import json,struct,unittest
from assets_normal_audit import audit

def fixture(indices=(0,1,2,3,2,1), alias=False, missing_indices=False, degenerate=False):
    pos=[(0.,0.,0.),(1.,0.,0.),(0.,0. if degenerate else 1.,0.),(0.,0.,0.)]
    nor=[(0.,0.,0.),(0.,0.,1.),(0.,0.,1.),(0.,0.,0.)]
    bin=b'';views=[];acc=[]
    def a(data, fmt, ct, ty):
        nonlocal bin
        off=len(bin);q=b''.join(struct.pack(fmt,*x) for x in data)
        views.append({"buffer":0,"byteOffset":off,"byteLength":len(q)});bin+=q
        acc.append({"bufferView":len(views)-1,"componentType":ct,"type":ty,"count":len(data)})
        return len(acc)-1
    pi=a(pos,"<fff",5126,"VEC3");ni=a(nor,"<fff",5126,"VEC3");ii=a([(i,) for i in indices],"<H",5123,"SCALAR")
    attrs={"POSITION":pi,"NORMAL":ni};p={"attributes":attrs}
    if not missing_indices:p["indices"]=ii
    if alias:acc.append(dict(acc[ni]))
    j={"asset":{"version":"2.0"},"accessors":acc,"bufferViews":views,"buffers":[{"byteLength":len(bin)}],"meshes":[{"primitives":[p]}]}
    t=json.dumps(j).encode();t+=b" "*(-len(t)%4);bin+=b"\0"*(-len(bin)%4)
    return struct.pack("<4sII",b"glTF",2,28+len(t)+len(bin))+struct.pack("<I4s",len(t),b"JSON")+t+struct.pack("<I4s",len(bin),b"BIN\0")+bin
class Test(unittest.TestCase):
    def test_opposite(self):
        d=audit(fixture());self.assertEqual(d["zero_normal_unique_count"],2);self.assertEqual(d["referenced_rows"],2)
        self.assertEqual(d["opposite_winding_nondegenerate_rows"],2);self.assertFalse(d["replacement_permitted"])
    def test_unreferenced(self):
        d=audit(fixture(indices=(0,1,2)));self.assertEqual(d["unreferenced_rows"],1)
        self.assertEqual(d["opposite_winding_nondegenerate_rows"],0);self.assertFalse(d["replacement_permitted"])
    def test_degenerate_not_proof(self):
        d=audit(fixture(degenerate=True));self.assertEqual(d["opposite_winding_nondegenerate_rows"],0)
    def test_alias(self):
        d=audit(fixture(alias=True));self.assertEqual(d["accessor_consumers"][1]["possible_overlapping_accessor_views"],[3])
    def test_nonindexed_incomplete(self):
        with self.assertRaises(ValueError):audit(fixture(missing_indices=True))
    def test_invalid_index(self):
        with self.assertRaises(ValueError):audit(fixture(indices=(0,1,8)))
    def test_truncated(self):
        with self.assertRaises(ValueError):audit(fixture()[:-1])
if __name__=="__main__":unittest.main()
