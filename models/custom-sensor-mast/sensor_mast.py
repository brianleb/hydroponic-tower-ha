"""Parametric Modular Drop-In Hydroponic Bucket Sensor Mast (Build123d).

Designed for a 5-gallon Homer bucket (285.75 mm straight ID, 2.0 mm lid) with
a 203.2 mm MakerWorld center bulkhead nut, leaving a 41.28 mm radial corridor.
All submerged parts are 100% PETG (zero submerged metal fasteners) and print
without supports on a 220 x 220 x 220 mm bed (e.g., Flashforge AD5X).

Parts generated (print quantities for a standard 5-gallon bucket):
  - mast_segment    (2x) Identical self-mating slotted root-guard mast segments
  - float_carrier   (2x) Identical bayonet-locking float holders (Low & Critical)
  - probe_carrier   (1x) Bayonet-locking DS18B20 snap-grip probe holder
  - mast_top_cap    (1x) Drop-in pull handle + cable exit cap (pins to Seg 1)
  - lid_port_collar (1x) Threaded lid port sleeve (drops into 35 mm / 1-3/8" hole)
  - lid_lock_nut    (1x) Round knurled retaining nut (39.6 mm max OD; spins 360 deg)
  - lock_pin        (2x) Flush split-barb PETG joint pins (stay inside 29.2 mm OD)
"""

from __future__ import annotations

import math
from pathlib import Path
from build123d import (
    Align,
    Axis,
    Box,
    BuildSketch,
    Circle,
    Color,
    Compound,
    Cone,
    Cylinder,
    Edge,
    Location,
    Locations,
    Mode,
    Plane,
    PolarLocations,
    Polygon,
    Rectangle,
    RectangleRounded,
    Rot,
    Solid,
    Vector,
    export_step,
    export_stl,
    extrude,
)

# =============================================================================
# NAMED PARAMETERS (all dimensions in mm)
# =============================================================================

# --- Measured Bucket, Lid & Bulkhead Constraints ---
LID_THICKNESS = 2.0
BUCKET_ID = 285.75  # 11.25 in straight vertical wall
BULKHEAD_NUT_OD = 203.2  # MakerWorld 524581 nut
LID_HOLE_DIA = 35.0  # Standard 1-3/8" hole saw / spade bit
RADIAL_FLANGE_MAX = 39.4  # Strictly < (285.75 - 203.2)/2 = 41.275 mm

# --- Measured Sensor Hardware ---
FLOAT_THREAD_DIA = 7.5
FLOAT_THREAD_LEN = 12.0
FLOAT_NUT_H = 7.0
FLOAT_BODY_OD = 17.5
FLOAT_BODY_LEN = 18.0
FLOAT_TOTAL_LEN = 47.0

PROBE_OD = 5.85  # DS18B20 stainless barrel
PROBE_LEN = 50.0  # Including 15 mm upper heat-shrink sheath

# --- FDM PETG Clearances (generous tolerances for tight-printing PETG profiles) ---
SLIP_CLEARANCE = 0.50  # Radial clearance for drop-in mast inside collar (1.0 mm dia)
JOINT_CLEARANCE = 0.45  # Radial clearance for spigot/socket & carrier disc (0.9 mm dia)
THREAD_CLEARANCE = 0.50  # Radial clearance for 3D-printed coarse threads (1.0 mm dia)
PIN_CLEARANCE = 0.35  # Radial clearance for PETG split lock pin (0.7 mm dia)

# --- Lid Port Collar & Knurled Nut ---
COLLAR_BORE_ID = 30.0  # Clear drop-in bore (mast OD 29.0 -> 0.5 mm/side gap)
COLLAR_FLANGE_H = 3.5
COLLAR_FLANGE_X = 46.0  # Tangential flange width
COLLAR_FLANGE_Y = RADIAL_FLANGE_MAX  # Radial width (clears bulkhead + wall)
COLLAR_SLEEVE_LEN = 12.0  # Below lid top (clamps lids 1.5 - 6.0 mm thick)
THREAD_PITCH = 3.6
THREAD_DEPTH = 0.85  # Coarse 39 deg printable flank -> smooth engagement w/ 0.50 gap
THREAD_MAJOR_DIA = 34.4  # Drops into 35.0 mm (1-3/8") hole
THREAD_MINOR_DIA = THREAD_MAJOR_DIA - 2.0 * THREAD_DEPTH  # 32.7 mm (1.35 mm wall)
NUT_OD = 39.8  # Spins 360 deg cleanly inside 41.28 mm radial corridor
NUT_H = 8.0
NUT_FLUTE_COUNT = 12
NUT_FLUTE_DEPTH = 0.50  # Keeps >= 1.70 mm solid nut wall behind thread root

