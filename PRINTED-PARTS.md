# Printed parts and fit notes

Created 2026-12-06, split from [HYDROPONICS-REFERENCE.md](./HYDROPONICS-REFERENCE.md) (same evidence
labels). Measurements come from STL geometry (assumed mm) with short numpy scripts that were not retained.
Nothing below has been test-fitted unless stated. This is not a live inventory.

## Print inventory (user-reported, 2026-12-06)

| Part | Count | Notes |
|---|---|---|
| Bucket bulkhead fitting, nut and top (MakerWorld 524581) | 1 set | Files stay in `local-only/` |
| 3-way planting module | 1 | **With** M3 mounting lugs |
| 4-way planting module | 1 | **Without** M3 lugs; the owner's sliced project names `4-way_planting_module_hollow_without_m3` |
| `Plant & LED Support` rings and arms | not stated | |
| 40 mm spacer, `filling_cap` | 1 each | No `filling_module` printed |
| `dispenser_module_external_01` | 1 | Reported later on 2026-12-06; the version with side slots. **User-observed:** its top connector looks like a standard quick-disconnect fitting, so water enters from the top |
| `Others/filtration_mesh_remix.3mf` | 1 | Hex-grid filter disc that locks into the standard grooves; identified by the owner later on 2026-12-06 (estimated 10-20 mm tall; the model is 7.5 mm) |
| `stream_breaker` and `stream_breaker_no-glue` | 1 each | Printing on 2026-12-06: the owner's gcode (sliced 15:45, about 1 h 21 min) holds both on one plate |
| `jiffy-7_41_pot` net cups | 4 | Standard-length cup |

Undecided at that date: the fruit support (owner planned 4), the top lid, and light mounts.
**User-reported** 2026-12-06: every printed part fits without issue in a dry fit; the arms and rings
have not been mounted yet. Seven pot sockets (3 + 4) but four cups, so three sockets need cups or caps.
Printer, from the owner's slicer project: Flashforge AD5X, 220 x 220 x 220 mm, 0.4 mm nozzle, PETG.

## Proposed next prints (not built)

1. Water-test the printed `external_01` first (it probably needs no lid), with and without the plain
   `stream_breaker` pressed onto its bell (see Stream breakers below). If the top cups still stay dry
   (the stream misses the roots), print `Dispenser/dispenser_module_internal.stl`; the `_no-glue` breaker suits it.
2. Only with the internal dispenser: `Dispenser/lid_without_holes.stl` (`lid.stl` adds side windows).
   General knowledge: light reaching the nutrient path encourages algae, so the closed lid is safer.
3. Three more cups (or `blank_cap` for sockets left empty). The standard cups dry-fit, so the shorter
   `_for_4-5-way_planting_module` variant is not needed unless a cup hits the internal water path.
4. Ring lighting on the 3-way, if chosen: 3 arms plus 6 `ring` segments (see geometry below).
5. Optional: `Modules/filling_module.stl` (refill port and 5 mm probe mount; the printed `filling_cap`
   belongs there), and one fruit basket = 3 printed parts.

Proposed stack, bottom to top: bucket and bulkhead, filter mesh (position inferred, see below), optional
40 mm spacer with fruit basket, modules, dispenser, lid (internal dispenser only). Place the 3-way where
the ring light is wanted. Undecided: whether one LED ring is enough light; peppers need far more than
herbs (general knowledge).

## Geometry findings (measured 2026-12-06)

**Tower dimensions.** Per-file sizes: [MODEL-DIMENSIONS.md](./MODEL-DIMENSIONS.md). Modules, spacers,
dispensers, lids and filling module are 114.9-115.0 mm across (listed as 115 mm); the 4-way's 217.1 mm
footprint nearly fills a 220 mm bed.
Repost snippets (**not measured**): ID 107 mm, wall 4 mm, pot tray clear ID 53.5 mm, 2" net pots fit,
silicone hose ID 10 mm fixed / OD 18 mm maximum, 5 mm 10k thermistor mount in the filling module.

**Dispenser options (cross-sections, 2026-12-06).** The download sheet only lists file names, so the
water-path readings below are **inferred from geometry**, not confirmed by the author or a water test.
All four dispensers are 56.5 mm tall, the same as the 40 mm spacer and both lids.
- `dispenser_module_internal`: about 60 drip holes in three rings in the floor. A 7 mm bore rises
  from the floor and widens through a cone into a cup (37 mm inside, 45 mm outside) whose rim is about
  39 mm up, so the hose likely comes up through the tower's core and water overflows the cup onto the
  drip floor. Needs a lid on top.
- `dispenser_module_external_02`: the same drip floor, with a hollow dome about 52 mm tall in place
  of the tube; the feed direction is unclear. Needs a lid on top.
- `dispenser_module_external_01` (**printed**, user-reported): no drip floor. A roof covers it from
  about 21 to 55 mm radius. Its core is the internal dispenser's core upside down: a 7 mm bore runs from
  the top down to about 35 mm and opens into a bell (37 mm inside, 45 mm outside), open at about 18 mm up;
  around the bore at the top is a shallow open basin (about 6-21 mm radius). The owner sees a
  quick-disconnect-like inlet on top. So it likely works as its own lid, and water leaves as one
  central stream rather than a spread. This version has six narrow side slots (60 degrees apart, 16.5-51.5 mm up)
  that `_without_holes` lacks; they may let light in.
- `cone_module`: a 107.5 mm funnel ending in a central spout, with three outside tabs with holes
  (135 mm across). It is not tower-diameter, so it is likely a collector or base part, not a top dispenser.
- Candidates 5890740/2403922 use no dispenser: each of their modules carries a hose guide and
  distributor, and 5890740's lid holds the hose with a 1/2" FPT fitting.

