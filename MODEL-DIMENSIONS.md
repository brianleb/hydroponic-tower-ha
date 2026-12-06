# Model dimensions

**Measured 2026-12-06** from file geometry with short numpy scripts (not retained). Sizes are
axis-aligned bounding boxes, X x Y x Z, in assumed mm (STL files carry no units), in each file's
own orientation. They include lips, tabs and interlocks, so they are not inside diameters.
Check here before re-measuring; fit and design notes are in [PRINTED-PARTS.md](./PRINTED-PARTS.md).
Re-measure only if a file changes. Printer bed: 220 x 220 x 220 mm.

## ekoscape set (`models/ekoscape-modular-hydroponic-tower-garden/`)

| Folder | File | Size |
|---|---|---|
| Base | `aquarium_adapter_id200mm` | 210.0 x 209.9 x 24.0 |
| Base | `ikea_muskot_pot_7_12_adapter_id240mm` | 124.0 x 124.0 x 28.0 |
| Base | `ikea_muskot_pot_7_12_adapter_id240mm_full` | 248.0 x 248.0 x 24.0 (exceeds a 220 mm bed) |
| Base | `module_adapter` | 127.0 x 127.0 x 20.0 |
| Base | `module_adapter_4_inch_pvc_pipe` | 127.0 x 127.0 x 75.0 |
| Base | `oestlig_plant_pot_12_12_adapter` | 172.0 x 172.0 x 28.0 |
| Base | `oestlig_plant_pot_13_12_adapter` | 178.0 x 178.0 x 28.0 |
| Base | `oestlig_plant_pot_14_12x14_12_adapter` | 195.5 x 195.5 x 28.0 |
| Base | `persillade_plant_pot_9_12_adapter` | 147.0 x 147.0 x 28.0 |
| Cups | `cup_fullwidth` | 74.0 x 74.0 x 84.5 |
| Cups | `jiffy-7_41_pot`, `jiffy-7_41_pot_raw` | 79.4 x 78.4 x 116.4 |
| Cups | `jiffy-7_41_pot_02` | 79.4 x 78.4 x 121.4 |
| Cups | `jiffy-7_41_pot_for_4-5-way_planting_module` | 79.4 x 78.4 x 106.4 |
| Cups | `standard_pot`, `standard_pot_raw` | 79.4 x 78.4 x 122.6 |
| Cups | `standard_pot_02` | 79.4 x 78.4 x 122.3 |
| Cups | `standard_pot_for_4-5-way_planting_module` | 79.4 x 78.4 x 107.6 |
| CustomBase | `base` | 150.0 x 150.0 x 20.0 |
| CustomBase | `soporte_basic`, `soporte_cable`, `soporte_rellenado` | 142.0 x 142.0 x 35.0 |
| CustomBase | `taponcable` | 45.2 x 45.2 x 8.0 |
| CustomBase | `taponrellenado` | 126.4 x 126.4 x 17.0 |
| Dispenser | `dispenser_module_internal`, `_external_01`, `_external_01_without_holes`, `_external_02` | 114.9 x 115.0 x 56.5 |
| Dispenser | `lid`, `lid_without_holes` | 114.9 x 115.0 x 56.5 |
| Dispenser | `cone_module` | 135.4 x 134.4 x 107.5 |
| Dispenser | `stream_breaker` | 49.7 x 43.0 x 24.0 |
| Dispenser | `stream_breaker_no-glue` | 49.7 x 43.0 x 63.0 |
| Dispenser | `waterpump_hose_adapter` | 20.6 x 20.6 x 45.0 |
| Modules | `1-way_planting_module`, `1-way_planting_module_hollow` | 127.8 x 179.5 x 136.5 |
| Modules | `1-way_planting_module_hollow_without_m3` | 114.9 x 166.0 x 136.5 |
| Modules | `2-way_planting_module`, `2-way_planting_module_hollow` | 163.7 x 181.7 x 136.5 |
| Modules | `2-way_planting_module_hollow_without_m3` | 157.3 x 181.7 x 136.5 |
| Modules | `3-way_planting_module`, `_hollow`, `_hollow_without_m3` | 199.6 x 181.7 x 136.5 |
| Modules | `4-way_planting_module_hollow`, `_hollow_without_m3` | 217.1 x 217.1 x 136.5 |
| Modules | `5-way_planting_module_hollow`, `_hollow_without_m3` | 210.8 x 204.4 x 136.5 |
| Modules | `filling_module`, `filling_module_mod_01` | 114.9 x 192.0 x 136.5 |
| Modules | `filling_module_cut` | 115.0 x 192.0 x 136.5 |
| Modules | `filling_module_cut_mod_01` | 115.0 x 174.3 x 136.5 |
| Others | `blank_cap`, `filling_cap` | 79.4 x 78.4 x 35.0 |
| Others | `blank_cap_no_handle` | 64.4 x 64.4 x 25.0 |
| Others | `filling_cap_symbol` | 56.6 x 56.6 x 1.7 |
| Others | `filtration_mesh_holder_01`, `_02` | 106.0 x 104.0 x 5.0 |
| Others | `filtration_mesh_remix.3mf` | 106.0 x 104.0 x 7.5 |
| Plant & LED Support | `arm` | 22.1 x 145.9 x 106.4 |
| Plant & LED Support | `ring`, `ringholes` | 191.3 x 112.1 x 12.2 (one of six segments) |
| Plant & LED Support | `m3spacer` | 12.4 x 12.4 x 17.0 |
| Plant & LED Support | `m3headcover` | 12.4 x 12.4 x 6.0 |
| Plugs | `holeplug`, `holeplug-cableslot` | 19.2 x 4.8 x 16.7 |
| Spacers | `module_spacer_40mm` | 114.9 x 115.0 x 56.5 |
| Spacers | `module_spacer_80mm` | 115.0 x 115.0 x 96.5 |
| Spacers | `module_spacer_120mm` | 114.9 x 115.0 x 136.5 |