# --- Modular Self-Mating Mast Segment ---
MAST_OD = COLLAR_BORE_ID - 2.0 * SLIP_CLEARANCE  # 29.0 mm
MAST_WALL = 2.4  # 6 perimeters @ 0.4 mm nozzle
MAST_ID = MAST_OD - 2.0 * MAST_WALL  # 24.2 mm
SEG_PITCH_H = 150.0  # Effective stacked length per segment (2x = 300 mm)
SPIGOT_LEN = 12.0  # Interlocking male spigot below z=0
SPIGOT_OD = MAST_ID - 2.0 * JOINT_CLEARANCE  # 23.3 mm
SPIGOT_WALL = 2.1
SPIGOT_ID = SPIGOT_OD - 2.0 * SPIGOT_WALL  # 19.1 mm

# Rear external wire chase (-Y side) — keeps all wires outside float chamber
# Lip thickness at X = +/-3.2 mm is >= 1.4 mm (> 1.2 mm FDM minimum)
CHASE_W = 6.4  # Interior pocket width
CHASE_SLIT_W = 3.6  # Snap-in cable entry opening (fits float & DS18B20 cables)
CHASE_FLOOR_Y = -9.7  # Pocket floor
CHASE_LIP_INNER_Y = -12.7  # Leaves >= 1.4 mm thick retention lips at outer edge
CHASE_INNER_WALL_Y = -8.2  # 1.5 mm solid wall separating wires from floats

# Cross-pin locking joint (oriented 40 deg from X so clear of wire chase & tracks)
PIN_ANGLE_DEG = 40.0
PIN_HOLE_DIA = 5.0  # Generous bore for tight PETG horizontal hole shrinkage
PIN_SHAFT_DIA = PIN_HOLE_DIA - 2.0 * PIN_CLEARANCE  # 4.30 mm
PIN_Z_FROM_RIM = 6.5  # Center height below top rim / below spigot shoulder
PIN_FLAT_HALF_SPAN = 12.85  # Keeps >= 0.53 mm radial clearance inside 30 mm collar bore
PIN_AXIAL_CLEAR = 0.30  # Generous axial clearance between flats & head/barb
PIN_HEAD_DIA = 5.6
PIN_HEAD_T = 1.0
PIN_BARB_LEN = 1.15

# Bayonet slide-and-twist height adjustment tracks (along +/-X)
# 18 mm pitch allows a single continuous monotonic 45 deg roof ramp per pocket
# (zero jagged teeth, zero hanging points, 100% support-free!) with >= 4 mm solid web
TRACK_SLOT_W = 5.2  # Vertical guide slot width (Y) — 0.7 mm/side over 3.8 mm lug
BAYONET_TWIST_DEG = 32.0  # CCW lock rotation
BAYONET_STEP_Z = 17.5
BAYONET_Z_LEVELS = [18.0 + i * BAYONET_STEP_Z for i in range(7)]  # 18..123 mm (7/seg)
BAYONET_POCKET_H = 5.0
BAYONET_DROP_Z = 1.2  # Downward seating drop inside locked pocket

# Front root-guard / slosh-dampening water slots (+Y arc)
WATER_SLOT_W = 3.2
WATER_SLOT_ANGLES_DEG = [90.0, 64.0, 116.0]  # Clear of 32 deg bayonet pockets
WATER_SLOT_Z0 = 18.0
WATER_SLOT_Z1 = 132.0

# --- Float & Probe Carriers ---
CARRIER_DISC_OD = MAST_ID - 2.0 * JOINT_CLEARANCE  # 23.3 mm
CARRIER_REAR_R = 7.5  # Clears CHASE_INNER_WALL_Y (-8.2) by 0.7 mm at ALL angles
CARRIER_THICK = 3.6  # Leaves 12.0 - 3.6 = 8.4 mm > 7.0 mm float hex nut
FLOAT_CENTER_Y = 1.9  # ~1.45 mm front & back clearance for 17.5 mm float
FLOAT_HOLE_DIA = FLOAT_THREAD_DIA + 0.9  # 8.4 mm (compensates PETG hole shrinkage)
FLOAT_WIRE_SLOT_W = 3.6  # Install wired floats without disconnecting
CARRIER_LUG_SPAN = MAST_OD - 0.8  # 28.2 mm (flush inside 29.0 mm mast OD)
CARRIER_LUG_W = 3.8  # 0.6-0.7 mm/side clearance in track & bayonet pocket
CARRIER_LUG_H = 3.6  # Vertical thickness of lug

PROBE_BOSS_H = 12.0
PROBE_GRIP_ID = PROBE_OD + 0.30  # 6.15 mm (prints ~5.85 mm firm grip in tight PETG)
PROBE_GRIP_WALL = 2.6
PROBE_FLEX_SLIT_W = 2.6

# --- Mast Top Cap (Drop-In Handle & Light Block) ---
CAP_FLANGE_H = 4.0
CAP_HANDLE_H = 10.0  # Total cap above collar = 14 mm; prints upside-down flat
CAP_CABLE_NOTCH_W = 7.2


# =============================================================================
# HELPER FUNCTIONS (explicit world transforms — never rely on sketch-only Plane)
# =============================================================================


