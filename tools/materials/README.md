# Private materials research

This directory contains offline database tooling for the static site. Give the database a filesystem path in a restricted data directory outside every Git worktree and web root. Use the same private directory for the workbook export, review packs and cached evidence. Limit filesystem access to the research operator or backend service account. The CLI starts no web service.

## Load and verify

Use Python 3.10+ with SQLite JSON functions and openpyxl 3.1. On Windows, for example:

```powershell
python tools/materials/warehouse.py "$vault/production.sqlite3" --producers "$inputs/producers.xlsx" --supplement "$inputs/supplement.xlsx" --review "$vault/review.json"
python tools/materials/warehouse.py "$vault/production.sqlite3"
python -m unittest discover -s tools/materials -p "test_*.py"
```

Supply additional private packs by repeating `--review` in dependency order. A pack maps a permitted table name to arrays in the column order of its SQL schema. Run each import as one transaction. Reimporting identical rows is idempotent. Conflicting records cause rollback. Use a fresh observation ID and its `supersedes` field to correct a measurement, with allocations for the replacement. Use a new denominator ID for a revised statistical series. Compare coverage within a single denominator vintage.

The input workbook digest identifies a snapshot. Keep the original files with their digests for reproducibility. The staging ledger retains sheet names, row numbers and raw values. The active snapshot determines which producer rows appear in the audit. The paper's domestic comparison is demand.

Numbered SQL migrations are recorded by checksum. Append a new migration for schema changes. The private review packs can include source-file digests, row-level audit decisions, dated registry records and revised site coordinates.

## Query and export

`production_shares` calculates fractions from eligible annual amounts and allocations. `reported_share` retains alternative comparisons with their individual methods. `coverage` measures attribution within the calculated table only. `map_sites` returns one record per facility observation, including facilities with unknown coordinates. Filter by measure, period and location precision before drawing a map. Group output stays at company level until a facility split is documented.

`comparison_bounds` provides lower bounds and scenario estimates separately. A null upper bound is open. The inputs retain the period and conversion assumptions. The mine registry retains its native coordinates; only documented WGS84 locations enter the map view. A registry operating status is a lead for further research.

To generate the Excel workbook, install or otherwise provide `@oai/artifact-tool` and run:

```powershell
node tools/materials/export.mjs "$vault/production.sqlite3"
```

Set `ARTIFACT_NODE_MODULES` to an existing modules directory when the package is provided by an external runtime. The export reads SQLite in read-only mode and writes alongside the database. Tests use synthetic data in temporary directories.
