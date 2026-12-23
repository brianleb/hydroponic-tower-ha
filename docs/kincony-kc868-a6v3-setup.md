# KinCony KC868-A6v3 Bench Setup Guide

Reproducible Phase 1 bring-up instructions for the **KinCony KC868-A6v3** (`KC868-A6-V3.0`) controller with ESPHome, based on verified bench checks. See also [Phase 1 assembly guide](../hydroponic-tower-phase-1-assembly.md), [tower reference](../HYDROPONICS-REFERENCE.md), and [project roadmap](../hydroponic-tower-project-roadmap.md).

Keep Wi-Fi credentials, API keys, OTA passwords, and local network details in `esphome/secrets.yaml` (gitignored), never in tracked files.

## Reference Diagrams

- [Terminal pinout](./kincony-kc868-a6v3/kc868-a6v3-pinout.jpg)
- [GPIO and I²C block diagram](./kincony-kc868-a6v3/kc868-a6v3-block-diagram.jpg)
- [Example wiring diagram](./kincony-kc868-a6v3/kc868-a6v3-wiring.jpg)

## 1. Verified Hardware & Terminal Map

Hold the board upright so `KC868-A6-V3.0 / Designed By KINCONY` reads right-side up: green blocks along the **top**, orange relay strip along the **bottom**, DB9 at **top-left**, and USB-C + 12 V power at **bottom-right**.

### Onboard relays & diagram corrections

- **Installed relays:** Hongfa `JQC-3FF-12VDC-1ZS(551)` (12 V DC coil, Form C SPDT, sealed). The housing prints AC UL ratings (`10A 277VAC`, `12A 125VAC`); the Hongfa JQC-3FF datasheet rates contacts up to **28–30 V DC (7–10 A resistive, 210 W max)**.
- **Relay numbering correction:** The PCB silkscreen numbers relays `K1` (left, coin-cell end) → `K6` (right, USB-C / power-LED end), whereas KinCony's pinout graphic reverses `Relay 6` → `Relay 1` at the bottom. **PCF8574 `0x24` channel 0 (`pump_relay`) is physically `K1`** (coin-cell end, farthest from the red power LED).
- **Verified `K1` terminals (isolated dry contacts, left → right):**
  - Outer screw (coin-cell edge): **`NO`** (closed only when ON)
  - Middle screw: **`COM`** (isolated common — not connected to board GND)
  - Inner screw (toward `K2` / red power LED): **`NC`** (closed when OFF — unused)
