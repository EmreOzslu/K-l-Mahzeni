import tempfile
import unittest
from pathlib import Path
import progress_dashboard as p
def ledger(first="V"):
    rows=[f"| {i} | {first if i==1 else 'B'} | Test | Note |" for i in range(1,201)]
    return f"{int(first=='V')} doğrulanmış yeni uygulama/denetim; 0 mevcut; 0 kısmi; {199+int(first=='B')} bekliyor.\n"+"\n".join(rows)
class Dashboard(unittest.TestCase):
    def test_counts(self):
        self.assertEqual(p.ledger_counts(ledger()),{"V":1,"E":0,"P":0,"B":199})
    def test_incorrect_duplicate_missing_count(self):
        for text in (ledger().replace("| 2 |", "| 1 |"),ledger().replace("199 bekliyor","198 bekliyor"),ledger().rsplit("\n",1)[0]):
            with self.assertRaises(ValueError):p.ledger_counts(text)
    def test_history_same_evidence_no_recount(self):
        with tempfile.TemporaryDirectory() as d:
            path=Path(d)/"h.json"
            row={"commit":"a"*40,"ledger_sha256":"b"*64,"tests":"UNKNOWN","workflow_security":"UNKNOWN","counts":{"V":1,"E":0,"P":0,"B":199}}
            self.assertTrue(p.append(path,row)["appended"]);self.assertFalse(p.append(path,row)["appended"])
            new={**row,"commit":"c"*40,"counts":{"V":2,"E":0,"P":0,"B":198}}
            self.assertEqual(p.append(path,new)["delta"],{"V":1,"E":0,"P":0,"B":-1})
if __name__=="__main__":unittest.main()
