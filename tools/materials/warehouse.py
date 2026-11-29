"""Maintain the private robotics materials warehouse. No network listener."""
import argparse
import hashlib
import json
import os
import sqlite3
from pathlib import Path

MIGRATIONS = Path(__file__).resolve().parent
SHEETS = ("Supply map", "Producers", "Asset checks", "Figure 1 basis", "Research routes", "Sources")
TABLES = ("source", "material", "company", "facility", "alias", "ownership",
          "observation", "observation_region", "denominator", "allocation", "reported_share",
          "named_lead", "research_item", "supply_link", "source_copy", "seed_audit", "bounded_comparison",
          "registry_site", "location_revision")


def private_path(path):
    path = path.expanduser().resolve()
    if any((p / ".git").exists() for p in (path, *path.parents)):
        raise ValueError("Use a private data directory outside any Git worktree")
    return path


def insert(db, table, values):
    """Accept exact repeats, reject conflicting evidence instead of overwriting history."""
    columns = [r[1] for r in db.execute(f"PRAGMA table_info({table})")]
    if len(columns) != len(values):
        raise ValueError(f"Unexpected number of fields for {table}")
    fields = ",".join(columns)
    marks = ",".join("?" for _ in columns)
    where = " AND ".join(f"{c} IS ?" for c in columns)
    if not db.execute(f"SELECT 1 FROM {table} WHERE {where}", values).fetchone():
        db.execute(f"INSERT INTO {table} ({fields}) VALUES ({marks})", values)


def load_sheet(db, path, kind):
    from openpyxl import load_workbook
    from io import BytesIO
    data = path.read_bytes()
    digest = hashlib.sha256(data).hexdigest()
    if not db.execute("SELECT 1 FROM import_batch WHERE digest=?", (digest,)).fetchone():
        book = load_workbook(BytesIO(data), read_only=True, data_only=True)
        db.execute("INSERT INTO import_batch(digest,filename) VALUES(?,?)", (digest,path.name))
        if kind == "producer workbook":
            for sheet in SHEETS:
                for number, row in enumerate(book[sheet].values, 1):
                    if number < 5 or not row[0]:
                        continue
                    db.execute("INSERT INTO raw_row VALUES(?,?,?,?)",
                               (digest, sheet, number, json.dumps(row, ensure_ascii=False)))
            for r in list(book["Figure 1 basis"].values)[4:]:
                insert(db,"material",[r[0]])
            count = db.execute("SELECT count(*) FROM raw_row WHERE batch=? AND sheet='Figure 1 basis'", (digest,)).fetchone()[0]
            if count != 18:
                raise ValueError("Figure 1 material count changed")
        else:
            sheet = book["Figure 1 - Summary"]
            for n,row in enumerate(sheet.iter_rows(min_row=133,max_row=150,max_col=7,values_only=True),133):
                db.execute("INSERT INTO raw_row VALUES(?,?,?,?)", (digest,sheet.title,n,json.dumps(row)))
        book.close()
    db.execute("INSERT INTO snapshot VALUES(?,?) ON CONFLICT(kind) DO UPDATE SET batch=excluded.batch",(kind,digest))


