# Robotics materials atlas

Public route: https://runbeforeyouwalk.com/supply-chain/

The existing chapter route, https://runbeforeyouwalk.com/research/part-3/, serves the same generated page and shares its assets. The build updates both routes from one template.

The original research database and workbook remain outside this repository. The public site receives only reviewed producer cohorts, facilities, numerical observations, and their evidence citations. Interview leads and private research records are not exported.

## Build

From `site/`:

```sh
python scripts/build-supply-data.py
npm run build:supply
npm test
npm run test:supply:integration
```

The exporter defaults to `C:/Users/apexs/AppData/Local/Urstaat/materials/production.sqlite3`. Run its `--help` for alternate paths. Rebuilding the interface does not require access to the original database; the reviewed public JSON is committed.

Source interface: `index.template.html`, `../site/supply-chain.js`, and `../site/supply-chain.css`. The build emits `index.html`, content-addressed assets, a data revision identifier, and dependency licenses. `data/world.json` is local Natural Earth geography; `data/world-source.json` records provenance.

## Measurements and geography

- A cohort has one material, stage, reporting period, unit, geography and measurement basis.
- Company-wide quantities are never copied onto individual factories.
- A map bubble requires an explicit site quantity. Otherwise, a plant is an unscaled location marker.
- Regional locations remain explicitly marked `locality`; the notes identify a city, village or industrial-park anchor rather than implying a surveyed factory coordinate.
- Company and facility identities are separate. Parent totals are not added to subsidiary output.
- Each company comparison uses only facilities relevant to that material and stage.
- Buyer relationships are not included until documented.

## Typography

The locally served General Sans webfont is the same official Fontshare font used on the existing site, distributed under the ITF Free Font License. Source: https://www.fontshare.com/fonts/general-sans. Official stylesheet asset: https://cdn.fontshare.com/wf/LHQJ5KSAL7VGAEIDSTEXCCOIUKFLT2I6/GW57XUEG4ZBVMLZZTQZTGYPROITRRQ5W/JA3IZUEMJ2J6WWT2OQVJOAWDXO3YL4YG.woff2

The atlas uses no remote map tiles, font requests, runtime API credentials or browser-side database engine.
