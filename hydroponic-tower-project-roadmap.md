# Hydroponic Tower — Project Roadmap

## Purpose and scope

Expand the hydroponic tower from reliable autonomous irrigation to an instrumented, optionally self-managing cultivation system. Each phase should provide useful functionality independently. Only the KinCony KC868-A6v3 controller and ZKSJ DC26A-1240VR circulation pump are finalized hardware selections; subsequent additions are proposals, not purchase commitments.

The KinCony runs ESPHome for local control and safety interlocks. Home Assistant (HA) provides supervisory controls, dashboards, historical data and notifications. Essential irrigation and safety functions should not depend on HA or network availability.

## Roadmap at a glance

| Phase | Focus | Complexity | Estimated additional cost |
|---|---|---|---:|
| 1 | Core irrigation and safety | Baseline | See Phase 1 assembly guide |
| 2 | Environmental monitoring and lighting | Low | $48–145 |
| 3 | Hydraulic and reservoir monitoring | Moderate | $25–80 |
| 4 | Nutrient chemistry monitoring | Moderate–high | $60–350 |
| 5 | Automated reservoir management | High | $60–150 |
| 6 | Intelligent cultivation and analytics | Experimental | $0 initially |
| | **Total beyond Phase 1** | | **$193–725** |

Costs are rough planning allowances, not current retail quotes. Excludes recurring consumables, electricity, replacement probes and premium instrumentation. Phase 5 assumes Phase 4 instrumentation is already installed; Phase 6 assumes existing computing and camera infrastructure.

## Phase 1 — Core irrigation and safety

**Goal:** Establish a reliable autonomous irrigation system with basic safety monitoring.

### Hardware and capabilities

- KinCony KC868-A6v3 with ESPHome.
- ZKSJ DC26A-1240VR 12 V brushless circulation pump.
- Onboard DAC for pump speed control, using verified 0–5 V range and pinout.
- Fused pump power and a verified DC-rated shutoff method.
- Two mechanical float switches: low-water warning and critical-low shutdown.
- DS18B20 reservoir temperature probe.
- Wired leak detector with dry-contact output.
- Local irrigation timer and safety logic.
- HA integration, configurable settings and alerts.

### Completion criteria

- [ ] Establish reliable pump starting speed and flow through the installed tower.
- [ ] Verify all electrical connections and safe behavior during boot, reset and loss of power *(bench-verified without pump; re-verify under pump load and unpowered backfeed)*.
- [ ] Test critical-low and leak shutdown, including signal wire disconnection *(bench-verified without pump; re-verify under pump load)*.
- [ ] Confirm that a cleared leak fault does not automatically restart irrigation *(bench-verified without pump; re-verify under pump load)*.
- [x] Configure Home Assistant integration, alert routing (persistent notifications, critical phone push, critical email), and Phase 1 dashboard.
- [ ] Implement and test autonomous irrigation scheduling.
- [ ] Confirm local operation without HA or Wi-Fi.
- [ ] Complete supervised water-only testing before adding plants or nutrients.

See [hydroponic-tower-phase-1-assembly.md](./hydroponic-tower-phase-1-assembly.md) for detailed assembly instructions, [docs/kincony-kc868-a6v3-setup.md](./docs/kincony-kc868-a6v3-setup.md) for verified KinCony bench bring-up notes, [esphome/hydroponic-tower.yaml](./esphome/hydroponic-tower.yaml) for the Phase 1 firmware, and [homeassistant/README.md](./homeassistant/README.md) for Home Assistant alerts and dashboard.

## Phase 2 — Environmental monitoring and lighting

**Goal:** Monitor and manage the growing environment above the reservoir.

| Addition | Proposed hardware | Purpose | Estimated cost |
|---|---|---|---:|
| Air temperature and humidity | SHT41 or SHT45 I²C sensor | Environmental trending and vapor pressure deficit (VPD) estimation | $5–15 |
| Grow lighting | Full-spectrum LED grow lights | Configurable photoperiod | $30–100 |
| Energy monitoring | Listed HA-compatible smart plug | Light control and electricity consumption | $10–20 |
| Light intensity (optional) | BH1750 | Relative light monitoring | $3–10 |
| Camera (optional) | Existing RTSP/NVR camera or repurposed phone | Visual monitoring and time-lapse | $0 |
| | | **Estimated total** | **$48–145** |

