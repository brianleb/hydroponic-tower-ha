# KinCony KC868-A6v3 Bench Setup Guide

Reproducible Phase 1 bring-up instructions for the **KinCony KC868-A6v3** (`KC868-A6-V3.0`) controller with ESPHome, based on verified hardware checks. See also [Phase 1 assembly guide](../hydroponic-tower-phase-1-assembly.md), [tower reference](../HYDROPONICS-REFERENCE.md), and [project roadmap](../hydroponic-tower-project-roadmap.md).

Keep Wi-Fi credentials, API keys, OTA passwords, and local network details in `esphome/secrets.yaml` (gitignored), never in tracked files.

## Reference Diagrams

- [Terminal pinout](./kincony-kc868-a6v3/kc868-a6v3-pinout.jpg)
- [GPIO and I²C block diagram](./kincony-kc868-a6v3/kc868-a6v3-block-diagram.jpg)
- [Example wiring diagram](./kincony-kc868-a6v3/kc868-a6v3-wiring.jpg)

## 1. Verified Hardware & Terminal Map

Hold the board upright so `KC868-A6-V3.0 / Designed By KINCONY` reads right-side up: green blocks along the **top**, orange relay strip along the **bottom**, DB9 at **top-left**, and USB-C + 12 V power at **bottom-right**.

### Onboard relays & diagram correction

- **Installed relays:** Hongfa `JQC-3FF-12VDC-1ZS(551)` (12 V DC coil, Form C SPDT, sealed). The case prints AC UL ratings (`10A 277VAC`, `12A 125VAC`); the Hongfa JQC-3FF datasheet rates contacts up to **28–30 V DC (7–10 A resistive, 210 W max)**.
- **Relay numbering correction:** The PCB silkscreen numbers relays `K1` (left, coin-cell end) → `K6` (right, USB-C / power-LED end), whereas KinCony's pinout graphic reverses `Relay 6` → `Relay 1` at the bottom. **PCF8574 `0x24` channel 0 (`Pump Power`) is physically `K1`** (the leftmost relay at the coin-cell end, farthest from the red power LED).
- **Verified `K1` terminals (isolated dry contacts, left → right):**
  - Leftmost / outer screw (coin-cell edge): **`NO`** (closed only when ON)
  - Middle screw: **`COM`** (isolated common — not connected to board GND)
  - Inner screw (toward `K2` / red power LED): **`NC`** (closed when OFF — unused)

### Top edge — 4 green pluggable terminal blocks (left → right, right of DB9)

| Block | Pins | Pin order (left → right) | Phase 1 assignments |
|---|---:|---|---|
| Block 1 (RS485) | 2 | `A \| B` | Unused |
| Block 2 (Digital Inputs) | 7 | `GND \| DI-6 \| DI-5 \| DI-4 \| DI-3 \| DI-2 \| DI-1` | Low float: `DI-1` (7) + `GND` (1); Critical float: `DI-2` (6) + `GND` (1); Leak NC/COM: `DI-3` (5) + `GND` (1) |
| Block 3 (DAC + 1-Wire) | 7 | `GND \| DA-1 \| DA-2 \| GND \| IO-2 \| IO-1 \| 3.3V` | Pump DAC: `DA-1` (2) + `GND` (1); DS18B20: `GND` (4), `IO-1`/GPIO15 (6), `3.3V` (7) |
| Block 4 (Analog Inputs) | 5 | `GND \| A1 (0–5V) \| A2 (0–5V) \| A3 (4–20mA) \| A4 (4–20mA)` | Unused |

- Digital inputs on Block 2 count **right-to-left** (`DI-1` is the rightmost pin; `GND` is leftmost).
- 1-Wire channels (`IO-1` = GPIO15, `IO-2` = GPIO16) have onboard pull-up resistors and a `3.3V` supply pin.

### Bottom-right — Power, USB-C, and buttons

- **2-pin green power block:** `GND (−)` on the left (next to USB-C), `12V (+)` on the right (outer corner).
- **USB-C:** ESP32-S3 native **USB-Serial/JTAG** (`VID_303A&PID_1001`); no CH340/CP2102 driver is needed. Keeping 12 V connected while plugged into USB-C is supported.
- **Buttons (left of USB-C):** upper `S1` = **Reset**, lower `S2` = **Download / BOOT (GPIO0)**.

## 2. Power Supply Verification & First Power-On

Keep the pump and all sensors disconnected.

1. **Inspect & measure the 12 V adapter:**
   - Check the label (e.g., 12 V DC, 2 A).
   - Plug into a GFCI-protected outlet and measure the DC leads in **DC Volts (`V⎓`)** mode (~12.0–12.4 V DC unloaded).
   - Verify polarity: when the meter reads positive (`+12 V`), the red-probe lead is `+12 V` and the black-probe lead is `GND (−)`. Unplug afterward.
2. **Select fuse `F1`:**
   - Use a **2 A MINI fuse** (or **1 A** if available; do not exceed 2 A on a 2 A supply).
   - The KinCony, relays, and leak detector draw well under 0.5 A combined. Because a 2 A blade fuse requires ~3–4 A to blow quickly, the 2 A adapter's own overcurrent limiting provides additional short-circuit protection.
3. **Wire power off-board:**
   - Pull the 2-pin green power plug off the KinCony.
   - Connect `Adapter +12 V` → WAGO 221 → `F1` fuse holder → `12V` (right/outer pin).
   - Connect `Adapter GND` → `GND` (left/inner pin, closest to USB-C).
   - Check for stray strands, tighten screws, tug-test wires, and plug the terminal back in.
