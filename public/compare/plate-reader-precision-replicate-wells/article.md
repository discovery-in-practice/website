# Why 1 mP and 5 mP are 25 wells apart: plate reader precision gaps as replicate wells

Published by Discovery in Practice · Published 2026-12-10 · CC BY 4.0

https://discoveryinpractice.com/compare/plate-reader-precision-replicate-wells/

<p><strong>Short answer.</strong> A precision or detection-limit figure set by random noise improves only with the square root of the light collected. Halving the noise takes four times the light, four times the read time, or four wells averaged in place of one. So two specifications are farther apart than they look: the gap in replicate wells is the square of the ratio between them. A reader specified at 5 mP needs 25 wells to match one well on a reader specified at 1 mP.</p><p><em>As of 10 December 2026. Terms used here: “plate reader” and “microplate reader” mean the same instrument. TR-FRET covers HTRF, LANCE and LanthaScreen. Alpha covers AlphaScreen, AlphaLISA and AlphaPlex. BRET covers NanoBRET. FP is fluorescence polarization. FI is fluorescence intensity.</em></p><p><strong>Is 1 mP against 5 mP FP precision a big difference?</strong> Yes. FP precision is a noise figure, and noise falls with the square root of the light collected. Closing a five-fold gap takes 25 times the light, or 25 wells averaged in place of one.</p><h2 id="the-rule">The rule</h2><p>A dim photo gets better with a longer exposure. A shaky camera doesn’t. Reader precision follows the first half of that rule. An FP specification in mP is scatter: how far repeat readings of the same well wander. It is a noise figure, and noise falls with the square root of the light collected. Averaging n wells divides random scatter by √n, so closing a noise gap of k takes k² wells.</p><table>
<thead>
<tr>
<th>One figure is worse by</th>
<th>Wells needed to match one well</th>
<th>The same in two-fold dilution steps lost</th>
</tr>
</thead>
<tbody>
<tr>
<td>1.5×</td>
<td>about 2</td>
<td>under 1</td>
</tr>
<tr>
<td>2×</td>
<td>4</td>
<td>1</td>
</tr>
<tr>
<td>3×</td>
<td>9</td>
<td>about 1.5</td>
</tr>
<tr>
<td>5×</td>
<td>25</td>
<td>over 2</td>
</tr>
<tr>
<td>10×</td>
<td>100</td>
<td>over 3</td>
</tr>
<tr>
<td>40×</td>
<td>1,600</td>
<td>over 5</td>
</tr>
</tbody>
</table><h2 id="examples-from-vendors-own-documents">Examples from vendors’ own documents</h2><ul>
<li>Molecular Devices SpectraMax iD5, FP: 1 mP optimized against 5 mP guaranteed, a ratio of 5, which is 25 wells.</li>
<li>Agilent BioTek Synergy H1, fluorescein on filters: 0.25 pM on the data sheet against 10 pM guaranteed, a ratio of 40, which is 1,600 wells.</li>
<li>Tecan Spark, FP: 1.5 mP on the specification sheet against under 5 mP in the manual, a ratio of 3.3, which is about 11 wells.</li>
<li>Agilent BioTek Synergy Neo2, europium TRF from the flash lamp: 40 fM on the data sheet against 250 fM guaranteed, a ratio of about 6, which is close to 40 wells.</li>
<li>Molecular Devices SpectraMax iD3 and iD5, fluorescein: 1 pM in the brochure against a 6 pM pass mark on the validation plate, which is 36 wells.</li>
</ul><p><img alt="Replicate wells needed to close precision gaps between and within two readers." src="https://discoveryinpractice.com/assets/reader-comparisons/synergy_h1_vs_spectramax_id3_id5_precision.png" loading="lazy"></p><p><em>Figure. Replicate wells needed to close the gap between printed and guaranteed figures on the Agilent BioTek Synergy H1 and the Molecular Devices SpectraMax iD3 and iD5. Wells are calculated as the square of the ratio.</em></p><h2 id="two-cautions">Two cautions</h2><p>Vendors measure under different conditions, so treat the well counts as the size of the gap and confirm it on your own plate. And some readers stop improving: past a point, more light or more wells changes almost nothing. That is the shaky camera, and no exposure time fixes it.</p><p><a href="https://discoveryinpractice.com/compare/plate-reader-specifications-printed-vs-guaranteed/">Printed and guaranteed specifications</a> · <a href="https://discoveryinpractice.com/compare/best-plate-reader-for-fluorescence-polarization/">Which plate reader for FP?</a> · <a href="https://discoveryinpractice.com/compare/plate-reader-comparison/">All nine readers on one page</a></p><h2 id="about-the-sources">About the sources</h2><p>Vendor wording is quoted from the vendor’s own documents and is never edited. Figures marked calculated or estimated are worked from the vendor’s printed numbers and say so beside the figure. Field reports, field experience and user reports are accounts from individual sites; each describes one site. Counts of published papers measure what labs publish, which undercounts screening readers.</p>
