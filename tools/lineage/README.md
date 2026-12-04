# Aluminium lineage engraving

## Landing-page production line

The responsive factory stills and films are captured from the Derya machine drawings using the same Asciify field as the actuator. One route follows ore through the Paragominas mine, Alunorte refinery and Albras smelter. The other follows press trim through optical sorting, casting, rolling and winding. `landing-engraving.mjs` lays out six compositions. `factory-source.mjs` records the moving drawings as unlettered inputs for the renderer. The landing page uses its responsive picture to select the matching film and composites the graphite ink over warm paper. Run `node tools/ascii/capture-actuator.mjs lineage --motion` from the repository root to rebuild all six editions.

## Engraving master

The engraved study draws two industrial histories of sheet. The company relationships and process descriptions come from the published production atlas. The buildings and machines are original process sections. The animated primary-metal route ends at Albras. Two capped stubs mark the open supplier question at Neuf-Brisach.

## Rebuild

Use Node 22 and npm from the repository root.

```sh
cd tools/lineage
npm ci
npm run build
```

The full build regenerates the annotated study, the six engraved source drawings, their source films, and the first-frame PNGs in `site/media/lineage/actuator/`. Install the site's and hero's locked dependencies and make FFmpeg available before running it. Use `npm run build:ascii` here to recapture the posters from the website renderer after changing the field.

## Drawing and motion

| Master | Content |
| --- | --- |
| `layout.mjs` | Imports node and edge records from `research/part-2/supply-data.js`, checks adjacent documented steps, and computes shared production ranks with Graphviz. |
| `geology.mjs` and `ore.mjs` | Shallow bauxite horizon at Paragominas, slurry preparation, the Alunorte refinery, Albras pot section and local primary ingots. |
| `sorting.mjs` and `casting.mjs` | Punched automotive trim, optical heads, pneumatic ejection, two alloy bins, the furnace lining and rectangular casting mould. |
| `rolling.mjs` | Gauge reduction at a four-high stand, a projected sheet tangent and a spiral winding. The work rolls, backing rolls and coil use the same strip feed with different radii. |
| `drawing.mjs`, `ink.css` and `optics.mjs` | Common camera, hatching clipped to material sections, paper and metal inks, and lettering for four plate widths. |

`@viz-js/viz` 3.31.0 runs Graphviz in the build. SVGO 4.1.0 compresses the finished paths and styles while preserving IDs, working parts, evidence metadata and the responsive renderings. The camera and extrusion primitives in `iso.mjs` come from the Anatomy 1.0.0 isometric drawing kit by Ryan. Its MIT license is in `ANATOMY-LICENSE`. The station masters construct all illustrated surfaces, openings and moving material.

## Evidence and process references

The export embeds the seven station records, six edge records and their source URLs in `<metadata>`. `sort-offcuts` and `cast-sheet` describe documented operations. `sorted-cast`, `ore-refinery` and `refinery-smelter` identify named relationships. `primary-cast` records a possible input with an unspecified primary-metal supplier. The visible break corresponds to that record.

The equipment sections summarize production principles from the operators and technical literature. The sheet example follows Constellium’s documented 5xxx/6xxx sorting programme and the Brazilian example follows Hydro’s mine and refinery records. [Constellium’s LIBS programme](https://www.constellium.com/aluminum-expert-series/revolutionizing-aluminium-recycling-automotive-scrap-sorting-by-libs) · [Hydro’s Paragominas process section](https://www.hydro.com/globalassets/06-investors/reports-and-presentations/reports/other-presentations/2012/presentation-paragominas-site-visit.pdf) · [Hydro Alunorte](https://www.hydro.com/en/global/about-hydro/hydro-worldwide/americas/brazil/barcarena/alunorte/)

The sectioned cell, furnace and sheet ingot use published process diagrams as construction references. One drawing of the stand condenses successive rolling operations into the space of the landing figure. [Australian Aluminium Council on smelting](https://aluminium.org.au/about-aluminium/how-aluminium-is-made/aluminium-smelting/) · [RHI Magnesita on aluminium furnace refractories](https://www.rhimagnesita.com/wp-content/uploads/2019/11/nfm-aluminium-1909-en-190916-eb-mon.pdf) · [USITC on sheet ingot casting and rolling, figures I-2 and I-3](https://www.usitc.gov/publications/701_731/pub5538.pdf)
