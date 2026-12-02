"""Bake contact occlusion for rigid subassemblies. Sampling never locks a moving
shadow to an unrelated gear. Short cosine-weighted rays run against real CAD."""

import math

import numpy as np
from embreex import mesh_construction, rtcore_scene

from model import pose


def contact_shading(meshes, parts, scale):
    first = {}
    by_group = {}
    world = {}
    for part in parts:
        first.setdefault(part.solid, part)
        p, n, t = meshes[part.solid]
        x, y, z, a = pose(part)
        a = math.radians(a)
        rot = np.array(
            [[math.cos(a), -math.sin(a), 0], [math.sin(a), math.cos(a), 0], [0, 0, 1]],
            "f4",
        )
        pp = (p.astype("f4") * scale) @ rot.T + np.array([x, y, z], "f4")
        nn = (n.astype("f4") / 127) @ rot.T
        nn /= np.maximum(0.0001, np.linalg.norm(nn, axis=1, keepdims=True))
        world[part.name] = (
            np.ascontiguousarray(pp),
            np.ascontiguousarray(nn),
            t.astype("i4"),
        )
        by_group.setdefault(part.group, []).append(part)
    scenes = {}
    live = []

    def scene_for(group):
        if group in scenes:
            return scenes[group]
        scene = rtcore_scene.EmbreeScene()
        members = list(by_group[group])
        if group.startswith("planet-"):
            # The axisymmetric pin and thrust washer stay centred in the pinion
            # while the tooth body revolves relative to them.
            cx, cy, _, _ = pose(next(p for p in members))
            members.extend(
                p
                for p in by_group["carrier"]
                if p.solid in {"Hardened orbit pin", "Carrier thrust washer"}
                and math.hypot(p.x - cx, p.y - cy) < 0.02
            )
        if group == "cage":
            members.extend(
                p
                for p in parts
                if p.solid in {"Inner bearing race", "Outer bearing race"}
            )
        for item in members:
            pp, _, tt = world[item.name]
            live.append(mesh_construction.TriangleMesh(scene, pp, tt))
        scenes[group] = scene
        return scene

    output = {}
    rays = 48
    for solid, part in first.items():
        P, N, _ = world[part.name]
        scene = scene_for(part.group)
        origin = P + N * 0.018
        ref = np.zeros_like(N)
        steep = np.abs(N[:, 2]) > 0.9
        ref[steep, 1] = 1
        ref[~steep, 2] = 1
        tangent = np.cross(ref, N)
        tangent /= np.maximum(0.0001, np.linalg.norm(tangent, axis=1, keepdims=True))
        bitangent = np.cross(N, tangent)
        blocked = np.zeros(len(P), "f4")
        max_dist = np.full(len(P), 5.7, "f4")
        for i in range(rays):
            rho = math.sqrt((i + 0.5) / rays)
            z = math.sqrt(1 - rho * rho)
            phi = 2 * math.pi * ((i * 0.6180339887498949 + 0.29) % 1)
            direction = np.ascontiguousarray(
                N * z
                + tangent * (rho * math.cos(phi))
                + bitangent * (rho * math.sin(phi))
            )
            hit = scene.run(origin, direction, max_dist, query="INTERSECT", output=1)
            blocked += np.where(
                hit["primID"] >= 0, np.maximum(0, 1 - hit["tfar"] / 5.7) ** 0.63, 0
            )
        value = np.rint(255 * np.clip(1 - 0.91 * blocked / rays, 0.20, 1)).astype("u1")
        rgba = np.full((len(value), 4), 255, "u1")
        rgba[:, :3] = value[:, None]
        output[solid] = rgba
    return output
