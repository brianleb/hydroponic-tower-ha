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

| Source | What it is | Status |
|---|---|---|
| [Printables 895673](https://www.printables.com/model/895673-modular-hydroponic-tower-garden) | The remix the owner printed from, apparently by "ekoscape" | **Unverified.** The page returned HTTP 403. Search snippets mention LED-support tower shells (3- and 4-way planting), a custom net cup, and a custom pot adapter for 260 mm |
| [Thingiverse 3405964](https://www.thingiverse.com/thing:3405964) | Original tower design, linked from the upstream GitHub repo | **Unverified.** Returned HTTP 403 |
| [laszlodaniel/ModularHydroponicTowerGarden](https://github.com/laszlodaniel/ModularHydroponicTowerGarden) | Upstream Arduino controller, PCB files, Windows GUI | **Confirmed** 2026-12-06 (GPL-3.0; 38 commits at the time) |
| [Printables 669456](https://www.printables.com/model/669456-modular-hydroponic-tower-garden) | A separate repost of the original (by "chrisebryan") | Dimensions below come from search snippets of this page, **not** the owner's remix; check them against the printed parts |

Dimensions from the repost snippets (**unverified for the owner's remix**):
planting module 115 mm outer diameter, 107 mm inner, 120 mm tall; spacer
modules 40/80/120 mm; 4 mm walls; pot tray clear ID 53.5 mm; 2" net pots fit;
silicone hose ID 10 mm fixed, OD 18 mm maximum; thermistor mount in the filling
module takes a 5 mm cylindrical probe (10k thermistor). Listed modules: filling
module with cap, 1- to 5-way planting modules, spacers, internal/external water
dispensers, a cone module for external circulation, a lid, and a module adapter
glued into the water tank's lid. The listing says any pump works.

The upstream repository ships only the controller, PCB and GUI; model files are
hosted on Thingiverse. Third-party model files are not stored in this repository
(see `.gitignore`); check each model's license before committing any.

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
  varieties with support. Hypothesis, not tested.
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

- Exactly which printed parts were made (module counts, which remix files).
- Pump model, flow rate, hose size, and head height; whether it supports PWM.
- Number of towers per reservoir and the layout under the lights.
- Light type, mounting, and who controls its schedule (see architecture note).
- Bucket lid design and whether the module adapter is glued to it.
- Whether to buy Atlas EZO or build the pH/EC chain from cheaper parts.
- Repository license (see the README note).

## Build plan

- [ ] Leak-test the printed tower with any pump on a simple outlet timer.
- [ ] Start seedlings.
- [ ] Confirm the parts list.
- [ ] ESP32 core: pump, floats, temperatures, leak input, Home Assistant alerts.
- [ ] Add isolated pH/EC monitoring and calibrate.
- [ ] Decide on dosing.

## Validation log

No code, configuration, or hardware has been built or validated. Add dated
entries here as results are obtained, replacing older entries for the same
behavior.

## Sources (accessed 2026-12-06)

- <https://github.com/laszlodaniel/ModularHydroponicTowerGarden> (README, `MHTG.ino`, `PCB/`)
- <https://www.printables.com/model/895673-modular-hydroponic-tower-garden> (blocked; snippets only)
- <https://www.printables.com/model/669456-modular-hydroponic-tower-garden> (snippets only)
- <https://esphome.io/components/sensor/ezo.html>, <https://esphome.io/components/ezo_pmp/>
- <https://uaorganic.com/en/hydroponic-automation-arduino/> (EC/pH isolation, probe life, calibration)
- <https://mygardyn.com/pages/how-it-works>, <https://mygardyn.com/blogs/news/how-gardyn-water-system-works>