A BH1750 measures illuminance (lux), not photosynthetically active radiation. For meaningful plant light measurements and daily light integral (DLI), use a suitable quantum/PAR sensor; its cost is not included above.

### Design considerations

- Keep ambient humidity sensors away from spray, condensation and direct heat from grow lights.
- For VPD, air temperature and RH provide an estimate; leaf temperature improves the estimate.
- Keep mains wiring outside the KinCony enclosure. Use a listed smart plug rated for the light load and appropriate to the installation environment, on GFCI protection.
- Establish an independent or locally reliable lighting schedule where possible.
- Reuse existing RTSP/NVR infrastructure rather than purchasing a dedicated camera unless necessary.

### Completion criteria

- [ ] Record air temperature and humidity in HA.
- [ ] Establish and verify the lighting schedule.
- [ ] Track light energy usage if supported.
- [ ] Optionally record relative light levels or PPFD/DLI with appropriate instrumentation.
- [ ] Optionally establish camera monitoring and time-lapse.

## Phase 3 — Hydraulic and reservoir monitoring

**Goal:** Determine whether the irrigation system is actually performing as expected, rather than merely whether the pump has been commanded to run.

### Candidate instrumentation

| Measurement | Candidate hardware | Considerations |
|---|---|---|
| Continuous reservoir level | Waterproof ultrasonic sensor, hydrostatic pressure sensor or load cell | Verify measurement range, bucket geometry, mounting and calibration; ultrasonic sensors have blind zones |
| Water flow | Low-flow inline pulse-output sensor | Match actual flow and tubing; minimize added restriction and check wetted materials |
| Pump current, voltage and power | INA226 or equivalent high-side current monitor | Verify shunt rating, bus voltage, grounding and interface compatibility |

Retain the mechanical float switches as separate threshold sensors; continuous level measurement should not replace the critical-low protection.

### Diagnostic possibilities

| Observation | Possible explanation |
|---|---|
| Pump commanded on, no current | Power, relay or motor controller fault |
| Current present, no flow | Blockage, airlock, failed pump or flow sensor |
| Declining flow at unchanged speed | Root intrusion, mineral buildup or other hydraulic restriction |
| Rapid reservoir level decline | Possible leak or redistribution of water into the tower |
| Gradual reservoir level decline | Evaporation and plant uptake |
| Increasing reservoir temperature | Environmental heating or pump heat |

These are hypotheses, not definitive diagnoses. Establish normal operating baselines and consider pump state when interpreting reservoir level or flow.

### Reservoir analytics

- Calibrate water level against known reservoir volumes.
- Estimate daily water consumption using comparable measurements, preferably at the same point in the irrigation cycle.
- Detect refill events and exclude them from consumption calculations.
- Estimate days remaining before the warning threshold.
- Trend flow and electrical consumption at a fixed speed and comparable reservoir level.

**Illustrative example:** If 14.0 L remains, the critical threshold is 5.0 L and average net consumption is 0.9 L/day, approximately 10 days remain before that threshold, assuming stable consumption and no leaks or refills.

**Estimated phase cost:** $25–80.

### Completion criteria

- [ ] Establish baseline pump current at several speed settings.
- [ ] Calibrate continuous level readings against known water volumes.
- [ ] Calibrate flow readings against timed volumetric collection.
- [ ] Confirm sensor installation does not impair irrigation.
- [ ] Implement useful anomaly detection and refill estimates in HA.

## Phase 4 — Nutrient chemistry monitoring

**Goal:** Establish reliable, calibrated pH and electrical conductivity measurements before considering automated chemical adjustment.

| Parameter | Priority | Notes |
|---|---|---|
| pH | High | Indicates acidity and affects nutrient availability |
| Electrical conductivity (EC) | High | Proxy for total dissolved ionic concentration, not individual nutrients |
| Temperature-compensated EC | High | Use the existing reservoir temperature probe if supported |
| Dissolved oxygen | Low | Potentially useful but more expensive and maintenance-intensive |
| Oxidation-reduction potential | Low | Limited value for this initial application |
| Turbidity | Experimental | May indicate changes in solution clarity, but interpretation is uncertain |
| Individual nutrient concentrations | Low | Requires more specialized analytical methods |

### Proposed hardware

