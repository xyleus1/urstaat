"""CadQuery source for the shoulder-transmission plate. Dimensions are in millimetres."""

from dataclasses import dataclass
import math

import cadquery as cq
import numpy as np
from cq_gears import RingGear, SpurGear

Z = cq.Vector(0, 0, 1)
TEETH = 18
MODULE = 1.0
PIN_RADIUS = MODULE * TEETH
PIN_AZIMUTH = 20.0
RING_PHASE = 180 / 54
SECTION = (-86.0, -16.0)
CUT_FLOOR = -8.05
PRESSURE_ANGLE = 20.0
RING_BACKLASH = 0.075
SPUR_BACKLASH = 0.025
RING_ADDENDUM = 0.84


class RelievedRing(RingGear):
    # Shorten the internal addendum by 0.16 mm so its engagement begins on
    # the planet's true involute, ahead of the base-circle/root-fillet junction.
    ka = RING_ADDENDUM


# The named finishes are shared by the studio renderer and the editable STEP assembly.
FINISHES = {
    "cast iron": "#373a3b",
    "black oxide": "#292e2e",
    "blued steel": "#4d5659",
    "ground steel": "#aab1af",
    "cut steel": "#c7c9c2",
    "turned titanium": "#848b88",
    "bearing steel": "#c6cbc9",
    "spring steel": "#505553",
    "seal": "#252a28",
    "race cage": "#697166",
    "phosphated steel": "#535b56",
    "polished ball": "#dce0d8",
    "brass witness": "#ccaa65",
}


def xy(radius, angle):
    angle = math.radians(angle)
    return radius * math.cos(angle), radius * math.sin(angle)


def circle(radius, x=0, y=0):
    return cq.Wire.makeCircle(radius, (x, y, 0), Z)


def polygon(points):
    return cq.Wire.makePolygon([cq.Vector(x, y, 0) for x, y in points], close=True)


def regular(radius, sides, phase=0):
    return polygon([xy(radius, phase + 360 * i / sides) for i in range(sides)])


def extrusion(outline, holes, bottom, top):
    return cq.Solid.extrudeLinear(outline, holes, (0, 0, top - bottom)).translate(
        (0, 0, bottom)
    )


def turn(points):
    # Lathe a cross-section, specified as (radius, height).
    return (
        cq.Workplane("XZ").polyline(points).close().revolve(360, (0, 0), (0, 1)).val()
    )


def cutter(radius, x, y, bottom, top):
    return cq.Solid.makeCylinder(radius, top - bottom, (x, y, bottom))


def rad_cut(part, radius, radial_position, angles, bottom, top):
    bits = [cutter(radius, *xy(radial_position, a), bottom, top) for a in angles]
    return part.cut(*bits)


