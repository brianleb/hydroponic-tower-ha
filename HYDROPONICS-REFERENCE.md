# Hydroponic tower reference

Keep credentials, Wi-Fi details, and personal network information out of this file.

## Build status

The indoor tower uses a 5-gallon bucket and a mix of 2-, 3- and 4-way modules. See the [print inventory and fit notes](./PRINTED-PARTS.md) for what is printed and the [model sources](./README.md#model-sources) for credits and licenses. The 5-way remix author recommends it only for herbs, not full heads of lettuce or tomato plants.

Bench-verified on the KinCony KC868-A6v3 (`KC868-A6-V3.0`): 12 V fused supply, ESPHome `esp-idf` firmware with local safety interlocks and OTA, Low/Critical fail-safe floats, DS18B20 probe (`0x61000000c7b98928`), Tokatuker 9–15 V leak detector, and 0–5 V GP8403 DAC (Block 3 pin 3). Awaiting delivery of the 12 V ZKSJ DC26A-1240VR pump for hydraulic commissioning. See [KinCony bench setup](./docs/kincony-kc868-a6v3-setup.md), [ESPHome firmware](./esphome/hydroponic-tower.yaml), [Phase 1 assembly guide](./hydroponic-tower-phase-1-assembly.md), and [project roadmap](./hydroponic-tower-project-roadmap.md).

## Proposed architecture

The ESP32 will run the pump schedule and safety interlocks locally. Home Assistant will adjust settings and receive alerts through ESPHome; neither Wi-Fi nor Home Assistant should be required for watering or low-water shutoff.

| Function | Proposed part | Notes |
|---|---|---|
| Controller | A6v3 terminal inputs and 12 V power | Check the board revision; published analog-input descriptions conflict |
| Analog inputs | Sensor-specific interface; ADS1115 (I2C) if needed | The controller does not replace a pH/EC interface or probe isolation |
| Pump drive | Fused supply and a verified shutoff method | Confirm the received VR pinout and control range. For a 0-5 V input, use the 5 V DAC range, not 10 V |
| Water level | 2 float switches (low, critical) to start | Ultrasonic sensors have a minimum range (blind zone); check the datasheet against the bucket depth before choosing |
| Temperature | DS18B20 or 10k NTC water probe; SHT4x or BME280 for air/humidity | A6v3 has 1-Wire connections for DS18B20, not direct NTC input; check probe fit against the filling module's reported 5 mm mount |
| Leak detection | A leak sensor under the bucket | Either an ESP32 input or a separate Home Assistant leak sensor |
| Lights | Full-spectrum LED grow light on a listed plug with power monitoring | Avoid DIY mains switching |
| Camera | Optional; reuse an existing RTSP/NVR setup | |

### Pump controls and alerts

- Default the pump to off on boot, then resume its schedule. Restore the enable switch and on/off durations (minutes) across reboots and expose them to Home Assistant.
- Debounce the low float switch so sloshing does not trip it. Stop the pump and alert on low water; clear only after the level recovers.
- Also alert on critical water level, leaks, out-of-range water temperature and an offline controller. If suitable sensors are installed, alert when the pump is commanded on but no flow or level change is detected.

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
- [ ] Check the received pump, supply, submersibility, control pinout, true-off behavior and nutrient compatibility. Test hose fit, lift and leaks with plain water.
- [ ] Water-test the printed `external_01` dispenser with and without a stream breaker. Print the internal dispenser and lid only if needed. Print the remaining cups or caps.
- [ ] Start seedlings.
- [ ] ESP32 core: pump, floats, temperatures, leak input, Home Assistant alerts.
- [ ] Choose the pH/EC interface, then install and calibrate the isolated probes.
- [ ] Decide on dosing.

## Sources (accessed 2026-12-06 unless noted)

- Model sources: Printables download sheets for 895673, 502451 and 1193444; local licenses and sheets for Thingiverse 2403922 and 5890740 and Printables 482097. The hose and thermistor-mount figures come from [chrisebryan's repost](https://www.printables.com/model/669456-modular-hydroponic-tower-garden) (search snippets only).
- Licensing: [Bambu Lab forum quotes of the Standard Digital File License](https://forum.bambulab.com/t/standard-digital-file-license-question/103998) and the [Creative Commons legal text](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.txt).
- Controller (2026-12-07): [Espressif DevKitC-1](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/user_guide_v1.1.html), [ESPHome ESP32](https://esphome.io/components/esp32/), [LEDC PWM](https://esphome.io/components/output/ledc/).
- Gardyn design references: [system overview](https://mygardyn.com/pages/how-it-works) and [water system](https://mygardyn.com/blogs/news/how-gardyn-water-system-works).
