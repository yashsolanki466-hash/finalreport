import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs-extra';
import XLSX from 'xlsx';
import { parseProjectData } from './dataParser.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixtureDir = path.join(__dirname, '..', 'fixtures', 'minimal_project');

describe('parseProjectData', () => {
  it('parses minimal fixture metadata', async () => {
    const data = await parseProjectData(fixtureDir);
    assert.equal(data.project_id, 'DEMO-001');
    assert.equal(data.project_pi, 'Dr. Example');
    assert.deepEqual(data.samples, ['S1', 'S2']);
    assert.ok(data.total_genes >= 2);
  });

  it('parses pathway and GO distribution correctly with numeric count matching and sorting', async () => {
    const tempProjectDir = path.join(__dirname, '..', 'fixtures', 'temp_test_project');
    await fs.ensureDir(tempProjectDir);

    // Create required folders
    const pathwayDir = path.join(tempProjectDir, '07_Significant_DGE_pathways');
    const goDir = path.join(tempProjectDir, '06_Significant_DGE_GO');
    await fs.ensureDir(pathwayDir);
    await fs.ensureDir(goDir);

    // Create a mock metadata.json
    await fs.writeJson(path.join(tempProjectDir, 'metadata.json'), {
      project_id: 'TEMP-001',
      samples: ['S1', 'S2']
    });

    // Create a mock KEGG pathway file
    // Note: the count_col alias list includes: ['count', 'Count', 'Gene Count', 'genes']
    // We add a 'genes' column with string values (to test numeric count matching)
    // and a 'Count' column with actual counts.
    const pathwayWb = XLSX.utils.book_new();
    const pathwayWs = XLSX.utils.json_to_sheet([
      { 'Level 1 Category': 'Metabolism', 'Level 2 Sub-Category': 'Carbohydrate metabolism', 'genes': 'AT1G01010', 'Count': 15 },
      { 'Level 1 Category': 'Metabolism', 'Level 2 Sub-Category': 'Energy metabolism', 'genes': 'AT1G01020', 'Count': 5 },
      { 'Level 1 Category': 'Genetic Information Processing', 'Level 2 Sub-Category': 'Translation', 'genes': 'AT1G01030', 'Count': 25 }
    ]);
    XLSX.utils.book_append_sheet(pathwayWb, pathwayWs, 'Sheet1');
    await XLSX.writeFile(pathwayWb, path.join(pathwayDir, 'kegg_pathways.xlsx'));

    // Create a mock GO distribution file (z2_sigDGE_GO_Statistics.txt)
    const goContent = [
      'COMBINATION\tSigDGE\tSqGO\tBP\tCC\tMF',
      'Comparison1\t4\t2\t0\t1\t0',
      'Comparison2\t10\t5\t3\t1\t4'
    ].join('\n');
    await fs.outputFile(path.join(goDir, 'z2_sigDGE_GO_Statistics.txt'), goContent);

    try {
      const data = await parseProjectData(tempProjectDir);

      // Verify pathway stats: should be sorted by count descending (Translation (25) -> Carbohydrate (15) -> Energy (5))
      assert.equal(data.pathway_stats.length, 3);
      assert.equal(data.pathway_stats[0].level2, 'Translation');
      assert.equal(data.pathway_stats[0].count, 25);
      assert.equal(data.pathway_stats[1].level2, 'Carbohydrate metabolism');
      assert.equal(data.pathway_stats[1].count, 15);
      assert.equal(data.pathway_stats[2].level2, 'Energy metabolism');
      assert.equal(data.pathway_stats[2].count, 5);

      // Verify GO distribution stats parsed from the text file
      assert.equal(data.go_distribution.length, 2);
      assert.equal(data.go_distribution[0].combination, 'Comparison1');
      assert.equal(data.go_distribution[0].sig_dge, 4);
      assert.equal(data.go_distribution[0].sq_go, 2);
      assert.equal(data.go_distribution[0].bp, 0);
      assert.equal(data.go_distribution[0].cc, 1);
      assert.equal(data.go_distribution[0].mf, 0);

      assert.equal(data.go_distribution[1].combination, 'Comparison2');
      assert.equal(data.go_distribution[1].sig_dge, 10);
      assert.equal(data.go_distribution[1].sq_go, 5);
      assert.equal(data.go_distribution[1].bp, 3);
      assert.equal(data.go_distribution[1].cc, 1);
      assert.equal(data.go_distribution[1].mf, 4);


    } finally {
      // Clean up
      await fs.remove(tempProjectDir);
    }
  });

  it('falls back to auto-discovering lane map files if wetLabData lane_mapping has empty rows', async () => {
    const tempProjectDir = path.join(__dirname, '..', 'fixtures', 'temp_test_lane_project');
    await fs.ensureDir(tempProjectDir);

    // Create a mock metadata.json
    await fs.writeJson(path.join(tempProjectDir, 'metadata.json'), {
      project_id: 'LANE-TEST',
      samples: ['S1', 'S2']
    });

    // Create wet_lab_data.json with empty lane_mapping rows
    await fs.writeJson(path.join(tempProjectDir, 'wet_lab_data.json'), {
      project_id: 'LANE-TEST',
      lane_mapping: {
        headers: ['Lane id', 'Sample name', 'Lane id', 'Sample name', 'Lane id', 'Sample name'],
        rows: []
      }
    });

    // Create a mock LANE.csv file
    const laneCsvContent = [
      'Lane id,Sample name',
      '1,S1',
      '2,S2'
    ].join('\n');
    await fs.outputFile(path.join(tempProjectDir, 'LANE.csv'), laneCsvContent);

    try {
      const data = await parseProjectData(tempProjectDir);
      assert.ok(data.lane_mapping);
      assert.ok(data.lane_mapping.rows.length > 0);
      assert.equal(data.lane_mapping.rows[0][0], '1');
      assert.equal(data.lane_mapping.rows[0][1], 'S1');
      assert.equal(data.lane_mapping.rows[1][0], '2');
      assert.equal(data.lane_mapping.rows[1][1], 'S2');
    } finally {
      await fs.remove(tempProjectDir);
    }
  });

  it('parses 16S metagenome deliverables and compiles feature summary/alpha diversity correctly', async () => {
    const temp16sDir = path.join(__dirname, '..', 'fixtures', 'temp_test_16s_project');
    await fs.ensureDir(temp16sDir);

    // Create 16S deliverables folders
    const rawDataDir = path.join(temp16sDir, 'Data_deliverables', '00_Raw_Data');
    const cutadaptDir = path.join(temp16sDir, 'Data_deliverables', '01_Cutadapt_trimmed', 'Trimmed_reads_summary');
    const joinedDir = path.join(temp16sDir, 'Data_deliverables', '02_PE_Joined_and_filtered', 'PE_joined_filtered_reads_summary');
    const denoisedDir = path.join(temp16sDir, 'Data_deliverables', '03_Deblur_denoised_feature');
    const filteredDir = path.join(temp16sDir, 'Data_deliverables', '04_Deblur_filter_contam');
    const observedDir = path.join(temp16sDir, 'Data_deliverables', '08_Alpha_diversity', 'observed_otus_vector');
    const chaoDir = path.join(temp16sDir, 'Data_deliverables', '08_Alpha_diversity', 'chao1');
    const shannonDir = path.join(temp16sDir, 'Data_deliverables', '08_Alpha_diversity', 'shannon_vector');
    const aceDir = path.join(temp16sDir, 'Data_deliverables', '08_Alpha_diversity', 'ACE');
    const simpsonDir = path.join(temp16sDir, 'Data_deliverables', '08_Alpha_diversity', 'simpson_e');
    const taxonomyDir = path.join(temp16sDir, 'Data_deliverables', '05_Taxonomy_barplot');
    const betaDir = path.join(temp16sDir, 'Data_deliverables', '10_Beta_diversity', 'bray_curtis_distance_matrix');
    const heatmapSubDir = path.join(temp16sDir, 'Data_deliverables', '06_Feature_heatmap', 'heatmap_OTU3000');
    const heatmapSubDir300 = path.join(temp16sDir, 'Data_deliverables', '06_Feature_heatmap', 'heatmap_OTU300');

    await fs.ensureDir(rawDataDir);
    await fs.ensureDir(cutadaptDir);
    await fs.ensureDir(joinedDir);
    await fs.ensureDir(heatmapSubDir300);
    await fs.ensureDir(denoisedDir);
    await fs.ensureDir(filteredDir);
    await fs.ensureDir(observedDir);
    await fs.ensureDir(chaoDir);
    await fs.ensureDir(shannonDir);
    await fs.ensureDir(aceDir);
    await fs.ensureDir(simpsonDir);
    await fs.ensureDir(taxonomyDir);
    await fs.ensureDir(betaDir);
    await fs.ensureDir(heatmapSubDir);

    // Write mock stats files
    const mockDataStats = [
      'File Name\tType\tFormat\tReads\tBase Pairs\tAverage Length',
      '260161-S4_S115_R1_001.fastq.gz\tFASTQ\tDNA\t482,702\t145,293,302\t301',
      '260161-S4_S115_R2_001.fastq.gz\tFASTQ\tDNA\t482,702\t145,293,302\t301',
      '260161-S5_S116_R1_001.fastq.gz\tFASTQ\tDNA\t404,347\t121,708,447\t301',
      '260161-S5_S116_R2_001.fastq.gz\tFASTQ\tDNA\t404,347\t121,708,447\t301'
    ].join('\n');
    await fs.outputFile(path.join(rawDataDir, 'data_stats.txt'), mockDataStats);
    await fs.outputFile(path.join(cutadaptDir, 'per-sample-fastq-counts.tsv'), 'sample-id\tsequence-count\nSC-En\t187852\nS13-En\t139588\n');
    await fs.outputFile(path.join(joinedDir, 'per-samplefastq-counts.tsv'), 'sample-id\tsequence-count\nSC-En\t158258\nS13-En\t118422\n');
    await fs.outputFile(path.join(denoisedDir, 'sample-frequencydetail.csv'), 'sample-id,frequency\nSC-En,56747\nS13-En,48918\n');
    await fs.outputFile(path.join(filteredDir, 'sample-frequencydetail.csv'), 'sample-id,frequency\nSC-En,56655\nS13-En,48833\n');
    await fs.outputFile(path.join(observedDir, 'alpha-diversity.tsv'), 'sample-id\tobserved_features\nSC-En\t780\nS13-En\t607\n');

    await fs.outputFile(path.join(chaoDir, 'alphadiversity.tsv'), 'sample-id\tchao1\nSC-En\t781.62\nS13-En\t607.39\n');
    await fs.outputFile(path.join(shannonDir, 'alphadiversity.tsv'), 'sample-id\tshannon\nSC-En\t6.34\nS13-En\t5.17\n');
    await fs.outputFile(path.join(aceDir, 'alpha-diversity.tsv'), 'sample-id\tace\nSC-En\t782\nS13-En\t608\n');
    await fs.outputFile(path.join(simpsonDir, 'alphadiversity.tsv'), 'sample-id\tsimpson\nSC-En\t0.95\nS13-En\t0.92\n');

    await fs.outputFile(path.join(taxonomyDir, 'level-2_taxa.csv'), 'Phylum,SC-En,S13-En\nd__Bacteria;p__Firmicutes,9399,3059\nd__Bacteria;p__Proteobacteria,36698,38684\n');
    await fs.outputFile(path.join(taxonomyDir, 'level-2_relative_abundance.csv'), 'Phylum,SC-En,S13-En\nd__Bacteria;p__Firmicutes,0.20,0.08\nd__Bacteria;p__Proteobacteria,0.80,0.92\n');
    await fs.outputFile(path.join(betaDir, 'distancematrix.tsv'), '\tSC-En\tS13-En\nSC-En\t0\t0.73\nS13-En\t0.73\t0\n');
    await fs.outputFile(path.join(heatmapSubDir300, 'feature-tableheatmap.png'), 'mock image content 300');
    await fs.outputFile(path.join(heatmapSubDir, 'feature-tableheatmap.png'), 'mock image content 3000');
    await fs.outputFile(path.join(temp16sDir, 'Data_deliverables', '08_Alpha_diversity', 'alpha_diversity_plot.pdf'), 'mock pdf content');
    await fs.outputFile(path.join(temp16sDir, 'Data_deliverables', '08_Alpha_diversity', 'alpha_diversity_plot.png'), 'mock png content');

    // Create mock HTML interactive deliverables
    await fs.outputFile(path.join(taxonomyDir, 'index.html'), 'mock html');
    const rarefactionDir = path.join(temp16sDir, 'Data_deliverables', '09_Rarefaction_curve');
    await fs.ensureDir(rarefactionDir);
    await fs.outputFile(path.join(rarefactionDir, 'index.html'), 'mock html');
    const pcoaHtmlDir = path.join(temp16sDir, 'Data_deliverables', '10_Beta_diversity', 'bray_curtis_emperor');
    await fs.ensureDir(pcoaHtmlDir);
    await fs.outputFile(path.join(pcoaHtmlDir, 'index.html'), 'mock html');
    const kronaDir = path.join(temp16sDir, 'Data_deliverables', '11_Krona_graph');
    await fs.ensureDir(kronaDir);
    await fs.outputFile(path.join(kronaDir, 'index.html'), 'mock html');

    try {
      // Run parser - it should auto-detect 16S deliverables
      const data = await parseProjectData(temp16sDir);

      assert.equal(data.service_type, '16S Metagenome Sequencing & Analysis');
      assert.equal(data.platform, 'Illumina Miseq platform');
      assert.equal(data.read_length, '2 X 300 PE');
      assert.equal(data.data_throughput, '~1,00,000 reads/sample');

      // Verify raw stats
      assert.equal(data.metagenome_raw_stats?.length, 2);
      assert.equal(data.metagenome_raw_stats[0].sample_id, 'S4');
      assert.equal(data.metagenome_raw_stats[0].pe_seq, '482,702');
      assert.equal(data.metagenome_raw_stats[0].total_reads, '965,404');
      assert.equal(data.metagenome_raw_stats[0].avg_len, '301');
      assert.equal(data.metagenome_raw_stats[0].data_bp, '290,586,604');
      assert.equal(data.metagenome_raw_stats[0].data_mb, '290.59');

      assert.equal(data.metagenome_raw_stats[1].sample_id, 'S5');
      assert.equal(data.metagenome_raw_stats[1].pe_seq, '404,347');
      assert.equal(data.metagenome_raw_stats[1].total_reads, '808,694');
      assert.equal(data.metagenome_raw_stats[1].avg_len, '301');
      assert.equal(data.metagenome_raw_stats[1].data_bp, '243,416,894');
      assert.equal(data.metagenome_raw_stats[1].data_mb, '243.42');

      // Verify naturally sorted Feature Summary (S13-En first, then SC-En)
      assert.equal(data.metagenome_feature_summary?.length, 2);
      assert.equal(data.metagenome_feature_summary[0].sample_id, 'S13-En');
      assert.equal(data.metagenome_feature_summary[0].pe_seq, '139588');
      assert.equal(data.metagenome_feature_summary[0].joined_filtered, '118422');
      assert.equal(data.metagenome_feature_summary[0].denoised, '48918');
      assert.equal(data.metagenome_feature_summary[0].filtered_seq, '48833');
      assert.equal(data.metagenome_feature_summary[0].filtered_features, '607');

      assert.equal(data.metagenome_feature_summary[1].sample_id, 'SC-En');
      assert.equal(data.metagenome_feature_summary[1].pe_seq, '187852');
      assert.equal(data.metagenome_feature_summary[1].joined_filtered, '158258');
      assert.equal(data.metagenome_feature_summary[1].denoised, '56747');
      assert.equal(data.metagenome_feature_summary[1].filtered_seq, '56655');
      assert.equal(data.metagenome_feature_summary[1].filtered_features, '780');

      // Verify naturally sorted Alpha Diversity (S13-En first, then SC-En)
      assert.equal(data.metagenome_alpha_diversity?.length, 2);
      assert.equal(data.metagenome_alpha_diversity[0].sample_id, 'S13-En');
      assert.equal(data.metagenome_alpha_diversity[0].chao1, '607.39');
      assert.equal(data.metagenome_alpha_diversity[0].shannon, '5.17');
      assert.equal(data.metagenome_alpha_diversity[0].observed_features, '607');

      assert.equal(data.metagenome_alpha_diversity[1].sample_id, 'SC-En');
      assert.equal(data.metagenome_alpha_diversity[1].chao1, '781.62');
      assert.equal(data.metagenome_alpha_diversity[1].shannon, '6.34');
      assert.equal(data.metagenome_alpha_diversity[1].observed_features, '780');

      // Verify Image Discovery scanned 1 level deep inside subfolder and prioritized heatmap_OTU3000
      assert.ok(data.metagenome_heatmap_src?.replace(/\\/g, '/').endsWith('heatmap_OTU3000/feature-tableheatmap.png'));
      assert.equal(data.metagenome_heatmap_cutoff, '3000');

      // Verify custom heatmap selection override
      const data300 = await parseProjectData(temp16sDir, { heatmap: '300' }, 'report_16s');
      assert.ok(data300.metagenome_heatmap_src?.replace(/\\/g, '/').endsWith('heatmap_OTU300/feature-tableheatmap.png'));
      assert.equal(data300.metagenome_heatmap_cutoff, '300');

      // Verify PNG priority over PDF for alpha diversity plot
      assert.ok(data.metagenome_alpha_plot_src?.replace(/\\/g, '/').endsWith('08_Alpha_diversity/alpha_diversity_plot.png'));

      // Verify Beta matrix and Taxonomy Phylum / Relative Abundance
      assert.ok(data.metagenome_taxonomy_distribution);
      assert.equal(data.metagenome_taxonomy_distribution.rows.length, 2);
      assert.ok(data.metagenome_relative_abundance);
      assert.equal(data.metagenome_relative_abundance.rows.length, 2);
      assert.ok(data.metagenome_beta_matrix);
      assert.equal(data.metagenome_beta_matrix.rows.length, 2);

      // Verify interactive HTML relative paths
      assert.equal(data.metagenome_phylum_html_src, 'Data_deliverables/05_Taxonomy_barplot/index.html');
      assert.equal(data.metagenome_rarefaction_html_src, 'Data_deliverables/09_Rarefaction_curve/index.html');
      assert.equal(data.metagenome_pcoa_html_src, 'Data_deliverables/10_Beta_diversity/bray_curtis_emperor/index.html');
      assert.equal(data.metagenome_krona_html_src, 'Data_deliverables/11_Krona_graph/index.html');

    } finally {
      await fs.remove(temp16sDir);
    }
  });

  it('parses Feature_summary.csv directly without N/A for Sample-10', async () => {
    const tempDir = path.join(__dirname, '..', 'fixtures', `temp_test_16s_feat_${Date.now()}`);
    try {
      const hqDir = path.join(tempDir, '01_Hqdata');
      await fs.ensureDir(hqDir);

      const csvContent = `SampleID\tPE seq\tJoined filtered reads\tdenoised sequenced (belonging to OTUs)\tFiltered sequences* (belonging to OTUs)\tFiltered feature count/OTUs
Sample-10\t764919\t670523\t366412.0\t365965.0\t457
Sample-1\t1123288\t774263\t437110.0\t434498.0\t715`;
      await fs.outputFile(path.join(hqDir, 'Feature_summary.csv'), csvContent);

      const data = await parseProjectData(tempDir, undefined, 'report_16s');
      assert.ok(data.metagenome_feature_summary);
      assert.equal(data.metagenome_feature_summary.length, 2);
      // Verify natural sort order: Sample-1 first, then Sample-10
      assert.equal(data.metagenome_feature_summary[0].sample_id, 'Sample-1');
      assert.equal(data.metagenome_feature_summary[0].pe_seq, '1123288');
      assert.equal(data.metagenome_feature_summary[0].joined_filtered, '774263');
      assert.equal(data.metagenome_feature_summary[0].denoised, '437110.0');

      assert.equal(data.metagenome_feature_summary[1].sample_id, 'Sample-10');
      assert.equal(data.metagenome_feature_summary[1].pe_seq, '764919');
      assert.equal(data.metagenome_feature_summary[1].joined_filtered, '670523');
      assert.equal(data.metagenome_feature_summary[1].denoised, '366412.0');
      assert.equal(data.metagenome_feature_summary[1].filtered_seq, '365965.0');
      assert.equal(data.metagenome_feature_summary[1].filtered_features, '457');
    } finally {
      await fs.remove(tempDir);
    }
  });

  it('parses headerless deblur sample-frequencydetail.csv without treating Sample-10 as header', async () => {
    const tempDir = path.join(__dirname, '..', 'fixtures', `temp_test_16s_headerless_${Date.now()}`);
    try {
      const cutadaptDir = path.join(tempDir, 'Data_deliverables', '01_Cutadapt_trimmed', 'Trimmed_reads_summary');
      const joinedDir = path.join(tempDir, 'Data_deliverables', '02_PE_Joined_and_filtered', 'PE_joined_filtered_reads_summary');
      const denoisedDir = path.join(tempDir, 'Data_deliverables', '03_Deblur_denoised_feature');
      const filteredDir = path.join(tempDir, 'Data_deliverables', '04_Deblur_filter_contam');
      const observedDir = path.join(tempDir, 'Data_deliverables', '08_Alpha_diversity', 'observed_otus_vector');

      await fs.ensureDir(cutadaptDir);
      await fs.ensureDir(joinedDir);
      await fs.ensureDir(denoisedDir);
      await fs.ensureDir(filteredDir);
      await fs.ensureDir(observedDir);

      await fs.outputFile(path.join(cutadaptDir, 'per-sample-fastq-counts.tsv'), 'sample-id\tsequence-count\nSample-10\t764919\nSample-1\t1123288\n');
      await fs.outputFile(path.join(joinedDir, 'per-samplefastq-counts.tsv'), 'sample-id\tsequence-count\nSample-10\t670523\nSample-1\t774263\n');
      // Notice: QIIME2 deblur sample-frequencydetail.csv has NO header row!
      await fs.outputFile(path.join(denoisedDir, 'sample-frequencydetail.csv'), 'Sample-10,366412.0\nSample-1,437110.0\n');
      await fs.outputFile(path.join(filteredDir, 'sample-frequencydetail.csv'), 'Sample-10,365965.0\nSample-1,434498.0\n');
      await fs.outputFile(path.join(observedDir, 'alpha-diversity.tsv'), 'id\tobserved_otus\nSample-10\t457\nSample-1\t715\n');

      const data = await parseProjectData(tempDir, { client_org: 'Soil/Rhizosphere & Susceptible variety', otuCutoff: '500' }, 'report_16s');
      assert.ok(data.metagenome_feature_summary);
      assert.equal(data.metagenome_feature_summary.length, 2);

      const s10 = data.metagenome_feature_summary.find((r: any) => r.sample_id === 'Sample-10');
      assert.ok(s10, 'Sample-10 must be present');
      assert.equal(s10.pe_seq, '764919');
      assert.equal(s10.joined_filtered, '670523');
      assert.equal(s10.denoised, '366412.0');
      assert.equal(s10.filtered_seq, '365965.0');
      assert.equal(s10.filtered_features, '457');

      // Verify client_org sanitized to INDIA
      assert.equal(data.client_org, 'INDIA');

      // Verify otuCutoff override reflected
      assert.equal(data.metagenome_heatmap_cutoff, '500');
    } finally {
      await fs.remove(tempDir);
    }
  });
});

