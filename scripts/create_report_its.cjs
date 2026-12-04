const fs = require('fs');

let content = fs.readFileSync('templates/report_16s.ejs', 'utf-8');
const isCrlf = content.includes('\r\n');
if (isCrlf) {
  content = content.replace(/\r\n/g, '\n');
}

// 1. Cover subtitle
content = content.replace(
  '<div class="cover-subtitle">16S Metagenome Genome Sequencing<br>& Analysis</div>',
  '<div class="cover-subtitle">ITS Metagenome Sequencing & Analysis</div>'
);

// 2. Sidebar TOC tag
content = content.replace(
  '<div class="toc-tag">16S Metagenome</div>',
  '<div class="toc-tag">ITS Metagenome</div>'
);

// 3. Inline TOC 8.1
content = content.replace(
  '<li class="level-2"><a href="#section-8-1"><span class="title">8.1 QIIME2 Overview and steps for\n                                    16S analysis</span>',
  '<li class="level-2"><a href="#section-8-1"><span class="title">8.1 QIIME2 Overview and steps for\n                                    ITS analysis</span>'
);

// 4. Default service_type
content = content.replace(
  "service_type || '16S Sequencing & Analysis on Illumina Platforms'",
  "service_type || 'ITS Metagenome Sequencing & Analysis'"
);

// 5. Default data_throughput
content = content.replace(
  "data_throughput || '~1,00,000 reads/sample'",
  "data_throughput || '~60,000-1,00,000 reads/sample'"
);

// 6. Default sample_type
content = content.replace(
  "sample_type || 'Root'",
  "sample_type || 'Phylloplane/Rhizoplane'"
);

// 7. Section 3.1 fallback
const old31 = ": 'DNA samples were extracted from root samples using CTAB DNA extraction method. DNA quantity was measured using Qubitr 4.0 fluorometer and DNA sample was amplified using 16s primer set and analyzed by gel electrophoresis.'";
const new31 = ": 'DNA was extracted from Phylloplane/Rhizoplane using Alexgen Soil DNA Kit. (Cat. No. 1008). DNA quantity was measured using Qubit® 4.0 fluorometer and quality. Isolated DNA were amplified with ITS Specific Primer (ITS2F and ITS2R) amplicon were analyzed by gel electrophoresis.'";
if (!content.includes(old31)) {
  console.error('Failed to match Section 3.1 old text');
  process.exit(1);
}
content = content.replace(old31, new31);

// 8. Section 3.2
const old32 = `<div id="section-3-2">
                    <h3>3.2 Preparation of library</h3>
                    <p>The V3-V4 (Product size ~459bp) region of 16s RNA gene was amplified using specific primers. PCR
                        amplified product will be re-amplified using specific V3-F and V4-R primers with overhang
                        adapter via PCR.</p>
                    <div class="info-box">
                        <strong>V3-F = 16S Amplicon PCR Forward Primer:</strong><br>
                        <code class="mono">TCGTCGGCAGCGTCAGATGTGTATAAGAGACAGCCTACGGGNGGCWGCAG</code><br><br>
                        <strong>V4-R = 16S Amplicon PCR Reverse Primer:</strong><br>
                        <code class="mono">GTCTCGTGGGCTCGGAGATGTGTATAAGAGACAGGACTACHVGGGTATCTAATCC</code>
                    </div>
                    <p>Afterwards, PCR products were purified by using Ampure XP beads. The purified amplicons were
                        subjected to index PCR using Nextera XT indices kit. The resulting indexed amplicons were
                        purified using AmPure XP beads and checked on Agilent tapestation. Libraries were quantified
                        using Qubit HS and qPCR mix pooled together for sequencing.</p>
                </div>`;

