# BMG CLARIOstar Plus vs Agilent BioTek Synergy Neo2: plate reader comparison (multimode microplate readers)

Published by Discovery in Practice · Published 2026-12-10 · CC BY 4.0

https://discoveryinpractice.com/compare/clariostar-plus-vs-synergy-neo2-comparison/

<p><strong>Short answer.</strong> The BMG LABTECH CLARIOstar Plus and the Agilent BioTek Synergy Neo2 both pair a monochromator with filters. The CLARIOstar Plus suits labs that want one flexible reader: its monochromator stays close to its own filters in sensitivity, opens to 100 nm, and reads luminescence and BRET by wavelength, with the gain set per well. The Synergy Neo2 suits fixed, filter-based screening with a TRF laser and two-color reads from the top; its monochromator is ten times less sensitive than its filters by Agilent’s data sheet, and changing assays means changing cubes.</p><p><strong>A monochromator that works as well as filters, and a hybrid whose monochromator is ten times behind its own</strong></p><p><em>Both combine monochromators with filters. On the CLARIOstar Plus the monochromator is within about a factor of two of the filters, with a mirror that tunes to the dye. On the Neo2 it is ten times behind, so demanding assays go to filter cubes, and the reader holds two.</em></p><p><em>Version 5.7. Last updated 10 December 2026.</em></p><p>This is a side-by-side comparison of two multimode microplate readers, the BMG LABTECH CLARIOstar Plus multimode microplate reader and the Agilent BioTek Synergy Neo2 hybrid multimode microplate reader. It covers specifications, detection modes (absorbance, fluorescence, luminescence, FP, TR-FRET and HTRF, AlphaScreen, BRET) and what each design asks of the person running it.</p><p>The CLARIOstar Plus is BMG LABTECH’s monochromator reader, sold in one performance grade. Its monochromators are built from linear variable filters, strips whose pass color changes along their length, and the dichroic mirror between them is a strip of the same kind that tunes to the wavelength in use. Bandwidth runs from 8 to 100 nm. Absorbance has its own spectrometer. The reader sets the detector gain for each well, and the plate is heated, shaken and read in one position.</p><p>The Synergy Neo2 is Agilent BioTek’s screening reader, sold as 19 part numbers. It has a monochromator path and a filter path, and Agilent’s own data sheet rates the filters ten times more sensitive, so demanding assays run on filter cubes: removable blocks that hold the filters and a fixed mirror for one assay. The top of the reader has two cube slots and up to two detectors, which are different kinds of tube. The bottom has its own cubes and one detector. A TRF laser and Alpha come on some builds. Nothing in the reader cools.</p><p>As of December 2026. Compiled from each vendor’s own manuals, data sheets and application notes, with field reports labeled as such; every row of the table lists its sources. Also searched as: BMG CLARIOstar Plus, CLARIOstar; BioTek Synergy Neo2, Agilent Synergy Neo2. Terms used here: “plate reader” and “microplate reader” mean the same instrument. TR-FRET covers HTRF, LANCE and LanthaScreen. Alpha covers AlphaScreen, AlphaLISA and AlphaPlex. BRET covers NanoBRET. FP is fluorescence polarization. FI is fluorescence intensity.</p><h2 id="which-plate-reader-for-which-job-bmg-clariostar-plus-or-agilent-biotek-synergy-neo2">Which plate reader for which job: BMG CLARIOstar Plus or Agilent BioTek Synergy Neo2</h2><table>
<thead>
<tr>
<th>Job</th>
<th>Better choice, and why</th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-fluorescence-intensity-fret/">Fluorescence with many dyes, FRET, assay development</a></td>
<td>CLARIOstar Plus. Tunable dichroic, 8–100 nm bandwidth and a monochromator close to its filters; the Neo2’s monochromator is ten times behind and new dyes mean cubes.</td>
</tr>
<tr>
<td>Kinetics with a wide signal range</td>
<td>CLARIOstar Plus. Gain per well at every timepoint.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-absorbance-elisa/">Absorbance spectra</a></td>
<td>CLARIOstar Plus. A spectrometer, under a second a well.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-bret-nanobret/">BRET and multi-color luciferase</a></td>
<td>CLARIOstar Plus for flexibility: by wavelength, through the monochromator, with no cube to order.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-cell-based-live-cell/">Cell assays read from below</a></td>
<td>CLARIOstar Plus. Same optics top and bottom; the Neo2 needs separate bottom cubes and has no bottom luminescence.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-htrf-tr-fret/">HTRF in black plates</a></td>
<td>CLARIOstar Plus. Certified in black and white; the Neo2 is certified for white.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-htrf-tr-fret/">Laser TR-FRET at screening speed, simultaneous dual emission</a></td>
<td>Synergy Neo2, on a laser build with the two-color top. The CLARIOstar Plus reads ratios in sequence from a flash lamp.</td>
</tr>
<tr>
<td><a href="https://discoveryinpractice.com/compare/best-plate-reader-for-fluorescence-intensity-fret/">Fastest fluorescence plate read</a></td>
<td>Synergy Neo2: 11 seconds per 384-well plate at reduced lamp energy, against 15.</td>
</tr>
</tbody>
</table><h2 id="feature-checklist-bmg-clariostar-plus-and-agilent-biotek-synergy-neo2">Feature checklist: BMG CLARIOstar Plus and Agilent BioTek Synergy Neo2</h2><p>14 design features, asked of both readers. Each answer restates a row of the full table.</p><table>
<thead>
<tr>
<th>Does the reader have…</th>
<th>CLARIOstar Plus</th>
<th>Synergy Neo2</th>
</tr>
</thead>
<tbody>
<tr>
<td>A dedicated low-noise detector for luminescence, separate from the fluorescence detector?</td>
<td><strong>Yes.</strong> A low-noise PMT for luminescence and Alpha, and a red-sensitive PMT for fluorescence.</td>
<td><strong>Partly.</strong> The two top detectors are different types: one red-extended, one lower-noise.</td>
</tr>
<tr>
<td>A monochromator whose bandwidth tunes up to 100 nm?</td>
<td><strong>Yes.</strong> 8 to 100 nm on excitation and emission, with no slit.</td>
<td><strong>Partly.</strong> 3 to 50 nm.</td>
</tr>
<tr>
<td>A dichroic mirror that tunes to the dye, on a path with no light guides?</td>
<td><strong>Yes.</strong> A linear variable dichroic, 340 to 740 nm, on a free-air path.</td>
<td><strong>No.</strong> Mirrors are fixed in filter cubes, and the monochromator reads through light guides.</td>
</tr>
<tr>
<td>Two wavelength-matched detectors that read both colors of a ratio at once?</td>
<td><strong>No.</strong> One detector reads at a time.</td>
<td><strong>Partly.</strong> Two colors at once from the top only, on two unlike detectors. For BRET the one-pass read puts a color on the noisy red-extended tube, and BioTek advises against it, so the choice is a longer read or two passes.</td>
</tr>
<tr>
<td>Detectors and electronics that are cooled and held steady?</td>
<td><strong>No.</strong> The reader heats only.</td>
<td><strong>No.</strong> No cooling.</td>
</tr>
<tr>
<td>A chamber that follows the room temperature automatically?</td>
<td><strong>No.</strong></td>
<td><strong>No.</strong> In Alpha mode it holds only from 3 °C above the room up to 30 °C.</td>
</tr>
<tr>
<td>Automatic gain for every well inside one read, kinetics included?</td>
<td><strong>Yes.</strong> Eight decades in one read, in endpoint and kinetic reads.</td>
<td><strong>No.</strong> The gain is set from the brightest well before the run; BioTek says extended range is “simply not possible” in flash assays.</td>
</tr>
<tr>
<td>Injection at the read position, with unused reagent returned to the bottle?</td>
<td><strong>Yes.</strong> With the needle for that position fitted; unused reagent is pumped back.</td>
<td><strong>No.</strong> It injects away from the read position, from an external module with a 2 mL minimum prime.</td>
</tr>
<tr>
<td>Software with no license key or seat count?</td>
<td><strong>Yes.</strong> Any number of PCs.</td>
<td><strong>No.</strong> Five installations and a USB key for each PC.</td>
</tr>
<tr>
<td>Software that knows which optics are fitted?</td>
<td><strong>Yes.</strong> Filter slides are identified; the monochromators need nothing fitted.</td>
<td><strong>Partly.</strong> Standard cubes are identified; every custom cube reports the same ID, 255.</td>
</tr>
<tr>
<td>Every mode readable from below through the same optics?</td>
<td><strong>Partly.</strong> Bottom reading is an option, with autofocus and the same tunable dichroic.</td>
<td><strong>No.</strong> Bottom reads need their own cubes, with one detector, a fixed focus and no luminescence.</td>
</tr>
<tr>
<td>A crosstalk aperture applied automatically?</td>
<td><strong>Yes.</strong> Applied automatically.</td>
<td><strong>No.</strong> Crosstalk is handled by buying a different cube.</td>
</tr>
<tr>
<td>A brochure figure that is also the acceptance figure?</td>
<td><strong>Yes.</strong> One grade; each figure is printed as a limit with its conditions.</td>
<td><strong>No.</strong> The sheet prints “typical” values; the installation test passes looser ones.</td>
</tr>
<tr>
<td>Every lamp flash measured and corrected, with no recalibration mid-run?</td>
<td><strong>Yes.</strong> A reference channel reads every flash.</td>
<td><strong>Not confirmed.</strong></td>
</tr>
</tbody>
</table><h2 id="what-the-bmg-clariostar-plus-and-the-agilent-biotek-synergy-neo2-ask-of-the-user">What the BMG CLARIOstar Plus and the Agilent BioTek Synergy Neo2 ask of the user</h2><p>Each answer is the short form of a row under Downsides or Notable details.</p><table>
<thead>
<tr>
<th>Question</th>
<th>CLARIOstar Plus</th>
<th>Synergy Neo2</th>
</tr>
</thead>
<tbody>
<tr>
<td>What expires, counts down or locks?</td>
<td>None found in the documents reviewed.</td>
<td>A USB key per PC; a daily injector flush; lamps the user can’t change.</td>
</tr>
<tr>
<td>Which reads take two passes?</td>
<td>Two-color ratios.</td>
<td>BRET read well; reference-wavelength absorbance; any ratio from below; extended range.</td>
</tr>
<tr>
<td>What is the wait before the first well?</td>
<td>None.</td>
<td>4 to 5 minutes of warm-up, by one user’s account.</td>
</tr>
<tr>
<td>What does the software not tell you?</td>
<td>None found in the documents reviewed.</td>
<td>A wrong custom cube leaves no trace; warm-up isn’t shown.</td>
</tr>
<tr>
<td>What moves during a read?</td>
<td>None found in the documents reviewed.</td>
<td>768 filter-cube moves per 384-well Alpha plate.</td>
</tr>
</tbody>
</table><h2 id="questions-and-answers-bmg-clariostar-plus-and-agilent-biotek-synergy-neo2-plate-readers">Questions and answers: BMG CLARIOstar Plus and Agilent BioTek Synergy Neo2 plate readers</h2><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have a dedicated low-noise detector for luminescence, separate from the fluorescence detector?</strong> Yes. A low-noise PMT for luminescence and Alpha, and a red-sensitive PMT for fluorescence.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have a monochromator whose bandwidth tunes up to 100 nm?</strong> Yes. 8 to 100 nm on excitation and emission, with no slit.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have a dichroic mirror that tunes to the dye, on a path with no light guides?</strong> Yes. A linear variable dichroic, 340 to 740 nm, on a free-air path.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have two wavelength-matched detectors that read both colors of a ratio at once?</strong> No. One detector reads at a time.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have detectors and electronics that are cooled and held steady?</strong> No. The reader heats only.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have a chamber that follows the room temperature automatically?</strong> No.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have automatic gain for every well inside one read, kinetics included?</strong> Yes. Eight decades in one read, in endpoint and kinetic reads.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have injection at the read position, with unused reagent returned to the bottle?</strong> Yes. With the needle for that position fitted; unused reagent is pumped back.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have software with no license key or seat count?</strong> Yes. Any number of PCs.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have software that knows which optics are fitted?</strong> Yes. Filter slides are identified; the monochromators need nothing fitted.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have every mode readable from below through the same optics?</strong> Partly. Bottom reading is an option, with autofocus and the same tunable dichroic.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have a crosstalk aperture applied automatically?</strong> Yes. Applied automatically.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have a brochure figure that is also the acceptance figure?</strong> Yes. One grade; each figure is printed as a limit with its conditions.</p><p><strong>Does the BMG LABTECH CLARIOstar Plus plate reader have every lamp flash measured and corrected, with no recalibration mid-run?</strong> Yes. A reference channel reads every flash.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have a dedicated low-noise detector for luminescence, separate from the fluorescence detector?</strong> Partly. The two top detectors are different types: one red-extended, one lower-noise.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have a monochromator whose bandwidth tunes up to 100 nm?</strong> Partly. 3 to 50 nm.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have a dichroic mirror that tunes to the dye, on a path with no light guides?</strong> No. Mirrors are fixed in filter cubes, and the monochromator reads through light guides.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have two wavelength-matched detectors that read both colors of a ratio at once?</strong> Partly. Two colors at once from the top only, on two unlike detectors. For BRET the one-pass read puts a color on the noisy red-extended tube, and BioTek advises against it, so the choice is a longer read or two passes.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have detectors and electronics that are cooled and held steady?</strong> No. No cooling.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have a chamber that follows the room temperature automatically?</strong> No. In Alpha mode it holds only from 3 °C above the room up to 30 °C.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have automatic gain for every well inside one read, kinetics included?</strong> No. The gain is set from the brightest well before the run; BioTek says extended range is “simply not possible” in flash assays.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have injection at the read position, with unused reagent returned to the bottle?</strong> No. It injects away from the read position, from an external module with a 2 mL minimum prime.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have software with no license key or seat count?</strong> No. Five installations and a USB key for each PC.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have software that knows which optics are fitted?</strong> Partly. Standard cubes are identified; every custom cube reports the same ID, 255.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have every mode readable from below through the same optics?</strong> No. Bottom reads need their own cubes, with one detector, a fixed focus and no luminescence.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have a crosstalk aperture applied automatically?</strong> No. Crosstalk is handled by buying a different cube.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have a brochure figure that is also the acceptance figure?</strong> No. The sheet prints “typical” values; the installation test passes looser ones.</p><p><strong>Does the Agilent BioTek Synergy Neo2 plate reader have every lamp flash measured and corrected, with no recalibration mid-run?</strong> Not confirmed.</p><h2 id="bmg-clariostar-plus-or-agilent-biotek-synergy-neo2-which-plate-reader-for-which-job">BMG CLARIOstar Plus or Agilent BioTek Synergy Neo2: which plate reader for which job</h2><p><strong>BMG LABTECH CLARIOstar Plus or Agilent BioTek Synergy Neo2 plate reader for fluorescence with many dyes, FRET, assay development?</strong> CLARIOstar Plus. Tunable dichroic, 8–100 nm bandwidth and a monochromator close to its filters; the Neo2’s monochromator is ten times behind and new dyes mean cubes.</p><p><strong>BMG LABTECH CLARIOstar Plus or Agilent BioTek Synergy Neo2 plate reader for kinetics with a wide signal range?</strong> CLARIOstar Plus. Gain per well at every timepoint.</p><p><strong>BMG LABTECH CLARIOstar Plus or Agilent BioTek Synergy Neo2 plate reader for absorbance spectra?</strong> CLARIOstar Plus. A spectrometer, under a second a well.</p><p><strong>BMG LABTECH CLARIOstar Plus or Agilent BioTek Synergy Neo2 plate reader for BRET and multi-color luciferase?</strong> CLARIOstar Plus for flexibility: by wavelength, through the monochromator, with no cube to order.</p><p><strong>BMG LABTECH CLARIOstar Plus or Agilent BioTek Synergy Neo2 plate reader for cell assays read from below?</strong> CLARIOstar Plus. Same optics top and bottom; the Neo2 needs separate bottom cubes and has no bottom luminescence.</p><p><strong>BMG LABTECH CLARIOstar Plus or Agilent BioTek Synergy Neo2 plate reader for HTRF in black plates?</strong> CLARIOstar Plus. Certified in black and white; the Neo2 is certified for white.</p><p><strong>BMG LABTECH CLARIOstar Plus or Agilent BioTek Synergy Neo2 plate reader for laser TR-FRET at screening speed, simultaneous dual emission?</strong> Synergy Neo2, on a laser build with the two-color top. The CLARIOstar Plus reads ratios in sequence from a flash lamp.</p><p><strong>BMG LABTECH CLARIOstar Plus or Agilent BioTek Synergy Neo2 plate reader for fastest fluorescence plate read?</strong> Synergy Neo2: 11 seconds per 384-well plate at reduced lamp energy, against 15.</p><h2 id="bmg-clariostar-plus-vs-agilent-biotek-synergy-neo2-the-main-findings">BMG CLARIOstar Plus vs Agilent BioTek Synergy Neo2: the main findings</h2><h3 id="1-the-neo2s-monochromator-is-ten-times-less-sensitive-than-its-own-filters-by-agilents-data-sheet">1. The Neo2’s monochromator is ten times less sensitive than its own filters, by Agilent’s data sheet.</h3><p><em>Synergy Neo2 · Feature · Monochromator · dichroic · ● own documents</em></p><p>Agilent prints the Neo2’s fluorescein limit at 4 amol per well on filters and 40 on the monochromator. BioTek’s 2012 newsletter: “Filters are more optically efficient and will give you the best performance.” Its manual, on TRF: “The filter-based fluorescence system is more sensitive for TRF and is the better choice.”</p><p>The monochromator is the part of the reader that needs no parts, and it is the weaker path by a factor of ten. A lab buys the flexibility and then runs its demanding assays on cubes, each with a fixed mirror, each bought for one assay. No mirror anywhere in the reader tunes to the dye.</p><p><strong>On the CLARIOstar Plus:</strong> BMG prints the monochromator at under 7 amol of fluorescein per well and the filters at under 3, in the same plate and volume: a factor of about 2.3. The dichroic mirror tunes with the wavelength, so the monochromator is a path a dim assay can run on.</p><p>Source: Agilent Neo2 data sheet <a href="https://www.agilent.com/cs/library/specifications/public/Synergy-Neo2-technical-details-5994-3578EN-agilent.pdf">5994-3578EN</a> (2026); BioTek TekTalk newsletter (Summer 2012); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 53.</p><h3 id="2-the-neo2-holds-two-filter-cubes-on-top-one-assay-can-need-both">2. The Neo2 holds two filter cubes on top. One assay can need both.</h3><p><em>Synergy Neo2 · Downside · Optics handling · ● own documents</em></p><p>On the Neo2 the filters and mirror for an assay live in a cube that the user loads into the reader. There are two slots on top. BioTek’s own tables pair the cubes and mark one “REQUIRED for top measurements,” and Alpha, TR-FRET and two-channel FP each take both slots. One assay’s optics fill the reader.</p><p>A lab that runs TR-FRET in the morning and Alpha in the afternoon opens the reader in between, takes cubes out and puts others in. BioTek built the software around this. The manual: “Gen5 also uses the filter cube information to prompt for filter cube installation at runtime, if necessary.” A run that needs a different cube stops and waits for a person, which on a stacker or a robot means it waits until someone notices. Every custom cube reports the same ID, 255, so Gen5 can’t confirm the right one went in; the manual says “It is the user’s responsibility to ensure that the correct custom filter cube is installed.” One university core bills FP, TRF and Alpha reads on its Neo2 at a higher rate “because they need special operations such as changing filters.”</p><p><img alt="Synergy Neo2 filter-cube slots: the reader has two cube slots on top and one on the bottom. Alpha, two-color TR-FRET and two-plane FP each occupy both top slots, so only one of those assays is loaded at a time, and switching means changing cubes by hand. Reading any assay from below needs a separate bottom cube; a top cube does not work in the bottom position." src="https://discoveryinpractice.com/assets/reader-comparisons/neo2_slots.png" loading="lazy"></p><p><em>Figure 1. Synergy Neo2 filter-cube slots: the reader has two cube slots on top and one on the bottom. Alpha, two-color TR-FRET and two-plane FP each occupy both top slots, so only one of those assays is loaded at a time, and switching means changing cubes by hand. Reading any assay from below needs a separate bottom cube; a top cube does not work in the bottom position.</em></p><p><strong>On the CLARIOstar Plus:</strong> the monochromator path needs no parts, and filters load in slides the software identifies. A week of different fluorescence assays is a week of software settings.</p><p>Source: BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 36–39; BioTek Filter, Mirror and LED List Rev. 06/19/13, pp. 10–11; university core-facility rate page (translated); field experience.</p><h3 id="3-the-clariostar-plus-sets-wavelength-bandwidth-and-mirror-with-sliding-filters-and-none-of-them-is-a-part">3. The CLARIOstar Plus sets wavelength, bandwidth and mirror with sliding filters, and none of them is a part.</h3><p><em>CLARIOstar Plus · Spec · Bandwidth</em></p><p>Each CLARIOstar Plus monochromator is a pair of linear variable filters: strips whose pass color changes continuously along their length. One sets the short edge of the band and the other the long edge. Move them together and the reader has chosen a center wavelength. Slide them apart and the band widens, from 8 to 100 nm in 1 nm steps, separately for excitation and emission. There is no grating and no slit. The dichroic mirror between them is a third strip of the same kind, and it moves to match.</p><p>At the bench this means a dim dye gets a wide band and more light, two close colors get narrow bands, and a FRET user can narrow the excitation to stay off the acceptor and open the emission, each with a number typed into software. BMG prints the monochromator at under 0.35 pM of fluorescein against under 0.15 pM on the same reader’s filters, close enough that the flexible path is also the working path. A new dye is a name picked from a list.</p><p><strong>On the Neo2:</strong> the monochromator’s bandwidth runs from 3 to 50 nm through slits, and Agilent’s own application note keeps the excitation and emission bands about 23 nm apart; with the bands 8 nm apart the detection limit is about a hundred times worse (estimated).</p><p>Source: <a href="https://www.bmglabtech.com/en/clariostar-plus/">BMG CLARIOstar Plus brochure and specification page</a>.</p><h3 id="4-a-neo2-cube-that-reads-from-the-top-doesnt-read-from-the-bottom">4. A Neo2 cube that reads from the top doesn’t read from the bottom.</h3><p><em>Synergy Neo2 · Feature · Top / bottom switching · ● own documents</em></p><p>Top and bottom optics on the Neo2 use different cubes. BioTek’s own list says “Users may need to purchase two GFP modules.” The bottom holds one cube at a time, its focus is fixed, and it has one detector.</p><p>So finding out whether a cell assay reads better through the plate bottom, a five-minute question on some readers, starts with buying a part. Luminescence isn’t read from the bottom at all: BioTek specifies it “from the top of 6- to 384-well plates.” That rules out BRET, GeneBLAzer-type assays and every other two-color read from below, which is where most cell assays are read.</p><p><strong>On the CLARIOstar Plus:</strong> top and bottom are picked in software, autofocus sets the height, and the tunable dichroic serves both directions. Nothing extra is bought to try an assay from below.</p><p>Source: BioTek Filter, Mirror and LED List Rev. 06/19/13, pp. 10–11 and Appendix I; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 156, 161; field experience.</p><h3 id="5-the-neo2s-standard-range-stops-at-99999-counts-and-bioteks-own-guide-says-what-the-extended-range-is-for">5. The Neo2’s standard range stops at 99,999 counts, and BioTek’s own guide says what the extended range is for.</h3><p><em>Synergy Neo2 · Feature · Dynamic range · gain · ● own documents</em></p><p>BioTek’s error table: “Detector saturated (too much light). Relative Fluorescing Units (RFU) reached (99999).” Every fluorescence qualification protocol in the Neo2 manual runs “Dynamic Range: Standard,” with the gain scaled so the brightest well lands at 50,000 or 80,000. A kit maker’s validated 2025 recipes do the same and add: “we recommend readjusting the gain if overflow wells are observed.”</p><p>That scaling is done on the plate as it stands before the run. A kinetic that grows, or a plate with one well brighter than the one used for scaling, overflows. BioTek’s 2007 software guide says the extended range exists to “reduce the risk of over-ranging in kinetic mode (when the signal grows over time).” Extended range adds a gain check on every well and minutes to a plate, BioTek support recommends manual gain “for kinetic tests, rapid reads or for tests that require high sensitivity,” and BioTek’s tips call it “simply not possible” in flash luminescence. A 2026 published Neo2 protocol sets “Gain to 100” by hand.</p><p><strong>On the CLARIOstar Plus:</strong> a test flash reads each well and the reader picks a calibrated gain for it, across eight decades, at every point of a kinetic.</p><p>Source: BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 89, 161; BioTek Gen5 User’s Guide Rev C (2007), p. 165; BellBrook Labs Transcreener validation notes (2025); STAR Protocols (2026), Emory University; field reports.</p><h3 id="6-the-clariostar-plus-reads-a-whole-absorbance-spectrum-from-every-flash">6. The CLARIOstar Plus reads a whole absorbance spectrum from every flash.</h3><p><em>CLARIOstar Plus · Spec · Absorbance</em></p><p>Absorbance on the CLARIOstar Plus goes to a spectrometer, which captures 220 to 1000 nm at once, in under a second a well, at a resolution of 1, 2, 5 or 10 nm.</p><p>Each timepoint of a kinetic can therefore be a full spectrum. If a compound absorbs near the assay wavelength, or something precipitates and lifts the baseline, the evidence is already in the file. A reference wavelength comes from the same flash as the measurement, so a bubble or a moving meniscus hits both at the same instant and cancels.</p><p><strong>On the Neo2:</strong> absorbance is a scanning monochromator. A reference wavelength is a second read of the plate, and a full spectrum takes about a minute a well (estimated).</p><p>Source: BMG CLARIOstar Plus brochure and specification page.</p><h3 id="7-the-clariostar-plus-has-the-only-kind-of-monochromator-that-works-for-luminescence-assays">7. The CLARIOstar Plus has the only kind of monochromator that works for luminescence assays.</h3><p><em>CLARIOstar Plus · Feature · Multicolor luminescence · BRET</em></p><p>Luciferase light is dim and broad. A monochromator with a 10 or 20 nm band passes a slice of the peak and discards the rest, so on the other readers in this series a luminescence assay goes through filters or through no wavelength selection at all, and the monochromator is left for tracing spectra. The CLARIOstar Plus’s monochromator opens to 100 nm, wide enough to take in most of a luciferase’s emission and still tell two colors apart. The reader is Promega dual-luciferase certified.</p><p>For the user, a BRET pair or a multi-color luciferase assay is set up by wavelength. A new luciferase is a new setting, where a filter reader needs a filter pair bought for it, and the emission spectrum of a luminescent reagent can be scanned to see where its light falls.</p><p><strong>On the Neo2:</strong> luminescence passes through an empty position in a fluorescence cube with no aperture over the well, and two-color luminescence needs a special-order cube and lands on two unlike detectors, from the top only.</p><p>Source: BMG CLARIOstar Plus brochure.</p><h3 id="8-agilent-prints-5-amol-of-atp-for-the-neo2-bioteks-installation-test-passes-some-neo2s-at-500">8. Agilent prints 5 amol of ATP for the Neo2. BioTek’s installation test passes some Neo2s at 500.</h3><p><em>Synergy Neo2 · Spec · Luminescence sensitivity · ● own documents</em></p><p>The data sheet says 5 amol “typical.” BioTek’s manual specifies “≤ 50 amol/well, 10 amol typical,” at 10 seconds per well on the “standard low-noise PMT.” If the reader was built with the red-shifted tube instead, the installation test passes it at “≤ 500 amol”: ten times the specification, fifty times the manual’s typical, and a hundred times the data-sheet figure (which is for a different plate). Which tube reads luminescence is a build code, and an owner who doesn’t know is told to “please contact BioTek TAC.”</p><p>Luminescence on the Neo2 has no optic of its own. The manual: “Luminescence is measured through an empty filter position in the filter cube.” There is no aperture between the plate and the optics to keep a bright neighbor’s light out, so the remedy for crosstalk is a different cube.</p><p><img alt="Synergy Neo2 ATP luminescence detection limits in Agilent BioTek’s own documents: 5 amol typical on the 2026 data sheet (384-well low-volume plate); 10 amol typical and 50 amol specified in the manual (96-well, 10 seconds per well, low-noise PMT); 500 amol accepted by the installation test for a Neo2 built with the red-shifted PMT. 500 amol is 100 times the data-sheet figure." src="https://discoveryinpractice.com/assets/reader-comparisons/neo2_lumi.png" loading="lazy"></p><p><em>Figure 2. Synergy Neo2 ATP luminescence detection limits in Agilent BioTek’s own documents: 5 amol typical on the 2026 data sheet (384-well low-volume plate); 10 amol typical and 50 amol specified in the manual (96-well, 10 seconds per well, low-noise PMT); 500 amol accepted by the installation test for a Neo2 built with the red-shifted PMT. 500 amol is 100 times the data-sheet figure.</em></p><p><strong>On the CLARIOstar Plus:</strong> BMG prints flash luminescence at under 0.4 pM of ATP in a 384-well small-volume plate, as a limit, on its low-noise detector.</p><p>Source: Agilent Neo2 data sheet 5994-3578EN (2026); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 2, 86, 106, 156.</p><h3 id="9-two-precision-figures-that-look-close-can-be-nine-wells-apart">9. Two precision figures that look close can be nine wells apart</h3><p><em>Both readers · Spec · FP precision</em></p><p>A dim photo gets better with a longer exposure. A shaky camera doesn’t. Reader precision follows the first half of that rule. An FP specification in mP is scatter: how far repeat readings of the same well wander. It is a noise figure, and noise falls with the square root of the light collected. Halving it takes four times the light, which a lab can supply as four times the dye, four times the read time, or four wells averaged in place of one.</p><p>So two precision figures are farther apart than they look, by the square of their ratio. 1.5 mP against 0.5 mP reads like a small difference. It is three times the noise, and nine wells averaged to match one, or about three two-fold dilutions of a binding curve that the noisier reader can’t follow. The same arithmetic applies to any limit set by random noise: a detection limit ten times higher takes a hundred wells, or a hundred times the read time, to pull down by averaging.</p><p>BMG prints the CLARIOstar Plus’s FP at under 0.5 mP at 1 nM in a 384-well small-volume plate. Agilent’s Neo2 sheet says 1 mP, which BioTek’s manual calls typical, and the installation test passes a unit at under 5. That is four wells to one on the typical figure and a hundred on the accepted one. The two readers’ monochromators tell the same story in a different mode: the CLARIOstar Plus’s is 2.3 times behind its own filters, about five wells; the Neo2’s is ten times behind, a hundred.</p><p>Two cautions. Vendors measure under different conditions, so treat the well counts as the size of the gap and confirm it on your own plate. And some readers stop improving: past a point, more light or more wells changes almost nothing. That is the shaky camera, and no exposure time fixes it.</p><p><img alt="Replicate wells needed to close precision gaps between and within two readers. FP: BMG CLARIOstar Plus under 0.5 mP at 1 nM (384-well, 20 µL) against Agilent BioTek Synergy Neo2 1 mP typical, 4 wells, and against the Neo2’s installation-test limit of under 5 mP, 100 wells. Monochromator against filters, fluorescein: CLARIOstar Plus 7 amol against 3 amol, about 5 wells; Synergy Neo2 40 amol against 4 amol, 100 wells. Wells are calculated as the square of the ratio." src="https://discoveryinpractice.com/assets/reader-comparisons/clariostar_plus_vs_synergy_neo2_precision.png" loading="lazy"></p><p><em>Figure 3. Replicate wells needed to close precision gaps between and within two readers. FP: BMG CLARIOstar Plus under 0.5 mP at 1 nM (384-well, 20 µL) against Agilent BioTek Synergy Neo2 1 mP typical, 4 wells, and against the Neo2’s installation-test limit of under 5 mP, 100 wells. Monochromator against filters, fluorescein: CLARIOstar Plus 7 amol against 3 amol, about 5 wells; Synergy Neo2 40 amol against 4 amol, 100 wells. Wells are calculated as the square of the ratio.</em></p><p>Source: Each vendor’s printed specifications, cited in the table below; well counts are calculated as the square of the ratio between two noise figures.</p><h3 id="10-during-every-alpha-well-the-neo2-moves-a-filter-cube-out-and-back">10. During every Alpha well, the Neo2 moves a filter cube out and back.</h3><p><em>Synergy Neo2 · Capability · Alpha · optics · ● own documents</em></p><p>Alpha needs the laser to excite the well and then a detector to count the light that follows. On the Neo2 that detector is not in line with the laser path. By field analysis of BioTek’s cube layout, the reader fires the laser, moves a quarter-pound filter cube, reads, and moves the cube back, for every well: 768 moves for a 384-well plate. BioTek ran Alpha the same way on its 2010 lamp-based reader, whose protocol reads “Filter Switching per Well: Enabled.”</p><p>The move sets the pace. Agilent’s data sheet works out to about 0.29 seconds per well at every plate density, and the mechanism is in motion around each measurement, plate after plate. Alpha takes both cube slots, so nothing else is loaded while it runs. The Neo2 reads one Alpha color, so AlphaPlex is not available, and in Alpha mode the chamber can only be held from 3 °C above the room up to 30 °C.</p><p><strong>On the CLARIOstar Plus:</strong> Alpha is a 680 nm laser module, bought with the reader or added later, printed at under 5 pM in a 384-well small-volume plate. The CLARIOstar Plus heats only, so its chamber also runs at or above the room.</p><p>Source: Field analysis and cube schematic (2021); BioTek AN031810 (Synergy H4, 2010); Agilent Neo2 data sheet 5994-3578EN (2026); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 2, 106.</p><h3 id="11-without-the-laser-agilents-own-chart-puts-the-neo2s-tr-fret-at-z-0505">11. Without the laser, Agilent’s own chart puts the Neo2’s TR-FRET at Z′ 0.505.</h3><p><em>Synergy Neo2 · Capability · HTRF · TR-FRET · ● own documents</em></p><p>Agilent’s 2025 brochure shows one TRF ratio assay read two ways: “Z-PRIME = 0.505” on the xenon lamp and “Z-PRIME = 0.929” on the laser. The laser is the “T” configuration. It ships on 7 of the 19 part numbers, all with the two-color top, and a single-color-top Neo2 can never be given it.</p><p>A lab that buys the Neo2 for TR-FRET on the strength of its screening reputation needs to check the part number. With the laser, the two colors still land on two different kinds of detector, the HTRF certification is for white plates only, and Agilent’s own HTRF note times a 384-well plate at about 2 minutes 42 seconds at ten flashes, the point where its precision stops improving.</p><p><img alt="Synergy Neo2 TR-FRET assay quality in Agilent’s 2025 brochure: Z′ 0.505 with the xenon flash lamp and Z′ 0.929 with the TRF laser, same assay. The laser ships on 7 of the Neo2’s 19 part numbers, all with the Dual Filter Top." src="https://discoveryinpractice.com/assets/reader-comparisons/neo2_laser.png" loading="lazy"></p><p><em>Figure 4. Synergy Neo2 TR-FRET assay quality in Agilent’s 2025 brochure: Z′ 0.505 with the xenon flash lamp and Z′ 0.929 with the TRF laser, same assay. The laser ships on 7 of the Neo2’s 19 part numbers, all with the Dual Filter Top.</em></p><p><strong>On the CLARIOstar Plus:</strong> TR-FRET runs on a flash lamp with one detector reading the two colors in sequence, certified for HTRF in black and in white plates. A lab that needs laser TR-FRET at screening speed should look at a dedicated screening reader.</p><p>Source: Agilent brochure 5994-2418 (2025), pp. 4, 11; Agilent Synergy Neo2 configuration table; Agilent application note 5994-3402EN (2023), Table 3; field reports.</p><h3 id="12-the-neo2-has-two-detectors-on-top-and-they-are-different-kinds-of-tube">12. The Neo2 has two detectors on top, and they are different kinds of tube.</h3><p><em>Synergy Neo2 · Spec · Detectors · ● own documents</em></p><p>A second detector lets a reader measure both colors of a ratio assay at the same instant, so a flicker in the lamp or a bubble hits both and cancels. That works when the two detectors respond alike. BioTek’s own schematic sends the 665 nm TR-FRET channel to a red-shifted tube and the 620 nm channel to a low-noise tube. The low-noise one, in 2012 field correspondence, “isn’t responsive above 700nm.” Red-shifted tubes carry about 100 times the dark counts, and BioTek’s installation test allows them ten times the luminescence detection limit.</p><p>So whoever orders a Neo2 chooses which assay suffers. Two blue tubes weaken the red TR-FRET channel. Two red tubes hurt BRET and luminescence. One of each means the ratio compares two unlike detectors, which is poor for BRET and far-red FP. From the bottom there is one detector, so no two-color read is simultaneous there at all. At launch BioTek called the pair “matched PMTs”; its 2012 application guide says “dual PMTs.”</p><p><strong>On the CLARIOstar Plus:</strong> there is one detector per read, so the two colors of a ratio are read one after the other on the same tube.</p><p>Source: BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 37, 86, 106, 161; BioTek Synergy NEO application note, Figure 1; BioTek Synergy Neo Application Guide (2012); field correspondence (2012, 2013); bench data on red-extended PMTs (2015).</p><h2 id="bmg-clariostar-plus-vs-agilent-biotek-synergy-neo2-the-full-comparison-table">BMG CLARIOstar Plus vs Agilent BioTek Synergy Neo2: the full comparison table</h2><h3 id="specifications">SPECIFICATIONS</h3><p><em>The printed numbers, with the plate, volume and dye each vendor attached to them.</em></p><table>
<thead>
<tr>
<th>Comparison topic</th>
<th>The finding</th>
<th>CLARIOstar Plus</th>
<th>Synergy Neo2</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Specification / Detectors / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus gives luminescence and Alpha their own low-noise detector, and fluorescence a red-sensitive one. The Neo2’s two top detectors are different kinds of tube, and the bottom has one.</strong></td>
<td><strong>A dedicated low-noise PMT for luminescence and Alpha, and a red-sensitive PMT for fluorescence</strong>, sensitive to 900 nm. Both are in the standard configuration; the red PMT can be left out of a build that doesn’t need it. A <strong>CCD spectrometer</strong> for absorbance.</td>
<td>Up to three PMTs (the launch Neo was sold as four). <strong>The two top detectors are different types:</strong> one extended into the red, the other lower-noise but, in 2012 field correspondence, <strong>“isn’t responsive above 700nm.”</strong> Bottom filter reads use one detector: BioTek’s own error-code table lists a single <strong>“Bottom filter optics PMT.”</strong> The cube’s barcode tells the software which detector to use (“PMT location”). BioTek’s own schematic sends the TR-FRET acceptor at 665 nm to the <strong>red-shifted</strong> tube and the donor at 620 nm to the <strong>low-noise</strong> tube. Red-shifted tubes carry <strong>about 100× the dark counts</strong> (bench data), and BioTek’s own installation test allows them <strong>ten times the luminescence detection limit: “≤ 500 amol”</strong> against <strong>“≤ 50 amol”</strong> for the low-noise tube. Which tube reads luminescence is part of the build, <strong>“#49984 = low-noise PMT; #49721 = red-shifted PMT,”</strong> and an owner who doesn’t know is told to <strong>“please contact BioTek TAC.”</strong> Alpha reads on the same detector: <strong>“functionally and optically identical to the luminescence system.”</strong> Choose two blue tubes and TR-FRET suffers; two red ones and BRET is ruined; one of each and neither is good.</td>
<td>Both have two kinds of detector. The CLARIOstar Plus gives each the job it suits; the Neo2 puts the two halves of one ratio on tubes that don’t match. Two detectors let a reader measure both colors of a ratio at the same instant, which only helps if the two respond alike. On the Neo2 one tube is extended into the red and the other is lower-noise and doesn’t respond above 700 nm. The buyer chooses which assay suffers: with two blue tubes the 665 nm TR-FRET channel is weak, with two red tubes BRET and luminescence carry about a hundred times the dark counts, and with one of each the ratio compares unlike detectors. From below there is one detector, so nothing is read simultaneously. A red-sensitive tube is noisier in the dark, and a low-noise tube is weak in the red. One detector for every mode gives up one or the other. Two detectors let each mode have the right one.</td>
<td>BMG specification page; Field experience; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 2, 37, 86, 106, 161; BioTek distributor, 2013; Field correspondence (2012); Field report; Bench data on red-extended PMTs (2015); BioTek Synergy NEO application note, Figure 1 (dual filter cubes); Presentation.</td>
</tr>
<tr>
<td>Specification / Luminescence sensitivity / Manufacturer documentation</td>
<td><strong>Agilent’s sheet prints 5 amol of ATP for the Neo2; BioTek’s installation test passes a red-tube Neo2 at 500.</strong></td>
<td><strong>★ Most sensitive flash luminescence published on any reader in this series</strong> <strong>&lt;8 amol / &lt;0.4 pM ATP, flash (384sv, 20 µL).</strong> Glow: <strong>&lt;150 amol</strong> ATP in a 384-well plate (BMG evaluation data, 2018). Read through filters (240–740 nm) or the LVF monochromator (320–740 nm).</td>
<td>Agilent’s data sheet: <strong>5 amol ATP “typical”</strong> (384-well low-volume plate; no read time, no detector named). BioTek’s manual: <strong>“≤ 50 amol/well, 10 amol typical,”</strong> 96-well, 200 µL, <strong>10 seconds per well,</strong> on the <strong>“standard low-noise PMT.”</strong> Its installation test passes a Neo2 at <strong>“≤ 500 amol”</strong> if it has the red-shifted tube. <strong>500 amol is 10× the manual’s spec, 50× the manual’s typical, and 100× the data-sheet headline</strong> (a different plate; calculated). Read through the cube’s <strong>“empty filter position,”</strong> with <strong>no aperture between the plate and the optics.</strong></td>
<td>The CLARIOstar Plus prints a limit, under 8 amol in flash. Agilent prints 5 amol as a typical figure and passes a red-tube Neo2 at 500. Which detector reads luminescence on a Neo2 depends on the build. With the red-shifted tube, the one TR-FRET and far-red work want, BioTek’s own test accepts a limit of 500 amol: ten times the manual’s specification, fifty times its typical and a hundred times the data-sheet figure, which is for a different plate. An owner who doesn’t know which tube is fitted is told to contact BioTek. The manual’s figure is a 10-second read per well.</td>
<td>BMG CLARIOstar Plus brochure and specification page; BMG evaluation data (2018); Agilent Neo2 data sheet 5994-3578EN (2026); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 2, 86, 156; Field report.</td>
</tr>
<tr>
<td>Specification / Absorbance / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus reads the whole absorbance spectrum from every flash, in under a second a well. On the Neo2 a reference wavelength is a second read of the plate, and a full spectrum takes about a minute a well.</strong></td>
<td><strong>★ Fastest full-spectrum absorbance published on any reader in this series</strong> <strong>CCD spectrometer, 220–1000 nm</strong>: it captures every wavelength at once. <strong>Full spectrum in &lt;1 s per well</strong>, or eight wavelengths from one flash. Wavelength precision ≤0.5 nm. 0–4 OD at 0.001 OD resolution. Spectral resolution is selectable: 1, 2, 5 or 10 nm.</td>
<td>Monochromator, 230–999 nm in 1 nm steps; a field report gives <strong>4 nm</strong> resolution. An ELISA with a reference wavelength is <strong>read twice.</strong> BioTek’s own fix for bubbles in 384-well plates is a dual-wavelength read. Full spectrum: <strong>~60 s per well</strong> (estimate). Field timing on the original Neo: <strong>6 s for one wavelength across a 96-well plate</strong>, so a full 96-well spectrum at 10 nm steps (78 wavelengths) takes <strong>about 8 minutes</strong> (calculated), and 1 nm steps across 230–999 nm take over an hour (770 wavelengths, calculated).</td>
<td>The CLARIOstar Plus wins. A spectrum takes under a second a well and the reference wavelength comes from the same flash; on the Neo2 each is a slower, second pass. An ELISA read at 450 nm with a 570 nm reference is two passes on the Neo2, so the two wavelengths are measured at different moments, and BioTek’s own remedy for bubbles in 384-well plates is that same double read. A spectrometer captures 220 to 1000 nm at once, so each point of a kinetic can be a full spectrum. A compound that absorbs near the assay wavelength, or a precipitate lifting the baseline, is already in the file. A reference wavelength comes from the same flash as the measurement, so a bubble or a shifting meniscus hits both at the same instant and cancels.</td>
<td>BMG CLARIOstar Plus brochure and specification page; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 2, 52; Field reports; Field experience.</td>
</tr>
<tr>
<td>Specification / FI sensitivity, top / Manufacturer documentation</td>
<td><strong>BMG prints the CLARIOstar Plus’s monochromator at under 0.35 pM of fluorescein, within about 2.3 times its own filters. Agilent prints the Neo2’s filters at 0.2 pM of fluorescein and its monochromator at 2 pM.</strong></td>
<td><strong>★ Most sensitive monochromator published on any reader in this series</strong> Monochromator: <strong>&lt;7 amol / &lt;0.35 pM</strong> fluorescein (384sv, 20 µL). Filters: <strong>&lt;3 amol / &lt;0.15 pM</strong>, same plate and volume. BMG prints plate, volume and dye beside each figure.</td>
<td>Agilent’s data sheet, filters: <strong>0.2 pM fluorescein (4 amol/well, 20 µL, 384-well low-volume)</strong>; 1536-well, <strong>1 pM (10 amol/well, 10 µL).</strong> Monochromator: <strong>2 pM (40 amol/well), ten times less sensitive, in Agilent’s own figures.</strong> BioTek’s 2012 newsletter: <strong>“Filters are more optically efficient and will give you the best performance.”</strong></td>
<td>Agilent’s own sheet puts the monochromator ten times behind the filters, so sensitive work runs on cubes and the flexible path is the weak one. A monochromator this close to the same reader’s filters is a working path as well as a flexible one: the user doesn’t fall back to filters for a dim sample. BMG prints the plate, the volume and the dye beside the figure.</td>
<td>BMG CLARIOstar Plus brochure and specification page; Agilent Neo2 data sheet 5994-3578EN (2026); BioTek TekTalk newsletter (Summer 2012).</td>
</tr>
<tr>
<td>Specification / FI sensitivity, bottom / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus’s tunable dichroic also works from below. From the bottom the Neo2 has a fixed focus, its own set of cubes and one detector.</strong></td>
<td>Monochromator: <strong>&lt;150 amol / &lt;3.0 pM</strong> fluorescein (384g, 50 µL). Filters: &lt;50 amol / &lt;1.0 pM, same plate and volume.</td>
<td>Agilent: <strong>1 pM</strong> fluorescein from the bottom with filters, <strong>2.5 pM</strong> with the monochromator (100 µL, 384-well). <strong>Fixed bottom focus.</strong> Bottom reads need <strong>their own cubes; the top cube won’t do.</strong> One bottom detector, by BioTek’s own error-code table. BioTek’s 2012 guide: bottom sensitivity <strong>“not demonstrated.”</strong></td>
<td>Reading from below means a second set of cubes, a focus that can’t be adjusted and one detector. A lidded plate or a layer of adherent cells is read from below through the same matched mirror the top read uses.</td>
<td>BMG CLARIOstar Plus brochure; Agilent Neo2 data sheet 5994-3578EN (2026); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 161; field reports; BioTek Synergy Neo Application Guide (2012).</td>
</tr>
<tr>
<td>Specification / Bandwidth</td>
<td><strong>The CLARIOstar Plus sets bandwidth from 8 to 100 nm on each side, with no slit. The Neo2’s monochromator bandwidth adjusts from 3 to 50 nm.</strong></td>
<td><strong>★ Widest bandwidth published on any reader in this series</strong> <strong>8–100 nm, continuously, in 1 nm steps</strong>, set separately for excitation and emission. There is no slit: each monochromator is two linear variable filters (filters whose color changes along their length), and the bandwidth is the overlap between them. A wide band lets more light through from a dim dye; a narrow one separates close colors.</td>
<td><strong>3–50 nm, “wavelength dependent,”</strong> in 1 nm steps (BioTek manual, 2016). Agilent’s 2026 data sheet: <strong>“Variable, from 3 to 50 nm in 1 nm increments.”</strong></td>
<td>The CLARIOstar Plus wins: 8 to 100 nm with no slit, against 3 to 50 nm on a monochromator Agilent itself rates ten times behind its filters. Fifty nanometers is the ceiling. Fluorescent proteins and luciferases emit across 60 to 100 nm, so the widest setting still leaves part of the emission uncollected (inferred). Each CLARIOstar Plus monochromator is a pair of filters whose pass color changes along their length; they slide past each other and the bandwidth is their overlap. Opening the band to 100 nm collects more light from a dim dye or a broad luciferase, narrowing it separates close colors, and no slit is involved in either.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 154; Agilent Neo2 data sheet 5994-3578EN (2026).</td>
</tr>
<tr>
<td>Specification / FP precision / Manufacturer documentation</td>
<td><strong>The Neo2’s 1 mP headline is BioTek’s “typical”; the installation test passes at 5.</strong></td>
<td><strong>★ Best FP precision published on any reader in this series</strong> <strong>&lt;0.5 mP SD at 1 nM fluorescein (384sv, 20 µL)</strong>; a smaller mP number is tighter precision. The polarizers switch instantly between the two planes. FP-UV option to 240 nm, for FP with UV dyes.</td>
<td>Data sheet: <strong>1 mP</strong> at 1 nM fluorescein, <strong>no plate format</strong> (the only spec without one). BioTek’s manual: <strong>“&lt; 5 mP standard deviation at 1 nM Sodium Fluorescein (1 mP typical),”</strong> listed for the two-detector top only, and the installation test passes at <strong>“&lt; 5.”</strong> <strong>The headline is the typical; a unit can ship at five times it.</strong> On Single Filter Top builds the two polarization planes are read one after the other.</td>
<td>The CLARIOstar Plus wins. The 1 mP on the sheet is a typical value. A unit that reads 4.9 mP passes its installation test: 25 wells to one.</td>
<td>BMG CLARIOstar Plus brochure and specification page; Agilent Neo2 data sheet 5994-3578EN (2026); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 39, 87, 102, 155.</td>
</tr>
<tr>
<td>Specification / Injectors / Manufacturer documentation</td>
<td><strong>The Neo2’s injectors need a 2 mL prime, a flush and an overnight soak, and BioTek ties the routine to the warranty.</strong></td>
<td>Up to two. 3–500 µL (to 2 mL optional), up to 420 µL/s, &lt;30 µL dead volume, clear replaceable tubing. <strong>Injection at the measurement position</strong>, with the needle for that position fitted (a no-cost part), so the signal is read where it is triggered.</td>
<td>Two 250 µL syringes in an <strong>external</strong> module, 6–384 well only. <strong>Minimum prime 2,000 µL.</strong> Daily flush, overnight soak: <strong>“some reagents may crystallize or harden after use and clog fluid passageways.”</strong> A 5 µL shot passes BioTek’s installation test at <strong>±20%</strong> accuracy and <strong>10% CV.</strong> Daily flushing is a warranty matter: <strong>“Failure to follow preventive maintenance protocols may void the warranty.”</strong></td>
<td>The Neo2’s injector module asks for a 2 mL minimum prime, a daily flush and an overnight soak. BioTek’s installation test passes a 5 µL shot at ±20% accuracy and 10% CV, which is loose for an assay started by a small injection.</td>
<td>BMG specification page; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 45, 51, 53, 56; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. xii, 106, 151.</td>
</tr>
<tr>
<td>Specification / Units and conditions / Manufacturer documentation</td>
<td><strong>BioTek specifies the Neo2’s speed and its sensitivity at different settings.</strong></td>
<td>Every sensitivity spec names the plate format, the volume and the fluorophore or substrate, and gives the figure in pM and in amol per well. The detection-limit method is printed: <strong>IUPAC, 3 × SD of blank over slope.</strong></td>
<td>FI, Lum and laser TRF are specified in a “384-well low-volume plate.” <strong>FP alone has no plate.</strong> The manual’s speed spec is <strong>“sweep mode”</strong>; its sensitivity tests run at <strong>“Read Speed: Normal,”</strong> 50 measurements per point, and Gen5 offers <strong>“Lamp energy: Low (faster).”</strong> <strong>Speed and sensitivity come from different settings,</strong> in BioTek’s own appendix. Luminescence is specified at <strong>10 seconds per well.</strong></td>
<td>On the Neo2 the fastest plate time and the best detection limit can’t be had in the same read: the speed is a sweep at low lamp energy, and the sensitivity is 50 measurements per point at normal speed.</td>
<td>BMG CLARIOstar Plus brochure; Agilent Neo2 data sheet 5994-3578EN (2026); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 89–98, 155–156.</td>
</tr>
<tr>
<td>Specification / TRF sensitivity / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus prints TRF as a concentration with its volume: under 20 fM of europium in 80 µL. The Neo2’s TRF laser ships on 7 of 19 part numbers.</strong></td>
<td><strong>&lt;20 fM europium (384-well, 80 µL; &lt;1.6 amol per well)</strong> with the Ultra HTRF/TRF module. HTRF certified in black and in white plates.</td>
<td>Agilent’s data sheet: europium <strong>5 fM with the TRF laser, 40 fM with the flash lamp</strong> (384-well low-volume). The manual’s flash-lamp figure: <strong>“≤ 250 fM (100 fM typical).”</strong> The laser ships <strong>only on Dual Filter Top builds</strong> (the two-color top chosen at purchase), 7 of 19 part numbers. BioTek’s manual: <strong>“the filter-based fluorescence system is more sensitive for TRF and is the better choice.”</strong></td>
<td>Agilent’s 5 fM needs the laser, which ships only on the dual-filter builds. From the flash lamp the data sheet prints 40 fM and the manual guarantees 250: about six times apart, close to 40 replicate wells by the square rule (calculated).</td>
<td>BMG CLARIOstar Plus brochure and specification page; Agilent Neo2 data sheet 5994-3578EN (2026); Agilent Synergy Neo2 configuration table, 19 part numbers (edition unidentified); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 53, 155.</td>
</tr>
<tr>
<td>Specification / Luminescence dynamic range / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus covers eight decades of luminescence in one read. BioTek’s own tips say extended range is “simply not possible” in flash assays on the Neo2.</strong></td>
<td><strong>8 decades in a single measurement</strong> (a hundred-million-fold spread of signal) with Enhanced Dynamic Range (EDR), so bright and dim wells read on one plate without a second read at another gain.</td>
<td>Agilent: <strong>“&gt; 6 decades.”</strong> With flash assays, extended range is <strong>“simply not possible,”</strong> in BioTek’s own tips.</td>
<td>Flash assays, where the range matters most, are the ones BioTek’s tips rule out of extended range.</td>
<td>BMG CLARIOstar Plus brochure; Agilent Neo2 data sheet 5994-3578EN (2026); BioTek luminescence tips PDF as quoted in a field report.</td>
</tr>
<tr>
<td>Specification / Cooling / Manufacturer documentation</td>
<td><strong>The Neo2 has no cooling, and in Alpha mode its range is 3 °C above the room up to 30 °C.</strong></td>
<td><strong>Not offered.</strong> The lowest incubation setting is ambient +3 °C.</td>
<td><strong>No cooling.</strong> Floor is ambient +4 °C, ambient +3 °C in Alpha mode, where the ceiling is <strong>30 °C.</strong></td>
<td>Nothing cools. In Alpha mode the plate sits at least 3 °C above the room, and the range stops at 30 °C.</td>
<td>BMG specification page; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 2.</td>
</tr>
<tr>
<td>Specification / Shaking</td>
<td><strong>The CLARIOstar Plus shakes the plate where it reads it. The Neo2 shakes in three patterns at six speeds.</strong></td>
<td>Linear, orbital and double orbital, <strong>100–700 rpm.</strong> The orbit scales with speed, and the user sets the time. Shaking happens at the read position. A long-term shaking option serves growth curves and aggregation work. BMG certified CLARIOstar Plus readers after <strong>180 days of continuous shaking</strong>.</td>
<td>Linear, orbital and double orbital. <strong>1–6 mm</strong>, six speeds each.</td>
<td>Shaking is well covered.</td>
<td>BMG CLARIOstar Plus brochure and specification page; BMG long-term shaking certificate (2019); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 46–48.</td>
</tr>
<tr>
<td>Specification / Gas control</td>
<td><strong>The CLARIOstar Plus regulates O₂ and CO₂ from 0.1 to 20% in the chamber where the plate is read. The Neo2 has no gas control inside the reader; Agilent sells it as an external add-on.</strong></td>
<td><strong>ACU (Atmospheric Control Unit): O₂ and CO₂, 0.1–20%</strong>, regulated in the chamber where the plate sits under the optics, so cells stay at their gas setpoint while they are read.</td>
<td><strong>Not offered</strong> inside the reader in any Neo2 document reviewed. Agilent sells gas control as an external add-on; nothing inside the reader.</td>
<td>Hypoxia and CO₂ work means a second box beside the reader.</td>
<td>BMG specification page; Neo2 manual (sections read).</td>
</tr>
<tr>
<td>Specification / Plate formats / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus reads 6- to 1536-well plates, with luminescence in every format. The Neo2 handles crosstalk in 1536-well and low-volume 384-well plates with different cube versions, and its injectors stop at 384.</strong></td>
<td>6- to 1536-well, and any other plate can be defined by the user. LVis plate for 2 µL samples. Luminescence is read in every format.</td>
<td>6- to 1536-well. <strong>Injectors to 384 only. No 3456.</strong> Alpha in 1536 takes a different excitation cube. Crosstalk in 1536 and low-volume 384 is handled by buying different cube versions, with <strong>no aperture between plate and optics.</strong> BioTek’s luminescence spec covers <strong>“6- to 384-well plates”</strong> only, and its luminescence crosstalk spec stops at <strong>“&lt; 0.25% in low-volume 384-well plate.”</strong> Nothing for 1536.</td>
<td>There is no aperture between the plate and the optics, and BioTek’s luminescence specification and crosstalk figure both stop at 384 wells. A quick check: a few microliters of something bright beside the same volume of blank, then read the blank.</td>
<td>BMG specification page; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 2, 45; BioTek Filter, Mirror and LED List Rev. 06/19/13 (original Neo; the Neo2 inherits the cubes), p. 10; Field reports; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 156.</td>
</tr>
</tbody>
</table><h3 id="features">FEATURES</h3><p><em>How each reader is built, and what the construction asks of the person using it.</em></p><table>
<thead>
<tr>
<th>Comparison topic</th>
<th>The finding</th>
<th>CLARIOstar Plus</th>
<th>Synergy Neo2</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Feature / Monochromator, dichroic / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus’s dichroic tunes with the monochromator, at every wavelength from 340 to 740 nm. The Neo2’s monochromator is ten times less sensitive than its own filters, in Agilent’s data sheet, and no mirror in the reader tunes.</strong></td>
<td><strong>Linear Variable Dichroic, 340–740 nm</strong> (340–760 nm with the red-shifted PMT). A dichroic mirror sends excitation light down to the plate and lets the emitted light back up to the detector. This one changes color along its length, and the reader slides it to match whatever wavelength the user sets: it moves with the wavelength, on every read, with nothing to buy or fit. Patented by BMG.</td>
<td><strong>The monochromator runs on its own light path and is ten times less sensitive than the filters</strong> in Agilent’s own data sheet (40 against 4 amol/well). The filter path uses fixed mirrors inside removable filter cubes, one set of optics per assay. No tunable dichroic (the mirror that splits excitation light from emission light) anywhere in the reader. BioTek’s manual says the same about TRF: <strong>“The filter-based fluorescence system is more sensitive for TRF and is the better choice.”</strong> In Agilent’s own Neo2 application note the monochromator settings keep about 23 nm between the edges of the excitation and emission bands; with the bands 8 nm apart at fluorescein’s peaks the detection limit is about 100 times worse (estimated from the note’s tables).</td>
<td>The CLARIOstar Plus wins. Its mirror tunes with the monochromator and the path stays close to its filters; the Neo2’s monochromator is ten times behind its own filters and nothing tunes. The Neo2 is two light paths in one case: a monochromator for flexibility and filters for sensitivity. Agilent’s own sheet puts ten-fold between them, and BioTek’s manual tells TRF users which to choose. So the assays that need sensitivity go to filter cubes, each cube carries its own fixed mirror, and a new assay means a new cube. On the CLARIOstar Plus the mirror is a strip whose color changes along its length, and the reader slides it to the wavelength the user sets. Every dye gets a matched mirror, including the next one the lab adopts, with nothing bought, fitted, stored or logged.</td>
<td>BMG CLARIOstar Plus brochure (2019) and specification page (Sept 2026); BioTek Filter, Mirror and LED List Rev. 06/19/13 (original Neo; the Neo2 inherits the cubes), p. 8; Agilent Neo2 data sheet 5994-3578EN (2026). BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 53; Agilent application note <a href="https://www.agilent.com/cs/library/applications/utility-of-variable-bandwidth-monochromators-5994-3360EN-agilent.pdf">5994-3360EN</a>.</td>
</tr>
<tr>
<td>Feature / Changing dye color / Manufacturer documentation</td>
<td><strong>On the CLARIOstar Plus a new dye is a name picked in software. On the Neo2 a new dye means a new filter cube, or the monochromator at a tenth of the sensitivity.</strong></td>
<td><strong>A new dye color is a new number in the software.</strong> The user types the excitation and emission wavelengths in 1 nm steps, or picks the dye by name in the Fluorophore Toolbox, and both LVF monochromators and the Linear Variable Dichroic move to match. No part to buy, no mirror to fit. Across 340–740 nm (340–760 nm with the red-shifted PMT) the dichroic is matched to the dye at every setting, and the bandwidth can be set anywhere from 8 to 100 nm: wide for more light from a dim dye, narrow to separate close colors. For filter reads, filters and their dichroics sit in slides the software identifies.</td>
<td><strong>A new dye color means a new filter cube</strong>, or a move to the monochromator, ten times less sensitive than the filters in Agilent’s own data sheet (40 against 4 amol/well). Custom filters carry a <strong>“typical lead time of 6 weeks,”</strong> in bold, in both the 2009 and 2013 BioTek catalogs. Every custom cube reads as <strong>ID 255</strong>, so the software can’t tell one from another: <strong>“It is the user’s responsibility to ensure that the correct custom filter cube is installed.”</strong></td>
<td>The CLARIOstar Plus wins. A new dye is a software choice; on the Neo2 it is a cube to order or a tenfold loss of sensitivity. Buying the cube is the simple part. Custom filters have carried a six-week lead time in BioTek’s catalogs, and every custom cube reports the same ID to the software, 255, so Gen5 can’t tell which one is fitted. The manual leaves that check to the user. On the CLARIOstar Plus the user picks the dye or types the wavelengths, and both monochromators and the mirror move to match. A four-dye assay is four settings in one protocol.</td>
<td>BMG CLARIOstar Plus brochure (2019) and specification page (Sept 2026); BioTek filter catalogs (2009, 2013); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 36, 39; Agilent Neo2 data sheet 5994-3578EN (2026).</td>
</tr>
<tr>
<td>Feature / Dynamic range, gain / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus sets the gain for each well as it reads, with nothing for the user to choose. On the Neo2 the standard range tops out at 99,999 counts, and the gain is set from the brightest well before the run.</strong></td>
<td><strong>Enhanced Dynamic Range (EDR):</strong> before each measurement, a test flash reads the well and the reader picks one of several factory-calibrated gains, inside the delay the read already has. The user never sets a gain, and no time is added. <strong>“8 decades in a single measurement,”</strong> in fluorescence and luminescence, through filters or the monochromator. Works in kinetics, with injectors and with a stacker.</td>
<td>“Auto-ranging” runs a gain check on every well, which <strong>adds minutes per plate</strong>; ceiling <strong>10 million counts.</strong> BioTek support recommends manual gain <strong>“for kinetic tests, rapid reads or for tests that require high sensitivity.”</strong> For flash luminescence, BioTek’s tips say extended range is <strong>“simply not possible.”</strong> The 2026 Neo2 protocol sets <strong>“Gain to 100”</strong> by hand for its kinetic read. BioTek’s own error table puts the ceiling of the standard range at 99,999: <strong>“Detector saturated (too much light). Relative Fluorescing Units (RFU) reached (99999).”</strong> Every fluorescence qualification protocol in the manual runs <strong>“Dynamic Range: Standard”</strong> with the gain scaled to the brightest well. BioTek’s 2007 Gen5 guide says what the extended range is for: to <strong>“reduce the risk of over-ranging in kinetic mode (when the signal grows over time).”</strong> A kit maker’s validated 2025 recipes for the Neo2 still run <strong>“Standard (0 to 99,999)”</strong> and add: <strong>“we recommend readjusting the gain if overflow wells are observed.”</strong></td>
<td>The CLARIOstar Plus wins. It sets the gain per well inside the read; the Neo2’s range stops at 99,999 with the gain taken from the brightest well. The gain on a Neo2 is scaled to the brightest well as the plate stands at the start. A kinetic that grows past that well overflows, and BioTek’s own guide says the extended range exists to reduce that risk. Extended range has limits of its own: BioTek support recommends manual gain for kinetics and rapid reads, and BioTek’s tips call extended range in flash luminescence “simply not possible.” So someone picks a gain, by hand in a 2026 published protocol, and the plate is read again when wells overflow. On the CLARIOstar Plus a test flash reads each well and the reader picks a factory-calibrated gain for it inside the pause the read already takes. Bright and dim wells land on one scale at every timepoint of a kinetic, and one run compares with the next because nobody chose a gain.</td>
<td>BMG CLARIOstar Plus brochure; Neo2 tech support and BioTek luminescence tips PDF, as quoted in a field report; Field reports (2021); STAR Protocols (2026), Neo2 mitochondrial-respiration protocol, Emory University; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 89, 161; BioTek Gen5 User’s Guide Rev C (2007), p. 165; BellBrook Labs Transcreener validation notes for Agilent BioTek readers (2025).</td>
</tr>
<tr>
<td>Feature / Multicolor luminescence, BRET / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus has the only kind of monochromator in this series that works for luminescence assays, so BRET needs no filters. The Neo2 can read BRET in one pass, and BioTek advises its users not to; the alternatives are a longer read or two passes.</strong></td>
<td><strong>BRET and dual-color luminescence without filters</strong>, read through the LVF monochromator at bandwidths up to 100 nm, with the wavelength set in 1 nm steps across 320–740 nm. A new luciferase pair is a software setting. Custom luminescence filters are also accepted. Promega dual-luciferase certified.</td>
<td><strong>Reading donor and acceptor at once puts them on two different kinds of detector</strong>, one extended into the red and one lower-noise. A field report: <strong>“the red-PMT performs poorly”</strong> for dual-emission BRET. <strong>No simultaneous BRET from the bottom</strong> (field note on NanoBRET, 2018: “Can’t do it from the bottom”). The two-color cube is special order: <strong>“please contact BioTek.”</strong> Promega’s NanoBRET instrument lists (2016, 2025) name no BioTek or Agilent reader. Scope: BioTek’s 2013 app note did read two luciferase colors at once on the original Neo, top only. <strong>One-pass BRET is fast and poor on the Neo2:</strong> one color lands on the red-extended tube, which is noisy and insensitive, and BioTek advises its users against that read (field experience). The two ways around it each give something up. A longer read gives up the speed. Reading each color in turn on the low-noise tube takes <strong>two passes</strong> and leaves the second detector unused.</td>
<td>The CLARIOstar Plus wins for BRET that has to be good. Colors are set by wavelength on the low-noise detector; BioTek advises Neo2 users against the one-pass read its second detector exists for. The second detector is the reason to buy a Neo2 for ratio assays, and BRET is where it helps least. One pass puts a color on the red-extended tube, which is noisy and insensitive, and BioTek advises its users against that read. Reading longer recovers some of the signal and gives up the speed. Two passes on the low-noise tube give the better data, and then the second detector was bought for nothing. Cell assays are usually read from below, and the Neo2 reads luminescence only from the top. The two-color cube is a special order. A lab buying for BRET does better with a reader built to read it well. Luciferase light is dim and its peak is 60 to 100 nm wide. A grating monochromator passes 12 to 25 nm on most builds in this series and 50 nm at the most, so it can trace a luminescence spectrum and loses too much light to run the assay. At 100 nm the CLARIOstar Plus’s monochromator takes in most of a luciferase peak, which is why a BRET pair or a multi-color luciferase assay is set up on it by wavelength, with no filter pair to buy for each new luciferase.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 39; Field report; Field notes (2018); Promega <a href="https://www.promega.com/-/media/files/resources/protocols/technical-manuals/101/nanobret-target-engagement-intracellular-hdac-assay-protocol.pdf">TM483</a> (2016), <a href="https://www.promega.com/-/media/files/resources/protocols/technical-manuals/500/nanobret-target-engagement-intracellular-kinase-assay-adherent-format-protocol.pdf?la=en">TM598</a> (2025); Thermo/Pierce–BioTek AN101613 (2013); Field experience.</td>
</tr>
<tr>
<td>Feature / Light path / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus routes light through free air, with no light guides. The Neo2’s monochromator reads through light guides and is ten times less sensitive than its filters, by Agilent’s data sheet.</strong></td>
<td><strong>No light guides.</strong> The linear variable dichroic blocks the excitation light and routes the emission to the detector through free air (field experience).</td>
<td>The monochromator path reads through <strong>light guides</strong> (field experience). Agilent’s own data sheet puts the monochromator ten times behind the filters (40 against 4 amol per well), and BioTek’s manual calls the filters <strong>“the better choice”</strong> for TRF.</td>
<td>The CLARIOstar Plus sends light through free air. The Neo2’s monochromator path runs through light guides, the path Agilent rates ten times behind its filters. The flexible path is the lossy one: through light guides, and ten times behind the filters on Agilent’s own sheet. Every fiber and half-silvered mirror in a light path takes a share of the light. A free-air path with a mirror matched to the dye is why this monochromator stays close to its own filters.</td>
<td>BMG CLARIOstar Plus brochure; field experience; Field experience; Agilent Neo2 data sheet 5994-3578EN (2026); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016).</td>
</tr>
<tr>
<td>Feature / Incubation, position / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus heats the plate at the position where it reads it. The Neo2 heats at the read position, to 65 °C.</strong></td>
<td>Heated at the read position, <strong>ambient +3 °C to 45 °C, or to 65 °C</strong> with the option, so the plate is read at the temperature it was held at. BMG’s measured plate gradient at 37 °C: <strong>0.38 °C across an INHECO plate</strong> after three hours. BMG publishes ±0.5 °C accuracy and uniformity at that setpoint.</td>
<td>Four-zone heating <strong>at the read position</strong>, ambient +4 to <strong>65 °C.</strong> In Alpha mode: <strong>ambient +3 to 30 °C.</strong></td>
<td>Both heat the plate where they read it, which keeps a frequently read plate at temperature. Heating at the read position is a point in the Neo2’s favor: a plate read often stays at temperature. On the CLARIOstar Plus a kinetic read every 20 seconds is at the set temperature for the whole run, because the plate never leaves the heated position. Shaking between reads happens there too.</td>
<td>BMG specification page; BMG evaluation data (2015); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 2.</td>
</tr>
<tr>
<td>Feature / Crosstalk apertures / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus applies a crosstalk aperture automatically. The Neo2 has no crosstalk aperture over the well; “high sensitivity” and “low cross talk” are separate cubes for the same assay.</strong></td>
<td>Crosstalk figure: <strong>not published</strong> in the brochure or on the spec page. A crosstalk aperture is applied automatically (field experience).</td>
<td><strong>No crosstalk aperture between the plate and the optics</strong> (the mask that stops light from neighboring wells). The aperture sits <strong>inside the cube, after the collecting lens</strong>, where light from the neighbors has already been gathered (inferred). Crosstalk is bought as cube variants, <strong>“high sensitivity” and “low cross talk”</strong> versions of the same assay. Field experience judges it insufficient for 1536 and sub-10 µL 384. An AstraZeneca SLAS poster, as cited in a field report, showed low-signal error bars <strong>“significantly higher on the Neo2.”</strong> The “low cross talk” cube gives up much of the signal. <strong>Three BRET assays (BRET1, BRET2, NanoBRET) can mean six cubes</strong>, one of each kind per assay. BioTek’s own luminescence crosstalk spec: <strong>“&lt; 0.1% in 96-well plate; &lt; 0.25% in low-volume 384-well plate,”</strong> and none for 1536.</td>
<td>The CLARIOstar Plus applies an aperture automatically. On the Neo2, low crosstalk is a different cube from high sensitivity, so the user picks one. On the Neo2 the choice between sensitivity and clean neighbors is made by swapping cubes. Three BRET assays can mean six cubes, and the low-crosstalk version gives up much of the signal. Field experience judges the result insufficient for 1536-well and small-volume 384-well plates, and BioTek prints no luminescence crosstalk figure for 1536.</td>
<td>BMG CLARIOstar Plus brochure; Field experience; Field report; Field report citing an AstraZeneca SLAS poster; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 156.</td>
</tr>
<tr>
<td>Feature / Top / bottom switching / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus autofocuses to 0.1 mm, top and bottom, up to 1536 wells. A Neo2 cube that reads from the top doesn’t read from the bottom.</strong></td>
<td>Top or bottom reading is picked in software. <strong>Autofocus to 0.1 mm</strong>, top and bottom, up to 1536 wells: the reader finds the best read height for each plate. Bottom reading is a module.</td>
<td>Switching is done by hand. <strong>The cube that reads from the top does not read from the bottom:</strong> separate parts, bought twice. The reader holds <strong>one bottom cube at a time.</strong> <strong>Fixed bottom focus.</strong> <strong>Luminescence reads from the top only</strong>, in BioTek’s words <strong>“from the top of 6- to 384-well plates,”</strong> so no BRET, GeneBLAzer or any other two-color read from the bottom, where most cell assays want to be read.</td>
<td>The CLARIOstar Plus wins. The same optics read from above and below with autofocus; a Neo2 needs a second set of cubes for the bottom and can’t focus there. Trying an assay from below on a Neo2 starts with a purchase. The bottom takes its own cubes, one at a time, at a fixed focus, so a lab that owns the top GFP cube buys a second to read the same dye through the plate bottom. Luminescence can’t be read from below at all, which rules out BRET and every other two-color luminescence assay in the position most cell assays are read from.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 156; Field reports; Field experience.</td>
</tr>
<tr>
<td>Feature / Simultaneous dual emission / Manufacturer documentation</td>
<td><strong>The Neo2 reads two colors at once from the top only, on two unlike detectors, and for BRET the one-pass read is the poor one.</strong></td>
<td><strong>Not offered.</strong> One PMT reads at a time, so the two colors of a ratio assay are read one after the other.</td>
<td><strong>Top only, and only on Dual Filter Top builds.</strong> The stock cube uses one detector: <strong>“For dual simultaneous-measurement filter cubes (e.g., FP, TR-FRET), please contact BioTek.”</strong> The two colors go to two different kinds of detector. <strong>No simultaneous dual emission from the bottom:</strong> BioTek’s own catalog marks the second color of GeneBLAzer, a two-color cell assay, <strong>“n/a (Bottom).”</strong> From the bottom there is <strong>one detector</strong> (BioTek’s error-code table lists a single <strong>“Bottom filter optics PMT”</strong>), so bottom FP and TR-FRET are read one plane or color at a time, and the manual gives them <strong>no specification.</strong> For BRET the one-pass read puts a color on the noisy red-extended tube, and BioTek advises its users against it; that leaves a longer read or two passes on the low-noise tube (field experience).</td>
<td>Agilent wins, from the top, on the right build. Simultaneous dual emission is on the Neo2’s feature list with three limits attached. It needs a Dual Filter Top build, chosen at purchase. The two colors land on different kinds of detector, which is poor for BRET and for far-red FP. And it doesn’t exist from the bottom: BioTek’s own catalog marks the second color of a two-color cell assay “n/a (Bottom).”</td>
<td>BMG specification page; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 39; Agilent Synergy Neo2 configuration table, 19 part numbers (edition unidentified); BioTek Filter, Mirror and LED List Rev. 06/19/13 (original Neo; the Neo2 inherits the cubes), Appendix I; BioTek distributor, 2013; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 156, 161; Field experience.</td>
</tr>
<tr>
<td>Feature / Optics identification / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus identifies its filter slides, and its monochromators need nothing fitted. Every custom Neo2 cube reports the same ID, so the software can’t confirm the right one is in.</strong></td>
<td>Filters and their dichroics load in slides <strong>the software identifies.</strong> The monochromators and the dichroic need nothing fitted.</td>
<td>Standard cubes are identified, and Gen5 prompts for a cube change at runtime. <strong>Every custom cube reports the same ID, 255</strong>: <strong>“It is the user’s responsibility to ensure that the correct custom filter cube is installed.”</strong></td>
<td>The software can tell standard cubes apart. Custom cubes all answer with the same ID, so the check falls to the user.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 36–39.</td>
</tr>
<tr>
<td>Feature / Temperature, Alpha / Manufacturer documentation</td>
<td><strong>In a 25 °C lab the Neo2 can hold an Alpha plate only between 28 and 30 °C.</strong></td>
<td><strong>No cooling.</strong> The CLARIOstar Plus heats only, from ambient +3 °C, so its chamber also sits above the room, with no below-room option. It heats, shakes and reads the plate in one place (BMG measured <strong>0.38 °C</strong> across a plate at 37 °C). Alpha and luminescence are reported raw, with no software temperature correction. BMG’s cooled reader for Alpha is the PHERAstar FSX with its AAS option.</td>
<td>Alpha mode: <strong>“3°C over ambient to 30°C,”</strong> and the room must be <strong>“less than 30°C.”</strong> No cooling. <strong>In a 25 °C lab the reader can only hold Alpha plates between 28 and 30 °C; at 27 °C there is no window at all</strong> (calculated).</td>
<td>Alpha signal changes with temperature, so a reader should hold the plate where the assay was developed. The Neo2 can’t cool, and in Alpha mode it works only from 3 °C above the room up to 30 °C. In a warm lab there is no window at all.</td>
<td>BMG specification page; BMG evaluation data (2015); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 2, 54; PerkinElmer AlphaScreen Practical Guide.</td>
</tr>
<tr>
<td>Feature / Luminescence path / Manufacturer documentation</td>
<td><strong>The Neo2 has no luminescence optic of its own: light passes through an empty position in a fluorescence cube, with no aperture over the well.</strong></td>
<td>Luminescence reads through filters (240–740 nm) or the LVF monochromator (320–740 nm). The monochromator can take spectral scans of luminophores, showing the full emission curve of a luciferase or other light-emitting reagent.</td>
<td><strong>“Luminescence is measured through an empty filter position in the filter cube.”</strong> There is no luminescence optic of its own, so even a luminescence-only lab needs a cube in the slot: the single-detector top cube is <strong>“REQUIRED for top measurements.”</strong> <strong>No aperture between the plate and the optics</strong> (the mask that blocks light from neighboring wells); crosstalk control means swapping to a different cube.</td>
<td>Even a luminescence-only lab needs a cube in the Neo2’s slot. With no mask between the plate and the optics, light from a bright well reaches its neighbor’s reading, and the Neo2’s remedy is a different cube.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 2; BioTek Filter, Mirror and LED List Rev. 06/19/13 (original Neo; the Neo2 inherits the cubes), pp. 10–11; Field reports; Field experience.</td>
</tr>
<tr>
<td>Feature / Upgrade path / Manufacturer documentation</td>
<td><strong>Most CLARIOstar Plus options can be added after purchase. A Neo2’s single-color or two-color top is fixed at purchase, and the laser comes only with the two-color top.</strong></td>
<td>Alpha, Ultra HTRF/TRF, LVis, stacker and barcode can be bought with the reader <strong>or added later</strong>, one grade each. Bottom reading and luminescence are modules.</td>
<td>Whether the top reads one emission color at a time or two (<strong>Single or Dual Filter Top</strong>) is <strong>fixed at purchase;</strong> no part number has both. The TRF laser comes only with the dual top, so a Single Filter Top reader never gets it. The manual still sells it as <strong>“upgrade later.”</strong></td>
<td>The order form decides: a single-color top never gets the laser or two-color reads, whatever the manual says about upgrading later.</td>
<td>BMG CLARIOstar Plus brochure and specification page; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 32; Agilent Synergy Neo2 configuration table, 19 part numbers (edition unidentified).</td>
</tr>
<tr>
<td>Feature / Monochromator, stray light / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus’s monochromators have no grating and no slit. BioTek’s manual calls the Neo2’s filters “the better choice” over its monochromator for TRF.</strong></td>
<td><strong>No grating, no slit.</strong> Each monochromator is two linear variable filter slides (filters whose color changes along their length); wavelength and bandwidth are set by sliding them past each other. At any bandwidth, light outside the band has to get past two overlapping filters, each blocking its own side. Widening the band moves the filter edges apart; no slit opens.</td>
<td>Grating monochromator. Blocking figure: Not confirmed. BioTek’s own manual rates the filter path above it for TRF: <strong>“the better choice.”</strong></td>
<td>BioTek’s own manual sends TRF to the filters.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 53.</td>
</tr>
<tr>
<td>Feature / Runtime calibration</td>
<td><strong>The CLARIOstar Plus corrects every lamp flash against a reference channel, with no recalibration mid-run.</strong></td>
<td>A reference channel measures <strong>every flash</strong> of the lamp and corrects each reading for flash-to-flash variation and warm-up drift, so nothing is recalibrated in the middle of a run (field experience).</td>
<td>Not confirmed.</td>
<td></td>
<td>Field experience.</td>
</tr>
<tr>
<td>Feature / Touchscreen, embedded PC</td>
<td><strong>The Neo2 runs from a PC, and a USB key authorizes each PC.</strong></td>
<td>No embedded computer. Runs from a PC.</td>
<td>No embedded computer. Runs from a PC with Gen5, and <strong>a USB key authorizes each PC.</strong></td>
<td>Each PC that runs the reader needs its own USB key.</td>
<td>BMG specification page; Neo2 manual; Presentation.</td>
</tr>
<tr>
<td>Feature / Humidity, lids</td>
<td><strong>The Neo2 has no humidity control.</strong></td>
<td><strong>Not offered.</strong> Evaporation is managed with plate sealers and gas-permeable membranes, and BMG publishes guidance on which to use. With gas control fitted, a fan senses when humidity inside gets too high and vents the interior automatically, which matters in long assays as plates evaporate (field experience).</td>
<td><strong>Not offered</strong> in any Neo2 document reviewed.</td>
<td>Nothing in the reader slows evaporation, so a long warm run depends on a lid or a seal.</td>
<td>BMG CLARIOstar Plus brochure and specification page; Field experience; Neo2 manual (sections read).</td>
</tr>
<tr>
<td>Feature / Imaging, footprint</td>
<td><strong>The Neo2 has no imaging.</strong></td>
<td>Imaging: <strong>not offered.</strong> Footprint 45 × 51 × 40 cm; weight <strong>32 kg.</strong></td>
<td><strong>Not offered.</strong></td>
<td>No camera.</td>
<td>BMG specification page; Neo2 manual; Agilent configuration table.</td>
</tr>
<tr>
<td>Feature / Detector cooling, room tracking</td>
<td><strong>The Neo2 has no cooling for its chamber or its detectors.</strong></td>
<td><strong>No cooling</strong>; the reader heats only, from 3 °C above the room. A reference channel corrects every flash for lamp drift.</td>
<td><strong>No cooling</strong> of the chamber or the detectors. In Alpha mode the chamber works only from 3 °C above the room up to 30 °C. No detector drift figure is published.</td>
<td>Nothing is cooled, and no drift figure is published.</td>
<td>BMG specification page; field experience; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016).</td>
</tr>
</tbody>
</table><h3 id="capabilities">CAPABILITIES</h3><p><em>What each reader can run, and under what conditions.</em></p><table>
<thead>
<tr>
<th>Comparison topic</th>
<th>The finding</th>
<th>CLARIOstar Plus</th>
<th>Synergy Neo2</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Capability / Flash luminescence / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus injects at the measurement position, through clear tubing. The Neo2 injects from an external module, to 384 wells only, and reads luminescence through an empty filter position.</strong></td>
<td>Up to two injectors, <strong>3–500 µL per well at up to 420 µL/s.</strong> <strong>Injection is at the measurement position</strong>, so a flash signal is read where it is triggered. The user fits the injection needle made for that position, a no-cost part. Tubing is internal, <strong>clear and user-replaceable.</strong> After a back-flush to the bottle, the dead volume left in the line is <strong>&lt;30 µL</strong>.</td>
<td>Injectors to 384 only, one well at a time, from an <strong>external</strong> module. BioTek’s own tips: extended range with flash assays is <strong>“simply not possible.”</strong> Luminescence runs through the cube’s <strong>“empty filter position”</strong> (a gap in a fluorescence cube), with no crosstalk aperture between plate and optics. Injection is away from the read position (field experience).</td>
<td>The CLARIOstar Plus wins. It injects where it measures; the Neo2 injects from an outside module, away from the read position, in plates up to 384 wells. Flash assays stop at 384 wells, inject away from the read position and can’t use extended range. On the CLARIOstar Plus a flash is read where it starts. The tubing is clear, so a bubble is seen before it reaches a well, and the reagent left in the line is pumped back to the bottle.</td>
<td>BMG CLARIOstar Plus specification page; BioTek luminescence tips PDF as quoted in a field report; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 2, 45; Field reports; Field experience.</td>
</tr>
<tr>
<td>Capability / HTRF, TR-FRET / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus is certified for HTRF in black and in white plates. Without the laser, Agilent’s own chart puts the Neo2’s TR-FRET at Z′ 0.505, and the laser ships on 7 of 19 part numbers.</strong></td>
<td>Ultra HTRF/TRF module. <strong>Certified for HTRF in black and in white plates.</strong> BMG’s brochure: <strong>“The ability to measure HTRF in black plates is only prerogative of the most sensitive readers.”</strong> Delta F &gt;880% on the Cisbio control kit (384sv, 20 µL). Xenon flash lamp; the two emission colors are read one after the other.</td>
<td>The laser is on <strong>7 of 19 part numbers</strong>, all Dual Filter Top builds, which read two emission colors at once. <strong>Single Filter Top builds never get the laser</strong> and read donor and acceptor one after the other. The cube for reading both colors at once is special order: <strong>“please contact BioTek.”</strong> The 665 nm and 620 nm signals land on <strong>two different kinds of detector</strong>, one extended into the red and one lower-noise, so the ratio compares readings from mismatched tubes. HTRF certified <strong>white plates only.</strong> A side-by-side test found the Neo2 laser’s assay window comparable to a dedicated HTRF reader, until the plate was read as fast as possible; then <strong>Z′ dropped significantly</strong>, so screening takes longer to reach the same data quality (field test). Agilent’s 2025 brochure shows the same TRF ratio assay at <strong>“Z-PRIME = 0.505”</strong> on the xenon lamp and <strong>“Z-PRIME = 0.929”</strong> on the laser. Agilent’s 2023 HTRF note: precision levels off at 10 laser flashes (zero-standard CV 2.8% at 10 and at 20), and <strong>“Read time was ~2m 42s for 384-wells with 10 flashes per well.”</strong></td>
<td>Agilent wins on speed with the laser; the CLARIOstar Plus wins on plate color. The Neo2’s TR-FRET reputation belongs to the laser build. On Agilent’s own chart the lamp scores Z′ 0.505 where the laser scores 0.929, and a Single Filter Top reader can never be given the laser. With it, the two colors still land on two unlike detectors, the kit maker certifies white plates only, and Agilent times a 384-well plate at 2 minutes 42 seconds at the ten flashes where its own precision levels off.</td>
<td>BMG CLARIOstar Plus brochure; Agilent Synergy Neo2 configuration table, 19 part numbers (edition unidentified); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 39; Field correspondence (2012); Field report; Field experience; Agilent brochure 5994-2418 (2025), pp. 4, 11; Agilent application note 5994-3402EN (2023), Table 3.</td>
</tr>
<tr>
<td>Capability / Alpha, optics / Manufacturer documentation</td>
<td><strong>By field analysis, the Neo2 moves a filter cube twice for every Alpha well: 768 moves for a 384-well plate.</strong></td>
<td>Alpha is excited by a <strong>680 nm laser module: &lt;5 pM / &lt;100 amol P-Tyr-100 (384sv, 20 µL).</strong> It can be bought with the reader or added later.</td>
<td><strong>The optic moves twice per well: 768 moves per 384-well plate.</strong> The detector Alpha needs is not in line with the laser path, so for each well the Neo2 fires the laser, <strong>moves a quarter-pound cube</strong>, reads, and moves it back. <strong>The move sets the Alpha read speed</strong>, shakes the reader during detection, and wears the mechanism. BioTek ran Alpha this way in 2010, before the laser: <strong>“Filter Switching per Well: Enabled.”</strong> Alpha takes both cube slots. <strong>No AlphaPLEX</strong> (one Alpha color only). 1536-well Alpha takes a different excitation cube. Agilent’s data sheet: <strong>30 s per 96-well plate, 1 min 50 s per 384, 7 min 20 s per 1536</strong>, about 0.29 s per well at every density. The Alpha detector is the luminescence detector: <strong>“functionally and optically identical.”</strong></td>
<td>The CLARIOstar Plus reads Alpha with a laser. By field analysis the Neo2 moves a filter cube twice for every well. The detector Alpha needs is not in line with the Neo2’s laser path. For each well the reader fires the laser, moves the cube, reads, and moves it back, so the mechanism’s travel sets the read time and parts are in motion around every measurement. BioTek ran Alpha the same way on its 2010 lamp-based reader, with “Filter Switching per Well: Enabled.” Alpha also takes both cube slots, and the Neo2 reads one Alpha color, so AlphaPlex is out.</td>
<td>BMG CLARIOstar Plus brochure; Field analysis and cube schematic (2021); Field report and presentation; BioTek AN031810 (Synergy H4, 2010); BioTek Filter, Mirror and LED List Rev. 06/19/13 (original Neo; the Neo2 inherits the cubes), p. 10; Field experience; Agilent Neo2 data sheet 5994-3578EN (2026); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 106.</td>
</tr>
<tr>
<td>Capability / FP / Manufacturer documentation</td>
<td><strong>Reading both FP planes at once on the Neo2 takes a special-order cube that can’t serve any other assay.</strong></td>
<td>Standard, with instant polarizer switching. FP-UV option to 240 nm.</td>
<td>The cube for reading both FP planes at once is special order: <strong>“please contact BioTek.”</strong> FP needs a full-size mirror, and a cube fits <strong>“two half-size mirrors or one full-size mirror,”</strong> so <strong>an FP cube can’t double as a two-color or Alpha cube.</strong> Dual FP also needs cube #4, <strong>“REQUIRED to use cubes 61 to 70.”</strong> Red FP puts the two planes on two different kinds of detector; a field report calls the lower-noise one <strong>“a disadvantage”</strong> there, and it <strong>“isn’t responsive above 700nm.”</strong></td>
<td>Reading both FP planes at once starts with a special order, and that cube then serves FP and nothing else, in one of two slots.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 39; BioTek Filter, Mirror and LED List Rev. 06/19/13 (original Neo; the Neo2 inherits the cubes), pp. 8, 11; Field report; Field correspondence (2012); Field experience.</td>
</tr>
<tr>
<td>Capability / Far-red dyes</td>
<td><strong>One of the Neo2’s two top detectors doesn’t respond above 700 nm.</strong></td>
<td>With the red-shifted PMT option: LVF monochromator to <strong>840 nm</strong>, filters to 900 nm, and the tunable dichroic follows the wavelength to 760 nm.</td>
<td>One of the two top detectors, the lower-noise one, <strong>“isn’t responsive above 700nm”</strong> (2012), and the bottom filter detector is the same type. An applications specialist, 2013: <strong>“huge problems for FP and TR-FRET applications in the far-red range.”</strong></td>
<td>Far-red FP and TR-FRET put one channel on each of the Neo2’s top detectors, and one of them doesn’t respond in the far red. An applications specialist reported in 2013 “huge problems for FP and TR-FRET applications in the far-red range.”</td>
<td>BMG CLARIOstar Plus brochure; Field correspondence (2012, 2013); BioTek distributor, 2013.</td>
</tr>
<tr>
<td>Capability / Spectral scanning / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus scans fluorescence, luminescence and TRF spectra through its monochromators and takes absorbance spectra in one flash. An absorbance spectrum on the Neo2 takes about a minute a well (estimated).</strong></td>
<td>Absorbance: the full spectrum from every flash. Fluorescence, luminescence and TRF spectra through the LVF monochromators, in 1 nm steps, at any bandwidth.</td>
<td>Absorbance, FI and luminescence spectra, all on the monochromator, the path BioTek’s manual steers TRF away from. Absorbance spectrum: <strong>~60 s per well</strong> (estimate).</td>
<td>A spectrum of a full 96-well plate is about an hour and a half (estimated), on the path BioTek rates lower.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 2, 53; Field reports.</td>
</tr>
<tr>
<td>Capability / Micro-volume nucleic acid</td>
<td><strong>The CLARIOstar Plus reads 16 two-microliter samples with a full spectrum for each. The Neo2 reads micro-volume samples on Take3 plates.</strong></td>
<td><strong>LVis plate: 16 spots, 2 µL</strong>, full 220–1000 nm spectrum per spot, plus a cuvette port.</td>
<td>Take3 and Take3 Trio plates.</td>
<td>Micro-volume DNA and RNA reads are covered, on BioTek’s own plates.</td>
<td>BMG specification page; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 2.</td>
</tr>
<tr>
<td>Capability / Decay curves</td>
<td><strong>The Neo2 has no decay-curve tool, so the best TRF delay is found by trial.</strong></td>
<td>Not confirmed for the CLARIOstar; BMG applications can confirm.</td>
<td><strong>No.</strong> In Alpha, a cube move sets the timing. No decay-curve tool, so the best integration delay for terbium against europium, or laser against flash lamp, is found by trial. Field tests on a reader that has one found the best start differs: <strong>50 µs</strong> for Tb–D2 on a laser, <strong>80 µs</strong> on a flash lamp.</td>
<td>Finding the right TRF delay for a new fluorophore is trial and error, plate by plate.</td>
<td>BMG CLARIOstar Plus brochure; Field report; Field narrative (2021); Field experience.</td>
</tr>
</tbody>
</table><h3 id="downsides">DOWNSIDES</h3><p><em>Parts to handle, licenses, service terms and what owners report.</em></p><table>
<thead>
<tr>
<th>Comparison topic</th>
<th>The finding</th>
<th>CLARIOstar Plus</th>
<th>Synergy Neo2</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Downside / Optics handling / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus’s monochromator path needs no parts, and its filters load in slides the software identifies. The Neo2 has two cube slots on top, one assay’s optics can fill both, and the software stops a run to ask for a cube.</strong></td>
<td>Filters and their dichroics load in slides the software identifies, so the software knows what is fitted. The LVF monochromators (320–740 nm) and the Linear Variable Dichroic (340–740 nm) need nothing fitted at all.</td>
<td><strong>Not enough room for the optics, and the software is written around it.</strong> BioTek’s manual: <strong>“Gen5 also uses the filter cube information to prompt for filter cube installation at runtime, if necessary.”</strong> The cube doors stay shut during a read <strong>“(unless Gen5 prompts you to install a particular filter cube).”</strong> <strong>A run that needs a different cube stops and waits for a person.</strong> The Neo2 has two cube slots on top, and <strong>every filter read uses two cubes</strong>, so one assay’s optics fill the reader. BioTek’s own tables pair every cube and mark one <strong>“REQUIRED for top measurements.”</strong> Alpha, TR-FRET and dual FP each take both slots, so <strong>changing assay means taking cubes out and putting others in.</strong> Top and bottom reads need different cubes: <strong>“Users may need to purchase two GFP modules.”</strong> One bottom cube fits at a time. Cubes come in top and bottom halves that <strong>must match</strong> for TR-FRET. TR-FRET and BRET can’t sit in the reader together, so <strong>switching between them is a manual cube change</strong>, which is hard to automate. A 2026 published protocol written for the Neo2 makes it step one: <strong>“Install filter cube,”</strong> then type the cube’s name into Gen5’s optics library so the protocol can select it. Software setup is timed at <strong>30 min</strong>. A university core facility bills FP, TRF and Alpha reads on its Neo2 at a higher per-minute rate, <strong>“because they need special operations such as changing filters”</strong> (translated).</td>
<td>The CLARIOstar Plus wins. Its monochromator needs no parts and its filters stay loaded; a Neo2 has two cube slots, and one assay can fill both. There is not enough room in the Neo2 for the optics a lab uses in a week. Alpha, TR-FRET and two-channel FP each take both top slots, so going from one to another means opening the reader, taking cubes out and putting others in. BioTek wrote the software around it: Gen5 prompts for a cube at runtime, and a run that needs a different one stops and waits for a person. On a stacker or a robot, that wait lasts until someone notices.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Filter, Mirror and LED List Rev. 06/19/13 (original Neo; the Neo2 inherits the cubes), pp. 10–11; Field reports; Field experience; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 38–39; STAR Protocols (2026), Neo2 mitochondrial-respiration protocol, Emory University; university core-facility rate page.</td>
</tr>
<tr>
<td>Downside / Quote vs. spec sheet / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus comes in one performance grade. The Neo2 comes as 19 part numbers, and the part number decides which optics are inside.</strong></td>
<td>One specification sheet, and it describes what is quoted: each detection mode is a module, and each module comes at one performance grade.</td>
<td><strong>19 part numbers, and the part number decides which optics are inside.</strong> Six have no monochromator for fluorescence or luminescence, so <strong>every such read on them needs two cubes in the slots.</strong> One (N2MON) has no filter optics at all. <strong>The TRF laser never appears with Single Filter Top.</strong></td>
<td>Two Neo2s on two quotes can be different instruments. Six of the 19 have no monochromator for fluorescence or luminescence, one has no filter optics, and the laser comes on seven. The choice between a single-color and a two-color top is made at purchase. The CLARIOstar Plus specification sheet describes the reader on the quote.</td>
<td>BMG CLARIOstar Plus brochure and specification page; Agilent Synergy Neo2 configuration table, 19 part numbers (edition unidentified); BioTek Filter, Mirror and LED List Rev. 06/19/13 (original Neo; the Neo2 inherits the cubes), pp. 10–11.</td>
</tr>
<tr>
<td>Downside / Software licensing</td>
<td><strong>BMG’s software has no license and installs on any number of PCs. Gen5 is licensed for five installations, and a USB key authorizes each PC that runs the reader.</strong></td>
<td><strong>License-free:</strong> the control and analysis software installs on any number of PCs, so every analyst can have a copy. <strong>21 CFR Part 11 compliance is available</strong> with no per-seat or per-run fee. Multi-user control software for shared labs.</td>
<td>Gen5: <strong>five installations, and a USB dongle authorizes each PC</strong> that runs the instrument. A field note: “It isn’t clear what happens if the USB key is lost.” Additional licenses and 21 CFR Part 11 are <strong>options.</strong> Gen5 itself draws user complaints: plate-map limits at Regeneron (2018), and an H1 user who lost data through its report handling (2021).</td>
<td>The CLARIOstar Plus wins. No license and no key; each PC that runs a Neo2 needs a USB key. Gen5 authorizes each PC that runs the Neo2 with a USB key. With BMG’s software every analyst can have a copy at a desk, a replacement PC is an install, and nobody counts seats.</td>
<td>BMG specification page; Field reports; Field report; BioTek Gen5 registration FAQ (2010); SelectScience reader reviews, captured October 2026.</td>
</tr>
<tr>
<td>Downside / Two-pass reads</td>
<td><strong>The Neo2 reads a reference-wavelength ELISA and any bottom ratio in two passes, and BRET too when the data has to be good.</strong></td>
<td>Two-color ratios are read one after the other (one detector at a time). Absorbance takes its reference wavelength from the same flash, and the gain is set per well inside the read.</td>
<td><strong>BRET read well takes two passes:</strong> the one-pass read puts a color on the noisy red-extended tube, so each color is read in turn on the low-noise tube (field experience). An ELISA with a reference wavelength is <strong>read twice.</strong> From below there is one detector, so a two-color ratio is two reads. Extended range adds a gain check on every well and minutes to a plate.</td>
<td>The Neo2’s second detector doesn’t spare it a second pass for a reference wavelength, a bottom ratio or BRET that has to be good. The second detector doesn’t help from below, for a reference wavelength, or for BRET that has to be good.</td>
<td>BMG CLARIOstar Plus brochure; Field experience; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016); BioTek Gen5 User’s Guide Rev C (2007).</td>
</tr>
<tr>
<td>Downside / Support lifetime</td>
<td><strong>BMG says no BMG reader has ever been phased out of service support. One account has support for a sibling BioTek reader ending about five and a half years after purchase.</strong></td>
<td>By BMG’s own account, <strong>no BMG reader has ever been phased out of service support.</strong></td>
<td>Agilent’s written policy: Not confirmed. One account has support for the sibling Synergy Mx ending ~5.5 years after purchase. Field experience: labs are replacing BioTek readers that BioTek stopped supporting. The public user record stops too: the newest SelectScience review of a Neo2 is from <strong>March 2020</strong>.</td>
<td>Ask Agilent in writing how long the Neo2 will be serviced after it leaves the catalog. One account of a sibling reader says about five and a half years from purchase.</td>
<td>BMG CLARIOstar Plus brochure and specification page; Field correspondence (2018, 2020); Memo on the Synergy Mx; Field experience; SelectScience reader reviews, captured October 2026.</td>
</tr>
<tr>
<td>Downside / Custom optics / Manufacturer documentation</td>
<td><strong>Every custom Neo2 cube reports the same ID, 255, so the software can’t tell which one is fitted.</strong></td>
<td>Custom filters accepted, including for luminescence. Lead time: Not confirmed.</td>
<td><strong>“It is the user’s responsibility to ensure that the correct custom filter cube is installed.”</strong> Every custom cube reads as ID 255, so Gen5 can’t tell them apart. Custom filters: <strong>“typical lead time of 6 weeks,”</strong> in bold, in both the 2009 and 2013 catalogs. Dual-emission cubes: <strong>“please contact BioTek.”</strong></td>
<td>A postdoc books a shared Neo2 for an FP screen, and yesterday’s TR-FRET cube is still in. Gen5 can’t tell one custom cube from another, so the plate reads through the wrong optics and nobody knows until the data look wrong. BioTek’s manual assigns that check to the user.</td>
<td>BMG CLARIOstar Plus brochure and specification page; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 36, 39, 44; BioTek filter catalogs (2009, 2013).</td>
</tr>
<tr>
<td>Downside / Field accounts</td>
<td><strong>Field experience finds almost no high-volume Alpha labs on the Neo2.</strong></td>
<td>SelectScience: <strong>4.7 of 5 from 126 reviews</strong>, with a Gold Seal of Quality. Its users score BMG’s after-sales service the same as the reader’s ease of use.</td>
<td><strong>Almost no high-volume Alpha labs,</strong> which field experience ties to the 768-move design. NanoBRET, field note 2018: <strong>“Can’t do it from the bottom.”</strong> Caution: in a 2013 top-read TR-FRET demo the original Neo held its own. SelectScience: <strong>no Neo2 review since March 2020.</strong> 36 of its 61 reviews were posted on two days in May 2016, the pattern of a vendor review campaign. A Moscow cancer center: start a read during the 4–5 minute warm-up and the software errors and has to be restarted (2018).</td>
<td>Labs that run Alpha all day are almost absent from the Neo2’s user base, by field experience. The newest public user review is from March 2020.</td>
<td>SelectScience CLARIOstar Plus page, captured October 2026; BMG LABTECH news, SelectScience Seals of Quality; Presentation; Field reports (2013, 2018, 2023); SelectScience reader reviews, captured October 2026.</td>
</tr>
<tr>
<td>Downside / Silent failures / Manufacturer documentation</td>
<td><strong>On the Neo2 a wrong custom cube and an unfinished warm-up both go unreported.</strong></td>
<td>Nothing of this kind was found in the documents reviewed.</td>
<td>A read through the wrong custom cube leaves no trace, because every custom cube reports ID 255. One 2018 user: the reader takes <strong>4–5 minutes to warm up, “but it is not reflected in the software.”</strong></td>
<td>Two things a Neo2 doesn’t report: the wrong custom cube, and a warm-up that hasn’t finished. The run completes and the numbers go into the file. Whoever reviews them later has no flag to look for.</td>
<td>BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016); user review (2018).</td>
</tr>
<tr>
<td>Downside / Moves per read / Manufacturer documentation</td>
<td><strong>The Neo2 moves a filter cube twice for every Alpha well: 768 moves per 384-well plate.</strong></td>
<td>Nothing of this kind was found in the documents reviewed.</td>
<td>In Alpha the reader fires the laser, moves a filter cube, reads, and moves the cube back, for every well: <strong>768 moves per 384-well plate</strong> (field analysis of BioTek’s cube layout). BioTek’s 2010 lamp-based protocol reads <strong>“Filter Switching per Well: Enabled.”</strong></td>
<td>The Neo2 moves a filter cube twice for every Alpha well: 768 moves for one 384-well plate. The move sets the pace of the read and puts a mechanism in motion on every well of every plate, which is where wear comes from.</td>
<td>Field analysis and cube schematic (2021); BioTek AN033110 (Synergy H4, 2010).</td>
</tr>
<tr>
<td>Downside / Expiry and lockouts / Manufacturer documentation</td>
<td><strong>The Neo2 runs on a USB key per PC, and its injectors need a daily flush.</strong></td>
<td>None found in the documents reviewed. The software has no license or seat count, and the injectors are syringe-driven with clear, user-replaceable tubing.</td>
<td>Gen5: five installations, and <strong>a USB key authorizes each PC.</strong> The injector module needs a <strong>daily flush and overnight soak.</strong> Both flash lamps are <strong>“(not user-changeable).”</strong> Custom filters: <strong>“typical lead time of 6 weeks.”</strong></td>
<td>A USB key for each PC, injectors flushed daily and soaked overnight, lamps only service can change.</td>
<td>BMG CLARIOstar Plus brochure and specification page; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016); BioTek filter catalogs (2009, 2013).</td>
</tr>
<tr>
<td>Downside / Waiting time</td>
<td><strong>The CLARIOstar Plus needs no warm-up before the first read. The Neo2 takes four to five minutes to warm up, by one user’s account.</strong></td>
<td><strong>None.</strong> No warm-up or settling time is needed before the first read (field experience).</td>
<td>One 2018 user: <strong>4–5 minutes</strong> to warm up. BioTek’s minimum prime before the first injected well is <strong>2,000 µL.</strong></td>
<td>A few minutes of warm-up, and 2 mL of reagent through the line before the first injected well.</td>
<td>Field experience; User review (2018); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016).</td>
</tr>
<tr>
<td>Downside / Validation plates, service terms / Manufacturer documentation</td>
<td><strong>A 384-well Alpha plate costs the Neo2 768 cube moves, and neither flash lamp can be changed by the user.</strong></td>
<td>Not confirmed. Ask BMG service for the validation interval, turnaround and loaner policy in writing.</td>
<td>Neo2 terms: Not confirmed. Wear to plan for: <strong>768 cube moves per 384-well Alpha plate</strong>, and an injector module that needs a <strong>daily flush and overnight soak.</strong> Two xenon flash lamps, <strong>20 W</strong> for the monochromator and <strong>5 W</strong> for the filters, both <strong>“(not user-changeable).”</strong></td>
<td>The parts that wear are the ones the design works hardest: 768 cube moves for every 384-well Alpha plate, and lamps only a technician can change.</td>
<td>BMG CLARIOstar Plus brochure and specification page; Field narrative (2021); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 56; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 150.</td>
</tr>
<tr>
<td>Downside / Design lineage</td>
<td><strong>The Neo2 is the Synergy H1 platform with cubes, lasers and detectors added, and it inherits the H1’s lack of crosstalk optics.</strong></td>
<td>Same optical approach as BMG’s PHERAstar FSX, with near-identical software, so a method built on one runs on the other.</td>
<td>Synergy H1 platform plus cubes, lasers and PMTs. A field analysis: the H1 <strong>“does not have a crosstalk correction capable optic system so these optics are not available in the Neo2 either.”</strong> The Alpha cube move descends from BioTek’s 2010 lamp-based Alpha, which switched filters <strong>per well.</strong> <strong>Two flash lamps</strong>, one for the monochromator and one for the filters, by field report: two wear parts where one would do, consistent with a reader built up from the H1.</td>
<td>Underneath it is an H1, and the H1 had no optics for crosstalk, so the Neo2 has none either.</td>
<td>BMG CLARIOstar Plus brochure and specification page; Field analyses (2020, 2021); BioTek AN031810 (2010); Field experience.</td>
</tr>
<tr>
<td>Downside / Cube design / Manufacturer documentation</td>
<td><strong>A Neo2 cube holds two half-size mirrors or one full-size mirror, so an FP cube can’t double as anything else.</strong></td>
<td>No filter cubes.</td>
<td>A cube fits <strong>“two half-size mirrors or one full-size mirror.”</strong> The Synergy 2/4 holder took two half-size <strong>and</strong> one full-size (the bold is BioTek’s). FP needs the full-size one. BioTek’s widest-range mirror is cataloged <strong>“All except FP,”</strong> and the AlphaScreen mirror has <strong>no full-size part.</strong> Published Neo2 papers name a separate cube per assay: <strong>luminescence and GFP (1035101), NanoBRET (1035074), AlphaScreen, LUM, Green FP and Red FP</strong>, plus custom-built cubes. <strong>2.7%</strong> of Neo2 papers mention a filter cube; for the Spark, iD3, iD5, H1 and CLARIOstar it is <strong>0.5–0.7%</strong>.</td>
<td>Published Neo2 papers name a separate cube for each assay, and 2.7% of them mention a filter cube at all, against 0.5–0.7% for five other readers.</td>
<td>BMG CLARIOstar Plus brochure and specification page; BioTek Filter, Mirror and LED List Rev. 06/19/13 (original Neo; the Neo2 inherits the cubes), p. 8; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 39; Published papers indexed in Europe PMC (counted Oct 15, 2026).</td>
</tr>
<tr>
<td>Downside / Plate adapters</td>
<td><strong>The CLARIOstar Plus needs no plate adapters.</strong></td>
<td>No adapters needed: any plate’s geometry is defined in software.</td>
<td>Not confirmed.</td>
<td></td>
<td>BMG specification page.</td>
</tr>
<tr>
<td>Downside / Relocation</td>
<td><strong>Moving the reader.</strong></td>
<td>No restriction. 32 kg, moved by two people.</td>
<td>No restriction found.</td>
<td></td>
<td>BMG specification page; Neo2 manual (sections read).</td>
</tr>
</tbody>
</table><h3 id="advantages">ADVANTAGES</h3><p><em>Where each reader is the better choice.</em></p><table>
<thead>
<tr>
<th>Comparison topic</th>
<th>The finding</th>
<th>CLARIOstar Plus</th>
<th>Synergy Neo2</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Advantage / Read speed</td>
<td><strong>The Neo2’s 11-second plate read is a sweep at low lamp energy; its sensitivity is specified at different settings.</strong></td>
<td>Flying mode (read without stopping at each well), 1 flash per well: <strong>8 s (96), 15 s (384), 28 s (1536).</strong> At 10 flashes per well: 19 s, 57 s, 3 min 4 s. Flying mode runs at a fixed gain; standard reads use EDR, which adds no time.</td>
<td><strong>★ Fastest 384-well read published on any reader in this series</strong> <strong>11 s</strong> per 384-well plate (Agilent data sheet). BioTek’s manual specifies speed in <strong>“sweep mode”</strong> and qualifies sensitivity at Normal speed with 50 measurements per point; Gen5’s lamp setting reads <strong>“Low (faster).”</strong> Alpha: <strong>7 min 20 s per 1536-well plate</strong>, two cube moves per well. Kinetics are another matter: a 2026 Neo2 protocol reading two time-resolved emissions sets the interval in seconds equal to the number of wells, about <strong>one second per well</strong> (calculated), and runs more than 8 samples <strong>“in batches of 8.”</strong></td>
<td>Agilent prints the faster sweep. The Neo2 prints the fastest 384-well read in this series. That figure is a sweep with the lamp turned down, while BioTek’s sensitivity tests run at normal speed with 50 measurements per point, so a lab gets the speed or the sensitivity. In a 2026 published kinetic protocol the Neo2 is paced at about one second per well and run in batches of eight samples.</td>
<td>BMG CLARIOstar Plus brochure; Agilent Neo2 data sheet 5994-3578EN (2026); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 89–98, 155; Field narrative (2021); STAR Protocols (2026), Neo2 mitochondrial-respiration protocol, Emory University.</td>
</tr>
<tr>
<td>Advantage / Automation / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus takes a stacker and barcode readers. A Neo2 run that needs another cube stops and waits for a person.</strong></td>
<td>Stacker; up to two barcode readers; robot-compatible.</td>
<td>Laser TRF, Alpha, dual top PMTs and 1536 in one chassis, with stacker support. The catch for automation: <strong>two cube slots,</strong> Alpha and dual-emission assays take both, and a field report says <strong>“manual changes are necessary, making full automation difficult.”</strong> The manual has Gen5 <strong>“prompt for filter cube installation at runtime,”</strong> so an unattended run that needs another cube <strong>waits for someone to fit it.</strong></td>
<td>Laser TRF, Alpha and 1536 in one chassis is the Neo2’s case for automation. With two cube slots, an overnight run that needs a third cube waits for a person.</td>
<td>BMG CLARIOstar Plus brochure and specification page; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016); Field report; Field reports (2013, 2021); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 38.</td>
</tr>
<tr>
<td>Advantage / Live-cell work / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus controls gas at the read position and incubates to 65 °C. The Neo2 has one bottom detector, a fixed bottom focus and no cooling.</strong></td>
<td>Gas control (ACU) at the read position, a 65 °C incubation option and long-term shaking. No humidity control or imaging. BMG’s brochure shows a 48-hour multiplexed apoptosis/necrosis run under 5% CO₂.</td>
<td>Not its ground. <strong>No simultaneous dual emission from the bottom</strong> (one bottom detector, in BioTek’s own error-code table), separate bottom cubes, fixed bottom focus, no cooling. BioTek’s 2012 guide: bottom sensitivity <strong>“not demonstrated.”</strong></td>
<td>Cell work from below gets one detector, a fixed focus, its own cubes and no cooling.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Synergy Neo Application Guide (2012); Neo2 manual; Field reports.</td>
</tr>
<tr>
<td>Advantage / Cell-reading conveniences</td>
<td><strong>The CLARIOstar Plus scans up to 900 points per well. The Neo2’s bottom focus is fixed.</strong></td>
<td>Autofocus to 0.1 mm. Orbital, spiral and matrix well scans read <strong>up to 900 points per well</strong>, which maps cells that sit unevenly in the well.</td>
<td><strong>Fixed bottom focus.</strong> Bottom reads need <strong>their own cubes.</strong> Well-scan grid: Not confirmed.</td>
<td>From below the focus is where BioTek set it, whatever plate is in the reader. Bacteria settle and cells clump. An orbital, spiral or grid scan of up to 900 points averages across the well.</td>
<td>BMG CLARIOstar Plus brochure; Field reports.</td>
</tr>
<tr>
<td>Advantage / Walk-up use / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus sets its monochromators from the dye’s name. The Neo2 takes four to five minutes to warm up and, by one user’s account, the software doesn’t show it.</strong></td>
<td>PC only. Multi-user control software. The Fluorophore Toolbox sets the monochromators from the dye name, so a walk-up user only needs the dye name.</td>
<td>PC only. The user seats the right cubes, and for custom cubes the manual says it is <strong>“the user’s responsibility.”</strong> A 2018 user at a Moscow cancer center, otherwise full marks: the Neo2 takes <strong>4–5 minutes to warm up, “but it is not reflected in the software.”</strong> Start a read during warm-up and <strong>“the software displays an error message and you have to restart it.”</strong> Gen5 handled this on BioTek’s older readers: its Synergy HT and Synergy 2 manual describes a countdown message while the lamp warms up, then a prompt to load the plate.</td>
<td>The user seats the right cubes, and by one user’s account the four-to-five-minute warm-up doesn’t show in the software.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 36, 39; SelectScience reader reviews, captured October 2026; BioTek Gen5 software manual (Synergy HT, Synergy 2).</td>
</tr>
<tr>
<td>Advantage / High-temperature incubation / Manufacturer documentation</td>
<td><strong>The CLARIOstar Plus has a 65 °C option, at the read position. The Neo2 heats to 65 °C, and to 30 °C in Alpha mode.</strong></td>
<td><strong>65 °C</strong> option, at the read position.</td>
<td><strong>65 °C</strong>, at the read position. <strong>30 °C</strong> in Alpha mode.</td>
<td>65 °C at the read position; Alpha is capped at 30.</td>
<td>BMG specification page; BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), p. 2.</td>
</tr>
<tr>
<td>Advantage / Multiplexed protocols</td>
<td><strong>The CLARIOstar Plus combines detection modes in one protocol and reads up to eight absorbance wavelengths per flash. On the Neo2 every change of assay type is a cube change, with two slots to work in.</strong></td>
<td>Multiple detection modes in one protocol; up to eight absorbance wavelengths per flash; luminescence and fluorescence multiplexed in one kinetic.</td>
<td>Every change of assay type is a cube change, with <strong>two slots</strong> to work in. BioTek’s 2013 app note did read two luciferase colors in one read on the original Neo, top only. Regeneron, 2018, otherwise full marks: Gen5 limits <strong>“the number of standard curves and types of samples you are able to assign to the plate map, making some plate maps difficult to design.”</strong> A University of Chicago user, 2016: <strong>“inflexible software that makes it hard to set up experiments exactly how I want them.”</strong></td>
<td>A protocol that mixes assay types runs into the two cube slots.</td>
<td>BMG CLARIOstar Plus brochure; BioTek Filter, Mirror and LED List Rev. 06/19/13 (original Neo; the Neo2 inherits the cubes), pp. 10–11; Field reports; Thermo/Pierce–BioTek AN101613 (2013); SelectScience reader reviews, captured October 2026.</td>
</tr>
</tbody>
</table><h3 id="notable-details">NOTABLE DETAILS</h3><p><em>How the numbers are printed and what sits behind them.</em></p><table>
<thead>
<tr>
<th>Comparison topic</th>
<th>The finding</th>
<th>CLARIOstar Plus</th>
<th>Synergy Neo2</th>
<th>What it means</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>Notable / Spec basis / Manufacturer documentation</td>
<td><strong>BMG prints each CLARIOstar Plus sensitivity as a limit, with plate, volume, dye and the method. Agilent’s Neo2 sheet prints BioTek’s “typical” values as its headline numbers.</strong></td>
<td>Every sensitivity spec is a <strong>“&lt;”</strong> figure with plate, volume and dye, and the LOD method is printed: 3 × SD of blank over slope.</td>
<td>The 11 s read is a sweep-mode figure; the sensitivity figures are qualified at <strong>Normal</strong> speed with <strong>50 measurements per point</strong> (BioTek manual). FP is the only data-sheet spec with <strong>no plate format</strong>, and its 1 mP is the manual’s <strong>“typical.”</strong></td>
<td>Headline speed and headline sensitivity come from different settings, and the FP headline is the manual’s “typical.” A figure printed as a limit, with its conditions, is one a buyer can write into an acceptance test.</td>
<td>BMG CLARIOstar Plus brochure; Agilent Neo2 data sheet 5994-3578EN (2026); BioTek Synergy Neo2 Operator’s Manual PN 1351000 Rev B (2016), pp. 89–98, 155.</td>
</tr>
<tr>
<td>Notable / Competitive claims / Manufacturer documentation</td>
<td><strong>BioTek launched the Neo with “matched PMTs”; its own application guide says “dual PMTs,” and the two tubes were different kinds.</strong></td>
<td>This is the instrument a 2023 Tecan sales slide argued against, saying LVFs give “less defined peaks.” Its LVF edges slide continuously, and the bandwidth is whatever the user sets, 8 to 100 nm.</td>
<td>At launch BioTek called the Neo’s top pair <strong>“matched PMTs.”</strong> Its own 2012 application guide says only <strong>“dual PMTs,”</strong> and the pair was two different kinds of tube: one red-extended, one not.</td>
<td>“Matched” became “dual” in BioTek’s own guide. The two tubes are different kinds, which is the whole issue for ratio assays.</td>
<td>BMG CLARIOstar Plus brochure. Tecan presentation slide forwarded by a customer (April 2023); Field correspondence (2013) reviewing BioTek launch materials; BioTek Synergy Neo Application Guide (2012).</td>
</tr>
<tr>
<td>Notable / Product ladder</td>
<td><strong>The CLARIOstar Plus is one chassis with options at a single grade. Six Neo2 models have no monochromator for fluorescence or luminescence, and the laser doesn’t ship with the single-filter top.</strong></td>
<td>One chassis. Detection modes and accessories are line items, each at one grade, most of them add-later.</td>
<td>No laser with Single Filter Top. One part number (N2MON) has no filters. <strong>Six models have no monochromator for fluorescence or luminescence.</strong></td>
<td>Nineteen part numbers hide large differences: some have no monochromator for fluorescence, one has no filters, and the laser needs the two-color top.</td>
<td>BMG CLARIOstar Plus brochure and specification page; Agilent Synergy Neo2 configuration table, 19 part numbers (edition unidentified).</td>
</tr>
<tr>
<td>Notable / Plate color and precision</td>
<td><strong>The CLARIOstar Plus is certified for HTRF in black and in white plates. BioTek’s documentation for the original Neo shows twice the scatter in black plates as in white for TR-FRET, and HTRF is certified in white plates only.</strong></td>
<td>HTRF certified in <strong>black and white</strong> plates. Sensitivity plates named on every line (384sv or 384g).</td>
<td>BioTek documentation for the original Neo, LanthaScreen: <strong>14% CV in black plates, 7% in white</strong>, both at 10 flashes. HTRF certified <strong>white plates only.</strong></td>
<td>HTRF in black plates is outside the certification, and BioTek’s own TR-FRET data shows twice the scatter there.</td>
<td>BMG CLARIOstar Plus brochure; BioTek documentation (2012); Field report.</td>
</tr>
</tbody>
</table><h2 id="about-the-sources">About the sources</h2><p>The CLARIOstar Plus column is written from BMG LABTECH’s published brochure and specification page, with the plate, volume and dye beside every figure, and from published SelectScience reviews. The Synergy Neo2 column is written from BioTek and Agilent documents: the Neo2 Operator’s Manual (2016), Agilent’s 2026 data sheet, its configuration table and brochure, BioTek’s filter, mirror and cube lists (written for the original Neo, whose cubes the Neo2 inherits), Gen5 guides and application notes. It also uses a kit maker’s validation notes, a 2026 published protocol, a count of published papers, SelectScience reviews, and field reports and field analyses, labeled where they appear. Vendor wording is quoted from the vendor’s own documents and is never edited. Figures marked calculated or estimated are worked from the vendor’s printed numbers and say so beside the figure. Field reports, field experience and user reports are accounts from individual sites; each describes one site. Counts of published papers measure what labs publish, which undercounts screening readers.</p><h2 id="more-comparisons">More comparisons</h2><p><a href="https://discoveryinpractice.com/compare/plate-reader-comparison/">All nine readers on one page</a></p><ul>
<li><a href="https://discoveryinpractice.com/compare/bmg-labtech-clariostar-plus-specifications/">BMG LABTECH CLARIOstar Plus: all findings</a></li>
<li><a href="https://discoveryinpractice.com/compare/agilent-biotek-synergy-neo2-specifications/">Agilent BioTek Synergy Neo2: all findings</a></li>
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
<li><a href="https://www.agilent.com/cs/library/specifications/public/Synergy-Neo2-technical-details-5994-3578EN-agilent.pdf">Agilent Synergy Neo2 data sheet 5994-3578EN</a></li>
<li><a href="https://www.agilent.com/cs/library/applications/utility-of-variable-bandwidth-monochromators-5994-3360EN-agilent.pdf">Agilent application note 5994-3360EN</a></li>
<li><a href="https://www.promega.com/-/media/files/resources/protocols/technical-manuals/101/nanobret-target-engagement-intracellular-hdac-assay-protocol.pdf">Promega Technical Manual TM483</a></li>
<li><a href="https://www.promega.com/-/media/files/resources/protocols/technical-manuals/500/nanobret-target-engagement-intracellular-kinase-assay-adherent-format-protocol.pdf?la=en">Promega Technical Manual TM598</a></li>
<li><a href="https://www.bmglabtech.com/en/clariostar-plus/">BMG LABTECH CLARIOstar Plus product page</a></li>
</ul><p>Each link goes to the publisher’s own site. Other documents named on this page are not linked because no public address on the publisher’s site is on record.</p>
