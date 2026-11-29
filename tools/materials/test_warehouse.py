import sqlite3
import tempfile
import unittest
from pathlib import Path
from warehouse import insert, migrate, private_path, validate


class WarehouseTest(unittest.TestCase):
    def setUp(self):
        self.db=sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        self.db.execute("PRAGMA foreign_keys=ON")
        migrate(self.db)
        self.db.execute("INSERT INTO source VALUES('s','source',NULL,'table')")
        self.db.execute("INSERT INTO material VALUES('m')")
        self.db.execute("INSERT INTO company VALUES('c','company')")
        self.db.execute("INSERT INTO denominator VALUES('d','m','mine','2024','WORLD','t',100,'estimated','s','table')")

    def record(self,kind="actual",key="o",supersedes=None):
        return [key,"m","c",None,"mine",kind,"2024",25,"t","s","p1","reported",supersedes]

    def allocate(self,key="o"):
        insert(self.db,"allocation",[key,"d","c",1,"s"])

    def test_duplicate_and_revision(self):
        for i in range(2):
            insert(self.db,"observation",self.record())
            self.allocate()
        self.assertEqual(self.db.execute("SELECT share FROM production_shares").fetchone()[0],.25)
        new=self.record(key="o2",supersedes="o")
        new[7]=30
        insert(self.db,"observation",new)
        self.allocate("o2")
        validate(self.db)
        self.assertEqual(self.db.execute("SELECT residual_t FROM coverage").fetchone()[0],70)
        with self.assertRaises(sqlite3.IntegrityError):
            insert(self.db,"observation",self.record(key="o2"))

    def test_capacity_rejected(self):
        insert(self.db,"observation",self.record(kind="capacity"))
        self.allocate()
        with self.assertRaisesRegex(ValueError,"incompatible allocation"):
            validate(self.db)

    def test_geography_required(self):
        insert(self.db,"observation",self.record())
        self.allocate()
        self.db.execute("UPDATE denominator SET geography='US'")
        with self.assertRaisesRegex(ValueError,"incompatible allocation"):
            validate(self.db)

    def test_private_location(self):
        with tempfile.TemporaryDirectory() as tmp:
            repo=Path(tmp)
            (repo/".git").mkdir()
            with self.assertRaises(ValueError):
                private_path(repo/"static"/"data.db")

    def test_migration_digest(self):
        migrate(self.db)
        self.db.execute("UPDATE migration SET sha256='changed' WHERE version='001'")
        with self.assertRaisesRegex(ValueError,"migration changed"):
            migrate(self.db)

    def test_monthly_floor(self):
        row=self.record(kind="floor")
        row[6]="2024-09"
        insert(self.db,"observation",row)
        insert(self.db,"bounded_comparison",["b","o","2024",100,"s",1,None,"annual floor","one month"])
        self.assertEqual(self.db.execute("SELECT low_share,high_share FROM comparison_bounds").fetchone(),(.25,None))
        self.assertFalse(self.db.execute("SELECT 1 FROM production_shares").fetchone())