4. **Power on & inspect:**
   - Expected behavior: solid red power LED near USB-C, quiet and cool board, OLED dark until firmware drives it.
   - A single brief relay click may occur at cold power-on; re-verify cold-boot behavior on `K1` during Step 10 safety testing before connecting any pump.

## 3. ESPHome Local CLI Setup & Flashing

This project keeps custom commissioning firmware tracked in [`esphome/hydroponic-tower.yaml`](../esphome/hydroponic-tower.yaml) and builds locally using `uv` + ESPHome CLI (`esp-idf` framework). **Keep the pump disconnected** during commissioning; Step 3 firmware does not include safety interlocks.

What [`esphome/hydroponic-tower.yaml`](../esphome/hydroponic-tower.yaml) includes:

- **Local web access (`web_server: port: 80`):** browser dashboard at `http://hydroponic-tower.local` (or device IP) to toggle `Pump Power`, watch float/leak/temp sensors, and test DAC speed without needing Home Assistant first *(remove or restrict once commissioning is complete)*.
- **Connectivity & recovery:** encrypted Home Assistant API (`reboot_timeout: 0s`), wireless ESPHome OTA updates, Wi-Fi (`reboot_timeout: 0s`) with fallback AP and captive portal, and native `USB_SERIAL_JTAG` serial logging.
- **Hardware mapping:** I²C (`GPIO12`/`GPIO11`) with bus scan, PCF8574 hubs (`0x24` relays / `0x22` inputs), GP8403 DAC (`0x58`, `5V` range) with 0–100% `Pump Speed Command`, `Pump Power` on `K1` (`ALWAYS_OFF` on boot), `Low Float Contact` / `Critical Float Contact` / `Leak Detector Contact`, and 1-Wire `Reservoir Temperature` on `GPIO15`.

### Prepare environment and secrets

```powershell
uv venv --python 3.12 .venv
uv pip install --python .venv\Scripts\python.exe esphome
```

Copy [`esphome/secrets.example.yaml`](../esphome/secrets.example.yaml) to `esphome/secrets.yaml` (gitignored), fill in your **2.4 GHz** Wi-Fi SSID and password, and set strong random values for `api_encryption_key` (32-byte base64), `ota_password`, and `fallback_ap_password`.

Validate the configuration before flashing:

```powershell
.venv\Scripts\esphome.exe config esphome\hydroponic-tower.yaml
```

### Flash over USB-C and verify

1. Connect a USB-C data cable from the PC to the KinCony (12 V power remains connected).
2. Identify the ESP32-S3 serial port (`VID_303A&PID_1001`, e.g., `COM4`):

```powershell
Get-CimInstance Win32_PnPEntity | Where-Object { $_.Name -match '\(COM\d+\)' } | Select-Object Name, DeviceID
```

3. Compile and flash (replace `COM4` with your detected port; if auto-bootloader fails, hold `S2`, tap `S1`, and release `S2`):

```powershell
.venv\Scripts\esphome.exe run --device COM4 --no-logs esphome\hydroponic-tower.yaml
```

4. Check the live startup dump over Wi-Fi (USB-C is no longer required for future logs or OTA flashes):

```powershell
.venv\Scripts\esphome.exe logs --device hydroponic-tower.local esphome\hydroponic-tower.yaml
```

5. Confirm the I²C scan (`GPIO12` SDA / `GPIO11` SCL) finds:
   - `0x22` — Digital Input PCF8574
   - `0x24` — Relay Output PCF8574
   - `0x58` — GP8403 DAC (confirmed in **`5V`** mode)
   - *(Onboard extras also detected: `0x3C` SSD1306 OLED, `0x50` EEPROM, `0x68` DS3231 RTC)*
6. Open `http://hydroponic-tower.local` (or the device's LAN IP) in a browser:
   - Toggle **Pump Power** ON/OFF and confirm **`K1`** (coin-cell end) clicks.
   - With nothing wired to the orange terminals, use a multimeter in **continuity mode** (`)))` buzzer icon) across `K1`'s middle screw (`COM`) and outer-edge screw (`NO`): confirm silent/`OL` when OFF and continuous beep when ON.
   - Leave **Pump Power** turned **OFF**.

## 4. Float Switches (Bench Check Complete; Wiring Pending)

### 4A. Test and orient for fail-safe operation (completed)

1. With each float switch disconnected, attach multimeter probes in **continuity mode** (`)))`) to its two leads.
2. When mounted vertically with wires exiting upward, the switch must be **closed (beep) when UP (floating in sufficient water)** and **open (silent) when DOWN (low water)** so a broken wire triggers low-water shutdown.
3. If the float beeps when DOWN instead of UP:
   - Carefully pry off the bottom C-clip / retaining ring (cup a hand over it so it does not fly off).
   - Slide the float cylinder off, flip it **180° upside down**, slide it back on, and reinstall the C-clip.
   - Re-verify in continuity mode: **UP = beep**, **DOWN = silent**.
4. Label one switch **LOW** and the other **CRITICAL**.

### 4B. Wire and verify in ESPHome (next step)

1. **Unplug 12 V power** from the KinCony.
2. Pull off **Block 2** (7-pin green block beside the 2-pin RS485 block):
   - **LOW float:** one wire → **`DI-1`** (pin 7, rightmost) | other wire → **`GND`** (pin 1, leftmost)
   - **CRITICAL float:** one wire → **`DI-2`** (pin 6) | other wire → **`GND`** (pin 1, leftmost — combine both `GND` leads with a WAGO 221 + short jumper)
3. Reinsert Block 2, restore 12 V power, and open `http://hydroponic-tower.local`.
4. Move each float and confirm both `Low Float Contact` and `Critical Float Contact` report **ON** when floating (UP) and **OFF** when hanging (DOWN).