const new32 = `<div id="section-3-2">
                    <h3>3.2 Preparation of library</h3>
                    <p>The amplicon library was prepared using Nextera XT Index Kit (Illumina Inc.) as per the 16S Metagenomic Sequencing Library preparation protocol. Primers for the amplification of the ITS2 hyper-variable region we are using following primers.</p>
                    <div class="info-box">
                        <strong>ITS2-Forward PCR Forward Primer:</strong><br>
                        <code class="mono">TCGTCGGCAGCGTCAGATGTGTATAAGAGACAGGCATCGATGAAGAACGCAGC</code><br><br>
                        <strong>ITS2-Reverse PCR Reverse Primer:</strong><br>
                        <code class="mono">GTCTCGTGGGCTCGGAGATGTGTATAAGAGACAGTCCTCCGCTTATTGATATGC</code>
                    </div>
                    <p>Afterwards, PCR products were purified by using Ampure XP beads. The purified amplicons were
                        subjected to index PCR using Nextera XT indices kit. The resulting indexed amplicons were
                        purified using AmPure XP beads and checked on Agilent tapestation. Libraries were quantified
                        Qubit Fluorometer 4.0 using Qubit 1xdsDNA HS Assay kit (Invitrogen Technologies).</p>
                </div>`;

if (!content.includes(old32)) {
  console.error('Failed to match Section 3.2 old text');
  process.exit(1);
}
content = content.replace(old32, new32);

// 9. Section 3.4
const old34 = 'for sequencing of 16S sequencing on Miseq platform.';
const new34 = 'for sequencing of ITS sequencing on Miseq platform.';
if (!content.includes(old34)) {
  console.error('Failed to match Section 3.4 old text');
  process.exit(1);
}
content = content.replace(old34, new34);

// 10. Section 4.2 Qubit table header
const oldQubitHeader = '<th>Yield (ng)</th>';
const newQubitHeader = `<th>Yield (<%= (typeof qubit_yield_unit !== 'undefined' && qubit_yield_unit) ? qubit_yield_unit : 'ng' %>)</th>`;
if (!content.includes(oldQubitHeader)) {
  console.error('Failed to match Qubit table header');
  process.exit(1);
}
content = content.replace(oldQubitHeader, newQubitHeader);

// 11. Section 6 fallback
const oldSec6 = `<li>The libraries were prepared from the samples by using Nextera XT Indices kit.
                                    </li>
                                    <li>The average size of library is 600bp for 16s pool.</li>
                                    <li>The libraries were sequenced on Illumina Miseq platform (2 x 300 bp chemistry)
                                        to generate <%= typeof data_throughput !== "undefined" && data_throughput ? data_throughput : "~0.5 M reads/sample" %>.</li>`;

const newSec6 = `<li>The library prepared from the sample using Nextera XT Indices kit.
                                    </li>
                                    <li>The average size of libraries is 544bp respectively for samples Pool-1.</li>
                                    <li>The libraries were sequenced on Illumina Miseq platform (2 x 300 bp chemistry)
                                        to generate <%= typeof data_throughput !== "undefined" && data_throughput ? data_throughput : "~60,000 reads/sample" %>.</li>`;

if (!content.includes(oldSec6)) {
  console.error('Failed to match Section 6 old text');
  process.exit(1);
}
content = content.replace(oldSec6, newSec6);

// 12. Section 8.1 heading
const old81 = '<h3>8.1 QIIME2 Overview and steps for 16S analysis</h3>';
const new81 = '<h3>8.1 QIIME2 Overview and steps for ITS analysis</h3>';
if (!content.includes(old81)) {
  console.error('Failed to match Section 8.1 heading');
  process.exit(1);
}
content = content.replace(old81, new81);

// 13. Section 8.1 plugin table - remove fragment-insertion
const oldFrag = `                                <tr>
                                    <td>fragment-insertion</td>
                                    <td>Plugin for extending phylogenies.</td>
                                </tr>\n`;
if (!content.includes(oldFrag)) {
  console.error('Failed to match fragment-insertion plugin');
  process.exit(1);
}
content = content.replace(oldFrag, '');

// 14. Section 8.1 pipeline steps
const oldStepsStart = '<div class="qiime-pipeline">';
const oldStepsEnd = '</div>\n                </div>\n            </div>\n\n            <!-- Section 8.2 Taxonomy Analysis -->';

const idxStart = content.indexOf(oldStepsStart);
const idxEnd = content.indexOf(oldStepsEnd, idxStart);
if (idxStart === -1 || idxEnd === -1) {
  console.error('Failed to find qiime-pipeline block');
  process.exit(1);
}

