CREATE TABLE IF NOT EXISTS observation_region (
 observation TEXT PRIMARY KEY REFERENCES observation, country TEXT NOT NULL CHECK(length(country)=2),
 evidence TEXT NOT NULL REFERENCES source
);
CREATE TABLE IF NOT EXISTS reported_share (
 id TEXT PRIMARY KEY, company TEXT NOT NULL REFERENCES company, material TEXT NOT NULL REFERENCES material,
 period TEXT NOT NULL, geography TEXT NOT NULL, basis TEXT NOT NULL, share REAL NOT NULL CHECK(share BETWEEN 0 AND 1),
 source TEXT NOT NULL REFERENCES source, locator TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS supply_link (
 id TEXT PRIMARY KEY, buyer TEXT NOT NULL REFERENCES company, supplier TEXT REFERENCES company, component TEXT NOT NULL,
 status TEXT NOT NULL, evidence TEXT REFERENCES source, detail TEXT NOT NULL
);
CREATE VIEW IF NOT EXISTS coverage AS SELECT d.*,coalesce(sum(s.attributable),0) attributed_t,
 d.amount-coalesce(sum(s.attributable),0) residual_t,
 coalesce(sum(s.attributable),0)/nullif(d.amount,0) coverage
 FROM denominator d LEFT JOIN production_shares s ON d.id=s.denominator GROUP BY d.id;
CREATE VIEW IF NOT EXISTS figure1_reference AS SELECT json_extract(r.payload,'$[2]') material_code,
 json_extract(r.payload,'$[5]') world_2024_reference_t, json_extract(r.payload,'$[6]') us_2024_demand_t,
 r.row_no,r.batch FROM raw_row r JOIN snapshot s ON s.batch=r.batch
 WHERE s.kind='paper supplement' AND r.sheet='Figure 1 - Summary';