- **DAC numbering correction:** On Block 3, **GP8403 `channel: 0` outputs on pin 3** (labeled `DA-2` on KinCony's graphic), and `channel: 1` is on pin 2. All Block 2 and Block 3 signal channels run **right-to-left**.

### Top edge — 4 green pluggable terminal blocks (left → right, right of DB9)

| Block | Pins | Verified pin order (left → right) | Phase 1 assignments |
|---|---:|---|---|
| Block 1 (RS485) | 2 | `A \| B` | Unused |
| Block 2 (Digital Inputs) | 7 | `GND \| DI-6 \| DI-5 \| DI-4 \| DI-3 \| DI-2 \| DI-1` | Low float: `DI-1` (7) + `GND` (1); Critical float: `DI-2` (6) + `GND` (1); Leak NC/COM: `DI-3` (5) + `GND` (1) |
| Block 3 (DAC + 1-Wire) | 7 | `GND \| ch1 \| ch0 \| GND \| IO-2 \| IO-1 \| 3.3V` | Pump DAC: **pin 3 (`ch0`)** + **pin 1 (`GND`)**; DS18B20: `GND` (4), `IO-1`/GPIO15 (6), `3.3V` (7) |
| Block 4 (Analog Inputs) | 5 | `GND \| A1 (0–5V) \| A2 (0–5V) \| A3 (4–20mA) \| A4 (4–20mA)` | Unused |

- 1-Wire channels (`IO-1` = GPIO15, `IO-2` = GPIO16) have onboard pull-up resistors and a `3.3V` supply rail (measured 3.31 V).

### Bottom-right — Power, USB-C, and buttons

- **2-pin green power block:** `GND (−)` on the left (next to USB-C), `12V (+)` on the right (outer corner).
- **USB-C:** ESP32-S3 native **USB-Serial/JTAG** (`VID_303A&PID_1001`); no CH340/CP2102 driver needed. Keeping 12 V connected while plugged into USB-C is supported.
- **Buttons (left of USB-C):** upper `S1` = **Reset**, lower `S2` = **Download / BOOT (GPIO0)**.

## 2. Power Supply Verification & First Power-On

1. **Verify the 12 V adapter:** Check label (12 V DC, 2 A) and measure DC output (~12.2 V DC unloaded) and polarity in **DC Volts (`V⎓`)** mode on a GFCI outlet. Unplug afterward.
2. **Fuse `F1`:** Use a **2 A MINI fuse** (or **1 A** if available; do not exceed 2 A on a 2 A supply). Combined KinCony + relays + leak detector draw is under 0.5 A; the adapter's internal overcurrent limiting supplements the blade fuse on hard shorts.
3. **Wire off-board:** Pull off the 2-pin green plug; connect `Adapter +12 V` → WAGO 221 → `F1` → `12V` (right/outer pin) and `Adapter GND` → `GND` (left/inner pin). Check for stray strands, tug-test, reinsert, and power on.
4. **Expected startup:** Solid red power LED near USB-C, quiet and cool board, OLED dark until driven. *(Factory KCS firmware may briefly click relays on power-up; ESPHome cold-boots silently with `K1` open.)*

## 3. ESPHome Local CLI Setup & Flashing

Firmware is tracked in [`esphome/hydroponic-tower.yaml`](../esphome/hydroponic-tower.yaml) and built locally with `uv` + ESPHome CLI (`esp-idf` framework).

What [`esphome/hydroponic-tower.yaml`](../esphome/hydroponic-tower.yaml) currently includes (Step 10 interlocked + alerts):

- **Local safety interlocks:** Raw relay `K1` (`pump_relay`) is `internal: true` (`ALWAYS_OFF`). Template switch `Circulation Pump` only starts when `critical_float` and `leak_contact` are known and `ON` and `pump_speed > 0`. Opening either safety contact, disconnecting a wire, or setting speed to `0%` immediately sets DAC to `0 V` and opens `K1`, with no auto-restart when faults clear. `on_boot` forces DAC `0 V` and `K1` off on every boot/soft reset.
- **Alert & status entities (web UI + HA):** Exposes `Reservoir Temperature` directly in `°F`, `Low Water` (`problem`), `Critical Low Water` (`problem`), `Leak Detected` (`moisture`), `Water Temperature Alert` (`problem` for `< 59 °F`, `> 80 °F`, or `NaN` with `15s` startup delay), `Controller Status` (`connectivity`), and `System Status` (`OK` / `WARNING: ...` / `CRITICAL: ...`). Raw contact sensors are marked `entity_category: diagnostic`. Explicit `WARN`/`INFO` `logger.log` actions emit live state changes to the web log pane (ESPHome logs binary/text state changes at `VERBOSE` by default).
- **Local web access (`web_server: port: 80`):** Browser UI at `http://hydroponic-tower.local` (plus `Restart Controller` button) for bench testing without needing Home Assistant *(remove or restrict after commissioning)*.
- **Connectivity & hardware:** Encrypted Home Assistant API (`reboot_timeout: 0s`), wireless ESPHome OTA, Wi-Fi (`power_save_mode: none` for stable SSE logs and ~8 s OTA, `reboot_timeout: 0s`) with fallback AP, native `USB_SERIAL_JTAG` logging, I²C (`GPIO12`/`GPIO11`), PCF8574 hubs (`0x24`/`0x22`), GP8403 DAC (`0x58`, `5V` cap, `channel: 0`), and 1-Wire DS18B20 on `GPIO15`.

### Environment, secrets, and flashing

```powershell
uv venv --python 3.12 .venv
uv pip install --python .venv\Scripts\python.exe esphome
```

Copy [`esphome/secrets.example.yaml`](../esphome/secrets.example.yaml) to `esphome/secrets.yaml` (gitignored), fill in **2.4 GHz** Wi-Fi credentials, and set random values for `api_encryption_key` (32-byte base64), `ota_password`, and `fallback_ap_password`.

```powershell
# Validate YAML
.venv\Scripts\esphome.exe config esphome\hydroponic-tower.yaml

# First flash over USB-C (find VID_303A&PID_1001 port; hold S2 + tap S1 if needed)
Get-CimInstance Win32_PnPEntity | Where-Object { $_.Name -match '\(COM\d+\)' } | Select-Object Name, DeviceID
.venv\Scripts\esphome.exe run --device COM4 --no-logs esphome\hydroponic-tower.yaml

# Subsequent wireless OTA updates and logs (USB-C no longer needed;
# if mDNS times out on Windows, pass --device <controller-ip> instead)
.venv\Scripts\esphome.exe run --device hydroponic-tower.local --no-logs esphome\hydroponic-tower.yaml
.venv\Scripts\esphome.exe logs --device hydroponic-tower.local esphome\hydroponic-tower.yaml
```

Verified I²C scan detects `0x22` (inputs), `0x24` (relays), `0x58` (GP8403 DAC in `5V` mode), plus onboard `0x3C` (OLED), `0x50` (EEPROM), and `0x68` (DS3231 RTC).

## 4. Float Switches (Verified)

1. **Fail-safe orientation:** Test disconnected leads in continuity mode (`)))`). Delivered vertical floats closed when hanging down; pop the bottom C-clip, flip each float cylinder **180°**, reinstall the clip, and confirm **UP (floating) = closed/beep** and **DOWN (low) = open/silent**.
2. **Block 2 wiring (12 V off):** Combine both return wires into a 5-port WAGO `221-415` (`Input GND` bus, leaving open ports for the leak detector) with a short jumper to Block 2 pin 1 (`GND`). Connect **LOW** → pin 7 (`DI-1`) and **CRITICAL** → pin 6 (`DI-2`).
3. **Verified state:** Both `Low Float Contact` and `Critical Float Contact` report **`ON`** when UP and **`OFF`** when DOWN.

## 5. DS18B20 Temperature Probe (Verified)

1. Confirm `~3.3 V` across Block 3 pin 7 (`3.3V`) and pin 4 (`GND`) before wiring (measured `3.31 V`).
2. **Block 3 wiring (12 V off):** Red (`VDD`) → pin 7 (`3.3V`), Yellow/White (`Data`) → pin 6 (`IO-1`, GPIO15), Black (`GND`) → pin 4 (`GND`); leave pin 5 empty. No external pull-up needed.
3. **Verified probe:** Discovered at 1-Wire ROM address **`0x61000000c7b98928`** (12-bit); firmware converts readings to `°F` (`59–80 °F` alert range), reads ambient accurately, and rises smoothly when warmed by hand.

## 6. Leak Detector — Tokatuker 9–15 V Module (Verified)

1. **Shared 12 V power (AC unplugged):** Split downstream of fuse `F1` via a 3-port WAGO 221 to both KinCony `12V` and detector top `+`; split adapter `GND` via a 3-port WAGO 221 to both KinCony `GND` and detector top `−`.
2. **Probe & dry-contact signal:** Connect the white floor probe to top `T1`/`T2` (no polarity). Connect bottom **`COM`** (left screw) → existing `Input GND` WAGO (Block 2 pin 1) and bottom **`NC`** (right screw) → Block 2 pin 5 (`DI-3`); leave middle **`NO`** empty.
3. **Verified behavior:** Dry probe = `ON`; wet paper towel trips buzzer, red LED, relay click, and `Leak Detector Contact` → `OFF`; pulling `COM` out of the WAGO also drops to `OFF`. *(Limitation: losing detector 12 V power leaves `COM–NC` closed.)*

## 7. DAC Verification & Step 10 Interlocks (Verified, Pump Disconnected)

1. **DAC linearity (Block 3 pin 3 vs. pin 1 `GND`):** Confirmed `0% = 0.0 V`, `20% = 1.0 V`, `50% = 2.5 V`, `100% = 5.0 V` (capped cleanly at 5 V).
2. **Safety acceptance checks passed:**
   - Starts blocked at `0%` speed, Critical float DOWN, or leak wet; standby DAC stays `0.0 V` while pump is off.
   - Permitted start closes `K1` and drives proportional 0–5 V on pin 3; Low float DOWN does not block pump; setting `0%` stops pump and zeroes DAC.
   - Live Critical float drop, wet leak probe, or disconnected signal wire immediately opens `K1` and zeroes DAC, with no auto-restart when cleared.
   - Soft restart (`Restart Controller`) and cold 12 V power cycle both leave `K1` silently open (zero boot click) and DAC at `0.0 V`.

## 8. Home Assistant Integration (Live)

Home Assistant is paired via the encrypted ESPHome API, with alert routing and a built-in Sections dashboard tracked in [`homeassistant/`](../homeassistant/README.md):

- **Alerts ([`automations.yaml`](../homeassistant/automations.yaml)):** Warnings (`Low Water`, `Water Temperature Alert`) create HA persistent notifications; critical alerts (`Leak Detected`, `Critical Low Water`, `Controller Offline`) also trigger high-priority mobile push (`notify.phone_alerts`) and SMTP email (`notify.send_message` → `notify.email_alerts`, HA UI SMTP integration). Notifications auto-dismiss after recovery.
- **Dashboard ([`dashboard.yaml`](../homeassistant/dashboard.yaml)):** Sections + Tile view (`Hydroponic Tower`) with conditional Active Alerts, status tiles, pump controls, 24 h temperature history (stored by HA Recorder), and raw contact diagnostics.

**Pending pump delivery:** Steps 7, 8, 9B, 11, and 12 in [hydroponic-tower-phase-1-assembly.md](../hydroponic-tower-phase-1-assembly.md) (standalone pump bucket test, `K1` + `F2` power wiring, VR harness pinout/backfeed check, enclosure & bucket mounts, and full hydraulic commissioning).