- pH probe suitable for long-term immersion and a sensor-specific high-impedance interface.
- EC probe with a suitable cell constant (e.g., K=1, subject to operating range) and excitation/measurement interface.
- Electrically isolated interfaces where needed to prevent probe interaction and interference from submerged equipment; Atlas Scientific EZO circuits with isolated carriers are one premium option.
- pH calibration buffers (typically pH 4 and 7 for the expected acidic operating range).
- Conductivity calibration standard appropriate to the probe and expected EC range.
- Probe storage and cleaning solutions as specified by the manufacturer.
- Optional ADC only if the selected conditioned analog interface requires one.

The KinCony's analog inputs or a standalone ADS1115 are not substitutes for dedicated pH/EC signal conditioning and isolation.

### Design considerations

- Verify sensor ranges, supply voltage, protocol and ESPHome compatibility before purchase.
- Compare readings with independent handheld instruments.
- Test for measurement changes when the circulation pump or other submerged probes are energized.
- Follow the manufacturer's calibration, cleaning and storage procedures; do not let a standard glass pH probe dry out.
- Record calibration dates and changes in readings.
- Establish several weeks of reliable monitoring before enabling any chemical dosing.

**Estimated phase cost:** $60–350, depending on instrumentation quality; premium systems may exceed this allowance.

### Completion criteria

- [ ] Calibrate pH and EC measurements.
- [ ] Verify temperature compensation and independent reference readings.
- [ ] Assess electrical interference and probe drift.
- [ ] Establish stable historical trends and manual adjustment workflows.
- [ ] Configure HA alerts for out-of-range measurements and maintenance.

## Phase 5 — Automated reservoir management (optional)

**Goal:** Safely automate freshwater replenishment and, eventually, limited nutrient and pH adjustment.

### Candidate hardware

| Component | Function |
|---|---|
| Limited-capacity freshwater tank | Source for automatic water replenishment |
| Transfer pump or suitable solenoid valve | Controlled water addition |
| 12 V peristaltic dosing pump | Nutrient A |
| 12 V peristaltic dosing pump | Nutrient B |
| 12 V peristaltic dosing pump | pH adjustment, if needed |
| High-water float switch | Overfill protection; preferably independent hardware cutoff |
| Freshwater tank level sensor | Refill source monitoring |
| Chemical-compatible containers and tubing | Separate storage and delivery of concentrates |
| Anti-siphon arrangement | Prevent uncontrolled liquid transfer |
| Additional fused power and switching hardware | Sized for actual combined loads |

Use a limited-capacity freshwater tank rather than a direct connection to household plumbing initially. Separate concentrated nutrient and pH dosing lines, and prevent concentrated chemicals from mixing directly. Store chemicals securely away from children and pets; follow product labels and safety data sheets.

### Conceptual architecture

```text
Freshwater tank -> refill pump / valve ----+
Nutrient A -----> metering pump A ---------+
Nutrient B -----> metering pump B ---------+--> Reservoir --> Tower
pH adjuster ----> metering pump -----------+        |
                                                   +--> pH / EC / level monitoring
```

### Proposed KinCony resource allocation

This is a conceptual assignment; confirm board revision, relay DC ratings, power budget, interfaces and actual requirements before implementing.

| Resource | Proposed assignment |
|---|---|
| Relay 1 (`K1`, coin-cell end) | Circulation pump |
| Relay 2 | Freshwater refill |
| Relay 3 | Nutrient A dosing |
| Relay 4 | Nutrient B dosing |
| Relay 5 | pH adjustment |
| Relay 6 | Spare or additional dosing |
| Digital input 1 (`DI-1`) | Low-water warning |
| Digital input 2 (`DI-2`) | Critical-low shutdown |
| Digital input 3 (`DI-3`) | Leak detection |
| Digital input 4 | High-water shutdown |
| Digital input 5 | Freshwater tank level |
| Digital input 6 | Spare |
| DAC `ch 0` (Block 3 pin 3) | Circulation pump speed |
| DAC `ch 1` (Block 3 pin 2) | Spare |
| 1-Wire (`IO-1`, GPIO15) | Reservoir temperature |
| I²C / RS485 / additional GPIO | Instrumentation and expansion as required |

### Proposed control sequence