def sketch_on_plane(plane: Plane, face_xy) -> object:
    """Place a 2D face built in local Plane.XY onto an arbitrary 3D Plane."""
    return plane.location * face_xy


def make_trapezoidal_thread(
    radius_base: float,
    pitch: float,
    height: float,
    depth: float,
    internal: bool = False,
    z_start: float = 0.0,
) -> Solid:
    """Create a 45-degree printable trapezoidal helical ridge solid.

    Sweeps a radial-axial trapezoid along a helical spine with the section
    explicitly transformed into the helix's normal plane at t=0.
    """
    overlap = 0.30
    crest_h = 0.16 * pitch  # 0.58 mm flat crest
    # True flank spans (depth + overlap) radially -> dz = 1.22 * (depth + overlap)
    # gives ~39 deg overhang from vertical (< 45 deg even with helix slope!)
    flank_dz = (depth + overlap) * 1.22  # 1.28 mm per flank
    base_h = min(crest_h + 2.0 * flank_dz, 0.88 * pitch)  # 3.14 mm < 3.6 mm pitch
    sign = -1.0 if internal else 1.0

    helix = Edge.make_helix(
        pitch=pitch,
        height=height,
        radius=radius_base,
        center=(0, 0, 0),
        normal=(0, 0, 1),
    )

    # Normal plane at helix start (radius_base, 0, 0):
    # local X = radial outward (+X), local Z = helix tangent (~+Y), local Y = ~+Z
    start_pt = helix @ 0
    start_tan = helix % 0
    p_norm = Plane(origin=start_pt, x_dir=Vector(1, 0, 0), z_dir=start_tan)

    x_root = -sign * overlap
    x_tip = sign * depth
    pts = [
        (x_root, -base_h / 2.0),
        (x_tip, -crest_h / 2.0),
        (x_tip, crest_h / 2.0),
        (x_root, base_h / 2.0),
    ]
    with BuildSketch(Plane.XY) as sk:
        Polygon(*pts, align=None)
    section = sketch_on_plane(p_norm, sk.face())

    ridge = Solid.sweep(section, path=helix, is_frenet=True)
    assert ridge.volume > 100.0, f"Degenerate thread sweep volume={ridge.volume}"
    return ridge.translate((0, 0, z_start))


def make_teardrop_pin_cutter(
    dia: float, length: float, angle_deg: float, z_pos: float
) -> Solid:
    """Horizontal teardrop bore along angle_deg in XY so top prints support-free."""
    r = dia / 2.0
    with BuildSketch(Plane.XY) as sk:
        Circle(r)
        Polygon(
            (-r * math.cos(math.radians(45)), r * math.sin(math.radians(45))),
            (0.0, r * math.sqrt(2.0)),
            (r * math.cos(math.radians(45)), r * math.sin(math.radians(45))),
            align=None,
        )
    # Plane.YZ has local X=+Y, local Y=+Z, normal=+X
    face_yz = sketch_on_plane(Plane.YZ, sk.face())
    cutter = extrude(face_yz, amount=length / 2.0, both=True)
    return cutter.rotate(Axis.Z, angle_deg).translate((0, 0, z_pos))


def make_spigot_profile(length: float, z_top: float) -> Solid:
    """Self-aligning hollow D-bore male spigot with >= 2.0 mm solid flat wall."""
    r_out = SPIGOT_OD / 2.0
    r_in = SPIGOT_ID / 2.0
    z_bot = z_top - length
    # Clear CHASE_INNER_WALL_Y (-8.3 mm) toward +Y (open chamber) by JOINT_CLEARANCE
    flat_y = CHASE_INNER_WALL_Y + JOINT_CLEARANCE  # -8.0 mm clears -8.3 wall
    # Inner bore also clipped flat at flat_y + SPIGOT_WALL (-5.9 mm) so wall stays >= 2.1 mm!
    inner_flat_y = flat_y + SPIGOT_WALL

    with BuildSketch(Plane.XY) as sk:
        Circle(r_out)
        with Locations((0, flat_y - 10.0)):
            Rectangle(SPIGOT_OD + 4.0, 20.0, mode=Mode.SUBTRACT)
        # Inner D-bore (clipped at inner_flat_y so rear wall is a solid 2.1 mm flat)
        Circle(r_in, mode=Mode.SUBTRACT)
        with Locations((0, inner_flat_y - 10.0)):
            Rectangle(SPIGOT_OD + 4.0, 20.0, mode=Mode.ADD)
        # Re-clip outer envelope back to D-profile
        Circle(r_out, mode=Mode.INTERSECT)
        with Locations((0, flat_y - 10.0)):
            Rectangle(SPIGOT_OD + 4.0, 20.0, mode=Mode.SUBTRACT)
    spigot = extrude(sk.face(), amount=length).translate((0, 0, z_bot))

    # 45 deg outer lead-in bevel at bottom tip
    lead_in_cone = Cone(
        bottom_radius=r_out - 0.8,
        top_radius=r_out + 1.0,
        height=1.8,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, 0, z_bot))
    upper_mask = Cylinder(
        radius=r_out + 1.0,
        height=length,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, 0, z_bot + 0.8))
    spigot = spigot & (lead_in_cone + upper_mask)

    pin_cut = make_teardrop_pin_cutter(
        PIN_HOLE_DIA, SPIGOT_OD + 6.0, PIN_ANGLE_DEG, z_top - PIN_Z_FROM_RIM
    )
    return spigot - pin_cut


