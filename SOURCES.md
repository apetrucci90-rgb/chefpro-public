# Sources, Regulatory Basis &amp; Attribution Audit

> Audited against `app/src/main/assets/documents.js`, `tpc_limits.js`, `oil_registry.js`, and `js/panels/acknowledgements.js` on **2026-11-15 (`v1.9.8`)**.

KitchenMetrics maintains a machine-verified registry of **`50` documents** (`12` laws, `16` agency publications/letters, `1` scientific opinion, `17` papers, `4` standards): **`39` read in full at primary source, `7` consulted as partial extracts, and `4` sought (`wanted`)**. Automated tests (`documents.test.js`, `tpc_limits.test.js`, `sources.manifest.test.js`, `ashrae_letter.test.js`) fail if panel claims drift from these records.

---

## 1. Deep-Fat Frying TPC Limits (`12` Jurisdictions + Supranational Bodies)

There is no European Union, EFSA, FDA, or Codex Alimentarius statutory limit on Total Polar Compounds (TPC). **On 2 September 2026**, the European Commission (**DG SANTE**, Access-to-Documents reply *EASE 2026/4048*, Ref. `Ares(2026)8441793`) confirmed in writing that no EU legislation sets a maximum TPC level and no Commission guidance document exists.

### National Jurisdictions (`tpc_limits.js`)

| Code | Country | Status | Threshold | Provenance Grade | Primary Legal / Institutional Basis |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `CH` | **Switzerland** | **Statutory** | `27%` | Verified at primary text (`official`) | ODOV / VLpH art. 6 para. 4 — DFI Ordinance of 16.12.2016 (RS 817.022.17) |
| `ES` | **Spain** | **Statutory** | `25%` | Verified at primary text (`official`) | Orden de 26 de enero de 1989, art. 6.3 (BOE-A-1989-2265) |
| `AR` | **Argentina** | **Statutory** | `25%` | Verified at primary text (`official`) | Código Alimentario Argentino art. 552 bis (Res. Conjunta 17/2021) |
| `CL` | **Chile** | **Statutory** | `25%` | Verified at primary text (`official`) | Reglamento Sanitario de los Alimentos (D.S. 977/96) art. 266 let. c |
| `IT` | **Italy** | No statutory limit (`25%` advisory benchmark) | `25%` *(not law)* | Verified at primary text (`official`) | **Circolare Min. Sanità 11 gennaio 1991 n. 1** (read in full): relays an *Istituto Superiore di Sanità* recommendation ("ritiene... sia opportuno" `≤ 25 g/100 g`), noting binding enactment was left to a ministerial decree the Circular itself does not contain |
| `AU` | **Australia** | No statutory limit (`25%` benchmark) | `25%` *(not law)* | Attested + primary code checked (`attested`) | Australia New Zealand Food Standards Code — Standard 2.4.1 (Edible oils), Standard 1.4.1 &amp; Schedule 19 |
| `NZ` | **New Zealand** | No statutory limit (`25%` benchmark) | `25%` *(not law)* | Attested + primary code checked (`attested`) | Same FSANZ Food Standards Code as Australia |
| `GB` | United Kingdom † | No statutory limit (`24%` benchmark) | `24%` *(not law)* | Secondary literature (`literature`) † | FSA general food safety law applies |
| `IE` | Ireland † | No statutory limit (`25%` benchmark) | `25%` *(not law)* | Secondary literature (`literature`) † | FSAI guidance — unverified at primary text |
| `MX` | Mexico † | No statutory limit (`25%` benchmark) | `25%` *(not law)* | Secondary literature (`literature`) † | NMX-F-068 defines measurement method, sets no maximum |
| `US` | United States † | No federal TPC limit (`25%` benchmark) | `25%` *(not law)* | Secondary literature (`literature`) † | No federal FDA TPC limit located |
| `CA` | Canada † | No statutory limit (`25%` benchmark) | `25%` *(not law)* | Secondary literature (`literature`) † | CFIA — unverified at primary text |

*(Entries marked `†` appear in the app with an explicit footnote telling the reader no primary statute or official written confirmation of absence has been verified locally yet.)*

---

## 2. Physics, Food Safety &amp; Microbiological Standards

