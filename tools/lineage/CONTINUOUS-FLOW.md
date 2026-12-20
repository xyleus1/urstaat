# Continuous landing-page factory

`continuous-flow.mjs` supplies the steady-state clock for the landing animation.
It reuses the engraved SVG machines without changing the interactive study's
single-route demonstrations in `site/lineage.js`.

Both routes operate simultaneously. Each documented transfer path has a fixed
pool of three parcels, with six seconds of travel and a new parcel every two
seconds. The sorter has interleaved offcuts, while the refinery, casting and
rolling mechanisms keep working. The line is already occupied at frame zero.
No parcel crosses the unsupported primary-metal connection between the two
histories.

The source films and ASCII exports share `FACTORY_LOOP_SECONDS` (12 seconds).
All repeating machine clocks divide that duration. Exports omit the duplicate
endpoint and contain no finished-batch pause. The existing reduced-motion,
save-data, offscreen pause and static-poster behavior in `site/entrances.js`
is unchanged.

## Rebuild

Install the site's and hero's locked dependencies, and make FFmpeg available:

```sh
npm --prefix site ci
npm --prefix hero ci
node site/tests/factory-flow-browser.mjs
node tools/lineage/factory-source.mjs
node tools/ascii/capture-actuator.mjs lineage --motion
```

Commit all six `site/media/lineage/source/` movies and stills, all six
`site/media/lineage/actuator/` movies and PNGs, and bump the lineage picture
cache keys in `index.html`. Do not rebuild only the ASCII layer from stale
source movies.

The browser test checks every responsive drawing, verifies continuously
occupied transfer paths and a bounded specimen pool, rejects invalid geometry
and duplicate SVG IDs, and compares the initial and loop-endpoint pixels.
It writes visual checks to `artifacts/factory-flow/`. The scoped GitHub Actions
workflow runs these checks before committing regenerated exports; it can also
be started manually.