# =============================================================================
# PART BUILDERS (each returned in its natural assembly frame)
# =============================================================================


def build_lid_port_collar() -> Solid:
    """Threaded drop-in lid collar (z = -COLLAR_SLEEVE_LEN .. +COLLAR_FLANGE_H)."""
    r_bore = COLLAR_BORE_ID / 2.0
    r_minor = THREAD_MINOR_DIA / 2.0

    # Top oval/flat-sided flange (39.4 mm radial x 46.0 mm tangential), z = 0..3.5
    with BuildSketch(Plane.XY) as fl_sk:
        RectangleRounded(COLLAR_FLANGE_X, COLLAR_FLANGE_Y, radius=8.0)
    flange = extrude(fl_sk.face(), amount=COLLAR_FLANGE_H)

    # Lower cylindrical sleeve, z = -12.0..0.0 (overlap +0.5 into flange for clean union)
    sleeve = Cylinder(
        radius=r_minor,
        height=COLLAR_SLEEVE_LEN + 0.5,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, 0, -COLLAR_SLEEVE_LEN))

    # External 45 deg printable trapezoidal thread (z = -10.8 .. -2.1)
    thread_ridge = make_trapezoidal_thread(
        radius_base=r_minor,
        pitch=THREAD_PITCH,
        height=8.4,
        depth=THREAD_DEPTH,
        internal=False,
        z_start=-10.6,
    )
    clip_cyl = Cylinder(
        radius=THREAD_MAJOR_DIA / 2.0 + 0.5,
        height=10.2,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, 0, -11.4))

    body = flange + sleeve + (thread_ridge & clip_cyl)

    # Clear drop-in inner bore all the way through
    bore = Cylinder(
        radius=r_bore,
        height=COLLAR_SLEEVE_LEN + COLLAR_FLANGE_H + 2.0,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, 0, -COLLAR_SLEEVE_LEN - 1.0))

    # 45 deg lead-in countersink at top of bore so mast drops in smoothly
    lead_in = Cone(
        bottom_radius=r_bore,
        top_radius=r_bore + 0.9,
        height=0.9,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, 0, COLLAR_FLANGE_H - 0.9))

    # Top front (+Y) anti-rotation alignment pocket (0.6 mm/side clearance for top cap tab)
    key_pocket = Box(
        8.8,
        3.8,
        2.0,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, r_bore + 0.9, COLLAR_FLANGE_H - 1.8))

    part = body - bore - lead_in - key_pocket
    part.label = "lid_port_collar"
    part.color = Color(0.18, 0.48, 0.78)
    return part


def build_lid_lock_nut() -> Solid:
    """Round knurled retaining nut (z = -LID_THICKNESS - NUT_H .. -LID_THICKNESS)."""
    z_top = -LID_THICKNESS
    z_bot = z_top - NUT_H
    r_outer = NUT_OD / 2.0
    # Internal thread root sits radially outside collar major dia by THREAD_CLEARANCE
    r_nut_root = THREAD_MAJOR_DIA / 2.0 + THREAD_CLEARANCE  # 17.55 mm
    nut_thread_depth = THREAD_DEPTH  # crest reaches 16.80 mm (> 16.45 collar minor)

    flute_r = 1.6
    flute_center_r = r_outer + flute_r - NUT_FLUTE_DEPTH
    with BuildSketch(Plane.XY) as nut_sk:
        Circle(r_outer)
        with PolarLocations(radius=flute_center_r, count=NUT_FLUTE_COUNT):
            Circle(flute_r, mode=Mode.SUBTRACT)
        Circle(r_nut_root, mode=Mode.SUBTRACT)
    nut_body = extrude(nut_sk.face(), amount=NUT_H).translate((0, 0, z_bot))

    # Internal helical thread ridge shifted half-pitch (+THREAD_PITCH / 2) from collar:
    # Collar peak starts at z = -10.6 -> first groove sits at -10.6 + 1.8 = -8.8
    nut_thread = make_trapezoidal_thread(
        radius_base=r_nut_root,
        pitch=THREAD_PITCH,
        height=5.2,
        depth=nut_thread_depth,
        internal=True,
        z_start=-10.6 + THREAD_PITCH / 2.0,
    )
    clip_cyl = Cylinder(
        radius=r_outer - 0.6,
        height=NUT_H - 0.8,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, 0, z_bot + 0.4))

    part = nut_body + (nut_thread & clip_cyl)
    part.label = "lid_lock_nut"
    part.color = Color(0.25, 0.62, 0.88)
    return part