def validate(db):
    checks = {
        "foreign keys": "PRAGMA foreign_key_check",
        "duplicate current site series": """SELECT site,material,stage,kind,period,unit FROM current_observation
         WHERE site IS NOT NULL GROUP BY site,material,stage,kind,period,unit HAVING count(*)>1""",
        "incompatible allocation": """SELECT a.observation FROM allocation a JOIN observation o ON a.observation=o.id
          JOIN denominator d ON d.id=a.denominator LEFT JOIN facility f ON f.id=o.site
          LEFT JOIN observation_region g ON g.observation=o.id
          WHERE (o.material,o.stage,o.period,o.unit)!=(d.material,d.stage,d.period,d.unit)
          OR o.kind NOT IN ('actual','estimate') OR d.amount IS NULL OR d.amount=0
          OR (d.geography!='WORLD' AND coalesce(f.country,g.country) IS NOT d.geography)""",
        "overallocated output": """SELECT observation FROM allocation GROUP BY observation,denominator
          HAVING sum(fraction)>1.000001""",
        "overallocated denominator": "SELECT denominator FROM production_shares GROUP BY denominator HAVING sum(share)>1.000001",
        "unknown alias": """SELECT a.name FROM alias a LEFT JOIN company c ON c.id=a.entity_id
            LEFT JOIN facility f ON f.id=a.entity_id WHERE (a.entity_kind='company' AND c.id IS NULL)
            OR (a.entity_kind='facility' AND f.id IS NULL)""",
        "overlapping ownership": """SELECT a.site FROM ownership a JOIN ownership b ON b.site=a.site
            AND b.role='owner' AND b.starts<=a.starts AND coalesce(b.ends,'9999-12-31')>=a.starts
            WHERE a.role='owner' GROUP BY a.site,a.starts,a.company HAVING sum(b.fraction)>1.000001""",
        "mismatched supersession": """SELECT old.id FROM observation old JOIN observation new ON new.supersedes=old.id
            WHERE (new.material,new.stage,new.period,new.kind,new.unit) !=
            (old.material,old.stage,old.period,old.kind,old.unit)
            OR new.site IS NOT old.site OR new.company IS NOT old.company""",
    }
    for label,sql in checks.items():
        bad = db.execute(sql).fetchone()
        if bad:
            raise ValueError(f"{label}: {bad}")
    sources = {json.loads(row[0])[0] for row in db.execute("SELECT payload FROM seed_records WHERE sheet='Sources'")}
    for sheet,row_no,raw in db.execute("SELECT sheet,row_no,payload FROM seed_records WHERE sheet!='Sources'"):
        refs = json.loads(raw)[-1]
        if refs:
            missing = {v.strip() for v in refs.split('·')} - sources
            if missing:
                raise ValueError(f"{sheet}:{row_no} unknown sources: {missing}")


def migrate(db):
    db.execute("CREATE TABLE IF NOT EXISTS migration(version TEXT PRIMARY KEY, sha256 TEXT NOT NULL)")
    for path in sorted(MIGRATIONS.glob("[0-9][0-9][0-9].sql")):
        sql=path.read_text(encoding="utf8")
        digest=hashlib.sha256(sql.encode("utf8")).hexdigest()
        prior=db.execute("SELECT sha256 FROM migration WHERE version=?",(path.stem,)).fetchone()
        if prior:
            if prior[0]!=digest:
                raise ValueError(f"Previously applied migration changed: {path.name}")
            continue
        statement=""
        for line in sql.splitlines(keepends=True):
            statement+=line
            if sqlite3.complete_statement(statement):
                db.execute(statement)
                statement=""
        if statement.strip():
            raise ValueError(f"Incomplete SQL in {path.name}")
        db.execute("INSERT INTO migration VALUES(?,?)",(path.stem,digest))


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("database",type=Path)
    parser.add_argument("--producers",type=Path)
    parser.add_argument("--supplement",type=Path)
    parser.add_argument("--review",type=Path,action="append",default=[])
    args=parser.parse_args()
    os.umask(0o077)
    dest=private_path(args.database)
    dest.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
    with sqlite3.connect(dest,timeout=30) as db:
        db.execute("PRAGMA foreign_keys=ON")
        db.execute("BEGIN IMMEDIATE")
        migrate(db)
        for f,kind in ((args.producers,"producer workbook"),(args.supplement,"paper supplement")):
            if f:
                load_sheet(db,f,kind)
        for filename in args.review:
            pack=json.loads(filename.read_text(encoding="utf8"))
            unknown=set(pack)-set(TABLES)
            if unknown:
                raise ValueError(f"Unrecognized tables: {unknown}")
            for table in TABLES:
                for row in pack.get(table,[]):
                    insert(db,table,row)
        validate(db)
        print("Producer records:",db.execute("SELECT count(*) FROM company_evidence").fetchone()[0])
        print("Reviewed observations:",db.execute("SELECT count(*) FROM current_observation").fetchone()[0])


if __name__=="__main__":
    main()
