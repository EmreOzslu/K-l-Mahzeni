#!/usr/bin/env python3
import io,struct,unittest,zlib
from PIL import Image
from assets_lossless_stage import parse_png,png_pack,parse_webp,webp_pack,select
from assets_lossless_report import report
class Tests(unittest.TestCase):
    def test_png_identity(self):
        b=io.BytesIO();Image.new("RGBA",(8,8),(1,2,3,4)).save(b,"PNG",compress_level=0)
        d=b.getvalue();self.assertEqual(png_pack(parse_png(d)),d)
        r,c=select("assets/ui/npc-dialog-arc1/test.png",d)
        self.assertTrue(all(x["rgba_exact"] for x in r["attempts"]))
        self.assertEqual([x for x in parse_png(d) if x[0]!=b"IDAT"],[x for x in parse_png(c or d) if x[0]!=b"IDAT"])
    def test_png_metadata_rejected(self):
        b=io.BytesIO();Image.new("RGBA",(2,2)).save(b,"PNG");ch=parse_png(b.getvalue())
        with self.assertRaises(ValueError):parse_png(png_pack([ch[0],(b"iCCP",b"x"),*ch[1:]]))
    def test_png_crc_rejected(self):
        b=io.BytesIO();Image.new("RGBA",(2,2)).save(b,"PNG");d=bytearray(b.getvalue());d[-1]^=1
        with self.assertRaises(ValueError):parse_png(d)
    def test_webp_original_bitstream(self):
        b=io.BytesIO();Image.new("RGBA",(7,7),(20,40,60,80)).save(b,"WebP",quality=80)
        d=b.getvalue();self.assertEqual(webp_pack(parse_webp(d)),d)
        r,c=select("assets/kulsoy1135/test.webp",d)
        self.assertTrue(all(x["rgba_exact"] for x in r["attempts"]))
        self.assertEqual([x for x in parse_webp(d) if x[0]!=b"ALPH"],[x for x in parse_webp(c or d) if x[0]!=b"ALPH"])
    def test_riff_corrupt(self):
        with self.assertRaises(ValueError):parse_webp(b"RIFF"+struct.pack("<I",123)+b"WEBP")
    def test_report_release(self):
        with self.assertRaises(ValueError):report({"release":"a","schema":1},{"release":"b","schema":1})
    def test_report_profiles(self):
        with self.assertRaises(ValueError):report({"release":"a","schema":1,"rows":[],"candidates":0},{"release":"a","schema":1,"candidate_count":0,"profiles":[]})
if __name__=="__main__":unittest.main()
