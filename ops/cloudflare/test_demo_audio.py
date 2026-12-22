"""Run: python3 -m unittest discover -s ops/cloudflare -p test_demo_audio.py"""
from pathlib import Path
import unittest

from demo_audio import BOOT, LEGACY_WAKE, apply_demo_audio

AUDIO = (Path(__file__).with_name("account") / "audio-wake.js").read_text(encoding="utf-8")
PREFIX = "const KM2D={}; const key='d2v1:';\n"
SUFFIX = BOOT + "\nconst enter=function(){};\n</body>"
OLD = LEGACY_WAKE + "\nfunction auWake(gesture){}\n"

class DemoAudio(unittest.TestCase):
    def test_applies_only_to_reviewed_span(self):
        packed = apply_demo_audio(PREFIX + OLD + SUFFIX, AUDIO)
        self.assertEqual(packed, PREFIX + AUDIO.rstrip() + "\n" + SUFFIX)
        self.assertEqual(packed.count("statechange"), 2)
        self.assertEqual(apply_demo_audio(packed, AUDIO), packed)

    def test_rejects_unknown_or_duplicate_structure(self):
        for html in (PREFIX + SUFFIX, PREFIX + OLD + OLD + SUFFIX,
                     PREFIX + OLD + BOOT + SUFFIX, PREFIX + BOOT + OLD,
                     PREFIX + OLD + " " * 9000 + SUFFIX,
                     PREFIX + OLD.replace(LEGACY_WAKE, "const wake10={};") + SUFFIX):
            with self.subTest(length=len(html)), self.assertRaises(ValueError):
                apply_demo_audio(html, AUDIO)

    def test_does_not_accept_unreviewed_source(self):
        with self.assertRaises(ValueError):
            apply_demo_audio(PREFIX + OLD + SUFFIX, "function auWake(gesture){}")
