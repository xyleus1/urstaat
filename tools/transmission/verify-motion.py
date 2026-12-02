"""Verify one complete repeating tooth engagement against cq_gears' dense outlines.

Optional inspection tool. Requires Shapely in addition to the CAD build packages.
The tolerances apply to this illustrated study and are expressed in millimetres.
"""

import math

from cq_gears import SpurGear
import numpy as np
from shapely import Point, Polygon
from shapely.affinity import rotate, translate

from model import (
    MODULE,
    PIN_AZIMUTH,
    PRESSURE_ANGLE,
    RING_BACKLASH,
    RING_PHASE,
    RelievedRing,
    SPUR_BACKLASH,
)


def verify():
    sun = SpurGear(
        MODULE, 18, 5.4, pressure_angle=PRESSURE_ANGLE, backlash=SPUR_BACKLASH
    )
    ring = RelievedRing(
        MODULE, 54, 5.4, 3.45, pressure_angle=PRESSURE_ANGLE, backlash=RING_BACKLASH
    )
    pin_outline = sun.gear_points()[:, :2]
    ring_outline = ring.gear_points()[:, :2]
    pinion = Polygon(pin_outline)
    ring_void = Polygon(ring_outline)
    ring_body = Point(0, 0).buffer(32).difference(ring_void)
    press = math.radians(PRESSURE_ANGLE)
    ring_base = ring.r0 * math.cos(press)
    entry = math.sqrt(ring.ra**2 - ring_base**2) - ring.r0 * math.sin(press)
    exit = math.sqrt(sun.ra**2 - sun.rb**2) - sun.r0 * math.sin(press)
    assert entry >= -sun.r0 * math.sin(press)
    normals = []
    pair_clearances = []
    marks = []
    base_pitch = math.pi * MODULE * math.cos(press)
    for degrees in np.linspace(0, 360 / (54 / 4), 361):
        a = math.radians(degrees)
        az = math.radians(PIN_AZIMUTH) + a / 4
        pa = math.radians(10) - a / 2 - az
        ra = math.radians(RING_PHASE) - az
        sun_pose = rotate(pinion, a - az, origin=(0, 0), use_radians=True)
        planet = translate(
            rotate(pinion, pa, origin=(0, 0), use_radians=True), 18 * MODULE, 0
        )
        fixed = rotate(ring_body, ra, origin=(0, 0), use_radians=True)
        assert planet.intersection(sun_pose).area < 1e-8
        assert planet.intersection(fixed).area < 1e-8
        pair_clearances.append((sun_pose.distance(planet), fixed.distance(planet)))
        half_space = (math.pi / 2 + RING_BACKLASH * math.tan(press)) / 54
        cycle = (ra + half_space) % ring.tau
        count = 0
        for k in range(-2, 2):
            s = ring_base * (cycle + k * ring.tau)
            if entry <= s <= exit:
                mark = Point(ring.r0 + s * math.sin(press), s * math.cos(press))
                marks.append(
                    (mark.distance(fixed.boundary), mark.distance(planet.boundary))
                )
                count += 1
        normals.append(count)
    gaps = np.asarray(pair_clearances)
    probe = np.asarray(marks)
    assert min(normals) == 1 and max(normals) == 2
    assert np.min(gaps) > 0.004
    assert np.max(probe[:, 0]) < 0.005 and np.max(probe[:, 1]) < 0.035
    print(f"One orbital tooth period sampled at 361 input phases, no solid overlap.")
    print(
        f"Sun/planet and ring/planet clearance ranges: {gaps.min(0)} to {gaps.max(0)} mm."
    )
    print(f"Contact ratio {(exit - entry) / base_pitch:.5f}.")
    print(
        f"Maximum analytical witness distances to the ring and planet profiles: {probe.max(0)} mm."
    )


if __name__ == "__main__":
    verify()
