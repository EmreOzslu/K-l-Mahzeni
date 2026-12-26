import copy
import unittest
from perf_natural10_v2_gate import assess_v2

def fixture():
    rows=[
      {"kind":"checkpoint","mode":"title","title":True},
      {"kind":"checkpoint","mode":"create","create":True},
      {"kind":"action","action":"enter synthetic character name"},
      {"kind":"action","action":"start adventure"},
      {"kind":"checkpoint","nearest":{"kind":"wp","well":True}},
      {"kind":"action","action":"key:f"},
      {"kind":"well-native-target","label":"Kül Kuyusu · Mahzene in"},
      {"kind":"panel-observed","npc_key":"wp","visible":True,"well_panel":True,"buttons":[{"text":"Mahzene in","disabled":False}]},
      {"kind":"action","action":"choose floor 1"},
      {"kind":"action","action":"descend via well menu"},
      {"kind":"checkpoint","zone":"dungeon","floor":1,"mode":"play","loading":False},
      {"kind":"action","action":"hold:Space,1"},
      {"kind":"action","action":"key:z"},
      {"kind":"checkpoint","kills":2},
      {"kind":"result","requested_seconds":600,"complete_wall_clock":True,"reason":"deadline","actions":7,"trusted_clicks":6,"host_only":True,"physical_fps_verified":False,"page_errors":0}]
    for i,r in enumerate(rows):r["elapsed_s"]=float(i*10)
    rows[-1]["elapsed_s"]=601.
    return rows

class V2Gate(unittest.TestCase):
    def test_transition_not_fabricated_click(self):
        code,_,e=assess_v2(fixture());self.assertEqual(code,"PASS")
        self.assertFalse(e["new_character_click_logged"]);self.assertTrue(e["title_to_create_transition_observed"])
        self.assertEqual(e["attack_controls_sent"],1);self.assertEqual(e["max_reported_kills"],2)
        self.assertFalse(e["loot_pickup_verified"])
    def test_missing_transition(self):
        r=fixture();r[1]["create"]=False;self.assertEqual(assess_v2(r)[0],"INCONCLUSIVE")
    def test_wrong_native_target(self):
        r=fixture();r[4]["nearest"]["well"]=False;self.assertEqual(assess_v2(r)[0],"INCONCLUSIVE")
    def test_wrong_npc(self):
        r=fixture();r[7]["npc_key"]="smith";self.assertEqual(assess_v2(r)[0],"INCONCLUSIVE")
    def test_hidden_or_disabled(self):
        r=fixture();r[7]["buttons"][0]["disabled"]=True;self.assertEqual(assess_v2(r)[0],"INCONCLUSIVE")
        r=fixture();r[7]["visible"]=False;self.assertEqual(assess_v2(r)[0],"INCONCLUSIVE")
    def test_loading_floor(self):
        r=fixture();r[10]["loading"]=True;self.assertEqual(assess_v2(r)[0],"INCONCLUSIVE")
    def test_short_or_error(self):
        r=fixture();r[-1]["elapsed_s"]=599;self.assertEqual(assess_v2(r)[0],"INCONCLUSIVE")
        r=fixture();r[10]["game_errors"]=1;self.assertEqual(assess_v2(r)[0],"FAIL")
    def test_no_physical_attestation(self):
        r=fixture();r[-1]["physical_fps_verified"]=True;self.assertEqual(assess_v2(r)[0],"INCONCLUSIVE")
    def test_order_invalid(self):
        r=fixture();r[8]["elapsed_s"]=0;self.assertEqual(assess_v2(r)[0],"INCONCLUSIVE")
if __name__=="__main__":unittest.main()
