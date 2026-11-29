CREATE TABLE IF NOT EXISTS source_copy (
 source TEXT NOT NULL REFERENCES source, sha256 TEXT NOT NULL CHECK(length(sha256)=64),
 filename TEXT NOT NULL, retrieved_on TEXT NOT NULL, bytes INTEGER NOT NULL CHECK(bytes>0),
 PRIMARY KEY(source,sha256)
);
CREATE TABLE IF NOT EXISTS seed_audit (
 batch TEXT NOT NULL, sheet TEXT NOT NULL CHECK(sheet='Producers'), row_no INTEGER NOT NULL,
 status TEXT NOT NULL, evidence_type TEXT NOT NULL, reason TEXT NOT NULL,
 PRIMARY KEY(batch,sheet,row_no), FOREIGN KEY(batch,sheet,row_no) REFERENCES raw_row
);
CREATE VIEW IF NOT EXISTS current_seed_audit AS
 SELECT e.*,a.status,a.evidence_type,a.reason FROM company_evidence e LEFT JOIN seed_audit a
 ON a.batch=(SELECT batch FROM snapshot WHERE kind='producer workbook') AND a.row_no=e.row_no;