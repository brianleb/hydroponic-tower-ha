# Hydroponic tower with Home Assistant

Planning repository for a 3D-printed modular hydroponic tower garden controlled
by an ESP32 running ESPHome and integrated with Home Assistant, aiming for the
features of a commercial system such as Gardyn: scheduled watering and lighting,
water-level and temperature monitoring, leak alerts, an optional camera, and
pH/EC monitoring.

**Status: planning.** Some tower parts are printed; no electronics have been
purchased and nothing here has been built or tested. Treat every wiring and parts
suggestion as a proposal and check datasheets before powering anything.

This project was drafted with AI assistance.

## Contents

- [HYDROPONICS-REFERENCE.md](./HYDROPONICS-REFERENCE.md): decisions, confirmed
  findings, proposed architecture and parts, safety notes, open questions, and
  build plan.
- [PRINTED-PARTS.md](./PRINTED-PARTS.md): print inventory, proposed next prints,
  measured part geometry and fit notes, and other candidate models.
- [MODEL-DIMENSIONS.md](./MODEL-DIMENSIONS.md): measured bounding-box size of
  every model file.
- [models/](./models/): third-party 3D model files for the tower, redistributed
  unmodified under CC BY-NC-SA 4.0.
- [ATTRIBUTION.md](./ATTRIBUTION.md): authors, sources, and licenses for the
  models, including one model that cannot be redistributed.
- [local-only/](./local-only/): git-ignored files that may not be shared. Only
  its README is tracked.
- [LICENSE](./LICENSE): CC BY-NC-SA 4.0 legal code for this repository's own
  content (see [Licenses](#licenses)).

Planned (not yet present): an `esphome/` directory with the controller
configuration, and wiring notes.

## Model sources

Every 3D model this build uses, whether or not its files are in this repository.
Per-file details: [ATTRIBUTION.md](./ATTRIBUTION.md); what is printed: [PRINTED-PARTS.md](./PRINTED-PARTS.md).

| Model | Author | License | Used for | Files here |
|---|---|---|---|---|
| [Modular Hydroponic Tower Garden](https://www.printables.com/model/895673-modular-hydroponic-tower-garden) (Printables 895673) | ekoscape | CC BY-NC-SA 4.0 | Planting and filling modules, spacers, dispenser, stream breakers, lid, caps, net cups, filter mesh (`filtration_mesh_remix.3mf`; the download sheet names no separate author), plant/LED support arms and rings | [models/ekoscape-modular-hydroponic-tower-garden](./models/ekoscape-modular-hydroponic-tower-garden/) |
| [Better 5-way pot and module](https://www.printables.com/model/502451-modular-hydroponic-tower-garden-better-5-way-pot-a) (Printables 502451) | suit | CC BY-NC-SA 4.0 | Alternative 5-way module and pots | [models/suit-better-5-way-pot-and-module](./models/suit-better-5-way-pot-and-module/) |
| [Fruit/Berries Basket Attachment for Hydroponic Tower](https://www.printables.com/model/1193444-fruitberries-basket-attachment-for-hydroponic-towe) (Printables 1193444) | Asayhem | CC BY-NC-SA 4.0 | Clamp-on fruit/berry basket | [models/asayhem-fruit-berries-basket](./models/asayhem-fruit-berries-basket/) |
| [Hydroponic Tower Bucket Bulkhead Fitting](https://makerworld.com/en/models/524581-hydroponic-tower-bucket-bulkhead-fitting) (MakerWorld 524581) | R4C3R_XIII | Standard Digital File License | Mounts the tower on a 5-gallon bucket | Not included; its license forbids redistribution ([local-only/README.md](./local-only/README.md)) |

Earlier designs credited by the models above (no files from them are used directly):

- [Modular Hydroponic Tower Garden](https://www.thingiverse.com/thing:3405964) by
  boundarycondition (Thingiverse 3405964): the original tower. The account was
  deleted; 502451 remixes it and 895673 re-uploads it through chrisebryan's copy.
- [Modular Hydroponic Tower Garden](https://www.printables.com/model/669456-modular-hydroponic-tower-garden)
  by chrisebryan (Printables 669456): re-upload that 895673 and 1193444 build on.
- Also credited by 1193444: [Upgraded Modular Hydroponics Tower - More Compact & Stable](https://www.printables.com/model/63055-upgraded-modular-hydroponics-tower-more-compact-st)
  by Conr8r (Printables 63055) and [Modular Hydroponic Tower](https://www.printables.com/model/720081-modular-hydroponic-tower)
  by blove (Printables 720081).

Under consideration, not used yet (files not in this repository):

- [Modular Hydroponic System](https://www.thingiverse.com/thing:2403922) by
  archipelagourbanfarms (Thingiverse 2403922), CC BY-NC-SA: lids, grow-light
  mount, LED holder.
- [Hydroponic System (Fixed and Refined)](https://www.thingiverse.com/thing:5890740)
  by Clay-DHD (Thingiverse 5890740), CC BY: remix of 2403922 with tightened locks,
  a hose guide, a hose-holder lid and a bucket bulkhead.
- [Hydroponic Garden with modules and netcups](https://www.printables.com/model/482097-hydroponic-garden-with-modules)
  by Renato Crespo (Printables 482097), CC BY-NC 4.0: remix of 2403922.

## Controller reference

- Upstream controller and PCB: [laszlodaniel/ModularHydroponicTowerGarden](https://github.com/laszlodaniel/ModularHydroponicTowerGarden)
  (GPL-3.0). This project does not reuse its firmware; the ESP32 design is
  separate.

## Licenses

- **This repository's own content** (documentation, and future ESPHome
  configuration and wiring notes) by [@brianleb](https://github.com/brianleb) is
  licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
  (attribution, non-commercial, share-alike). Full text: [LICENSE](./LICENSE).
- **3D models in `models/`** keep their authors' licenses, currently CC BY-NC-SA
  4.0 for all of them. See [ATTRIBUTION.md](./ATTRIBUTION.md). Do not sell these
  files or prints of them.
- Models listed above but not included keep their own licenses; the bucket
  bulkhead fitting's license forbids redistribution.
