# Hydroponic tower with Home Assistant

Planning repository for a 3D-printed modular hydroponic tower garden controlled
by an ESP32 running ESPHome and integrated with Home Assistant, aiming for the
features of a commercial system such as Gardyn: scheduled watering and lighting,
water-level and temperature monitoring, leak alerts, an optional camera, and
pH/EC monitoring.

**Status: planning.** The tower parts are printed; no electronics have been
purchased and nothing here has been built or tested. Treat every wiring and parts
suggestion as a proposal and check datasheets before powering anything.

This project was drafted with AI assistance.

## Contents

- [HYDROPONICS-REFERENCE.md](./HYDROPONICS-REFERENCE.md): decisions, confirmed
  findings, proposed architecture and parts, safety notes, open questions, and
  build plan.

Planned (not yet present): an `esphome/` directory with the controller
configuration, and wiring notes.

## Based on

- Tower design: [Modular Hydroponic Tower Garden on Printables](https://www.printables.com/model/895673-modular-hydroponic-tower-garden)
  (a remix of the original [Thingiverse design](https://www.thingiverse.com/thing:3405964)).
- Upstream controller and PCB: [laszlodaniel/ModularHydroponicTowerGarden](https://github.com/laszlodaniel/ModularHydroponicTowerGarden)
  (GPL-3.0). This project does not reuse its firmware; the ESP32 design is
  separate.

Model files are not stored here. Each model has its own license; check it before
adding any.

## License

Not yet chosen. Until a license is added, all rights are reserved by default.
