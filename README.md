# Hydroponic tower with Home Assistant

An indoor, 3D-printed hydroponic tower designed for Home Assistant and ESPHome. The goal is Gardyn-like scheduled watering and lighting, water-level and temperature monitoring, leak alerts, and optional camera and pH/EC monitoring.

Phase 1 controller electronics, sensors, 0–5 V DAC, local safety interlocks, and Home Assistant alerts/dashboard are bench-verified and live on the KinCony KC868-A6v3; awaiting pump delivery for hydraulic commissioning. Check the [build status](./HYDROPONICS-REFERENCE.md#build-status) and [KinCony bench setup](./docs/kincony-kc868-a6v3-setup.md) for verified hardware details.

This project was drafted with AI assistance.

## Contents

- [KinCony KC868-A6v3 bench setup](./docs/kincony-kc868-a6v3-setup.md): verified hardware pinout, fuse sizing, ESPHome CLI flashing, and bench verification (with vendor diagrams in [docs/kincony-kc868-a6v3/](./docs/kincony-kc868-a6v3/)).
- [ESPHome firmware](./esphome/hydroponic-tower.yaml): Phase 1 interlocked controller config with local safety interlocks, human-friendly alert sensors (`°F`, 59–80 °F bounds), `System Status`, `on_boot` DAC zeroing, `power_save_mode: none`, local web UI (`port: 80`), OTA, I²C, `K1` relay, floats, leak detector, 1-Wire DS18B20, and 5 V DAC; copy [secrets template](./esphome/secrets.example.yaml) to gitignored `esphome/secrets.yaml`.
- [Home Assistant alerts & dashboard](./homeassistant/README.md): alert routing ([automations.yaml](./homeassistant/automations.yaml)) for HA notifications, critical phone push, and critical emails, plus a built-in Lovelace Sections dashboard ([dashboard.yaml](./homeassistant/dashboard.yaml)).
- [Phase 1 assembly guide](./hydroponic-tower-phase-1-assembly.md): complete wiring, sensor testing, safety interlocks, and hydraulic commissioning plan.
- [Project roadmap](./hydroponic-tower-project-roadmap.md): phased expansion from core irrigation to monitoring and analytics.
- [Tower reference](./HYDROPONICS-REFERENCE.md): current architecture, controls, alerts and build plan.
- [Printed parts](./PRINTED-PARTS.md): inventory, mounting, water paths and fit.
- [Model dimensions](./MODEL-DIMENSIONS.md): per-file bounding boxes.
- [Model files](./models/) and [attribution](./ATTRIBUTION.md): the redistributed models, vendor diagrams, and their licenses. [Local-only files](./local-only/) are ignored by git except for their README.

## Model sources

Credit every model used, even if its files are not included.

| Model | Author | License | Used for | Files here |
|---|---|---|---|---|
| [Modular Hydroponic Tower Garden](https://www.printables.com/model/895673-modular-hydroponic-tower-garden) (Printables 895673) | ekoscape | CC BY-NC-SA 4.0 | Planting and filling modules, spacers, dispenser, stream breakers, lid, caps, net cups, filter mesh (`filtration_mesh_remix.3mf`; the download sheet names no separate author), plant/LED support arms and rings | [models/ekoscape-modular-hydroponic-tower-garden](./models/ekoscape-modular-hydroponic-tower-garden/) |
| [Better 5-way pot and module](https://www.printables.com/model/502451-modular-hydroponic-tower-garden-better-5-way-pot-a) (Printables 502451) | suit | CC BY-NC-SA 4.0 | Alternative 5-way module and pots | [models/suit-better-5-way-pot-and-module](./models/suit-better-5-way-pot-and-module/) |
| [Fruit/Berries Basket Attachment for Hydroponic Tower](https://www.printables.com/model/1193444-fruitberries-basket-attachment-for-hydroponic-towe) (Printables 1193444) | Asayhem | CC BY-NC-SA 4.0 | Clamp-on fruit/berry basket | [models/asayhem-fruit-berries-basket](./models/asayhem-fruit-berries-basket/) |
| [Hydroponic Tower Bucket Bulkhead Fitting](https://makerworld.com/en/models/524581-hydroponic-tower-bucket-bulkhead-fitting) (MakerWorld 524581) | R4C3R_XIII | Standard Digital File License | Mounts the tower on a 5-gallon bucket | Not included; its license forbids redistribution ([local-only/README.md](./local-only/README.md)) |

Earlier designs credited by the models above (no files from them are used directly):

- [Original tower](https://www.thingiverse.com/thing:3405964) by boundarycondition (Thingiverse 3405964; account deleted): the basis of suit's remix and [chrisebryan's repost](https://www.printables.com/model/669456-modular-hydroponic-tower-garden) (Printables 669456), which ekoscape and Asayhem credit.
- Asayhem also credits [Conr8r's compact tower](https://www.printables.com/model/63055-upgraded-modular-hydroponics-tower-more-compact-st) (Printables 63055) and [blove's modular tower](https://www.printables.com/model/720081-modular-hydroponic-tower) (Printables 720081).

Under consideration, not used yet (files not in this repository):

- [Modular Hydroponic System](https://www.thingiverse.com/thing:2403922) by archipelagourbanfarms (Thingiverse 2403922), CC BY-NC-SA: lids, grow-light mount and LED holder.
- [Hydroponic System (Fixed and Refined)](https://www.thingiverse.com/thing:5890740) by Clay-DHD (Thingiverse 5890740), CC BY: remix of 2403922 with tighter locks, hose guide, hose-holder lid and bucket bulkhead.
- [Hydroponic Garden with modules and netcups](https://www.printables.com/model/482097-hydroponic-garden-with-modules) by Renato Crespo (Printables 482097), CC BY-NC 4.0: remix of 2403922.

## Controller reference

The [original Arduino controller](https://github.com/laszlodaniel/ModularHydroponicTowerGarden) includes firmware, PCB files and a Windows GUI (GPL-3.0). The [ESPHome controller](./HYDROPONICS-REFERENCE.md#architecture) is a separate design; no upstream code or files are reused.

## Licenses

Documentation, ESPHome/Home Assistant configuration, and wiring notes by [@brianleb](https://github.com/brianleb) are licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) ([full text](./LICENSE)).

Models keep their authors' licenses. All models included here are CC BY-NC-SA 4.0; do not sell the files or prints. The MakerWorld bulkhead license does not permit redistribution.