All files are `.stl` unless an extension is shown. Height includes the interlock: a 40 mm spacer
measures 56.5 mm, so stacked pitch is about 16.5 mm less than each height (inferred from the names).

## Other models in `models/`

| Model | File | Size |
|---|---|---|
| suit (502451) | `5-Way_Planting_Module_Hollow_Without_M3_5-axes v8.3mf` | 210.8 x 204.4 x 136.5 |
| suit (502451) | `Standard_Pot_For_4-5-Way_Planting_Module_Long v10.3mf` | 79.4 x 78.4 x 122.6 |
| Asayhem (1193444) | `support_v3now-with-less-geometry-errors-and-asbestos.stl` | 200.0 x 300.0 x 27.0 flat; print 3 per basket, on edge (see PRINTED-PARTS) |

## Not in the repository

The owner's copies; files are not committed. Only sizes are recorded here.

| Model | File | Size |
|---|---|---|
| MakerWorld 524581 (`local-only/`) | Bulkhead fitting `Top` | 203.2 x 203.2 x 45.4 |
| MakerWorld 524581 (`local-only/`) | Bulkhead fitting `Nut` | 203.2 x 203.2 x 22.7 |
| Thingiverse 2403922 | `Module` | 188.9 x 170.7 x 124.4 |
| Thingiverse 2403922 | `ModuleLid` | 114.7 x 114.6 x 22.2 |
| Thingiverse 2403922 | `NewResevoir` | 114.7 x 114.6 x 62.9 |
| Thingiverse 2403922 | `GROW_LIGHT_MOUNT_v2` | 120.0 x 34.0 x 120.0 |
| Thingiverse 2403922 | `HYDRO_LED_HOLDER_200_v1_1` | 160.0 x 9.2 x 203.0 |
| Thingiverse 2403922 | `vaselid_v5` | 240.0 x 28.0 x 240.0 (exceeds a 220 mm bed) |
| Thingiverse 5890740 | `Hydroponic_Module_` V3.2, V3.3, V4 | 188.9 x 171.3 x 123.4 |
| Thingiverse 5890740 | `Lid_with_notch` | 114.7 x 114.6 x 22.2 |
| Thingiverse 5890740 | `Lid_hose_holder_.5in_FPT_fitting` | 79.0 x 85.6 x 8.2 |
| Thingiverse 5890740 | `Bucket_Bulkhead_Top_V1` | 145.8 x 143.5 x 33.9 |
| Thingiverse 5890740 | `Bucket_Bulkhead_Bottom_V1`, `_Bottom_Shade_v2`, `Bulkhead_Bottom_wo_shade_v2` | 144.0 x 144.5 x 15.4 |
| Printables 482097 | `Module` | 188.9 x 170.7 x 124.4 |
| Printables 482097 | `ModuleLid` | 114.7 x 114.6 x 22.2 |
| Printables 482097 | `ModuleTop` | 114.7 x 114.6 x 62.9 |
| Printables 482097 | `ModuleBottom` | 114.7 x 114.6 x 30.5 |
| Printables 482097 | `NetCup` | 63.2 x 63.2 x 110.8 |

The owner's sliced bulkhead project (`... Top 11-28-26.3mf`, local-only) measures 217.1 x 217.1 x
136.5, matching the 4-way module, so it is not a bulkhead dimension.
