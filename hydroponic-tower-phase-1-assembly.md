# Hydroponic Tower — Phase 1 Assembly Guide

## 1. Scope and hardware

Assemble and test the controller on a workbench before mounting it permanently. Test each component individually, then integrate the pump and safety logic. This guide covers manual pump commissioning; automatic irrigation cycles will be configured after hydraulic testing.

| Component | Model / specification |
|---|---|
| Controller | KinCony KC868-A6v3 (`KC868-A6-V3.0`, verified) |
| Pump | ZKSJ DC26A-1240VR, 12 V DC (on order) |
| Power supplies | Controller: verified 12 V / 2 A (12.2 V DC unloaded); pump adapter pending |
| Float switches | 2× vertical mechanical float switches (flipped to fail-safe `UP = closed`) |
| Water temperature | Waterproof DS18B20 (verified, ROM `0x61000000c7b98928`) |
| Leak detector | Tokatuker 9–15 V wired leak detector + floor probe (verified) |
| Fuse holders | VANTRONIK 16 AWG MINI/ATM |
| Fuses | `F1`: 2 A MINI installed; `F2` provisional 2 A pending pump current measurement |
| Connectors | WAGO 221 assortment |
| Wire | 18–20 AWG power; 22–24 AWG signals, as appropriate |
| Other supplies | Enclosure, cable glands, standoffs/DIN rail, heat shrink, labels, optional ferrules, USB-C data cable, tubing and clamps |

Only the controller and pump were finalized previously. Confirm that the other delivered parts match the assumptions above.

### Safety and verification

- Use GFCI-protected AC outlets. Keep mains adapters and connections dry and outside the low-voltage enclosure.
- Unplug both adapters before modifying wiring. Do not join their positive outputs.
- Do not run the pump dry. Keep its external motor controller dry.
- Verify actual connector pinouts, relay DC load rating, supply polarity and current ratings before connecting loads.
- The compiled, bench-verified ESPHome firmware is tracked in [esphome/hydroponic-tower.yaml](./esphome/hydroponic-tower.yaml) (with Home Assistant alert automations and dashboard in [homeassistant/](./homeassistant/README.md)); inline YAML blocks in Steps 3C and 10 below are simplified reference excerpts.
- Software interlocks are not independent hardware protection; do not rely on this system as a certified flood-prevention device.

## 2. Assembly checklist

- [ ] Step 1 — Inspect hardware and verify power supplies *(controller, relays, adapter, and sensors done; pump pending)*
- [x] Step 2 — Power up KinCony
- [x] Step 3 — Install ESPHome and test board
- [x] Step 4 — Connect and test floats
- [x] Step 5 — Connect and test temperature probe
- [x] Step 6 — Connect and test leak detector
- [ ] Step 7 — Test pump independently
- [ ] Step 8 — Wire pump power through Relay 1
- [ ] Step 9 — Test and connect analog speed control *(9A DAC bench check done; 9B pump VR pending)*
- [x] Step 10 — Implement and test local interlocks *(bench verified without pump; HA alerts & dashboard live in [homeassistant/](./homeassistant/README.md); re-verify under load and Wi-Fi outage)*
- [ ] Step 11 — Mount components and install plumbing
- [ ] Step 12 — Commission complete tower

---

## Step 1 — Inspect components

### KinCony terminal assignments

Locate these terminals by their actual silkscreen labels. Consult the board documentation if the labels differ. For verified `KC868-A6-V3.0` terminal block pin order, the `K1` relay numbering correction, and vendor pinout diagrams, see [docs/kincony-kc868-a6v3-setup.md](./docs/kincony-kc868-a6v3-setup.md) and [kc868-a6v3-pinout.jpg](./docs/kincony-kc868-a6v3/kc868-a6v3-pinout.jpg).