const newStepsBlock = `<div class="qiime-pipeline">
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="file-input" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 01</span>
                                    <h5 class="step-title">Data Import</h5>
                                </div>
                            </div>
                            <p class="step-desc">Importing of demultiplexed paired-end fastq data as QIIME 2 artifacts.</p>
                        </div>
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="scissors" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 02</span>
                                    <h5 class="step-title">Primer Removal</h5>
                                </div>
                            </div>
                            <p class="step-desc">Removing of the reads which do not begin with primer sequences.</p>
                        </div>
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="git-merge" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 03</span>
                                    <h5 class="step-title">Paired-End Joining</h5>
                                </div>
                            </div>
                            <p class="step-desc">Joining of forward and reverse reads into single sequence.</p>
                        </div>
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="filter" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 04</span>
                                    <h5 class="step-title">Quality Filtering</h5>
                                </div>
                            </div>
                            <p class="step-desc">Filtering of joined reads based on quality to remove low-quality reads.</p>
                        </div>
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="sparkles" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 05</span>
                                    <h5 class="step-title">Denoising (ASVs)</h5>
                                </div>
                            </div>
                            <p class="step-desc">Denoising the reads to correct it and get amplicon sequence variants (ASVs) with a Unite ITS reference (99% clustered OTUs from Unite version10) as a positive filter. The reference is only used to assess whether each sequence is likely to be ITS. However, the reference is not used to characterize the sequences.</p>
                        </div>
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="dna" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 06</span>
                                    <h5 class="step-title">Taxonomy Assignment</h5>
                                </div>
                            </div>
                            <p class="step-desc">Assigning taxonomy to ASVs against ITS sequences from unite database having all eukaryotes version10 clustered at 99%. Here, "classify-sklearn" was used which is a pre-fitted sklearn-based taxonomy classifier.</p>
                        </div>
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="shield-check" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 07</span>
                                    <h5 class="step-title">Feature Filtration</h5>
                                </div>
                            </div>
                            <p class="step-desc">Filtration of feature table to remove rare variants and contaminant (mitochondria) and unclassified ASVs as obtained after taxonomy assignment.</p>
                        </div>
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="bar-chart-3" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 08</span>
                                    <h5 class="step-title">Taxa Abundances</h5>
                                </div>
                            </div>
                            <p class="step-desc">Generating stacked barchart of taxa relative abundances.</p>
                        </div>
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="grid" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 09</span>
                                    <h5 class="step-title">OTU Heatmap</h5>
                                </div>
                            </div>
                            <p class="step-desc">OTU heatmap generation at genus level.</p>
                        </div>
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="line-chart" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 10</span>
                                    <h5 class="step-title">Rarefaction curves</h5>
                                </div>
                            </div>
                            <p class="step-desc">Generating rarefaction curves to determine whether sufficient sequencing is done or not.</p>
                        </div>
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="pie-chart" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 11</span>
                                    <h5 class="step-title">Diversity Metrics</h5>
                                </div>
                            </div>
                            <p class="step-desc">Calculating alpha and beta diversity metrics and generating ordination plots (such as PCoA plots for Bray-Curtis distances).</p>
                        </div>
                        <div class="qiime-pipeline-step">
                            <div class="step-header">
                                <div class="step-icon-wrapper">
                                    <i data-lucide="globe" class="step-icon"></i>
                                </div>
                                <div class="step-meta">
                                    <span class="step-number">Step 12</span>
                                    <h5 class="step-title">Krona Graph</h5>
                                </div>
                            </div>
                            <p class="step-desc">Krona graph was then plotted using feature table and taxa information.</p>
                        </div>
                    </div>`;

content = content.substring(0, idxStart) + newStepsBlock + content.substring(idxEnd);

// 15. Section 8.2.1 Folder casing
if (!content.includes('04_deblur_filter_contam')) {
  console.error('Failed to match 04_deblur_filter_contam');
  process.exit(1);
}
content = content.replace('04_deblur_filter_contam', '04_Deblur_filter_contam');

