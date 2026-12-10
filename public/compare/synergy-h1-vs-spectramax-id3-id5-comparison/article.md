# Agilent BioTek Synergy H1 vs Molecular Devices SpectraMax iD3 and iD5: plate reader comparison (multimode microplate readers)

Published by Discovery in Practice · Published 2026-12-10 · CC BY 4.0

https://discoveryinpractice.com/compare/synergy-h1-vs-spectramax-id3-id5-comparison/

<p><strong>Short answer.</strong> The Agilent BioTek Synergy H1 and the Molecular Devices SpectraMax iD3 and iD5 are mid-range multimode microplate readers. Both guarantee FP at 5 mP, and both print data-sheet figures several times better than their guarantees. The Synergy H1 adds gas control and incubation to 70 °C on some part numbers, with one filter cube and a fixed 16 nm bandwidth on most builds. The SpectraMax iD3 and iD5 add a touchscreen for walk-up endpoint reads; the iD3 has no FP or TRF. Neither reads AlphaScreen or sets the gain for each well inside one read.</p><p><strong>Two mid-range readers whose data sheets are several times better than their guarantees</strong></p><p><em>Agilent prints 0.25 pM for the H1 and guarantees 10. Molecular Devices prints 1 pM for the iD and passes it at 6. Both have a fixed-bandwidth monochromator with no dichroic, one detector per read, and a gain somebody sets by hand.</em></p><p><em>Version 5.3. Last updated 10 December 2026.</em></p><p>This is a side-by-side comparison of two multimode microplate readers, the Agilent BioTek Synergy H1 hybrid multimode microplate reader and the Molecular Devices SpectraMax iD3 and iD5 multimode microplate readers (now the iD3s and iD5e). It covers specifications, detection modes (absorbance, fluorescence, luminescence, FP, TR-FRET and HTRF, AlphaScreen, BRET) and what each design asks of the person running it.</p><p>The Synergy H1 is Agilent BioTek’s mid-range hybrid reader, on sale since 2010 in 12 part numbers. It has a monochromator path and a filter path that don’t share optics: the monochromators read from above and below at a bandwidth fixed at 16 nm on most builds, and one filter cube reads from above only. Agilent’s own data sheet rates the filters ten times more sensitive. It has one detector per path, no laser, no Alpha and no 1536-well format, and luminescence passes through an empty position in the filter cube.</p><p>The SpectraMax iD3 and iD5 are Molecular Devices’ touchscreen readers; the iD3s and iD5e replaced them in 2025 on the same design. The iD3 reads absorbance, fluorescence and luminescence through monochromators with a fixed bandwidth, and has no filters. The iD5 adds filters, FP and TRF, and reads HTRF and TR-FRET after the customer fits an add-on module. Both use one cooled detector for every mode and run from a built-in computer behind the touchscreen. Injectors, FRET and TR-FRET need a PC with licensed SoftMax Pro software, and so does getting kinetic or spectrum data off the screen.</p><p>As of December 2026. Compiled from each vendor’s own manuals, data sheets and application notes, with field reports labeled as such; every row of the table lists its sources. Also searched as: BioTek Synergy H1, Agilent Synergy H1, H1M, H1MF; SpectraMax iD3, SpectraMax iD5, SpectraMax iD5e, Molecular Devices iD3 and iD5. Terms used here: “plate reader” and “microplate reader” mean the same instrument. TR-FRET covers HTRF, LANCE and LanthaScreen. Alpha covers AlphaScreen, AlphaLISA and AlphaPlex. BRET covers NanoBRET. FP is fluorescence polarization. FI is fluorescence intensity.</p><h2 id="which-plate-reader-for-which-job-agilent-biotek-synergy-h1-or-molecular-devices-spectramax-id3-and-id5">Which plate reader for which job: Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD3 and iD5</h2><table>
<thead>
<tr>
<th>Job</th>
<th>Better choice, and why</th>
</tr>
</thead>
<tbody>
<tr>
<td>Kinetics with a wide signal range</td>
<td>Neither. Both run at a gain someone picked in advance.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-fluorescence-intensity-fret/">Fluorescence with many dyes, FRET</a></td>
<td>Neither: fixed bandwidth and no dichroic on either monochromator. Only the four H1 M2 builds adjust bandwidth.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-fluorescence-polarization/">FP</a></td>
<td>Close, at a guaranteed 5 mP each. The H1 needs a cube per FP dye; the iD3 has no FP.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-htrf-tr-fret/">TR-FRET and HTRF</a></td>
<td>Neither is strong. A cube, a lamp and sequential reads on the H1; a customer-fitted module on the iD5, which trails MD’s older readers.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-luminescence-flash-glow/">Luminescence with bright and dim wells together</a></td>
<td>Neither. The H1’s crosstalk depends on the mode used last; MD support suggests every other well.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-cell-based-live-cell/">Cell assays read from below</a></td>
<td>SpectraMax iD5 for filters; the H1’s filters read from the top only.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-core-facility-shared-lab/">Walk-up single-wavelength endpoints</a></td>
<td>SpectraMax iD3/iD5, on the touchscreen.</td>
</tr>
<tr>
<td>Incubation above 66 °C, and gas control built in</td>
<td>Synergy H1, on the right part number.</td>
</tr>
<tr>
<td>Long-term support</td>
<td>Ask both in writing. BioTek has ended service on sibling readers; MD publishes no policy.</td>
</tr>
</tbody>
</table><h2 id="feature-checklist-agilent-biotek-synergy-h1-and-molecular-devices-spectramax-id3-and-id5">Feature checklist: Agilent BioTek Synergy H1 and Molecular Devices SpectraMax iD3 and iD5</h2><p>14 design features, asked of both readers. Each answer restates a row of the full table.</p><table>
<thead>
<tr>
<th>Does the reader have…</th>
<th>Synergy H1</th>
<th>SpectraMax iD3 / iD5</th>
</tr>
</thead>
<tbody>
<tr>
<td>A dedicated low-noise detector for luminescence, separate from the fluorescence detector?</td>
<td><strong>Partly.</strong> One detector per path, low-noise or red-shifted; the red option makes the luminescence guarantee 6.7 times looser.</td>
<td><strong>No.</strong> One cooled detector for every mode.</td>
</tr>
<tr>
<td>A monochromator whose bandwidth tunes up to 100 nm?</td>
<td><strong>No.</strong> Fixed at 16 nm on eight of twelve builds; the four M2 builds reach 50 nm.</td>
<td><strong>No.</strong> Fixed at 15 nm excitation and 25 nm emission.</td>
</tr>
<tr>
<td>A dichroic mirror that tunes to the dye, on a path with no light guides?</td>
<td><strong>No.</strong> The monochromator path has no dichroic and runs through fibers.</td>
<td><strong>No.</strong> No dichroic on the monochromator path, which reads through light guides.</td>
</tr>
<tr>
<td>Two wavelength-matched detectors that read both colors of a ratio at once?</td>
<td><strong>No.</strong> One detector on the filter path.</td>
<td><strong>No.</strong> Ratios are read one color after the other.</td>
</tr>
<tr>
<td>Detectors and electronics that are cooled and held steady?</td>
<td><strong>No.</strong> No cooling.</td>
<td><strong>Partly.</strong> The detector is cooled; MD publishes no warm-up, stability or drift figure.</td>
</tr>
<tr>
<td>A chamber that follows the room temperature automatically?</td>
<td><strong>No.</strong> The lowest setting is 4 °C above the room.</td>
<td><strong>No.</strong> The temperature shown is the chamber air’s.</td>
</tr>
<tr>
<td>Automatic gain for every well inside one read, kinetics included?</td>
<td><strong>No.</strong> A read tops out at 99,999 counts, so somebody sets the gain.</td>
<td><strong>Partly.</strong> Automatic gain on endpoint reads only; a kinetic gets one fixed gain.</td>
</tr>
<tr>
<td>Injection at the read position, with unused reagent returned to the bottle?</td>
<td><strong>No.</strong> It injects away from the read position, from an external module with a 2 mL minimum prime.</td>
<td><strong>No.</strong> It waits half a second after injecting, and the tubing locks out at 3,000 mL.</td>
</tr>
<tr>
<td>Software with no license key or seat count?</td>
<td><strong>No.</strong> Five installations; Part 11 is a separately sold edition.</td>
<td><strong>No.</strong> SoftMax Pro is licensed by the seat; importing touchscreen data is a separate license.</td>
</tr>
<tr>
<td>Software that knows which optics are fitted?</td>
<td><strong>Not confirmed.</strong></td>
<td><strong>Yes.</strong> iD5 filter slides are identified automatically.</td>
</tr>
<tr>
<td>Every mode readable from below through the same optics?</td>
<td><strong>No.</strong> Filters read from the top only, so FP can’t be read from below.</td>
<td><strong>No.</strong> Bottom luminescence is a factory option, 20 to 30 times weaker than the top read.</td>
</tr>
<tr>
<td>A crosstalk aperture applied automatically?</td>
<td><strong>No.</strong> Promega measured its crosstalk at two values 9.6 times apart.</td>
<td><strong>No.</strong> MD support has told customers to use every other well.</td>
</tr>
<tr>
<td>A brochure figure that is also the acceptance figure?</td>
<td><strong>No.</strong> The sheet’s figures are 2.5 to 40 times better than the guarantees.</td>
<td><strong>No.</strong> The brochure prints optimized figures; the guarantees are up to ten times looser.</td>
</tr>
<tr>
<td>Every lamp flash measured and corrected, with no recalibration mid-run?</td>
<td><strong>Not confirmed.</strong></td>
<td><strong>Not published.</strong></td>
</tr>
</tbody>
</table><h2 id="what-the-agilent-biotek-synergy-h1-and-the-molecular-devices-spectramax-id3-and-id5-ask-of-the-user">What the Agilent BioTek Synergy H1 and the Molecular Devices SpectraMax iD3 and iD5 ask of the user</h2><p>Each answer is the short form of a row under Downsides or Notable details.</p><table>
<thead>
<tr>
<th>Question</th>
<th>Synergy H1</th>
<th>SpectraMax iD3 / iD5</th>
</tr>
</thead>
<tbody>
<tr>
<td>What expires, counts down or locks?</td>
<td>Five installations; a test plate that goes back to BioTek yearly; a shipping box rated for five uses.</td>
<td>Tubing locks out at 3,000 mL; validation plates go back to MD yearly; SoftMax Pro seats.</td>
</tr>
<tr>
<td>Which reads take two passes?</td>
<td>Every two-color read; FP’s two planes.</td>
<td>Every two-color ratio, with the gain locked at High.</td>
</tr>
<tr>
<td>What is the wait before the first well?</td>
<td>A 2 mL prime before the first injected well.</td>
<td>About an hour for a plate to reach temperature; 1 to 10 minutes of dark adaptation; half a second after each injection.</td>
</tr>
<tr>
<td>How does it compare with the model it replaced?</td>
<td>No comparison reviewed.</td>
<td>Behind MD’s older readers in MD’s own notes.</td>
</tr>
</tbody>
</table><h2 id="questions-and-answers-agilent-biotek-synergy-h1-and-molecular-devices-spectramax-id3-and-id5-plate-readers">Questions and answers: Agilent BioTek Synergy H1 and Molecular Devices SpectraMax iD3 and iD5 plate readers</h2><p><strong>Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD5 plate reader for TR-FRET?</strong> Neither is strong. The Synergy H1 needs a filter cube and reads the two colors in sequence from a lamp; the SpectraMax iD5 needs a customer-fitted module and trails Molecular Devices’ older readers in Molecular Devices’ own notes. The SpectraMax iD3 can’t run TR-FRET.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have a dedicated low-noise detector for luminescence, separate from the fluorescence detector?</strong> Partly. One detector per path, low-noise or red-shifted; the red option makes the luminescence guarantee 6.7 times looser.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have a monochromator whose bandwidth tunes up to 100 nm?</strong> No. Fixed at 16 nm on eight of twelve builds; the four M2 builds reach 50 nm.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have a dichroic mirror that tunes to the dye, on a path with no light guides?</strong> No. The monochromator path has no dichroic and runs through fibers.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have two wavelength-matched detectors that read both colors of a ratio at once?</strong> No. One detector on the filter path.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have detectors and electronics that are cooled and held steady?</strong> No. No cooling.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have a chamber that follows the room temperature automatically?</strong> No. The lowest setting is 4 °C above the room.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have automatic gain for every well inside one read, kinetics included?</strong> No. A read tops out at 99,999 counts, so somebody sets the gain.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have injection at the read position, with unused reagent returned to the bottle?</strong> No. It injects away from the read position, from an external module with a 2 mL minimum prime.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have software with no license key or seat count?</strong> No. Five installations; Part 11 is a separately sold edition.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have software that knows which optics are fitted?</strong> Not confirmed.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have every mode readable from below through the same optics?</strong> No. Filters read from the top only, so FP can’t be read from below.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have a crosstalk aperture applied automatically?</strong> No. Promega measured its crosstalk at two values 9.6 times apart.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have a brochure figure that is also the acceptance figure?</strong> No. The sheet’s figures are 2.5 to 40 times better than the guarantees.</p><p><strong>Does the Agilent BioTek Synergy H1 plate reader have every lamp flash measured and corrected, with no recalibration mid-run?</strong> Not confirmed.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have a dedicated low-noise detector for luminescence, separate from the fluorescence detector?</strong> No. One cooled detector for every mode.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have a monochromator whose bandwidth tunes up to 100 nm?</strong> No. Fixed at 15 nm excitation and 25 nm emission.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have a dichroic mirror that tunes to the dye, on a path with no light guides?</strong> No. No dichroic on the monochromator path, which reads through light guides.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have two wavelength-matched detectors that read both colors of a ratio at once?</strong> No. Ratios are read one color after the other.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have detectors and electronics that are cooled and held steady?</strong> Partly. The detector is cooled; MD publishes no warm-up, stability or drift figure.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have a chamber that follows the room temperature automatically?</strong> No. The temperature shown is the chamber air’s.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have automatic gain for every well inside one read, kinetics included?</strong> Partly. Automatic gain on endpoint reads only; a kinetic gets one fixed gain.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have injection at the read position, with unused reagent returned to the bottle?</strong> No. It waits half a second after injecting, and the tubing locks out at 3,000 mL.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have software with no license key or seat count?</strong> No. SoftMax Pro is licensed by the seat; importing touchscreen data is a separate license.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have software that knows which optics are fitted?</strong> Yes. iD5 filter slides are identified automatically.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have every mode readable from below through the same optics?</strong> No. Bottom luminescence is a factory option, 20 to 30 times weaker than the top read.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have a crosstalk aperture applied automatically?</strong> No. MD support has told customers to use every other well.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have a brochure figure that is also the acceptance figure?</strong> No. The brochure prints optimized figures; the guarantees are up to ten times looser.</p><p><strong>Do the Molecular Devices SpectraMax iD3 and iD5 plate readers have every lamp flash measured and corrected, with no recalibration mid-run?</strong> Not published.</p><h2 id="agilent-biotek-synergy-h1-or-molecular-devices-spectramax-id3-and-id5-which-plate-reader-for-which-job">Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD3 and iD5: which plate reader for which job</h2><p><strong>Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD3 and iD5 plate reader for kinetics with a wide signal range?</strong> Neither. Both run at a gain someone picked in advance.</p><p><strong>Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD3 and iD5 plate reader for fluorescence with many dyes, FRET?</strong> Neither: fixed bandwidth and no dichroic on either monochromator. Only the four H1 M2 builds adjust bandwidth.</p><p><strong>Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD3 and iD5 plate reader for FP?</strong> Close, at a guaranteed 5 mP each. The H1 needs a cube per FP dye; the iD3 has no FP.</p><p><strong>Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD3 and iD5 plate reader for TR-FRET and HTRF?</strong> Neither is strong. A cube, a lamp and sequential reads on the H1; a customer-fitted module on the iD5, which trails MD’s older readers.</p><p><strong>Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD3 and iD5 plate reader for luminescence with bright and dim wells together?</strong> Neither. The H1’s crosstalk depends on the mode used last; MD support suggests every other well.</p><p><strong>Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD3 and iD5 plate reader for cell assays read from below?</strong> SpectraMax iD5 for filters; the H1’s filters read from the top only.</p><p><strong>Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD3 and iD5 plate reader for walk-up single-wavelength endpoints?</strong> SpectraMax iD3/iD5, on the touchscreen.</p><p><strong>Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD3 and iD5 plate reader for incubation above 66 °C, and gas control built in?</strong> Synergy H1, on the right part number.</p><p><strong>Agilent BioTek Synergy H1 or Molecular Devices SpectraMax iD3 and iD5 plate reader for long-term support?</strong> Ask both in writing. BioTek has ended service on sibling readers; MD publishes no policy.</p><h2 id="agilent-biotek-synergy-h1-vs-molecular-devices-spectramax-id3-and-id5-the-main-findings">Agilent BioTek Synergy H1 vs Molecular Devices SpectraMax iD3 and iD5: the main findings</h2><h3 id="1-agilents-h1-data-sheet-prints-025-pm-agilents-own-instructions-guarantee-10-pm">1. Agilent’s H1 data sheet prints 0.25 pM. Agilent’s own instructions guarantee 10 pM.</h3><p><em>Synergy H1 · Spec · FI sensitivity · top · ● own documents · ★ own-spec miss</em></p><p>The 2026 data sheet gives the H1’s fluorescein limit on filters as 0.25 pM and never says whether that figure is typical, average or guaranteed. Agilent’s Instructions for Use guarantee 10 pM and give 3 pM as typical. The same pattern runs through the sheet: luminescence 10 amol printed and 75 guaranteed, europium under 40 fM printed and 250 guaranteed, FP 2 mP printed and 5 guaranteed.</p><p>You choose the H1 because 0.25 pM covers your dim reporter. The unit that arrives reads 8 pM. You call service and learn it is inside specification, with room to spare. Your assay doesn’t work, and nothing is broken. A factor of 40 in a detection limit is 1,600 wells of averaging to make up. The question for Agilent, and for every vendor on the shortlist: which number goes on the acceptance test?</p><p><img alt="Agilent BioTek Synergy H1 data-sheet figures against the guarantees in Agilent’s own manual and Instructions for Use. Fluorescein on filters: 0.25 pM on the 2026 data sheet, 3 pM typical and 10 pM guaranteed (40 times the sheet). ATP luminescence: 10 amol on the sheet, 30 typical, 75 guaranteed. Europium TRF: under 40 fM on the sheet, 250 fM guaranteed. FP precision: 2 mP on the sheet with no plate stated, 5 mP guaranteed in a 96-well plate." src="https://discoveryinpractice.com/assets/reader-comparisons/h1_spec.png" loading="lazy"></p><p><em>Figure 1. Agilent BioTek Synergy H1 data-sheet figures against the guarantees in Agilent’s own manual and Instructions for Use. Fluorescein on filters: 0.25 pM on the 2026 data sheet, 3 pM typical and 10 pM guaranteed (40 times the sheet). ATP luminescence: 10 amol on the sheet, 30 typical, 75 guaranteed. Europium TRF: under 40 fM on the sheet, 250 fM guaranteed. FP precision: 2 mP on the sheet with no plate stated, 5 mP guaranteed in a 96-well plate.</em></p><p><strong>On the iD3 and iD5:</strong> MD’s 2025 brochure prints the optimized figures with the label removed: 1 pM of fluorescein where the guide guarantees 4 to 6 and the validation plate passes at 6. On both readers the question is which number goes on the acceptance test.</p><p>Source: Agilent Synergy H1 data sheet <a href="https://www.agilent.com/cs/library/specifications/public/Synergy-H1-technical-details-5994-3583EN-agilent.pdf">5994-3583EN</a> (2026); Agilent Synergy H1 IFU 8041005I Rev D (2022), p. 57; BioTek Synergy H1 Operator’s Manual PN 8041000 Rev K (2016), pp. 142–143.</p><h3 id="2-on-an-id-kinetic-somebody-picks-one-gain-for-the-whole-plate">2. On an iD kinetic, somebody picks one gain for the whole plate.</h3><p><em>SpectraMax iD3 / iD5 · Feature · Dynamic range · gain · ● own documents</em></p><p>MD, March 2026: “For kinetic read, the PMT settings have to be fixed and it is recommended to start with a Medium PMT.” One gain covers “a nominal dynamic range of three decades.” MD’s own figure shows the choice: High saturates at 33 nM, Medium at 333 nM, and Low is “losing sensitivity at low concentration.” Add a second wavelength and “the PMT Gain is set to High and cannot be changed.”</p><p>A student sets up an enzyme kinetic and picks Medium, as recommended. Partway through, the fast wells hit the ceiling and flat-line, and the slow wells never climb out of the noise. Nobody knows until the run is over. The rerun at another gain rescues one end of the plate and loses the other. MD’s automatic gain, which gives the brochure its six and seven decades, works on endpoint reads only. A quick test on any lab’s own data: divide the brightest well of the last kinetic by the dimmest. Above 1,000, one fixed gain can’t hold both.</p><p><strong>On the H1:</strong> a single read tops out at 99,999 counts, the gain is a number the user picks or scales to a chosen well, and a kinetic that grows overflows. Neither reader sets the right gain for each well within one read.</p><p>Source: MD technical note 2856A, PMT gain adjustment (March 2026), Fig. 3; iD3 and iD5 user guides (2018); SoftMax Pro 7.0.2 guide (2017), p. 227.</p><h3 id="3-the-h1s-monochromator-is-ten-times-behind-its-own-filters-and-it-is-the-only-path-that-reads-from-below">3. The H1’s monochromator is ten times behind its own filters, and it is the only path that reads from below.</h3><p><em>Synergy H1 · Feature · Monochromator · dichroic · ● own documents</em></p><p>Agilent’s data sheet: 0.25 pM of fluorescein on the filters, 2.5 pM on the monochromator. BioTek sold the pair at launch as the monochromator “for assay development” and the filters for “performance.” The monochromator path has no dichroic mirror, and on eight of the twelve part numbers its bandwidth is fixed at 16 nm. One core facility taped a sign above its Synergy: “Please measure nano orange and mCherry plates with filter cubes, not with the monochromator!”</p><p>The filters read from the top only. So every cell assay read through the plate bottom goes through the weaker path, at one bandwidth, with no mirror matched to the dye, and filter fluorescence, FP and filter TRF can’t be read from below at all. A tenfold gap in detection limit is a hundred wells of averaging.</p><p><strong>On the iD3 and iD5:</strong> the monochromator bandwidth is fixed at 15 and 25 nm with no dichroic, and MD’s own brochure rates its filters 10 to 40 times more sensitive in the near-IR. The iD3 has no filters at all.</p><p>Source: Agilent Synergy H1 data sheet 5994-3583EN (2026); BioTek Synergy H1 Operator’s Manual PN 8041000 Rev K (2016), pp. 2, 32, 45, 142; BioTek launch brochure (2010); photo from a core facility.</p><h3 id="4-putting-an-id5-into-tr-fret-mode-is-a-job-for-the-customer-with-a-hex-key-on-a-powered-on-instrument">4. Putting an iD5 into TR-FRET mode is a job for the customer, with a hex key, on a powered-on instrument.</h3><p><em>SpectraMax iD3 / iD5 · Downside · Optics handling · ● own documents</em></p><p>TR-FRET and HTRF on the iD5 need the Enhanced TRF module, an add-on optics block. MD’s user guide gives the procedure. The tool: “Hex key, 2.0 mm.” The user loosens the face-plate screw, pulls the caps off the filter-slide slots, and must “Place the module on the transport slide,” the moving carrier inside the reader, then fit two mounting screws. “The instrument must be powered on.” MD’s part list describes the module as “installed by customer.”</p><p>A lab that runs TR-FRET on Tuesday and something else on Wednesday is opening the reader with a tool, and the guide doesn’t say what still fits on the carrier beside the module. The procedure also leaves a question no manual answers: who in the lab is trusted to reach into a powered instrument, and what happens to the service contract when it goes wrong? The iD3 doesn’t have the option; it can’t run TR-FRET, FP or Alpha.</p><p><strong>On the H1:</strong> TR-FRET, FP and TRF each need their own filter cube, and the H1 holds one cube. On both readers changing assay means the customer changing hardware.</p><p>Source: iD5 User Guide 5059784 rev H (Dec 2022); MD filter/module part list (2017), part 0200-7030; field experience.</p><h3 id="5-the-h1s-luminescence-crosstalk-depends-on-which-mode-the-software-used-last">5. The H1’s luminescence crosstalk depends on which mode the software used last.</h3><p><em>Synergy H1 · Feature · Crosstalk apertures</em></p><p>The H1 has no aperture between the plate and the optics to keep a neighboring well’s light out; luminescence passes through an empty position in the filter cube. Promega measured well-to-well crosstalk on one H1, in a 96-well plate, two ways: 530 RLU per million after the reader had been in monochromator mode, and 5,063 after filter mode. Promega’s caption: “The same multimode reader produces differing well-to-well cross talk dependent upon instrument setup.”</p><p>At the larger figure a well reading 1,000,000 puts about 5,000 counts into the well beside it, which is more than many samples read. Nothing in a protocol records which mode came before, so the same plate can give two answers on two days. Agilent publishes no crosstalk figure for the H1. The practical remedy is the one labs already use: leave empty wells between samples and accept half the plate.</p><p><strong>On the iD3 and iD5:</strong> no crosstalk aperture is described either, and MD support has told customers to use every other well. Neither reader keeps a bright well’s light out of its neighbor.</p><p>Source: Promega Figure 132 (2025); BioTek Synergy H1 Operator’s Manual PN 8041000 Rev K (2016), pp. 2, 83–84; Agilent Synergy H1 data sheet 5994-3583EN (2026).</p><h3 id="6-in-mds-own-application-notes-the-id5-trails-the-readers-it-replaced">6. In MD’s own application notes, the iD5 trails the readers it replaced.</h3><p><em>SpectraMax iD3 / iD5 · Capability · HTRF · TR-FRET · ● own documents · ★ own-spec miss</em></p><p>MD’s THUNDER TR-FRET note ran one lysate and one kit on three of its readers. Signal-to-background, higher being better: iD5 3.4, i3x 3.7, M5e 4.5. A footnote says the M5e performs like the M5, an early-2000s design. MD’s Transcreener FP note for the iD5 recommends “PMT medium, 100 ms integration time,” and its own results table scores that setting at Z′ 0.66, under the kit maker’s bar of 0.70. MD’s note for the older i3x, same recipe, same month, passes at 30 ms (0.72) and reaches 0.83 at 100 ms. MD’s validation plate passes an iD at a fluorescein limit of 6 pM; the pass marks for the i3x, i3 and M5e are 2, 3 and 5 pM.</p><p>So a lab that replaces an aging SpectraMax with the newest one can follow MD’s note to the letter and fail the kit maker’s validation. The read gets lengthened until it passes, and every plate in the campaign takes longer from then on. Ask MD which SpectraMax its own notes would pick for your assay.</p><p><img alt="Transcreener FP assay quality (Z′) in two Molecular Devices application notes from June 2023, same recipe: SpectraMax iD5 at MD’s recommended 100 ms integration, Z′ 0.66, below the kit maker’s validation bar of 0.70; iD5 at 150 ms, 0.71; the older SpectraMax i3x at 30 ms, 0.72; i3x at 100 ms, 0.83. In MD’s THUNDER TR-FRET note the iD5 also has the lowest signal-to-background of three MD readers (iD5 3.4, i3x 3.7, M5e 4.5)." src="https://discoveryinpractice.com/assets/reader-comparisons/id_older.png" loading="lazy"></p><p><em>Figure 2. Transcreener FP assay quality (Z′) in two Molecular Devices application notes from June 2023, same recipe: SpectraMax iD5 at MD’s recommended 100 ms integration, Z′ 0.66, below the kit maker’s validation bar of 0.70; iD5 at 150 ms, 0.71; the older SpectraMax i3x at 30 ms, 0.72; i3x at 100 ms, 0.83. In MD’s THUNDER TR-FRET note the iD5 also has the lowest signal-to-background of three MD readers (iD5 3.4, i3x 3.7, M5e 4.5).</em></p><p><strong>On the H1:</strong> HTRF runs from a flash lamp on one detector at a guaranteed 250 fM of europium, and under 1% of published H1 papers mention TR-FRET at all.</p><p>Source: MD THUNDER TR-FRET application note (2021); MD application notes 2570A and 2571A (2023); SpectraTest FL1 User Guide 0112-0106 H (2024), p. 29.</p><h3 id="7-the-ids-touchscreen-is-the-selling-point-look-at-what-it-makes-a-lab-do">7. The iD’s touchscreen is the selling point. Look at what it makes a lab do.</h3><p><em>SpectraMax iD3 / iD5 · Feature · Touchscreen · embedded PC · ● own documents</em></p><p>MD’s user guide: “You must use a computer running the SoftMax Pro Software to operate the instrument for injector protocols and the following read modes: FRET, TR-FRET, and Western Blot.” While that computer is connected the touchscreen is locked. MD support, on kinetic, spectrum and multi-wavelength reads: “I recommend performing the read through SoftMax Pro and not the touchscreen.” Getting such data off the screen needs the Import feature, which “must be purchased.”</p><p>So the lab learns two software packages. Someone brings a PC to the reader for anything with injectors or FRET and locks everyone else out of the screen meanwhile. Each person who analyzes at a desk needs a SoftMax Pro seat, and the seats are counted again when people leave. Behind the screen is a built-in computer that stores the data. One university’s failed, was repaired, and failed again on the same part just past warranty; MD’s own release notes record an iD5 that, after Windows updates, “keeps on reading in simulation mode adding fake results” with “No error message displayed.”</p><p><strong>On the H1:</strong> there is no touchscreen; the reader runs from a PC with Gen5, licensed for five installations, and field notes say Gen5 won’t merge data from separate runs.</p><p>Source: iD3 and iD5 user guides (2018); MD support answer #20280 (2017); SoftMax Pro 7.0.2 guide (2017); SoftMax Pro Release Notes 7.1.2 (2021), tracking IDs 284, 296; field reports (2023, 2025).</p><h3 id="8-nobody-can-see-into-the-h1s-injectors">8. Nobody can see into the H1’s injectors.</h3><p><em>Synergy H1 · Spec · Injectors · ● own documents</em></p><p>The H1’s injectors are syringe pumps in an external module. The tubing is opaque, and BioTek’s own photo shows the tip holder seated in a socket deep inside the reader. Bubbles, old reagent and growth in the lines can’t be seen. The manual sets a minimum prime of 2 mL before the first well, a dead volume of 1.1 mL, a daily flush and a cleaning at least every quarter.</p><p>On a shared reader that upkeep depends on every user. The person who injects on Friday inherits whatever Tuesday’s user left in the line, with no way to look.</p><p><strong>On the iD3 and iD5:</strong> the injectors are peristaltic, the tubing is a consumable that locks out at 3,000 mL, and no injector protocol runs from the touchscreen.</p><p>Source: BioTek Synergy H1 Operator’s Manual PN 8041000 Rev K (2016), pp. 36, 40, 63; BioTek injector manual, Figure 3; field experience.</p><h3 id="9-the-printed-figure-and-the-guaranteed-one-can-be-25-wells-apart">9. The printed figure and the guaranteed one can be 25 wells apart</h3><p><em>Both readers · Spec · FP precision</em></p><p>A dim photo gets better with a longer exposure. A shaky camera doesn’t. Reader precision follows the first half of that rule. An FP specification in mP is scatter: how far repeat readings of the same well wander. It is a noise figure, and noise falls with the square root of the light collected. Halving it takes four times the light, which a lab can supply as four times the dye, four times the read time, or four wells averaged in place of one.</p><p>So two precision figures are farther apart than they look, by the square of their ratio. 1.5 mP against 0.5 mP reads like a small difference. It is three times the noise, and nine wells averaged to match one, or about three two-fold dilutions of a binding curve that the noisier reader can’t follow. The same arithmetic applies to any limit set by random noise: a detection limit ten times higher takes a hundred wells, or a hundred times the read time, to pull down by averaging.</p><p>Agilent’s 2026 sheet prints the H1’s FP at 2 mP with no plate, and every manual since 2010 guarantees 5, about six wells apart. MD’s guide gives the iD5 1 mP optimized and 5 guaranteed, 25 wells apart; the iD3 has no FP. The fluorescence gaps are larger. The iD’s brochure prints 1 pM and its validation plate passes at 6, which is 36 wells. The H1’s sheet prints 0.25 pM and its instructions guarantee 10, which is 1,600. Both readers’ monochromators are about ten times behind their filters: a hundred wells.</p><p>Two cautions. Vendors measure under different conditions, so treat the well counts as the size of the gap and confirm it on your own plate. And some readers stop improving: past a point, more light or more wells changes almost nothing. That is the shaky camera, and no exposure time fixes it.</p><p><img alt="Replicate wells needed to close the gap between the figure each vendor prints and the figure it guarantees. Agilent BioTek Synergy H1 FP, guaranteed (5 mP) against data sheet (2 mP): about 6 wells. Molecular Devices SpectraMax iD5 FP, guaranteed (5 mP) against optimized (1 mP): 25 wells. SpectraMax iD3/iD5 fluorescein, validation-plate pass mark (6 pM) against brochure (1 pM): 36 wells. Synergy H1 fluorescein, monochromator (2.5 pM) against filters (0.25 pM): 100 wells. Synergy H1 fluorescein on filters, guaranteed (10 pM) against data sheet (0.25 pM): 1,600 wells. Wells are calculated as the square of the ratio." src="https://discoveryinpractice.com/assets/reader-comparisons/synergy_h1_vs_spectramax_id3_id5_precision.png" loading="lazy"></p><p><em>Figure 3. Replicate wells needed to close the gap between the figure each vendor prints and the figure it guarantees. Agilent BioTek Synergy H1 FP, guaranteed (5 mP) against data sheet (2 mP): about 6 wells. Molecular Devices SpectraMax iD5 FP, guaranteed (5 mP) against optimized (1 mP): 25 wells. SpectraMax iD3/iD5 fluorescein, validation-plate pass mark (6 pM) against brochure (1 pM): 36 wells. Synergy H1 fluorescein, monochromator (2.5 pM) against filters (0.25 pM): 100 wells. Synergy H1 fluorescein on filters, guaranteed (10 pM) against data sheet (0.25 pM): 1,600 wells. Wells are calculated as the square of the ratio.</em></p><p>Source: Each vendor’s printed specifications, cited in the table below; well counts are calculated as the square of the ratio between two noise figures.</p><h3 id="10-the-id-reads-luminescence-on-a-cooled-red-sensitive-detector-and-the-manual-says-to-switch-the-reader-off-when-it-isnt-in-use">10. The iD reads luminescence on a cooled, red-sensitive detector, and the manual says to switch the reader off when it isn’t in use.</h3><p><em>SpectraMax iD3 / iD5 · Spec · Detectors · ● own documents</em></p><p>The iD has one detector for every mode, an “ultra-cooled photomultiplier tube” that reads fluorescence out to 850 nm. A tube that sees that far into the red carries a high dark signal, and cooling holds it down. Luminescence is the mode with the least light and the least tolerance for dark signal. Field experience puts it dryly: cooling makes that tube just good enough to be bad.</p><p>Both iD user guides say “Power off the instrument when not in use,” and neither gives a warm-up time. So the first luminescence plate of a session is read at an unknown point on the detector’s cool-down. MD’s headline flash figure, 20 amol of ATP, matches an MD note that read each well for 10 seconds; its crosstalk figure is quoted for half-area and small-volume plates, and MD support has told customers with crosstalk to use every other well.</p><p><strong>On the H1:</strong> luminescence reads on a low-noise detector unless the red-shifted option is fitted, which raises the guaranteed limit from 75 to 500 amol.</p><p>Source: MD live specification data (Sept 2026); iD5 User Guide (2018) and iD5e User Guide (2025); MD application note 1986A (2015); field reports (2023); field experience.</p><h3 id="11-biotek-retires-service-on-its-readers-and-labs-end-up-replacing-instruments-that-still-work">11. BioTek retires service on its readers, and labs end up replacing instruments that still work.</h3><p><em>Synergy H1 · Downside · Support lifetime · ● own documents</em></p><p>BioTek’s own customer notice: the Synergy Mx, a sibling of the H1, was discontinued in 2015 and its service ended on October 1, 2022. By field experience the Synergy H4, Synergy 2 and Synergy HT are no longer sold or supported either. Agilent bought BioTek in 2019 and placed it in its Cell Analysis division, where development has gone to imaging.</p><p>The H1 has been on sale since 2010, and Agilent publishes no end-of-service date for it. A lab that needs annual qualification can’t keep a reader the vendor won’t service, however well it reads. Ask Agilent for the H1’s support commitment in writing, with a year in it.</p><p><strong>On the iD3 and iD5:</strong> MD publishes no end-of-support policy, repairs at its depot, and gives no loaner to an owner without a warranty or service plan.</p><p>Source: BioTek Synergy Mx end-of-service notice (2021); Agilent press release (Aug 26, 2019); field experience.</p><h3 id="12-the-h1-holds-one-filter-cube-fp-trf-and-htrf-each-need-their-own">12. The H1 holds one filter cube. FP, TRF and HTRF each need their own.</h3><p><em>Synergy H1 · Downside · Optics handling · ● own documents</em></p><p>A filter cube on the H1 carries two filter sets, or one if the assay is FP, because FP takes the full-size mirror and the manual requires both sets to be identical. The manual: “If you regularly need to use different filters or mirrors, consider purchasing additional filter cubes from BioTek.” Swapping the whole cube is “the BioTek-recommended option.” Custom filters “have a typical lead time of 6 weeks.”</p><p>The swap is by hand through the front door, followed by an update in the software so it knows what is fitted. BioTek’s own filter guide recommends 28 different cube combinations for its list of fluorescent proteins. The path with no parts is the monochromator, ten times less sensitive and fixed at 16 nm on most builds.</p><p><strong>On the iD3 and iD5:</strong> iD5 filters ride on slides the reader identifies, the standard kit has three plus polarizers, and red filters and the HTRF set are extra. The iD3 takes no filters.</p><p>Source: BioTek Synergy H1 Operator’s Manual PN 8041000 Rev K (2016), pp. 32, 36, 44–47; BioTek Filter, Mirror and LED List Rev 06/19/13, pp. 5–8.</p><h2 id="agilent-biotek-synergy-h1-vs-molecular-devices-spectramax-id3-and-id5-the-full-comparison-table">Agilent BioTek Synergy H1 vs Molecular Devices SpectraMax iD3 and iD5: the full comparison table</h2><h3 id="specifications">SPECIFICATIONS</h3><p><em>The printed numbers, with the plate, volume and dye each vendor attached to them.</em></p><table>
<thead>
<tr>
<th>Tag</th>
<th>The finding</th>
<th>Synergy H1</th>
<th>SpectraMax iD3 / iD5</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Spec · FI sensitivity · top · ● own documents · ★ own-spec miss</td>
<td><strong>Agilent’s H1 data sheet prints 0.25 pM of fluorescein; Agilent’s own instructions guarantee 10 pM. MD’s brochure prints 1 pM of fluorescein for the iD; its guide guarantees 4 to 6 pM, and its own validation plate passes an iD at 6.</strong></td>
<td><strong>On its own data sheet the monochromator is 10× worse than the filters:</strong> filters <strong>0.25 pM (25 amol/well)</strong>, monochromator <strong>2.5 pM (250 amol/well)</strong>, fluorescein, 384-well. Those figures work out to <strong>100 µL per well</strong>, a full well (calculated). The figures the H1 manual guarantees, 96-well, are much higher (lower is better): <strong>≤10 pM</strong> filters, <strong>≤20 pM</strong> monochromator. The 2010 launch table gave 1 pM and 2.5 pM. BioTek said so at launch: by its own sales material the monochromator was <strong>“for assay development”</strong> and the filters for <strong>“performance.”</strong> A core facility taped a handwritten sign above its Synergy: <strong>“Please measure nano orange and mCherry plates with filter cubes, not with the monochromator!”</strong> Agilent’s 2022 Instructions for Use give the filter figure as <strong>≤10 pM guaranteed, 3 pM typical</strong>; the data sheet’s 0.25 pM is 40 times lower than the guarantee and never says whether it is typical, average or guaranteed.</td>
<td>Monochromator, 384-well: <strong>6 pM guaranteed</strong> (the figure MD commits to), 1 pM optimized (the best case). iD5 filters: 3 pM guaranteed, 0.5 pM optimized. <strong>On the guaranteed figures the monochromator is half as sensitive as the filters</strong> (calculated). <strong>The iD3 has the monochromator only</strong>, and MD’s own brochure rates filters <strong>“10–40 times more sensitive than conventional monochromator based detection”</strong> in the near-IR. MD’s own validation-plate guide passes an iD3 or iD5 at <strong>“LLD ≤ 6 pM.”</strong> The same guide’s pass marks for MD’s older readers are tighter: 2 pM for the i3x, 3 pM for the i3, 5 pM for the M3 to M5e.</td>
<td>Both sheets print a number several times better than the guarantee. You choose the H1 because 0.25 pM covers a dim reporter. The unit that arrives reads 8 pM. Service confirms it is inside specification, with room to spare. The assay doesn’t work and nothing is broken. A gap of 40 between the sheet and the guarantee is 1,600 wells of averaging. Ask Agilent which number goes on the acceptance test. Three numbers describe the same read. The brochure’s 1 pM is the one a buyer sees. The guide’s guarantee is 4 pM in 96 wells and 6 in 384. The only one an owner can test is the validation plate’s pass mark, 6 pM, which is looser than the pass marks MD sets for the i3x, the i3 and the M5e on the same plate. Ask MD which number goes on the acceptance test.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 142–143; BioTek Synergy family launch brochure (Sept 2010); BioTek launch-era sales material, as quoted in field correspondence; Core-facility sign photographed in the field (c. 2020); Agilent Synergy H1 IFU 8041005I Rev D (2022), p. 57; iD5e User Guide (2025); iD5 brochure (2017); <a href="https://www.moleculardevices.com/sites/default/files/en/assets/brochures/br/spectramax-id5e-multi-mode-microplate-reader.pdf">iD5e brochure (2025)</a>; MD live specification data (Sept 2026); SpectraTest FL1 User Guide 0112-0106 H (2024), p. 29.</td>
</tr>
<tr>
<td>Spec · Injectors · ● own documents</td>
<td><strong>The H1’s injector tubing is opaque and its tips sit out of sight inside the reader. The iD’s injector tubing is a consumable, and at 3,000 mL the software stops the injectors until it is changed.</strong></td>
<td>Two syringe pumps in an <strong>external dispense module</strong>, 6–384 wells, 5–1,000 µL. Dead volume <strong>1.1 mL</strong> with backflush. <strong>“The minimum recommended prime volume is 2000 μL,”</strong> 2 mL of reagent through the line before the first well. Flush daily; clean at least quarterly. Module sold separately. Field experience: <strong>the tubing is opaque and the tips sit out of sight</strong>, so bubbles, old reagent and mold in the lines can’t be seen, and the injectors are hard to keep clean without reading the manual closely. BioTek’s own photo shows the tip holder seated in a socket deep inside the reader. A poor fit for shared equipment.</td>
<td>Two, factory- or field-installed. 100 µL/s. Accuracy ±(4% + 1 µL): the fixed 1 µL dominates small doses, so at 10 µL the tolerance is <strong>≥14%</strong> (calculated). Priming takes 2 mL plus 250 µL of tubing before the first well. <strong>Not usable in FP or TRF.</strong> <strong>A PC is required</strong> for any injector protocol. <strong>The pumps are peristaltic</strong>: rollers squeeze the tubing, and squeezing wears it out. MD’s manual: <strong>“The lifetime of the tubing is limited and you must replace the tubing when worn,”</strong> with a reminder at 2,000 mL and, at 3,000 mL, <strong>“you must change the tubing before you can use the injectors.”</strong> No HPLC or large liquid handler pumps this way.</td>
<td>Both injector designs put upkeep on the user. On the H1 nobody can see a bubble, old reagent or growth in the lines. The module wants a 2 mL prime before the first well, leaves 1.1 mL behind, and needs a daily flush and a quarterly clean. On shared equipment that upkeep depends on every user having read the manual. The iD’s injectors use peristaltic pumps, which wear the tubing they squeeze. MD’s software counts the volume: a reminder at 2,000 mL, and at 3,000 mL the injectors are locked until the tubing is replaced. Accuracy carries a fixed 1 µL term, so a 10 µL shot can be off by 14% or more.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 2, 36, 40, 63; BioTek injector manual, Figure 3; Field experience; iD5 User Guide (2018), pp.141–142; iD3 User Guide (2018), pp.12/46; User reports (undated); SpectraMax iD3/iD5 user guide, “Injector Tubing Status”.</td>
</tr>
<tr>
<td>Spec · Units and conditions · ● own documents · ★ own-spec miss</td>
<td><strong>Agilent’s H1 sheet names a plate for fluorescence only; luminescence, TRF and FP carry none. MD’s 2025 brochure prints the iD5e’s “optimized” sensitivities with the word removed.</strong></td>
<td>FI is specified in a 384-well plate. <strong>Luminescence, TRF and FP carry no plate format</strong> on the data sheet. The H1 manual: <strong>“The following sets of requirements apply to 96-well plates.”</strong> Once a plate is named, in those 96-well guarantees, the figures are <strong>2.5× (FP, 5 mP) to 7.5× (luminescence)</strong> worse than the sheet (calculated).</td>
<td>Every spec comes in two figures, <strong>“guaranteed”</strong> (what MD commits to) and <strong>“optimized”</strong> (the best case). FI: 6 pM against 1. TRF: 100 fM against 10. <strong>The brochure headline is the optimized one.</strong> Read times carry the footnote <strong>“Using lowest setting and speed read when available,”</strong> so the published times are at the fastest settings. No sensitivity row states an integration time (how long the detector collects light per well), so no sensitivity figure can be matched to a read time. MD’s 2025 iD5e brochure prints only the optimized figures, with no label: <strong>1 pM</strong> of fluorescein and <strong>20 amol ATP</strong>, where the user guide prints <strong>“Guaranteed 6 pM”</strong> (384-well) and <strong>“guaranteed 50 amol ATP.”</strong> The 2017 brochure labeled the same rows <strong>“Optimized.”</strong></td>
<td>You copy the brochure figure into the purchase justification and the acceptance test. At installation the reader is checked against the guaranteed column. It passes at a figure several times looser than the one you bought on, and you have no claim. Put one question to MD: which number goes on the acceptance test? Where the H1 manual does name a plate, the guaranteed figures are 2.5 to 40 times looser than the sheet.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 142–143; iD5 User Guide (2018), Appendix A; iD5e brochure (2025); SpectraMax iD5e brochure 2134C (2025), pp. 7–8; iD5e User Guide 5319240 A (2025), pp. 132–139; iD5 brochure (2017), p. 7.</td>
</tr>
<tr>
<td>Spec · Bandwidth · ● own documents</td>
<td><strong>Most H1 builds have a monochromator bandwidth fixed at 16 nm; only the four M2 part numbers can change it. The iD’s monochromator bandwidth is fixed at 15 nm excitation and 25 nm emission.</strong></td>
<td><strong>Most builds are fixed at a 16 nm band</strong>, including the MF hybrid (monochromator plus filter cube). Only the four M2 part numbers can set the band, <strong>9–50 nm in 1 nm steps</strong>. Agilent’s own H1 page says variable bandwidth delivers <strong>“increased sensitivity and increased specificity,”</strong> so by Agilent’s account the 16 nm builds give up both. At launch BioTek put the variable monochromator on its higher-tier H4 and kept it off the H1.</td>
<td><strong>Fixed:</strong> 15 nm excitation, 25 nm emission. There is no bandwidth setting, so the user can’t narrow the band to separate two close colors or widen it to collect more light from a dim dye.</td>
<td>Fixed on every iD and on eight of twelve H1 builds. There is no bandwidth setting on an iD. A dim dye or a broad luciferase can’t be given a wider band to collect more light, and two close emission colors can’t be given narrower ones to separate them. Agilent’s own page says variable bandwidth delivers “increased sensitivity and increased specificity.” By that account, eight of the twelve H1 builds give up both.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); Agilent Synergy H1 product page (fetched 2026-09-24); BioTek Synergy family launch brochure (Sept 2010); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 142; iD5 User Guide (2018), Table A-4.</td>
</tr>
<tr>
<td>Spec · FP precision · ● own documents · ★ own-spec miss</td>
<td><strong>The H1’s FP figure has been 5 mP in every manual since 2010 and 2 mP, with no plate, on the 2026 data sheet. Through the monochromator the iD5 needs ten times the dye to reach the FP precision its filters reach.</strong></td>
<td><strong>The H1 manual guarantees 5 mP</strong> SD at 1 nM fluorescein (mP: lower is better), under requirements that <strong>“apply to 96-well plates.”</strong> Its qualification test passes a reader at <strong>SD &lt;5 mP</strong>, and reaches it with <strong>60 measurements per data point</strong> in a Costar 96-well black plate. The history: 5 mP at launch in 2010 (no plate), 5 mP in the 2016 manual and in the 2022 IFU (instructions for use), then <strong>2 mP with no plate format</strong> on the 2026 data sheet, 2.5× better on paper (calculated). A 1.2 mP figure appears only in field emails.</td>
<td>iD5 only. MD’s 2018 guide, on one page: <strong>5 mP at 10 nM</strong> through the monochromator, <strong>5 mP at 1 nM</strong> with filters (mP measures FP precision; smaller is better). <strong>The monochromator needs ten times the dye for the same precision.</strong> Optimized: 2 mP at 10 nM against 1 mP at 1 nM. The live spec page now prints the filter figure only. iD3: <strong>Not offered.</strong></td>
<td>Both guarantee 5 mP. An mP figure is scatter, so 5 mP against 2 mP is 2.5 times the noise and about six wells averaged to one. BioTek’s own qualification test reaches 5 mP with 60 measurements per data point in a 96-well plate at 200 µL, ten times the fluorescein a small-volume 384 well holds.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 93, 100, 142–143; Agilent <a href="https://www.agilent.com/cs/library/packageinsert/public/SynergyH1_IFU_8041005IAW.D.pdf">Synergy H1 IFU Rev D</a> (Aug 2022; fetched 2026-09-24); Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; BioTek Synergy family launch brochure (Sept 2010); Field experience; iD5 User Guide 5059784 B (2018), Tables A-4 and A-5; MD live specification data (Sept 2026).</td>
</tr>
<tr>
<td>Spec · Luminescence sensitivity · ● own documents</td>
<td><strong>The H1 manual guarantees 75 amol of ATP; the data sheet prints 10, with no plate and no flash or glow condition. The iD reads luminescence on the same cooled, red-sensitive detector it uses for far-red fluorescence.</strong></td>
<td><strong>The H1 manual guarantees ≤75 amol/well ATP in a 96-well plate (30 amol typical), 7.5× worse than the data sheet’s 10 amol</strong> (calculated). The sheet’s figures, 10 amol (filters) and 20 amol (monochromator), name <strong>no plate and no flash or glow condition</strong>. With the red-shifted PMT, the optional detector that reaches 900 nm, the guarantee is worse again: <strong>≤500 amol</strong>. <strong>No crosstalk aperture</strong> in the luminescence path. The 75 amol guarantee is tested with a 10-second read per well: about 16 and a half minutes for a 96-well plate at that setting (estimated).</td>
<td>Top: <strong>10 pM (96-well) / 20 pM (384-well) guaranteed</strong>, ATPlite. The live spec page prints lower figures, 2 / 4 pM ATP. The sensitive setting covers <strong>“300–650 nm for ‘All Wavelengths’ setting.”</strong> No figure is published for the monochromator path. Bottom: <strong>300 / 400 pM</strong>, 30× and 20× weaker than the top (calculated), and “a factory-installed optional configuration.” The detector is <strong>one ultra-cooled PMT</strong> shared with far-red fluorescence. A tube that reads far red carries high dark current (signal with no light on it), which cooling suppresses (inferred). Field experience: cooling makes that tube <strong>just good enough to be bad</strong> in luminescence. MD’s 20 amol flash figure matches an MD application note that used <strong>“a 2-second delay and a 10-second read”</strong> per well: about 20 minutes for a 96-well plate at that setting (estimated).</td>
<td>A detector that reads to 850 nm carries a high dark signal, which is why the iD’s is cooled, and luminescence is the mode that suffers most from dark signal. MD’s headline flash figure matches a 10-second read per well. From the bottom the guaranteed limit is 20 to 30 times weaker than from the top, and only if the option was fitted at the factory.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 143; Agilent Synergy H1 IFU Rev D (Aug 2022; BioTek Synergy family launch brochure (Sept 2010); Field experience; iD3 and iD5 user guides (2018), Tables A-6 and A-7; iD5e User Guide (2025); MD live specification data (Sept 2026); Field correspondence (2023); MD application note 1986A (2015).</td>
</tr>
<tr>
<td>Spec · Detectors · ● own documents</td>
<td><strong>The H1 has one detector per light path, so every two-color read is two reads. The iD has one cooled detector for every mode, and its manuals say to power the reader off when not in use without giving a warm-up time.</strong></td>
<td><strong>One PMT (photomultiplier tube, the light detector) per light path</strong>: one for the monochromators, one for the filter cube. So a two-color filter read goes <strong>one after the other</strong>, the two colors measured at different moments. Absorbance uses a photodiode. A red-shifted PMT option reaches 900 nm. Any read saturates at <strong>99,999 RFU</strong> (relative fluorescence units, the reader’s signal count).</td>
<td><strong>One “ultra-cooled photomultiplier tube” (PMT, the light detector) for every mode</strong>, with fluorescence emission to 850 nm. So every two-color read is two reads, one after the other. MD names no photocathode (the light-sensitive surface that sets which colors a tube sees). A tube that reads to 850 nm is red-extended, and red-extended tubes carry high dark current (signal with no light on it), which cooling suppresses (inferred). Field experience: the red tube is why it is cooled, and cooling makes luminescence <strong>just good enough to be bad.</strong> No warm-up, stability or drift figure published. Both iD user guides say <strong>“Power off the instrument when not in use,”</strong> and neither gives a warm-up time for the cooled detector.</td>
<td>One detector means every two-color read is two reads. The iD’s is cooled to hold down its dark signal, and the manuals tell owners to switch the reader off between uses. Nothing says how long the detector takes to get cold again, so the first luminescence plate of a session is read at an unknown point on the cool-down. Ask MD how long after power-on the luminescence specification applies.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 142, 148; Agilent Synergy H1 IFU Rev D (Aug 2022; Thermo/Pierce–BioTek app note AN101613 (2013); Field experience; MD live specification data (Sept 2026); iD5e brochure (2025); PMT dark-count measurement (2015); Field correspondence (2023); iD5 User Guide (2018) and iD5e User Guide (2025), maintenance chapters.</td>
</tr>
<tr>
<td>Spec · FI sensitivity · bottom · ● own documents</td>
<td><strong>The H1’s filters read from the top only, so every bottom read uses the monochromator. From the bottom the iD is 2.5 times weaker than from the top on MD’s optimized figures.</strong></td>
<td>Monochromator only: <strong>4 pM (400 amol/well)</strong>, fluorescein, 384-well. <strong>Filters read top only</strong>, so every bottom read uses the monochromator, the less sensitive of the two paths (10× on the top-read data sheet). The H1 manual guarantees <strong>≤20 pM</strong> bottom, 96-well.</td>
<td>Monochromator, 384-well, optimized: 2.5 pM from the bottom against 1 pM from the top, <strong>2.5× weaker from the bottom</strong> (calculated). Read height is adjustable, and MD says it <strong>“should be optimized for each new lot of microplates or assay volume used,”</strong> so it is one more setting to re-tune when the plates or the volume change.</td>
<td>Cell assays are read from below, and on the H1 that means the weaker path at a fixed 16 nm band, every time. Filter fluorescence, FP and filter TRF can’t be read from the bottom at all. On the iD the read height is one more setting to re-tune when the plate lot or the volume changes.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 142; Agilent Synergy H1 IFU Rev D (Aug 2022; iD5e User Guide (2025); MD THUNDER TR-FRET application note (2021).</td>
</tr>
<tr>
<td>Spec · Luminescence dynamic range · ● own documents</td>
<td><strong>Agilent publishes no luminescence dynamic range for the H1, and the software marks overflow above 99,998 counts. The iD’s seven decades of luminescence are an endpoint figure; a kinetic gets three.</strong></td>
<td><strong>Not published</strong> in decades or counts (2026 data sheet, 2010 table, 2016 manual). Gen5, BioTek’s reader software, marks a reading as overflow above <strong>&gt;99,998</strong> counts. In BioTek’s own luciferase note the operator had to set the gain by hand to stay <strong>“below the photomultiplier tube (PMT) saturation threshold (overflow).”</strong> A 2020 comparison table gave the H1 0–5.8 million luminescence counts, conditions unstated.</td>
<td><strong>&gt;7 decades</strong> (a decade is a factor of ten) is an endpoint figure, reached by AutoPMT choosing a gain for each well. <strong>A kinetic runs at a fixed gain</strong>, and each gain covers <strong>“a nominal dynamic range of three decades”</strong> (MD, 2026). The Low gain <strong>“requires Attenuation/Optical Density setting 0–3,”</strong> a gray filter that dims bright wells so they don’t saturate the detector.</td>
<td>Seven decades on the iD depend on the automatic gain re-reading wells, which a kinetic can’t use. At one fixed gain the range is three decades.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy family launch brochure (Sept 2010); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016); Thermo/Pierce–BioTek app note AN101613 (2013); BioTek Gen5 manual (Synergy HT/Synergy 2): overflow &gt;99,998 is documented for the Synergy HT and applied to the H1 by equivalence with BioTek's own 5-decade figure; Field report (Nov 2020); Field experience; iD3 and iD5 user guides (2018); MD technical note 2856A (March 2026).</td>
</tr>
<tr>
<td>Spec · TRF sensitivity · ● own documents</td>
<td><strong>The H1 manual guarantees 250 fM of europium; the data sheet prints under 40 fM, with no plate. MD guarantees the iD5’s TRF at 100 fM with the add-on module and prints 10 fM as optimized. The iD3 has no TRF.</strong></td>
<td><strong>The H1 manual guarantees ≤250 fM europium, 96-well, more than 6× worse than the data sheet’s &lt;40 fM</strong> (filters, top, <strong>no plate</strong>; calculated). The 2010 table gave 100 fM. TRF also runs on the monochromator, and BioTek’s manual steers users off it: <strong>“the filter-based fluorescence system is more sensitive for TRF and is the better choice.”</strong> The light source is a xenon flash lamp; <strong>no laser is offered.</strong></td>
<td>iD5 only. Standard: 150 fM guaranteed. With the Enhanced TRF module (the add-on optics block for TR-FRET and HTRF): <strong>100 fM guaranteed</strong>, 10 fM optimized (the brochure’s “2 amol/well”). The module improves the guaranteed figure 1.5× (calculated). The customer fits it with a hex key on a powered-on instrument. iD3: <strong>Not offered.</strong></td>
<td>The two figures are ten times apart, a hundred replicate wells by the square rule (calculated). The brochure’s “2 amol/well” is the optimized one.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 40, 143; Agilent Synergy H1 IFU Rev D (Aug 2022; BioTek Synergy family launch brochure (Sept 2010); iD5 User Guide (2018), Tables A-8 and A-9; iD5 User Guide rev H (2022); iD5e brochure (2025).</td>
</tr>
<tr>
<td>Spec · Absorbance · ● own documents</td>
<td><strong>A full absorbance spectrum on the H1 takes an hour or more a plate, and its 3 OD accuracy figure tightened threefold between two Agilent documents. MD publishes no spectrum speed for the iD, and by user reports its pathlength correction fails on turbid, colored and non-aqueous samples.</strong></td>
<td><strong>A full 200–1000 nm scan takes “an hour or more” per plate</strong> (a 2020 estimate). Monochromator, <strong>230–999 nm</strong> (200 nm on the A builds, the part numbers with upgraded absorbance), bandwidth <strong>4 nm UV / 8 nm visible</strong> (≤3 nm on A builds), 0–4 OD, <strong>&lt;1% at 3.0 OD.</strong> Agilent’s 2025 product page gave absorbance accuracy as <strong>“&lt;3% at 3.0 OD typical”</strong>; the August 2026 data sheet says <strong>“&lt; 1% at 3.0 OD,”</strong> three times tighter with “typical” gone, and Agilent’s instructions guarantee nothing above 2.5 OD.</td>
<td>Monochromator, 230–1000 nm, 4 nm bandwidth, accuracy <strong>±2 nm</strong>, 0–4 OD. Spectrum speed <strong>not published.</strong> PathCheck is MD’s correction that scales each well’s absorbance to a 1 cm cuvette path. User reports list the samples it can’t correct: turbid, high-salt and non-aqueous samples, Lowry assays, hemoglobin, red or purple samples.</td>
<td>MD’s pathlength correction, PathCheck, doesn’t work on turbid, high-salt or non-aqueous samples, Lowry assays, hemoglobin, or red or purple samples, by user reports.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 141; Field report (Nov 2020); Agilent Synergy H1 product page (2025); Agilent Synergy H1 IFU Rev D (2022); iD5 User Guide (2018); User reports (undated).</td>
</tr>
<tr>
<td>Spec · Cooling · ● own documents</td>
<td><strong>The H1 can’t hold a plate below 4 °C above the room. The iD has no chamber cooling, and the temperature it displays is the air’s.</strong></td>
<td><strong>Not offered.</strong> The lowest incubation setting is 4 °C above room temperature (ambient +4 °C).</td>
<td><strong>No chamber cooling.</strong> The lowest setting is 5 °C above the room. The only cooling MD names is the “ultra-cooled” PMT, the detector. The manual says the sensors read <strong>“the temperature of the air inside the chamber, not the temperature of the samples in the plate,”</strong> so the displayed temperature is the air’s. Equilibration takes about an hour, per the iD3 guide.</td>
<td>MD’s manual says the sensors read “the temperature of the air inside the chamber, not the temperature of the samples in the plate,” and that a plate takes about an hour to equilibrate. A 37 °C kinetic started on a room-temperature plate runs cool for most of its first hour while the screen says 37.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 2; Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); iD5 User Guide (2018), Environmental Control; iD3 User Guide (2018), p.45; MD live specification data (Sept 2026).</td>
</tr>
<tr>
<td>Spec · Shaking · ● own documents</td>
<td><strong>BioTek’s manual warns that on older firmware the H1’s shaking “may stop prematurely with no error message.” The iD shakes at three speeds on one fixed 1.7 mm orbit.</strong></td>
<td>Linear, orbital, double orbital, <strong>1–6 mm</strong> in 1 mm steps, 3–18 Hz. BioTek’s manual warns that on older firmware shaking <strong>“may stop prematurely with no error message.”</strong></td>
<td>MD support: <strong>“Amplitude: 1.7 mm for all shake intensities.”</strong> Low 448, Medium 517, High 577 rpm: <strong>three speeds on one orbit.</strong> The user can change the speed but not the size of the orbit. Orbital or double orbital. Advanced shaking is an upgrade.</td>
<td>Low, Medium and High on an iD span 448 to 577 rpm. The gentlest setting is brisk and the strongest isn’t much stronger, and the orbit can’t be changed.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 38, 41; MD support answer #20267 (2017); iD5e brochure (2025).</td>
</tr>
<tr>
<td>Spec · Gas control</td>
<td><strong>The H1’s gas control is a separate controller unit, on some part numbers, and goes no lower than 1% O₂. MD’s gas mixer goes no lower than 1% O₂, the customer installs it, and MD says its O₂ ceiling “is altitude dependent.”</strong></td>
<td>CO₂ 0–20%, O₂ 1–19%, ±0.1% resolution, through a <strong>separate gas controller unit</strong>, on the part numbers with the G (gas) option only.</td>
<td>Optional gas mixer, <strong>“user-installable”</strong> (the customer fits it): O₂ 1–21%, CO₂ 0.1–15%, ±1.0%. The O₂ ceiling <strong>“is altitude dependent.”</strong> No humidity control.</td>
<td>A hypoxia protocol below 1% O₂ has no setting on this mixer.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), parts list; iD5e brochure (2025), gas mixer footnotes.</td>
</tr>
<tr>
<td>Spec · Plate formats · ● own documents</td>
<td><strong>The H1 stops at 384 wells. The iD stops at 384 wells.</strong></td>
<td><strong>6- to 384-well. No 1536</strong>, at launch or today. Take3 micro-volume plates. Injectors to 384. <strong>No crosstalk aperture</strong>, the mask that blocks light from neighboring wells, which matters most in dense plates and luminescence.</td>
<td>6- to 384-well. <strong>No 1536.</strong> Plate height <strong>“must not exceed 22 mm, including the lid.”</strong> SpectraCuvette adapters (plate-sized holders for cuvettes) without a sticker <strong>“cannot be used in the SpectraMax iD3 or SpectraMax iD5.”</strong></td>
<td>Both stop at 384 wells.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 140; BioTek Synergy family launch brochure (Sept 2010); Field experience; iD3 User Guide (2018), p.16; iD5 User Guide (2018), p.139; iD5e User Guide (2025).</td>
</tr>
</tbody>
</table><h3 id="features">FEATURES</h3><p><em>How each reader is built, and what the construction asks of the person using it.</em></p><table>
<thead>
<tr>
<th>Tag</th>
<th>The finding</th>
<th>Synergy H1</th>
<th>SpectraMax iD3 / iD5</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Feature · Dynamic range · gain · ● own documents</td>
<td><strong>A single H1 read tops out at 99,999 counts, so somebody sets the gain. On an iD kinetic, somebody picks one gain for the whole plate before the run.</strong></td>
<td><strong>A single read tops out at 99,999: any brighter well is clipped at that number.</strong> The H1 manual, error code 4Exy: <strong>“Detector saturated (too much light). Relative Fluorescing Units (RFU) reached (99999).”</strong> Its remedy: <strong>“Try lowering the gain/sensitivity,”</strong> which means reading again at a lower gain. Gain is set for each read, as a number or scaled to the well the user picks as brightest. BioTek’s 2010 table gave the H1 <strong>5 decades</strong> of fluorescence range; today’s data sheet says 7 for the same model name. BioTek’s 2007 Gen5 guide says what the extended range is for: to <strong>“reduce the risk of over-ranging in kinetic mode (when the signal grows over time).”</strong> A kit maker’s validated 2025 recipes for the H1 still run <strong>“Standard (0 to 99,999)”</strong> with the gain scaled to the brightest wells, and add: <strong>“we recommend readjusting the gain if overflow wells are observed.”</strong></td>
<td><strong>Kinetic reads run at a fixed gain chosen before the run</strong> (gain is the detector’s amplification: high for dim wells, low for bright ones). MD, March 2026: <strong>“For kinetic read, the PMT settings have to be fixed and it is recommended to start with a Medium PMT.”</strong> Each gain covers <strong>“a nominal dynamic range of three decades”</strong> (a decade is a factor of ten). MD’s own Figure 3 shows what the choice costs: High saturates at 33 nM, Medium at 333 nM, and Low is <strong>“losing sensitivity at low concentration.”</strong> Add a second wavelength and <strong>“the PMT Gain is set to High and cannot be changed.”</strong> Only endpoints get AutoPMT (MD’s automatic gain), which works per well: a pre-read at High, then re-reads of saturated wells at Medium and Low. User reports: the longest interval between kinetic reads is <strong>600 s</strong>.</td>
<td>Neither sets the gain for each well within one read. On the H1 the gain is a number someone chooses, or a scale set from the well they guess is brightest. A well that turns out brighter is clipped at 99,999, and the manual’s remedy is to lower the gain and read again. A kinetic that grows during the run overflows partway through; BioTek’s own guide says the extended range was added to reduce that risk, and validated recipes still run the standard one. Users carry their gain settings as hand-picked numbers that have to be found again on another unit. A student sets up an enzyme kinetic on an iD and picks Medium, as MD recommends. Partway through, the fast wells hit the ceiling and flat-line, and the slow wells never climb out of the noise. Nobody knows until the run is over, and the rerun at another gain rescues one end of the plate and loses the other. MD’s automatic gain covers six decades, on endpoint reads only. Pull up your last kinetic and divide the brightest well by the dimmest: above 1,000, one fixed gain can’t hold both ends.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 91–93, 148; BioTek Synergy family launch brochure (Sept 2010); Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Gen5 manual (Synergy HT/Synergy 2): overflow &gt;99,998 is documented for the Synergy HT and applied to the H1 by equivalence with BioTek's own 5-decade figure; Field experience; BioTek Gen5 User’s Guide Rev C (2007), p. 165; BellBrook Labs Transcreener validation notes for Agilent BioTek readers (2025); MD technical note 2856A, PMT gain adjustment (March 2026), Fig. 3; iD3 and iD5 user guides (2018), gain settings (Auto “not available for Kinetic type”); SoftMax Pro 7.0.2 guide (2017), p.227; User reports.</td>
</tr>
<tr>
<td>Feature · Crosstalk apertures · ● own documents</td>
<td><strong>The H1 has no crosstalk aperture, and Promega measured its luminescence crosstalk at two values 9.6 times apart depending on the mode used last. The iD describes no crosstalk aperture, and MD support has told customers to use every other well.</strong></td>
<td><strong>No crosstalk aperture</strong> (the mask between the plate and the optics that blocks light from neighboring wells). None is described anywhere in the H1 manual; luminescence reads through an <strong>empty cube position</strong>, and no crosstalk figure is published. Promega measured well-to-well crosstalk on one H1 two ways, 96-well: <strong>530 vs 5,063 RLU per 10⁶</strong>, 530 after monochromator mode and 5,063 after filter mode, 9.6× apart (calculated). Which mode the software was in first decided the answer. Same figure, same plate: a GloMax, Promega’s own luminometer, let <strong>73 RLU</strong> through. Put 5,063 in counts: a well reading <strong>1,000,000</strong> puts about <strong>5,000</strong> into its neighbor, which is more than many samples read. Promega’s caption: <strong>“The same multimode reader produces differing well-to-well cross talk dependent upon instrument setup.”</strong> Promega sells the GloMax, so lean on the H1-against-itself pair.</td>
<td><strong>No crosstalk aperture described</strong> (an aperture is a mask that limits the read to one well, so light from neighboring wells doesn’t leak in). Crosstalk spec: &lt;0.1% in <strong>96-well half-area</strong> plates, &lt;0.2% in 384 <strong>small-volume</strong>, white Costar. Field reports say MD support <strong>“requests that customers use every other well when this is an issue,”</strong> which gives up half the plate.</td>
<td>Neither has a crosstalk aperture. Put the larger figure in counts: a well reading 1,000,000 puts about 5,000 into its neighbor, more than many samples read. Which figure a given H1 delivers depends on whether the software was last in monochromator or filter mode, which no user thinks to control. Labs end up leaving empty wells between samples. When a bright well lifts its neighbors on an iD, the remedy reported from the field is to leave every other well empty, which halves the plate. MD’s crosstalk specification is quoted only for half-area 96-well and small-volume 384-well white plates.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016) (full text searched); Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); Promega Figure 132 (2025); Field experience; iD5 User Guide (2018), Table A-6; iD3 User Guide (2018), p.108; Field reports (2023) and user reports.</td>
</tr>
<tr>
<td>Feature · Monochromator · dichroic · ● own documents</td>
<td><strong>The H1’s monochromator path has no dichroic mirror and a bandwidth fixed at 16 nm on most builds. The iD3 has no filters, so every fluorescence read goes through a monochromator MD’s own brochure rates 10 to 40 times behind filters in the near-IR.</strong></td>
<td><strong>The monochromator path has no dichroic mirror</strong> (the mirror that sends excitation light down to the plate and lets the emitted light back up; each one works for one color band). Dichroics sit only in the filter cube, the removable block that holds the filters, which fits <strong>“two half-size, or one full-size”</strong> mirror. BioTek’s H1 manual says what the mirror buys: <strong>“Dichroic mirrors provide better sensitivity than 50% mirrors, but they are dye-specific.”</strong> The monochromator path, gratings at a <strong>fixed 16 nm</strong> band on most builds, gets none of that sensitivity.</td>
<td><strong>MD’s own brochure rates its filters “10–40 times more sensitive than conventional monochromator based detection”</strong> in the near-IR. <strong>The iD3 has no filters</strong>, so every iD3 fluorescence read goes through the monochromator, near-IR dyes included. The monochromator path has no dichroic mirror (the mirror that sends excitation light down to the plate and lets the emitted light back up), so on that path there is no mirror to buy or swap.</td>
<td>Neither monochromator has a dichroic, and neither tunes one. BioTek’s own manual says dichroic mirrors “provide better sensitivity than 50% mirrors, but they are dye-specific.” On the H1 the mirrors live only in the filter cube. The monochromator, the path that needs no parts, gets none of that sensitivity, can’t change its bandwidth on most builds, and is the only path that reads from below. On the iD3 there is no stronger path to fall back on. A dim red dye is read on the monochromator, at a fixed bandwidth, with no mirror matched to the dye.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 2, 32, 45; Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy family launch brochure (Sept 2010); iD5e brochure (2025); iD5 brochure (2017), p.6; iD5 User Guide (2018).</td>
</tr>
<tr>
<td>Feature · Changing dye color · ● own documents</td>
<td><strong>On the H1 a new dye means new filters fitted into the one cube, or the monochromator at a tenth of the sensitivity. On the iD3 a new color is a software setting with no filters behind it; on the iD5 a color outside the standard filters means buying a filter slide.</strong></td>
<td><strong>A new dye color means new filters in the cube, or the monochromator.</strong> The H1’s one filter cube (the removable block that holds the filters and mirrors) carries two filter sets. For a color outside them the user fits new filters by hand and updates Gen5, BioTek’s reader software. Custom filters <strong>“ship separately from the instrument, and have a typical lead time of 6 weeks.”</strong> The mirror has to suit the dye too: <strong>“Dichroic mirrors provide better sensitivity than 50% mirrors, but they are dye-specific.”</strong> A 50% mirror, a plain half-silvered mirror, works at any color, and at best a quarter of the light survives (calculated). The route with no parts is the monochromator: <strong>10× less sensitive</strong> than the filters on Agilent’s data sheet, <strong>fixed at 16 nm</strong> on most builds, and the only path for bottom reads. BioTek’s own filter guide recommends <strong>28 different cube combinations</strong> for its list of fluorescent proteins, for a reader that holds one cube.</td>
<td><strong>On the iD3 a new color is a software setting, and there are no filters to fall back on.</strong> The monochromator sets the color, at a fixed bandwidth of 15 nm excitation and 25 nm emission. <strong>On the iD5, a color the standard filters don’t cover means buying a filter slide</strong> (a removable holder that carries a filter into the light path; the reader <strong>“automatically detects the identification code of the filter”</strong>) or reading on the monochromator instead. The standard kit is 350/60, 490/10 and 616/10 nm plus FP polarizers. Red slides are extra, and HTRF needs its own set (340/70, 520/15, 616/10, 665/10). The cost of falling back on the monochromator, in MD’s own brochure: filters are <strong>“10–40 times more sensitive than conventional monochromator based detection”</strong> in the near-IR. In FP the monochromator needs <strong>10 nM</strong> of dye for the 5 mP that filters reach at 1 nM.</td>
<td>The H1 holds one cube with two filter sets. A third color means opening the front door, fitting filters by hand and telling the software, or buying another cube, with custom filters on a six-week lead. BioTek’s own guide recommends 28 cube combinations for its list of fluorescent proteins, on a reader that holds one. The iD’s monochromator does make a new dye a setting. The cost is in what the setting can’t change: the bandwidth is fixed at 15 nm excitation and 25 nm emission, so a dim dye can’t be given a wider band and two close colors can’t be given narrower ones.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 32, 44–48, 142; BioTek Filter, Mirror and LED List, Rev 06/19/13, pp. 5–8; Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Fluorescent Proteins: Filters, Mirrors and Wavelengths (Jan 2013); iD5 brochure (2017), pp.3 and 6; iD5 User Guide (2018), Tables A-4 and A-5; MD filter part list (2017); iD5e brochure (2025).</td>
</tr>
<tr>
<td>Feature · Touchscreen · embedded PC · ● own documents</td>
<td><strong>The H1 runs from a PC with Gen5. The iD’s touchscreen can’t run injectors, FRET or TR-FRET, and it locks when a PC is connected.</strong></td>
<td>No embedded computer. Runs from a PC with Gen5, BioTek’s reader software.</td>
<td><strong>The design routes every kinetic, multi-wavelength or spectrum user to a PC, a SoftMax Pro seat and a paid Import license</strong> (the SoftMax Pro feature that brings touchscreen data into the PC software). MD support: <strong>“I recommend performing the read through SoftMax Pro and not the touchscreen.”</strong> Moving that data off the screen needs the Import feature, which <strong>“must be purchased.”</strong> Injectors, FRET, TR-FRET and Western blot are PC-only. Connect a PC and <strong>the touchscreen locks</strong>; in GxP (regulated-lab) mode it locks for everyone. The screen runs on a built-in computer: <strong>“Data is stored on the reader’s hard drive.”</strong> <strong>When that computer fails, the interface fails, and the repair is charged as an instrument repair.</strong> In public, a ResearchGate thread is titled <strong>“Has anyone had problems with the built-in computer of the Spectramax ID3?”</strong> User reports: two separate software packages to learn, and touchscreen updates cannot be uninstalled. MD’s own release notes record that after Windows updates an iD5 <strong>“keeps on reading in simulation mode adding fake results,”</strong> with <strong>“No error message displayed.”</strong> MD fixed it in SoftMax Pro 7.1.</td>
<td>MD has the touchscreen, and a built-in computer that can fail. Look at what the touchscreen makes a lab do. Learn two software packages. Bring a PC to the reader for anything with injectors, FRET or TR-FRET, and lock everyone else out of the screen while it is connected. Export kinetic, spectrum or multi-wavelength data to a desk PC, and buy the Import feature to open it there. Behind the screen is a built-in computer; when it fails the reader is down, and the repair is charged as an instrument repair.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 2; MD support answer #20280 (2017); iD3 User Guide (2018), pp.11/18/46/81; iD5 brochure (2017), p.4; SoftMax Pro 7.0.2 guide (2017), p.17; ResearchGate thread (cited May 2025); Field reports (2023, 2025); User reports; Field experience; SoftMax Pro Release Notes, Version 7.1.2 (2021), tracking IDs 284 and 296.</td>
</tr>
<tr>
<td>Feature · Luminescence path · ● own documents</td>
<td><strong>The H1 has no luminescence optic of its own; light passes through an empty cube position or straight to the detector. The iD’s sensitive luminescence setting stops at 650 nm; the 850 nm headline belongs to a path with no published sensitivity.</strong></td>
<td><strong>“Luminescence is measured through an empty filter position in the filter cube,”</strong> or through a direct-to-PMT channel, <strong>“no filtering, white light only.”</strong> There is no luminescence optic of its own. BioTek’s own qualification protocol reads luminescence with the excitation position set to <strong>“Plug”</strong> (blocked) and the emission position to <strong>“Hole”</strong> (empty). <strong>No aperture</strong>, the mask between the plate and the optics that blocks light from neighboring wells, <strong>is described anywhere in its manual.</strong></td>
<td>The sensitive path is the “All Wavelengths” setting: <strong>“300–650 nm for ‘All Wavelengths’ setting.”</strong> Bottom reads use <strong>“300–675 nm for L 675/SP filter,”</strong> a short-pass filter that blocks light above 675 nm. The monochromator path reaches 850 nm, but its sensitivity is <strong>not published.</strong> The live spec page prints “Lumi: 300 - 850 nm” with no qualifier, so the headline range comes from the path with no published sensitivity.</td>
<td></td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 2, 83–84 (full text searched); Field experience; iD3 User Guide (2018), p.108; iD5 User Guide (2018), Tables A-6 and A-7; MD live specification data (Sept 2026).</td>
</tr>
<tr>
<td>Feature · Multicolor luminescence · BRET · ● own documents</td>
<td><strong>The H1 reads the two BRET colors one after the other, with no crosstalk aperture. The iD reads the two BRET colors one after the other on one detector, with the gain locked at High.</strong></td>
<td>BRET is listed on Agilent’s product page. <strong>The two colors are read one after the other</strong>, so donor and acceptor are measured at different moments. BioTek’s own dual-luciferase note reads a 20 nm band at 485 nm (485/20), then everything above 640 nm (640LP), <strong>1 s each</strong>, after a single injection. The same note, on Gaussia luciferase: <strong>“some additional signal variability with Synergy H1 in the final three decades of the dilution series,”</strong> the dim end. Luminescence on the monochromator is for spectral scans. <strong>No crosstalk aperture</strong> between the plate and the optics.</td>
<td>BRET and dual-luciferase are sold as expansions. <strong>One PMT (the reader’s single light detector) reads the two colors one after the other</strong>, so donor and acceptor are measured at different moments. Two wavelengths also lock the gain (the detector’s amplification) at its highest setting: <strong>“In multiple-wavelength reads, the PMT Gain is set to High and cannot be changed.”</strong> The sensitive luminescence setting, “All Wavelengths,” stops at <strong>650 nm</strong>; which path a BRET acceptor read uses is not stated. Promega’s NanoBRET manuals list the instruments they have experience with. <strong>The iD3/iD5 is not on that list.</strong></td>
<td>BRET on the H1 is two reads at different moments on one detector, and with nothing masking the well a bright neighbor’s light reaches both. A BRET ratio on the iD is built from two reads taken at different moments, and with two wavelengths the software locks the gain at its highest setting, where a bright donor is closest to the ceiling.</td>
<td>Thermo/Pierce–BioTek app note AN101613 (2013); Agilent Synergy H1 product page (fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 2; Field experience; iD5 brochure (2017); SoftMax Pro 7.0.2 guide (2017), p.227; iD3 and iD5 user guides (2018), luminescence tables; Promega <a href="https://www.promega.com/-/media/files/resources/protocols/technical-manuals/500/nanobret-target-engagement-intracellular-kinase-assay-adherent-format-protocol.pdf?la=en">TM598</a> (2025) and <a href="https://www.promega.com/-/media/files/resources/protocols/technical-manuals/101/nanobret-target-engagement-intracellular-hdac-assay-protocol.pdf">TM483</a> (2016), section 3.B.</td>
</tr>
<tr>
<td>Feature · Light path · ● own documents</td>
<td><strong>The H1’s monochromator reads through fibers, which BioTek says can’t carry polarized light. The iD’s monochromator reads through light guides; MD rates its own filters 10 to 40 times more sensitive in the near-IR.</strong></td>
<td>The monochromator path runs through <strong>fibers</strong>, which is why the H1 has no monochromator FP: BioTek’s manual says mirrors are required <strong>“because fibers cannot carry polarized light.”</strong> Agilent’s sheet puts the monochromator ten times behind the filters (2.5 against 0.25 pM).</td>
<td>The monochromator path reads through <strong>light guides</strong> (field experience). MD’s own brochure rates its filters <strong>“10–40 times more sensitive than conventional monochromator based detection”</strong> in the near-IR, and the iD3 has no filters.</td>
<td></td>
<td>BioTek Synergy H1 Operator’s Manual, PN 8041000 Rev K (2016); Agilent Synergy H1 data sheet 5994-3583EN (2026); Field experience; iD5 brochure (2017), p.6.</td>
</tr>
<tr>
<td>Feature · Monochromator · stray light · ● own documents</td>
<td><strong>BioTek’s own error table says the H1’s luminescence probe can pick up stray light during a monochromator read, and the fix is a plug in the cube. MD’s own 2004 deck says plate optics reflect “a considerable amount of lamp light” into the emission beam.</strong></td>
<td>Grating monochromators. The blocking figure, how well they reject light of the wrong color, is <strong>not published.</strong> BioTek’s own error table, on a monochromator fluorescence read: <strong>“the luminescence probe may be picking up stray light. Try installing a plug in the filter cube.”</strong> So stray light can reach the detector, and the fix is a part in the cube. On TRF, the manual: <strong>“the filter-based fluorescence system is more sensitive for TRF and is the better choice.”</strong></td>
<td>MD, 2004: <strong>“Optics in a microplate cannot be 90°, so a considerable amount of lamp light is reflected into emission beam. Raw background is much higher than in cuvette.”</strong> Lamp light that reaches the detector raises the background every dim sample has to beat. The deck predates the iD series.</td>
<td></td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 40, 148; BioTek TekTalk (Summer 2012); MD GEMINI wavelength-optimization presentation (2004).</td>
</tr>
<tr>
<td>Feature · Incubation · position · ● own documents</td>
<td><strong>Most H1 builds heat to 45 °C; the four M2 builds reach 70 °C. The iD’s lowest temperature is 5 °C above the room, and 55 to 66 °C needs a room at 25 °C.</strong></td>
<td>Four-zone incubation, ambient +4 °C to <strong>45 °C</strong>, or <strong>70 °C</strong> only on the four M2 builds (the variable-bandwidth part numbers). Uniformity <strong>±0.5 °C at 37 °C</strong> (Innovative Instruments test plate), per the 2016 manual.</td>
<td>From 5 °C above the room up to <strong>66 °C.</strong> Above 55 °C the lab itself must be warm: <strong>“At temperature range from 55°C (131°F) up to 66°C (150.8°F) ambient temperature of 25°C (77°F) is required.”</strong> The sensors read the air inside the chamber. Equilibration takes about an hour. MD’s 2025 iD3s brochure says <strong>“from ambient up to 66°C”</strong>; the specification row in the same brochure says <strong>“5°C above ambient to 66°C.”</strong></td>
<td></td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 2, 140; iD5 User Guide (2018), p.139 and Environmental Control; iD3 User Guide (2018), p.45; SpectraMax iD3s brochure 2091E (2025).</td>
</tr>
<tr>
<td>Feature · Top / bottom switching</td>
<td><strong>On the H1, filters read from the top only, so FP can’t be read from below at all. Bottom luminescence on the iD is a factory-fitted option, 20 to 30 times weaker than the top read.</strong></td>
<td>Top and bottom reads through the monochromators. <strong>Filters read top only</strong>, so filter FI, FP and filter TRF are top-only; with no monochromator FP, <strong>FP can’t be read from the bottom at all.</strong> Automated Z-focus (the reader sets its read height).</td>
<td>Software switch. Adjustable read height, re-optimized for each plate lot. Bottom luminescence is a <strong>factory-installed option</strong>, and it reads 300 / 400 pM against 10 / 20 pM from the top (96- / 384-well): <strong>30× and 20× weaker</strong> (calculated).</td>
<td></td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); Agilent Synergy H1 product page (fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 142; Thermo/Pierce–BioTek app note AN101613 (2013); iD5e User Guide (2025); iD5 User Guide (2018), Tables A-6 and A-7; MD THUNDER note (2021).</td>
</tr>
<tr>
<td>Feature · Simultaneous dual emission · ● own documents</td>
<td><strong>The H1 has one detector on its filter path, so two-color reads go one after the other. The iD reads the two colors of a ratio one after the other.</strong></td>
<td><strong>No.</strong> One PMT on the filter path, so two-color reads go <strong>one after the other</strong>, measured at different moments. BioTek’s own app note reads a 20 nm band at 485 nm (485/20), then everything above 640 nm (640LP), 1 s each. FP’s parallel and perpendicular channels come off the same filter PMT, so they are read in turn (inferred).</td>
<td><strong>Not offered.</strong> One PMT reads the two emissions in turn, so the two colors of a ratio are measured at different moments. SoftMax Pro: <strong>“In multiple-wavelength reads, the PMT Gain is set to High and cannot be changed.”</strong> FRET and TR-FRET are PC-only.</td>
<td>Neither offers it.</td>
<td>Thermo/Pierce–BioTek app note AN101613 (2013); Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 99–100; SoftMax Pro 7.0.2 guide (2017), p.227; iD5 User Guide (2018); MD live specification data (Sept 2026).</td>
</tr>
<tr>
<td>Feature · Upgrade path · ● own documents</td>
<td><strong>Agilent doesn’t publish whether a fixed-bandwidth H1 can be upgraded to variable bandwidth. On the iD5, bottom luminescence is factory-only, and the TR-FRET module is fitted by the customer.</strong></td>
<td>Modular: <strong>“upgrade options are available; contact BioTek Customer Care.”</strong> Filter cubes can be added any time, per Agilent’s rep. Whether a fixed 16 nm build can be upgraded to variable bandwidth (the M2 builds): not published.</td>
<td><strong>“Optional upgrades include bottom-read luminescence, TR-FRET (including HTRF), and western blot detection.”</strong> Who fits what: bottom luminescence is factory-only; the Enhanced TRF module (TR-FRET, HTRF, Western blot) is fitted by the customer with a 2.0 mm hex key, instrument powered on; the gas mixer is <strong>“user-installable.”</strong></td>
<td></td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 2; Agilent rep email (Mar 2026); iD5e brochure (2025); iD5 User Guide rev H (2022).</td>
</tr>
<tr>
<td>Feature · Detector cooling · room tracking</td>
<td><strong>The H1 has no cooling for its chamber or its detectors. The iD’s one detector is cooled, and MD publishes no stability or drift figure for it.</strong></td>
<td><strong>No cooling.</strong> The lowest incubation setting is 4 °C above the room. No detector drift figure is published.</td>
<td>One <strong>cooled PMT</strong> for every mode. MD publishes <strong>no warm-up, stability or drift figure</strong>, and its manuals say to power the reader off when not in use. No chamber cooling; the temperature sensors read chamber air.</td>
<td></td>
<td>BioTek Synergy H1 Operator’s Manual, PN 8041000 Rev K (2016); iD3 and iD5 user guides (2018); MD specification page.</td>
</tr>
<tr>
<td>Feature · Runtime calibration</td>
<td><strong>MD publishes no warm-up, stability or drift figure for the iD’s one cooled detector.</strong></td>
<td>Not confirmed.</td>
<td><strong>Not published.</strong> The iD3/iD5 guides and the live spec page give no warm-up, stability or drift figure for the cooled PMT, the reader’s one detector. MD’s check is three validation plates, sent back and factory-recertified once a year.</td>
<td></td>
<td>iD3 and iD5 user guides (2018); MD live specification data (Sept 2026); SpectraTest ABS1, FL1 and LM1 guides (2013).</td>
</tr>
<tr>
<td>Feature · Humidity · lids · ● own documents</td>
<td><strong>The H1 has no humidity control; its manual’s answer to evaporation is a lid. An iD injection run has neither humidity control nor a lid.</strong></td>
<td>No humidity control. For evaporation its manual says <strong>“Use microplate lids.”</strong></td>
<td><strong>No humidity control.</strong> The guide recommends a lid or seal against evaporation, but <strong>“For reads with injection, plates must be unlidded.”</strong> So an injection run has neither humidity control nor a lid.</td>
<td>An injection run on an iD has neither humidity control nor a lid.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 40; iD3 User Guide (2018), pp.45 and 112; iD5e User Guide (2025).</td>
</tr>
<tr>
<td>Feature · Imaging · footprint</td>
<td><strong>The H1 has no imaging and weighs under 25 kg. The iD has no imaging.</strong></td>
<td>No imaging. <strong>37.5 × 46.4 × 33 cm, &lt;25 kg</strong> (55 lb).</td>
<td>Imaging <strong>not offered.</strong> 40 kg; 53 × 60 × 40 cm.</td>
<td></td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); iD5 User Guide (2018), Table A-11; iD5e brochure (2025).</td>
</tr>
<tr>
<td>Feature · Optics identification</td>
<td><strong>The iD5 identifies its filter slides automatically.</strong></td>
<td>Not confirmed.</td>
<td>iD5 filter slides are <strong>identified automatically</strong>, so the software knows which filter is in. The iD3 takes no filters.</td>
<td></td>
<td>iD5 User Guide (2018).</td>
</tr>
<tr>
<td>Feature · Temperature · Alpha</td>
<td><strong>The H1 has no Alpha mode. The iD has no Alpha mode.</strong></td>
<td><strong>Not offered.</strong> No Alpha mode. The lowest incubation setting is 4 °C above room temperature (ambient +4 °C).</td>
<td><strong>Alpha not offered.</strong></td>
<td></td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 2; iD5 User Guide (2018); iD5e brochure (2025).</td>
</tr>
</tbody>
</table><h3 id="capabilities">CAPABILITIES</h3><p><em>What each reader can run, and under what conditions.</em></p><table>
<thead>
<tr>
<th>Tag</th>
<th>The finding</th>
<th>Synergy H1</th>
<th>SpectraMax iD3 / iD5</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Capability · HTRF · TR-FRET · ● own documents</td>
<td><strong>HTRF on the H1 is a filter cube, a flash lamp and two reads in sequence, and under 1% of published H1 papers mention it. In MD’s own THUNDER TR-FRET note the iD5 comes last of three MD readers, behind the two older ones.</strong></td>
<td>Read through the filter cube with a xenon flash lamp; <strong>no laser.</strong> Europium: <strong>&lt;40 fM</strong> on the data sheet, <strong>≤250 fM</strong> guaranteed in the H1 manual, 96-well. One detector on the filter path, so donor and acceptor are read <strong>in turn</strong>, at different moments, and the HTRF ratio is built from two separate reads. The monochromator is <strong>fixed at 16 nm</strong> on most builds, the same band for excitation and emission. Badged <strong>“HTRF compatible”</strong> at launch. <strong>Rare in print:</strong> of <strong>14,187</strong> published papers that name the H1, <strong>90 (0.6%)</strong> mention TR-FRET or HTRF. Of the 63 open-access ones, <strong>18</strong> could be confirmed as reading it on the H1; 13 used another reader and 26 don’t say. Labs that run it name the cube: <strong>“HTRF filter set (… 330/80 nm, … 620/10 nm, … 665/8 nm).”</strong></td>
<td>iD3: <strong>Not offered.</strong> MD’s iD3 guide lists three read modes: absorbance, fluorescence intensity and luminescence. iD5: <strong>MD’s own THUNDER note ranks the iD5 last of three MD readers</strong> on signal-to-background (higher is better): <strong>iD5 3.4 · i3x 3.7 · M5e 4.5</strong>, with a footnote that the M5e performs like the early-2000s M5. To run it at all takes the iD5 plus the Enhanced TRF module, fitted by the customer with a hex key on a powered-on instrument. Optimal results need a 320 nm excitation filter. Certified for HTRF. The two emissions are read one after the other, and with two emissions the gain is locked at High. TR-FRET is not on the injector list. In published papers, TR-FRET or HTRF appears in <strong>0.4%</strong> of the 2,817 that name the iD3 and <strong>2.1%</strong> of the 1,503 that name the iD5.</td>
<td>Neither is a TR-FRET reader of choice. The H1 can run TR-FRET, with a purchased cube, no laser, one detector reading the two colors in turn, and a europium guarantee of 250 fM. Labs mostly don’t: of 14,187 published papers that name the H1, 90 mention TR-FRET or HTRF, and only 18 of the open-access ones could be confirmed as reading it on the H1. A lab buys the newest SpectraMax and gets, on MD’s own table, less signal-to-background than the i3x it replaced and less than the M5e, a design from the early 2000s: 3.4 against 3.7 and 4.5, one lab, one lysate, one kit. To run TR-FRET at all the customer fits the add-on module with a hex key. The iD3 can’t run it.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 143; BioTek Synergy family launch brochure (Sept 2010); Published papers indexed in Europe PMC (counted Oct 15, 2026); Structural Genomics Consortium, Toronto (2026); MD THUNDER TR-FRET application note (2021), live Sept 2026; iD5 User Guide rev H (2022); iD5 User Guide (2018), Table A-12; SoftMax Pro 7.0.2 guide (2017), p.227; SpectraMax iD3 User Guide (2018).</td>
</tr>
<tr>
<td>Capability · FP · ● own documents · ★ own-spec miss</td>
<td><strong>FP on the H1 is filters only, top only, one assay per cube, at a guaranteed 5 mP. At the setting MD’s own Transcreener note recommends, the iD5 scores Z′ 0.66, under the kit maker’s bar; MD’s older i3x passes at 30 ms.</strong></td>
<td><strong>Filters only, and one assay per cube.</strong> <strong>“[T]he filter cube must contain polarizing filters,”</strong> and mirrors are required, per its manual, <strong>“because fibers cannot carry polarized light,”</strong> so there is <strong>no monochromator FP</strong>. FP takes the full-size mirror, and <strong>“The filters and mirrors of Filter Set 2 must be identical to those of Filter Set 1 for FP,”</strong> so an FP cube is <strong>one filter set</strong>. The result: <strong>5 mP</strong> guaranteed, 96-well (lower is better); the data sheet says <strong>2 mP</strong>, no plate. Agilent’s rep: FP <strong>“just require[s] specific filter cubes.”</strong> Published H1 FP protocols start with a purchased cube: <strong>“a red FP filter cube (BioTek Cat#: 8040562).”</strong> FP appears in <strong>1.4%</strong> of published papers that name the H1.</td>
<td>iD5 only. The monochromator reaches 5 mP at <strong>10 nM</strong>; filters reach it at 1 nM, so the monochromator needs ten times the dye. Reaching 300 nm needs the optional UVIS polarizer. FP is <strong>not on the injector list.</strong> iD3: <strong>Not offered.</strong> FP appears in <strong>0.2%</strong> of published papers that name the iD3 and <strong>3.5%</strong> of those that name the iD5. MD’s own Transcreener FP note recommends <strong>“PMT medium, 100 ms integration time”</strong> for the iD5. Its results table scores that setting at <strong>Z′ 0.66</strong>, under the kit maker’s bar of 0.70; the iD5 passes at 150 ms (0.71). MD’s note for the older i3x, same recipe, same month: <strong>0.72 at 30 ms</strong> and 0.83 at 100 ms.</td>
<td>Agilent wins against the iD3, which has none. An H1 FP protocol starts with buying a cube. The cube holds one filter set, so a second FP dye is a second cube, and there is no monochromator FP to fall back on because, in BioTek’s words, “fibers cannot carry polarized light.” You buy the newest SpectraMax for a kinase screen and set it up the way MD’s note says. Validation comes back under the kit maker’s bar. You lengthen the read until it passes, and every plate in the campaign takes longer from then on, on a reader that scored below the model it replaced. The iD3 has no FP.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 2, 32, 36, 45, 143; BioTek Filter, Mirror and LED List, Rev 06/19/13, p. 8; Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); Agilent rep email (Mar 2026); Field experience; STAR Protocols (2022), FLAMBE BAX polarization assay; Published papers indexed in Europe PMC (counted Oct 15, 2026); iD5 User Guide (2018), Tables A-4, A-5 and A-12; iD5 brochure (2017); MD application notes 2570A and 2571A (2023), Tables 1–2.</td>
</tr>
<tr>
<td>Capability · Flash luminescence · ● own documents</td>
<td><strong>The H1 injects from an external module and reads luminescence through an empty cube position with no aperture. The iD waits half a second after injecting before it reads, and any injector protocol needs a PC.</strong></td>
<td>Injectors reach 384-well plates, from an <strong>external</strong> dispense module. <strong>No crosstalk aperture</strong> (the mask between the plate and the optics that blocks light from neighboring wells): luminescence reads through an <strong>empty cube position</strong> or an open channel straight to the detector. Gen5, BioTek’s reader software, marks overflow at <strong>&gt;99,998</strong> counts, so a bright flash peak is clipped at that number. The luminescence spec names <strong>no flash or glow condition</strong>. Injection is away from the read position (field experience).</td>
<td><strong>Luminescence reads wait “500 msec after injection ends”</strong> (800 ms for absorbance), so the first half-second of a flash reaction is over before the read starts. The injectors are <strong>not usable in FP or TRF.</strong> They dispense at 100 µL/s and need a prime of <strong>“at least 2 mL,”</strong> plus 250 µL to fill the tubing, before the first well. MD’s 2025 guide: <strong>“the elasticity of the tubing may decline and the dispense accuracy may be affected.”</strong> Plates must be unlidded. <strong>Any injector protocol needs a PC:</strong> <strong>“You must use a computer running the SoftMax Pro Software to operate the instrument for advanced acquisition settings and for protocols that use the SpectraMax Injector System.”</strong></td>
<td>On the iD the first half-second of a flash reaction is over before the read starts, by MD’s own table. Injection can’t be used in FP or TRF, the plate must be unlidded, the lines need a 2 mL prime before the first well, and the touchscreen can’t run any of it.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 2, 40, 143; Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Gen5 manual (Synergy HT/Synergy 2): overflow &gt;99,998 is documented for the Synergy HT and applied to the H1 by equivalence with BioTek's own 5-decade figure; Field experience; iD3 and iD5 user guides (2018), Table A-12, pp.12/46; iD5e User Guide (2025).</td>
</tr>
<tr>
<td>Capability · Alpha · optics · ● own documents</td>
<td><strong>No H1 reads Alpha. No iD reads Alpha.</strong></td>
<td><strong>Not offered.</strong> No Alpha mode in any of the 12 current configurations. BioTek’s own 2010 table marks AlphaScreen <strong>“n/a”</strong> for the H1, which it launched as its <strong>“Value”</strong> hybrid; the H4, its <strong>“Performance”</strong> model, had it. AlphaScreen or AlphaLISA appears in <strong>0.1%</strong> (15) of published papers that name the H1.</td>
<td><strong>Not offered.</strong> MD’s Alpha lives on a different platform. AlphaScreen or AlphaLISA appears in <strong>0.2%</strong> of published papers that name the iD3.</td>
<td>Neither reads Alpha.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy family launch brochure (Sept 2010); Published papers indexed in Europe PMC (counted Oct 15, 2026); iD5 User Guide (2018); iD5e brochure (2025).</td>
</tr>
<tr>
<td>Capability · Far-red dyes · ● own documents</td>
<td><strong>The H1’s standard detector stops at 700 nm; the red-shifted option raises the luminescence guarantee from 75 to 500 amol. The iD3 reads far-red dyes on the monochromator only.</strong></td>
<td>The standard, low-noise PMT stops at <strong>700 nm</strong>; a red-shifted PMT option reaches 900 nm. The trade-off, in the H1 manual: the luminescence guarantee goes from ≤75 amol to <strong>≤500 amol</strong>. A core facility’s handwritten sign sends mCherry, a red fluorescent protein, to the filter cube: <strong>“not with the monochromator!”</strong></td>
<td><strong>The iD3 reads far-red dyes on the monochromator only</strong>, the path MD itself rates weaker: its filters are <strong>“10–40 times more sensitive than conventional monochromator based detection”</strong> in the near-IR. The standard iD5 filter kit is 350/60, 490/10, 616/10 plus polarizers. Red filter slides are extra.</td>
<td>The red-shifted detector makes the luminescence guarantee 6.7 times looser (calculated from 75 and 500 amol). A lab that buys the H1 for far-red dyes gives up luminescence sensitivity to get them.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 142–143; Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); Photo from a core facility (Jan 2022, c.2020); MD filter part list (2017); iD5 brochure (2017), p.6; iD5e brochure (2025).</td>
</tr>
<tr>
<td>Capability · Spectral scanning · ● own documents</td>
<td><strong>Outside the M2 builds the H1 scans spectra at a fixed 16 nm bandwidth. Spectra read on the iD’s touchscreen reach a PC only through a purchased Import feature.</strong></td>
<td>Absorbance, fluorescence and luminescence spectra, all through the monochromators, 1 nm steps, at a <strong>fixed 16 nm</strong> bandwidth outside the M2 builds (the four variable-bandwidth part numbers). Fluorescence emission scans <strong>300–700 nm</strong>, or to 900 nm with the optional red-shifted PMT.</td>
<td>Abs, FI, Lum and TRF scans. Speed <strong>not published.</strong> Spectrum data read on the touchscreen needs the Import feature (it brings touchscreen data into SoftMax Pro on a PC), which <strong>“must be purchased.”</strong></td>
<td>Spectra taken on the iD’s touchscreen need the purchased Import feature to reach SoftMax Pro.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 2, 142; Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); iD5 brochure (2017); MD support answer #20280 (2017).</td>
</tr>
<tr>
<td>Capability · Micro-volume nucleic acid</td>
<td><strong>The H1 reads micro-volume samples on Take3 plates. The iD5 reads micro-volume samples on MD’s SpectraDrop plate.</strong></td>
<td>Take3 and Take3 Trio micro-volume plates.</td>
<td>SpectraDrop Micro-Volume Microplate: the iD5 is <strong>“fully compatible.”</strong></td>
<td></td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 2; iD5 brochure (2017), p.6.</td>
</tr>
<tr>
<td>Capability · Decay curves</td>
<td><strong>The iD has no decay-curve tool.</strong></td>
<td>Not confirmed. The TRF gate (the delay and counting window after each flash) is settable: delay 0–16,000 µs, integration 20–16,000 µs, 1 µs steps.</td>
<td><strong>Not offered.</strong></td>
<td></td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 143; iD5 User Guide (2018).</td>
</tr>
</tbody>
</table><h3 id="downsides">DOWNSIDES</h3><p><em>Parts to handle, licenses, service terms and what owners report.</em></p><table>
<thead>
<tr>
<th>Tag</th>
<th>The finding</th>
<th>Synergy H1</th>
<th>SpectraMax iD3 / iD5</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Downside · Optics handling · ● own documents</td>
<td><strong>The H1 holds one filter cube with room for two filter sets; after that the user changes hardware. Putting an iD5 into TR-FRET mode is a hardware job for the customer, with a hex key, on a powered-on instrument.</strong></td>
<td><strong>Room for two sets of filters, then the user changes hardware.</strong> The H1 holds one filter cube (the removable block that holds the filters and mirrors), and a cube carries two filter sets; an FP cube holds <strong>one filter set</strong>. The manual: <strong>“If you regularly need to use different filters or mirrors, consider purchasing additional filter cubes from BioTek.”</strong> Swapping the whole cube, instead of single filters, is <strong>“the BioTek-recommended option.”</strong> The swap is by hand, through a front door, and the user then updates Gen5, BioTek’s reader software, to match.</td>
<td><strong>Switching the iD5 to TR-FRET is a hardware job for the customer, with a tool, on a powered-on instrument.</strong> The Enhanced TRF module (the add-on optics block TR-FRET needs) goes in with a <strong>“Hex key, 2.0 mm.”</strong> The user loosens the face-plate screw, pulls the filter-slide slot caps, and must <strong>“Place the module on the transport slide”</strong> (the moving carrier the filter slides ride on), then fits two mounting screws. <strong>“The instrument must be powered on.”</strong> MD’s part list: <strong>“installed by customer.”</strong> What still fits on the transport beside the module is not stated. Field experience: you need a tool to put the iD5 into TR-FRET mode.</td>
<td>Both ask the customer to change hardware between assays. FP, TRF and HTRF each need their own cube on the H1, and an FP cube holds a single filter set. A lab that runs more than two filter assays swaps cubes by hand through the front door and updates the software to match each time. TR-FRET and HTRF on the iD5 run through an add-on optics block that the customer installs: loosen the face-plate screw, pull the slot caps, seat the module on the moving carrier inside, fit two mounting screws, all with the reader switched on. MD’s part list says “installed by customer.” A lab that alternates TR-FRET with other work repeats the job, and MD’s guide doesn’t say what still fits beside the module. The iD3 can’t run TR-FRET at all.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 32, 36, 44–47; BioTek Filter, Mirror and LED List, Rev 06/19/13, p. 8; iD5 User Guide 5059784 rev H (Dec 2022); MD filter/module part list (2017), part 0200-7030; Field experience.</td>
</tr>
<tr>
<td>Downside · Support lifetime · ● own documents</td>
<td><strong>BioTek ended service on the sibling Synergy Mx seven years after discontinuing it, and labs are replacing working BioTek readers. MD publishes no end-of-support policy, repairs at its depot, and lends no reader to an owner without a service plan.</strong></td>
<td>No end-of-service date for the H1 was found; on sale since 2010. BioTek’s sibling Synergy Mx: <strong>discontinued 2015, service ended Oct 1, 2022</strong>, per BioTek’s 2021 customer notice. Field experience: the H4, Synergy 2 and Synergy HT are no longer sold or supported, and labs are replacing working BioTek readers because service ended. BioTek did not send end-of-life notices like this when it was a family-owned reader company.</td>
<td><strong>Not published.</strong> MD’s repair FAQ states no obsolescence policy. Repair is at MD’s depot, so the reader is shipped out, and <strong>“Instruments not covered by Warranty or Service Plan are not eligible for a loaner.”</strong></td>
<td>Neither vendor commits to a support period in writing. The H1 has been on sale since 2010, and Agilent publishes no end-of-service date for it. Its sibling, the Synergy Mx, was discontinued in 2015 and lost service in October 2022. The H4, Synergy 2 and Synergy HT are no longer sold or supported. A reader that works and can’t be serviced has to be replaced when a regulated lab’s next qualification comes due.</td>
<td>BioTek Synergy Mx end-of-service notice (2021) (Mar 2026); Memo on the notice; Field experience; MD Instrument Repair FAQ (2011, updated 2015; predates the iD series).</td>
</tr>
<tr>
<td>Downside · Field accounts</td>
<td><strong>A core facility’s sign sends red dyes to the H1’s filter cube: “not with the monochromator!” A university iD3’s built-in computer failed twice on the same part, and the iD3’s 3.2-star review page has since disappeared.</strong></td>
<td>A core facility’s handwritten sign: <strong>“Please measure nano orange and mCherry plates with filter cubes, not with the monochromator!”</strong> In 2026 an Agilent rep sent a customer an AI-drafted comparison labeled a <strong>“3rd party Competitive review,”</strong> so the customer received a vendor document labeled as independent.</td>
<td><strong>A university iD3’s built-in computer failed, was repaired, and failed again on the same part just past the one-year warranty.</strong> MD would not cover it, and the group bought another make. In public: in April 2025 SelectScience’s iD3 page showed <strong>3.2 / 5 from six reviews</strong>, with <strong>“Don’t buy this one.”</strong> as its featured quote. <strong>By October 2026 the iD3 and iD5 pages were gone,</strong> and the iD3s and iD5e that replaced them have <strong>no reviews</strong>. A ResearchGate thread asks <strong>“Has anyone had problems with the built-in computer of the Spectramax ID3?”</strong> On r/labrats a user who handles procurement reported <strong>two MD units returned for refund in ten years</strong> (c. 2024). And a customer “decided to bag the delayed iD5” after testing a third reader.</td>
<td></td>
<td>Photo from a core facility (Jan 2022, c.2020); forwarded Agilent email (Mar 2026); Field reports (2025); SelectScience iD3 product page; ResearchGate thread; Reddit r/labrats thread “Microplate multi-reader” (c. 2024), captured May 2025; customer-authored slides; Field experience; SelectScience reader reviews, captured October 2026.</td>
</tr>
<tr>
<td>Downside · Expiry and lockouts · ● own documents</td>
<td><strong>The H1’s test plate goes back to BioTek every year, and its shipping box is rated for five uses. The iD’s injector tubing locks out at 3,000 mL, and its validation plates go back to MD every year.</strong></td>
<td>Gen5: five installations. The absorbance test plate is <strong>recertified annually by BioTek.</strong> The original packaging is <strong>“designed to be used no more than five times,”</strong> and shipping any other way <strong>“can void the warranty.”</strong> The light source is <strong>“not user-changeable.”</strong></td>
<td>Injector tubing is a consumable that <strong>locks out at 3,000 mL.</strong> The three validation plates are sent back and factory-recertified <strong>once a year.</strong> SoftMax Pro is licensed by the seat, and importing touchscreen data <strong>“must be purchased.”</strong></td>
<td>A counter in the reader decides when the injectors stop, and the reader can’t be checked against its specification while the plates are away.</td>
<td>BioTek Synergy H1 Operator’s Manual, PN 8041000 Rev K (2016); iD5 User Guide (2018); MD validation-plate guides; SoftMax Pro guides.</td>
</tr>
<tr>
<td>Downside · Quote vs. spec sheet · ● own documents</td>
<td><strong>The H1 comes as 12 part numbers, and variable bandwidth and 70 °C are on four of them. The iD5 brochure describes a reader with options the base instrument doesn’t have.</strong></td>
<td><strong>12 part numbers, and the brochure’s headline features are spread across them,</strong> so the quote has to name the right one. Variable bandwidth and 70 °C come only on the four M2 builds; the rest are <strong>fixed 16 nm and 45 °C</strong>. Injectors are <strong>“sold separately”</strong> on every one. FP, TRF and HTRF each need their own filter cube; Agilent’s rep says they <strong>“just require specific filter cubes.”</strong> The data sheet prints FP at <strong>2 mP</strong>; the H1 manual guarantees only <strong>5 mP</strong>, 2.5× worse (lower is better; calculated).</td>
<td><strong>The brochure describes an iD5 with options the base reader doesn’t have, so a quote needs checking line by line.</strong> MD, 2017: the iD5 <strong>“can be expanded to include bottom-read luminescence, TR-FRET, HTRF, BRET, dual luciferase reporter assays with injectors, and western blot detection.”</strong> The iD3 reads Abs, FI and Lum; the iD5 adds FP, TRF and filters. Separate line items: bottom luminescence (factory-installed), the Enhanced TRF module (for HTRF, TR-FRET and Western blot), the UVIS polarizer (takes FP down to 300 nm), red filter slides, injectors, the gas mixer, advanced shaking, the Import license (brings touchscreen data into SoftMax Pro) and the GxP (regulated-lab) edition.</td>
<td>An H1 quote has to be read against the part number. The brochure’s headline features sit on the four M2 builds; the other eight are fixed at 16 nm and 45 °C. Injectors are sold separately on all of them, and FP, TRF and HTRF each need a cube. Bottom luminescence, the TR-FRET module, the UV polarizer for FP, red filters, injectors, the gas mixer and the data-import license are separate lines on an iD quote. Bottom luminescence can only be fitted at the factory.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 143; Agilent Synergy H1 IFU Rev D (Aug 2022; Agilent rep email (Mar 2026); iD5 brochure (2017); iD5e brochure (2025); iD5 User Guide (2018); SoftMax Pro 7.0.2 guide (2017).</td>
</tr>
<tr>
<td>Downside · Software licensing · ● own documents</td>
<td><strong>Gen5 is licensed for five installations, and Part 11 is a separately sold edition. The iD’s touchscreen workflow ends at a desk PC with a paid SoftMax Pro seat, and importing touchscreen data is a separate license.</strong></td>
<td>Gen5, BioTek’s reader software: <strong>“A single Gen5 license includes 5 passwords for installation on 5 different computers.”</strong> Registration required. 21 CFR Part 11 is <strong>Gen5 Secure, sold as an option.</strong> Field notes from 2016 say Gen5 <strong>won’t merge data from separate runs.</strong></td>
<td><strong>The touchscreen workflow ends at a desk PC with a SoftMax Pro seat</strong> (one licensed install of MD’s PC software). License terms: one reader per license, four installs, three analysis-only seats, <strong>“per-seat product key activation.”</strong> Bringing touchscreen data into the software is extra: <strong>“Data import feature requires a separate license.”</strong> The GxP (regulated-lab) edition is extra too. MD’s 2018 i3x guide: SoftMax Pro updates <strong>“require a purchase.”</strong> Field experience: QuickSync, the feature that sends touchscreen data to a networked PC, puts SoftMax Pro on every user’s PC, and each departing student or postdoc means another seat. Field experience: the reader is priced to win, and the money comes later in seats, service and GMP master agreements. <strong>Over a few years of lab turnover the seats can approach the cost of the reader.</strong></td>
<td>The iD is sold on running without a computer. Analysis happens in SoftMax Pro, licensed by the seat, and bringing touchscreen data into it is a feature that “must be purchased.” Each person who analyzes at a desk needs a seat, and each student or postdoc who leaves takes the count back to the license question.</td>
<td>BioTek registration FAQ (Nov 2010); Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); Field email (Mar 2016); SoftMax Pro 4.8 manual (2004), p.ii; SoftMax Pro 7.0.2 guide (2017); SpectraMax i3x User Guide 5039228 D (2018), Ch.1; Field experience; Field correspondence (2025).</td>
</tr>
<tr>
<td>Downside · Design lineage · ● own documents</td>
<td><strong>The H1 launched in 2010 as BioTek’s “Value” hybrid; its owner since 2019 puts development into imaging. The iD is built around a built-in computer and one cooled detector, and MD support recommends running reads from a PC.</strong></td>
<td>Launched <strong>2010</strong> as BioTek’s <strong>“Value”</strong> hybrid (the H4 was “Performance”). The dual light path, separate monochromator and filter paths, is patented (US 8,218,141). The platform the Synergy Neo line was built on. Agilent bought BioTek in <strong>2019</strong> and placed it in its Cell Analysis division, where development goes to imaging. User reports say BioTek holds a patent on imaging inside an incubated chamber. The H1’s software carries imaging features the H1 can’t use.</td>
<td><strong>Built around a built-in computer and one cooled PMT.</strong> The brochure: run your experiment <strong>“without the need for a dedicated computer workstation.”</strong> MD support: <strong>“I recommend performing the read through SoftMax Pro and not the touchscreen.”</strong> So the PC comes back for kinetic, multi-wavelength, spectrum, injector and FRET work, and with it a SoftMax Pro license. Field experience: it fits compliance-heavy labs running routine assays.</td>
<td></td>
<td>BioTek Synergy family launch brochure (Sept 2010); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 2; Agilent press release (Aug 26, 2019); User reports; iD5 brochure (2017), p.2; MD support answer #20280 (2017); MD live specification data (Sept 2026); Field correspondence (2015, 2025); Field experience.</td>
</tr>
<tr>
<td>Downside · Two-pass reads</td>
<td><strong>The H1 reads two colors, and FP’s two planes, one after the other. The iD reads ratios in two passes, with the gain locked at High.</strong></td>
<td>One detector on the filter path: two-color reads go one after the other (BioTek’s own note: 485/20, then 640LP, 1 s each), and FP’s parallel and perpendicular channels come off the same detector in turn.</td>
<td>The two emissions of a ratio are read one after the other, and with two emissions the gain is locked at High.</td>
<td></td>
<td>BioTek Synergy H1 Operator’s Manual, PN 8041000 Rev K (2016); BioTek application note; SoftMax Pro 7.0.2 guide (2017); iD5 User Guide (2018).</td>
</tr>
<tr>
<td>Downside · Validation plates · service terms · ● own documents</td>
<td><strong>BioTek’s schedule has the H1 qualified monthly or quarterly, and its absorbance test plate goes back to BioTek every year. The iD’s three validation plates go back to MD every year, booked a month ahead.</strong></td>
<td>BioTek’s schedule: OQ (operational qualification) yearly, PQ (performance qualification) <strong>monthly or quarterly</strong>. The absorbance test plate is <strong>recertified annually by BioTek</strong>; FP and TRF tests use a dedicated qualification cube. The light source is <strong>“not user-changeable.”</strong> Service terms: Not confirmed.</td>
<td>Three SpectraTest plates (MD’s validation plates), one per mode: <strong>“it must be returned to Molecular Devices. Only Molecular Devices has the necessary knowledge and equipment to recertify”</strong>; yearly; book a month ahead. Repair is at MD’s depot: <strong>“Instruments not covered by Warranty or Service Plan are not eligible for a loaner.”</strong> MD “is not liable for damage incurred during shipment.” A built-in-computer failure out of warranty is charged as an instrument repair (field report, 2025).</td>
<td>Only MD can recertify the validation plates, so a regulated lab plans around their absence each year. A reader out of warranty and without a service plan gets no loaner while it is at MD’s depot.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 75, 109–110, 140; MD SpectraTest ABS1, FL1 and LM1 guides (2013); MD Instrument Repair FAQ (2011, updated 2015; predates the iD series); Field reports (2025).</td>
</tr>
<tr>
<td>Downside · Custom optics · ● own documents</td>
<td><strong>Custom H1 filters have a typical lead time of six weeks. HTRF on the iD5 needs its own filter set, and the iD3 takes no filters.</strong></td>
<td>Custom filters <strong>“ship separately from the instrument, and have a typical lead time of 6 weeks.”</strong> A mirror fitted the wrong way round gives bad data: <strong>“your measurement data may be inaccurate.”</strong></td>
<td>iD5 filters come on slides, and the reader identifies each slide automatically, so the software knows which filter is in. The standard kit ships with every iD5 (MD: “order only if lost”). HTRF needs its own filter set (340/70, 520/15, 616/10, 665/10). The iD3 takes no filters.</td>
<td></td>
<td>BioTek Filter, Mirror and LED List, Rev 06/19/13, pp. 5–7; BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 45; MD filter part list (2017); iD5 brochure (2017); iD5 brochure (2017), p.3.</td>
</tr>
<tr>
<td>Downside · Cube design · ● own documents</td>
<td><strong>An H1 FP cube carries one filter set, and the H1 holds one cube. MD doesn’t say what still fits beside the TRF module on the iD5’s filter transport.</strong></td>
<td>A cube fits <strong>“two half-size, or one full-size”</strong> mirror. FP needs the full-size one, and the manual then requires Filter Set 2 to be <strong>“identical”</strong> to Filter Set 1. So an FP cube carries <strong>one filter set</strong> and one assay, and the H1 holds one cube.</td>
<td>No cubes. iD5 filters ride on filter slides (removable holders that carry a filter into the light path), and the Enhanced TRF module is placed <strong>“on the transport slide,”</strong> the carrier those filter slides move on, under the filter-slide slot caps. What still fits beside the module is not stated.</td>
<td></td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 36, 45; BioTek Filter, Mirror and LED List, Rev 06/19/13, p. 8; iD5 User Guide rev H (2022); MD filter part list (2017).</td>
</tr>
<tr>
<td>Downside · Waiting time · ● own documents</td>
<td><strong>BioTek asks for a 2 mL prime before the H1’s first injected well. On the iD a plate takes about an hour to reach temperature, and white plates wait 1 to 10 minutes in the dark.</strong></td>
<td>Warm-up time: not published. Minimum prime before the first injected well: <strong>2,000 µL.</strong></td>
<td>MD’s guide: a plate takes <strong>about an hour</strong> to equilibrate to temperature. White plates: <strong>1–10 minutes</strong> of dark adaptation. After an injection the reader waits <strong>500 ms</strong> before a luminescence read. Warm-up time: not published.</td>
<td></td>
<td>BioTek Synergy H1 Operator’s Manual, PN 8041000 Rev K (2016); iD3 and iD5 user guides (2018).</td>
</tr>
<tr>
<td>Downside · Relocation · ● own documents</td>
<td><strong>The H1 ships only in original packaging that BioTek says is good for five uses. MD warns the iD can be damaged if it is powered on with the transport locks in.</strong></td>
<td>Before the H1 moves by carrier, its shipping brackets must go back in, in original packaging <strong>“designed to be used no more than five times.”</strong> Shipping it any other way <strong>“can void the warranty.”</strong></td>
<td>Moving terms: Not confirmed. Installation: <strong>“The instrument can be damaged if the transport locks are not removed before the instrument is powered on.”</strong> Transport locks hold the moving parts still in shipping. 40 kg.</td>
<td></td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. xv, 22; iD3 User Guide (2018), p.23; iD5 User Guide (2018), Table A-11.</td>
</tr>
<tr>
<td>Downside · Plate adapters · ● own documents</td>
<td><strong>Some of MD’s own cuvette adapters are too tall for the iD.</strong></td>
<td>Not confirmed.</td>
<td><strong>“SpectraCuvette Adapters without a sticker have a plate height of 24 mm and cannot be used in the SpectraMax iD3 or SpectraMax iD5.”</strong> A SpectraCuvette adapter is a plate-sized holder for cuvettes. Plate height max 22 mm, lid included.</td>
<td></td>
<td>iD3 User Guide (2018), p.16; iD5 User Guide (2018), p.139.</td>
</tr>
</tbody>
</table><h3 id="advantages">ADVANTAGES</h3><p><em>Where each reader is the better choice.</em></p><table>
<thead>
<tr>
<th>Tag</th>
<th>The finding</th>
<th>Synergy H1</th>
<th>SpectraMax iD3 / iD5</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Advantage · Walk-up use · ● own documents</td>
<td><strong>On the H1 the user manages the gain and picks the light path. The iD’s walk-up use ends at a single-wavelength endpoint.</strong></td>
<td><strong>PC only, and the user manages gain and picks the light path.</strong> A bright well stops at <strong>99,999 RFU</strong>; the manual’s remedy is <strong>“Try lowering the gain/sensitivity.”</strong> Gain is set per read, by number or scaled to a well the user picks. Gen5 can prompt when a protocol calls for optics not installed. A core facility posted a sign to route dim dyes to the filter cube.</td>
<td>Touchscreen with NFC (tap-to-log-in) or PIN login; QuickSync data is <strong>“automatically delivered to any workstation on the same network.”</strong> <strong>Walk-up ends at a single-wavelength endpoint:</strong> kinetic, multi-wavelength and spectrum data need a PC and a purchased Import license (the feature that brings touchscreen data into SoftMax Pro), and injectors, FRET, TR-FRET and Western blot need SoftMax Pro. The screen runs on a built-in computer that field reports say fails.</td>
<td>The iD’s touchscreen with tap-to-log-in is the easiest start in this series for a simple endpoint. Kinetic, multi-wavelength and spectrum data need a PC and the Import license, and injectors, FRET and TR-FRET need SoftMax Pro.</td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 47, 91–93, 148; Field email (Jan 2022); Field experience; iD5 brochure (2017), pp.4–5; MD support answer #20280 (2017); iD3 User Guide (2018); Field reports (2025).</td>
</tr>
<tr>
<td>Advantage · Read speed · ● own documents</td>
<td><strong>Agilent’s H1 read time is the figure it printed in 2010, with no mode, flash count or data quality stated. The iD’s printed read times are at its lowest setting, and no sensitivity figure states a read time.</strong></td>
<td><strong>11 s per 96-well plate, 22 s per 384-well plate</strong>, kinetic, the same figure since 2010. No mode, flash count or data quality stated. Its own FP qualification read, by contrast, takes <strong>60 measurements per data point</strong>.</td>
<td>FI: the brochure prints <strong>21 s (96 wells) and 68 s (384)</strong>, footnoted <strong>“Using lowest setting and speed read when available.”</strong> The user guide’s 10 s and 32 s are at 10 ms integration, and the drawer adds about 25 s. Luminescence times use 100 ms per well in 96 and 40 ms in 384; at a 1-second read the same 384-well plate takes about 7 minutes (estimated). No sensitivity row states its integration time (how long the detector collects light per well).</td>
<td>An iD’s plate time and its detection limit can’t be matched to each other from MD’s documents: the times are at the fastest setting, and the sensitivities state no integration time.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy family launch brochure (Sept 2010); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 93; iD5e brochure (2025); iD5 brochure (2017), p. 7; iD5 User Guide (2018), Appendix A.</td>
</tr>
<tr>
<td>Advantage · Live-cell work</td>
<td><strong>The H1 has gas control and shaking, and no humidity control or imaging. The iD has no humidity control or cooling, and its kinetics run at a fixed gain with intervals up to 600 s.</strong></td>
<td>CO₂/O₂ option, four-zone heat to 70 °C on the M2 builds (the four variable-bandwidth part numbers), double-orbital shaking, angled injector tips that <strong>“do not disturb cell layers.”</strong> BioSpa 8 compatible. No humidity control or imaging.</td>
<td>Optional gas mixer (O₂ 1–21%, CO₂ 0.1–15%). <strong>No humidity control. No chamber cooling.</strong> Kinetic interval tops out at <strong>600 s</strong> with the Well read area. <strong>Kinetics get a fixed gain</strong> (the detector’s amplification) chosen before the run. The temperature sensors read chamber air.</td>
<td>For cells, the iD offers an optional gas mixer and no humidity control, a kinetic interval capped at 600 seconds, and a fixed gain for the whole run.</td>
<td>Agilent Synergy H1 product page (fetched 2026-09-24); Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); iD5e brochure (2025); iD3 User Guide (2018), pp.45 and 72; iD5 User Guide (2018); MD technical note 2856A (March 2026).</td>
</tr>
<tr>
<td>Advantage · Cell-reading conveniences</td>
<td><strong>The H1’s filters read from the top only, so bottom cell reads use the monochromator. The iD scans a well on a grid of over 20 by 20 points; by a field report, kinetic runs read only the well center.</strong></td>
<td>Monochromator bottom read, automated Z-focus, well-area scanning. <strong>Filters read top only</strong>, so bottom cell reads use the monochromator. Scan-grid size <strong>not published.</strong></td>
<td>Well Scan read type (over 20 × 20 points), which maps the signal across each well; adjustable read height. Field report (2023): in kinetic runs only the center of the well is read.</td>
<td></td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); Agilent Synergy H1 product page (fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 142; iD5e brochure (2025); iD5e User Guide (2025); Field report (2023).</td>
</tr>
<tr>
<td>Advantage · Automation</td>
<td><strong>The H1 takes BioTek’s stacker and automated incubator. The iD takes MD’s StakMax stacker.</strong></td>
<td>BioStack plate stacker, BioSpa 8 (BioTek’s automated incubator), OLE automation in Gen5, robot accessible.</td>
<td>Robot-compatible; StakMax stacker (MD’s microplate handling system).</td>
<td></td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 2; iD5e User Guide (2025).</td>
</tr>
<tr>
<td>Advantage · High-temperature incubation · ● own documents</td>
<td><strong>Four H1 part numbers reach 70 °C; the rest stop at 45 °C. The iD reaches 66 °C only in a 25 °C room.</strong></td>
<td><strong>70 °C</strong> on the four M2 builds (the variable-bandwidth part numbers); <strong>45 °C</strong> on the rest, including the MF hybrid (monochromator plus filter cube).</td>
<td><strong>66 °C</strong>, if the room is warm: from 55 °C up, <strong>“ambient temperature of 25°C (77°F) is required.”</strong> The sensors read chamber air.</td>
<td></td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); iD5 User Guide (2018), p.139.</td>
</tr>
<tr>
<td>Advantage · Multiplexed protocols</td>
<td><strong>Gen5 chains shake, heat, dispense and read steps.</strong></td>
<td>Gen5 procedures chain shake, heat, dispense and read steps. Mode switching inside one run: Not confirmed.</td>
<td>Not confirmed.</td>
<td></td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 36.</td>
</tr>
</tbody>
</table><h3 id="notable-details">NOTABLE DETAILS</h3><p><em>How the numbers are printed and what sits behind them.</em></p><table>
<thead>
<tr>
<th>Tag</th>
<th>The finding</th>
<th>Synergy H1</th>
<th>SpectraMax iD3 / iD5</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Notable · Spec basis · ● own documents · ★ own-spec miss</td>
<td><strong>Agilent’s H1 data sheet prints best cases with no conditions; the manual’s guarantees are 2.5 to 40 times looser. MD prints guaranteed and optimized figures in its guides, and the optimized ones in its brochure.</strong></td>
<td>Data-sheet figures are best cases with no conditions stated; the H1 manual and IFU (instructions for use) give <strong>guaranteed limits</strong> in 96-well. Filter FI: <strong>0.25 pM</strong> on the sheet, <strong>≤10 pM (3 pM typical)</strong> in the IFU. FP: <strong>2 mP</strong> on the sheet, <strong>5 mP</strong> guaranteed (lower is better).</td>
<td>MD prints guaranteed and optimized figures; brochure headlines use the optimized (best-case) ones. Read times are footnoted <strong>“Using lowest setting.”</strong> MD’s 2018 guide for a sibling reader, the i3x, on its own flash settings: <strong>“Defining the number of flashes (pulses) cannot be used for comparative purposes because the flash and intensity rate varies from system to system.”</strong></td>
<td>Both brochures print the better of two numbers.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); Agilent Synergy H1 IFU Rev D (Aug 2022; BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 142–143; iD5 User Guide (2018), Appendix A; iD5e brochure (2025); SpectraMax i3x User Guide 5039228 D (2018), Ch.7, p.132.</td>
</tr>
<tr>
<td>Notable · Product ladder</td>
<td><strong>Eight of the twelve H1 part numbers have a fixed 16 nm bandwidth. The iD3 reads absorbance, fluorescence and luminescence; FP, TRF and filters start at the iD5.</strong></td>
<td>12 part numbers, built from four option letters: <strong>M2</strong> (variable bandwidth, 70 °C), <strong>F</strong> (filters), <strong>A</strong> (≤3 nm, 200 nm absorbance), <strong>G</strong> (gas). Everything else is <strong>fixed 16 nm</strong>. Launched as the <strong>“Value”</strong> tier.</td>
<td>iD3: monochromator; Abs, FI, Lum. iD5: adds filters, FP and TRF. HTRF, TR-FRET and Western blot need the iD5 plus the Enhanced TRF module. The 2025 replacements, iD3s and iD5e, start with <strong>no SelectScience reviews</strong>; the iD3’s 3.2 went with its page.</td>
<td>BioTek launched the H1 as its “Value” tier and put the variable monochromator on the higher-tier H4.</td>
<td>Agilent Synergy H1 data sheet 5994-3583EN (printed Aug 5, 2026; fetched 2026-09-24); BioTek Synergy family launch brochure (Sept 2010); iD5 brochure (2017); iD5e brochure (2025); iD5 User Guide (2018); SelectScience reader reviews, captured October 2026.</td>
</tr>
<tr>
<td>Notable · Competitive claims · ● own documents</td>
<td><strong>An Agilent rep sent a customer an AI-drafted H1 comparison labeled a “3rd party Competitive review.” MD’s tagline is “Unparalleled performance”; MD’s own notes rank the iD5 behind MD’s older readers.</strong></td>
<td>Agilent’s own 2026 comparison, sent to a customer as a <strong>“3rd party Competitive review,”</strong> gives the H1MF (the monochromator-plus-filter build) <strong>“~7 logs”</strong> and concedes the competing BMG reader <strong>“up to ~8 logs.”</strong> It recommends the H1MF for <strong>“FP / TR‑FRET heavy”</strong> labs, on an FP spec its own manual guarantees at <strong>5 mP</strong>, 96-well.</td>
<td>MD’s tagline on SelectScience: <strong>“Unparalleled performance on a personalized platform.”</strong> Same page, April 2025: <strong>3.2 / 5, six reviews</strong>, featured quote <strong>“Don’t buy this one.”</strong> Brochure: <strong>“Our microplate readers are the industry’s most cited instruments.”</strong> MD’s own THUNDER note ranks the iD5 last of three of its own readers.</td>
<td></td>
<td>Agilent rep’s AI-drafted comparison, forwarded by a customer (Mar 2026); BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), p. 143; SelectScience iD3 product page; iD5 brochure (2017), p.6; MD THUNDER TR-FRET application note (2021).</td>
</tr>
<tr>
<td>Notable · Newer against older · ● own documents · ★ own-spec miss</td>
<td><strong>In MD’s own notes the iD5 trails the i3x and the M5e, the readers it replaced.</strong></td>
<td>No comparison reviewed.</td>
<td>MD’s THUNDER TR-FRET note, signal-to-background: <strong>iD5 3.4 · i3x 3.7 · M5e 4.5.</strong> MD’s Transcreener FP notes: iD5 Z′ <strong>0.66</strong> at MD’s recommended setting, i3x <strong>0.72</strong> at 30 ms. MD’s validation plate passes an iD at <strong>6 pM</strong> of fluorescein; the i3x, i3 and M5e at 2, 3 and 5 pM.</td>
<td>A lab replacing an aging SpectraMax with the newest one expects at least the same result. MD’s own tables say to check first.</td>
<td>MD THUNDER TR-FRET application note (2021); MD application notes 2570A and 2571A (2023); SpectraTest FL1 User Guide 0112-0106 H (2024), p. 29.</td>
</tr>
<tr>
<td>Notable · Plate color and precision · ● own documents</td>
<td><strong>BioTek’s own FP troubleshooting says the center wells of solid black plates can be distorted by molding, which raises the standard deviation. MD asks for 1 to 10 minutes of dark adaptation before reading white plates.</strong></td>
<td>Its own FP troubleshooting, solid black plates: <strong>“the wells in the center of the plate may be slightly distorted due to the plate molding process, and this can affect the standard deviation.”</strong> The fix: move the buffer wells or use a Greiner SensoPlate. White plates for sensitive luminescence need a <strong>“dark adapt”</strong> delay, a wait before the read.</td>
<td>Crosstalk is quoted in half-area 96 and small-volume 384 white plates. FP is guaranteed in black 96 and 384. White plates: MD warns of phosphorescence after light exposure (the plate itself glows) and asks for 1–10 minutes of dark adaptation, a wait in the dark before reading.</td>
<td></td>
<td>BioTek Synergy H1 Operator's Manual, PN 8041000 Rev K (May 2016), pp. 40, 101; iD5 User Guide (2018), Tables A-4 to A-6 and injector plate notes.</td>
</tr>
</tbody>
</table><h2 id="about-the-sources">About the sources</h2><p>The Synergy H1 column is written from BioTek and Agilent documents: the H1 Operator’s Manual (2016), the 2022 Instructions for Use, Agilent’s 2026 data sheet and product page, BioTek’s 2010 launch brochure, its filter and mirror lists, Gen5 guides and application notes, and BioTek’s end-of-service notice for a sibling reader. It also uses a Promega crosstalk figure, a kit maker’s validation notes, a count of published papers, one core facility’s posted sign, and field reports. The SpectraMax iD3 / iD5 column is written from Molecular Devices’ documents: the iD3, iD5 and iD5e user guides, the 2017 and 2025 brochures, MD’s live specification page, SoftMax Pro guides and release notes, MD technical and application notes, its validation-plate guides, support answers and repair FAQ. It also uses Promega’s NanoBRET manuals, a count of published papers, public reviews and forum threads, and field reports. Where a document describes a sibling MD reader it is labeled. Vendor wording is quoted from the vendor’s own documents and is never edited. Figures marked calculated or estimated are worked from the vendor’s printed numbers and say so beside the figure. Field reports, field experience and user reports are accounts from individual sites; each describes one site. Counts of published papers measure what labs publish, which undercounts screening readers.</p><h2 id="more-comparisons">More comparisons</h2><p><a href="https://discoveryinpractice.com/compare/plate-reader-comparison/">All nine readers on one page</a></p><ul>
<li><a href="https://discoveryinpractice.com/compare/agilent-biotek-synergy-h1-specifications/">Agilent BioTek Synergy H1: all findings</a></li>
<li><a href="https://discoveryinpractice.com/compare/molecular-devices-spectramax-id3-and-id5-specifications/">Molecular Devices SpectraMax iD3 and iD5: all findings</a></li>
<li><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-htrf-tr-fret/">Which plate reader for HTRF and TR-FRET?</a></li>
<li><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-alphascreen-alphalisa/">Which plate reader for AlphaScreen and AlphaLISA?</a></li>
<li><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-bret-nanobret/">Which plate reader for BRET and NanoBRET?</a></li>
<li><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-fluorescence-polarization/">Which plate reader for fluorescence polarization (FP)?</a></li>
<li><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-luminescence-flash-glow/">Which plate reader for luminescence, glow and flash?</a></li>
<li><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-fluorescence-intensity-fret/">Which plate reader for fluorescence intensity and FRET?</a></li>
<li><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-absorbance-elisa/">Which plate reader for absorbance, ELISA and DNA or protein quantification?</a></li>
<li><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-cell-based-live-cell/">Which plate reader for cell-based assays and live-cell kinetics?</a></li>
<li><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-1536-well-plates/">Which plate reader for 1536-well plates?</a></li>
<li><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-core-facility-shared-lab/">Which plate reader for a shared core facility?</a></li>
<li><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-high-throughput-screening-hts/">Which plate reader for high-throughput screening (HTS)?</a></li>
</ul><h3 id="source-documents-linked-on-this-page">Source documents linked on this page</h3><ul>
<li><a href="https://www.agilent.com/cs/library/specifications/public/Synergy-H1-technical-details-5994-3583EN-agilent.pdf">Agilent Synergy H1 data sheet 5994-3583EN</a></li>
<li><a href="https://www.agilent.com/cs/library/packageinsert/public/SynergyH1_IFU_8041005IAW.D.pdf">Agilent Synergy H1 instructions for use, Rev D</a></li>
<li><a href="https://www.promega.com/-/media/files/resources/protocols/technical-manuals/101/nanobret-target-engagement-intracellular-hdac-assay-protocol.pdf">Promega Technical Manual TM483</a></li>
<li><a href="https://www.promega.com/-/media/files/resources/protocols/technical-manuals/500/nanobret-target-engagement-intracellular-kinase-assay-adherent-format-protocol.pdf?la=en">Promega Technical Manual TM598</a></li>
<li><a href="https://www.moleculardevices.com/sites/default/files/en/assets/brochures/br/spectramax-id5e-multi-mode-microplate-reader.pdf">Molecular Devices SpectraMax iD5e brochure (2025)</a></li>
</ul><p>Each link goes to the publisher’s own site. Other documents named on this page are not linked because no public address on the publisher’s site is on record.</p>