def axial_section(gear):
    """Four continuous cq_gears curves per tooth, including its real circular root."""
    left, tip, right, root = [
        np.asarray(curve)
        for curve in (
            gear.t_lflank_pts,
            gear.t_tip_pts,
            gear.t_rflank_pts,
            gear.t_root_pts,
        )
    ]
    edges = []
    contour = []
    for tooth in range(gear.z):
        angle = -tooth * math.tau / gear.z
        c, s = math.cos(angle), math.sin(angle)

        def rotate(curve):
            return [cq.Vector(c * x - s * y, s * x + c * y, 0) for x, y, _ in curve]

        for curve, arc in ((left, False), (tip, True), (right, False), (root, True)):
            shape = rotate(curve)
            if arc:
                edges.append(
                    cq.Edge.makeThreePointArc(
                        shape[0], shape[len(shape) // 2], shape[-1]
                    )
                )
            else:
                edges.append(cq.Edge.makeSpline(shape[::3] + [shape[-1]]))
            for p in shape[0:-1:2]:
                contour.append([round(p.x, 4), round(p.y, 4)])
    return cq.Wire.assembleEdges(edges), contour


def compound(shapes):
    return cq.Compound.makeCompound(shapes)


def carrier_web(thin=False):
    # Two plates capture the pins on both sides of the planets. The service-side
    # bridge has tapered struts, milled through slots, and visible bearing bores.
    bottom, top = (6.72, 8.12) if thin else (-3.10, -0.45)
    hub_outer = 5.96 if thin else 7.2
    hub_bore = 4.25 if thin else 3.52
    boss = 4.03 if thin else 4.78
    parts = [cutter(hub_outer, 0, 0, bottom, top)]
    angles = [PIN_AZIMUTH + i * 120 for i in range(3)]
    for a in angles:
        px, py = xy(PIN_RADIUS, a)
        bar = extrusion(
            polygon(
                [
                    (3, -2.35),
                    (14.9, -1.61),
                    (18, -2.55),
                    (18, 2.55),
                    (14.9, 1.61),
                    (3, 2.35),
                ]
            ),
            [],
            bottom,
            top,
        )
        parts.extend([bar.rotate((0, 0, 0), Z, a), cutter(boss, px, py, bottom, top)])
    result = parts[0].fuse(*parts[1:]).clean()
    holes = [cutter(hub_bore, 0, 0, bottom - 0.1, top + 0.1)]
    for a in angles:
        px, py = xy(PIN_RADIUS, a)
        holes.append(cutter(2.26, px, py, bottom - 0.1, top + 0.1))
        if thin:
            slot = (
                cq.Workplane("XY").slot2D(6.8, 1.02).extrude(top - bottom + 0.2).val()
            )
            slot = slot.translate((10.75, 0, bottom - 0.1)).rotate((0, 0, 0), Z, a)
            holes.append(slot)
    result = result.cut(*holes).clean()
    return cq.Workplane(obj=result).faces(">Z or <Z").edges().chamfer(0.13).val()


@dataclass
class Instance:
    name: str
    solid: str
    finish: str
    group: str = "fixed"
    x: float = 0
    y: float = 0
    z: float = 0
    angle: float = 0


def make_assembly():
    solids = {}
    instances = []

    def add(name, shape, finish, group="fixed", **pose):
        solids[name] = shape
        instances.append(Instance(name, name, finish, group, **pose))

    def repeat(name, shape, finish, arrivals):
        solids[name] = shape
        for suffix, group, x, y, z, angle in arrivals:
            instances.append(
                Instance(f"{name} {suffix}", name, finish, group, x, y, z, angle)
            )

    # Machined transmission case: mounting ear flange, ribbed barrel, seal and bearing land.
    flange_pts = []
    for i in range(108):
        a = i * 360 / 108
        lobe = (0.5 + 0.5 * math.cos(math.radians(6 * (a - 40)))) ** 3
        r = 33.8 + 4.3 * lobe
        flange_pts.append(cq.Vector(*xy(r, a), 0))
    flange_wire = cq.Wire.assembleEdges([cq.Edge.makeSpline(flange_pts, periodic=True)])
    foot_angles = [40 + 60 * i for i in range(6)]
    foot = extrusion(
        flange_wire,
        [circle(21.1)] + [circle(1.48, *xy(35.3, a)) for a in foot_angles],
        -11.5,
        -9.05,
    )
    foot = cq.Workplane(obj=foot).faces(">Z or <Z").edges().chamfer(0.26).val()
    add("Six-ear motor flange", foot, "turned titanium")
    barrel = [
        (30.6, -10.1),
        (31.0, -10.6),
        (32.3, -10.6),
        (33.0, -10.0),
        (33.0, -8.95),
        (33.4, -8.86),
        (33.5, -8.63),
        (33.5, -8.28),
        (32.86, -8.10),
    ]
    for z in [-7.65, -6.3, -4.95, -3.6, -2.25]:
        barrel.extend(
            [(32.86, z), (33.40, z + 0.12), (33.48, z + 0.53), (32.86, z + 0.66)]
        )
    barrel.extend(
        [
            (32.86, -0.78),
            (33.72, -0.45),
            (33.72, 4.45),
            (33.40, 5.12),
            (32.94, 5.35),
            (31.52, 5.35),
            (31.52, -2.95),
            (30.6, -3.3),
        ]
    )
    add("Finned motor case", turn(barrel), "cast iron")
    add(
        "Inner bearing bulkhead",
        turn(
            [
                (4.8, -9.1),
                (30.8, -9.1),
                (31.1, -8.7),
                (31.1, -7.66),
                (30.75, -7.39),
                (6, -7.39),
                (4.8, -7.74),
            ]
        ),
        "black oxide",
    )
    # Thin-section output bearing. An open service cut exposes both races and
    # several individual balls. The raceway circles share the balls' centres.
    outer_race = (
        cq.Workplane("XZ")
        .moveTo(29.30, -7.32)
        .lineTo(30.58, -7.32)
        .lineTo(31.01, -7.08)
        .lineTo(31.01, -3.09)
        .lineTo(30.76, -2.84)
        .lineTo(29.33, -2.84)
        .lineTo(29.33, -3.94)
        .threePointArc((29.70, -5.03), (29.30, -6.14))
        .close()
        .revolve(360, (0, 0), (0, 1))
        .val()
    )
    add("Outer bearing race", outer_race, "ground steel")
    inner_race = (
        cq.Workplane("XZ")
        .moveTo(25.77, -7.28)
        .lineTo(27.32, -7.28)
        .lineTo(27.32, -6.18)
        .threePointArc((26.92, -5.03), (27.32, -3.88))
        .lineTo(27.32, -2.88)
        .lineTo(25.86, -2.88)
        .lineTo(25.55, -3.16)
        .lineTo(25.55, -7.00)
        .close()
        .revolve(360, (0, 0), (0, 1))
        .val()
    )
    add("Inner bearing race", inner_race, "bearing steel", "carrier")
    ball_r = 1.39
    ball = cq.Solid.makeSphere(ball_r, (0, 0, 0), (0, 0, 1), -90, 90, 360)
    ball_angles = [-1.5 + i * 360 / 40 for i in range(40)]
    ball_set = [
        (str(i + 1), "cage", *xy(28.31, a), -5.03, 0) for i, a in enumerate(ball_angles)
    ]
    repeat("Output bearing ball", ball, "polished ball", ball_set)
    bearing_cage = turn(
        [
            (27.61, -6.62),
            (28.84, -6.62),
            (29.00, -6.45),
            (29.00, -6.19),
            (28.22, -6.03),
            (27.61, -6.19),
        ]
    )
    add("Pressed ball retainer", bearing_cage, "race cage", "cage")
    # The small pressed fingers hold circumferential spacing; the lip and
    # labyrinth seal below the cage retain grease around the inner track.
    finger = cq.Workplane("XY").box(0.95, 1.08, 1.58).edges().chamfer(0.17).val()
    between = [
        (str(i + 1), "cage", *xy(28.31, a + 4.5), -5.65, a + 4.5)
        for i, a in enumerate(ball_angles)
    ]
    repeat("Separator finger", finger, "race cage", between)
    add(
        "Bearing labyrinth seal",
        turn(
            [
                (26.4, -7.67),
                (30.61, -7.67),
                (30.61, -7.41),
                (30.12, -7.18),
                (29.61, -7.34),
                (27.18, -7.36),
                (26.70, -7.21),
                (26.4, -7.29),
            ]
        ),
        "seal",
    )
    # The back of the carrier is an open web landing on the inner race. Milled
    # windows are genuine through-slots; the floor is visible between them.
    drum = turn(
        [
            (4.30, -7.12),
            (24.88, -7.12),
            (25.81, -6.87),
            (25.85, -3.25),
            (25.62, -2.98),
            (24.12, -2.98),
            (23.78, -4.82),
            (5.21, -4.82),
            (4.30, -5.04),
        ]
    )
    openings = []
    for a in [18 + 60 * i for i in range(6)]:
        slot = (
            cq.Workplane("XY")
            .slot2D(13.5, 5.5)
            .extrude(3.58)
            .val()
            .translate((15.9, 0, -7.6))
            .rotate((0, 0, 0), Z, a)
        )
        openings.append(slot)
    add("Windowed output drum", drum.cut(*openings), "phosphated steel", "carrier")
    add(
        "Rear bearing collar",
        turn(
            [
                (6, -13.65),
                (17.6, -13.65),
                (18.2, -13.1),
                (18.2, -11.52),
                (21, -11.52),
                (21.35, -11.20),
                (21.35, -9.5),
                (6, -9.5),
            ]
        ),
        "black oxide",
    )
    add(
        "Output shaft",
        turn(
            [
                (3.1, -18.6),
                (6.25, -18.6),
                (6.55, -18.30),
                (6.55, -15.7),
                (6.1, -15.55),
                (6.1, -14.92),
                (6.55, -14.8),
                (6.55, -13.0),
                (7.1, -12.7),
                (7.1, -10.2),
                (7.5, -9.8),
                (7.5, -6.5),
                (3.1, -6.5),
            ]
        ),
        "ground steel",
        "carrier",
    )
    add(
        "Case seal",
        turn(
            [(32.08, 4.96), (33.16, 4.96), (33.4, 5.16), (33.24, 5.36), (32.08, 5.36)]
        ),
        "seal",
    )
    add(
        "Outer retaining shoulder",
        turn(
            [
                (31.28, 4.92),
                (33.02, 4.92),
                (33.56, 5.25),
                (33.56, 5.63),
                (33.21, 5.96),
                (31.57, 5.96),
                (31.28, 5.71),
            ]
        ),
        "turned titanium",
    )

    # A ground involute ring is held by six mechanically distinct fasteners.
    spur_wire, spur_contour = axial_section(
        SpurGear(
            MODULE, TEETH, 5.4, pressure_angle=PRESSURE_ANGLE, backlash=SPUR_BACKLASH
        )
    )
    ring_wire, ring_contour = axial_section(
        RelievedRing(
            MODULE, 54, 5.4, 3.45, pressure_angle=PRESSURE_ANGLE, backlash=RING_BACKLASH
        )
    )
    fastener_angles = [13 + 60 * i for i in range(6)]
    ring_local_angles = [a - RING_PHASE for a in fastener_angles]
    ring = extrusion(
        circle(31.57),
        [ring_wire] + [circle(0.94, *xy(29.91, a)) for a in ring_local_angles],
        -0.2,
        5.35,
    )
    ring = rad_cut(ring, 1.49, 29.91, ring_local_angles, 4.87, 5.42)
    # Fixed quadrant, read against the outbound carrier arm. The two long
    # index cuts are ninety degrees apart and the short ones divide the sweep.
    index_slots = []
    for number, degree in enumerate((20, 50, 80, 110)):
        inner = 28.52 if number in (0, 3) else 29.25
        half = 0.185 if number in (0, 3) else 0.14
        cut = extrusion(
            polygon(
                [
                    (inner, -half),
                    (30.54, -half),
                    (30.68, 0),
                    (30.54, half),
                    (inner, half),
                ]
            ),
            [],
            5.10,
            5.40,
        )
        index_slots.append(cut.rotate((0, 0, 0), Z, degree - RING_PHASE))
    ring = ring.cut(*index_slots)
    add("Stationary internal ring, 54 teeth", ring, "ground steel", angle=RING_PHASE)
    ink = compound(
        [
            q.intersect(cq.Solid.makeCylinder(32, 0.019, (0, 0, 5.096)))
            for q in index_slots
        ]
    )
    add("Stationary quadrant scale", ink, "black oxide", angle=RING_PHASE)
    screws = [
        (str(i + 1), "fixed", *xy(29.91, a), 0, 17 + i * 11)
        for i, a in enumerate(fastener_angles)
    ]
    screw_head = turn(
        [
            (0.05, 4.76),
            (1.25, 4.76),
            (1.36, 4.94),
            (1.36, 5.40),
            (1.22, 5.57),
            (0.05, 5.57),
        ]
    )
    hexbit = extrusion(regular(0.76, 6, 30), [], 5.03, 5.65)
    repeat("Ring socket cap", screw_head.cut(hexbit), "black oxide", screws)
    repeat(
        "Socket floor",
        extrusion(regular(0.743, 6, 30), [], 5.032, 5.041),
        "seal",
        screws,
    )

    # A thin C-shaped wire is snapped into the case above its retaining land.
    clip = turn(
        [(32.05, 5.955), (32.5, 5.955), (32.54, 6.03), (32.46, 6.11), (32.05, 6.11)]
    )
    slot = (
        cq.Workplane("XY")
        .box(4, 4, 1, centered=(True, True, False))
        .translate((32, 0, 5.6))
        .val()
    )
    add("Retaining wire", clip.cut(slot), "spring steel", angle=67)
    pin_axes = [(str(i + 1), f"planet-{i}", 0, 0, 0, 0) for i in range(3)]
    pin_on_carrier = [
        (
            str(i + 1),
            "carrier",
            *xy(PIN_RADIUS, PIN_AZIMUTH + 120 * i),
            0,
            PIN_AZIMUTH + 120 * i,
        )
        for i in range(3)
    ]

    # Machine the top waist and bore rather than painting fake holes on the face.
    lower, upper = -0.03, 5.15
    sun_holes = [circle(2.56)]
    sun = extrusion(spur_wire, sun_holes, lower, upper)
    sun = cq.Workplane(obj=sun).faces(">Z").edges().chamfer(0.135).val()
    turn_relief = turn(
        [(4.07, 4.84), (6.76, 4.84), (7.01, 5.16), (7.01, 5.36), (4.07, 5.36)]
    )
    tip_bevel = turn(
        [(9.57, 5.15), (10.01, 4.64), (10.26, 4.64), (10.26, 5.35), (9.57, 5.35)]
    )
    key_seat = cq.Workplane("XY").box(0.96, 0.79, 5.85).val().translate((2.64, 0, 2.48))
    add(
        "Input sun, 18 teeth",
        sun.cut(turn_relief, tip_bevel, key_seat),
        "cut steel",
        "sun",
    )
    key = (
        cq.Workplane("XY")
        .box(0.85, 0.76, 3.95)
        .edges("|Z")
        .chamfer(0.06)
        .val()
        .translate((2.59, 0, 2.42))
    )
    add("Input shaft key", key, "spring steel", "sun")
    planet_holes = [circle(2.62)] + [
        circle(1.19, *xy(5.15, 17 + 120 * i)) for i in range(3)
    ]
    planet = extrusion(spur_wire, planet_holes, lower, upper)
    planet = cq.Workplane(obj=planet).faces(">Z").edges().chamfer(0.135).val()
    planet = planet.cut(turn_relief, tip_bevel)
    oil_breaks = [
        cq.Solid.makeCone(1.185, 1.42, 0.27, (*xy(5.15, 17 + 120 * i), 4.59))
        for i in range(3)
    ]
    planet = planet.cut(*oil_breaks)
    repeat("Planet pinion, 18 teeth", planet, "ground steel", pin_axes)
    journal = turn(
        [
            (2.235, -0.12),
            (2.57, -0.12),
            (2.605, 0.03),
            (2.605, 4.96),
            (2.53, 5.06),
            (2.235, 5.06),
        ]
    )
    repeat("Planet journal sleeve", journal, "bearing steel", pin_axes)
    repeat(
        "Planet race",
        turn(
            [
                (2.22, 4.96),
                (2.62, 4.96),
                (2.80, 5.16),
                (2.80, 5.32),
                (2.67, 5.44),
                (2.22, 5.44),
            ]
        ),
        "bearing steel",
        pin_axes,
    )
    # Hairline grooves catch two different reflection bands around the face web.
    track = compound(
        [
            turn([(r, 4.838), (r + 0.09, 4.838), (r + 0.09, 4.858), (r, 4.858)])
            for r in (6.23, 6.52)
        ]
    )
    repeat("Planet turning lines", track, "turned titanium", pin_axes)
    # Carrier cage is intentionally open. The strut scribes orbital motion while
    # witness marks on the input and output remain distinguishable at card size.
    add(
        "Carrier coupling hub",
        turn(
            [
                (3.14, -6.85),
                (5.95, -6.85),
                (6.35, -6.45),
                (6.35, -5.18),
                (6.72, -4.88),
                (6.72, -3.24),
                (6.99, -3.08),
                (6.99, -2.88),
                (3.55, -2.88),
                (3.55, -4.30),
                (3.14, -4.56),
            ]
        ),
        "ground steel",
        "carrier",
    )
    add("Output carrier, inner web", carrier_web(), "turned titanium", "carrier")
    add("Output carrier, outer bridge", carrier_web(True), "blued steel", "carrier")
    pin = turn(
        [
            (0.05, -3.14),
            (2.07, -3.14),
            (2.22, -2.96),
            (2.22, 8.05),
            (2.82, 8.05),
            (2.98, 8.22),
            (2.98, 8.49),
            (2.76, 8.69),
            (0.05, 8.69),
        ]
    )
    pin_hex = extrusion(regular(0.99, 6, 16), [], 8.17, 8.81)
    repeat("Hardened orbit pin", pin.cut(pin_hex), "bearing steel", pin_on_carrier)
    repeat(
        "Orbit pin socket",
        extrusion(regular(0.96, 6, 16), [], 8.172, 8.18),
        "black oxide",
        pin_on_carrier,
    )
    shim = turn([(2.81, 8.07), (3.60, 8.07), (3.65, 8.18), (3.51, 8.24), (2.81, 8.24)])
    repeat("Carrier thrust washer", shim, "spring steel", pin_on_carrier)
    add(
        "Input spindle",
        turn(
            [
                (0.05, -20.65),
                (2.26, -20.65),
                (2.52, -20.38),
                (2.52, 4.95),
                (3.43, 4.95),
                (3.65, 5.19),
                (3.65, 6.64),
                (3.43, 6.73),
                (3.43, 7.13),
                (3.89, 7.24),
                (3.89, 8.56),
                (3.58, 8.81),
                (3.58, 10.33),
                (3.30, 10.73),
                (0.05, 10.73),
            ]
        ),
        "cut steel",
        "sun",
    )
    spindle_bit = extrusion(regular(1.58, 6, 30), [], 10.53, 10.76)
    solids["Input spindle"] = solids["Input spindle"].cut(spindle_bit, key_seat)
    add(
        "Spindle recess",
        extrusion(regular(1.54, 6, 30), [], 10.535, 10.545),
        "black oxide",
        "sun",
    )
    input_mark = extrusion(
        polygon([(1.53, -0.56), (2.86, -0.72), (3.26, 0), (2.86, 0.72), (1.53, 0.56)]),
        [],
        10.725,
        10.765,
    )
    add("Input angular index", input_mark, "brass witness", "sun", angle=88)
    sun_tick = extrusion(
        polygon([(4.18, -0.48), (6.61, -0.57), (6.74, 0), (6.61, 0.57), (4.18, 0.48)]),
        [],
        4.842,
        4.88,
    )
    add("Input face index", sun_tick, "brass witness", "sun", angle=88)
    output_mark = extrusion(
        polygon([(5.85, -1.97), (13.64, -1.36), (13.64, -0.60), (5.85, -0.80)]),
        [],
        8.11,
        8.155,
    )
    add(
        "Carrier angular index",
        output_mark,
        "brass witness",
        "carrier",
        angle=PIN_AZIMUTH,
    )
    # Witness dimple on each pinion reveals its own spin, even under the bridge.
    dimple = cutter(0.42, *xy(7.32, 68), 5.148, 5.19)
    repeat("Pinion timing punch", dimple, "black oxide", pin_axes)
    return solids, instances, {"spur": spur_contour, "ring": ring_contour}


def pose(item):
    angle = item.angle
    px, py = item.x, item.y
    if item.group.startswith("planet-"):
        i = int(item.group[-1])
        azimuth = PIN_AZIMUTH + i * 120
        cx, cy = xy(PIN_RADIUS, azimuth)
        # The pitch line passes a sun tooth and must pass a planet gap.
        angle += 10
        px, py = px + cx, py + cy
    return px, py, item.z, angle


def section_view(solids, instances):
    """Cut stationary walls in the plate, retaining the complete ring in the STEP master."""
    fixed_shell = {
        "Finned motor case",
        "Case seal",
        "Outer retaining shoulder",
        "Stationary internal ring, 54 teeth",
        "Outer bearing race",
        "Retaining wire",
    }

    def wedge(angle):
        points = [(0, 0)] + [
            xy(45, SECTION[0] + i * (SECTION[1] - SECTION[0]) / 16 - angle)
            for i in range(17)
        ]
        return extrusion(polygon(points), [], CUT_FLOOR, 11)

    display = solids.copy()
    displayed = []
    for item in instances:
        if item.solid in {
            "Input shaft key",
            "Planet journal sleeve",
            "Carrier coupling hub",
        }:
            # Fully enclosed in all service-view poses. Keep these joints in the STEP.
            continue
        if item.solid in fixed_shell:
            display[item.solid] = display[item.solid].cut(wedge(item.angle)).clean()
        if item.solid in {"Ring socket cap", "Socket floor"}:
            a = math.degrees(math.atan2(item.y, item.x))
            if SECTION[0] < a < SECTION[1]:
                continue
        displayed.append(item)
    names = {i.solid for i in displayed}
    return {k: v for k, v in display.items() if k in names}, displayed
