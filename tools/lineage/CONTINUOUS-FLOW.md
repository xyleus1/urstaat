# Landing page factory

Both rows of the production line run as soon as the factory comes into view.
A new item enters each transfer path every two seconds. Each item takes six
seconds to cross, so two or three are visible on each path throughout the loop.
The sorter feeds alternating offcuts to the bins. The last transfer carries
slabs from the caster to the rolling stand. The capped primary-metal line
stays separate because there is no documented connection to that caster.

The animation uses the engraved SVGs and leaves the interactive study in
`site/lineage.js` unchanged. `continuous-flow.mjs` sets a 12-second loop for
both the source and the ASCII exports. The last frame leads straight into
frame zero. The homepage still uses `site/entrances.js` to pause playback
offscreen and show a still when the reader prefers less motion or data.

## Rebuild

With FFmpeg on the path, run these commands from the repository root.

```sh
npm --prefix site ci
node site/tests/factory-flow-browser.mjs
node tools/lineage/factory-source.mjs
node tools/ascii/capture-actuator.mjs lineage --motion
```

Rebuild the source movies first. The ASCII renderer reads those movies and
their WebP stills. Commit the six pairs in `site/media/lineage/source/` and
the matching MP4 and PNG files in `site/media/lineage/actuator/`. Update
the six lineage picture cache keys in `index.html` so visitors get both
the new poster and the new movie.

The browser test checks every layout for moving items, stable element counts,
valid geometry, unique IDs and matching pixels at both ends of the loop.
It writes comparison frames to `artifacts/factory-flow/`. The **Check
continuous factory** workflow checks the committed movies on pull requests.
Running it manually also rebuilds the media and uploads the results as
`factory-exports` for review.
