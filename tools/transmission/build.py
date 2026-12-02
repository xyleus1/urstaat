"""Export the CAD assembly to STEP and an instanced, quantized, standard glTF."""

import argparse
import gzip
import json
import math
from pathlib import Path
import struct
import tempfile

import cadquery as cq
import numpy as np
from OCP.BRep import BRep_Tool
from OCP.StdPrs import StdPrs_ToolTriangulatedShape
from OCP.TopAbs import TopAbs_Orientation
from OCP.TopLoc import TopLoc_Location

from model import (
    FINISHES,
    MODULE,
    PRESSURE_ANGLE,
    RING_ADDENDUM,
    RING_BACKLASH,
    make_assembly,
    pose,
    section_view,
)
from occlusion import contact_shading

ROOT = Path(__file__).resolve().parents[2]
MESH_SCALE = 0.002


def surface_mesh(shape, angle=0.165):
    """Keep CAD surface normals across seams; never smooth gear tips across corners."""
    shape.mesh(0.065, angle)
    points, normals, triangles = [], [], []
    for face in shape.Faces():
        loc = TopLoc_Location()
        mesh = BRep_Tool.Triangulation_s(face.wrapped, loc)
        if not mesh:
            continue
        StdPrs_ToolTriangulatedShape.ComputeNormals_s(face.wrapped, mesh)
        transform = loc.Transformation()
        reversed_face = face.wrapped.Orientation() == TopAbs_Orientation.TopAbs_REVERSED
        first = len(points)
        for i in range(1, mesh.NbNodes() + 1):
            pt = mesh.Node(i).Transformed(transform)
            n = mesh.Normal(i).Transformed(transform)
            points.append((pt.X(), pt.Y(), pt.Z()))
            factor = -1 if reversed_face else 1
            normals.append((factor * n.X(), factor * n.Y(), factor * n.Z()))
        for face_tri in mesh.Triangles():
            a, b, c = [first + i - 1 for i in face_tri.Get()]
            triangles.append((a, c, b) if reversed_face else (a, b, c))
    packed = np.column_stack(
        [np.rint(np.array(points) / MESH_SCALE), np.rint(np.array(normals) * 127)]
    ).astype(np.int16)
    unique, remap = np.unique(packed, axis=0, return_inverse=True)
    indexes = remap[np.asarray(triangles)].astype("<u2")
    if len(unique) >= 65536:
        raise ValueError("A primitive has more than 65,535 vertices.")
    return unique[:, :3].astype("<i2"), unique[:, 3:].astype("i1"), indexes


