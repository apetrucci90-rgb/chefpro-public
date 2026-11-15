# KitchenMetrics — Engineering Brief (EN / IT)

> Updated **2026-11-15** · Current release: **`v1.9.8`** (`Google Play` + `App Store` · `Zenodo DOI 10.5281/zenodo.22747922`).

---

## English

### Summary

KitchenMetrics is an offline-first food engineering, costing, and HACCP compliance suite built by a former head chef transitioning into software engineering.

- **Targets:** Android (`Kotlin` native `WebView` + Gradle, `minSdk 26`, `targetSdk 36`, `versionCode 28`) &amp; iOS (`Capacitor ^8.5.0`, `IPHONEOS_DEPLOYMENT_TARGET 15.0`, build `25`), both shipping verbatim from one shared web core (`app/src/main/assets`).
- **Stores &amp; Research:**
  - Google Play: <https://play.google.com/store/apps/details?id=com.kitchenmetrics.app>
  - App Store: <https://apps.apple.com/app/id6802054330>
  - Zenodo (Plane Sections + Hollow Cavity): <https://doi.org/10.5281/zenodo.22747922>
- **Automated Verification (`2026-11-15`):** `98` suites (`95` Node + `3` browser stub), `28,712` assertions passing, `0` failures (`node tests/run_all.js`).

### Stack &amp; Design Decisions

1. **Zero external runtime dependencies.** No React/Webpack/npm bundle is shipped inside the app (`Capacitor` CLI sits purely at build/packaging time for iOS). The app is plain HTML5, CSS3, and ES6 JavaScript (`~4 MB` AAB/APK on Android, `~7 MB` on iOS).
2. **Offline-first privacy by construction.** `AndroidManifest.xml` declares **zero `<uses-permission>` entries** (no `INTERNET` permission), `allowBackup="false"`, and `dataExtractionRules`. Neither platform includes analytics, ad SDKs, telemetry, or remote API calls.
3. **One UI / One Engine across `23` panels (`6` groups, `EN/IT/ES`).** Costing (`Food Cost`, `Recipes & Menu Costing`, `Vault`), Physics (`Lipid DB`, `Fryer Analyzer`, `Heat Transfer` + 2-Stage Double Cooking + Cavity Plane Sections, `Freezing Time`, `Screen Ruler`), `HACCP` (`Registers`, `Documents`, `Compliance Log`, `Cleaning & sanitising`, `Stock & Traceability`), `Hygiene` (`Equipment`, `Suppliers`, `Operators & Roles`, `Gastronorm & Cookware`, `Storage`, `Food safety`), and `Info` (`Sources`, `Reference & Manual`, `Acknowledgements`, `Contacts`).
4. **Strict provenance (`sources` discipline).** Every statutory number and physical model links to an entry in `documents.js` (`50` tracked documents); gaps, unverified negative claims (`†`), and non-statutory circulars (e.g., Italian Circular No. 1/1991 read in full) are labeled explicitly rather than implied as binding law.

### Open Backlog / Known Rough Edges

Items still tracked for future releases:

- **USDA vs CREA composition parity:** USDA FoodData Central SR Legacy covers the bulk of `1,108` food profiles while CREA (`2019` update) mapping continues per food item.
- **Single VAT input in Recipes:** Per-dish VAT currently accepts a single rate rather than split VAT rates across beverage vs food components.
- **Unverified lipid attributions &amp; negative TPC confirmations:** `148` oils/fats hold `40` journal/organization strings (`only 1 with a year`), and `5` countries in `tpc_limits.js` (`MX`, `GB`, `IE`, `US`, `CA`) remain `confidence: 'literature'` (`†`) until direct primary statutes/attestations are archived.
- **Pending food safety module expansions:** Extended Gastronorm occupancy / container workflows and pathogen-preservation guidance (gated carefully by liability review).

---

## Italiano

### Sintesi

KitchenMetrics è una suite offline-first per ingegneria termica degli alimenti, food costing, sicurezza degli oli di frittura e tracciabilità HACCP, sviluppata a partire da dieci anni di lavoro come chef di cucina.

- **Piattaforme:** Android (`Kotlin` nativo `WebView` + Gradle, `minSdk 26`, `targetSdk 36`, `versionCode 28`) e iOS (`Capacitor ^8.5.0`, `IPHONEOS_DEPLOYMENT_TARGET 15.0`, build `25`), compilate dallo stesso identico core (`app/src/main/assets`).
- **Store e pubblicazione scientifica:**
  - Google Play: <https://play.google.com/store/apps/details?id=com.kitchenmetrics.app>
  - App Store: <https://apps.apple.com/app/id6802054330>
  - Zenodo (Sezioni piane e cavità): <https://doi.org/10.5281/zenodo.22747922>
- **Verifica automatica (`15/11/2026`):** `98` suite (`95` Node + `3` browser stub), `28.712` asserzioni superate, `0` fallite (`node tests/run_all.js`).

### Architettura e scelte tecniche

1. **Zero dipendenze applicative esterne a runtime.** L'app gira in puro HTML5, CSS3 e JavaScript ES6 (`~4 MB` su Google Play, `~7 MB` su App Store), senza framework pesanti né bundler a runtime (`Capacitor` gestisce il contenitore iOS).
2. **Privacy offline-first per sottrazione.** `AndroidManifest.xml` non dichiara **alcun permesso** (`uses-permission`, nemmeno `INTERNET`), disabilita il backup cloud Android (`allowBackup="false"`) e nessuna versione effettua chiamate di rete, telemetria o tracciamento.
3. **Suite unificata su `23` pannelli (`6` gruppi, `EN/IT/ES`).** Costi (`Food Cost`, `Ricette`, `Vault`), Fisica (`Database Lipidi`, `Analisi Frittura`, `Trasferimento Termico` con doppia cottura a 2 stadi e sezioni piane con cavità, `Congelamento`, `Righello`), `HACCP` (`Registri HACCP`, `Documenti`, `Registro Conformità`, `Pulizia e sanificazione`, `Magazzino e Lotti` in partita doppia con dossier PDF/CSV), `Igiene` (`Attrezzature`, `Fornitori`, `Operatori e Ruoli`, `Gastronorm e Utensili`, `Conservazione`, `Sicurezza alimentare`) e `Info`.
4. **Tracciabilità delle fonti (`documents.js`).** Ogni limite nazionale (`TPC_LIMITS`, `12` giurisdizioni di cui `4` vincolanti per legge) e ogni modello dichiara la propria fonte primaria (`50` documenti tracciati) e distingue apertamente tra legge, parere consultivo non vincolante (es. Circolare Min. Sanità n. 1/1991) e assenza non ancora attestata da testo primario (`†`).

### Debiti tecnici aperti

- **Copertura CREA vs USDA:** completamento progressivo dei profili nutrizionali CREA 2019 in affiancamento a USDA SR Legacy (`1.108` profili).
- **Aliquota IVA unica nei costi ricetta:** gestione attuale a singola aliquota per piatto anziché aliquote miste per componente.
- **Attribuzioni lipidiche e giurisdizioni `†`:** `148` oli riportano ancora `40` stringhe editoriali generiche (una sola con anno) e `5` giurisdizioni non hanno ancora conferma diretta sul testo primario (`MX`, `GB`, `IE`, `US`, `CA`).
- **Sviluppi futuri HACCP / Food Safety:** gestione avanzata occupazione contenitori Gastronorm e moduli informativi di sicurezza alimentare previa verifica legale.
