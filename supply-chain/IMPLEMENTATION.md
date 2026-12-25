# Part 3 — material world

This view connects the existing research records to photographed material specimens.
It does not add downstream buyers or infer factory-to-factory transactions.

## Reused software

- [Three.js](https://threejs.org/), MIT: WebGLRenderer, image planes, InstancedMesh,
  EdgesGeometry and the stock LineSegments2 / LineMaterial addons.
- [D3 zoom](https://github.com/d3/d3-zoom) and [D3 selection](https://github.com/d3/d3-selection)
  (ISC) handle drag and pinch gestures. The orthographic camera uses the same
  transform for wheel input, buttons and keyboard navigation.
- [D3 hierarchy](https://github.com/d3/d3-hierarchy), ISC: deterministic packing.
- [MapLibre GL JS](https://maplibre.org/), BSD-3-Clause: geographic view,
  GeoJSON facilities, country boundaries and camera controls. Its worker is
  self-hosted; the map does not request external tiles.
- [Web Awesome](https://webawesome.com/), MIT: buttons, selection controls,
  connected popups, the layer toggle and the mobile drawer.
- [Lucide](https://lucide.dev/), ISC: interface icons.
- [Sharp](https://sharp.pixelplumbing.com/), Apache-2.0: build-time image encoding.

Exact installed versions are pinned in `site/package.json` and its lockfile.
Bundled license texts are in `assets/LICENSES.txt`. The integration code binds
these libraries to the project's canonical IDs, controls and research records.

## Photographs and geography

The material photographs are existing licensed work, not generated specimens.
`assets/materials/manifest.json` records the photographer, original source,
license, original file hash, depicted material state and derivative URLs for
each photograph. Neodymium and praseodymium remain two distinct samples.
The flow chart also uses [company marks](../research/part-2/assets/identity/SOURCES.md)
plus [operator marks](assets/operators/marks.json) and [additional photographs](assets/inputs/CREDITS.md).
The [Sources page](../sources/index.html#material-photographs) credits those photographs.

Adobe Photoshop removed the photographic backgrounds and produced proportional
overview previews. Full-resolution cutouts are retained for closer inspection.
The unchanged originals remain under `assets/materials/originals/`; derivative
licenses remain those of their original photographs, including CC BY-SA where
applicable. No reference site's artwork is redistributed.

Country boundaries are public-domain [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/).
Facility coordinates, their precision and their sources come from the published
atlas. Map symbols are documented locations, not a volume or market-share map.

## Research semantics

`data/network.json` retains 183 canonical entities and 200 typed associations.
`data/world-materials.json` exposes the underlying observations, ownership,
source references and comparable cohorts without changing the source workbook
or database. Specimen size and the world layout are compositional. Relationship
lines do not encode tonnage, delivery time or buyer transactions.

The copper / Freeport-McMoRan / Morenci path includes the recorded 72% ownership
for its documented period. Gallium and magnesium concentration readouts retain
their distinct years, production stages and denominators. They are not combined
into an overall share of robotics development.

## Interaction and delivery

The material world and flow diagram share a compact card. Each card shows
one image, the name and a short explanation of its role in the supply chain.
Sites use their associated producer’s mark when available. The fallback is a
photograph of the material. Clicks pin the card on the right without moving
the diagram. On phones the same card opens at the bottom. In the joined
view, search and shared links bring the selected target into view.

Drag to pan the world. Scroll or pinch to zoom at the pointer or pinch center.
Horizontal scrolling and Shift + wheel pan across the world. The flow chart
uses native scrolling and supports drag panning and trackpad pinch zoom.

Split layers fits materials, producers and sites into three fixed bands between
the title and the controls. The diagram stays still during searches, filtering
and selection. Resizing the screen fits the bands to the new space. Join layers
restores the grouped view and its pan and zoom controls. Camera motion and
selection traces in the joined view respect reduced motion. Rendering sleeps
when the scene is unchanged or hidden.

The initial poster is a browser capture of the actual completed world. Overview
images load first; full-resolution specimens load for inspection. Bundled application code and
specimen images use content-hashed filenames; vendor files are versioned.
Geography is a separate lazy module.
Both `/supply-chain/` and `/research/part-3/` use the same build and data revision.

## Visual methods studied

The implementation borrows methods rather than redistributing reference assets:
[Tiny Tapeout Explorer](https://znah.net/tiny_explorer/) for connected depth
layers; [Analytic Scape](https://ssbkyh.com/works/analytic_scape/) for technical
marks anchored to actual objects; [(moth) in relay](https://moth-in-relay.net/)
for persistent objects across geographic scale; [A Hidden Infrastructure](https://truth-and-beauty.net/projects/spun-a-hidden-infrastructure)
for geographic exploration; [Ladon](https://www.visualcinnamon.com/portfolio/blank-bio/)
for visual density with restrained annotation; [Spirit Plant](https://variable.io/expo-2025-spirit-plant/)
for richness from a bounded asset library; [Lumafield](https://www.lumafield.com/scan-of-the-month/byd)
for progressive inspection; and [MICrONS](https://www.microns-explorer.org/cortical-mm3)
for linked physical evidence and connectivity.