def build_mast_segment(label: str = "mast_segment") -> Solid:
    """Identical self-mating slotted mast segment (z = -SPIGOT_LEN .. SEG_PITCH_H).

    Local datum: z = 0 is the lower seating shoulder (top of male spigot);
    z = SEG_PITCH_H (150 mm) is the top socket rim.
    """
    r_out = MAST_OD / 2.0
    r_in = MAST_ID / 2.0

    # 1. Main cylindrical body with integral internal wire-chase partition
    with BuildSketch(Plane.XY) as main_sec:
        Circle(r_out)
        Circle(r_in, mode=Mode.SUBTRACT)
        # Solid backing chord behind wire chase (Y <= CHASE_INNER_WALL_Y)
        with Locations((0, CHASE_INNER_WALL_Y - 10.0)):
            Rectangle(MAST_ID, 20.0, mode=Mode.ADD)
        Circle(r_out, mode=Mode.INTERSECT)
        # External rear wire chase pocket (Y = CHASE_LIP_INNER_Y .. CHASE_FLOOR_Y)
        pocket_h = abs(CHASE_FLOOR_Y - CHASE_LIP_INNER_Y)
        pocket_cy = (CHASE_FLOOR_Y + CHASE_LIP_INNER_Y) / 2.0
        with Locations((0, pocket_cy)):
            Rectangle(CHASE_W, pocket_h, mode=Mode.SUBTRACT)
        # Snap-in cable entry slit through the >= 1.45 mm thick outer retention lips
        with Locations((0, -r_out)):
            Rectangle(CHASE_SLIT_W, 4.4, mode=Mode.SUBTRACT)
    main_body = extrude(main_sec.face(), amount=SEG_PITCH_H)

    # 2. Bottom self-aligning male spigot + monolithic transition ring (z = 0..4)
    spigot = make_spigot_profile(SPIGOT_LEN, z_top=0.0)
    with BuildSketch(Plane.XY) as trans_sk:
        Circle(r_in + 0.8)  # Overlaps 0.8 mm into main_body wall
        with Locations((0, CHASE_INNER_WALL_Y - 10.0)):
            Rectangle(MAST_OD, 20.0, mode=Mode.SUBTRACT)
        Circle(SPIGOT_ID / 2.0, mode=Mode.SUBTRACT)
    trans_ring = extrude(trans_sk.face(), amount=4.0)
    body = main_body + spigot + trans_ring

    # 3. Recessed external flats + teardrop cross-pin hole at top socket
    pin_z = SEG_PITCH_H - PIN_Z_FROM_RIM
    body -= make_teardrop_pin_cutter(
        PIN_HOLE_DIA, MAST_OD + 6.0, PIN_ANGLE_DEG, pin_z
    )
    for sign in (-1.0, 1.0):
        pocket = (
            Box(
                6.0,
                PIN_HEAD_DIA + 2.4,
                PIN_HEAD_DIA + 2.4,
                align=(Align.CENTER, Align.CENTER, Align.CENTER),
            )
            .translate((sign * (PIN_FLAT_HALF_SPAN + 3.0), 0, pin_z))
            .rotate(Axis.Z, PIN_ANGLE_DEG)
        )
        body -= pocket

    # 4. Opposing +/-X vertical bayonet carrier slide tracks (open at top rim)
    track_h = (SEG_PITCH_H + 1.0) - WATER_SLOT_Z0
    track_cut = Box(
        MAST_OD + 4.0,
        TRACK_SLOT_W,
        track_h,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, 0, WATER_SLOT_Z0))
    outer_ring_mask = Cylinder(
        radius=r_out + 2.0,
        height=track_h + 2.0,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, 0, WATER_SLOT_Z0 - 1.0)) - Cylinder(
        radius=r_in - 1.0,
        height=track_h + 4.0,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, 0, WATER_SLOT_Z0 - 2.0))
    body -= track_cut & outer_ring_mask

    # 5. Smooth, support-free bayonet twist-lock pockets at every BAYONET_Z_LEVEL.
    # Each pocket is ONE continuous polygon cut in Plane.YZ (u = Y, v = Z) with a
    # single monotonic 45 deg roof climbing from the solid outer stop (u = 9.8 mm)
    # straight back to the vertical track (u = 2.6 mm) — zero jagged steps, zero
    # bridges, and zero hanging overhangs!
    u_track = TRACK_SLOT_W / 2.0  # 2.6 mm
    u_lip = 4.6  # Leaves 2.0 mm wide solid PETG catch tooth growing straight up
    u_outer = 9.8  # Clears 32 deg locked lug outer edge (9.08 mm) by > 0.7 mm
    roof_rise = u_outer - u_track  # 7.2 mm -> exact 45 deg monotonic ramp!
    with BuildSketch(Plane.XY) as psk:
        Polygon(
            (0.0, 0.0),
            (u_lip, 0.0),
            (u_lip, -BAYONET_DROP_Z),
            (u_outer, -BAYONET_DROP_Z),
            (u_outer, BAYONET_POCKET_H),
            (u_track, BAYONET_POCKET_H + roof_rise),
            (0.0, BAYONET_POCKET_H + roof_rise),
            align=None,
        )
    pface = sketch_on_plane(Plane.YZ, psk.face())
    # Extrude only into the +X wall, then mirror 180 deg around Z for the -X wall
    pcut_pos = extrude(pface, amount=r_out + 2.0)
    pcut_pair = pcut_pos + pcut_pos.rotate(Axis.Z, 180.0)
    for z_lvl in BAYONET_Z_LEVELS:
        body -= pcut_pair.translate((0, 0, z_lvl)) & outer_ring_mask

    # 6. Front (+Y) root-guard / water-exchange slots with 45 deg pointed ends
    for ang in WATER_SLOT_ANGLES_DEG:
        with BuildSketch(Plane.XY) as wsk:
            hw = WATER_SLOT_W / 2.0
            Polygon(
                (0.0, WATER_SLOT_Z0),
                (hw, WATER_SLOT_Z0 + hw),
                (hw, WATER_SLOT_Z1 - hw),
                (0.0, WATER_SLOT_Z1),
                (-hw, WATER_SLOT_Z1 - hw),
                (-hw, WATER_SLOT_Z0 + hw),
                align=None,
            )
        wface = sketch_on_plane(Plane.YZ, wsk.face())
        wcut = extrude(wface, amount=r_out + 2.0).rotate(Axis.Z, ang)
        body -= wcut

    body.label = label
    body.color = Color(0.86, 0.88, 0.90)
    return body


