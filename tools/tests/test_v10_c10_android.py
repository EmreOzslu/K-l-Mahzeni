#!/usr/bin/env python3
"""Host-only parser, zip and clock fixtures; not evidence from a phone."""
import json
from pathlib import Path
import tempfile
import unittest
from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED
from v10_c10_android import (PACKAGE, inspect_archive, select_device, thermal_status,
                              pid_set, gfx_summary, exit_records, run_probe)

PID=91825
GRAPHICS=f"""Applications Graphics Acceleration Info:
** Graphics info for pid {PID} [{PACKAGE}] **
Stats since: 123456780ns
Total frames rendered: 1200
Janky frames: 36 (3.00%)
Janky frames (legacy): 92 (7.67%)
95th percentile: 29ms
"""
EXITS=f"""ACTIVITY MANAGER PROCESS EXIT INFO
ApplicationExitInfo #0:
  timestamp=2026-12-23 08:02:04.123 pid={PID} realUid=918 uid=1
  process={PACKAGE}:renderer reason=5 (CRASH_NATIVE) subreason=0
  description=PRIVATE_SENTINEL
"""
class FakeClock:
    now=0.
    def clock(self):return self.now
    def sleep(self,d):self.now+=d
class FakeDevice:
    def __init__(self,kind):self.i=-1;self.kind=kind
    def sample(self):
        self.i+=1;i=self.i
        good={"running":True,"gfx":(PID,123,1000+100*i,20+2*i,20+i%2),
              "thermal":min(i//7,6),"exits":{}}
        if i>=10:good["exits"]=exit_records(EXITS)
        if self.kind=="reset" and i>=15:good["gfx"]=(PID+1,456,100*(i-15),2*(i-15),30)
        if self.kind=="missing" and i==5:good={"running":None,"gfx":None,"thermal":None,"exits":None}
        if self.kind=="unsupported":good["exits"]=None
        if self.kind=="updated_reason" and i>=20:good["exits"]=exit_records(EXITS.replace("reason=5","reason=4"))
        if self.kind=="interrupt" and i==6:raise KeyboardInterrupt
        return good

class Tests(unittest.TestCase):
    def test_device_selection(self):
        self.assertEqual(select_device("List of devices attached\nPRIVATE_SERIAL\tdevice\n"),"PRIVATE_SERIAL")
        for s in ("","PRIVATE_SERIAL device","List of devices attached\n","List of devices attached\nA unauthorized\n",
                  "List of devices attached\nA device\nB offline\n","List of devices attached\nA device\nB unknown\n"):
            with self.assertRaisesRegex(ValueError,"exactly one authorized"):select_device(s)
    def test_thermal_and_pid(self):
        for n in range(7):self.assertEqual(thermal_status(f"Thermal Status: {n}\n"),n)
        for s in ("Thermal Status: 7","unsupported","IsStatusOverride: true\nThermal Status: 0","HAL Ready: false\nThermal Status: 0","Thermal Status: 0\nThermal Status: 1"):self.assertIsNone(thermal_status(s))
        self.assertEqual(pid_set("123 456\n"),{123,456})
        self.assertEqual(pid_set(""),set());self.assertIsNone(pid_set("permission denied"))
    def test_gfx(self):
        self.assertEqual(gfx_summary(GRAPHICS,{PID}),(PID,123456780,1200,36,29))
        self.assertIsNone(gfx_summary(GRAPHICS,{PID+1}))
        self.assertIsNone(gfx_summary(GRAPHICS.replace("36 (3.00%)","1210 (99%)"),{PID}))
        self.assertIsNone(gfx_summary(GRAPHICS.replace(PACKAGE,"other"),{PID}))
        self.assertIsNone(gfx_summary(GRAPHICS*2,{PID}))
        self.assertEqual(gfx_summary(GRAPHICS.replace("Stats since: 123456780ns",""),{PID})[1],None)
    def test_exit_info(self):
        self.assertEqual(list(exit_records(EXITS).values()),[5])
        self.assertEqual(exit_records("No historical process exit reasons found."),{})
        self.assertIsNone(exit_records("Permission denied"))
        self.assertEqual(exit_records("ACTIVITY MANAGER PROCESS EXIT INFO (dumpsys activity exit-info)\nLast Timestamp of Persistence Into Persistent Storage: 1970-01-01 00:00:00.000"),{})
        self.assertIsNone(exit_records(EXITS.replace("reason=5","missing=5")))
        self.assertEqual(exit_records(EXITS.replace(PACKAGE,"other")),{})
    def test_schedule_and_privacy(self):
        c=FakeClock();r=run_probe(FakeDevice("ok"),c.clock,c.sleep)
        self.assertTrue(r["completed"]);self.assertTrue(r["diagnostic_coverage_complete"])
        self.assertEqual(len(r["samples"]),31);self.assertEqual(r["elapsed_s"],1800)
        self.assertEqual(r["gfx"]["covered_frame_count"],3000);self.assertEqual(r["gfx"]["covered_jank_count"],60)
        self.assertEqual(r["gfx"]["covered_jank_percent"],2);self.assertEqual(r["exits"]["new_reason_counts"],{5:1})
        self.assertEqual(r["thermal"]["max_status"],4)
        s=json.dumps(r)
        for secret in ("PRIVATE_SENTINEL",PACKAGE,str(PID),"2026-12-23","realUid"):self.assertNotIn(secret,s)
    def test_gaps_reset_and_interrupt(self):
        for kind in ("missing","reset","unsupported"):
            c=FakeClock();r=run_probe(FakeDevice(kind),c.clock,c.sleep)
            self.assertTrue(r["completed"]);self.assertFalse(r["diagnostic_coverage_complete"])
            if kind=="reset":
                self.assertEqual(r["gfx"]["counter_epoch_changes"],1)
                self.assertEqual(r["gfx"]["valid_intervals"],29)
            if kind=="missing":
                self.assertIsNone(r["samples"][5]["thermal_status"])
                self.assertIsNone(r["samples"][6]["gfx_frame_delta"])
            if kind=="unsupported":self.assertFalse(r["exits"]["baseline_available"])
        c=FakeClock();r=run_probe(FakeDevice("updated_reason"),c.clock,c.sleep)
        self.assertEqual(r["exits"]["new_reason_counts"],{4:1})
        c=FakeClock();r=run_probe(FakeDevice("interrupt"),c.clock,c.sleep)
        self.assertTrue(r["interrupted"]);self.assertFalse(r["completed"]);self.assertEqual(len(r["samples"]),6)
    def test_zip_and_lossless_trial(self):
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)/"f.apk"
            with ZipFile(p,"w") as z:
                z.writestr("assets/index.html",b"repeat"*10000,compress_type=ZIP_STORED)
                z.writestr("assets/assets/hero/a.glb",b"abc"*500,compress_type=ZIP_DEFLATED)
                z.writestr("classes.dex",b"dex",compress_type=ZIP_STORED)
            before=p.read_bytes();r=inspect_archive(p,True)
            self.assertEqual(p.read_bytes(),before)
            self.assertTrue(r["crc_verified"]);self.assertEqual(r["file_entries"],3)
            self.assertEqual(r["groups"]["game_html"]["stored_bytes"],60000)
            self.assertTrue(r["deflate_trial"]["byte_roundtrip_verified"])
            self.assertFalse(r["deflate_trial"]["is_signed_or_installable_apk"])
            self.assertLess(r["deflate_trial"]["hypothetical_payload_delta_bytes"],0)
if __name__=="__main__":unittest.main()
