# Chemistry Lab — Android 0.3.0

An offline-first chemistry learning studio for Android 6.0 and newer.

## What is included
- Scrollable, color-coded 18-column periodic table with all 118 elements, search, approximate atomic masses and educational uses.
- 124 compound reference cards plus 118 element cards (242 total), searchable and filterable.
- Six interactive conceptual virtual demonstrations and six curated reaction concept cards. No arbitrary reaction predictions or human exposure simulation.
- Chemistry concepts, element symbols, and 13,806 ordered atomic-number comparison quiz variants; saved XP, answer progress and bookmarks.
- Approximate formula mass, molarity, normality and dilution-relationship calculators.
- Seven human anatomy/safety cards with a selectable illustrated body model.
- English/Hindi navigation and quiz prompts; much reference detail remains English.
- Offline data-only element quiz pack updates. See `study-packs/elements-v1.json`.

## APK
Use **Actions → Build Android APK**. Open the completed run and download `ChemistryLab-debug-apk`. Extract `app-debug.apk` from the ZIP. Debug build is an educational preview, not a production release.

## Update support
The app works without network access. To add a study pack without reinstalling, download a trusted JSON pack to the phone, open Updates, and import the file. Supported question types are `symbol` and `comparison`, based on atomic numbers. Version numbers must increase; app code is never imported. The sample pack contains five questions.

Android APK upgrades require the same application ID, matching signing key and greater version code. This project supports persistent signing using repository Actions secrets `CHEMLAB_KEYSTORE_BASE64`, `CHEMLAB_STORE_PASSWORD`, `CHEMLAB_KEY_ALIAS`, and `CHEMLAB_KEY_PASSWORD`. Store a private signing key safely outside the repository; never commit it. If these secrets are not configured, CI uses its debug key and in-place APK upgrades are not guaranteed. The first preview APK may use a different key.

## Calculator notes
Normality is calculated as molarity × entered n-factor. The dilution helper solves C1V1 = C2V2 when exactly one of four positive values is blank. These are classroom mathematics tools, not chemical preparation, dosing, or handling instructions.

## Verification
Run `node tests/core.test.cjs` for basic data, position, comparison-variant, formula parsing, and pack validation tests. GitHub Actions runs these checks before building.

## Scope
Learning models are illustrative, not experimentally validated simulations. A 500+ compound database has not yet been achieved. The 13,806 count is quiz variants, not verified chemical reactions. Content is educational, not a substitute for supervised practical work, safety data sheets, or medical help.