def _make_carrier_base_body() -> Solid:
    """Shared bayonet disc + opposing +/-X lugs for float and probe carriers."""
    r_front = CARRIER_DISC_OD / 2.0
    r_rear = CARRIER_REAR_R
    lug_half_span = CARRIER_LUG_SPAN / 2.0

    with BuildSketch(Plane.XY) as sk:
        Circle(r_front)
        with Locations((0, -r_front)):
            Rectangle(2.0 * r_front + 2.0, 2.0 * r_front, mode=Mode.SUBTRACT)
        Circle(r_rear, mode=Mode.ADD)
        with Locations(Rot(0, 0, BAYONET_TWIST_DEG)):
            RectangleRounded(
                2.0 * lug_half_span, CARRIER_LUG_W, radius=0.8, mode=Mode.ADD
            )
    return extrude(sk.face(), amount=CARRIER_THICK)


def build_float_carrier(label: str = "float_carrier") -> Solid:
    """Snap-in bayonet float switch carrier (zero-disconnect rear wire slot)."""
    body = _make_carrier_base_body()

    with BuildSketch(Plane.XY) as cut_sk:
        with Locations((0, FLOAT_CENTER_Y)):
            Circle(FLOAT_HOLE_DIA / 2.0)
        with Locations((0, (FLOAT_CENTER_Y - CARRIER_REAR_R - 2.0) / 2.0)):
            Rectangle(FLOAT_WIRE_SLOT_W, FLOAT_CENTER_Y + CARRIER_REAR_R + 2.0)
    body -= extrude(cut_sk.face(), amount=CARRIER_THICK + 2.0).translate((0, 0, -1.0))

    body.label = label
    body.color = Color(0.95, 0.55, 0.15)
    return body


def build_probe_carrier(label: str = "probe_carrier") -> Solid:
    """Snap-in bayonet DS18B20 temperature probe C-clip carrier."""
    body = _make_carrier_base_body()

    r_in = PROBE_GRIP_ID / 2.0
    r_out = r_in + PROBE_GRIP_WALL

    # Vertical split C-clamp collar with blunt squared-off rear jaws (>= 1.8 mm wall)
    with BuildSketch(Plane.XY) as boss_sk:
        with Locations((0, FLOAT_CENTER_Y)):
            Circle(r_out)
        # Square off rear jaw pads so the flex slit meets perpendicular faces (no thin feather!)
        with Locations((0, FLOAT_CENTER_Y - r_out / 2.0)):
            Rectangle(2.0 * r_out, r_out)
    body = body + extrude(boss_sk.face(), amount=PROBE_BOSS_H)

    with BuildSketch(Plane.XY) as cut_sk:
        with Locations((0, FLOAT_CENTER_Y)):
            Circle(r_in)
        with Locations((0, (FLOAT_CENTER_Y - CARRIER_REAR_R - 2.0) / 2.0)):
            Rectangle(PROBE_FLEX_SLIT_W, FLOAT_CENTER_Y + CARRIER_REAR_R + 2.0)
    body -= extrude(cut_sk.face(), amount=PROBE_BOSS_H + 2.0).translate((0, 0, -1.0))

    body.label = label
    body.color = Color(0.20, 0.72, 0.45)
    return body


