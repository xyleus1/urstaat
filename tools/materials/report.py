"""Write private workbook tables as JSON to stdout for the Excel renderer."""
import json
import sqlite3
import sys
from pathlib import Path
from warehouse import private_path


def table(db, query):
    cur=db.execute(query)
    return [[col[0] for col in cur.description], *map(list,cur)]


def build(db):
    report={}
    report["Material summaries"]=table(db,"""SELECT json_extract(payload,'$[0]') Material,
     json_extract(payload,'$[2]') 'Source assessment',json_extract(payload,'$[3]') 'Companies and evidence',
     json_extract(payload,'$[4]') 'Limits of comparison',json_extract(payload,'$[6]') 'Evidence IDs'
     FROM seed_records WHERE sheet='Supply map' ORDER BY row_no""")
    report["Material summaries"][0].extend(["U.S. production, 2025", "U.S. companies with calculated shares, 2025",
                                           "Additional reviewed findings", "Next record needed"])
    for row in report["Material summaries"][1:]:
        material=row[0]
        denom=db.execute("SELECT amount,status FROM denominator WHERE geography='US' AND material=? AND period='2025'",(material,)).fetchone()
        shares=db.execute("""SELECT c.name,share FROM production_shares s JOIN company c ON c.id=s.company
                             WHERE geography='US' AND material=? AND period='2025' ORDER BY share DESC""",(material,)).fetchall()
        item=db.execute("""SELECT detail FROM research_item WHERE material=? AND category IN
          ('Reconciliation','Bound','Independent back-test','Plant reconciliation','Evidence gap','Conflicting national estimates','U.S. operator')
          ORDER BY id""",(material,)).fetchall()
        route=db.execute("SELECT json_extract(payload,'$[1]') FROM seed_records WHERE sheet='Research routes' AND json_extract(payload,'$[0]')=?", (material,)).fetchone()
        total = 'Unresolved' if not denom else (denom[1] if denom[0] is None else f'{denom[0]:,.2f} t ({denom[1]})')
        row.extend([total,', '.join(f'{name} {share:.2%}' for name,share in shares) or 'See U.S. evidence and reported comparisons',
                    ' '.join(r[0] for r in item),route[0] if route else None])
    report["Calculated shares"]=table(db,"""SELECT s.material Material,s.period Year,s.geography Geography,c.name Company,
     s.stage Stage,s.attributable 'Attributed tonnes',s.total 'Total tonnes',s.share Share,
     group_concat(o.id,', ') 'Numerator records',s.denominator 'Denominator ID'
     FROM production_shares s JOIN company c ON c.id=s.company JOIN allocation a ON a.company=s.company
     AND a.denominator=s.denominator JOIN current_observation o ON a.observation=o.id
     GROUP BY s.denominator,s.company ORDER BY s.material,s.period,s.geography,s.share DESC""")
    report["Reported comparisons"]=table(db,"""SELECT r.material Material,r.period Period,r.geography Geography,c.name Company,
     r.basis Basis,r.share Share,r.source Source,r.locator Qualification FROM reported_share r JOIN company c ON c.id=r.company
     ORDER BY Material,Period,Share DESC""")
    report["Coverage"]=table(db,"""SELECT material Material,period Year,geography Geography,stage Stage,amount 'Total tonnes',
     attributed_t 'Equity tonnes in calculated table',residual_t 'Outside calculated table',coverage 'Fraction attributed',
     status Status,source Source,locator Locator FROM coverage ORDER BY Material,Year,Geography""")
    report["Bounds and paper estimates"]=table(db,"""SELECT b.material Material,c.name Company,b.period Period,
     comparison_year 'Comparison year',numerator Amount,unit Unit,denominator_t 'Reference tonnes',
     multiplier_low 'Low conversion',multiplier_high 'High conversion',low_share 'Lower share',high_share 'Upper share',
     basis Basis,detail Interpretation,source Source,denominator_source 'Reference source'
     FROM comparison_bounds b JOIN company c ON c.id=b.company ORDER BY Material,Company""")
    report["Seed producer audit"]=table(db,"SELECT * FROM current_seed_audit ORDER BY row_no")
    report["Evidence ledger"]=table(db,"""SELECT o.id ID,o.material Material,c.name Company,f.name Facility,
      o.stage Stage,o.kind Measure,o.period Period,o.amount Amount,o.unit Unit,o.source Source,o.locator Locator,o.method Method
      FROM current_observation o LEFT JOIN company c ON c.id=o.company LEFT JOIN facility f ON f.id=o.site""")
    report["Facilities"]=table(db,"SELECT * FROM facility_locations")
    report["Mine registry checks"]=table(db,"SELECT * FROM registry_site ORDER BY industry,state,external_id")
    report["Property interests"]=table(db,"SELECT f.name Facility,c.name Company,r.role,r.fraction,r.starts,r.ends,r.evidence FROM ownership r JOIN facility f ON f.id=r.site JOIN company c ON c.id=r.company")
    report["US evidence and leads"]=table(db,"SELECT material,category,detail,evidence FROM research_item ORDER BY category,material")
    report["Robotics notes"]=table(db,"SELECT * FROM named_lead ORDER BY role,spelling")
    report["Supply links"]=table(db,"SELECT b.name buyer,c.name supplier,l.component,l.status,l.detail,l.evidence FROM supply_link l JOIN company b ON b.id=l.buyer LEFT JOIN company c ON c.id=l.supplier")
    report["Figure 1 reference"]=table(db,"SELECT material_code,world_2024_reference_t,us_2024_demand_t,row_no FROM figure1_reference ORDER BY row_no")
    for sheet,cols in [('Asset checks',['Material','Company','Operation','Period','Amount','Unit','Interpretation','Source','Evidence IDs']),
                       ('Research routes',['Material','Data gap','Public research','Commercial or direct route','Validation','Source','Evidence IDs'])]:
        report[sheet]=[cols]+[json.loads(raw) for raw, in db.execute("SELECT payload FROM seed_records WHERE sheet=? ORDER BY row_no",(sheet,))]
    report["Sources"]=table(db,"SELECT * FROM source ORDER BY id")
    report["Source archives"]=table(db,"SELECT * FROM source_copy ORDER BY source")
    return report


if __name__=='__main__':
    path=private_path(Path(sys.argv[1]))
    with sqlite3.connect(path.as_uri()+'?mode=ro',uri=True) as conn:
        sys.stdout.reconfigure(encoding='utf8')
        json.dump(build(conn),sys.stdout,ensure_ascii=False)