1. Check reservoir volume, leak status and sensor validity.
2. Replenish freshwater if needed, subject to independent overfill protection and limits.
3. Circulate and allow the solution to mix.
4. Measure EC.
5. If appropriate, add nutrients in small, calibrated increments according to the nutrient manufacturer's A/B instructions; do not mix concentrates directly.
6. Mix and remeasure EC after each increment. If EC is already high, inhibit nutrient dosing and require an appropriate dilution or reservoir maintenance procedure.
7. Measure pH after EC adjustment and mixing.
8. If appropriate, add a limited amount of the selected pH adjustment solution.
9. Mix, allow readings to stabilize and verify final values.
10. Stop and alert if limits are exceeded, measurements are invalid or expected responses do not occur.

### Required safety features

- Independent overfill protection and bounded freshwater supply.
- Maximum per-dose and cumulative daily dosing limits.
- Calibrated dosing volumes and sufficient mixing delays.
- No dosing on invalid, stale or implausible measurements.
- No dosing during low water, leak conditions or failed circulation.
- Manual override and explicit fault reset.
- Protection against siphoning, tubing failure and unexpected restart.
- Retained or conservatively reset dose limits following reboot or loss of power.
- Supervised validation with water before introducing chemicals.

**Estimated phase cost:** $60–150, excluding chemistry instrumentation. Additional safety hardware may increase this estimate.

### Completion criteria

- [ ] Validate freshwater replenishment independently before nutrient dosing.
- [ ] Calibrate each dosing pump with the actual tubing and fluid.
- [ ] Test each safety interlock and maximum-dose limit.
- [ ] Verify behavior after power or network failure.
- [ ] Establish supervised operation before any unattended automation.

## Phase 6 — Intelligent cultivation and analytics (optional)

**Goal:** Use longitudinal data to understand and improve growing conditions and system reliability.

Potential capabilities:

- Plant-specific profiles for pH, EC, photoperiod and irrigation.
- Growth-stage-specific targets.
- Daily light integral tracking from suitable PPFD measurements.
- VPD monitoring and environmental trends.
- Water, nutrient and electricity consumption per growing cycle.
- Growth estimation from time-lapse images.
- Predictive pump maintenance and anomaly detection.
- Calibration, cleaning and maintenance reminders.
- Historical comparisons between growing cycles.
- Estimated cost per harvest.

Treat each growing cycle as a longitudinal dataset: record plant type, planting and harvest dates, environmental exposures, manual interventions, sensor calibrations and outcomes. Avoid interpreting observational correlations as causal effects without accounting for confounders.

**Estimated incremental cost:** $0 initially if using existing HA and camera infrastructure. Additional computing, storage and instrumentation are optional.

## Eventual Home Assistant dashboard

A Phase 1 Sections dashboard covering alerts, status, pump controls, 24 h reservoir temperature (`°F`, 59–80 °F bounds), and raw contact diagnostics is live in [homeassistant/dashboard.yaml](./homeassistant/dashboard.yaml). Illustrative target view for all phases (not measured data or recommended target values):

| Entity | Example value |
|---|---|
| Reservoir volume | 14.2 L |
| Water temperature | 22.4 °C |
| pH | 6.1 |
| EC | 1.65 mS/cm |
| Ambient temperature | 24.1 °C |
| Relative humidity | 61% |
| Flow | 3.2 L/min |
| Pump power | 6.8 W |
| DLI | 14.2 mol/m²/day |
| Daily water usage | 0.9 L/day |
| Circulation pump | Running at 65% command |
| Low-water float | Normal |
| Critical float | Normal |
| Leak detector | Dry |
| Grow lighting | On |
| Nutrient dosing | Standby |
| Refill system | Standby |

Suggested dashboard sections:

- Current readings and safety status.
- Irrigation mode, speed, on/off duration and manual controls.
- Reservoir level, consumption and estimated refill date.
- Historical flow, pump current and power trends.
- pH and EC trends with calibration history.
- Lighting schedule, energy use and environmental conditions.
- Camera and growth time-lapse.
- Active faults and maintenance reminders.

## Recommended implementation order after Phase 1

- [ ] Grow lighting and ambient temperature/humidity.
- [ ] Pump current monitoring.
- [ ] Continuous reservoir level monitoring.
- [ ] Water flow monitoring.
- [ ] pH monitoring.
- [ ] EC monitoring.
- [ ] Camera and growth time-lapse.
- [ ] Automatic freshwater replenishment (optional).
- [ ] Automatic nutrient dosing (optional).
- [ ] Automatic pH adjustment (optional).

Complete Phases 1–4 before introducing chemical automation. The existing KinCony provides a useful foundation for all six phases, but additional interfaces, independently powered peripherals, or I/O expansion may become necessary.
