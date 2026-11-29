CREATE TABLE IF NOT EXISTS registry_site (
 registry TEXT NOT NULL REFERENCES source, external_id TEXT NOT NULL, as_of TEXT NOT NULL, site TEXT REFERENCES facility,
 name TEXT NOT NULL, operator TEXT, controller TEXT, state TEXT, county TEXT, industry TEXT, status TEXT, status_since TEXT,
 latitude_native REAL CHECK(latitude_native BETWEEN -90 AND 90), longitude_native REAL CHECK(longitude_native BETWEEN -180 AND 180),
 datum TEXT, PRIMARY KEY(registry,external_id,as_of)
);
CREATE TABLE IF NOT EXISTS location_revision (
 site TEXT NOT NULL REFERENCES facility, reviewed TEXT NOT NULL,
 latitude REAL NOT NULL CHECK(latitude BETWEEN -90 AND 90), longitude REAL NOT NULL CHECK(longitude BETWEEN -180 AND 180),
 precision TEXT NOT NULL CHECK(precision IN ('site','locality','region')), source TEXT NOT NULL REFERENCES source,
 locator TEXT NOT NULL, PRIMARY KEY(site,reviewed)
);
CREATE VIEW IF NOT EXISTS facility_locations AS
 SELECT f.id,f.name,f.local_name,f.country,f.region,f.address,coalesce(l.latitude,f.latitude) latitude,
 coalesce(l.longitude,f.longitude) longitude,coalesce(l.precision,f.precision) precision,
 coalesce(l.source,f.location_source) location_source,coalesce(l.reviewed,f.location_checked) location_checked,
 f.opened,f.closed FROM facility f LEFT JOIN location_revision l ON l.site=f.id AND l.reviewed=
 (SELECT max(r.reviewed) FROM location_revision r WHERE r.site=f.id);
DROP VIEW IF EXISTS map_sites;
CREATE VIEW map_sites AS SELECT f.*,o.id observation_id,o.material,o.stage,o.kind,o.period,o.amount,o.unit,o.source
 FROM facility_locations f LEFT JOIN current_observation o ON o.site=f.id;