def build_mast_top_cap() -> Solid:
    """Drop-in pull handle + light-blocking lid cap with bottom male spigot.

    Assembly frame:
      z = -12.0 .. 0.0   : male spigot (pins into Segment 1 top socket)
      z =   0.0 .. 3.5   : seating plug inside collar bore
      z =   3.5 .. 7.5   : light-blocking top cap flange (rests on collar top)
      z =   7.5 .. 17.5  : flush-perimeter finger-pull handle
    Prints upside-down on its flat top face (z = 17.5) with zero supports.
    """
    r_plug = MAST_OD / 2.0  # 14.6 mm (0.4 mm slip fit inside 30.0 mm collar)
    z_flange_bot = COLLAR_FLANGE_H  # 3.5 mm (rests directly on collar top)
    z_flange_top = z_flange_bot + CAP_FLANGE_H  # 7.5 mm
    z_handle_top = z_flange_top + CAP_HANDLE_H  # 17.5 mm

    spigot = make_spigot_profile(SPIGOT_LEN, z_top=0.0)

    # Seating plug inside collar bore (z = 0.0 .. 3.5)
    with BuildSketch(Plane.XY) as plug_sk:
        Circle(r_plug)
        Circle(SPIGOT_ID / 2.0, mode=Mode.SUBTRACT)
    plug = extrude(plug_sk.face(), amount=z_flange_bot + 0.5)

    # Anti-rotation key tab on +Y (front) engaging collar top pocket (0.6 mm/side gap)
    key_tab = Box(
        7.6,
        3.0,
        1.5,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, r_plug + 1.1, z_flange_bot - 1.5))

    # Top light-blocking cap flange (z = 3.5 .. 7.5)
    with BuildSketch(Plane.XY) as fl_sk:
        RectangleRounded(COLLAR_FLANGE_X - 0.6, COLLAR_FLANGE_Y - 0.6, radius=7.8)
    cap_flange = extrude(fl_sk.face(), amount=CAP_FLANGE_H + 0.2).translate(
        (0, 0, z_flange_bot)
    )

    # Flush-perimeter finger-pull rim + center grab bar (z = 7.5 .. 17.5)
    # 7.8 mm bridge recesses print cleanly upside-down in PETG with zero supports
    with BuildSketch(Plane.XY) as h_sk:
        RectangleRounded(COLLAR_FLANGE_X - 0.6, COLLAR_FLANGE_Y - 0.6, radius=7.8)
        with Locations((0, 8.8)):
            RectangleRounded(24.0, 7.8, radius=3.0, mode=Mode.SUBTRACT)
        with Locations((0, -8.8)):
            RectangleRounded(24.0, 7.8, radius=3.0, mode=Mode.SUBTRACT)
    handle = extrude(h_sk.face(), amount=CAP_HANDLE_H).translate((0, 0, z_flange_top))

    # Rear (-Y) cable pass-through channel connecting rear wire chase to outside
    cable_notch = Box(
        CAP_CABLE_NOTCH_W,
        12.0,
        z_handle_top + 1.5,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, -COLLAR_FLANGE_Y / 2.0 + 4.5, -0.5))

    part = (spigot + plug + key_tab + cap_flange + handle) - cable_notch
    part.label = "mast_top_cap"
    part.color = Color(0.15, 0.35, 0.65)
    return part