// 16. Section 8.2.2 Group chart and group_definitions
const oldNoteTaxa = `<div class="note-block"><strong>Note:</strong> The above taxonomy bar plot is
                                            interactive and allows visualization of taxonomic composition at different
                                            taxonomic levels. By default, Level 1 taxonomy is displayed. Other taxonomic
                                            levels (e.g., Phylum, Class, Order, Family, Genus, or Species) can be
                                            selected using the Taxonomic Level drop-down menu, and samples can be
                                            organized using the Sort Samples By option. The interactive visualization is
                                            available in 05_Taxonomy_barplot/index.html</div>`;

const newNoteTaxa = `<div class="note-block"><strong>Note:</strong> The above taxonomy bar plot is
                                            interactive and allows visualization of taxonomic composition at different
                                            taxonomic levels. By default, Level 1 taxonomy is displayed. Other taxonomic
                                            levels (e.g., Phylum, Class, Order, Family, Genus, or Species) can be
                                            selected using the Taxonomic Level drop-down menu, and samples can be
                                            organized using the Sort Samples By option. The interactive visualization is
                                            available in 05_Taxonomy_barplot/index.html</div>

                                        <% if (typeof group_definitions !== 'undefined' && Array.isArray(group_definitions) && group_definitions.length > 0) { %>
                                            <div class="note-block" style="margin-top: 15px;">
                                                <strong>Group-wise taxonomic distribution</strong> for all <%= group_definitions.length %> groups &mdash; 
                                                <%= group_definitions.map((g, idx) => \`Group \${idx + 1}: \${g.name} (samples: \${Array.isArray(g.samples) ? g.samples.join(', ') : g.samples})\`).join(', ') %> &mdash; is shown in the image below.
                                            </div>
                                        <% } %>

                                        <% if (typeof metagenome_phylum_group_chart_src !== 'undefined' && metagenome_phylum_group_chart_src && !isPlaceholder(metagenome_phylum_group_chart_src)) { %>
                                            <div class="figure <%= (typeof metagenome_phylum_group_html_src !== 'undefined' && metagenome_phylum_group_html_src) ? 'print-only' : '' %>" style="margin-top: 20px;">
                                                <img src="<%= metagenome_phylum_group_chart_src %>" alt="Comparative group-wise taxonomy at phylum level" />
                                                <p class="caption">Figure <%= figNum %>: Comparative group-wise taxonomy at phylum level</p>
                                            </div>
                                        <% } %>

                                        <% if (typeof metagenome_phylum_group_html_src !== 'undefined' && metagenome_phylum_group_html_src) { %>
                                            <div class="figure <%= (typeof metagenome_phylum_group_chart_src !== 'undefined' && metagenome_phylum_group_chart_src) ? 'no-print' : '' %>" style="margin-top: 20px;">
                                                <iframe src="<%= metagenome_phylum_group_html_src %>"
                                                    style="height: 950px; width: 100%; border: none; overflow: auto;"
                                                    scrolling="yes" title="Interactive Group Taxonomy Barplot"></iframe>
                                                <p class="caption">Figure <%= figNum %>: Interactive Group Taxonomy Barplot</p>
                                            </div>
                                        <% } %>
                                        <% if ((typeof metagenome_phylum_group_chart_src !== 'undefined' && metagenome_phylum_group_chart_src && !isPlaceholder(metagenome_phylum_group_chart_src)) || (typeof metagenome_phylum_group_html_src !== 'undefined' && metagenome_phylum_group_html_src)) { figNum++; } %>`;

if (!content.includes(oldNoteTaxa)) {
  console.error('Failed to match oldNoteTaxa');
  process.exit(1);
}
content = content.replace(oldNoteTaxa, newNoteTaxa);

// 17. Section 8.3 heatmap cutoff default to 8000
const oldCutoff = ": '10000' %>";
const newCutoff = ": '8000' %>";
if (!content.includes(oldCutoff)) {
  console.error('Failed to match heatmap cutoff');
  process.exit(1);
}
content = content.replace(oldCutoff, newCutoff);

// 18. Section 8.4 note: 16S -> ITS
const old84Note = 'Beta diversity analysis could not be performed for the 16S';
const new84Note = 'Beta diversity analysis could not be performed for the ITS';
if (!content.includes(old84Note)) {
  console.error('Failed to match Section 8.4 16S note');
  process.exit(1);
}
content = content.replace(old84Note, new84Note);

