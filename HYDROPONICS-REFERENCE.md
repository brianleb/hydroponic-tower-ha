# Hydroponic tower reference

Created 2026-12-06; consolidated the same day to meet the workspace's file-length target.
Documentation only: evidence dates and build status are unchanged. This is not a live inventory;
re-check parts, firmware versions, and upstream pages before acting.

Evidence labels: **Confirmed** = read directly from a source on the date given;
**User-reported** = stated by the owner, not independently checked; **Proposed** = unbuilt design;
**General knowledge** = standard engineering/horticulture practice, not verified against this build.
Check datasheets before wiring.

Keep credentials, Wi-Fi details, and personal network information out of this file.

## Status (2026-12-06)

- **User-reported:** some tower parts are printed (inventory and next prints:
  [PRINTED-PARTS.md](./PRINTED-PARTS.md)); no electronics, pump, sensors, lights, or controller purchased.
- Nothing in this repository has been built or tested. There is no firmware yet.
- **Confirmed** 2026-12-06: the owner published this repository publicly on GitHub
  (`main` at `cf97ac2`). The owner then approved CC BY-NC-SA 4.0 for the non-model
  content; [LICENSE](./LICENSE) (unmodified CC legal code) was pushed the same day
  (`f4e15c8`). The models keep their authors' licenses.
- **User-reported** 2026-12-06: all printed parts dry-fit without issue; arms and rings not yet mounted.

## Project decisions (all user-reported, 2026-12-06)

| Topic | Choice |
|---|---|
| Goal | A Gardyn-like system integrated with Home Assistant |
| Location | Indoors, so grow lights are required |
| Reservoir | 5-gallon bucket |
| Tower | Mixture of 2-, 3- and 4-module pieces |
| Crops | Herbs first; peppers hoped for; grape tomatoes "with some optimism" |
| Automation scope | At least Gardyn-equivalent (pump and light schedules, water level, temperatures, leak alerts, optional camera) plus pH monitoring. Dosing undecided; depends on complexity |
| Hardware comfort | Some wiring: screw terminals, perfboard, ready-made modules. No custom PCB |

## Source designs

