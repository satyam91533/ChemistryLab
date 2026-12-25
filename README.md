# Chemistry Lab — Android 0.8.4

An offline-first chemistry learning studio for Android 6.0 and newer.

## What is included
- Scrollable, color-coded 18-column periodic table with all 118 elements, search, approximate atomic masses and educational uses.
- 579 compound/formula reference cards (179 existing and newly added compound/mineral/polymer-unit references plus 400 distinct ordered dipeptide formula models) and 118 element cards; paginated, searchable, and filterable. The dipeptides are structural classroom examples, not independently verified practical reactions.
- Offline WebGL 3D virtual beaker with corrected world-space transforms, drag-to-rotate, stir and visual temperature controls, pinch/wheel zoom, two-substance add controls, and 8 curated reaction-reference visual models. This is a 3D educational visualization, not a validated molecular dynamics engine. Nine guided conceptual demonstrations remain secondary. The two-substance lookup reports unknown/insufficient data for unlisted pairs; it does not predict reactions.
- Human-body learning now includes normal physiology plus high-level hazard-awareness cards for carbon monoxide, lead, ethanol and corrosive substances. It is not a dose, exposure or diagnosis simulator.
- Chemistry concepts, element symbols, and 13,806 ordered atomic-number comparison quiz variants; saved XP, answer progress and bookmarks.
- Approximate formula mass, molarity, normality and dilution-relationship calculators.
- Seven human anatomy/safety cards, six normal physiology chemistry lessons with organ highlights, and a selectable illustrated body model.
- English/Hindi navigation, periodic table element names and uses, family filters and comparison, virtual lesson text, body anatomy and quiz prompts. Compound names and detailed reference content remain partly English.
- Offline data-only quiz pack updates, manual import, and optional HTTPS check at launch. Nine lesson-specific practical notebooks are saved locally. See `study-packs/latest.json`.

## 0.8.2 — 1,000 tripeptide formula models
- Added 1,000 deterministic tripeptide sequence formula models for offline composition learning. Each is explicitly labeled as a theoretical formula model, not an experimentally verified isolated compound.
- The chemical library now contains 1,500+ cards; periodic-table element data and the existing 8 classroom reaction records remain separate.

## 0.8.1 — animated 3D experiment controls
- Added animated liquid movement, orbiting suspended particles and rising gas bubbles to the WebGL beaker preview.
- Substance A and B add buttons now update the UI state; changing either selected substance clears the previous run so stale contents cannot be mistaken for the new pair.

## 0.8.0 — experiment reset and selection safety
- Added an explicit Empty Beaker control so a learner can reset the visual experiment without leaving the simulator.
- Changing either selected substance now clears the previous beaker state, result and equation; both current selections must be added again.
- Mission shortcuts visibly mark both substances as added before running.
- The simulator selectors now include the offline compound-reference library as well as the curated mission substances. Only the small curated reaction set has known visual outcomes; unlisted pairs are explicitly reported as unknown rather than guessed.

## 0.7.0 3D simulator\nThe main simulator now renders a real-time WebGL 3D beaker locally without a network dependency. Users can rotate the beaker, zoom, add both selected substances, and run only a curated reaction record. Bubbles/precipitate are illustrative visuals tied to the selected reference category. Unsupported WebGL devices show a fallback message; physical device compatibility still needs testing.\n\n## APK
Use **Actions → Build Android APK**. Open the completed run and download `ChemistryLab-debug-apk`. Extract `app-debug.apk` from the ZIP. Debug build is an educational preview, not a production release.

## Update support
All bundled content works without network access. Updates can download the latest question pack from the project's fixed HTTPS raw GitHub URL or import a trusted local JSON file. The update bridge does not allow arbitrary URLs, redirects, or code downloads, caps input at 250 KB, and uses strict schema validation; only `symbol` and `comparison` records are accepted. A newer version is required, and the old pack is retained on failure. The v2 pack has 177 questions; the original five-question sample is also retained. HTTPS authenticates the transport, not a separate release signature. Offline operation remains available when internet is unavailable.

Android APK upgrades require the same application ID, matching signing key and greater version code. This project supports persistent signing using repository Actions secrets `CHEMLAB_KEYSTORE_BASE64`, `CHEMLAB_STORE_PASSWORD`, `CHEMLAB_KEY_ALIAS`, and `CHEMLAB_KEY_PASSWORD`. Store a private signing key safely outside the repository; never commit it. If these secrets are not configured, CI uses its debug key and in-place APK upgrades are not guaranteed. The first preview APK may use a different key.

## Calculator notes
Normality is calculated as molarity × entered n-factor. The dilution helper solves C1V1 = C2V2 when exactly one of four positive values is blank. These are classroom mathematics tools, not chemical preparation, dosing, or handling instructions.

## Reference notes
- IUPAC periodic table: https://iupac.org/what-we-do/periodic-table-of-elements/
- IUPAC Gold Book, peptide structural definition: https://goldbook.iupac.org/terms/view/P04479
- The dipeptide examples use elementary formula arithmetic for neutral, unmodified linear molecules; they are not synthesis directions.

## Verification
Run `node tests/core.test.cjs` for basic data, position, comparison-variant, formula parsing, and pack validation tests. Run `node tests/ui-smoke.test.cjs` for a mock-DOM test of the UI and update state. GitHub Actions runs both checks before building; these are not real-device or layout tests.

## Scope
Learning models are illustrative, not experimentally validated simulations. The library exceeds 500 educational reference cards, predominantly because 400 are calculated dipeptide sequence/formula models rather than curated independent use profiles. No arbitrary mixing or human-exposure prediction is offered. The 13,806 count is quiz variants, not verified chemical reactions. Content is educational, not a substitute for supervised practical work, safety data sheets, or medical help.


## 0.5.0 scope note
The reaction lookup contains eight curated example records, not 10,000 verified reactions. The body section is an educational organ/chemical-impact reference, not a realistic exposure simulator. The chemical library still contains generated dipeptide formula models among its 579 cards, so the count is not 579 independently curated compounds. Full Hindi translation, secure signed content manifests, a production-signed APK and physical Android device testing remain outstanding.


## Version 0.6.0 — simulator-first redesign
- The home screen now leads with a virtual chemistry simulator rather than quiz/challenge content.
- Select two substances from the curated reference set, run a visual beaker simulation, view the classroom equation and observation, and complete offline lab missions.
- Completed missions and simulator level progress are stored locally on the device.
- Unlisted pairs are reported as unknown/insufficient verified data; no reaction is invented and users are warned not to mix unknown chemicals.
- Quiz/challenge entry points were removed from the main home screen and bottom navigation. Guided conceptual models remain available as a secondary section.
- This remains an educational visual model, not a real chemistry engine, real-world procedure, or exposure simulator.
