"""Independent optical reference from the generated BRep solids. Not a source photograph."""

import argparse
import json
import math
import struct
from pathlib import Path
import time

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
CACHE = ROOT / ".qa/transmission"
import mitsuba as mi

mi.set_variant("scalar_rgb")
import drjit as dr

dr.set_thread_count(2)


def primitives():
    data = (CACHE / "reducer.raw.glb").read_bytes()
    n = struct.unpack_from("<I", data, 12)[0]
    doc = json.loads(data[20 : 20 + n])
    bin_start = 20 + n + 8

    def get(index):
        a = doc["accessors"][index]
        view = doc["bufferViews"][a["bufferView"]]
        dt = np.dtype({5120: "i1", 5122: "<i2", 5123: "<u2"}[a["componentType"]])
        n = 3 if a["type"] == "VEC3" else 1
        return np.ndarray(
            (a["count"], n),
            dt,
            data,
            bin_start + view.get("byteOffset", 0) + a.get("byteOffset", 0),
            strides=(view.get("byteStride", n * dt.itemsize), dt.itemsize),
        )

    for node in doc["nodes"][1:]:
        prim = doc["meshes"][node["mesh"]]["primitives"][0]
        points = get(prim["attributes"]["POSITION"]).astype("f4") * node["scale"][0]
        normals = get(prim["attributes"]["NORMAL"]).astype("f4") / 127
        normals /= np.maximum(1e-8, np.linalg.norm(normals, axis=1)[:, None])
        triangles = get(prim["indices"]).reshape(-1, 3)
        angle = 2 * math.atan2(node["rotation"][2], node["rotation"][3])
        rot = np.array(
            [
                [math.cos(angle), -math.sin(angle), 0],
                [math.sin(angle), math.cos(angle), 0],
                [0, 0, 1],
            ],
            "f4",
        )
        yield (
            node["extras"]["finish"],
            points @ rot.T + node["translation"],
            normals @ rot.T,
            triangles,
            points,
        )


def ply_materials():
    groups = {}
    for name, points, normals, triangles, local in primitives():
        verts, faces, off = groups.get(name, ([], [], 0))
        # Provide tangent coordinates for the anisotropic turned finish.
        uv = np.stack(
            [
                np.arctan2(local[:, 1], local[:, 0]) / math.tau + 0.5,
                np.linalg.norm(local[:, :2], axis=1) * 0.05 + local[:, 2] * 0.025,
            ],
            1,
        )
        verts.append(np.column_stack([points, normals, uv]).astype("<f4"))
        faces.append(triangles + np.int32(off))
        groups[name] = (verts, faces, off + len(points))
    cache = CACHE / "optical"
    cache.mkdir(exist_ok=True)
    out = {}
    for name, (vlist, flist, _) in groups.items():
        v = np.concatenate(vlist)
        f = np.concatenate(flist)
        header = (
            "ply\nformat binary_little_endian 1.0\n"
            f"element vertex {len(v)}\n"
            + "".join(
                f"property float {k}\n"
                for k in ["x", "y", "z", "nx", "ny", "nz", "s", "t"]
            )
            + f"element face {len(f)}\nproperty list uchar int vertex_indices\nend_header\n"
        )
        fd = np.empty(len(f), dtype=[("n", "u1"), ("tri", "<i4", (3,))])
        fd["n"] = 3
        fd["tri"] = f
        path = cache / (name.replace(" ", "-") + ".ply")
        path.write_bytes(header.encode() + v.tobytes() + fd.tobytes())
        out[name] = path
    return out


def rgb(value):
    return {"type": "rgb", "value": value}


