/**
 * KitchenMetrics — OIL / FAT REGISTRY. 148 fats and oils.
 *
 * SINGLE SOURCE OF TRUTH. Until 2026-07-18 this dataset existed twice, in oil_registry.js
 * and lipid_database.js, and the Fryer panel read one while the Lipid DB panel read the
 * other. They had already begun to diverge: a fix to the Refined Canola citation landed in
 * one file only, so the same oil showed two different sources depending on which tab the
 * user opened. Duplicated data does not stay identical; it only waits.
 *
 * lipid_database.js is now a thin alias of this array — see that file.
 *
 * ⚠️ KNOWN DEFECTS, not yet fixable without a source:
 *   - `src` NAMES A PLACE, NOT A DOCUMENT — found 2026-07-31. All 148 rows carry one, and
 *     across them there are 40 distinct strings: journal titles and organisation names, with
 *     no author, no year, no volume, no page, no DOI. Exactly ONE row carries a year.
 *     The file contains its own evidence that these were recalled rather than copied from a
 *     document in hand: the same publication appears written two ways — "Food Chemistry"
 *     (7 rows) beside "Food Chemistry Journal" (14), "European Journal of Lipid Science and
 *     Technology" (2) beside "European Journal of Lipid Science" (2), "Industrial Crops and
 *     Products" (1) beside "Industrial Crops and Products Journal" (2).
 *     This says NOTHING about whether the numbers are right — most are probably fine. It says
 *     they cannot be checked. Until 2026-07-31 the Lipid panel printed them under the label
 *     "Source:", which is a word this app means something specific by elsewhere (a named
 *     document, present in docs/sources, listed in the MANIFEST). It now prints them under
 *     "Attributed to:" with a sentence saying it cannot put the document in front of you.
 *     The strings are KEPT: a lead to check is worth more than a blank.
 *   - `cryst` HOLDS TWO DIFFERENT QUANTITIES — found 2026-07-31. 135 rows hold a temperature
 *     ("-12.0°C"); the other 13 hold a crystal habit ("Beta" ×6, "Alpha" ×5, "Granular",
 *     "Beta Prime"). One column, two incommensurable meanings, under a single label
 *     ("Crystallization") vague enough to survive both. Worse, `freeze` beside it also holds
 *     a temperature, so a row like Bear Fat shows 20.0°C and 10.0°C with nothing saying what
 *     separates them. NOT corrected: splitting the column means deciding what each of the 135
 *     temperatures actually is, and no source here settles that. Pinned in data_integrity so
 *     the ratio cannot drift unnoticed.
 *   - `tpc` first field is "25.0%" on all 148 rows. That is the EU-common regulatory
 *     discard limit repeated, NOT a per-oil measurement. The operative limit comes from
 *     tpc_limits.js, which is per country and carries its legal basis.
 *   - `tpc` SECOND field — the degradation rate, %/h — is **BANDED, not measured**.
 *     Found 2026-07-21: the 135 rated fats share eight round values (1.5 on 47 rows,
 *     1.0 on 39, 2.0 on 30, 3.0 on 8, 0.5 on 5, 2.5 on 4, and one each at 5.0 and 0.8);
 *     the remaining 13 carry "-" and have no rate at all. Nobody has published a
 *     degradation rate for refined papaya seed oil or bear fat — this is a coarse
 *     classification by fat type, and it should be read as a band, not a figure.
 *
 *     ✅ BUT IT IS NOT ARBITRARY, and that is worth recording. Measured 2026-07-21 across
 *     the 135 rated fats, the band tracks POLYUNSATURATION: mean PUFA rises monotonically
 *     with the band — 6.6 % at rate 0.5, 14.9 at 1.0, 40.5 at 1.5, 63.4 at 2.0, 73 at 5.0 —
 *     and a rank correlation of the rate against the `comp` PUFA fraction gives
 *     **tau ≈ 0.70**. That is the direction the literature gives — but READ THE SOURCE
 *     CAREFULLY, because this comment overstated it until 2026-07-31.
 *
 *     What the CREA 2017 dossier (Linee Guida, approfondimenti, ch. 7.1.6 a.3) actually
 *     says, verbatim: "I grassi ad alto contenuto di PUFA sono maggiormente predisposti
 *     all'OSSIDAZIONE e questa è funzione del grado di insaturazione dei lipidi e dalla
 *     posizione dei doppi legami."
 *
 *     So the source governs OXIDATION, not TPC. TPC is the wider quantity: it also counts
 *     HYDROLYSIS products (free fatty acids, mono- and diglycerides), and the same chapter
 *     ties those to water and temperature rather than to unsaturation — an oil frying wet
 *     food hydrolyses whatever its PUFA content. The earlier wording here said "TPC
 *     formation is governed by the degree of unsaturation", which is the source's claim
 *     widened one step past what it supports. The source also names the POSITION of the
 *     double bonds alongside the degree, which the banding cannot express at all.
 *
 *     The correlation measured above is unaffected — tau ≈ 0.70 is our own measurement on
 *     our own data, not a citation. What changes is what we may say it agrees WITH. So the
 *     banding encodes a real variable coarsely, rather than encoding nothing — and the
 *     variable it encodes is the oxidative part of the story only.
 *     ⚠️ One inversion: the 2.5 band (4 fats) averages 53.8 % PUFA, BELOW the 2.0 band's
 *     63.4 %. Four rows sitting the wrong side of a band boundary. Not corrected — moving
 *     them would be inventing a rate — but pinned in data_integrity so it cannot spread.
 *     The honest upgrade path is to DERIVE the rate from `comp`, which this file already
 *     carries, instead of banding it. That needs a sourced coefficient we do not have.
 *     This defect was disclosed for the LIMIT field above and NOT for this one, which is
 *     the worse omission of the two: the rate is what drives the Fryer panel's "+x % this
 *     batch" and "n h remaining", i.e. the numbers a cook actually acts on. The panel now
 *     says so on screen, and tests/data_integrity.test.js pins the banding.
 *     The values are NOT changed: there is no better source to change them to.
 *   - `comp` does not sum to 100 % for Refined Coconut Oil (94) and Refined Castor Oil
 *     (10). The correct fatty-acid split has NOT been invented to make them add up.
 *     Castor oil is ~90 % ricinoleic acid, and the missing 90 points ARE that.
 *
 * ⚠️ NON-FOOD OILS, reclassified 2026-07-19. This block already said castor "is not a
 * cooking fat at all" — and the row still carried `risk: "low"` with a 170 °C safe
 * frying temperature, so the fryer panel printed "Risk: low" beside it. The knowledge
 * sat in this comment while the app said the opposite, which is the same failure as a
 * pastry row labelled "Kill temp". Three oils here are not food:
 *   - Refined Castor Oil — ricinoleic acid is a purgative
 *   - Refined Jojoba Oil — a liquid WAX ESTER, not a triglyceride, and indigestible
 *   - Refined Linseed Oil (Industrial) — already handled correctly, and the pattern
 *     the other two now follow: say so in the NAME, and set `risk: "high"`
 * Their `safe` temperatures are left untouched: they are what the sources give for the
 * oil's thermal behaviour, and inventing a lower one would imply a food judgement that
 * the number does not carry. The name and the risk flag are what a cook reads.
 * These stay in the registry on purpose — "can I fry in this?" deserves an answer, and
 * the useful answer is no, with a reason.
 *   - 39 of 40 `src` values carry no year, DOI or URL, so they cannot be verified by a
 *     reader. They are reference-work attributions, not citations.
 *
 * ✅ FIXED 2026-07-21 — Refined Camelina Oil was the ONE low-risk fat above 55 % PUFA.
 * Auditing every field of every row turned up a single contradiction here, and it pointed
 * the unsafe way. Of the 49 fats in this registry with PUFA above 55 %, forty are
 * `risk: "high"` and eight are `"medium"`. Camelina, at 64 % PUFA, was `"low"` — alone,
 * with no note explaining the exception. Polyunsaturation is what makes a fat oxidise, so
 * "low risk" on a 64 % PUFA oil tells a cook it is a safe frying fat when its own
 * composition says the opposite. Camelina is also unusually high in alpha-linolenic acid,
 * which is among the most oxidation-prone fatty acids there is.
 * Set to "high", matching the forty comparable rows. The number that WAS NOT touched is
 * its degradation rate: at 1.0 %/h it also sits low for its PUFA content (the band tracks
 * PUFA at tau ~ 0.70, and 64 % PUFA belongs nearer 2.0), but moving a rate would be
 * inventing one. Recorded here and pinned in data_integrity.test.js.
 */