| Terminal | Function |
|---|---|
| 12V / GND | Controller adapter |
| IN1 (`DI-1`, Block 2 pin 7) / Input GND (pin 1) | Low-water warning float |
| IN2 (`DI-2`, Block 2 pin 6) / Input GND (pin 1) | Critical low-water float |
| IN3 (`DI-3`, Block 2 pin 5) / Input GND (pin 1) | Leak detector contact |
| W1 (`IO-1`, Block 3 pins 7/6/4: `3.3V`/data/`GND`) | DS18B20 |
| GP8403 `ch 0` (**Block 3 pin 3**, labeled `DA-2` on diagram) / `GND` (pin 1) | Pump speed command (0–5 V) |
| Relay 1 (`K1`, leftmost/coin-cell end) `COM` / `NO` | Pump power switching |
| USB-C | Firmware installation |

### Pump connections

Identify the pump's DC power input, motor connection and VR speed-control interface (if supplied with an external controller). Do not confuse the three motor phase wires with the three-wire potentiometer/VR interface.

### Power adapters

Use a multimeter in DC voltage mode to check each adapter before connecting it. Verify polarity; do not assume every barrel connector is center-positive.

| Check | Expected / record |
|---|---|
| Controller adapter voltage | Approximately 12 V DC: **12.2 V DC (verified)** |
| Controller adapter current rating | **2 A (verified)** |
| Pump adapter voltage | Approximately 12 V DC: ____ |
| Pump adapter current rating | At least 1 A per earlier pump specifications: ____ A |
| Connector polarity | Matches device: **controller verified** / pump ____ |

Check the markings and documentation for both adapters. Confirm they are isolated outputs suitable for a shared signal ground before connecting the DAC to the pump later.

---

## Step 2 — Power up the KinCony

Leave the pump and all sensors disconnected.

```text
Controller adapter +12 V ── F1 ── KinCony 12V
Controller adapter GND ────────── KinCony GND
```

1. Unplug the controller adapter.
2. Connect its positive DC pigtail to one end of inline fuse holder F1 using a suitable WAGO connector.
3. Connect F1's other end to the KinCony 12V terminal.
4. Connect the negative pigtail to the KinCony GND terminal.
5. Install an appropriate fuse. A 2 A MINI fuse is provisional, not a verified requirement; size it to the adapter, actual load and smallest downstream conductor/connector rating.
6. Check polarity, terminal tightness and stray strands. Use ferrules only in compatible terminals.
7. Plug in the adapter and verify that the board powers up normally.

If an adapter current-limits below the fuse's opening current, the fuse may not open during a short. The adapter's own protection remains important.

---

## Step 3 — Install ESPHome

### 3A. Prepare ESPHome

1. Open ESPHome Device Builder. It can run independently of Home Assistant.
2. Create a device called `hydroponic-tower` and select ESP32-S3.
3. Enter Wi-Fi credentials.
4. Open the YAML editor and preserve the generated API encryption key, OTA password and Wi-Fi settings.
5. Use the appropriate ESPHome USB installation procedure (Chrome or Edge for browser-based serial flashing).

### 3B. Board assignments

| Function | Assignment |
|---|---|
| I²C SDA | GPIO12 |
| I²C SCL | GPIO11 |
| Relay PCF8574 | 0x24 |
| Input PCF8574 | 0x22 |
| GP8403 DAC | 0x58 |
| Relay 1 | Channel 0 |
| IN1 | Channel 0 |
| IN2 | Channel 1 |
| IN3 | Channel 2 |
| W1 | GPIO15 |
| W2 | GPIO16 |

### 3C. Commissioning YAML

**Keep the pump physically disconnected during this stage.** This configuration exposes the raw relay and DAC for testing; it does not yet include safety interlocks.

The validated `esp-idf` firmware currently live on the board (upgraded with Step 10 local safety interlocks, `on_boot` DAC zeroing, `power_save_mode: none`, `°F` reservoir temperature, human-friendly alert entities, `System Status`, `USB_SERIAL_JTAG` logging, encrypted API/OTA, fallback AP, and local web UI on port 80) is tracked in [esphome/hydroponic-tower.yaml](./esphome/hydroponic-tower.yaml) alongside [esphome/secrets.example.yaml](./esphome/secrets.example.yaml). See [docs/kincony-kc868-a6v3-setup.md](./docs/kincony-kc868-a6v3-setup.md) for local CLI build and flashing steps.

