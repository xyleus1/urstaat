# Shoulder transmission study

One input revolution advances the output carrier a quarter turn. This is an original illustrative reduction stage. The editable dimensions describe this study, whose mechanism is informed by Dyna’s description of its low-ratio planetary actuators. [Dyna 2.1](https://www.dyna.co/dyna-2.1)

## Geometry and motion

The STEP assembly uses millimetres. It contains the complete fixed 54-tooth ring, an 18-tooth sun, three identical 18-tooth planets, both carrier plates, the keyed spindle, journal sleeves, rolling elements, and mounting hardware. The browser model cuts a 70° service opening through the stationary walls and omits fully enclosed mounting details. Adjacent meshes share a 1 mm module and 20° pressure angle. A 0.16 mm relief at the internal tooth tip keeps the illustrated engagement on the planet’s involute.

For input angle `a`, the carrier turns by `a/4` and the planets turn by `−a/2` relative to the fixed case. Their centres travel with the carrier. In the carrier frame, ring and planet teeth therefore have equal pitch-line velocity. The moving mesh section follows one planet’s line of centres and shows the rolling contacts along its line of action. The four marks on the stationary ring span the carrier’s first quarter turn.

The original 3D solids are in [model.py](model.py). Decompress [reducer.step.gz](reducer.step.gz) to open the named assembly in a STEP-compatible CAD application. The independently generated orthographic studies use tooth contours exported from those same solids.

## Rebuild

The browser uses the checked-in WebP posters, compressed glTF, studio light probe and JavaScript modules. Rebuilding the artwork is optional.

From the repository root, install the locked Node dependencies for the hero and site. The geometry build below uses Python 3.13, CadQuery 2.8.0, NumPy 2.3.4, embreex 4.4.0.post1 and cq_gears at `e73874cf17a25447a99b1e7c22a4d5af38560e9c`. These PowerShell commands keep the geometry tools local to the checkout.

```powershell
npm ci --prefix hero
npm ci --prefix site
python -m venv .qa/transmission/env
$python = (Resolve-Path .qa/transmission/env/Scripts/python.exe).Path
& $python -m pip install cadquery==2.8.0 cadquery-ocp==7.9.3.1.1 numpy==2.3.4 embreex==4.4.0.post1
git clone https://github.com/meadiode/cq_gears .qa/transmission/cq_gears
git -C .qa/transmission/cq_gears checkout e73874cf17a25447a99b1e7c22a4d5af38560e9c
$env:PYTHONPATH = (Resolve-Path .qa/transmission/cq_gears).Path
& $python tools/transmission/build.py
node hero/transmission-build.mjs --geometry
node tools/transmission/bake-probe.mjs
node tools/transmission/render-posters.mjs
```

The geometry export samples contact occlusion against the actual attached subassemblies, stores reused solids as named glTF meshes, quantizes their coordinates and packs them with meshoptimizer. The STEP stores the original CAD precision. Run `node hero/transmission-build.mjs` alone after changing only the viewer. Rebuild the probe after changing the studio reflectors. Both light-probe and poster generation support `--software` on a machine with a software WebGL 2 implementation. It produces a 1200 × 600 image and an optically sized 700 × 350 image.

For the optional mesh-clearance audit, install Shapely 2.2.0 and run `tools/transmission/verify-motion.py`. For the independent path-traced lighting comparison, install Mitsuba 3.9.1 and Pillow 12.3.0 into the geometry environment, then run `tools/transmission/optical_reference.py` with that interpreter. Proofs and intermediate meshes go into the ignored `.qa/transmission/` directory.

## Landing field

The hero?s Three.js studio and Asciify renderer capture four views of the reducer. From left to right, they show the full assembly, the three planetary gears, the open-center carrier and the input spindle. The landing page selects a responsive still and plays its matching film while the section is visible. Run `node tools/ascii/capture-actuator.mjs transmission --motion` from the repository root to rebuild both.

For the original source film, run `node tools/transmission/render-field.mjs` with the hero and site dependencies installed and FFmpeg on PATH (or set `FFMPEG_PATH`). It renders four transparent WebP stills and a synchronized 32-second film of the assembly, input spindle, planetary mesh and carrier from the checked-in CAD. The 24 fps H.264 film (1.61 MB) carries the silhouette of each frame alongside its color. Browsers without usable video frame readback can play the same 32-second turn as an 8 fps, 320 × 240 transparent animated WebP (1.77 MB). Use `--poster-only` to regenerate just the stills.

## Libraries and source assets

- CadQuery and cq_gears provide BRep solid operations and involute construction under Apache-2.0. The Python binding to Intel Embree supplies short-range ray queries under its BSD license. [CadQuery](https://github.com/CadQuery/cadquery) · [cq_gears](https://github.com/meadiode/cq_gears) · [embreex](https://github.com/trimesh/embreex)
- Three.js 0.182.0 supplies the orthographic renderer and glTF loader. meshoptimizer 1.3.0 simplifies and encodes geometry. glTF Transform 4.5.1 writes the compressed scene. These libraries use the MIT license. [Three.js notice](../../hero/assets/LICENSE-Three.txt) · [Meshoptimizer notice](../../hero/assets/LICENSE-Meshoptimizer.txt) · [glTF Transform](https://github.com/donmccurdy/glTF-Transform)
- The lighting is an original analytic studio with four shaped reflectors. Three.js prefilters this lighting into the runtime probe. The posters are captures of this model at phase zero. The CPU drawing uses the same orbital equations, sampled gear contours, service cut and fixed index marks.
