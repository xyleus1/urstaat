CREATE TABLE IF NOT EXISTS import_batch (
 digest TEXT PRIMARY KEY, filename TEXT NOT NULL, imported_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS raw_row (
 batch TEXT NOT NULL REFERENCES import_batch, sheet TEXT NOT NULL, row_no INTEGER NOT NULL,
 payload TEXT NOT NULL CHECK(json_valid(payload)), PRIMARY KEY(batch,sheet,row_no)
);
CREATE TABLE IF NOT EXISTS material (name TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS company (id TEXT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS facility (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, local_name TEXT, country TEXT NOT NULL CHECK(length(country)=2),
 region TEXT, address TEXT, latitude REAL CHECK(latitude BETWEEN -90 AND 90),
 longitude REAL CHECK(longitude BETWEEN -180 AND 180), precision TEXT CHECK(precision IN ('site','locality','region')),
 location_source TEXT, location_checked TEXT, opened TEXT, closed TEXT,
 CHECK((latitude IS NULL)=(longitude IS NULL)),
 CHECK(latitude IS NULL OR (precision IS NOT NULL AND location_source IS NOT NULL AND location_checked IS NOT NULL))
);
CREATE TABLE IF NOT EXISTS alias (
 entity_kind TEXT NOT NULL CHECK(entity_kind IN ('company','facility')), entity_id TEXT NOT NULL,
 name TEXT NOT NULL, PRIMARY KEY(entity_kind,entity_id,name)
);
CREATE TABLE IF NOT EXISTS source (
 id TEXT PRIMARY KEY, title TEXT NOT NULL, url TEXT, locator TEXT
);
CREATE TABLE IF NOT EXISTS ownership (
 site TEXT NOT NULL REFERENCES facility, company TEXT NOT NULL REFERENCES company, role TEXT NOT NULL CHECK(role IN ('operator','owner')),
 starts TEXT NOT NULL, ends TEXT, fraction REAL CHECK(fraction BETWEEN 0 AND 1), evidence TEXT NOT NULL REFERENCES source,
 PRIMARY KEY(site,company,role,starts), CHECK(ends IS NULL OR ends>=starts)
);
CREATE TABLE IF NOT EXISTS observation (
 id TEXT PRIMARY KEY, material TEXT NOT NULL REFERENCES material, company TEXT REFERENCES company, site TEXT REFERENCES facility,
 stage TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('actual','capacity','sales','floor','estimate','inventory')),
 period TEXT NOT NULL, amount REAL NOT NULL CHECK(amount>=0), unit TEXT NOT NULL, source TEXT NOT NULL REFERENCES source,
 locator TEXT NOT NULL, method TEXT NOT NULL, supersedes TEXT UNIQUE REFERENCES observation
);
CREATE VIEW IF NOT EXISTS current_observation AS SELECT o.* FROM observation o
 WHERE NOT EXISTS (SELECT 1 FROM observation newer WHERE newer.supersedes=o.id);
CREATE TABLE IF NOT EXISTS denominator (
 id TEXT PRIMARY KEY, material TEXT NOT NULL REFERENCES material, stage TEXT NOT NULL, period TEXT NOT NULL,
 geography TEXT NOT NULL, unit TEXT NOT NULL, amount REAL CHECK(amount>=0), status TEXT NOT NULL,
 source TEXT NOT NULL REFERENCES source, locator TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS allocation (
 observation TEXT NOT NULL REFERENCES observation, denominator TEXT NOT NULL REFERENCES denominator,
 company TEXT NOT NULL REFERENCES company, fraction REAL NOT NULL CHECK(fraction>0 AND fraction<=1),
 evidence TEXT NOT NULL REFERENCES source, PRIMARY KEY(observation,denominator,company)
);
CREATE VIEW IF NOT EXISTS production_shares AS SELECT d.id denominator,d.material,d.stage,d.period,d.geography,
 a.company,SUM(o.amount*a.fraction) attributable,d.unit,d.amount total,
 SUM(o.amount*a.fraction)/NULLIF(d.amount,0) share
 FROM allocation a JOIN current_observation o ON a.observation=o.id JOIN denominator d ON a.denominator=d.id
 WHERE o.material=d.material AND o.period=d.period AND o.unit=d.unit AND o.stage=d.stage AND o.kind IN ('actual','estimate')
 GROUP BY d.id,a.company;
CREATE TABLE IF NOT EXISTS named_lead (
 spelling TEXT PRIMARY KEY, candidate TEXT, role TEXT NOT NULL, disposition TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS research_item (
 id TEXT PRIMARY KEY, category TEXT NOT NULL, material TEXT REFERENCES material, detail TEXT NOT NULL, evidence TEXT REFERENCES source
);
CREATE TABLE IF NOT EXISTS snapshot (kind TEXT PRIMARY KEY, batch TEXT NOT NULL REFERENCES import_batch);
CREATE VIEW IF NOT EXISTS seed_records AS SELECT r.sheet,r.row_no,r.payload,r.batch FROM raw_row r
 JOIN snapshot s ON s.batch=r.batch WHERE s.kind='producer workbook';
CREATE VIEW IF NOT EXISTS company_evidence AS SELECT row_no,
 json_extract(payload,'$[0]') material,json_extract(payload,'$[1]') company,
 json_extract(payload,'$[3]') amount,json_extract(payload,'$[4]') unit,
 json_extract(payload,'$[5]') source_share,json_extract(payload,'$[6]') source_total,
 json_extract(payload,'$[7]') period,json_extract(payload,'$[10]') basis,
 json_extract(payload,'$[11]') qualification,json_extract(payload,'$[13]') source_ids
 FROM seed_records WHERE sheet='Producers';
CREATE VIEW IF NOT EXISTS map_sites AS SELECT f.*,o.id observation_id,o.material,o.stage,o.kind,o.period,o.amount,o.unit,o.source
 FROM facility f LEFT JOIN current_observation o ON o.site=f.id;