Merge your generated API encryption and OTA credentials into the appropriate sections. Use the web server only on a trusted local network and remove it when no longer needed.

```yaml
esphome:
  name: hydroponic-tower
  friendly_name: Hydroponic Tower

esp32:
  variant: esp32s3
  framework:
    type: arduino

logger:

api:
  reboot_timeout: 0s

ota:
  - platform: esphome

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password
  reboot_timeout: 0s

i2c:
  sda: GPIO12
  scl: GPIO11
  scan: true
  id: bus_a

pcf8574:
  - id: relay_hub
    address: 0x24
  - id: input_hub
    address: 0x22

gp8403:
  id: pump_dac
  address: 0x58
  voltage: 5V

output:
  - platform: gp8403
    id: pump_speed_output
    gp8403_id: pump_dac
    channel: 0

switch:
  - platform: gpio
    name: "Pump Power"
    id: pump_relay
    restore_mode: ALWAYS_OFF
    pin:
      pcf8574: relay_hub
      number: 0
      mode: OUTPUT
      inverted: true

binary_sensor:
  - platform: gpio
    name: "Low Float Contact"
    id: low_float
    pin:
      pcf8574: input_hub
      number: 0
      mode: INPUT
      inverted: true

  - platform: gpio
    name: "Critical Float Contact"
    id: critical_float
    pin:
      pcf8574: input_hub
      number: 1
      mode: INPUT
      inverted: true

  - platform: gpio
    name: "Leak Detector Contact"
    id: leak_contact
    pin:
      pcf8574: input_hub
      number: 2
      mode: INPUT
      inverted: true

one_wire:
  - platform: gpio
    pin: GPIO15
    id: reservoir_bus

sensor:
  - platform: dallas_temp
    name: "Reservoir Temperature"
    one_wire_id: reservoir_bus
    update_interval: 30s

number:
  - platform: template
    name: "Pump Speed Command"
    id: pump_speed
    min_value: 0
    max_value: 100
    step: 1
    unit_of_measurement: "%"
    optimistic: true
    restore_value: false
    initial_value: 0
    set_action:
      - output.set_level:
          id: pump_speed_output
          level: !lambda 'return x / 100.0;'

web_server:
  port: 80
```

### 3D. Flash and verify

1. Follow KinCony's instructions for USB programming and board power. Use its approved power arrangement; do not assume USB and external power may be connected together without checking the documentation.
2. Connect USB-C data cable to computer.
3. In ESPHome, validate YAML and install using the serial connection.
4. If automatic download mode fails, use the board's labeled BOOT/DOWNLOAD and RESET buttons as documented.
5. Open logs. Confirm the I²C scan sees `0x22`, `0x24` and `0x58`. Other onboard devices may appear.
6. Confirm Wi-Fi connection and open the device IP address in a browser.
7. Toggle Pump Power. Confirm Relay 1 clicks and changes state; turn it OFF afterward. Verify COM–NO operation using continuity mode only when no external voltage is connected to the contacts.

---

## Step 4 — Connect the float switches

### 4A. Test and orient

1. Disconnect the switches from all circuits.
2. Put the multimeter in continuity mode and attach one probe to each wire.
3. Move the float through its travel and record which position closes the contacts.
4. Label one LOW and the other CRITICAL.
5. Orient both so sufficient water closes the circuit and low water opens it. If the model allows, reversing the removable float can change switching behavior.

### 4B. Wiring

Unplug the controller before wiring. The two wires on a passive reed switch have no polarity.

| Wire | KinCony terminal |
|---|---|
| Low float wire 1 | IN1 |
| Low float wire 2 | Digital input GND |
| Critical float wire 1 | IN2 |
| Critical float wire 2 | Digital input GND |

```text
IN1 ── Low float contact ──────── Input GND
IN2 ── Critical float contact ─── Input GND
```

Use a WAGO connector to consolidate the common wires if necessary. Do not apply external 12 V to the dry-contact inputs. Do not use the float switches to carry pump current directly.

### 4C. Test

Power up and manually move each float while watching logs or the ESPHome web interface.

| Condition | Expected contact state |
|---|---|
| Sufficient water | ON |
| Insufficient water | OFF |
| Disconnected wire | OFF |

