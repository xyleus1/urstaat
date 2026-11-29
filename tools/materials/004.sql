CREATE TABLE IF NOT EXISTS bounded_comparison (
 id TEXT PRIMARY KEY, observation TEXT NOT NULL REFERENCES observation, comparison_year TEXT NOT NULL,
 denominator_t REAL NOT NULL CHECK(denominator_t>0), denominator_source TEXT NOT NULL REFERENCES source,
 multiplier_low REAL NOT NULL CHECK(multiplier_low>=0), multiplier_high REAL CHECK(multiplier_high>=multiplier_low),
 basis TEXT NOT NULL, detail TEXT NOT NULL
);
CREATE VIEW IF NOT EXISTS comparison_bounds AS SELECT c.id,o.material,o.company,o.period,c.comparison_year,o.amount AS numerator,
 o.unit,c.denominator_t,c.multiplier_low,c.multiplier_high,o.amount*c.multiplier_low/c.denominator_t low_share,
 o.amount*c.multiplier_high/c.denominator_t high_share,c.basis,c.detail,o.source,c.denominator_source
 FROM bounded_comparison c JOIN current_observation o ON o.id=c.observation;