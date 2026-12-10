# Plate reader detection limits in amol per well and in pM: how to compare them

Published by Discovery in Practice · Published 2026-12-10 · CC BY 4.0

https://discoveryinpractice.com/compare/plate-reader-detection-limits-amol-per-well-vs-pm/

<p><strong>Short answer.</strong> A detection limit in amol per well is an amount; a limit in pM is a concentration. They are linked by the volume in the well: concentration in pM equals amol per well divided by the volume in microliters. Two readers can only be compared after both figures are in the same unit, and a figure printed without its volume can’t be converted at all.</p><p><em>As of 10 December 2026. Terms used here: “plate reader” and “microplate reader” mean the same instrument. TR-FRET covers HTRF, LANCE and LanthaScreen. Alpha covers AlphaScreen, AlphaLISA and AlphaPlex. BRET covers NanoBRET. FP is fluorescence polarization. FI is fluorescence intensity.</em></p><h2 id="the-conversion">The conversion</h2><p>One attomole in one microliter is one picomolar. So pM = amol per well ÷ µL in the well, and fM = pM × 1,000.</p><table>
<thead>
<tr>
<th>Reader and figure</th>
<th>Printed as</th>
<th>Volume</th>
<th>As a concentration</th>
</tr>
</thead>
<tbody>
<tr>
<td>Tecan Spark, fluorescein, standard filters</td>
<td>25 amol per well</td>
<td>100 µL</td>
<td>0.25 pM</td>
</tr>
<tr>
<td>Tecan Spark, fluorescein, enhanced filters</td>
<td>8 amol per well</td>
<td>10 µL</td>
<td>0.8 pM</td>
</tr>
<tr>
<td>Tecan Spark, europium TRF, enhanced filters</td>
<td>0.5 amol per well</td>
<td>20 µL</td>
<td>25 fM</td>
</tr>
<tr>
<td>BMG LABTECH CLARIOstar Plus, europium TRF</td>
<td>under 1.6 amol per well</td>
<td>80 µL</td>
<td>under 20 fM</td>
</tr>
<tr>
<td>BMG LABTECH VANTAstar, europium TRF</td>
<td>under 2.4 amol per well</td>
<td>80 µL</td>
<td>under 30 fM</td>
</tr>
<tr>
<td>Molecular Devices SpectraMax iD5, europium TRF, optimized</td>
<td>2 amol per well</td>
<td>200 µL</td>
<td>10 fM</td>
</tr>
</tbody>
</table><p>In words: 25 amol in 100 µL is 0.25 pM; 8 amol in 10 µL is 0.8 pM; 0.5 amol in 20 µL is 25 fM; 1.6 amol in 80 µL is 20 fM; 2.4 amol in 80 µL is 30 fM; 2 amol in 200 µL is 10 fM.</p><h2 id="why-it-matters">Why it matters</h2><p>A smaller volume makes an amount-per-well figure look better. The Tecan Spark’s enhanced fluorescein figure is three times better than its standard figure per well and three times worse as a concentration, because it is quoted in a tenth of the volume. An assay is run at a concentration, so the concentration is the figure to compare.</p><h2 id="three-more-things-to-line-up">Three more things to line up</h2><ul>
<li>The plate: 96-, 384- and 1536-well figures aren’t interchangeable.</li>
<li>Glow against flash luminescence: the two use different kits and aren’t comparable.</li>
<li>Typical, optimized or guaranteed: which kind of figure each vendor printed.</li>
</ul><p><strong>How do I convert amol per well to pM?</strong> Divide the amol per well by the volume in the well in microliters. For example, 25 amol in 100 µL is 0.25 pM.</p><p><a href="https://discoveryinpractice.com/compare/plate-reader-specifications-printed-vs-guaranteed/">Typical, optimized or guaranteed?</a> · <a href="https://discoveryinpractice.com/compare/plate-reader-precision-replicate-wells/">Precision gaps as replicate wells</a> · <a href="https://discoveryinpractice.com/compare/plate-reader-comparison/">All nine readers on one page</a></p><h2 id="about-the-sources">About the sources</h2><p>Vendor wording is quoted from the vendor’s own documents and is never edited. Figures marked calculated or estimated are worked from the vendor’s printed numbers and say so beside the figure. Field reports, field experience and user reports are accounts from individual sites; each describes one site. Counts of published papers measure what labs publish, which undercounts screening readers.</p>
