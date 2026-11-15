# Changelog

All notable engineering milestones and releases reflected in the live Google Play (`com.kitchenmetrics.app`) and App Store (`id6802054330`) builds through **`v1.9.8` (`2026-11-15`)**.

---

## `[1.9.8]` — 2026-10 / 2026-11 (Android build `28` · iOS build `25`)

- **HACCP Registers &amp; Food Safety Workflow (`gRec` &amp; `gHyg` split):** Dedicated navigation separation between operational **HACCP registers** and reference **Hygiene** registries across `23` panels / `6` groups.
- **Document &amp; Deadline Governance:** Deadline alert banner, daily Recorded / Pending / Compliance KPIs, macro-area document selector, custom manual header + procedure template builder, soft-delete with mandatory reason, and cadence deadline change audit log.
- **Hygiene &amp; Traceability Modules:**
  - **Double-Entry Stock Ledger:** Real-time IN/OUT balance per lot batch, auto-flagged exhausted lots, clickable `Lot ↔ Supplier + DDT` provenance links, printable `[Dossier]`, and CSV/PDF exports.
  - **Dedicated Registries:** Approved Suppliers, Equipment Registry, Cleaning &amp; Sanitising (storage location, `SDS on file`, numeric contact time in min/hours, compressed optional sheet photo viewer), and non-login Operators &amp; Roles.
  - **Food Safety, Storage &amp; Cookware Panels:** Structured danger-zone &amp; FDA Appendix 4 guidance, `use-by` vs `best-before` storage card, clinical pathogen sheets, and Gastronorm + vessel capacity planner.
- **Sequential 2-Stage Double Cooking Engine:** Coupled 1D finite-difference radial temperature solver transferring Stage 1 shell-to-core heat gradients directly into Stage 2 (boil/sous-vide -> oven/fryer, etc.) with full EN/IT/ES i18n and safety max-time guards.
- **Full Local Backup &amp; Restore:** Exports and restores all `17` persistent application Store keys plus encrypted client Vault workspaces strictly to device files.

## `[1.9.7]` — 2026-10-09 (Android build `26/27` · iOS `1.9.7`)

- Cross-store feature parity between Google Play and App Store builds; single-pass closed-form acceleration for cavity-band search (`~20–500x` faster convergence with identical bounds), Gastronorm 3D/catalogue panel, Allergens summary card, iOS viewport overflow fixes, and background state-flush parity.

## `[1.9.5]` — 2026-09-13 / 2026-09-26 (Android builds `21–25` · iOS `1.0.2–1.9.5`)

- **Zenodo Method Publication ([DOI `10.5281/zenodo.22747922`](https://doi.org/10.5281/zenodo.22747922)):** Plane-sections &amp; oblate-ellipsoid hollow-cavity model for whole poultry cooking and freezing (`asymmetric_wall_freeze.js`), supporting both measured cross-sections and weight-only deduced carcass geometry.
- **Fryer Kinetics &amp; Honest Limits:** Food-load TPC modifier (`B11`), butter evaporation note on Atwater calories, and explicit ceiling/conduction disclaimers (`B8/B9`).
- **EU DG SANTE Written Attestation (`2026-09-02`):** Incorporated Ref. `Ares(2026)8441793` confirming no EU statutory TPC maximum exists (`documents.js`).
- **Shared PDF Export Engine:** Added PDF export to Heat Transfer, Fryer Analyzer, and Freezing alongside Food Cost, tested on iOS share sheet &amp; Android print bridge.

## `[1.9.4]` — 2026-08-23 (Android build `20`)

- **Lipid Energy (`kcal/ml`) &amp; Food Composition Display:** Shows Atwater energy per millilitre (accounting for butter moisture `7.17 kcal/g`) in `Lipid DB`, plus macronutrient breakdown per `100 g` on Cooking and Freezing.
- **iOS Launch &amp; Shared Web Core (`1.0` -> `1.0.1`):** Initial App Store approval (`id6802054330`) wired via Capacitor (`webDir = app/src/main/assets`), iOS file-export share sheet fix, `localStorage` durability mirror, and listbox-on-iOS rendering fix.

## `[1.9.3]` — 2026-08-17 (Android build `19`)

- **Poultry Target Correction (`+11 °C` safety fix):** Reclassified `15` game/poultry bird targets (`pheasant`, `partridge`, `grouse`, `pigeon`, `squab`) under FDA Food Code poultry (`74 °C`) rather than farmed game (`63 °C`) after re-verifying the Code clause.

## `[1.9.1] – [1.9.2]` — 2026-08 (Android builds `17–18`)

- **ASHRAE Table Audit Confirmation:** Clarified exact match on `37/38` Choi–Okos coefficients and documented the confirmed typographical discrepancy on water density at high temperatures.
- **Visual Overhaul:** Replaced warm light terracotta palette with high-contrast dark/scientific-blue &amp; slate UI across mobile viewports, aligned EN/IT/ES UI strings, and added provenance badges (`official`, `attested`, `literature †`).

## `[1.8.0] – [1.9.0]` — 2026-07 / Early 2026-08

- Initial Google Play production release (`2026-08-07`): USAR-aligned Full Unit Costing &amp; Multi-line Recipes, Client Vault, Deep-Fat Fryer TPC &amp; Jurisdiction table (including full primary reading of Italian Circular No. 1/1991 and Swiss/Spanish/Argentine/Chilean statutes), Fourier Transient Heat Transfer + Bigelow 6.0-log Lethality, Pham (`1986`) Freezing Time, and single-source `OIL_REGISTRY` (`148` oils).
