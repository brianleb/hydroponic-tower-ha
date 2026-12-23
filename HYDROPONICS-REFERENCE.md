# Hydroponic tower reference

Keep credentials, Wi-Fi details, and personal network information out of this file.

## Build status

The indoor tower uses a 5-gallon bucket and a mix of 2-, 3- and 4-way modules. See the [print inventory and fit notes](./PRINTED-PARTS.md) for what is printed and the [model sources](./README.md#model-sources) for credits and licenses. The 5-way remix author recommends it only for herbs, not full heads of lettuce or tomato plants.

Bench-verified on the KinCony KC868-A6v3 (`KC868-A6-V3.0`): 12 V fused supply, ESPHome `esp-idf` firmware with local safety interlocks, human-friendly alert entities (`°F`, 59–80 °F bounds), `System Status`, and OTA; Low/Critical fail-safe floats; DS18B20 probe (`0x61000000c7b98928`); Tokatuker 9–15 V leak detector; 0–5 V GP8403 DAC (Block 3 pin 3); and live Home Assistant alert routing (persistent notifications, critical phone push, critical SMTP email) plus a Lovelace Sections dashboard. Awaiting delivery of the 12 V ZKSJ DC26A-1240VR pump for hydraulic commissioning. See [KinCony bench setup](./docs/kincony-kc868-a6v3-setup.md), [ESPHome firmware](./esphome/hydroponic-tower.yaml), [Home Assistant alerts & dashboard](./homeassistant/README.md), [Phase 1 assembly guide](./hydroponic-tower-phase-1-assembly.md), and [project roadmap](./hydroponic-tower-project-roadmap.md).

## Architecture

The ESP32 runs safety interlocks (and future irrigation schedules) locally. Home Assistant provides supervisory controls, dashboards, history, and notifications via ESPHome; neither Wi-Fi nor Home Assistant is required for safety shutoff or local watering.

| Function | Part | Notes |
|---|---|---|
| Controller | KinCony KC868-A6v3 (`KC868-A6-V3.0`), 12 V / 2 A fused (`F1`) | Bench-verified; `K1` (`JQC-3FF`, 28–30 V DC / 210 W max), Block 2 DI, Block 3 DAC/1-Wire (see setup doc for pinout reversals) |
| Analog inputs | Sensor-specific interface; ADS1115 (I²C) if needed | Planned for later phases; controller does not replace a pH/EC interface or probe isolation |
| Pump drive | ZKSJ DC26A-1240VR (pending), `F2` + `K1` + GP8403 0–5 V DAC | 5 V DAC verified on Block 3 pin 3 (`ch0`); confirm received VR pinout and unpowered backfeed behavior on arrival |
| Water level | 2 vertical float switches (`DI-1` low, `DI-2` critical) | Flipped to fail-safe (`UP = closed/ON`); mechanical floats remain primary even if continuous level is added later |
| Temperature | Waterproof DS18B20 on Block 3 `IO-1` (GPIO15) | Onboard pull-up + 3.31 V rail (`0x61000000c7b98928`), reporting `°F` (`59–80 °F` alert range); SHT4x planned for Phase 2 air/RH |
| Leak detection | Tokatuker 9–15 V wired detector + floor probe (`DI-3`) | Shared fused 12 V; dry contact `COM`/`NC` opens on leak or severed wire (loss of detector power not detected) |
| Lights | Full-spectrum LED grow light on a listed plug with power monitoring | Phase 2; avoid DIY mains switching |
| Camera | Optional; reuse an existing RTSP/NVR setup | Phase 2+ |

### Pump controls and alerts

- Pump defaults to off (`K1` open, DAC `0 V`) on every boot/reset; raw `K1` is internal to ESPHome so HA cannot bypass safety interlocks.
- **Low water (`DI-1`):** Warning only (pump keeps running); alerts in web UI and HA persistent notification (15 s delay).
- **Critical low water (`DI-2`) & Leak (`DI-3`):** Immediate local pump shutdown + DAC `0 V` with no auto-restart; triggers HA persistent notification, high-priority phone push, and SMTP email.
- **Water temperature & connectivity:** Alerts in web UI + HA when reservoir temp is outside 59–80 °F or probe fails (`15s` ESPHome / `1m` HA delay); critical push + email if controller is offline for 2 min.
- Local autonomous irrigation scheduling (restorable enable switch and on/off durations) will be added after hydraulic commissioning.

## pH and EC

EC probes inject current that can disturb pH, ORP and dissolved-oxygen readings in the same solution. Isolate the circuits or take readings one probe at a time.

- Atlas EZO: ESPHome's [I2C component](https://esphome.io/components/sensor/ezo.html) supports temperature compensation and calibration. The community [`ezo_types` component](https://github.com/dephekt/esphome-components) adds typed entities; review its code and license before use.
- DFRobot-class analog probes: lower initial cost, but they need an isolator, an ADC and more calibration. A [hydroponic automation guide](https://uaorganic.com/en/hydroponic-automation-arduino/) estimated six months or more of probe life versus about 2.5 years for Atlas, and put Atlas kits at about $175 for pH and $230 for EC. These are estimates, not current quotes or measured lifetimes.

Calibrate the finished assembly with pH 4 and 7 buffers and EC standards of 1,413 µS/cm and 12.88 mS/cm. Plan for probe replacement.

Start with alerts and manual dosing. Automated dosing would need small doses, a daily cap, a mixing delay before the next reading and automatic shutoff on sensor failure or implausible readings. ESPHome's [EZO-PMP](https://esphome.io/components/ezo_pmp/) would need template entities in Home Assistant.

## Open questions

- How many towers can share the reservoir and fit under the lights?
- Use the 3-way module's LED ring, vertical or overhead lights, or both? Choose where the light schedule runs.
- Can `holeplug-cableslot.stl` or `taponcable.stl` route the sensor cables? Their names suggest a pass-through.

## Build plan

- [x] Dry-fit the printed modules in the bulkhead (2026-12-06).
- [x] ESP32 controller bench bring-up: floats, DS18B20, leak detector, 0–5 V DAC, local safety interlocks, Home Assistant alerts and dashboard.
- [ ] Enclosure layout (Step 11A) and custom PETG bucket sensor mounts (Step 11B).
- [ ] Check the received pump, supply, submersibility, control pinout, true-off behavior and nutrient compatibility. Wire `K1` + `F2` + VR speed control; test hose fit, lift and leaks with plain water.
- [ ] Water-test the printed `external_01` dispenser with and without a stream breaker. Print the internal dispenser and lid only if needed. Print the remaining cups or caps.
- [ ] Add local ESPHome irrigation scheduling and complete water-only endurance tests before starting seedlings.
- [ ] Choose the pH/EC interface, then install and calibrate the isolated probes.
- [ ] Decide on dosing.

## Sources (accessed 2026-12-06 unless noted)

- Model sources: Printables download sheets for 895673, 502451 and 1193444; local licenses and sheets for Thingiverse 2403922 and 5890740 and Printables 482097. The hose and thermistor-mount figures come from [chrisebryan's repost](https://www.printables.com/model/669456-modular-hydroponic-tower-garden) (search snippets only).
- Licensing: [Bambu Lab forum quotes of the Standard Digital File License](https://forum.bambulab.com/t/standard-digital-file-license-question/103998) and the [Creative Commons legal text](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.txt).
- Controller (2026-12-07): [Espressif DevKitC-1](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/user_guide_v1.1.html), [ESPHome ESP32](https://esphome.io/components/esp32/), [LEDC PWM](https://esphome.io/components/output/ledc/).
- Gardyn design references: [system overview](https://mygardyn.com/pages/how-it-works) and [water system](https://mygardyn.com/blogs/news/how-gardyn-water-system-works).