Model files: [models/](./models/); licenses/authors: [ATTRIBUTION.md](./ATTRIBUTION.md).
Every model origin used, including lineage credits and candidates, is listed in the
[README](./README.md#model-sources); keep it complete when adding or printing a new model (user requirement).
**Confirmed** 2026-12-06 from owner-supplied Printables download sheets; web pages return HTTP 403.

| Source | What it is | Status |
|---|---|---|
| Printables 895673, ekoscape | Main tower set (69 files: modules, spacers, dispensers, cups, base adapters, custom base, plant/LED support, plugs, caps). A re-upload of chrisebryan's re-upload of the deleted Thingiverse original by boundarycondition | In `models/`. CC BY-NC-SA 4.0 |
| Printables 502451, suit | Better 5-way pot and module (3MF/STEP). The author warns 5-way modules are tight: herbs only, no "full head of lettuce or a tomato plant" | In `models/`. CC BY-NC-SA 4.0 |
| Printables 1193444, Asayhem | Clamp-on fruit/berry basket (3 parts, six M3 screws of 10 mm or longer, supports needed, 220x220 mm bed); sheet says it is primarily for strawberries | In `models/`. CC BY-NC-SA 4.0 |
| MakerWorld 524581, R4C3R_XIII | Bucket bulkhead fitting that adapts the tower to a 5 gallon bucket without hardware | **Not in the repo.** Standard Digital File License forbids redistribution; files stay in `local-only/` |
| [laszlodaniel/ModularHydroponicTowerGarden](https://github.com/laszlodaniel/ModularHydroponicTowerGarden) | Upstream Arduino controller, PCB files, Windows GUI | **Confirmed** 2026-12-06 (GPL-3.0; 38 commits at the time). Nothing copied |
| [Printables 669456](https://www.printables.com/model/669456-modular-hydroponic-tower-garden) | chrisebryan's repost | Source of the hose and thermistor-mount figures below (search snippets only) |

Measured dimensions, M3 lugs, ring/arm geometry, cup variants, dispenser cross-sections, the fruit-basket
fit, and other candidate models: [PRINTED-PARTS.md](./PRINTED-PARTS.md). Every file's size is in
[MODEL-DIMENSIONS.md](./MODEL-DIMENSIONS.md); check it before re-measuring. The listing says any pump works.
`holeplug-cableslot.stl` / `taponcable.stl` may be cable pass-throughs (inferred from names);
consider them for sensor-cable routing.

## Why the upstream controller is not used

**Confirmed** from `MHTG.ino` and the README (2026-12-06): an ATmega328P pump timer.

- One PWM pump output (pin 9, default 490 Hz), on/off times in minutes, pump speed in percent.
- Two 10k NTC thermistor inputs (A0, A1; beta 3950 K by default).
- Optional 20x4 I2C LCD at address 0x27; red status LED.
- Settings in EEPROM, controlled through a serial text CLI; GUI is Windows only.
- No network, no lights, no water-level, pH, or EC support.

Integrating this controller with Home Assistant needs substantial rework. Reusable ideas:
PWM pump control, NTC temperature inputs, and "service mode" (a manual override that stops the schedule).

## Proposed architecture (not built)

An ESP32 running ESPHome, discovered natively by Home Assistant. The pump schedule and every safety
interlock live **on the ESP32**; Home Assistant only adjusts settings and receives alerts,
so a Wi-Fi or Home Assistant outage does not stop the pump or leave it dry.

| Function | Proposed part | Notes |
|---|---|---|
| Controller | ESP32 dev board | |
| Analog inputs | ADS1115 (I2C) | General knowledge: the ESP32's built-in ADC is nonlinear and noisy |
| Pump drive | Logic-level N-channel MOSFET, flyback diode (brushed pumps), fuse | General knowledge: common IRF520 breakout boards are not fully on at 3.3 V |
| Pump | 12 V submersible DC pump | Confirm pump type before using PWM; AC pumps and pumps with built-in drivers do not tolerate it |
| Water level | 2 float switches (low, critical) to start | Ultrasonic sensors have a minimum range (blind zone); check the datasheet against the bucket depth before choosing |
| Temperature | Waterproof 10k NTC probe (water), SHT4x or BME280 (air, humidity) | The filling module (not yet printed) reportedly has a 5 mm probe mount |
| Leak detection | A leak sensor under the bucket | Either an ESP32 input or a separate Home Assistant leak sensor |
| Lights | Full-spectrum LED grow light on a listed plug with power monitoring | Avoid DIY mains switching |
| Camera | Optional; reuse an existing RTSP/NVR setup | |

Open design point: a Home Assistant-only smart plug loses its light schedule during an HA outage.
Prefer an on-device schedule, or an ESP32-controlled relay module designed for mains.

### Failsafe rules to implement

All **proposed**:

- Pump defaults off on boot; the on-device schedule resumes and runs even when HA is unreachable.
- Debounced low float switch, with a delay against sloshing, stops the pump and raises an alert;
  clear only after the level recovers.
- Pump on/off minutes and enable switch are exposed to HA and restored across reboots.
- HA alerts: low/critical level, leak, water temperature out of range, device offline,
  pump commanded on with no flow or level change (sensor-dependent).

### Electrical safety

General knowledge: use a low-voltage pump supply, mains wiring outside the splash zone,
a GFCI-protected outlet, and drip loops on all cables entering the reservoir area.

## pH and EC

- **Confirmed (vendor/guide statements, 2026-12-06):** EC probes inject current that disturbs
  pH, ORP and dissolved-oxygen readings in the same solution; Atlas says electrical isolation
  avoids this. Use isolation (e.g. an isolated carrier board) or read probes one at a time.
- Option A: Atlas EZO (I2C), supported by ESPHome's
  [ezo component](https://esphome.io/components/sensor/ezo.html) with temperature compensation
  and calibration commands. One guide listed kits around $175 (pH) / $230 (EC);
  **unverified**, check current prices.
- Option B: DFRobot-class analog probes with isolator/ADC; cheaper, more calibration work,
  shorter life (one guide: six months or more vs. about 2.5 years for Atlas). **Unverified.**
- Third-party option: the community component
  [dephekt/esphome-components `ezo_types`](https://github.com/dephekt/esphome-components)
  adds typed entities for EZO circuits. **Not reviewed**; check its license and
  code before use.
- Calibrate the finished assembly (guide: pH 4/7 buffers; EC 1,413 µS/cm and 12.88 mS/cm).
  Plan periodic probe replacement.
- Home Assistant has no native pump entity; if EZO-PMP dosing pumps are added,
  [ezo_pmp](https://esphome.io/components/ezo_pmp/) needs template entities.

## Dosing

Deferred: start with alerts and manual adjustment. Later dosing needs small doses, a daily cap,
a minimum mixing wait before re-reading, and automatic disable on sensor failure/implausible readings.

## Crops and reservoir (general knowledge, unverified)

- Herbs are the easy starting crop.
- Peppers need much stronger light than leafy greens; mount close to lights and choose compact varieties.
- Grape tomatoes in a 115 mm tower are plausible only as supported dwarf/micro varieties (untested).
  The 5-way remix author (**confirmed** from the sheet) says those modules are too tight for a
  full lettuce head or tomato plant; 2-, 3- and 4-way modules have more room, but are also untested.
- Asayhem's fruit/berry basket is mainly for strawberries per the sheet; pepper/tomato suitability
  is untested. Printing needs supports; assembly needs six M3 screws.
- A 5-gallon bucket loses water/nutrients quickly with fruiting plants; they want different nutrients
  and higher EC than herbs. A second reservoir may be needed. Follow the nutrient manufacturer's chart.

## Gardyn reference points

**Confirmed** from Gardyn's public pages, 2026-12-06: a pump under the lid recirculates water up
hoses on a schedule; sensors are tank water level (underside of lid), temperature/humidity,
and cameras photographing plants every 30 minutes. No pH/EC sensing is listed.

## Open questions

- How many ring segments and arms are printed; whether to print the filling module.
- Pump model, flow rate, hose size, and head height; whether it supports PWM.
- Number of towers per reservoir and the layout under the lights.
- Light type, mounting, schedule owner (see architecture note): an LED ring on the 3-way's lugs,
  vertical/overhead lights, or both. The 4-way has no lugs (user-reported). Which dispenser to print.
- Bucket attachment: local-only bulkhead or glued `module_adapter`; sensor-cable/pump-hose routing.
- Whether to buy Atlas EZO or build the pH/EC chain from cheaper parts.

## Build plan

- [x] Dry-fit the printed modules in the bulkhead (user-reported 2026-12-06).
- [ ] Water-test the printed `external_01` dispenser, with and without a stream breaker; print the internal
  dispenser and lid only if it fails; print the remaining cups or caps ([PRINTED-PARTS.md](./PRINTED-PARTS.md)).
- [ ] Leak-test the printed tower with any pump on a simple outlet timer.
- [ ] Start seedlings.
- [ ] ESP32 core: pump, floats, temperatures, leak input, Home Assistant alerts.
- [ ] Add isolated pH/EC monitoring and calibrate.
- [ ] Decide on dosing.

## Validation log

- 2026-12-06 (checked): three Printables sheets confirmed authors and CC BY-NC-SA 4.0;
  STL bounding boxes, lug, ring/arm, cup and basket-fit geometry were measured with short numpy
  scripts (not retained); results in PRINTED-PARTS.md. No part has been test-fitted.
  Later that day: every model file's bounding box went into MODEL-DIMENSIONS.md; dispenser water paths,
  stream-breaker fits and the filter-mesh position were inferred from cross-sections, not tested.
  MakerWorld terms were confirmed only from forum quotes/third-party summary (official page: HTTP 403).
  Re-check the official license before ever redistributing that model.
- 2026-12-06 (checked): model lineage for the README was read from the 895673, 502451, 1193444
  and 482097 download sheets and the Thingiverse 2403922/5890740 license files. `LICENSE` is the
  CC legal code from creativecommons.org (438 lines, header and Section 8 present).
- No code, configuration, or hardware has been built or validated. Add dated results here,
  replacing older entries for the same behavior.

## Sources (accessed 2026-12-06)

- <https://github.com/laszlodaniel/ModularHydroponicTowerGarden> (README, `MHTG.ino`, `PCB/`)
- Printables download sheets for models 895673, 502451 and 1193444 (owner-supplied; not committed)
- Owner-supplied downloads of Thingiverse 2403922 and 5890740 and Printables 482097 (README/license files)
- <https://www.printables.com/model/669456-modular-hydroponic-tower-garden> (snippets only)
- <https://makerworld.com/en/models/524581-hydroponic-tower-bucket-bulkhead-fitting> (search snippets only; page returned 403)
- <https://forum.bambulab.com/t/standard-digital-file-license-question/103998> (quotes of the Standard Digital File License)
- <https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.txt> (repository `LICENSE` text)
- <https://esphome.io/components/sensor/ezo.html>, <https://esphome.io/components/ezo_pmp/>
- <https://uaorganic.com/en/hydroponic-automation-arduino/> (EC/pH isolation, probe life, calibration)
- <https://mygardyn.com/pages/how-it-works>, <https://mygardyn.com/blogs/news/how-gardyn-water-system-works>
