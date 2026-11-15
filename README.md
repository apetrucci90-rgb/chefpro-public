<p align="center">
  <img src="feature.png" alt="KitchenMetrics — The method behind the science of food" width="760">
</p>

<h1 align="center">KitchenMetrics</h1>

<p align="center">
  <strong>Offline-first food costing, thermal cooking &amp; freezing physics, deep-fat frying safety, and HACCP traceability for professional kitchens.</strong><br>
  <strong>EN · IT · ES · Zero permissions · Zero network calls · Android &amp; iOS</strong>
</p>

<p align="center">
  <a href="https://play.google.com/store/apps/details?id=com.kitchenmetrics.app">Google Play</a> ·
  <a href="https://apps.apple.com/app/id6802054330">App Store (iOS)</a> ·
  <a href="https://apetrucci90-rgb.github.io/kitchenmetrics-public/lipid-database.html">Live Demo (Lipid DB)</a> ·
  <a href="https://doi.org/10.5281/zenodo.22747922">Zenodo DOI</a> ·
  <a href="https://apetrucci90-rgb.github.io/kitchenmetrics-public/privacy-policy.html">Privacy Policy</a>
</p>

---

Built from ten years running professional restaurant kitchens across Veneto and Trentino-Alto Adige. Every physical property, national legal threshold, and thermal limit in KitchenMetrics names its primary document on screen — **including where an authority sets no rule, where a threshold is only advisory, and where a source is not yet verified.**