Correct orientation or input mapping before continuing.

---

## Step 5 — Connect the DS18B20

Unplug the KinCony. Use its dedicated W1 connection (GPIO15). The earlier board documentation indicated an onboard 1-Wire pull-up resistor; verify the revision before adding an external pull-up.

| Typical wire color | Function | KinCony |
|---|---|---|
| Red | VDD | W1 sensor supply |
| Black | Ground | W1 GND |
| Yellow or white | Data | W1 data |

Wire colors are not guaranteed. Verify your probe's wiring and measure the W1 supply before attaching the probe. The DS18B20 accepts 3.0–5.5 V; never connect its power lead to 12 V.

1. Power up the controller.
2. Look for a discovered 1-Wire device address in the ESPHome logs.
3. Confirm Reservoir Temperature reports a plausible value.
4. Warm the probe in your hand and verify the reading increases.
5. Optionally check it in a stirred ice-water bath (approximately 0 °C).
6. If using a single sensor, the explicit device address is ordinarily optional. Record it for future expansion.

---

## Step 6 — Connect the leak detector

The assumed Tokatuker detector operates from 12 V and has a relay output. Check the actual model, voltage and terminal labels. It can share the controller adapter if there is adequate current capacity.

### 6A. Power and signal wiring

Unplug the controller adapter.

```text
Controller adapter +12 V ── F1 ── WAGO ── KinCony 12V
                                      └── Leak detector POWER+
Controller adapter GND ────────── WAGO ── KinCony GND
                                      └── Leak detector POWER−

KinCony IN3 ───────────────────────────── Leak detector NC
KinCony Input GND ─────────────────────── Leak detector COM
Leak detector T1 / T2 ─────────────────── Floor probe wires
```

| Detector terminal | Connection |
|---|---|
| POWER + | Fused controller +12 V |
| POWER − | Controller supply ground |
| T1 | Floor probe wire 1 |
| T2 | Floor probe wire 2 |
| COM | KinCony input GND |
| NC | KinCony IN3 |
| NO | Unused |

If the leak detector uses thin supply wires, ensure the wiring has suitable overcurrent protection; a separate smaller branch fuse may be warranted. Only dry contacts connect to IN3.

### 6B. Test

1. Power up the controller and detector.
2. Confirm dry contact reports ON.
3. Apply a few drops of water to the probe contacts; confirm the detector activates and input reports OFF.
4. Dry the contacts and confirm normal state returns.
5. Adjust sensitivity as needed and verify detection using plain water as well as nutrient solution.
6. If desired, disable the audible alarm using the detector's documented switch; verify relay operation is unaffected.

**Limitation:** The detector is assumed to energize its relay on a leak. COM–NC wiring can detect a severed signal wire but typically cannot detect loss of detector power or a disconnected floor probe. Confirm this behavior and periodically test the detector.

---

## Step 7 — Test the pump independently

1. Fill a temporary bucket with tap water.
2. Submerge the pump as specified by its manufacturer.
3. Connect tubing to the outlet and direct the discharge back into the bucket.
4. Keep its external controller, adapter and connections dry.
5. Connect the original pump adapter and potentiometer/VR controller as supplied.
6. Adjust speed through its normal range and observe behavior.
7. Verify reliable starts, sustained operation and response to adjustment. Never run the pump dry.

To measure current, put the multimeter **in series** with a power conductor, using its appropriate fused current port and range. Unplug before changing the measurement arrangement. Never put a meter in current mode directly across a supply. Return the lead to the voltage port afterward.

| Test | Result |
|---|---|
| Pump adapter voltage | ____ V |
| Maximum-speed current | ____ A |
| Minimum usable speed current | ____ A |
| Stops at minimum control setting? | ____ |
| Starts reliably at low setting? | ____ |
| Abnormal noise/vibration? | ____ |

Previous manufacturer data indicated approximately 0.75 A at open discharge, not necessarily the startup current.

---

## Step 8 — Wire pump power through Relay 1