def glb_file(solids, instances):
    payload = bytearray()
    doc = {
        "asset": {
            "version": "2.0",
            "generator": "Urstaat / CadQuery / cq_gears",
            "copyright": "Original illustrative CAD assembly",
        },
        "extensionsUsed": ["KHR_mesh_quantization"],
        "extensionsRequired": ["KHR_mesh_quantization"],
        "buffers": [{}],
        "bufferViews": [],
        "accessors": [],
        "meshes": [],
        "materials": [],
        "nodes": [],
        "scene": 0,
        "scenes": [{"nodes": [0]}],
    }
    mesh_ids = {}
    material_ids = {}
    for finish, color in FINISHES.items():
        rgb = [int(color[i : i + 2], 16) / 255 for i in (1, 3, 5)]
        material_ids[finish] = len(doc["materials"])
        linear = [
            ((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in rgb
        ]
        doc["materials"].append(
            {
                "name": finish,
                "pbrMetallicRoughness": {
                    "baseColorFactor": linear + [1],
                    "metallicFactor": 0.05 if finish == "seal" else 0.83,
                    "roughnessFactor": 0.66 if finish == "cast iron" else 0.32,
                },
            }
        )

    def accessor(array, type_, gltf_type, target, normalized=False):
        length = len(array)
        if gltf_type == "SCALAR":
            array = array.reshape(-1)
            length = len(array)
        # glTF requires four-byte vertex strides even for three shorts or bytes.
        stride = None
        if target == 34962:
            width = array.dtype.itemsize * array.shape[1]
            if width % 4:
                stride = ((width + 3) // 4) * 4
                padded = np.zeros((len(array), stride), dtype=np.uint8)
                padded[:, :width] = (
                    np.ascontiguousarray(array).view(np.uint8).reshape(length, width)
                )
                raw = padded.tobytes()
            else:
                raw = np.ascontiguousarray(array).tobytes()
        else:
            raw = np.ascontiguousarray(array).tobytes()
        payload.extend(b"\0" * ((-len(payload)) % 4))
        view = {
            "buffer": 0,
            "byteOffset": len(payload),
            "byteLength": len(raw),
            "target": target,
        }
        if stride:
            view["byteStride"] = stride
        payload.extend(raw)
        idx = len(doc["accessors"])
        desc = {
            "bufferView": len(doc["bufferViews"]),
            "componentType": type_,
            "count": length,
            "type": gltf_type,
        }
        if normalized:
            desc["normalized"] = True
        if type_ == 5122:
            desc["min"] = array.min(axis=0).tolist()
            desc["max"] = array.max(axis=0).tolist()
        doc["bufferViews"].append(view)
        doc["accessors"].append(desc)
        return idx

    finishes = {item.solid: item.finish for item in instances}
    tri_count = {}
    meshes = {
        name: surface_mesh(shape, 0.36 if name == "Output bearing ball" else 0.165)
        for name, shape in solids.items()
    }
    occlusion = contact_shading(meshes, instances, MESH_SCALE)
    for name, (pp, nn, ii) in meshes.items():
        mesh_ids[name] = len(doc["meshes"])
        tri_count[name] = len(ii)
        primitive = {
            "attributes": {
                "POSITION": accessor(pp, 5122, "VEC3", 34962),
                "NORMAL": accessor(nn, 5120, "VEC3", 34962, True),
                "COLOR_0": accessor(occlusion[name], 5121, "VEC4", 34962, True),
            },
            "indices": accessor(ii, 5123, "SCALAR", 34963),
            "material": material_ids[finishes[name]],
        }
        doc["meshes"].append({"name": name, "primitives": [primitive]})
    doc["nodes"].append(
        {
            "name": "18-54 shoulder transmission",
            "scale": [0.001] * 3,
            "children": list(range(1, len(instances) + 1)),
        }
    )
    for item in instances:
        x, y, z, ang = pose(item)
        half = math.radians(ang) / 2
        doc["nodes"].append(
            {
                "name": item.name,
                "mesh": mesh_ids[item.solid],
                "translation": [x, y, z],
                "rotation": [0, 0, math.sin(half), math.cos(half)],
                "scale": [MESH_SCALE] * 3,
                "extras": {"motion": item.group, "finish": item.finish},
            }
        )
    doc["buffers"][0] = {"byteLength": len(payload)}
    descriptor = json.dumps(doc, separators=(",", ":"), ensure_ascii=True).encode(
        "ascii"
    )
    descriptor += b" " * ((-len(descriptor)) % 4)
    payload.extend(b"\0" * ((-len(payload)) % 4))
    length = 12 + 8 + len(descriptor) + 8 + len(payload)
    result = (
        b"glTF"
        + struct.pack("<II", 2, length)
        + struct.pack("<I4s", len(descriptor), b"JSON")
        + descriptor
    )
    result += struct.pack("<I4s", len(payload), b"BIN\0") + payload
    return result, sum(tri_count[i.solid] for i in instances)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--skip-step", action="store_true")
    args = parser.parse_args()
    source = ROOT / "tools/transmission"
    shapes, parts, profiles = make_assembly()
    display, displayed = section_view(shapes, parts)
    data, tri_count = glb_file(display, displayed)
    working = ROOT / ".qa/transmission"
    working.mkdir(parents=True, exist_ok=True)
    (working / "reducer.raw.glb").write_bytes(data)
    if not args.skip_step:
        assembly = cq.Assembly(name="18-54 shoulder transmission")
        for part in parts:
            x, y, z, ang = pose(part)
            c = FINISHES[part.finish]
            color = cq.Color(*(int(c[i : i + 2], 16) / 255 for i in (1, 3, 5)))
            loc = cq.Location(cq.Vector(x, y, z), cq.Vector(0, 0, 1), ang)
            assembly.add(shapes[part.solid], name=part.name, color=color, loc=loc)
        with tempfile.TemporaryDirectory() as tmp:
            step = Path(tmp) / "reducer.step"
            assembly.export(str(step))
            (source / "reducer.step.gz").write_bytes(
                gzip.compress(step.read_bytes(), 9, mtime=0)
            )
    # Only one physical tooth is needed by the ink orthographic studies and the
    # lightweight Canvas renderer. All remaining teeth are polar repetitions.
    planar = {
        "module": MODULE,
        "pressureAngle": PRESSURE_ANGLE,
        "ringAddendum": RING_ADDENDUM,
        "ringBacklash": RING_BACKLASH,
    }
    for name, count in (("spur", 18), ("ring", 54)):
        n = len(profiles[name]) // count
        planar[name] = [[round(x, 3), round(y, 3)] for x, y in profiles[name][:n]]
    (source / "profiles.json").write_text(
        json.dumps(planar, separators=(",", ":")) + "\n", encoding="utf8"
    )
    print(
        f"{len(parts)} instances, {len(shapes)} distinct solids, {tri_count:,} rendered triangles; "
        f"{len(data):,} bytes of glTF before meshopt packing."
    )


if __name__ == "__main__":
    main()
