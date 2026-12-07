# Printed parts and fit notes

## Print inventory

Parts recorded on 2026-12-06. Printer: Flashforge AD5X, 220 x 220 x 220 mm build volume, 0.4 mm nozzle, PETG.

| Part | Count | Notes |
| --- | --- | --- |
| Bucket bulkhead fitting, nut and top (MakerWorld 524581) | 1 set | Files stay in `local-only/` |
| 3-way planting module | 1 | Has M3 mounting lugs |
| 4-way planting module | 1 | No lugs: `4-way_planting_module_hollow_without_m3` |
| `Plant & LED Support` rings and arms | Unknown | Not yet mounted |
| 40 mm spacer, `filling_cap` | 1 each | No `filling_module` printed |
| `dispenser_module_external_01` | 1 | Version with side slots; no separate lid printed |
| `Others/filtration_mesh_remix.3mf` | 1 | Hex-grid disc; locks into the tower grooves |
| `stream_breaker` and `stream_breaker_no-glue` | 1 each | Both were printing on one plate |
| `jiffy-7_41_pot` net cups | 4 | Standard-length cup |

## Dispensers and water flow

The tower body is 114.9-115.0 mm across; the 4-way module's 217.1 mm footprint nearly fills the bed. The four dispensers, both lids and the nominal 40 mm spacer are each 56.5 mm tall. See [model dimensions](./MODEL-DIMENSIONS.md) for per-file measurements.

The water paths below are inferred from cross-sections, not water tests. The download sheet gives no assembly instructions.

- `dispenser_module_internal`: about 60 drip holes in three rings in the floor. A 7 mm bore rises from the floor and widens through a cone into a cup (37 mm inside, 45 mm outside) whose rim is about 39 mm up, so the hose likely comes up through the tower's core and water overflows the cup onto the drip floor. Needs a lid on top.
- `dispenser_module_external_02`: the same drip floor, with a hollow dome about 52 mm tall in place of the tube; the feed direction is unclear. Needs a lid on top.
- `dispenser_module_external_01`: the top inlet looks like a quick disconnect. A 7 mm bore descends to about 35 mm above the base and opens into a bell (37 mm inside, 45 mm outside) with its mouth about 18 mm above the base. A shallow basin surrounds the inlet at 6-21 mm radius; the roof spans 21-55 mm radius. With no drip floor, this model likely acts as its own lid and delivers one central stream. Six side slots, 60 degrees apart and 16.5-51.5 mm above the base, may admit light; `_without_holes` omits them.
- `cone_module`: a 107.5 mm funnel ending in a central spout, with three outside tabs with holes (135 mm across). It is not tower-diameter, so it is likely a collector or base part, not a top dispenser.

### Filter mesh

The disc measures 106 x 104 x 7.5 mm. Its hex grid is 2-2.5 mm thick with cells roughly 6 mm across in the render. The rim spans a 47-53 mm radius, matching the tower plug. The 18-20 mm centre hole matches the repost's stated maximum hose diameter of 18 mm.

The likely position is at the bottom of the stack, keeping roots and media away from the pump. The internal feed hose would pass through the centre; an external hose leaves the hole open to water and roots. `filtration_mesh_holder_01` and `_02` are three-spoke frames for separate mesh, not filter discs.

## Light ring and M3 lugs

An arm clamps to one lug with one M3 screw. The `_hollow` modules have lugs between pot sockets; `_hollow_without_m3` has none. Lug positions by module:

- 3-way: 30, 150 and 270 degrees; sockets at 90, 210 and 330 degrees.
- 4-way: 45, 135, 225 and 315 degrees; sockets at 0, 90, 180 and 270 degrees. Lugs span 57.5-71.1 mm radius and sit 55.5-78.5 mm above the base.
- 5-way: five lugs about 72 degrees apart.

Six `ring` segments make a ring about 401 mm across, with two screws at each joint. Each band is 12.2 mm tall at a radius of 196.6-200.6 mm. Its plain-end holes at 27.98 and 32.04 degrees align with the offset tab holes at 87.93 and 92.07 degrees on the adjacent segment, a 60-degree step.

In the shared assembly coordinates, the `arm` tip holes at 87.98 and 92.02 degrees match a ring joint, placing the band 72-84 mm above the lug screw. The 3-way lugs should meet alternate joints; only two opposite arms on a lugged 4-way, or one on a 5-way, would align. Asayhem's photos show a ring-mounted LED strip. The purpose of the `ringholes` variant, in a different coordinate frame, is unclear.

## Cups and fruit basket

Jiffy and standard pots have a 79.4 x 78.4 mm lip. The `_for_4-5-way_planting_module` variants shorten the Jiffy pot from 116.4 to 106.4 mm and the standard pot from 122.6 to 107.6 mm. The 35 mm tall `filling_cap` and `blank_cap` have the same lip footprint and likely fit unused sockets.

Asayhem's strawberry basket clamps around a spacer or module without using the M3 lugs. Print three 120-degree sectors and join them with six M3 screws at least 10 mm long. Each sector is 200 x 300 x 27 mm flat; the assembled basket is about 400 mm across. On edge and rotated about 45 degrees, a sector needs roughly 206 x 207 x 214 mm, leaving only 6 mm of height on the AD5X before supports. Check the supported part in the slicer.