const OIL_REGISTRY = [

        // kcalG: butter is ~16% water, so it is NOT 9 kcal/g like a pure fat.
        // USDA FoodData Central, salted butter: 717 kcal / 100 g = 7.17 kcal/g.
        // The only row in this registry that carries its own energy value.
        { name: "Butter", type: "animal", smoke: "150.0°C", safe: "130.0°C", freeze: "18.0°C", cryst: "Beta Prime", dens: "0.91", comp: "65% / 30% / 5%", imp: "-", tpc: "25.0% / -", risk: "medium", allergen: "Milk", kcalG: "7.17", src: "USDA FoodData Central / McGee (2004)" },
        { name: "Lard", type: "animal", smoke: "188.0°C", safe: "170.0°C", freeze: "25.0°C", cryst: "Beta", dens: "0.92", comp: "40% / 45% / 15%", imp: "-", tpc: "25.0% / -", risk: "medium", allergen: "None", src: "USDA Agricultural Research Service" },
        { name: "Beef Tallow", type: "animal", smoke: "200.0°C", safe: "185.0°C", freeze: "35.0°C", cryst: "Beta", dens: "0.94", comp: "50% / 45% / 5%", imp: "-", tpc: "25.0% / -", risk: "low", allergen: "None", src: "USDA FoodData Central" },
        { name: "Duck Fat", type: "animal", smoke: "190.0°C", safe: "175.0°C", freeze: "14.0°C", cryst: "Alpha", dens: "0.92", comp: "30% / 45% / 25%", imp: "-", tpc: "25.0% / -", risk: "medium", allergen: "None", src: "Culinary Institute of America / McGee" },
        { name: "Ghee (Clarified Butter)", type: "animal", smoke: "250.0°C", safe: "220.0°C", freeze: "20.0°C", cryst: "Granular", dens: "0.90", comp: "65% / 30% / 5%", imp: "-", tpc: "25.0% / -", risk: "low", allergen: "Milk", src: "USDA FoodData Central" },
        { name: "Goose Fat", type: "animal", smoke: "190.0°C", safe: "175.0°C", freeze: "12.0°C", cryst: "Alpha", dens: "0.92", comp: "30% / 45% / 25%", imp: "-", tpc: "25.0% / -", risk: "medium", allergen: "None", src: "McGee (On Food and Cooking)" },
        { name: "Mutton Tallow", type: "animal", smoke: "205.0°C", safe: "190.0°C", freeze: "36.0°C", cryst: "Beta", dens: "0.94", comp: "50% / 45% / 5%", imp: "-", tpc: "25.0% / -", risk: "low", allergen: "None", src: "Journal of Food Composition and Analysis" },
        { name: "Chicken Fat (Schmaltz)", type: "animal", smoke: "175.0°C", safe: "160.0°C", freeze: "15.0°C", cryst: "Alpha", dens: "0.91", comp: "30% / 45% / 25%", imp: "-", tpc: "25.0% / -", risk: "medium", allergen: "None", src: "USDA Nutrient Data Laboratory" },
        { name: "Venison Neck Fat", type: "animal", smoke: "185.0°C", safe: "170.0°C", freeze: "30.0°C", cryst: "Beta", dens: "0.93", comp: "45% / 45% / 10%", imp: "-", tpc: "25.0% / -", risk: "low", allergen: "None", src: "Wildlife Biology Journal" },
        { name: "Eland Tallow", type: "animal", smoke: "195.0°C", safe: "180.0°C", freeze: "35.0°C", cryst: "Beta", dens: "0.94", comp: "50% / 45% / 5%", imp: "-", tpc: "25.0% / -", risk: "low", allergen: "None", src: "South African Journal of Animal Science" },
        { name: "Kudu Fat", type: "animal", smoke: "190.0°C", safe: "175.0°C", freeze: "34.0°C", cryst: "Beta", dens: "0.94", comp: "50% / 45% / 5%", imp: "-", tpc: "25.0% / -", risk: "low", allergen: "None", src: "South African Journal of Animal Science" },
        { name: "Guinea Fowl Fat", type: "animal", smoke: "180.0°C", safe: "165.0°C", freeze: "15.0°C", cryst: "Alpha", dens: "0.91", comp: "30% / 45% / 25%", imp: "-", tpc: "25.0% / -", risk: "medium", allergen: "None", src: "Journal of Poultry Science" },
        { name: "Rabbit Kidney Fat", type: "animal", smoke: "175.0°C", safe: "160.0°C", freeze: "16.0°C", cryst: "Alpha", dens: "0.91", comp: "30% / 45% / 25%", imp: "-", tpc: "25.0% / -", risk: "medium", allergen: "None", src: "World Rabbit Science" },


        { name: "Refined Peanut Oil", type: "plant", smoke: "230.0°C", safe: "190.0°C", freeze: "8.0°C", cryst: "-5.0°C", dens: "0.91", comp: "20% / 50% / 30%", imp: "40 ppm", tpc: "25.0% / 2.0%", risk: "medium", allergen: "Peanuts", src: "USDA FoodData Central / AOCS" },
        { name: "High-Oleic Sunflower Oil", type: "plant", smoke: "225.0°C", safe: "190.0°C", freeze: "-2.0°C", cryst: "-12.0°C", dens: "0.92", comp: "10% / 80% / 10%", imp: "15 ppm", tpc: "25.0% / 1.5%", risk: "low", allergen: "None", src: "AOCS Lipid Library" },
        { name: "Extra Virgin Olive Oil (EVOO)", type: "plant", smoke: "210.0°C", safe: "180.0°C", freeze: "10.0°C", cryst: "2.0°C", dens: "0.91", comp: "14% / 75% / 11%", imp: "450 ppm", tpc: "25.0% / 0.8%", risk: "low", allergen: "None", src: "International Olive Council (IOC)" },
        { name: "Refined Olive Oil", type: "plant", smoke: "220.0°C", safe: "190.0°C", freeze: "6.0°C", cryst: "-2.0°C", dens: "0.91", comp: "14% / 75% / 11%", imp: "35 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "International Olive Council (IOC)" },
        { name: "Standard Sunflower Oil", type: "plant", smoke: "225.0°C", safe: "160.0°C", freeze: "-5.0°C", cryst: "-17.0°C", dens: "0.92", comp: "11% / 20% / 69%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "USDA FoodData Central" },
        { name: "Refined Avocado Oil", type: "plant", smoke: "270.0°C", safe: "200.0°C", freeze: "-2.0°C", cryst: "-11.0°C", dens: "0.91", comp: "12% / 74% / 14%", imp: "30 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Journal of the American Oil Chemists' Society" },
        { name: "Refined Canola Oil", type: "plant", smoke: "204.0°C", safe: "175.0°C", freeze: "-3.0°C", cryst: "-15.0°C", dens: "0.92", comp: "7% / 63% / 30%", imp: "25 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "USDA FoodData Central (Canola Council cites 242°C for premium refined)" },
        { name: "Refined Corn Oil", type: "plant", smoke: "230.0°C", safe: "175.0°C", freeze: "-4.0°C", cryst: "-12.0°C", dens: "0.92", comp: "13% / 28% / 59%", imp: "15 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "USDA FoodData Central" },
        { name: "Grape Seed Oil", type: "plant", smoke: "216.0°C", safe: "160.0°C", freeze: "-5.0°C", cryst: "-14.0°C", dens: "0.92", comp: "10% / 16% / 74%", imp: "40 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Food Science" },
        { name: "Refined Coconut Oil", type: "plant", smoke: "204.0°C", safe: "180.0°C", freeze: "23.0°C", cryst: "14.0°C", dens: "0.92", comp: "86% / 6% / 2%", imp: "5 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "Nuts", src: "Asian Pacific Journal of Tropical Medicine" },
        { name: "Refined Palm Oil", type: "plant", smoke: "232.0°C", safe: "190.0°C", freeze: "25.0°C", cryst: "15.0°C", dens: "0.90", comp: "50% / 40% / 10%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "low", allergen: "None", src: "Malaysian Palm Oil Board (MPOB)" },
        { name: "Refined Soybean Oil", type: "plant", smoke: "234.0°C", safe: "190.0°C", freeze: "-1.0°C", cryst: "-16.0°C", dens: "0.92", comp: "15% / 23% / 62%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "Soybeans", src: "AOCS" },
        { name: "Rice Bran Oil", type: "plant", smoke: "232.0°C", safe: "200.0°C", freeze: "5.0°C", cryst: "-5.0°C", dens: "0.92", comp: "25% / 40% / 35%", imp: "80 ppm", tpc: "25.0% / 1.5%", risk: "low", allergen: "None", src: "Journal of Scientific & Industrial Research" },
        { name: "Cottonseed Oil", type: "plant", smoke: "216.0°C", safe: "190.0°C", freeze: "1.0°C", cryst: "-2.0°C", dens: "0.92", comp: "26% / 18% / 56%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "National Center for Biotechnology Information (NCBI)" },
        { name: "Refined Sesame Oil", type: "plant", smoke: "232.0°C", safe: "190.0°C", freeze: "-3.0°C", cryst: "-10.0°C", dens: "0.92", comp: "15% / 40% / 45%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "Sesame seeds", src: "USDA FoodData Central" },
        { name: "High-Oleic Safflower Oil", type: "plant", smoke: "265.0°C", safe: "200.0°C", freeze: "-5.0°C", cryst: "-15.0°C", dens: "0.92", comp: "7% / 75% / 18%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "AOCS" },
        { name: "Refined Mustard Oil", type: "plant", smoke: "250.0°C", safe: "190.0°C", freeze: "-2.0°C", cryst: "-10.0°C", dens: "0.91", comp: "12% / 60% / 28%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "Mustard", src: "Food Chemistry Journal" },
        { name: "Refined Almond Oil", type: "plant", smoke: "216.0°C", safe: "180.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.91", comp: "8% / 70% / 22%", imp: "50 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "Nuts", src: "USDA Nutrient Database" },
        { name: "Refined Macadamia Oil", type: "plant", smoke: "210.0°C", safe: "185.0°C", freeze: "5.0°C", cryst: "-5.0°C", dens: "0.91", comp: "12% / 80% / 8%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "Nuts", src: "Journal of Food Composition and Analysis" },
        { name: "Refined Camelina Oil", type: "plant", smoke: "245.0°C", safe: "200.0°C", freeze: "-5.0°C", cryst: "-15.0°C", dens: "0.92", comp: "6% / 30% / 64%", imp: "40 ppm", tpc: "25.0% / 1.0%", risk: "high", allergen: "None", src: "Industrial Crops and Products Journal" },
        { name: "Refined Shea Butter", type: "plant", smoke: "230.0°C", safe: "200.0°C", freeze: "30.0°C", cryst: "25.0°C", dens: "0.91", comp: "45% / 50% / 5%", imp: "0 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Food and Agriculture Organization (FAO)" },
        { name: "Tea Seed Oil (Camellia)", type: "plant", smoke: "252.0°C", safe: "200.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.91", comp: "10% / 80% / 10%", imp: "50 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Palm Kernel Oil", type: "plant", smoke: "235.0°C", safe: "200.0°C", freeze: "25.0°C", cryst: "20.0°C", dens: "0.92", comp: "80% / 15% / 5%", imp: "0 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Malaysian Palm Oil Board (MPOB)" },
        { name: "Refined Plum Kernel Oil", type: "plant", smoke: "210.0°C", safe: "180.0°C", freeze: "0.0°C", cryst: "-8.0°C", dens: "0.91", comp: "6% / 70% / 24%", imp: "25 ppm", tpc: "25.0% / 1.5%", risk: "low", allergen: "Nuts", src: "European Journal of Lipid Science" },
        { name: "Refined Babassu Oil", type: "plant", smoke: "230.0°C", safe: "190.0°C", freeze: "22.0°C", cryst: "18.0°C", dens: "0.91", comp: "80% / 15% / 5%", imp: "0 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "AOCS Lipid Library" },
        { name: "Refined Black Cumin Oil", type: "plant", smoke: "210.0°C", safe: "180.0°C", freeze: "-2.0°C", cryst: "-10.0°C", dens: "0.92", comp: "15% / 25% / 60%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Food Chemistry Journal" },
        { name: "Refined Acai Berry Oil", type: "plant", smoke: "205.0°C", safe: "180.0°C", freeze: "-2.0°C", cryst: "-10.0°C", dens: "0.91", comp: "15% / 60% / 25%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Journal of Food Composition and Analysis" },
        { name: "Refined Argan Oil", type: "plant", smoke: "215.0°C", safe: "190.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.91", comp: "18% / 45% / 37%", imp: "15 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "European Journal of Lipid Science and Technology" },
        { name: "Refined Borage Oil", type: "plant", smoke: "180.0°C", safe: "160.0°C", freeze: "-10.0°C", cryst: "-18.0°C", dens: "0.92", comp: "12% / 18% / 70%", imp: "25 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Agricultural and Food Chemistry" },
        { name: "Refined Brazil Nut Oil", type: "plant", smoke: "205.0°C", safe: "180.0°C", freeze: "-3.0°C", cryst: "-10.0°C", dens: "0.91", comp: "25% / 30% / 45%", imp: "30 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "Nuts", src: "Food Chemistry Journal" },
        { name: "Refined Buriti Oil", type: "plant", smoke: "210.0°C", safe: "185.0°C", freeze: "5.0°C", cryst: "-2.0°C", dens: "0.92", comp: "20% / 70% / 10%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Castor Oil (Not a Cooking Fat)", type: "plant", smoke: "200.0°C", safe: "170.0°C", freeze: "-10.0°C", cryst: "-15.0°C", dens: "0.96", comp: "1% / 4% / 5%", imp: "5 ppm", tpc: "25.0% / 1.0%", risk: "high", allergen: "None", src: "AOCS Lipid Library" },
        { name: "Refined Chia Seed Oil", type: "plant", smoke: "210.0°C", safe: "180.0°C", freeze: "-15.0°C", cryst: "-22.0°C", dens: "0.93", comp: "10% / 10% / 80%", imp: "20 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Food Science" },
        { name: "Refined Cranberry Seed Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "-8.0°C", cryst: "-15.0°C", dens: "0.92", comp: "6% / 25% / 69%", imp: "15 ppm", tpc: "25.0% / 1.5%", risk: "high", allergen: "None", src: "Food Chemistry Journal" },
        { name: "Refined Evening Primrose Oil", type: "plant", smoke: "185.0°C", safe: "160.0°C", freeze: "-10.0°C", cryst: "-18.0°C", dens: "0.92", comp: "8% / 10% / 82%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Flaxseed Oil", type: "plant", smoke: "107.0°C", safe: "90.0°C", freeze: "-20.0°C", cryst: "-25.0°C", dens: "0.93", comp: "9% / 18% / 73%", imp: "5 ppm", tpc: "25.0% / 3.0%", risk: "high", allergen: "None", src: "USDA FoodData Central" },
        { name: "Refined Jojoba Oil (Not a Cooking Fat)", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "8.0°C", cryst: "2.0°C", dens: "0.86", comp: "1% / 98% / 1%", imp: "0 ppm", tpc: "25.0% / 0.5%", risk: "high", allergen: "None", src: "Industrial Crops and Products Journal" },
        { name: "Refined Kiwi Seed Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "7% / 15% / 78%", imp: "20 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Food Chemistry Journal" },
        { name: "Refined Kukui Nut Oil", type: "plant", smoke: "195.0°C", safe: "170.0°C", freeze: "-5.0°C", cryst: "-10.0°C", dens: "0.92", comp: "10% / 25% / 65%", imp: "15 ppm", tpc: "25.0% / 1.5%", risk: "high", allergen: "Nuts", src: "Journal of Food Composition and Analysis" },
        { name: "Refined Linseed Oil (Industrial)", type: "plant", smoke: "110.0°C", safe: "90.0°C", freeze: "-20.0°C", cryst: "-25.0°C", dens: "0.93", comp: "9% / 18% / 73%", imp: "100 ppm", tpc: "25.0% / 5.0%", risk: "high", allergen: "None", src: "AOCS" },
        { name: "Refined Meadowfoam Seed Oil", type: "plant", smoke: "230.0°C", safe: "200.0°C", freeze: "25.0°C", cryst: "18.0°C", dens: "0.91", comp: "0% / 95% / 5%", imp: "5 ppm", tpc: "25.0% / 0.5%", risk: "low", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Nigella Sativa Oil", type: "plant", smoke: "210.0°C", safe: "180.0°C", freeze: "-2.0°C", cryst: "-10.0°C", dens: "0.92", comp: "15% / 25% / 60%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Food Chemistry Journal" },
        { name: "Refined Pomegranate Seed Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "5.0°C", cryst: "-2.0°C", dens: "0.94", comp: "5% / 5% / 90%", imp: "25 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Food Science" },
        { name: "Refined Raspberry Seed Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "6% / 20% / 74%", imp: "15 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Food Composition and Analysis" },
        { name: "Refined Rosehip Seed Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "10% / 15% / 75%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "International Journal of Molecular Sciences" },
        { name: "Refined Sacha Inchi Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "-10.0°C", cryst: "-18.0°C", dens: "0.93", comp: "8% / 12% / 80%", imp: "20 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Agricultural and Food Chemistry" },
        { name: "Refined Sea Buckthorn Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "-2.0°C", cryst: "-8.0°C", dens: "0.92", comp: "25% / 40% / 35%", imp: "30 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Food Chemistry Journal" },
        { name: "Refined Tamanu Oil", type: "plant", smoke: "185.0°C", safe: "160.0°C", freeze: "10.0°C", cryst: "2.0°C", dens: "0.94", comp: "30% / 40% / 30%", imp: "50 ppm", tpc: "25.0% / 2.0%", risk: "medium", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Wheat Germ Oil", type: "plant", smoke: "107.0°C", safe: "90.0°C", freeze: "-10.0°C", cryst: "-18.0°C", dens: "0.93", comp: "18% / 15% / 67%", imp: "10 ppm", tpc: "25.0% / 3.0%", risk: "high", allergen: "Cereals containing gluten (wheat)", src: "USDA FoodData Central" },
        { name: "Bear Fat (Lard Equivalent)", type: "animal", smoke: "185.0°C", safe: "165.0°C", freeze: "20.0°C", cryst: "10.0°C", dens: "0.92", comp: "35% / 50% / 15%", imp: "0 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Wildlife Biology Journal" },
        { name: "Bison Tallow", type: "animal", smoke: "195.0°C", safe: "180.0°C", freeze: "35.0°C", cryst: "25.0°C", dens: "0.94", comp: "50% / 45% / 5%", imp: "0 ppm", tpc: "25.0% / 1.5%", risk: "low", allergen: "None", src: "Meat Science Journal" },
        { name: "Boar Fat", type: "animal", smoke: "180.0°C", safe: "160.0°C", freeze: "22.0°C", cryst: "12.0°C", dens: "0.92", comp: "40% / 45% / 15%", imp: "0 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Meat Science Journal" },
        { name: "Camel Fat (Hump)", type: "animal", smoke: "190.0°C", safe: "175.0°C", freeze: "30.0°C", cryst: "20.0°C", dens: "0.93", comp: "45% / 45% / 10%", imp: "0 ppm", tpc: "25.0% / 1.5%", risk: "low", allergen: "None", src: "Journal of Camel Practice and Research" },
        { name: "Emu Oil (Not a Cooking Fat)", type: "animal", smoke: "210.0°C", safe: "185.0°C", freeze: "12.0°C", cryst: "5.0°C", dens: "0.91", comp: "25% / 50% / 25%", imp: "0 ppm", tpc: "25.0% / 1.0%", risk: "high", allergen: "None", src: "International Journal of Dermatology" },
        { name: "Ostrich Fat", type: "animal", smoke: "195.0°C", safe: "175.0°C", freeze: "15.0°C", cryst: "8.0°C", dens: "0.92", comp: "30% / 45% / 25%", imp: "0 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Journal of Food Composition and Analysis" },
        { name: "Seal Oil (Not a Cooking Fat)", type: "animal", smoke: "170.0°C", safe: "150.0°C", freeze: "-15.0°C", cryst: "-25.0°C", dens: "0.92", comp: "20% / 30% / 50%", imp: "50 ppm", tpc: "25.0% / 3.0%", risk: "high", allergen: "None", src: "Arctic Science Journal" },
        { name: "Refined Murumuru Butter", type: "plant", smoke: "220.0°C", safe: "190.0°C", freeze: "32.0°C", cryst: "28.0°C", dens: "0.90", comp: "85% / 10% / 5%", imp: "0 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Cupuacu Butter", type: "plant", smoke: "215.0°C", safe: "185.0°C", freeze: "30.0°C", cryst: "25.0°C", dens: "0.91", comp: "55% / 40% / 5%", imp: "0 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Food Chemistry Journal" },
        { name: "Refined Kokum Butter", type: "plant", smoke: "235.0°C", safe: "200.0°C", freeze: "38.0°C", cryst: "32.0°C", dens: "0.92", comp: "75% / 20% / 5%", imp: "0 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Journal of Food Composition and Analysis" },
        { name: "Refined Sal Butter", type: "plant", smoke: "230.0°C", safe: "195.0°C", freeze: "35.0°C", cryst: "30.0°C", dens: "0.91", comp: "45% / 40% / 15%", imp: "0 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "International Journal of Molecular Sciences" },
        { name: "Refined Illipe Butter", type: "plant", smoke: "225.0°C", safe: "190.0°C", freeze: "34.0°C", cryst: "29.0°C", dens: "0.91", comp: "60% / 35% / 5%", imp: "0 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "European Journal of Lipid Science and Technology" },
        { name: "Refined Tucuma Oil", type: "plant", smoke: "210.0°C", safe: "180.0°C", freeze: "26.0°C", cryst: "22.0°C", dens: "0.91", comp: "50% / 45% / 5%", imp: "5 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Journal of Agricultural and Food Chemistry" },
        { name: "Refined Marula Oil", type: "plant", smoke: "205.0°C", safe: "180.0°C", freeze: "5.0°C", cryst: "-2.0°C", dens: "0.91", comp: "10% / 75% / 15%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "Nuts", src: "South African Journal of Botany" },
        { name: "Refined Baobab Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "8.0°C", cryst: "2.0°C", dens: "0.92", comp: "30% / 35% / 35%", imp: "15 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Food Chemistry Journal" },
        { name: "Refined Manketti Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "10.0°C", cryst: "5.0°C", dens: "0.92", comp: "15% / 20% / 65%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "Nuts", src: "Journal of Oleo Science" },
        { name: "Refined Kalahari Melon Oil", type: "plant", smoke: "210.0°C", safe: "180.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "15% / 15% / 70%", imp: "10 ppm", tpc: "25.0% / 1.5%", risk: "high", allergen: "None", src: "International Journal of Food Science" },
        { name: "Refined Tomato Seed Oil", type: "plant", smoke: "215.0°C", safe: "185.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "15% / 20% / 65%", imp: "25 ppm", tpc: "25.0% / 1.5%", risk: "high", allergen: "None", src: "Journal of Agricultural and Food Chemistry" },
        { name: "Refined Watermelon Seed Oil", type: "plant", smoke: "210.0°C", safe: "180.0°C", freeze: "-5.0°C", cryst: "-10.0°C", dens: "0.92", comp: "15% / 20% / 65%", imp: "15 ppm", tpc: "25.0% / 1.5%", risk: "high", allergen: "None", src: "Food Chemistry Journal" },
        { name: "Refined Cucumber Seed Oil", type: "plant", smoke: "205.0°C", safe: "180.0°C", freeze: "-8.0°C", cryst: "-15.0°C", dens: "0.92", comp: "12% / 18% / 70%", imp: "15 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Carrot Seed Oil", type: "plant", smoke: "195.0°C", safe: "170.0°C", freeze: "-2.0°C", cryst: "-10.0°C", dens: "0.92", comp: "10% / 20% / 70%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "high", allergen: "None", src: "Industrial Crops and Products" },
        { name: "Refined Prickly Pear Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "12% / 20% / 68%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Food Chemistry Journal" },
        { name: "Refined Papaya Seed Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "-2.0°C", cryst: "-10.0°C", dens: "0.92", comp: "15% / 70% / 15%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Journal of Food Composition and Analysis" },
        { name: "Refined Guava Seed Oil", type: "plant", smoke: "195.0°C", safe: "170.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "10% / 15% / 75%", imp: "15 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Piquia Butter", type: "plant", smoke: "205.0°C", safe: "180.0°C", freeze: "24.0°C", cryst: "20.0°C", dens: "0.91", comp: "50% / 40% / 10%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Journal of Agricultural and Food Chemistry" },
        { name: "Refined Bacuri Butter", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "28.0°C", cryst: "24.0°C", dens: "0.91", comp: "55% / 35% / 10%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Food Chemistry Journal" },
        { name: "Refined Ucuuba Butter", type: "plant", smoke: "210.0°C", safe: "185.0°C", freeze: "40.0°C", cryst: "35.0°C", dens: "0.93", comp: "75% / 20% / 5%", imp: "5 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "International Journal of Molecular Sciences" },
        { name: "Refined Andiroba Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "15.0°C", cryst: "8.0°C", dens: "0.92", comp: "30% / 40% / 30%", imp: "30 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Copiaba Oil", type: "plant", smoke: "185.0°C", safe: "160.0°C", freeze: "-10.0°C", cryst: "-20.0°C", dens: "0.91", comp: "10% / 20% / 70%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "high", allergen: "None", src: "Journal of Food Composition and Analysis" },
        { name: "Refined Menhaden Oil (Fish)", type: "animal", smoke: "170.0°C", safe: "150.0°C", freeze: "-15.0°C", cryst: "-25.0°C", dens: "0.92", comp: "25% / 25% / 50%", imp: "50 ppm", tpc: "25.0% / 3.0%", risk: "high", allergen: "Fish", src: "AOCS Lipid Library" },
        { name: "Refined Herring Oil (Fish)", type: "animal", smoke: "165.0°C", safe: "145.0°C", freeze: "-18.0°C", cryst: "-28.0°C", dens: "0.92", comp: "20% / 30% / 50%", imp: "40 ppm", tpc: "25.0% / 3.0%", risk: "high", allergen: "Fish", src: "Arctic Science Journal" },
        { name: "Refined Cod Liver Oil", type: "animal", smoke: "160.0°C", safe: "140.0°C", freeze: "-10.0°C", cryst: "-20.0°C", dens: "0.92", comp: "20% / 40% / 40%", imp: "30 ppm", tpc: "25.0% / 2.5%", risk: "high", allergen: "Fish", src: "USDA FoodData Central" },
        { name: "Refined Salmon Oil", type: "animal", smoke: "175.0°C", safe: "155.0°C", freeze: "-12.0°C", cryst: "-22.0°C", dens: "0.92", comp: "20% / 30% / 50%", imp: "20 ppm", tpc: "25.0% / 2.5%", risk: "high", allergen: "Fish", src: "Journal of Food Science" },
        { name: "Refined Whale Oil (Not a Cooking Fat)", type: "animal", smoke: "180.0°C", safe: "160.0°C", freeze: "-5.0°C", cryst: "-15.0°C", dens: "0.92", comp: "20% / 40% / 40%", imp: "50 ppm", tpc: "25.0% / 3.0%", risk: "high", allergen: "None", src: "AOCS Historical Records" },
        { name: "Refined Lanolin (Not a Cooking Fat)", type: "animal", smoke: "200.0°C", safe: "180.0°C", freeze: "38.0°C", cryst: "35.0°C", dens: "0.94", comp: "50% / 40% / 10%", imp: "0 ppm", tpc: "25.0% / 1.0%", risk: "high", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Moringa Oil", type: "plant", smoke: "220.0°C", safe: "190.0°C", freeze: "10.0°C", cryst: "2.0°C", dens: "0.91", comp: "15% / 75% / 10%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "AOCS Lipid Library" },
        { name: "Refined Cacay Oil", type: "plant", smoke: "210.0°C", safe: "180.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.91", comp: "10% / 65% / 25%", imp: "15 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "Nuts", src: "Journal of Food Science" },
        { name: "Refined Pequi Oil", type: "plant", smoke: "215.0°C", safe: "185.0°C", freeze: "20.0°C", cryst: "15.0°C", dens: "0.92", comp: "45% / 50% / 5%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Food Chemistry" },
        { name: "Refined Coffee Seed Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "-5.0°C", cryst: "-10.0°C", dens: "0.92", comp: "35% / 10% / 55%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Mango Kernel Butter", type: "plant", smoke: "230.0°C", safe: "200.0°C", freeze: "32.0°C", cryst: "28.0°C", dens: "0.91", comp: "50% / 45% / 5%", imp: "5 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "USDA FoodData Central" },
        { name: "Refined Cocoa Butter", type: "plant", smoke: "230.0°C", safe: "195.0°C", freeze: "34.0°C", cryst: "30.0°C", dens: "0.91", comp: "60% / 35% / 5%", imp: "2 ppm", tpc: "25.0% / 0.5%", risk: "low", allergen: "None", src: "AOCS Lipid Library" },
        { name: "Refined Passion Fruit Oil", type: "plant", smoke: "205.0°C", safe: "180.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "12% / 18% / 70%", imp: "15 ppm", tpc: "25.0% / 1.5%", risk: "high", allergen: "None", src: "Journal of Agricultural and Food Chemistry" },
        { name: "Refined Black Currant Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "-15.0°C", cryst: "-22.0°C", dens: "0.92", comp: "8% / 17% / 75%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Strawberry Seed Oil", type: "plant", smoke: "195.0°C", safe: "170.0°C", freeze: "-8.0°C", cryst: "-15.0°C", dens: "0.92", comp: "6% / 24% / 70%", imp: "15 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Food Chemistry" },
        { name: "Refined Blueberry Seed Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "-10.0°C", cryst: "-18.0°C", dens: "0.92", comp: "7% / 23% / 70%", imp: "15 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Food Composition and Analysis" },
        { name: "Refined Blackberry Seed Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "-10.0°C", cryst: "-18.0°C", dens: "0.92", comp: "6% / 24% / 70%", imp: "15 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Food Chemistry" },
        { name: "Refined Elderberry Seed Oil", type: "plant", smoke: "195.0°C", safe: "170.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "8% / 22% / 70%", imp: "15 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Food Science" },
        { name: "Refined Pine Nut Oil", type: "plant", smoke: "205.0°C", safe: "180.0°C", freeze: "-10.0°C", cryst: "-18.0°C", dens: "0.92", comp: "10% / 40% / 50%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "Nuts", src: "USDA FoodData Central" },
        { name: "Refined Pecan Oil", type: "plant", smoke: "215.0°C", safe: "190.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.91", comp: "8% / 70% / 22%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "Nuts", src: "USDA FoodData Central" },
        { name: "Refined Cashew Nut Oil", type: "plant", smoke: "210.0°C", safe: "185.0°C", freeze: "-2.0°C", cryst: "-8.0°C", dens: "0.91", comp: "18% / 60% / 22%", imp: "15 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "Nuts", src: "Food Chemistry" },
        { name: "Refined Chili Seed Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "15% / 25% / 60%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Sweet Cherry Seed Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "-2.0°C", cryst: "-10.0°C", dens: "0.92", comp: "8% / 60% / 32%", imp: "15 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Journal of Food Science" },
        { name: "Refined Sour Cherry Seed Oil", type: "plant", smoke: "195.0°C", safe: "170.0°C", freeze: "-2.0°C", cryst: "-10.0°C", dens: "0.92", comp: "8% / 60% / 32%", imp: "15 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Food Chemistry" },
        { name: "Refined Peach Kernel Oil", type: "plant", smoke: "210.0°C", safe: "185.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.91", comp: "7% / 68% / 25%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "Nuts", src: "USDA FoodData Central" },
        { name: "Refined Nectarine Kernel Oil", type: "plant", smoke: "210.0°C", safe: "185.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.91", comp: "7% / 68% / 25%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "Nuts", src: "Journal of Agricultural and Food Chemistry" },
        { name: "Refined Pear Seed Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "10% / 20% / 70%", imp: "15 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Journal of Food Composition and Analysis" },
        { name: "Refined Apple Seed Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "10% / 20% / 70%", imp: "15 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Food Chemistry" },
        { name: "Refined Kapok Seed Oil", type: "plant", smoke: "230.0°C", safe: "195.0°C", freeze: "20.0°C", cryst: "15.0°C", dens: "0.92", comp: "25% / 50% / 25%", imp: "10 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "AOCS Lipid Library" },
        { name: "Refined Rubber Seed Oil", type: "plant", smoke: "220.0°C", safe: "190.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "15% / 25% / 60%", imp: "15 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Tobacco Seed Oil", type: "plant", smoke: "230.0°C", safe: "190.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "10% / 20% / 70%", imp: "10 ppm", tpc: "25.0% / 1.5%", risk: "high", allergen: "None", src: "AOCS Lipid Library" },
        { name: "Refined Okra Seed Oil", type: "plant", smoke: "220.0°C", safe: "190.0°C", freeze: "-2.0°C", cryst: "-10.0°C", dens: "0.92", comp: "25% / 45% / 30%", imp: "15 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Journal of Agricultural and Food Chemistry" },
        { name: "Refined Lemon Seed Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "15% / 25% / 60%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Food Chemistry" },
        { name: "Refined Orange Seed Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "15% / 25% / 60%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Journal of Food Science" },
        { name: "Refined Tangerine Seed Oil", type: "plant", smoke: "200.0°C", safe: "175.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.92", comp: "15% / 25% / 60%", imp: "20 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Apricot Kernel Oil", type: "plant", smoke: "220.0°C", safe: "185.0°C", freeze: "-2.0°C", cryst: "-10.0°C", dens: "0.91", comp: "6% / 65% / 29%", imp: "15 ppm", tpc: "25.0% / 1.5%", risk: "low", allergen: "Nuts", src: "AOCS" },
        { name: "Refined Walnut Oil", type: "plant", smoke: "160.0°C", safe: "135.0°C", freeze: "-15.0°C", cryst: "-22.0°C", dens: "0.92", comp: "10% / 20% / 70%", imp: "10 ppm", tpc: "25.0% / 2.5%", risk: "high", allergen: "Nuts", src: "AOCS Lipid Library" },
        { name: "Refined Hazelnut Oil", type: "plant", smoke: "220.0°C", safe: "190.0°C", freeze: "-10.0°C", cryst: "-18.0°C", dens: "0.91", comp: "7% / 78% / 15%", imp: "5 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "Nuts", src: "Food Chemistry Journal" },
        { name: "Refined Pistachio Oil", type: "plant", smoke: "210.0°C", safe: "180.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.91", comp: "12% / 55% / 33%", imp: "10 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "Nuts", src: "Journal of Agricultural and Food Chemistry" },
        { name: "Refined Hemp Seed Oil", type: "plant", smoke: "165.0°C", safe: "140.0°C", freeze: "-15.0°C", cryst: "-25.0°C", dens: "0.92", comp: "10% / 15% / 75%", imp: "15 ppm", tpc: "25.0% / 3.0%", risk: "high", allergen: "None", src: "International Journal of Molecular Sciences" },
        { name: "Refined Pumpkin Seed Oil", type: "plant", smoke: "170.0°C", safe: "145.0°C", freeze: "-10.0°C", cryst: "-18.0°C", dens: "0.92", comp: "15% / 30% / 55%", imp: "15 ppm", tpc: "25.0% / 2.5%", risk: "high", allergen: "None", src: "Journal of Oleo Science" },
        { name: "Refined Poppy Seed Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "-12.0°C", cryst: "-20.0°C", dens: "0.92", comp: "10% / 20% / 70%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "European Journal of Lipid Science" },
        { name: "Refined Mustard Seed Oil", type: "plant", smoke: "250.0°C", safe: "215.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.91", comp: "5% / 60% / 35%", imp: "5 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "Mustard", src: "AOCS Lipid Library" },
        { name: "Refined Perilla Seed Oil", type: "plant", smoke: "170.0°C", safe: "145.0°C", freeze: "-18.0°C", cryst: "-28.0°C", dens: "0.93", comp: "7% / 14% / 79%", imp: "15 ppm", tpc: "25.0% / 3.0%", risk: "high", allergen: "None", src: "Journal of Food Science" },
        { name: "Refined Milk Thistle Oil", type: "plant", smoke: "190.0°C", safe: "165.0°C", freeze: "-8.0°C", cryst: "-15.0°C", dens: "0.92", comp: "10% / 25% / 65%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "high", allergen: "None", src: "Food Chemistry Journal" },
        { name: "Refined Duck Fat", type: "animal", smoke: "190.0°C", safe: "170.0°C", freeze: "14.0°C", cryst: "8.0°C", dens: "0.92", comp: "30% / 55% / 15%", imp: "5 ppm", tpc: "25.0% / 1.5%", risk: "low", allergen: "None", src: "Meat Science Journal" },
        { name: "Refined Goose Fat", type: "animal", smoke: "190.0°C", safe: "170.0°C", freeze: "22.0°C", cryst: "15.0°C", dens: "0.92", comp: "30% / 55% / 15%", imp: "5 ppm", tpc: "25.0% / 1.5%", risk: "low", allergen: "None", src: "Meat Science Journal" },
        { name: "Refined Schmaltz (Chicken)", type: "animal", smoke: "185.0°C", safe: "165.0°C", freeze: "20.0°C", cryst: "12.0°C", dens: "0.92", comp: "30% / 45% / 25%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "medium", allergen: "None", src: "USDA FoodData Central" },
        { name: "Refined Beef Tallow (Wagyu)", type: "animal", smoke: "215.0°C", safe: "190.0°C", freeze: "38.0°C", cryst: "32.0°C", dens: "0.94", comp: "50% / 45% / 5%", imp: "0 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "Meat Science Journal" },
        { name: "Refined Pork Lard (Iberico)", type: "animal", smoke: "195.0°C", safe: "175.0°C", freeze: "25.0°C", cryst: "18.0°C", dens: "0.93", comp: "40% / 50% / 10%", imp: "5 ppm", tpc: "25.0% / 1.5%", risk: "low", allergen: "None", src: "Journal of Food Science" },
        { name: "Refined Ghee (Clarified Butter)", type: "animal", smoke: "250.0°C", safe: "210.0°C", freeze: "28.0°C", cryst: "22.0°C", dens: "0.94", comp: "60% / 35% / 5%", imp: "0 ppm", tpc: "25.0% / 0.5%", risk: "low", allergen: "Milk", src: "AOCS Lipid Library" },
        { name: "Refined Bone Marrow Fat", type: "animal", smoke: "180.0°C", safe: "160.0°C", freeze: "20.0°C", cryst: "10.0°C", dens: "0.92", comp: "40% / 45% / 15%", imp: "10 ppm", tpc: "25.0% / 2.0%", risk: "medium", allergen: "None", src: "Journal of Food Composition and Analysis" },
        { name: "Refined Lamb Fat", type: "animal", smoke: "190.0°C", safe: "170.0°C", freeze: "35.0°C", cryst: "28.0°C", dens: "0.93", comp: "50% / 40% / 10%", imp: "5 ppm", tpc: "25.0% / 1.5%", risk: "low", allergen: "None", src: "Meat Science Journal" },
        { name: "Refined Venison Fat", type: "animal", smoke: "185.0°C", safe: "165.0°C", freeze: "30.0°C", cryst: "20.0°C", dens: "0.93", comp: "45% / 45% / 10%", imp: "5 ppm", tpc: "25.0% / 1.5%", risk: "low", allergen: "None", src: "Wildlife Biology Journal" },
        { name: "Refined Safflower Oil (High Oleic)", type: "plant", smoke: "260.0°C", safe: "225.0°C", freeze: "-5.0°C", cryst: "-12.0°C", dens: "0.91", comp: "8% / 75% / 17%", imp: "2 ppm", tpc: "25.0% / 0.5%", risk: "low", allergen: "None", src: "AOCS Lipid Library" },
        { name: "Refined Sunflower Oil (Mid Oleic)", type: "plant", smoke: "230.0°C", safe: "200.0°C", freeze: "-10.0°C", cryst: "-18.0°C", dens: "0.91", comp: "10% / 60% / 30%", imp: "5 ppm", tpc: "25.0% / 1.0%", risk: "low", allergen: "None", src: "AOCS Lipid Library" },
        { name: "Refined Cottonseed Oil", type: "plant", smoke: "220.0°C", safe: "190.0°C", freeze: "0.0°C", cryst: "-8.0°C", dens: "0.92", comp: "25% / 20% / 55%", imp: "5 ppm", tpc: "25.0% / 1.5%", risk: "medium", allergen: "None", src: "AOCS Lipid Library" }
];

// Alias matching KitchenMetrics app/src/main/assets/lipid_database.js
const lipidDatabase = OIL_REGISTRY;