**Stream breakers (measured 2026-12-06, not test-fitted).** `stream_breaker` is a 30.9 mm disc, 4 mm
thick, with three arms 120 degrees apart that bend 90 degrees into legs about 15 mm long; the legs'
inner faces are 44.6 mm apart. `_no-glue` adds a solid post 30 mm across and 39 mm long on the disc's
other face (63 mm overall). Inference: the legs clamp snugly around the 45 mm cup (internal) or bell
(`external_01`), and the disc caps the 37 mm opening, so water leaves through the gaps between the legs
instead of as one stream. On the internal dispenser, gravity seats the breaker on the cup. If parts
stack at a 40 mm pitch (see [MODEL-DIMENSIONS.md](./MODEL-DIMENSIONS.md)), the `_no-glue` post stops
about 5-10 mm under the lid roof, so a pumped jet cannot lift the legs off the cup, which is likely
why it needs no glue. On `external_01` the breaker hangs below the bell, so only the plain version
suits it, held by the press fit or glued; the post would point down into the module below.

**Filter mesh (`filtration_mesh_remix.3mf`, measured 2026-12-06).** A hex grid (cells roughly 6 mm,
read from a render) 2-2.5 mm thick under a holder ring; 106 x 104 x 7.5 mm overall. The rim spans
47-53 mm radius, matching the modules' plug band, and the owner reports it locks into the standard
grooves. A centre hole 18-20 mm across matches the 18 mm maximum hose OD in the repost notes.
Inference from the name and shape: it sits at the bottom of the stack and keeps roots and media out
of the bucket and pump, with the internal dispenser's feed hose passing through the centre hole.
With `external_01` the hose runs outside, so the hole only passes water (and possibly roots).
The download sheet lists the file with no instructions or separate author; its 3MF title is
"Filtration Mesh Hydroponic Tower v2". `filtration_mesh_holder_01`/`_02` are three-spoke frames for
a separate mesh, not grids.

**M3 lugs.** The `_hollow` modules carry lugs between the pot sockets that `_hollow_without_m3` lacks:
3-way at 30/150/270 degrees (pots at 90/210/330), 4-way at 45/135/225/315 (pots at 0/90/180/270),
5-way five lugs roughly 72 degrees apart. 4-way lugs span 57.5-71.1 mm radius, 55.5-78.5 mm up.
An arm clamps onto one lug with one M3 screw, so arms cannot mount on a without-M3 module unmodified.

**Ring and arm.** The `ring` and `arm` files share one assembly frame. A ring segment is a vertical band
12.2 mm tall at radius 196.6-200.6 mm (about 401 mm across), with a joggled tab at one end.
Its plain-end holes sit at 27.98/32.04 degrees and its tab holes at 87.93/92.07, so the next segment
overlaps 60 degrees later: **six segments make a ring, with a two-screw joint every 60 degrees**.
The arm-tip plate's two holes (87.98/92.02 degrees, just outside the band) match a joint, and the band
sits about 72-84 mm above the arm's lug screw. Inference: the 3-way's three lugs (120 degrees apart)
meet every other joint; on a with-M3 4-way only two opposite arms could meet joints; on a 5-way, one.
Asayhem's photos show an LED strip on such a ring. `ringholes` is a variant segment in another frame;
its purpose was not determined.

**Cups.** All cup variants share a 79.4 x 78.4 mm lip. `jiffy-7_41_pot` is 116.4 mm long and the
`_for_4-5-way_planting_module` version 106.4 mm (standard pot 122.6 vs 107.6 mm). Inference from the
names: use the shorter cups in 4- and 5-way modules. `filling_cap` and `blank_cap` share the lip
footprint (35 mm tall), so they likely also close an unused pot socket.

**Fruit basket (Asayhem).** One STL printed three times makes one basket (sheet: "Comes in 3 parts");
each part is a 120-degree sector, 200 x 300 x 27 mm flat, about 400 mm across assembled.
Stood on edge and turned about 45 degrees, its approximate hull needs 206 x 207 mm and 214 mm height:
it fits the AD5X with about 6 mm margin before supports. Confirm in the slicer.
It clamps around a spacer or module and does not use the M3 lugs.

**Bulkhead top (MakerWorld, local-only).** 203.2 mm across, 45.4 mm tall. From 21 to 43 mm up its
socket has walls at about 50 mm and 54-57 mm radius, consistent at 1 mm resolution with the module's
bottom plug (bands at 46-47 and 50-53 mm). Not test-fitted.

## Candidate models (owner's local folder, not in the repo)

**Confirmed** 2026-12-06 from each download's license file or download sheet. Adding any to `models/` needs attribution
in [ATTRIBUTION.md](./ATTRIBUTION.md); none has been added.

| Source | Contents | License |
|---|---|---|
| Thingiverse 2403922, archipelagourbanfarms | Module, ModuleLid, reservoir, `GROW_LIGHT_MOUNT_v2` (about 120 mm disc with hinge lugs), `HYDRO_LED_HOLDER_200` (C-shaped arm, 203 mm tall) | CC BY-NC-SA |
| Thingiverse 5890740, Clay-DHD | Remix of 2403922: tightened locks, larger distributor, hose guide, `Lid_with_notch` plus a hose holder for a 1/2" FPT fitting, louvered bucket bulkhead | CC BY |
| Printables 482097, Renato Crespo | Remix of 2403922; its ModuleLid file is byte-identical to the original | CC BY-NC |

Their module plug/socket radial profiles and lids match the ekoscape interlock at 1 mm resolution,
so the lids probably fit the ekoscape modules. Lug angles and tolerances were not compared.
Their distribution relies on their own hose guides, not the ekoscape dispenser. How the
2403922 light mount attaches to an ekoscape tower is unverified.