Unplug both adapters. Verify the actual installed relay's 12 V DC load rating, including suitability for an electronically controlled motor and its startup current. An AC contact rating alone is insufficient. If DC suitability cannot be established, use an appropriately rated external switching device instead.

```text
Pump adapter +12 V ── F2 ── Relay 1 COM
                            Relay 1 NO ── Pump controller +12 V
Pump adapter GND ───────────────────────── Pump controller GND
                            Relay 1 NC: unused
```

| Source | Destination |
|---|---|
| Pump adapter positive | F2 input |
| F2 output | Relay 1 COM |
| Relay 1 NO | Pump controller +12 V |
| Pump adapter negative | Pump controller GND |
| Relay 1 NC | Unused |

A 2 A fuse is provisional; consider actual adapter protection, startup current and all wiring/connector ratings. Use suitable 18–20 AWG wiring. Retain the separate controller adapter. Leave the pump physically disconnected until interlocks are tested.

---

## Step 9 — Verify analog speed control

### 9A. Test the DAC with the pump disconnected

Power only the KinCony. Use a multimeter in DC voltage mode across GP8403 `channel: 0` (**Block 3 pin 3** on `KC868-A6-V3.0`—labeled `DA-2` on KinCony's reversed diagram) and its analog ground (**Block 3 pin 1**). Adjust Pump Speed Command in ESPHome.

| Command | Expected output |
|---:|---:|
| 0% | 0 V |
| 20% | 1.0 V |
| 40% | 2.0 V |
| 50% | 2.5 V |
| 60% | 3.0 V |
| 80% | 4.0 V |
| 100% | 5.0 V |

If the output approaches 10 V, stop and correct the configuration. Return the command to zero and unplug the controller.

### 9B. Verify the actual VR interface

Before removing the original potentiometer, verify the manufacturer pinout and use voltage measurements with the original controller powered to confirm the reference, ground and variable signal. Do not use continuity/resistance mode on a powered circuit.

The previously identified pinout is:

| Pump VR wire | Function | Proposed connection |
|---|---|---|
| Yellow | 0–5 V command | **Block 3 pin 3** (`GP8403 ch 0`; labeled `DA-2` on KinCony's diagram) |
| Black | Signal ground | **Block 3 pin 1** (`DAC GND`) |
| Red | 5 V reference output | Leave disconnected and individually insulated |

Do not assume colors are definitive. Do not connect the pump's 5 V reference output to the DAC output or to an external supply. Disconnect the original potentiometer from the command circuit before using the DAC. Prefer a mating connector rather than cutting the original harness.

The proposed direct connection requires both supplies to support a common DC signal reference and the pump input to accept an externally driven 0–5 V signal. Confirm the pump controller tolerates the DAC connection when its power is switched off (avoid backfeeding an unpowered controller). If uncertain, defer the DAC connection until the manufacturer confirms this or an appropriate isolation/disconnection method is implemented.

Keep the DAC at zero while the pump is unpowered. Never join the two adapters' positive outputs. Do not connect the DAC to motor phase wires.

---

## Step 10 — Implement local safety interlocks

The commissioning firmware from Step 3 has unrestricted relay and DAC controls. Replace those sections before operating the pump from the KinCony.

Desired logic:

```text
Start requested
  ├─ Critical float contact known and closed?
  ├─ Leak detector contact known and closed?
  ├─ Speed command greater than zero?
  └─ All yes: enable pump; otherwise leave it off

Critical float opens OR leak contact opens OR speed set to zero
  └─ Set DAC to zero and open relay

Fault clears
  └─ Remain off until a new explicit start request
```

The low-warning float does not stop the pump. This stage does not include automatic scheduling.

### 10A. Replace the entire `switch:` section

```yaml
switch:
  - platform: gpio
    id: pump_relay
    internal: true
    restore_mode: ALWAYS_OFF
    pin:
      pcf8574: relay_hub
      number: 0
      mode: OUTPUT
      inverted: true

  - platform: template
    name: "Circulation Pump"
    id: circulation_pump
    lambda: |-
      return id(pump_relay).state;
    turn_on_action:
      - if:
          condition:
            lambda: |-
              return id(critical_float).has_state() &&
                     id(leak_contact).has_state() &&
                     id(critical_float).state &&
                     id(leak_contact).state &&
                     id(pump_speed).state > 0;
          then:
            - switch.turn_on: pump_relay
            - output.set_level:
                id: pump_speed_output
                level: !lambda |-
                  return id(pump_speed).state / 100.0;
          else:
            - logger.log: "Pump start blocked"
    turn_off_action:
      - output.set_level:
          id: pump_speed_output
          level: 0%
      - switch.turn_off: pump_relay
```

The raw physical relay becomes internal, so ordinary Home Assistant controls cannot bypass the template switch.

### 10B. Add this automation to both critical float and leak-contact binary sensors

Indent it within each of the two sensor definitions, at the same level as `pin:`. Do not add it to the low-warning float.

```yaml
    on_release:
      then:
        - switch.turn_off: circulation_pump
```

### 10C. Replace the pump speed number's `set_action:` section

```yaml
    set_action:
      - if:
          condition:
            lambda: 'return x <= 0;'
          then:
            - switch.turn_off: circulation_pump
          else:
            - if:
                condition:
                  switch.is_on: pump_relay
                then:
                  - output.set_level:
                      id: pump_speed_output
                      level: !lambda 'return x / 100.0;'
```

The live compiled and bench-tested firmware in [esphome/hydroponic-tower.yaml](./esphome/hydroponic-tower.yaml) implements these interlocks plus `on_boot` DAC zeroing, `°F` temperature conversion, alert sensors, and `System Status`. Re-test for unexpected DAC output or relay activation at boot/reset once the pump adapter is wired (including when the pump adapter is energized and the controller is not). If the DAC does not reliably go to zero or there is evidence of backfeeding, resolve that before connecting the pump. The firmware does not implement a persistent fault latch; it leaves the pump off until a new start request while the contacts are safe.

### 10D. Safety acceptance tests

Keep the pump disconnected. Use a voltmeter on the switched pump supply or an appropriate test load to verify each condition. Once all tests pass and the analog interface is verified, connect the submerged pump and repeat under supervised operation.

| Pass | Test | Expected result |
|---|---|---|
| [x] | Both safety contacts closed; speed > 0 | Start permitted |
| [x] | Critical float open | Start blocked |
| [x] | Leak detector wet | Start blocked |
| [x] | Critical float opens during operation | Relay opens; DAC zero |
| [x] | Leak during operation | Relay opens; DAC zero |
| [x] | Critical float wire disconnected | Relay opens |
| [x] | Leak relay signal wire disconnected | Relay opens |
| [x] | Fault clears | No automatic restart |
| [ ] | Wi-Fi disconnected | Local interlocks still work |
| [ ] | KinCony power disconnected | Relay opens; no backfeed *(re-verify once pump adapter is wired)* |
| [x] | KinCony power restored | Pump remains off *(silent cold boot; no relay click)* |
| [x] | Controller reset | No unexpected pump activation |
| [x] | Speed command set to zero | Relay opens |
| [x] | Detector power lost or floor probe disconnected | Record limitation; may not trigger alarm |

---

## Step 11 — Permanent mounting and plumbing

### 11A. Electronics enclosure

An approximately 250 × 200 × 100 mm IP65/IP66 enclosure is a starting point; verify internal clearance with the actual components. A previously reported board size was 148 × 106 mm.

1. Mount the KinCony (`148 × 106 mm`) and Tokatuker leak detector module on a DIN rail (both have built-in DIN-rail clips) or appropriately sized standoffs on the removable mounting plate.
2. Mount the external pump controller in a dry, protected position with sufficient space and ventilation as required.
3. Keep fuses, WAGO connectors, terminal screws and USB access accessible.
4. Install cable glands sized to the actual cable diameters, preferably on the bottom.
5. Label all cables and provide strain relief and drip loops.
6. Keep power wiring away from sensitive signal wiring where practical.
7. Keep the antenna unobstructed. Keep the enclosure above the maximum reservoir water level, away from splashes and condensation.
8. Keep both mains adapters outside the enclosure and away from water.

For stranded wires in compatible screw terminals, strip to the terminal/ferrule manufacturer's specified length, crimp a correctly sized ferrule with the dedicated tool, insert fully, tighten and gently pull-test. For WAGO 221 connectors, use bare stranded wire in accordance with the exact model's conductor range and strip length. Do not tin stranded ends for screw terminals.

### 11B. Reservoir layout

Consider printing adjustable, removable PETG mounts for the floats and temperature probe rather than drilling the bucket below the waterline. The float stems and switches must remain clear of roots and moving water.

```text
           Tower feed tubing
                  ↑
   ┌────────────────────────────┐
   │                            │
   │ ~ Normal water level ~~~~~ │
   │                            │
   │ ─ Low warning float ────── │
   │        Temperature probe   │
   │ ─ Critical low float ───── │
   │                            │
   │   [ Submersible pump ]     │
   └────────────────────────────┘
         [Floor leak probe]  ← outside reservoir
```

- Low float: enough remaining water to allow time to replenish.
- Critical float: above the minimum safe pump submersion level, including the water temporarily held in the tower during circulation.
- Temperature probe: submerged at operating levels, away from direct discharge; keep the cable-to-metal seal above water if the installation allows.
- Pump: stable position, cleanable intake, unobstructed by roots or sediment.
- Leak probe: outside bucket, where escaping water will actually collect.
- Tubing: correct outlet diameter, securely fitted and supported, with no kinks.

Determine the float heights while water is circulating and verify that shutdown occurs before the pump draws air. Avoid intentionally exposing a running pump during testing.

---

## Step 12 — Commission the full tower

Start with plain tap water, before nutrients or plants.

### 12A. Establish operating speed

1. Fill reservoir to the normal level.
2. Confirm both floats and leak detector show safe conditions.
3. Start the pump at a verified suitable speed (up to 100% if the plumbing and dispenser can handle that flow).
4. Reduce the speed in increments while observing water distribution.
5. Find the lowest speed that reliably supplies the entire tower.
6. Test whether the pump can start reliably at that command, not merely continue running after a higher-speed start.

The DAC percentage describes voltage command, not necessarily a linear percentage of motor speed or flow.

| Command | DAC voltage | Flow (L/min) | Current (A) | Reliable start? |
|---:|---:|---:|---:|---|
| 20% | 1.0 V | | | |
| 30% | 1.5 V | | | |
| 40% | 2.0 V | | | |
| 50% | 2.5 V | | | |
| 60% | 3.0 V | | | |
| 70% | 3.5 V | | | |
| 80% | 4.0 V | | | |
| 90% | 4.5 V | | | |
| 100% | 5.0 V | | | |

Skip any low settings that cause unreliable starting or inadequate flow.

### 12B. Measure flow

With the full dispenser installed, collect discharge into a measuring container for a known number of seconds (without allowing the reservoir to run low).

```text
Flow (L/min) = collected volume (mL) × 0.06 / elapsed seconds
Flow (L/h)   = collected volume (mL) × 3.6 / elapsed seconds
```

Example: 1,000 mL collected in 20 seconds = 3.0 L/min = 180 L/h.

Measure at normal and minimum permitted reservoir levels.

### 12C. Endurance and fault tests

| Pass | Test | Target |
|---|---|---|
| [ ] | Continuous operation, supervised | 15 minutes |
| [ ] | Continuous operation and leak inspection | 1 hour |
| [ ] | Repeated starts/stops | 10 cycles |
| [ ] | Critical-water shutdown | 3 repetitions |
| [ ] | Leak shutdown | 3 repetitions |
| [ ] | Wi-Fi outage | 15 minutes |
| [ ] | Extended water-only trial after initial checks | 24 hours, with appropriate monitoring |

Inspect tubing, water distribution, pump noise, temperature, electrical connections and reservoir level. Do not leave the system unattended until its fault behavior has been established; the inexpensive leak detector and software interlocks have known limitations.

---

## Consolidated wiring reference

| Source | Destination |
|---|---|
| Controller adapter + | F1 (2 A MINI) → WAGO → KinCony 12V |
| Controller adapter − | WAGO → KinCony GND |
| Fused controller +12 V (downstream of F1) | Leak detector POWER+ |
| Controller adapter GND | Leak detector POWER− |
| Pump adapter + | F2 → Relay `K1` COM (middle orange screw, coin-cell end) |
| Relay `K1` NO (outer coin-cell corner screw) | Pump controller +12 V |
| Pump adapter − | Pump controller GND |
| Low float wire 1 | Block 2 pin 7 (`DI-1`) |
| Low float wire 2 | `Input GND` WAGO → Block 2 pin 1 (`GND`) |
| Critical float wire 1 | Block 2 pin 6 (`DI-2`) |
| Critical float wire 2 | `Input GND` WAGO → Block 2 pin 1 (`GND`) |
| Leak detector COM | `Input GND` WAGO → Block 2 pin 1 (`GND`) |
| Leak detector NC | Block 2 pin 5 (`DI-3`) |
| Leak probe wires | Detector T1/T2 |
| DS18B20 VDD (Red) | Block 3 pin 7 (`3.3V`, measured 3.31 V) |
| DS18B20 data (Yellow/White) | Block 3 pin 6 (`IO-1`, GPIO15) |
| DS18B20 ground (Black) | Block 3 pin 4 (`GND`) |
| Pump VR yellow (verify) | Block 3 pin 3 (`GP8403 ch 0`, 0–5 V), after interface verification |
| Pump VR black (verify) | Block 3 pin 1 (`DAC GND`), after interface verification |
| Pump VR red (verify) | Insulated and disconnected |

## Intended final system behavior

| Event | Desired response |
|---|---|
| Normal operation | Local irrigation cycle (future firmware step after hydraulic commissioning) |
| Low water | Warning (web UI + HA persistent notification after 15 s; pump continues) |
| Critical water | Immediate local pump shutdown; HA notification + critical phone push + email (5 s) |
| Leak | Immediate local pump shutdown (no auto-restart); HA notification + critical phone push + email |
| Critical float disconnected | Immediate local pump shutdown |
| Wi-Fi / Home Assistant unavailable | Local logic continues; HA alerts if controller offline > 2 min |
| Controller power failure | Relay opens |
| Controller power restored | Safe initialization (`K1` open, DAC 0 V); manual start during commissioning |
| Temperature out of 59–80 °F or probe failure | Warning (web UI + HA persistent notification); irrigation remains available |

## Outstanding checks and next steps

- [ ] Verify actual adapter ratings and isolation *(controller adapter: 12.2 V / 2 A verified; pump adapter pending)*.
- [x] Verify relay DC rating (`JQC-3FF-12VDC-1ZS(551)`: 28–30 V DC / 210 W max; re-check inrush once pump arrives).
- [x] Verify DS18B20 wire functions and W1 supply (`3.31 V`, address `0x61000000c7b98928`).
- [ ] Verify received VR pinout, 0–5 V command range and unpowered-input behavior.
- [ ] Confirm actual startup current and final fuse ratings (`F2`).
- [ ] Establish minimum operating and starting speed under tower load.
- [x] Validate and test ESPHome firmware on the actual board *(Step 10 interlocks + alerts live via OTA)*.
- [x] Configure Home Assistant alerts and dashboard *(live in [homeassistant/](./homeassistant/README.md); end-to-end physical wet-probe → HA Active Alerts + phone push + SMTP email verified)*.
- [ ] Configure autonomous local irrigation timing and remove/restrict `web_server` after hydraulic commissioning is complete.

## Reference links

- [KinCony KC868-A6v3 manufacturer documentation](https://www.kincony.com/esp32-s3-6-channel-relay-module.html)
- [KinCony A6v3 ESPHome device configuration](https://devices.esphome.io/devices/kincony-kc868-a6v3/)
- [ESPHome getting started](https://esphome.io/install/getting-started/)
- [ZKSJ DC26A pump listing](https://www.wavemakerpump.com/products/zksj-dc26a-mini-brushless-pump-500l-h-4m-head-pwm-vr-speed-control)
- [Tokatuker detector documentation](https://manuals.plus/asin/B08WWXK2P7)

These links were identified during prior planning. They have not been re-verified for this Markdown conversion.