- **Production Mobile App (`v1.9.8`):** Live on [Google Play](https://play.google.com/store/apps/details?id=com.kitchenmetrics.app) (`com.kitchenmetrics.app`, Kotlin WebView shell) and the [App Store](https://apps.apple.com/app/id6802054330) (`iOS`, Capacitor wrapper over the shared `app/src/main/assets` core).
- **Published Research Artifact:** Plane-sections &amp; hollow-cavity thermal/freezing method deposited on Zenodo ([`10.5281/zenodo.22747922`](https://doi.org/10.5281/zenodo.22747922)), with standalone companion repositories ([EN](https://github.com/apetrucci90-rgb/kitchenmetrics-plane-sections-en) · [IT](https://github.com/apetrucci90-rgb/kitchenmetrics-plane-sections-it) · [License](https://github.com/apetrucci90-rgb/kitchenmetrics-license)).
- **ASHRAE Table Audit:** Cross-checking Choi–Okos polynomial coefficients against the printed *ASHRAE Handbook — Refrigeration (ch. 9)* surfaced a typographical sign/coefficient discrepancy on water density (`1012 kg/m³` instead of `958 kg/m³` at `100 °C`). Reported on **31 July 2026** and formally confirmed by the ASHRAE technical committee responsible for the chapter.
- **Automated Verification (`2026-11-15`):** **`98` test suites (`95` Node + `3` browser stub), `28,712` assertions passing, `0` failures**, checking physics solvers, unit conversions, i18n parity (EN/IT/ES), primary-document bindings, backup/restore keys, and manifest privacy guards.

---

## Screenshots (`v1.9.8`)

| Food Cost &amp; Prime Cost (USAR) | Recipes &amp; Menu Costing | Fryer Analyzer (TPC &amp; Yield) | Heat Transfer &amp; Lethality |
| :---: | :---: | :---: | :---: |
| <img src="screenshots/cost.png" alt="Food Cost per cover and USAR Prime Cost" width="195"> | <img src="screenshots/recipes.png" alt="Recipes and Multi-Line Menu Costing" width="195"> | <img src="screenshots/fryer.png" alt="Fryer Analyzer TPC and Oil Volume" width="195"> | <img src="screenshots/thermal.png" alt="Heat Transfer Results and Ramp/Hold" width="195"> |

| Freezing Time (`Pham 1986`) | Lipid Science Database | HACCP &amp; Hygiene Registers | Live Web Demo |
| :---: | :---: | :---: | :---: |
| <img src="screenshots/freezing.png" alt="Freezing Time Calculator Results" width="195"> | <img src="screenshots/lipid.png" alt="Lipid Science Database EVOO Card" width="195"> | <img src="screenshots/haccp.png" alt="Hygiene and Food Safety HACCP Registers" width="195"> | <a href="https://apetrucci90-rgb.github.io/kitchenmetrics-public/lipid-database.html"><strong>Open Lipid DB in Browser ▸</strong></a><br><br>148 fats &amp; oils directly in HTML/JS — smoke points, oxidation risk, fatty acid split, kcal/ml, and provenance notes. |

---

## Architecture &amp; Suite Overview (`23` panels across `6` groups)

1. **Frying (`Lipid DB`, `Fryer Analyzer`)**
   - **148 oils &amp; fats (`OIL_REGISTRY`):** Smoke point, safe frying ceiling, cloud/freeze point, crystal habit, density (`g/ml`), energy (`kcal/ml` via Atwater `9 kcal/g` with `7.17 kcal/g` butter moisture adjustment), fatty acid split, declared allergen, and provenance (`40` distinct attribution strings).
   - **TPC degradation &amp; national law (`12` jurisdictions):** Distinguishes **statutory maxima** (`Switzerland 27%`, `Spain 25%`, `Argentina 25%`, `Chile 25%`) from **non-statutory recommendations** (`Italy` Circular No. 1/1991 read in full, `AU/NZ` FSANZ Code, `MX/GB/IE/US/CA` marked `†` as unverified at primary text) and includes the European Commission DG SANTE written attestation (`Ref. Ares(2026)8441793`) confirming no EU-wide TPC limit exists.
2. **Cooking (`Heat Transfer`, `Freezing`, `Ruler`)**
   - **Transient conduction + Bigelow 6.0-log lethality:** Composition-derived Choi–Okos thermophysical properties (`1,108` food profiles, CREA/USDA provenance), convective + radiative surface balance (`h_eff`), 1D/multi-dimensional Fourier series + short-time oracle, USDA cooking yields, and PDF export.
   - **Sequential 2-stage Double Cooking:** 1D finite-difference radial temperature solver carrying the real temperature gradient from Stage 1 (e.g., sous-vide/poaching) directly into Stage 2 (oven/fryer).
   - **Hollow-Cavity Plane Sections (`Zenodo DOI`):** Supports measured cross-sections and weight-deduced whole poultry geometries (sealed vs vented cavity band).
   - **Freezing Time (`Pham 1986` + `Cleland 2011`):** Computes latent heat, frozen fraction, Biot number, and shape factor `E` with an explicit `±20%` honest accuracy band (wider when `T_f` is omitted) plus hollow-carcass asymmetric-wall freezing conduction.
3. **Costs (`Food Cost`, `Recipes`, `Vault`)**
   - Simple Ingredient &amp; Full Unit Cost per cover (butchering yield, cooking loss, appliance kWh energy, labour + overhead), **USAR Prime Cost % (`< 65%` target)**, multi-line dishes with circular sub-recipe cycle detection, menu-wide supplier repricing simulator, and password-protected **Client Vault** workspaces.
4. **HACCP (`HACCP registers`, `Documents`, `Compliance Log`, `Cleaning & sanitising`, `Stock & Traceability`)**
   - Cadence deadline alerts &amp; audit log with mandatory reason, macro-area document entry, timestamp capture, custom template builder, cleaning chemical register with SDS status &amp; optional sheet photos, and **double-entry IN/OUT Stock Ledger** linking `Lot ↔ Supplier + DDT` across the full lifecycle into printable PDF/CSV dossiers.
5. **Hygiene (`Equipment`, `Suppliers`, `Operators & Roles`, `Gastronorm & Cookware`, `Storage`, `Food safety`)**
   - Operational directories, Gastronorm volume/portion planner, shelf-life (`use-by` vs `best-before`), pathogen cards (`FDA App. 4`), and offline backup/restore (`JSON` across persistent Store keys + Vault).
6. **Info (`Sources`, `Reference & Manual`, `Acknowledgements`, `Contacts`)**
   - `50` tracked primary &amp; secondary regulatory/scientific entries, physical limitations notice, acknowledgements, and offline copy-address contact (`uncuocoatavola@gmail.com`).

---

## Honest Scope &amp; Limitations

- **Fryer TPC model** is a time-and-temperature floor (`Chen et al. 2025` kinetics): wet, breaded, or sugary batters degrade oil faster than clean heating alone. Treat cycles left as a conservative upper bound and confirm with TPC test strips or meters.
- **Conduction time != crispness or crust formation:** Heat transfer calculates time to core pasteurisation (`6.0-log` EFSA / Food Code targets); browning, moisture evaporation, and batter crisping are not modelled.
- **Costing &amp; energy assumptions:** Appliance wattage load factors are engineering estimates until measured with a plug-in power meter; local tax/VAT and labour rules remain the operator's responsibility.
- **Single-source Engine:** Public source code lives in private application repositories while the public documentation, privacy policy, live Lipid DB demo, and plane-sections methodology are maintained openly across this GitHub Pages repository and Zenodo.

---

## Documentation Index

- [**`TECHNICAL.md`**](TECHNICAL.md) — Architecture, mathematical/physics validation (`98` suites / `28,712` assertions), ASHRAE check, security &amp; manifest privacy guarantees.
- [**`SOURCES.md`**](SOURCES.md) — Full audit of `50` referenced documents, `12` TPC jurisdictions (`4` statutory), ASHRAE verification note, and lipid database attribution status.
- [**`DEV-BRIEF.md`**](DEV-BRIEF.md) — Bilingual (EN + IT) engineering brief: build pipeline, iOS/Android shared asset architecture, store history, and active technical backlog.
- [**`CHANGELOG.md`**](CHANGELOG.md) — Dated release and engineering log up to `v1.9.8`.
- [**`privacy-policy.html`**](privacy-policy.html) — Published Google Play &amp; App Store privacy policy.

---

**Author:** Andrea Petrucci · Software Developer (ex-Head Chef, Vicenza, Italy)  
**Support &amp; Enquiries:** `uncuocoatavola@gmail.com` · [GitHub](https://github.com/apetrucci90-rgb) · [LinkedIn](https://www.linkedin.com/in/andrea-petrucci-17a080128)
