# Modular Drop-In Bucket Sensor Mast (PETG)

Parametric [Build123d](./sensor_mast.py) design for a 5-gallon Homer bucket (`285.75 mm` straight ID, `2.0 mm` lid) paired with a `203.2 mm` center bulkhead nut (`41.28 mm` radial corridor). All submerged parts are **100% PETG** with **zero submerged metal screws** and print **support-free** on a `220 × 220 × 220 mm` bed (e.g., Flashforge AD5X).

## Key Design Dimensions

- **Lid cutout:** One **`35.0 mm` (`1-3/8"`)** round hole centered midway between the `203.2 mm` bulkhead nut and bucket inner wall (`R ≈ 122.2 mm` from lid center).
- **Drop-in clearance (generous PETG tolerances):** `30.0 mm` collar bore × `29.0 mm` mast OD (`0.50 mm`/side slip fit), `0.50 mm` radial thread clearance (`3.6 mm` coarse pitch), `0.45 mm`/side spigot/socket fit, `0.35 mm`/side pin clearance (`4.3 mm` pin in `5.0 mm` bore), and `0.60–0.70 mm`/side bayonet track clearance. The `39.8 mm` round knurled lock nut spins `360°` freely inside the `41.28 mm` radial corridor.
- **Sensors supported (measured, with PETG hole-shrinkage allowance):**
  - **2× vertical float switches:** `7.5 mm` × `12 mm` threads (`8.4 mm` bore), `7 mm` hex nut (`3.6 mm` shelf leaves `8.4 mm` thread engagement), `17.5 mm` OD × `18 mm` float body (`47 mm` overall). Rear `3.6 mm` wire slot lets you install/remove floats without disconnecting wiring.
  - **1× waterproof DS18B20 probe:** `5.85 mm` stainless sheath (`6.15 mm` nominal C-clip bore, `50 mm` probe length including `15 mm` upper heat-shrink). Snap-in C-clip grips the upper stainless barrel while exposing the tip to circulating water.
- **Extensibility:** Print `1×` `mast_segment` for shallow totes (`150 mm`), `2×` for 5-gallon buckets (`300 mm` + `12 mm` spigot = `312 mm` below lid), or `3×` for deep barrels (`450 mm`). Edit top-level constants in [sensor_mast.py](./sensor_mast.py) for other floats/lids.

## Print Bill of Materials (5-Gallon Bucket)

All parts in [exports/](./exports/) (`.step` and `.stl`) are already oriented on `Z = 0` for **zero-support** PETG printing (`0.4 mm` nozzle, `0.2 mm` layer height, 4 walls / `25%` gyroid infill, **no supports**):

| File | Qty | Footprint (mm) | Notes |
|---|---:|---|---|
| `mast_segment` | 2 | `29.0 × 29.0 × 162.2` | Identical self-mating slotted root-guard segments; use a `6–8 mm` outer brim for tall stability |
| `float_carrier` | 2 | `25.3 × 20.4 × 3.6` | Identical bayonet carriers for Low & Critical floats (`17.5 mm` height steps, 7/segment) |
| `probe_carrier` | 1 | `25.3 × 20.4 × 12.0` | Bayonet C-clip carrier for `5.85 mm` DS18B20 probe |
| `mast_top_cap` | 1 | `45.4 × 38.8 × 29.5` | Drop-in finger-pull handle + light block (prints upside-down on flat handle top) |
| `lid_port_collar` | 1 | `46.0 × 39.4 × 15.5` | Coarse `3.6 mm`-pitch `39°` threaded lid sleeve (prints upside-down on flat flange) |
| `lid_lock_nut` | 1 | `39.8 × 39.8 × 8.0` | Knurled retaining nut (clamps `1.5–6.0 mm` lids) |
| `lock_pin` | 2 | `28.5 × 5.6 × 4.7` | Flush split-barb PETG joint pins (`>= 0.53 mm` clearance inside collar bore; print flat, `100%` infill) |

## Assembly Order

1. **Test-print tolerances first (optional):** Print `lid_port_collar`, `lid_lock_nut`, `lock_pin`, and one `float_carrier` (~25 min) to verify thread feel and float stem fit on your PETG profile before printing the two tall `mast_segment`s.
2. **Install lid port:** Drill one `35 mm` (`1-3/8"`) hole in the lid (`R ≈ 122 mm` from center, outside the bulkhead nut), drop `lid_port_collar` in from the top with its front key pocket facing the center bulkhead, and hand-tighten `lid_lock_nut` underneath.
3. **Load sensors into carriers:** Slide float cables through the rear wire slot of each `float_carrier`, seat the `7.5 mm` threads, and thread each float's hex nut on top. Clip the DS18B20 barrel into `probe_carrier`.
4. **Set heights on segments:** Drop each carrier vertically down the `±X` slots from the top of its `mast_segment` to the desired `17.5 mm` step (7 per segment), then twist **`32°` CCW** and let it drop `1.2 mm` into the locked bayonet pocket:
   - Lower segment: **Critical float** near bottom (above minimum pump submersion + tower hold-up water) and **DS18B20** above it.
   - Upper segment: **Low warning float** at your desired refill-warning depth.
5. **Stack & pin:** Slide Upper `mast_segment` spigot into Lower `mast_segment` socket (auto-indexed by the D-flat) and push in a `lock_pin`. Repeat to pin `mast_top_cap` onto Upper `mast_segment`.
6. **Route wires & drop in:** Press all 3 sensor cables into the external rear wire chase (100% isolated outside the float chamber), route out the rear notch of `mast_top_cap`, and drop the full assembly straight through `lid_port_collar`.
