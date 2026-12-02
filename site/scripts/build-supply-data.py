#!/usr/bin/env python3
"""Export a curated, public supply atlas from the private, read-only warehouse.

No raw research leads, contacts, workbook payloads or database files are copied.
Only explicitly selected quantitative cohorts are eligible for proportional marks.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import os
import re
import sqlite3
from pathlib import Path

SITE = Path(__file__).resolve().parents[1]
RELEASE = SITE.parent
DEFAULT_DB = Path(os.environ.get("LOCALAPPDATA", Path.home() / "AppData/Local")) / "Urstaat/materials/production.sqlite3"

# These four categories come from Ku & Greig, supplementary Figure 1, rows133–150.
GROUPS = [
    {"id": "motor-drive", "label": "Motor / drive"},
    {"id": "energy-storage", "label": "Energy storage"},
    {"id": "electronics", "label": "Electronics"},
    {"id": "body-frame", "label": "Body / frame"},
]
META = [
    ("neodymium-praseodymium", "Neodymium + praseodymium", "Nd / Pr", "motor-drive", "Permanent-magnet materials in motors and drives.", "Selected separated oxide output is available; a compatible observed world NdPr denominator is not.", "Separated NdPr oxide"),
    ("copper", "Copper", "Cu", "motor-drive", "Conductive material used in motor windings and electrical connections.", "Shares use attributable mine output. A company's global portfolio is not the output of one factory.", "Attributable mine copper"),
    ("lithium", "Lithium", "Li", "energy-storage", "Used in rechargeable battery materials.", "The cohort uses attributable mine and brine production; lithium content and lithium-carbonate equivalent must remain distinct.", "Attributable mine / brine lithium"),
    ("cobalt", "Cobalt", "Co", "energy-storage", "Used in battery cathode materials.", "Attributable company quantities are rebased to the same USGS world mine total; these differ from the source's original percentages.", "Attributable mine cobalt"),
    ("nickel", "Nickel", "Ni", "energy-storage", "Used in battery cathode materials.", "This comparison covers primary finished nickel, including products that are not battery-grade nickel.", "Primary finished nickel"),
    ("manganese", "Manganese", "Mn", "energy-storage", "Used in battery cathode materials.", "Comilog's all-ore share and its group's high-grade market share use different denominators. Only the all-ore comparison is shown.", "All manganese ore"),
    ("natural-graphite", "Natural graphite", "C", "energy-storage", "Used in battery anodes.", "World shares use company tonnages and the 1.6 million-tonne reference, not percentages of the five-company subtotal.", "Mined natural graphite"),
    ("silver", "Silver", "Ag", "electronics", "Used in electrical contacts and conductive materials.", "Producer-survey comparisons include reporting differences between mine, payable and refined output; the source qualification remains attached.", "Silver producer survey"),
    ("arsenic", "Arsenic", "As", "electronics", "Used in compound semiconductor materials.", "Trioxide, contained arsenic and semiconductor-grade arsenic are different stages. Comparable company shares are unavailable.", "Arsenic trioxide"),
    ("gallium", "Gallium", "Ga", "electronics", "A semiconductor material used in electronics.", "Three operating subsidiaries disclose actual 2024 metal output. They belong to one controlled group; the parent is not counted again.", "Primary low-purity gallium"),
    ("germanium", "Germanium", "Ge", "electronics", "Used in semiconductor and optical components.", "Available company disclosures mix product, contained metal and captive or toll processing. They do not form an additive market-share comparison.", "Germanium products"),
    ("indium", "Indium", "In", "electronics", "Used in electronic materials and conductive coatings.", "Only one aligned company observation is available for each year. The 2024 and 2025 observations are not a same-year cohort.", "Refined indium"),
    ("platinum", "Platinum", "Pt", "electronics", "Used in electronic components and sensing materials.", "These are refined-output shares; refinery throughput can include third-party material and is not mine ownership.", "Refined platinum"),
    ("ruthenium", "Ruthenium", "Ru", "electronics", "Used in electrical contacts and electronic materials.", "Shares are SFA's source-reported primary-producer estimates for 2024.", "Primary ruthenium"),
    ("tantalum", "Tantalum", "Ta", "electronics", "Used in capacitors and electronic components.", "Company output is unresolved and artisanal production is incompletely represented by a corporate directory.", "Mine tantalum"),
    ("aluminum", "Aluminum", "Al", "body-frame", "Used in structural frames and housings.", "The cohort compares company-wide primary aluminum and alloy output. It does not allocate that production between individual smelters.", "Primary aluminum and alloys"),
    ("magnesium-metal", "Magnesium metal", "Mg", "body-frame", "Used in lightweight structural alloys.", "Monthly survey floors and installed capacity do not establish annual company production shares.", "Primary magnesium metal"),
    ("carbon-fiber", "Carbon fiber", "CF", "body-frame", "Used in structural composites.", "This view measures operating capacity, not production. Planned additions are excluded; Toray includes Zoltek once.", "Operating carbon-fiber capacity"),
]
GA_PARENT = {"id": "sanmenxia-aluminum", "name": "Sanmenxia Aluminum", "localName": "三门峡铝业", "sourceIds": ["GAAUD"]}
GA_SITES = {"xingan-gallium", "jinxin-rare-materials", "youying-gallium"}
MATERIAL_IDS = {name: mid for mid, name, *_ in META}
MATERIAL_STAGE_TYPES = {
    "neodymium-praseodymium": {"separation"}, "copper": {"mine"}, "lithium": {"mine"},
    "cobalt": {"mine"}, "nickel": {"refining", "smelting"}, "manganese": {"mine"},
    "natural-graphite": {"mine"}, "silver": {"mine", "refining"},
    "arsenic": {"primary-production", "refining"}, "gallium": {"primary-production"},
    "germanium": {"primary-production", "refining"}, "indium": {"refining"},
    "platinum": {"refining"}, "ruthenium": {"primary-production", "refining"},
    "tantalum": {"mine", "primary-production"}, "aluminum": {"smelting"},
    "magnesium-metal": {"primary-production", "smelting"}, "carbon-fiber": {"manufacturing"},
}
# Only explicit source-backed operating facts fill ownership-only facilities.
# Ownership by itself does not identify a material or a production stage.
OWNERSHIP_SITE_MATERIALS = {
    "tor-decatur": ("carbon-fiber", "manufacturing", "Carbon fiber", "TORUS"),
    "tor-spart": ("carbon-fiber", "manufacturing", "Carbon fiber", "TORUS"),
    "hex-slc": ("carbon-fiber", "manufacturing", "Carbon fiber", "HEXUS"),
    "massena": ("aluminum", "smelting", "Primary aluminum smelter", "ALCOA25"),
    "warrick": ("aluminum", "smelting", "Primary aluminum smelter", "ALCOA25"),
}
OBSERVATION_STAGE_TYPES = {
    "primary smelter Al": "smelting", "arsenic trioxide gross": "primary-production",
    "finished carbon fiber": "manufacturing", "mine contained Co": "mine",
    "mine recoverable Cu": "mine", "primary low-purity Ga": "primary-production",
    "external material-grade germanium": "refining", "refined In": "refining",
    "primary Mg smelter": "smelting", "ore and sinter": "mine",
    "separated NdPr oxide": "separation", "mine contained Ni": "mine",
    "mine contained Ag": "mine", "mixed FeNb, FeTa and FeNbTa": "primary-production",
}


def slug(value):
    return re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")


def read_rows(db, sql, params=()):
    return [dict(r) for r in db.execute(sql, params)]


def unique(items):
    return list(dict.fromkeys(x for x in items if x is not None))


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, separators=(",", ":"), allow_nan=False) + "\n", encoding="utf-8")


def build(db_path, output, locations_path, additional_path=None):
    if not db_path.is_file():
        raise FileNotFoundError(f"Private source database was not found: {db_path}")
    db = sqlite3.connect(db_path.resolve().as_uri() + "?mode=ro", uri=True)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA query_only=ON")
    if db.execute("PRAGMA integrity_check").fetchone()[0] != "ok":
        raise ValueError("Source database integrity check failed")

    source_rows = {r["id"]: r for r in read_rows(db, "SELECT id,title,url,locator FROM source")}
    companies = {r["id"]: r for r in read_rows(db, "SELECT id,name FROM company")}
    by_name = {r["name"]: r["id"] for r in companies.values()}
    observations = read_rows(db, "SELECT * FROM current_observation")
    seeds = read_rows(db, "SELECT * FROM company_evidence")
    seed_by_key = {(r["material"], by_name[r["company"]]): r for r in seeds}
    ownership = read_rows(db, "SELECT * FROM ownership")
    raw_facilities = read_rows(db, "SELECT * FROM facility_locations")
    used_sources = {"PAPER"}

    def source_ids(value):
        return unique(t for t in re.findall(r"[A-Za-z][A-Za-z0-9_-]*", str(value or "")) if t in source_rows)

    def ids_for_company(cid, material):
        mid = MATERIAL_IDS[material]
        return [f["id"] for f in facilities.values() if cid in f["companyIds"]
                and mid in f["materialIds"]
                and set(f["materialStageTypes"].get(mid, [])) & MATERIAL_STAGE_TYPES[mid]]

    facilities = {}
    for f in raw_facilities:
        owners = unique([o["company"] for o in observations if o["site"] == f["id"]] + [o["company"] for o in ownership if o["site"] == f["id"]])
        site_observations = [o for o in observations if o["site"] == f["id"]]
        mids = unique(MATERIAL_IDS[o["material"]] for o in site_observations)
        stage_types = {mid: unique(OBSERVATION_STAGE_TYPES[o["stage"]] for o in site_observations if MATERIAL_IDS[o["material"]] == mid) for mid in mids}
        stages = unique(o["stage"] for o in site_observations)
        material_sources = unique(o["source"] for o in site_observations)
        if f["id"] in OWNERSHIP_SITE_MATERIALS:
            mid, stage_type, stage, evidence = OWNERSHIP_SITE_MATERIALS[f["id"]]
            mids = unique(mids + [mid])
            stage_types[mid] = unique(stage_types.get(mid, []) + [stage_type])
            stages = unique(stages + [stage])
            material_sources.append(evidence)
        # The source names Comilog's Moanda operation explicitly. Associate the
        # facility with its site-specific comparison entity without merging the
        # separate Eramet group and Comilog market-share records.
        if f["id"] == "moanda":
            owners = unique(owners + [by_name["Comilog (Moanda)"]])
            material_sources.append("ERAM25")
        facilities[f["id"]] = {
            "id": f["id"], "name": f["name"], "localName": f["local_name"], "country": f["country"],
            "region": f["region"], "address": f["address"], "latitude": f["latitude"], "longitude": f["longitude"],
            "precision": f["precision"], "locationKind": "production", "sourceIds": source_ids(f["location_source"]),
            "locationChecked": f["location_checked"], "companyIds": owners,
            "materialIds": mids, "materialStageTypes": stage_types, "stages": stages,
            "materialSourceIds": unique(material_sources),
        }

    if additional_path and additional_path.is_file():
        supplement = json.loads(additional_path.read_text(encoding="utf-8-sig"))
        extra_sites = supplement.get("facilities", [])
        if isinstance(extra_sites, dict):
            extra_sites = [dict(v, id=k) for k, v in extra_sites.items()]
        for extra in extra_sites:
            fid = extra["id"]
            if fid in facilities:
                raise ValueError(f"Additional facility duplicates an existing site: {fid}")
            if not extra.get("companyIds") or not set(extra["companyIds"]) <= set(companies):
                raise ValueError(f"Additional facility has unknown company IDs: {fid}")
            mids = extra.get("materialIds", [])
            if not mids or not set(mids) <= set(MATERIAL_IDS.values()):
                raise ValueError(f"Additional facility has unknown materials: {fid}")
            lat, lon = extra.get("latitude"), extra.get("longitude")
            if lat is None or lon is None or not (-90 <= lat <= 90 and -180 <= lon <= 180):
                raise ValueError(f"Additional facility requires valid coordinates: {fid}")
            if not extra.get("precision"):
                raise ValueError(f"Additional facility requires coordinate precision: {fid}")
            references = extra.get("sources", [])
            if not references and extra.get("sourceUrl"):
                references = [{"url": extra["sourceUrl"], "title": extra.get("sourceTitle", "Production facility")}]
            if not references:
                raise ValueError(f"Additional facility requires evidence: {fid}")
            refs = []
            for i, reference in enumerate(references):
                sid = f"facility-{fid}-{i + 1}"
                locator = reference.get("supports", extra.get("locationNote", extra.get("note", "Production and location evidence")))
                if i == 0 and extra.get("sourceLocator"):
                    locator = f"{extra['sourceLocator']}. {locator}"
                source_rows[sid] = {"id": sid, "title": reference.get("title", "Production facility"), "url": reference["url"], "locator": locator}
                refs.append(sid)
            stage_types = extra.get("materialStageTypes", {mid: [extra.get("stageType")] for mid in mids})
            if any(not stage_types.get(mid) or None in stage_types[mid] for mid in mids):
                raise ValueError(f"Additional facility requires a documented production stage: {fid}")
            known_stage_types = set().union(*MATERIAL_STAGE_TYPES.values())
            if any(not isinstance(stage_types[mid], list) or not set(stage_types[mid]) <= known_stage_types for mid in mids):
                raise ValueError(f"Additional facility has an unrecognized stage classification: {fid}")
            facilities[fid] = {
                "id": fid, "name": extra["name"], "localName": extra.get("localName"),
                "country": extra["country"], "region": extra.get("region"), "address": extra.get("address"),
                "latitude": lat, "longitude": lon, "precision": extra["precision"], "locationKind": "production",
                "sourceIds": refs, "materialSourceIds": refs, "locationChecked": extra.get("checkedAt", extra.get("checked", supplement.get("researchedAt"))),
                "companyIds": extra["companyIds"], "materialIds": mids, "materialStageTypes": stage_types,
                "stages": extra.get("stages", [extra.get("stage", extra.get("stageType"))]),
                "locationNote": extra.get("locationNote", extra.get("note")), "coordinateBasis": extra.get("coordinateBasis"), "asOf": extra.get("asOf"),
            }

    # Enrichment remains a separate, reviewable file. It cannot overwrite a verified
    # site point with a weaker city/region approximation.
    if locations_path.is_file():
        supplement = json.loads(locations_path.read_text(encoding="utf-8-sig"))
        records = supplement.get("facilities", supplement.get("locations", []))
        if isinstance(records, dict):
            records = [dict(v, facilityId=k) for k, v in records.items()]
        for extra in records:
            fid = extra.get("facilityId", extra.get("id"))
            if fid not in facilities:
                raise ValueError(f"Location enrichment references an unknown facility: {fid}")
            f = facilities[fid]
            lat, lon = extra.get("latitude"), extra.get("longitude")
            if lat is None or lon is None:
                continue
            if not (-90 <= lat <= 90 and -180 <= lon <= 180):
                raise ValueError(f"Invalid coordinates for {fid}")
            references = extra.get("sources", [])
            if not references and extra.get("sourceUrl"):
                references = [{"url": extra["sourceUrl"], "title": extra.get("sourceTitle", "Location source")}]
            if not references:
                raise ValueError(f"Location enrichment requires source evidence: {fid}")
            if f["latitude"] is not None and f["precision"] == "site" and extra.get("precision") not in ("site", "facility"):
                continue
            refs = []
            for i, ref in enumerate(references):
                sid = f"location-{fid}-{i + 1}"
                source_rows[sid] = {"id": sid, "title": ref.get("title", "Production location"), "url": ref["url"], "locator": ref.get("supports", extra.get("note", "Location evidence"))}
                refs.append(sid)
            f.update({"latitude": lat, "longitude": lon, "precision": extra.get("precision", "locality"), "sourceIds": refs,
                      "locationChecked": extra.get("accessedAt", supplement.get("researchedAt")),
                      "locationNote": extra.get("note"), "coordinateBasis": extra.get("coordinateBasis")})
            for key in ("address", "region", "city"):
                if extra.get(key):
                    f[key] = extra[key]

    def entry(cid, material, year, basis, measure, share=None, amount=None, unit="t", sources=(), denominator=None):
        if share is not None and (not math.isfinite(share) or not 0 <= share <= 1):
            raise ValueError(f"Invalid share for {material}: {cid}")
        seed = seed_by_key.get((material, cid))
        refs = unique(list(sources) + (source_ids(seed["source_ids"]) if seed else []))
        e = {"id": cid, "name": companies[cid]["name"], "share": share, "amount": amount, "unit": unit,
             "measure": measure, "year": year, "basis": basis, "facilityIds": ids_for_company(cid, material),
             "siteShares": [], "sourceIds": refs, "detailUrl": f"data/companies/{cid}.json"}
        if seed:
            e["qualification"] = seed["qualification"]
        # Only the audited final-metal gallium cohort currently has direct,
        # compatible site production AND the selected global denominator.
        if material == "Gallium" and measure == "actual":
            matches = [o for o in observations if o["company"] == cid and o["material"] == material and o["period"] == year and o["kind"] == "actual" and o["site"] in GA_SITES]
            e["siteShares"] = [{"facilityId": o["site"], "amount": o["amount"], "share": o["amount"] / denominator} for o in matches]
            e["parentGroupId"] = GA_PARENT["id"]
        used_sources.update(refs)
        return e

    def cohort(material, year, basis, measure, entries, denominator=None, denom_sources=(), unit="t", share_basis="production"):
        refs = unique([s for e in entries for s in e["sourceIds"]] + list(denom_sources))
        used_sources.update(refs)
        return {"id": f"{slug(material)}-{year}-{slug(share_basis)}", "year": year, "basis": basis, "measure": measure,
                "unit": unit, "denominator": denominator, "denominatorSourceIds": list(denom_sources), "sourceIds": refs,
                "shareBasis": share_basis, "companies": sorted(entries, key=lambda e: (e["share"] is None, -(e["share"] or 0), e["name"])),
                "coverage": sum(e["share"] or 0 for e in entries) if any(e["share"] is not None for e in entries) else None}

    materials = []
    for mid, name, symbol, group_id, role, note, basis in META:
        cohorts = []
        if name in ("Copper", "Cobalt"):
            year = "2025" if name == "Copper" else "2024"
            rows = read_rows(db, "SELECT * FROM production_shares WHERE material=? AND period=? AND geography='WORLD'", (name, year))
            entries = []
            for r in rows:
                obs = [o for o in observations if o["company"] == r["company"] and o["material"] == name and o["period"] == year and o["site"] is None]
                entries.append(entry(r["company"], name, year, basis, "estimate", r["share"], r["attributable"], r["unit"], [o["source"] for o in obs], r["total"]))
            cohorts.append(cohort(name, year, basis, "estimate", entries, rows[0]["total"], ["USGS26"]))
        elif name == "Carbon fiber":
            entries = [entry(by_name[r["company"]], name, "2025", basis, "capacity", r["source_share"], r["amount"], "t/year", source_ids(r["source_ids"])) for r in seeds if r["material"] == name]
            cohorts.append(cohort(name, "2025", basis, "capacity", entries, 326080, ["CFATA", "CFCHART"], "t/year", "capacity"))
        elif name in ("Lithium", "Nickel", "Manganese", "Natural graphite", "Silver", "Gallium", "Indium", "Platinum", "Ruthenium", "Aluminum"):
            years = ["2024", "2025"] if name in ("Silver", "Indium") else ["2024" if name in ("Gallium", "Natural graphite", "Ruthenium") else "2025"]
            for year in years:
                rows = read_rows(db, "SELECT * FROM reported_share WHERE material=? AND period=? AND geography='WORLD'", (name, year))
                if name == "Manganese":
                    rows = [r for r in rows if "all manganese ore" in r["basis"]]
                actual = name in ("Gallium", "Indium")
                denom_row = read_rows(db, "SELECT * FROM denominator WHERE material=? AND period=? AND geography='WORLD'", (name, year))[0]
                denominator = denom_row["amount"] if actual else None
                if name in ("Aluminum", "Natural graphite"):
                    totals = {seed_by_key[(name, r["company"])]["source_total"] for r in rows}
                    denominator = next(iter(totals)) if len(totals) == 1 else None
                denom_sources = ["UGA26" if name == "Gallium" else "USGS26"] if actual else (["UAL26"] if name == "Aluminum" else (["PAPER"] if name == "Natural graphite" else []))
                entries = []
                for r in rows:
                    amount = None
                    matches = [o for o in observations if o["company"] == r["company"] and o["material"] == name and o["period"] == year and o["kind"] == "actual"]
                    if actual and len(matches) == 1:
                        amount = matches[0]["amount"]
                    elif denominator is not None:
                        amount = r["share"] * denominator
                    entries.append(entry(r["company"], name, year, r["basis"], "actual" if actual else "reported", r["share"], amount, "t", [r["source"]], denominator))
                cohorts.append(cohort(name, year, basis, "actual" if actual else "reported", entries, denominator, denom_sources))
        else:
            entries = [entry(by_name[r["company"]], name, None, basis, "not-reported", sources=source_ids(r["source_ids"])) for r in seeds if r["material"] == name]
            cohorts.append(cohort(name, None, basis, "not-reported", entries, share_basis="not-quantified"))

        default = cohorts[-1]
        context = []
        if name == "Gallium":
            context = [{"country": "CN", "share": 839 / 848, "year": "2024", "basis": "World primary low-purity gallium production", "amount": 839, "denominator": 848, "unit": "t", "approximate": True, "sourceIds": ["UGA26"], "locator": "Printed p.83, 2024 country table. China 839,000 kg; world 848,000 kg. China figure cites Asian Metal Ltd."}]
        elif name == "Neodymium + praseodymium":
            context = [{"country": "CN", "share": .91, "year": "2024", "basis": "Separation and refining of four magnet rare earths: Nd, Pr, Dy and Tb", "approximate": True, "sourceIds": ["IEARE"], "scopeNote": "The IEA basket is broader than this NdPr material view."}]
        elif name == "Indium":
            context = [{"country": "CN", "share": 760 / total, "year": year, "basis": "World refined indium production", "amount": 760, "denominator": total, "unit": "t", "approximate": True, "sourceIds": ["UIN26"]} for year, total in [("2025", 1100), ("2024", 1090)]]
        elif name == "Magnesium metal":
            context = [{"country": "CN", "share": 950 / 1100, "year": "2025", "basis": "World primary magnesium metal production", "amount": 950000, "denominator": 1100000, "unit": "t", "approximate": True, "sourceIds": ["UMG26"]}]
        elif name == "Aluminum":
            context = [{"country": "CN", "share": 45000 / 74000, "year": "2025", "basis": "World primary aluminum smelter production", "amount": 45000000, "denominator": 74000000, "unit": "t", "approximate": True, "sourceIds": ["UAL26"]}]
        refs = unique(["PAPER"] + default["sourceIds"] + [s for c in context for s in c["sourceIds"]])
        used_sources.update(refs)
        materials.append({"id": mid, "name": name, "symbol": symbol, "groupId": group_id, "roboticsRole": role,
                          "note": note, "cohort": {k: v for k, v in default.items() if k != "companies"},
                          "companies": default["companies"], "cohorts": cohorts, "context": context, "sourceIds": refs})

    # Export only companies actually displayed by a curated material cohort.
    selected_ids = {e["id"] for m in materials for c in m["cohorts"] for e in c["companies"]}
    selected_sites = {fid for m in materials for c in m["cohorts"] for e in c["companies"] for fid in e["facilityIds"]}
    public_facilities = [f for fid, f in facilities.items() if fid in selected_sites]
    for f in public_facilities:
        f["companyIds"] = [cid for cid in f["companyIds"] if cid in selected_ids]
        used_sources.update(f["sourceIds"])
        used_sources.update(f["materialSourceIds"])

    details = {}
    for cid in sorted(selected_ids):
        records = [dict(e, materialId=m["id"], materialName=m["name"], cohortId=c["id"]) for m in materials for c in m["cohorts"] for e in c["companies"] if e["id"] == cid]
        refs = unique([s for r in records for s in r["sourceIds"]])
        company_materials = {r["materialName"] for r in records}
        obs = [{"id": o["id"], "material": o["material"], "facilityId": o["site"], "stage": o["stage"], "measure": o["kind"],
                "year": o["period"], "amount": o["amount"], "unit": o["unit"], "sourceIds": [o["source"]], "locator": o["locator"]}
               for o in observations if o["company"] == cid and o["material"] in company_materials]
        fs = [f for f in public_facilities if cid in f["companyIds"]]
        refs = unique(refs + [s for o in obs for s in o["sourceIds"]] + [s for f in fs for s in f["sourceIds"] + f["materialSourceIds"]])
        used_sources.update(refs)
        details[cid] = {"id": cid, "name": companies[cid]["name"], "materials": records, "facilities": fs, "observations": obs,
                        "sources": {sid: {k: v for k, v in source_rows[sid].items() if k != "id"} for sid in refs},
                        "note": "Company-wide quantities are shown once. Facility locations do not allocate company output unless a site quantity is explicitly reported."}
        if any(r.get("parentGroupId") == GA_PARENT["id"] for r in records):
            details[cid]["parentGroup"] = GA_PARENT

    for group in GROUPS:
        group["materialIds"] = [m["id"] for m in materials if m["groupId"] == group["id"]]
    atlas = {
        "version": 1, "updated": "2026-12-01", "defaultMaterialId": "gallium", "groups": GROUPS, "materials": materials,
        "facilities": public_facilities, "parentGroups": [GA_PARENT],
        "sources": {sid: {k: v for k, v in source_rows[sid].items() if k != "id"} for sid in sorted(used_sources)},
        "methodology": {
            "share": "Share of the named world market for the selected material, production stage and year. Circle area is proportional to share.",
            "location": "Production locations are separate from corporate headquarters and ownership. Company-wide output is not assigned to one plant.",
            "missing": "An unsized marker means a comparable production share is unavailable. Missing is not zero.",
            "capacity": "Carbon fiber uses operating-capacity share, explicitly labeled. Capacity, inventory, sales and production are not interchangeable.",
            "country": "Country concentration describes a named material and processing stage, not the share of robotics development.",
            "relationships": "No verified material-producer-to-robot-buyer procurement links are present in this release.",
            "taxonomy": "Material categories follow Ku & Greig's Figure 1 supplement. They do not establish a supplier relationship.",
            "coverage": "The supplier list is a researched subset, not a complete census. Unattributed output is not assigned to a country or company.",
        },
    }
    validate(atlas, details)
    write_json(output / "atlas.json", atlas)
    for cid, detail in details.items():
        write_json(output / "companies" / f"{cid}.json", detail)
    # Remove only obsolete generated JSON files in the precise owned output folder.
    for stale in (output / "companies").glob("co-*.json"):
        if stale.stem not in details:
            stale.unlink()
    db.close()
    return atlas, details


def validate(atlas, details):
    if len(atlas["materials"]) != 18:
        raise ValueError("The public catalog must contain all 18 materials")
    source_ids = set(atlas["sources"])
    facility_ids = {f["id"] for f in atlas["facilities"]}
    facility_by_id = {f["id"]: f for f in atlas["facilities"]}
    if len(facility_ids) != len(atlas["facilities"]):
        raise ValueError("Duplicate physical facility")
    for m in atlas["materials"]:
        for c in m["cohorts"]:
            ids = [e["id"] for e in c["companies"]]
            if len(ids) != len(set(ids)):
                raise ValueError(f"Duplicate company in {c['id']}")
            if c["coverage"] is not None and c["coverage"] > 1.000001:
                raise ValueError(f"Overlapping shares in {c['id']}")
            for e in c["companies"]:
                if e["id"] not in details or not set(e["sourceIds"]) <= source_ids or not set(e["facilityIds"]) <= facility_ids:
                    raise ValueError(f"Broken public reference for {e['id']}")
                if e["share"] is not None and (not math.isfinite(e["share"]) or not 0 <= e["share"] <= 1):
                    raise ValueError("Invalid production share")
                if e["measure"] == "not-reported" and (e["share"] is not None or e["amount"] is not None):
                    raise ValueError("Unavailable company share cannot be inferred from capacity or a proxy")
                for fid in e["facilityIds"]:
                    f = facility_by_id[fid]
                    if m["id"] not in f["materialIds"] or not set(f["materialStageTypes"].get(m["id"], [])) & MATERIAL_STAGE_TYPES[m["id"]]:
                        raise ValueError(f"Facility {fid} does not produce the selected material at the selected stage")
                for s in e["siteShares"]:
                    if s["facilityId"] not in e["facilityIds"] or not math.isclose(s["amount"] / c["denominator"], s["share"], rel_tol=1e-10):
                        raise ValueError("Invalid site allocation")
    for f in atlas["facilities"]:
        if (f["latitude"] is None) != (f["longitude"] is None):
            raise ValueError("Coordinates must be a complete pair")
        if f["latitude"] is not None and (not f["precision"] or not f["sourceIds"]):
            raise ValueError("Coordinates require precision and evidence")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--database", type=Path, default=DEFAULT_DB)
    parser.add_argument("--output", type=Path, default=RELEASE / "supply-chain/data")
    parser.add_argument("--locations", type=Path, default=RELEASE / "supply-chain/research/locations.json")
    parser.add_argument("--additional-facilities", type=Path, default=RELEASE / "supply-chain/research/additional-facilities.json")
    args = parser.parse_args()
    before = hashlib.sha256(args.database.read_bytes()).hexdigest()
    atlas, details = build(args.database, args.output, args.locations, args.additional_facilities)
    after = hashlib.sha256(args.database.read_bytes()).hexdigest()
    if before != after:
        raise RuntimeError("Source database changed during read-only export")
    print(f"Exported {len(atlas['materials'])} materials, {len(details)} companies and {len(atlas['facilities'])} facilities. Source database unchanged.")
