Project details 

Intriem 

Raw data stats 

Info same 

Feature summary 

echo -e "SampleID\tPE seq\tJoined filtered reads\tdenoised sequenced (belonging to OTUs)\tFiltered sequences* (belonging to OTUs)\tFiltered feature count/OTUs" > Feature_summary.csv 

paste <(awk 'NR != 1 {print $1"\t"$2}' 

Data_deliverables/01_Cutadapt_trimmed/Trimmed_reads_summary/per-sample-fastq-counts.tsv | sort -k1 | awk '{print $1,$2}') \ 

<(awk -F'\t' 'NR != 1 {print $1,$2}' Data_deliverables/02_PE_Joined_and_filtered/PE_joined_filtered_reads_summary/per-samplefastq-counts.tsv | sort -k1 | awk '{print $2}') \ 

<(awk -F',' '{print $1,$2}' Data_deliverables/03_Deblur_denoised_feature/sample-frequencydetail.csv | sort -k1 | awk '{print $2}') \ 

<(awk -F',' '{print $1,$2}' Data_deliverables/04_Deblur_filter_contam/sample-frequencydetail.csv |sort -k1 | awk '{print $2}') \ 

<(awk -F'\t' 'NR != 1 {print $1,$2}' 

Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha-diversity.tsv | sort -k1 | awk '{print $2}') >>Feature_summary.csv 

## Taxonomy Distribution: 

fle:///C:/Aharnisha/16s/22.06.26/260187/05_Taxonomy_barplot/index.html 

## **Table 1: Taxonomy distribution at Phylum level** 

"C:\Aharnisha\16s\22.06.26\260187\05_Taxonomy_barplot\level-2_taxa.csv" 

## **Table 2: Relative abundance at Phylum level** 

**"C:\Aharnisha\16s\22.06.26\260187\05_Taxonomy_barplot\level-2_relative_abundance.csv"** 

## **Heatmap** 

"C:\Aharnisha\16s\22.06.26\260187\06_Feature_heatmap\heatmap_OTU3000\feature-tableheatmap.png" 

## **Alpha diversity** 

echo -e "SampleID\tchao1\tshannon_entropy\tobserved_features\tACE\tsimpson_e" > Alpha_diversity.csv 

paste <(awk 'NR != 1 {print $1"\t"$2}' Data_deliverables/08_Alpha_diversity/chao1/alphadiversity.tsv | sort -k1n) \ 

<(awk 'NR != 1 {print $1"\t"$2}' Data_deliverables/08_Alpha_diversity/shannon_vector/alphadiversity.tsv |sort -k1n) \ 

<(awk 'NR != 1 {print $1"\t"$2}' 

Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha-diversity.tsv | sort -k1n) \ 

<(awk 'NR != 1 {print $1"\t"$2}' Data_deliverables/08_Alpha_diversity/ACE/alpha-diversity.tsv | sort -k1n) \ 

<(awk 'NR != 1 {print $1"\t"$2}' Data_deliverables/08_Alpha_diversity/simpson_e/alphadiversity.tsv | sort -k1n) |cut -f1,2,4,6,8,10 -d$'\t'>> Alpha_diversity.csv 

Alpha diversity Plot 

"C:\Aharnisha\16s\22.06.26\260187\08_Alpha_diversity\alpha_diversity_plot.pdf" 

Rare fraction 

"C:\Aharnisha\16s\22.06.26\260187\09_Rarefaction_curve\index.html" 

Betadiversity 

## **Table 3: Bray Curtis Distance matrix** 

"C:\Aharnisha\16s\22.06.26\260187\10_Beta_diversity\bray_curtis_distance_matrix\distancematrix.tsv" fle:///C:/Aharnisha/16s/22.06.26/260187/10_Beta_diversity/bray_curts_emperor/index.html 

krona 

"C:\Aharnisha\16s\22.06.26\260187\11_Krona_graph\index.html" 