def finish(name):
    # reflectance scale, radial and tangential roughness. Exposed steel is
    # neutral nickel/chromium. The only warm metal represents the two indices.
    params = {
        "ground steel": ([0.79, 0.82, 0.83], 0.18, 0.39),
        "cut steel": ([0.82, 0.82, 0.79], 0.16, 0.35),
        "bearing steel": ([0.86, 0.87, 0.85], 0.14, 0.24),
        "turned titanium": ([0.57, 0.60, 0.61], 0.23, 0.33),
        "blued steel": ([0.32, 0.36, 0.37], 0.25, 0.37),
        "cast iron": ([0.18, 0.20, 0.20], 0.41, 0.53),
        "black oxide": ([0.10, 0.105, 0.10], 0.36, 0.41),
        "spring steel": ([0.27, 0.30, 0.29], 0.22, 0.36),
        "race cage": ([0.29, 0.31, 0.29], 0.32, 0.41),
        "phosphated steel": ([0.18, 0.19, 0.18], 0.36, 0.42),
        "polished ball": ([0.88, 0.89, 0.88], 0.089, 0.093),
        "brass witness": ([0.95, 0.65, 0.21], 0.19, 0.28),
    }
    if name == "seal":
        return {
            "type": "roughplastic",
            "diffuse_reflectance": rgb([0.02, 0.022, 0.019]),
            "alpha": 0.41,
        }
    col, au, av = params[name]
    return {
        "type": "roughconductor",
        "material": "none",
        "specular_reflectance": rgb(col),
        "alpha_u": au,
        "alpha_v": av,
        "distribution": "ggx",
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--width", type=int, default=640)
    ap.add_argument("--spp", type=int, default=20)
    ap.add_argument("--name", default="first")
    args = ap.parse_args()
    width = args.width
    height = round(width * 500 / 640)
    t = time.monotonic()
    paths = ply_materials()
    v = np.array([0.38, -0.51, 0.773])
    v /= np.linalg.norm(v)
    right = np.cross([0, 0, 1], v)
    right /= np.linalg.norm(right)
    up0 = np.cross(v, right)
    roll = math.radians(7.5)
    r = right * math.cos(roll) + up0 * math.sin(roll)
    up = up0 * math.cos(roll) - right * math.sin(roll)
    target = r * (-2 / 6.97) + up * (-11 / 6.97)
    T = mi.ScalarTransform4f
    scene = {
        "type": "scene",
        "integrator": {"type": "path", "max_depth": 8, "hide_emitters": True},
        "sensor": {
            "type": "orthographic",
            "to_world": T.look_at(
                origin=(target + 165 * v).tolist(),
                target=target.tolist(),
                up=up.tolist(),
            )
            @ T.scale(640 / (2 * 6.97)),
            "near_clip": 0.01,
            "far_clip": 500,
            "sampler": {"type": "independent", "sample_count": args.spp},
            "film": {
                "type": "hdrfilm",
                "width": width,
                "height": height,
                "pixel_format": "rgba",
                "rfilter": {"type": "gaussian", "stddev": 0.48},
            },
        },
        "world": {"type": "constant", "radiance": rgb([0.105, 0.111, 0.118])},
    }
    for name, path in paths.items():
        scene[name] = {"type": "ply", "filename": str(path), "bsdf": finish(name)}
    for i, (pt, aim, uu, size, strength, col) in enumerate(
        [
            ([-55, 60, 70], [0, 0, 0], [0, 1, 0], [27, 44, 1], 6.5, [0.95, 0.98, 1.0]),
            ([1, 55, 70], [0, -5, 2], [0, 1, 0], [3.6, 41, 1], 7.1, [0.99, 0.96, 0.89]),
            ([-48, -65, 43], [0, 0, 0], [0, 0, 1], [31, 21, 1], 2.8, [1.0, 0.94, 0.86]),
            (
                [54, -28, 31],
                [0, 0, 0],
                [0, 0, 1],
                [4.2, 31, 1],
                5.1,
                [0.93, 0.97, 0.99],
            ),
            ([9, -70, -8], [0, 0, 0], [0, 0, 1], [33, 8, 1], 1.6, [1.0, 0.96, 0.91]),
        ]
    ):
        scene["softbox" + str(i)] = {
            "type": "rectangle",
            "to_world": T.look_at(origin=pt, target=aim, up=uu) @ T.scale(size),
            "emitter": {"type": "area", "radiance": rgb([strength * k for k in col])},
        }
    result = np.array(mi.render(mi.load_dict(scene), spp=args.spp))
    alpha = result[:, :, 3:4]
    linear = result[:, :, :3] / np.maximum(0.0001, alpha)
    # Filmic print response; carried identically through all optical trials.
    x = linear * 0.85
    mapped = np.clip(x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14), 0, 1)
    srgb = np.where(
        mapped <= 0.0031308, mapped * 12.92, 1.055 * mapped ** (1 / 2.4) - 0.055
    )
    rgba = np.round(np.concatenate((srgb, np.clip(alpha, 0, 1)), axis=2) * 255).astype(
        "u1"
    )
    out = CACHE / "optical" / (args.name + ".png")
    Image.fromarray(rgba).save(out)
    print(str(out), round(time.monotonic() - t, 2), "s")


if __name__ == "__main__":
    main()
