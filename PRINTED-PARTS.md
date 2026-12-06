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
| `jiffy-7_41_pot` net cups | 4 | Standard-length cup |

Undecided at that date: the fruit support (owner planned 4), the top lid, and light mounts.
Printer, from the owner's slicer project: Flashforge AD5X, 220 x 220 x 220 mm, 0.4 mm nozzle, PETG.

## Proposed next prints (not built)

1. `Dispenser/dispenser_module_internal.stl` plus `stream_breaker.stl` (or `_no-glue`): the top
   distributor. Nothing printed so far spreads water across the module tops.
2. `Dispenser/lid_without_holes.stl` (or `lid.stl`, which adds diamond side windows). General
   knowledge: light reaching the nutrient path encourages algae, so the closed lid is the safer default.
3. Four `Cups/jiffy-7_41_pot_for_4-5-way_planting_module.stl` for the 4-way (dry-fit a standard cup first).
   The three standard cups suit the 3-way, leaving one spare.
4. Ring lighting on the 3-way, if chosen: 3 arms plus 6 `ring` segments (see geometry below).
5. Optional: `Modules/filling_module.stl` (refill port and 5 mm probe mount; the printed `filling_cap`
   belongs there), and one fruit basket = 3 printed parts.

Proposed stack, bottom to top: bucket and bulkhead, optional 40 mm spacer with fruit basket, modules,
dispenser, lid. Place the 3-way where the ring light is wanted. Undecided: whether one LED ring is enough
light; peppers need far more than herbs (general knowledge).

## Geometry findings (measured 2026-12-06)

**Tower dimensions.** Planting modules, spacers, dispensers and filling module are 114.9-115.0 mm in
diameter (listed as 115 mm); height with interlock is 136.5 mm for the 120 mm class. Footprints:
1-way 127.8 x 179.5, 2-way 163.7 x 181.7, 3-way 199.6 x 181.7, 4-way 217.1 x 217.1 mm
(nearly fills a 220 mm bed); filling module 114.9 x 192.0 mm; `module_adapter.stl` 127 x 127 x 20 mm;
`waterpump_hose_adapter.stl` 20.6 mm diameter x 45 mm; `lid`, `lid_without_holes` and the 40 mm spacer
are 115 x 56.5 mm. These include cup lips and interlocks, so they are not inside diameters.
Repost snippets (**not measured**): ID 107 mm, wall 4 mm, pot tray clear ID 53.5 mm, 2" net pots fit,
silicone hose ID 10 mm fixed / OD 18 mm maximum, 5 mm 10k thermistor mount in the filling module.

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