def build_lock_pin(label: str = "lock_pin") -> Solid:
    """Flush PETG split-barb cross-pin (stays strictly inside 29.2 mm mast OD).

    Local frame: axis along X, head on +X (front side at +40 deg, clear of wire chase),
    split retention barb on -X. Total length = 28.0 mm (< 29.2 mm mast OD).
    Bottom flattened for support-free flat printing on the build plate.
    """
    half_clear = PIN_FLAT_HALF_SPAN + PIN_AXIAL_CLEAR  # 12.45 mm each side
    shaft_len = 2.0 * half_clear  # 24.9 mm clear span between flats
    r_shaft = PIN_SHAFT_DIA / 2.0  # 2.10 mm
    r_head = PIN_HEAD_DIA / 2.0  # 3.70 mm

    # Main cylindrical shaft spanning -half_clear - PIN_BARB_LEN .. +half_clear
    shaft = Cylinder(
        radius=r_shaft,
        height=shaft_len + PIN_BARB_LEN,
        rotation=(0, 90, 0),
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((-half_clear - PIN_BARB_LEN, 0, 0))

    # Flat thumb head at +X end (sits strictly inside recessed flat pocket)
    head = Cylinder(
        radius=r_head,
        height=PIN_HEAD_T,
        rotation=(0, 90, 0),
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((half_clear, 0, 0))

    # Blunt-tipped split retention barb at -X end (no thin knife edges!)
    with BuildSketch(Plane.XY) as bsk:
        x0 = -half_clear
        x1 = x0 - PIN_BARB_LEN
        Polygon(
            (x0, -r_shaft - 0.35),
            (x1, -r_shaft + 0.15),
            (x1, r_shaft - 0.15),
            (x0, r_shaft + 0.35),
            align=None,
        )
    barb_solid = extrude(bsk.face(), amount=r_shaft - 0.1, both=True)

    # Split relief slot (1.0 mm wide -> leaves two chunky 1.6 mm thick prongs)
    split_cut = Box(
        5.5 + PIN_BARB_LEN,
        1.0,
        PIN_SHAFT_DIA + 2.0,
        align=(Align.MIN, Align.CENTER, Align.CENTER),
    ).translate((-half_clear - PIN_BARB_LEN - 0.5, 0, 0))

    # Flatten bottom face (Z = -r_shaft + 0.25) so pin prints flat on bed
    flat_cut = Box(
        shaft_len + 12.0,
        PIN_HEAD_DIA + 4.0,
        (r_head - r_shaft) + 2.25,
        align=(Align.CENTER, Align.CENTER, Align.MIN),
    ).translate((0, 0, -r_head - 2.0))

    part = (shaft + head + barb_solid) - split_cut - flat_cut
    part.label = label
    part.color = Color(0.85, 0.25, 0.25)
    return part


# =============================================================================
# FULL ASSEMBLY & PRINT-READY EXPORTS
# =============================================================================

collar = build_lid_port_collar()
nut = build_lid_lock_nut()
top_cap = build_mast_top_cap()

# Stack 2 identical mast segments below z = 0
seg_1 = build_mast_segment("mast_segment_upper").translate((0, 0, -SEG_PITCH_H))
seg_2 = build_mast_segment("mast_segment_lower").translate((0, 0, -2.0 * SEG_PITCH_H))

# Lock pins at Segment 1 top socket (z = -PIN_Z_FROM_RIM) and Segment 2 top socket
pin_1 = (
    build_lock_pin("lock_pin_upper")
    .rotate(Axis.Z, PIN_ANGLE_DEG)
    .translate((0, 0, -PIN_Z_FROM_RIM))
)
pin_2 = (
    build_lock_pin("lock_pin_lower")
    .rotate(Axis.Z, PIN_ANGLE_DEG)
    .translate((0, 0, -SEG_PITCH_H - PIN_Z_FROM_RIM))
)

# Position carriers at realistic 5-gallon bucket heights (all on 17.5 mm bayonet steps):
# BAYONET_Z_LEVELS = [18.0, 35.5, 53.0, 70.5, 88.0, 105.5, 123.0]
# - Low float in Segment 1 at slot z_local = 35.5 mm -> z = -114.5 mm (seated -1.2 mm)
# - DS18B20 probe in Segment 2 at slot z_local = 88.0 mm -> z = -212.0 mm
# - Critical float in Segment 2 at slot z_local = 35.5 mm -> z = -264.5 mm
float_low = build_float_carrier("float_carrier_low").translate(
    (0, 0, -SEG_PITCH_H + 35.5 - BAYONET_DROP_Z)
)
probe_mid = build_probe_carrier("probe_carrier_ds18b20").translate(
    (0, 0, -2.0 * SEG_PITCH_H + 88.0 - BAYONET_DROP_Z)
)
float_crit = build_float_carrier("float_carrier_critical").translate(
    (0, 0, -2.0 * SEG_PITCH_H + 35.5 - BAYONET_DROP_Z)
)

assembly = Compound(
    label="hydroponic_bucket_sensor_mast",
    children=[
        collar,
        nut,
        top_cap,
        seg_1,
        seg_2,
        pin_1,
        pin_2,
        float_low,
        probe_mid,
        float_crit,
    ],
)

# Export individual print-ready STEP & STL files oriented flat on Z = 0
out_dir = Path(
    r"c:\Users\brianleb\VSCode_Workspace\hydroponic-tower-ha\models\custom-sensor-mast\exports"
)
out_dir.mkdir(parents=True, exist_ok=True)


def _place_on_bed(part: Solid) -> Solid:
    bb = part.bounding_box()
    return part.translate((0, 0, -bb.min.Z))


print_parts = {
    "mast_segment": _place_on_bed(build_mast_segment("mast_segment")),
    "float_carrier": _place_on_bed(build_float_carrier("float_carrier")),
    "probe_carrier": _place_on_bed(build_probe_carrier("probe_carrier")),
    "mast_top_cap": _place_on_bed(build_mast_top_cap().rotate(Axis.X, 180)),
    "lid_port_collar": _place_on_bed(build_lid_port_collar().rotate(Axis.X, 180)),
    "lid_lock_nut": _place_on_bed(build_lid_lock_nut()),
    "lock_pin": _place_on_bed(build_lock_pin("lock_pin")),
}

for name, solid in print_parts.items():
    export_step(solid, str(out_dir / f"{name}.step"))
    export_stl(solid, str(out_dir / f"{name}.stl"))

result = assembly