- **Thermophysical Properties (`ashrae-2006-ch9`, `choi-okos-1986`):** Choi–Okos composition polynomials from *ASHRAE Handbook — Refrigeration (2006, ch. 9)* (`37/38` printed coefficients match; water density term corrected against physical water curve at `100 °C`, discrepancy reported on **31 July 2026** and formally confirmed by the responsible ASHRAE technical committee).
- **Cooking Time &amp; Hollow Carcass Plane Sections:** Transient conduction Fourier series + short-time solver, coupled convective + radiative surface balance, radial 1D finite-difference two-stage cooking (`thermal_staged.js`), and plane-sections / oblate-ellipsoid cavity geometry ([DOI `10.5281/zenodo.22747922`](https://doi.org/10.5281/zenodo.22747922)), informed by poultry CT anatomy datasets (`petnehazy-2012`, `petnehazy-2022-figshare-turkey-ct`, `petnehazy-2024-air-sac-3d`) and laser volume segmentation (`thongprasith-2025-peerj-laser-portioning`).
- **Freezing Time:** `Pham (1986)` simplified freezing equation, `Cleland (2011)` equivalent dimensionality `E` and `±20%` uncertainty framing, `Wang, Pham &amp; Cleland (2009)`, `Hossain et al. (1992a/b/c)`, `ASHRAE Handbook — Refrigeration (2014, ch. 20)`.
- **Microbiology &amp; Pasteurisation:** Target `6.0-log` reduction (`EFSA`), **US FDA Food Code 2022** (`3-401.11(A)(3)`), **9 CFR 318.17** (cooked beef/roast beef), **9 CFR 381.150** (poultry), **9 CFR 590.570** (egg pasteurisation), **FDA Fish Guidance Appendix 4**, **AESAN 2021-004**, **IZSVe cooking validation protocol**.
- **Food Law, Allergens &amp; Acrylamide:** **Reg. (EC) 178/2002**, **852/2004**, **853/2004**, **Reg. (EU) 1169/2011** &amp; **78/2014** (allergens), **Reg. (EU) 2017/2158** + **EFSA 2015-4104** (acrylamide), **DPR 327/1980** (IT), **FDA Major Food Allergens**.
- **Composition &amp; Yields:** **USDA FoodData Central SR Legacy**, **USDA Table of Cooking Yields Release 2 (2014)**, **CREA Linee Guida (2017) &amp; TCA (2019)**, **Atwater** (`9 kcal/g` fat, `7.17 kcal/g` moisture-adjusted butter).
- **Frying Kinetics &amp; International Guidelines:** `Chen et al. (2025)` TPC kinetics, `DGF Optimum Deep-Frying (2012)` &amp; `3rd Symposium Recommendations (2000)`, `ALS 2020/22` sensory/chemical frying assessment criteria.

---

## 3. Lipid Science Database Provenance (`148` rows)

Measured across all **`148` entries** of `oil_registry.js` (also published in [the live demo](https://apetrucci90-rgb.github.io/kitchenmetrics-public/lipid-database.html)):
- **Single source array (`OIL_REGISTRY`):** Eliminates earlier duplication with `lipid_database.js`.
- **Unvarnished disclosure:** The `src` field holds **`40` distinct strings**, primarily organization or journal names (*International Olive Council*, *AOCS Lipid Library*, *Food Chemistry*) and **only `1` row carries a publication year** (`USDA FoodData Central / McGee (2004)`). Both the app (`Lipid DB`) and the live web demo display *"Attributed to:"* instead of claiming full bibliographic verification.

---

## 4. Acknowledgements (Verified Consents Only)

Published in `js/panels/acknowledgements.js` with explicit permission of the individuals named:

- **Dr. Örs Petneházy, DVM, PhD** &amp; **Tamás Donkó, Ph.D.** *(Medicopus Nonprofit Ltd.)* — for veterinary/anatomical advice, CT scan datasets, and fruitful discussions behind the poultry cavity modeling.
- **Dott.ssa Maria Puglisi** *(Biblioteca di Villa Tacchi, Biblioteca Civica Bertoliana, Vicenza)* — for bibliographic support in sourcing regulatory and historical Italian documentation.