// 19. Section 8.5 Group-wise Rarefaction and folder fix
const oldRareFigInc = `<% if ((typeof metagenome_rarefaction_src !== 'undefined' && metagenome_rarefaction_src && !isPlaceholder(metagenome_rarefaction_src)) || (typeof metagenome_rarefaction_html_src !== 'undefined' && metagenome_rarefaction_html_src)) { figNum++; } %>`;
const newRareGroupBlock = `<% if ((typeof metagenome_rarefaction_src !== 'undefined' && metagenome_rarefaction_src && !isPlaceholder(metagenome_rarefaction_src)) || (typeof metagenome_rarefaction_html_src !== 'undefined' && metagenome_rarefaction_html_src)) { figNum++; } %>
                    <% if (typeof metagenome_rarefaction_group_src !== 'undefined' && metagenome_rarefaction_group_src && !isPlaceholder(metagenome_rarefaction_group_src)) { %>
                        <p style="margin-top: 20px;"><strong>Below provided graph is generated by selecting &ldquo;Group&rdquo; in dropdown menu of sample metadata column and &ldquo;observed_Features&rdquo; in metric.</strong></p>
                        <div class="figure">
                            <img src="<%= metagenome_rarefaction_group_src %>" alt="Group-wise Rarefaction plot" />
                            <p class="caption">Figure <%= figNum++ %>: Group-wise Rarefaction plot</p>
                        </div>
                    <% } %>`;

if (!content.includes(oldRareFigInc)) {
  console.error('Failed to match oldRareFigInc');
  process.exit(1);
}
content = content.replace(oldRareFigInc, newRareGroupBlock);

const oldRareFolder = '08_Alpha_rarefaction/index.html';
const newRareFolder = '09_Rarefaction_curve/index.html';
if (!content.includes(oldRareFolder)) {
  console.error('Failed to match oldRareFolder');
  process.exit(1);
}
content = content.replace(oldRareFolder, newRareFolder);

// 20. Section 8.6 Group-wise PCoA
const oldPcoaFigInc = `<% if ((typeof metagenome_pcoa_src !== 'undefined' && metagenome_pcoa_src && !isPlaceholder(metagenome_pcoa_src)) || (typeof metagenome_pcoa_html_src !== 'undefined' && metagenome_pcoa_html_src)) { figNum++; } %>`;
const newPcoaGroupBlock = `<% if ((typeof metagenome_pcoa_src !== 'undefined' && metagenome_pcoa_src && !isPlaceholder(metagenome_pcoa_src)) || (typeof metagenome_pcoa_html_src !== 'undefined' && metagenome_pcoa_html_src)) { figNum++; } %>
                    <% if (typeof metagenome_pcoa_group_src !== 'undefined' && metagenome_pcoa_group_src && !isPlaceholder(metagenome_pcoa_group_src)) { %>
                        <div class="figure" style="margin-top: 20px;">
                            <img src="<%= metagenome_pcoa_group_src %>"
                                alt="Group-wise Principal Coordinates Plot" />
                            <p class="caption">Figure <%= figNum++ %>: Principal Coordinates plot for samples. The first three principal axes are shown. Principal coordinate analysis is based on bray Curtis distance matrix for different Groups</p>
                        </div>
                    <% } %>`;

if (!content.includes(oldPcoaFigInc)) {
  console.error('Failed to match oldPcoaFigInc');
  process.exit(1);
}
content = content.replace(oldPcoaFigInc, newPcoaGroupBlock);

// 21. Section 8.7 Krona note folder fix
const oldKronaFolder = '06_Krona_Plot/index.html';
const newKronaFolder = '11_Krona_graph/index.html';
if (!content.includes(oldKronaFolder)) {
  console.error('Failed to match oldKronaFolder');
  process.exit(1);
}
content = content.replace(oldKronaFolder, newKronaFolder);

if (isCrlf) {
  content = content.replace(/\n/g, '\r\n');
}

fs.writeFileSync('templates/report_its.ejs', content, 'utf-8');
console.log('Successfully written templates/report_its.ejs');
