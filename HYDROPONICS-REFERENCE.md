# Hydroponic tower reference

Created 2026-12-06. This file records decisions, verified findings, and open
questions for the project. It is not a live inventory: re-check parts, firmware
versions, and upstream pages before acting on anything here.

Evidence labels used below:

- **Confirmed**: read directly from a source on the date given.
- **User-reported**: stated by the owner; not independently checked.
- **Proposed**: a design recommendation. Nothing has been bought, built, or tested.
- **General knowledge**: standard engineering or horticulture practice, not
  verified against this build. Check datasheets before wiring.

Keep credentials, Wi-Fi details, and personal network information out of this file.

## Status (2026-12-06)

- **User-reported:** the tower parts are 3D printed. No electronics, pump,
  sensors, lights, or controller have been purchased.
- Nothing in this repository has been built or tested. There is no firmware yet.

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

Model files are in [models/](./models/); licenses and authors are in
[ATTRIBUTION.md](./ATTRIBUTION.md). **Confirmed** 2026-12-06 from the Printables
download sheets the owner supplied (the web pages themselves return HTTP 403).

| Source | What it is | Status |
|---|---|---|
| Printables 895673, ekoscape | Main tower set (69 files: modules, spacers, dispensers, cups, base adapters, custom base, plant/LED support, plugs, caps). A re-upload of chrisebryan's re-upload of the deleted Thingiverse original by boundarycondition | In `models/`. CC BY-NC-SA 4.0 |
| Printables 502451, suit | Better 5-way pot and module (3MF/STEP). The author warns 5-way modules are tight: herbs only, no "full head of lettuce or a tomato plant" | In `models/`. CC BY-NC-SA 4.0 |
| Printables 1193444, Asayhem | Clamp-on fruit/berry basket (3 parts, six M3 screws of 10 mm or longer, supports needed, 220x220 mm bed); sheet says it is primarily for strawberries | In `models/`. CC BY-NC-SA 4.0 |
| MakerWorld 524581, R4C3R_XIII | Bucket bulkhead fitting that adapts the tower to a 5 gallon bucket without hardware | **Not in the repo.** Standard Digital File License forbids redistribution; files stay in `local-only/` |
| [laszlodaniel/ModularHydroponicTowerGarden](https://github.com/laszlodaniel/ModularHydroponicTowerGarden) | Upstream Arduino controller, PCB files, Windows GUI | **Confirmed** 2026-12-06 (GPL-3.0; 38 commits at the time). Nothing copied |
| [Printables 669456](https://www.printables.com/model/669456-modular-hydroponic-tower-garden) | chrisebryan's repost | Source of the hose and thermistor-mount figures below (search snippets only) |

**Measured from the STL files, 2026-12-06** (bounding boxes, assumed mm; STLs
carry no units): planting modules, spacers, dispensers and filling module are
114.9-115.0 mm in diameter, matching the listed 115 mm. Module height with its
interlock is 136.5 mm for the 120 mm class. Footprints: 1-way 127.8 x 179.5,
2-way 163.7 x 181.7, 3-way 199.6 x 181.7, 4-way 217.1 x 217.1 mm (the 4-way
nearly fills a 220 mm print bed); filling module 114.9 x 192.0 mm;
`module_adapter.stl` 127 x 127 x 20 mm; `waterpump_hose_adapter.stl` 20.6 mm
diameter x 45 mm. Bounding boxes include protrusions such as net-cup lips and
interlocks, so they are not inside diameters.

From the repost snippets (**not measured**): inner diameter 107 mm, wall 4 mm,
pot tray clear ID 53.5 mm, 2" net pots fit, silicone hose ID 10 mm fixed and
OD 18 mm maximum, and a thermistor mount in the filling module for a 5 mm
cylindrical probe (10k thermistor). The listing says any pump works.

**Design hints from file names and sheets (not verified by printing):** the set
includes `Plant & LED Support` (arm, ring, ringholes, M3 spacer and cover), which
Asayhem's sheet describes as mounting points for plant supports and a circular
lighting upgrade; and `holeplug-cableslot.stl` / `taponcable.stl`, which may be
cable pass-throughs. Both matter for the lighting and sensor-cable decisions
below.

## Why the upstream controller is not used

**Confirmed** from `MHTG.ino` and the README (2026-12-06): the controller is an
ATmega328P pump timer.

- One PWM pump output (pin 9, default 490 Hz), on/off times in minutes, pump
  speed in percent.
- Two 10k NTC thermistor inputs (A0, A1; beta 3950 K by default).
- Optional 20x4 I2C LCD at address 0x27; red status LED.
- Settings in EEPROM, controlled through a serial text CLI; GUI is Windows only.
- No network, no lights, no water-level, pH, or EC support.

It cannot talk to Home Assistant without substantial rework. Reusable ideas:
PWM pump control, NTC temperature inputs, and the "service mode" concept
(a manual override that stops the schedule).

## Proposed architecture (not built)

An ESP32 running ESPHome, which Home Assistant discovers natively. The pump
schedule and every safety interlock live **on the ESP32**; Home Assistant only
adjusts settings and receives alerts, so a Wi-Fi or Home Assistant outage does
not stop the pump or leave it dry.

| Function | Proposed part | Notes |
|---|---|---|
| Controller | ESP32 dev board | |
| Analog inputs | ADS1115 (I2C) | General knowledge: the ESP32's built-in ADC is nonlinear and noisy |
| Pump drive | Logic-level N-channel MOSFET, flyback diode (brushed pumps), fuse | General knowledge: common IRF520 breakout boards are not fully on at 3.3 V |
| Pump | 12 V submersible DC pump | Confirm pump type before using PWM; AC pumps and pumps with built-in drivers do not tolerate it |
| Water level | 2 float switches (low, critical) to start | Ultrasonic sensors have a minimum range (blind zone); check the datasheet against the bucket depth before choosing |
| Temperature | Waterproof 10k NTC probe (water), SHT4x or BME280 (air, humidity) | The printed filling module has a 5 mm probe mount (see dimensions above) |
| Leak detection | A leak sensor under the bucket | Either an ESP32 input or a separate Home Assistant leak sensor |
| Lights | Full-spectrum LED grow light on a listed plug with power monitoring | Avoid DIY mains switching |
| Camera | Optional; reuse an existing RTSP/NVR setup | |

Open design point: if the lights are on a smart plug controlled only by Home
Assistant, a Home Assistant outage stops the light schedule. Prefer a plug with
an on-device schedule, or an ESP32-controlled relay module designed for mains.

### Failsafe rules to implement

All **proposed**:

- Pump defaults to off on boot; the on-device schedule resumes after boot and
  keeps running when Home Assistant is unreachable.
- Low float switch (debounced, with a delay so sloshing does not toggle it)
  stops the pump and raises an alert; clear only after the level recovers.
- Pump on/off minutes and an enable switch are exposed to Home Assistant and
  restored across reboots.
- Alerts in Home Assistant for: low/critical level, leak, water temperature out
  of range, device offline, pump commanded on with no flow or level change
  (sensor-dependent).

### Electrical safety

General knowledge: keep the pump on a low-voltage supply, put any mains wiring
outside the splash zone, use a GFCI-protected outlet, and add drip loops to all
cables entering the reservoir area.

## pH and EC

- **Confirmed (vendor and guide statements, 2026-12-06):** an EC probe injects
  current into the water and disturbs pH, ORP and dissolved-oxygen readings in
  the same solution; Atlas Scientific says electrical isolation avoids this.
  Use isolation (for example an isolated carrier board) or read the probes one
  at a time.
- Option A: Atlas Scientific EZO circuits (I2C), supported by ESPHome's
  [ezo component](https://esphome.io/components/sensor/ezo.html), which exposes
  temperature compensation and calibration commands. One guide listed kits at
  roughly $175 (pH) and $230 (EC); **unverified**, check current prices.
- Option B: DFRobot-class analog probes with an isolator and ADC. Cheaper, more
  calibration work, and shorter probe life (one guide: six months or more
  versus about 2.5 years for Atlas). **Unverified.**
- Third-party option: the community component
  [dephekt/esphome-components `ezo_types`](https://github.com/dephekt/esphome-components)
  adds typed entities for EZO circuits. **Not reviewed**; check its license and
  code before use.
- Calibrate on the finished assembly (guide suggests pH 4 and 7 buffers; EC
  1,413 µS/cm and 12.88 mS/cm). Plan to replace probes periodically.
- Home Assistant has no native pump entity; if EZO-PMP dosing pumps are added,
  [ezo_pmp](https://esphome.io/components/ezo_pmp/) needs template entities.

## Dosing

Deferred. Start with alerts and manual adjustment. If dosing is added later:
small doses, a daily cap, a minimum wait for mixing before re-reading, and
automatic disable on sensor failure or implausible readings.

## Crops and reservoir (general knowledge, unverified)

- Herbs are the easy starting crop.
- Peppers need much stronger light than leafy greens and mount close to the
  lights; choose compact varieties.
- Grape tomatoes in a 115 mm tower are plausible only for dwarf or micro
  varieties with support. Hypothesis, not tested. The author of the 5-way remix
  (**confirmed** from the model sheet) says 5-way modules are too tight for a
  full lettuce head or a tomato plant; the 2-, 3- and 4-way modules have more
  room per plant, but that is not tested either.
- Asayhem's clamp-on basket exists to hold fruit or berries on the tower
  (designed mainly for strawberries per the sheet); whether it suits peppers or
  tomatoes is untested. It needs supports when printing and six M3 screws.
- A 5-gallon bucket loses water and nutrients quickly with fruiting plants, and
  fruiting crops want different nutrients and a higher EC than herbs. A second
  reservoir may be needed later. Follow the nutrient manufacturer's chart.

## Gardyn reference points

**Confirmed** from Gardyn's public pages on 2026-12-06: pump under the lid
recirculates tank water up hoses to the plants on a schedule; sensors are a tank
water-level sensor (underside of the lid), a temperature/humidity sensor, and
cameras that photograph the plants every 30 minutes. Gardyn has no pH/EC
sensing among those listed.

## Open questions

- Exactly which printed parts were made (module counts, which remix files);
  `models/` holds the full download sets, not necessarily what was printed.
- Pump model, flow rate, hose size, and head height; whether it supports PWM.
- Number of towers per reservoir and the layout under the lights.
- Light type, mounting, and who controls its schedule (see architecture note).
  The tower set includes ring-light mounting parts (`Plant & LED Support`);
  decide whether to use them or an overhead light.
- How the tower attaches to the bucket: the bulkhead fitting (local-only) or the
  glued `module_adapter`. Where sensor cables and the pump hose pass through.
- Whether to buy Atlas EZO or build the pH/EC chain from cheaper parts.
- Repository license for the non-model content (the models stay CC BY-NC-SA 4.0).

## Build plan

- [ ] Leak-test the printed tower with any pump on a simple outlet timer.
- [ ] Start seedlings.
- [ ] Confirm the parts list.
- [ ] ESP32 core: pump, floats, temperatures, leak input, Home Assistant alerts.
- [ ] Add isolated pH/EC monitoring and calibrate.
- [ ] Decide on dosing.

## Validation log

- 2026-12-06 (checked): reading the three Printables download sheets confirmed
  authors and the CC BY-NC-SA 4.0 license. STL bounding boxes were measured with
  a short numpy script (not kept in the repo); results are under Source designs.
  The MakerWorld license terms were confirmed only from forum quotes and a
  third-party summary because MakerWorld returned HTTP 403, so re-check the
  official license text before ever redistributing that model.
- No code, configuration, or hardware has been built or validated. Add dated
  entries here as results are obtained, replacing older entries for the same
  behavior.

## Sources (accessed 2026-12-06)

- <https://github.com/laszlodaniel/ModularHydroponicTowerGarden> (README, `MHTG.ino`, `PCB/`)
- Printables download sheets for models 895673, 502451 and 1193444 (owner-supplied; not committed)
- <https://www.printables.com/model/669456-modular-hydroponic-tower-garden> (snippets only)
- <https://makerworld.com/en/models/524581-hydroponic-tower-bucket-bulkhead-fitting> (search snippets only; page returned 403)
- <https://forum.bambulab.com/t/standard-digital-file-license-question/103998> (quotes of the Standard Digital File License)
- <https://esphome.io/components/sensor/ezo.html>, <https://esphome.io/components/ezo_pmp/>
- <https://uaorganic.com/en/hydroponic-automation-arduino/> (EC/pH isolation, probe life, calibration)
- <https://mygardyn.com/pages/how-it-works>, <https://mygardyn.com/blogs/news/how-gardyn-water-system-works>
