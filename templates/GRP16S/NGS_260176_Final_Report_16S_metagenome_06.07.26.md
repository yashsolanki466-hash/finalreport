Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : NGS-260176 | Date: 06-07-26 

## **NGS_260176** 

# **Final Report of** 

# **16S Metagenome Genome Sequencing** 

# **& Analysis on** 

# **Illumina Platform** 

### **Submitted to:** 

### **Sudharson Narayanan** 

### **Symbiont Life Sciences** 

### **India** 

Submitted by: 

#### **Unigenome** 

A life sciences division of Unipath Specialty Laboratory Ltd. 

3<sup>rd</sup> Floor, PASL House **|** Beside Sahjanand College **|** Panjara pol, Ambawadi, Ahmedabad – 380015 **|** Gujarat, India **|** Tel :- +91-79-66197701 <u>genomics@unipath.in</u> **|** <u>www.unigenom  e.in</u> 

Unigenome | Confidential Restricted use only 

1 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : NGS-260176 | Date: 06-07-26 

||**Table of Contents**<br>|
|---|---|
|1.<br>Pro|ject Details:..................................................................................................................................4|
|2.<br>Sa|mple Details:.................................................................................................................................4|
|3.<br>Me<br>|thods:........................................................................................................................................... 4<br>|
|3.1|Isolation and Quantitative analysis of DNA:...............................................................................4|
|3.2|Preparation of library:..................................................................................................................4|
|3.3|Quantity and quality check (QC) of library on Agilent Tape Station 4150:................................5|
|3.4|Cluster Generation and Sequencing:............................................................................................5|
|4.<br>Re|sults:.............................................................................................................................................5|
|4.1|DNA QC on 1.8% agarose gel.....................................................................................................5|
|4.2|Quantification by using Qubit® 4.0 Fluorometer........................................................................6|
|5.<br>Qu|antity and quality check (QC) of library on Agilent Tape Station 4150......................................6|
|5.1<br>D100|TapeStation 4150 profiles of library loaded in Agilent High Sensitivity<br>0ScreenTape®:..................................................................................................................................6|
|6.<br>We|tlab inference:..............................................................................................................................6|
|7.<br>Da|ta Generation................................................................................................................................7|
|8.<br>Bio|informatics Analysis....................................................................................................................8|
|8.1|QIIME2 Overview and steps for 16S analysis.............................................................................8|
|8.2|Taxonomy Analysis....................................................................................................................10|
|8.2|.1<br>Feature summary........................................................................................................................10|
|8.2|.2<br>Taxonomy Distribution:.............................................................................................................11|
|8.3|Feature/OTU heatmap:...............................................................................................................15|
|8.4|α-Diversity................................................................................................................................. 16|
|8.5|Rarefaction plot..........................................................................................................................17|
|8.6|Krona graph...............................................................................................................................18|
|8.7|Taxonomy Analysis....................................................................................................................19|
|8.7|.1<br>Feature summary........................................................................................................................19|
|8.7|.2<br>Taxonomy Distribution:.............................................................................................................20|
|8.8|Feature/OTU heatmap:...............................................................................................................24|
|8.9|α-Diversity................................................................................................................................. 25|
|8.10|Rarefaction plot..........................................................................................................................26|
|8.11|Beta Diversity............................................................................................................................27|
|8.12|Krona graph...............................................................................................................................29|
|8.13|Taxonomy Analysis....................................................................................................................30|
|8.1|3.1<br>Feature summary...................................................................................................................30|
|8.1|3.2<br>Taxonomy Distribution:........................................................................................................31|



Unigenome | Confidential 

2 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

|NGS-260176 | Date: 06-07-26<br>|
|---|



|8.14|Feature/OTU heatmap:...............................................................................................................35|
|---|---|
|8.15|α-Diversity................................................................................................................................. 36|
|8.16|Rarefaction plot..........................................................................................................................37|
|8.17|Beta Diversity............................................................................................................................38|
|8.18|Krona graph...............................................................................................................................40|
|8.19|Taxonomy Analysis....................................................................................................................41|
|8.1|9.1<br>Feature summary...................................................................................................................41|
|8.1|9.2<br>Taxonomy Distribution:........................................................................................................42|
|8.20|Feature/OTU heatmap:...............................................................................................................46|
|8.21|α-Diversity................................................................................................................................. 47|
|8.22|Rarefaction plot..........................................................................................................................48|
|8.23|Beta Diversity............................................................................................................................49|
|8.24|Krona graph...............................................................................................................................51|
|8.25|Taxonomy Analysis....................................................................................................................52|
|8.2|5.1<br>Feature summary...................................................................................................................52|
|8.2|5.2<br>Taxonomy Distribution:........................................................................................................53|
|8.26|Feature/OTU heatmap:...............................................................................................................57|
|8.27|α-Diversity................................................................................................................................. 58|
|8.28|Rarefaction plot..........................................................................................................................59|
|8.29|Beta Diversity............................................................................................................................60|
|8.30|Krona graph...............................................................................................................................62|
|9.<br>Dat|a Deliverables............................................................................................................................63|
|10.<br>Ref|erence:.......................................................................................................................................68|



Unigenome | Confidential 

3 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOME : 

NGS-260176 | Date: 06-07-26 

|**Service Type**|16s Sequencing & Analysis on Illumina Platforms|
|---|---|
|**Platform**|Illumina Miseq platform|
|**Read Length**|2 X 300 PE|
|**Data**|~0.1 M reads/sample|



##### **1. Project Details:** 

##### **2. Sample Details:** 

|**Type of Sample**|ENV|
|---|---|
|**No. of Samples**|8|
|**Sample Name**|C1, C2, C3, C4, C5, C6, C7 and C8.|
|**Shipping condition**|NA|
|**No. Of libraries prepared**|8|



##### **3. Methods:** 

##### **3.1 Isolation and Quantitative analysis of DNA:** 

DNA was extracted from ENV Samples using CTAB DNA extraction method. DNA quantity was measured using Qubit® 4.0 fluorometer and DNA sample was amplified using V3-V4 primer set and analyzed by gel electrophoresis. 

##### **3.2 Preparation of library:** 

The V3-V4 (Product size ~459bp) region of 16s RNA gene was amplified using specific primers. PCR amplified product will be re-amplified using specific V3-F and V4-R primers with overhang adapter via PCR. 

##### **V3-F =16S Amplicon PCR Forward Primer** 

Unigenome | Confidential Restricted use only 

4 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

TCGTCGGCAGCGTCAGATGTGTATAAGAGACAGCCTACGGGNGGCWGCAG 

##### **V4-R =16S Amplicon PCR Reverse Primer** 

GTCTCGTGGGCTCGGAGATGTGTATAAGAGACAGGACTACHVGGGTATCTAATCC Afterwards, PCR products were purified by using Ampure XP beads. The purified amplicons were subjected to index PCR using Nextera XT indices kit. The resulting indexed amplicons were purified using AmPure XP beads and checked on Agilent tapestation. Libraries were quantified using Qubit HS and qPCR mix pooled together for sequencing. 

##### **3.3 Quantity and quality check (QC) of library on Agilent Tape Station 4150:** 

The amplified libraries pooled together (C1, C2, C3, C4, C5, C6, C7 and C8). and analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape® as per manufacturer's instructions. 

##### **3.4 Cluster Generation and Sequencing:** 

The pooled PCR products (library) were loaded on sequencer for cluster generation by hybridization onto the oligonucleotide-coated surface of the flowcell. Immobilized DNA template copies were amplified by bridge amplification to generate clonal DNA clusters. Sequencing was performed using PE300 kit for sequencing of 16S sequencing on Miseq platform. 

##### **4. Results:** 

|**Lane**<br>**id**|**Sample name**|
|---|---|
|**1**|C1|
|**2**|C2|
|**3**|C3|
|**4**|C4|
|**5**|C5|
|**6**|C6|
|**7**|C7|
|**8**|C8|
|**L**|100bpDNA Ladder|



Unigenome | Confidential Restricted use only 

5 





Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

##### **Results:** 

NGS-260176 | Date: 06-07-26 **<u>NC</u>** <u>Non-template control</u> 

##### **4.1 DNA QC on 1.8% agarose gel** 



**Figure 1: QC on 1.8 % agarose gel** 

##### **4.2 Quantification by using Qubit® 4.0 Fluorometer** 

|**S.**<br>**N**|**Sample ID**|**DNA Concentration (ng/µl)**|**DNA Volume (µl )**|**DNA Yield (µg)**|**Remarks**|
|---|---|---|---|---|---|
|**1**|**C1**|1.2|30|0.04|QC PASS|
|**2**|**C2**|2.5|30|0.08|QC PASS|
|**3**|**C3**|2.1|15|0.03|QC PASS|
|**4**|**C4**|1.9|30|0.06|QC PASS|
|**5**|**C5**|2.66|30|0.08|QC PASS|
|**6**|**C6**|2.99|30|0.09|QC PASS|
|**7**|**C7**|2.55|30|0.08|QC PASS|
|**8**|**C8**|3.5|30|0.11|QC PASS|



Unigenome | Confidential Restricted use only 

6 



<!-- Start of picture text -->
_s& UN IG — SNOM<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 

##### **5. Quantity and quality check (QC) of library on Agilent Tape Station 4150** 

##### **5.1 TapeStation 4150 profiles of library loaded in Agilent High Sensitivity D1000ScreenTape®:** 



<!-- Start of picture text -->
f e Ps<br>000<br>= on<br>5m<br>&<br>5 20m<br>s<br>§ Sae<br>al al Jd oa adda ad al ml<br>Sample Table<br>DC<br><!-- End of picture text -->

**Figure 2: TapeStation profiles of 16s Pool (C1, C2, C3, C4, C5, C6, C7 and C8).** 

##### **6. Wetlab inference:** 

- The libraries were prepared from the samples by using Nextera XT Indices kit. 

- The average size of library is 616bp for Pool (C1, C2, C3, C4, C5, C6, C7 and C8). 

- The libraries were sequenced on Illumina Miseq platform (2 x 300 bp chemistry) to generate ~0.1 M reads/sample. 

##### **7. Data Generation** 

The data statistics of the reads obtained for each sample is provided in the below Table. 

**Table 1: Raw reads data statistics** 

|**Sample ID**|**PE seq**|**Total reads (R1+R2)**|**Avg. read len(bp)**|**Data (bp)**|**Data (MB)**|
|---|---|---|---|---|---|
|**C1**|406438|812876|301|24467567<br>6|244.68|
|**C2**|458272|916544|301|27587974<br>4|275.88|
|**C3**|345274|690548|301|20785494<br>8|207.85|



Unigenome | Confidential 

7 

Restricted use only 

|Lab Facility: 2A,3A<br>Gujarat <br>**C4**|,3B PASL -Hou<br> <br>448776|se, Beside Sahjanand college,<br> Ph+91-79-49006800 | WhatsA<br>897552|Opposite Kamdenu Complex, Panjarapole, Am<br>pp: 6356005900 | Email:info@unigenome.in<br>301<br>27016315<br>2<br>_sUNI<br>Y<br>Leading Gen<br>A Div|bawadi, Ahmedabad-380015,<br>| Website: www.unigenome.in<br>NGS-260176|Date: 06-07-26<br>270.16<br>GENOME:<br>omic Innovations<br>ision of USLL|
|---|---|---|---|---|
|**C5**|527756|1055512|301<br>317709112|317.71|
|**C6**|681067|1362134|301<br>41000233<br>4|410.00|
|**C7**|493419|986838|301<br>29703823<br>8|297.04|
|**C8**|509943|1019886|301<br>30698568<br>6|306.99|



**Reads are provided in data deliverables folder “** **_00_Raw_data_ ”. Data was filtered to remove adapter and low-quality reads. Clean high quality (HQ) reads thus obtained was used for analysis.** 

##### **8. Bioinformatics Analysis** 

##### **8.1 QIIME2 Overview and steps for 16S analysis** 

<mark>Data was subjected to analysis by QIIME 2, which is an open-source microbiome data science platform. It is improved version of QIIME and it provides new features for analysis of the next generation of microbiome research. Q</mark> IIME 2 is developed based on a plugin architecture that allows third parties to contribute functionality. QIIME 2 plugins exist for latest generation tools for 

Unigenome | Confidential Restricted use only 

8 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

sequence quality control from different sequencing platforms, taxonomy assignment, and phylogenetic insertion, that quantitatively improve results over QIIME and other tools. Plugins also support qualitatively new functionality including microbiome paired sample and time series analysis, critical for studying the impact of treatment on the microbiome, and for machine learning, including the ability to save trained models and apply them to new data and to interrogate models to identify important microbiome features. QIIME 2 provides many new interactive visualization tools facilitating exploratory analyses and result reporting. 

**Table 2: QIIME2 plugins used for Analysis** 

|**Plugin**|**Function**|
|---|---|
|**demux**|Plugin for demultiplexing & viewing sequence quality|
|**cutadapt**|Plugin for removing adapter sequences, primers, and other<br>unwanted sequence from sequence data|
|**vsearch**|Plugin for joining paired-end clustering and dereplicating with<br>vsearch|
|**quality-filter**|Plugin for PHRED-based filtering and trimming|
|**deblur**|Plugin for sequence quality control with Deblur|
|**feature-table**|Plugin for working with sample by feature tables|
|**feature-classifier**|Plugin for taxonomic classification|
|**taxa**|plugin provides functionality for working with and visualizing<br>taxonomic annotations of features|
|**fragment-insertion**|Plugin for extending phylogenies.|
|**diversity**|Plugin for exploring community diversity|
|**Q2-krona**|Plugin for plotting krona graph|



**Below described are the steps executed during analysis through QIIME:** 

1. <mark>Importing of demultiplexed paired-end fastq data as QIIME 2 artifacts</mark> 

2. <mark>Joining of forward and reverse reads into single sequence</mark> 

3. <mark>Filtering of joined reads based on quality to remove low-quality reads</mark> 

4. <mark>Denoising the reads to correct it and get amplicon sequence variants (ASVs) with a 16S</mark> 

Unigenome | Confidential 

9 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in <u>_s UNIGENOM= :</u> 

NGS-260176 | Date: 06-07-26 <mark>reference (88% OTUs from Greengenes 138) as a positive filter. The reference is only used to assess whether each sequence is likely to be 16S by a local alignment using SortMeRNA with a permissive e-value; the reference is not used to characterize the sequences</mark> 

5. <mark>Assigning taxonomy to ASVs against V3-V4 region of SILVA 138 database. Here, "classifysklearn" was used which is a pre-fitted sklearn-based taxonomy classifier</mark> 

6. <mark>Filtration of feature table to remove rare variants and contaminant (mitochondria) and unclassified ASVs as obtained after taxonomy assignment</mark> 

7. <mark>Generating stacked barchart of taxa relative abundances</mark> 

8. <mark>OTU heatmap generation at genus level</mark> 

9. <mark>Building a tree with SEPP method for placing short sequences into a reference phylogenetic tree</mark> 

10. <mark>Generating rarefaction curves to determine whether sufficient sequencing is done or not.</mark> 

11. <mark>Calculating alpha and beta diversity metrics (if more than 2 samples)</mark> 

12. <mark>Krona graph was then plotted using feature table and taxa information.</mark> 

#### **<mark>Group 1: C1 and C8 Analysis</mark>** 

##### **8.2 Taxonomy Analysis** 

##### **8.2.1 Feature summary** 

**Table 3: Feature summary** 

Unigenome | Confidential 

10 

Restricted use only 

||||Y|sUNIG<br><br>Leading Genomic<br>A Division|NOME:<br> Innovations<br>of USLL|
|---|---|---|---|---|---|
|Lab Facility: 2A,<br>Gujarat|3A,3B PASL -H<br>|ouse, Beside Sahjanand<br> Ph+91-79-49006800|college, Opposite Kamdenu C<br>| WhatsApp: 6356005900 | E<br>|omplex, Panjarapole, Ambawa<br>mail:info@unigenome.in | Webs<br>NGS-<br>|di, Ahmedabad-380015,<br>ite: www.unigenome.in<br>260176 | Date: 06-07-26<br>|
|**Sample ID**|**PE seq**|**Joined filtered**<br>**reads**|**denoised sequenced**<br>**(belonging to**<br>**OTUs)**|**Filtered sequences***<br>**(belonging to**<br>**OTUs)**|**Filtered**<br>**feature**<br>**count/OTUs**|
|**C1**|397611|377553|233516|228612|1920|
|**C8**|489832|466447|192063|180133|9267|



<mark>*Filtered sequences: Total sequences belonging to features remained after removing features consisting of single sequences as well as having mitochondrial hits.</mark> 

<mark>*Filtered feature count: Number of features remained after removing features consisting of single sequences as well as having mitochondrial hits.</mark> 

**<mark>Further detail of above stats obtained can be found in data deliverables folders:</mark>** **_<mark>01 Cutadapt trimmed 02 PE Joined and filtered 03 Deblur denoised feature 04 deblur filter contam</mark>_** 

##### **8.2.2 Taxonomy Distribution:** 

<mark>Taxonomy distribution has been shown just of phylum level in the below mentioned graph and the table. However, complete taxonomy distribution at Phylum, Class, Order, Family, genus, species has been provided in data deliverables folder “</mark> **_<mark>05_Taxonomy_barplot</mark>_** ”. 

Unigenome | Confidential 

11 

Restricted use only 



<!-- Start of picture text -->
isa& — =<br>SYS —<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
100% [I ¢__Bacteriap_Proteobacteria d_Bacteria;p_MBNT15<br>| 4_Bacteria:p_Bacteroidota [BB 6__Bacteria:_Hydrogenedentes<br>20% 1) 4_Bacteria;p_Actinobacteriota [EB «_secteriaie_sumeriaeota<br>[BB d_Bacteriaip_Firmicutes [BB __Bacteria:p_Calditrichota<br>80% [Bl c_Archaeayp_Crenarchaeotac__Bacteriay_Acidobacteriota [Bl1) «_Bacteriayp_DeinococcotaBacteria; _Entotheonetiaeota<br>[By «_Acchaeaip_thermoplasmatota | 4_Bacteriaip_wrs.2<br>[BB c__sacteria;p_natj {7} 4_Bacteria;p_Methylomirabilota<br>70% (0)Mouc_Bacteria;p_saR324_clade(Marine_group_B)d_Bacteria:p_Planctomycetotane mys Ho Achaea_d_Bacteriap__Elusimicrobiota<br>1 4_Bacteria;p_Campilobacterota -<br>>60% d_Bacteria;p__Verrucomicrobiota TE[Bl _sacteriarp_Zmibacteriac_sacteria;p_rcp2-s4<br>s LB c_socteria;_ BB c_secteriaie_Forusze<br>s BB c_secteria;e_Gemmatimonadota [0 c__Bacteria:p_Acetothermia<br>3 [BB c_2ecteria;e_sdetiovibrionota<br>150% [7 4__Bacteriaip__Spirochaetota<br>rs [Bl 6__Bacteria;p_chiorofexi<br>2 |) 4_Bacteria:p_Fibrobacterota<br>s (9) ¢_Bacteria;p_Myxococcota<br>oa2 1) ¢_Bacteria;p_Desulfobacterota d_Bacteria:p_Margulsbacteria<br>40% [BB o_Bacteriain_cacis<br>| 4_Bacteria:p_Nitrospirota [EB «__Bacteria:p_Schekmanbacteria<br>30% [Bl d_Bacteria;p_Patescibacteria6__Bacteriaip_Latescibacterotad_Bacteria;p_Nitrospinota [Bl 6__Bacteriaip_Paucaat -<br>FI] BB s_Bacteria;p_Fusobacteriota<br>[BB — lod [0 c_Bacteria;p_Ancks<br>20% [BB c__Bacteria;p_cyanobacteria6__sacteriaip_dadabacteria |[7 ¢_Bacteriaip_sva04es4_Archaeap_Euryarchaeota<br>[0 «_Archaea:p_Nanoarchaeota<br>a d_Bacteria:p_Dependentiae d_Archaea,p__Aenigmarchaeota<br>10% 1) 4_Bacteria;p_Armatimonadota— PS [BB «_Becteriaie_Deferrisomatota<br>ee<br>0% — —_—<br>3 6<br>Sample<br><!-- End of picture text -->

**Figure 3: Comparative taxonomy at phylum level** 

**<mark>Note: Images of other taxonomies (i.e from phylum level to species level) can be visualized from "</mark>** **_<mark>05_Taxonomy_barplot/index.html</mark>_** **<mark>". For changing the taxonomy level, change the level tab in the index.html.</mark>** 

**Table 4: Taxonomy distribution at Phylum level** 

|**Phylum**|**C8**|**C1**|
|---|---|---|
|**d__Bacteria;p__Bacteroidota**|14005|21052|
|**d__Bacteria;p__Actinobacteriota**|9236|18598|



Unigenome | Confidential 

12 

Restricted use only 

|Lab Facility: 2A,3A,3B PASL -House,|Beside Sahjanand college, Opposite Kamdenu Complex, Panja<br>&<br>_sU<br>Y<br>Leadi|rapole, Ambawadi, Ahmedabad-380015,<br>La<br>~~—~~<br>IGENOM=:<br>ng Genomic Innovations<br>A Division of USLL|
|---|---|---|
|Gujarat Ph<br>|+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unige<br><br>|nome.in | Website: www.unigenome.in<br>NGS-260176 | Date: 06-07-26<br> <br>|
|**d__Bacteria;p_**<br><br>|**_Bdellovibrionota**<br>2867<br>~~a~~<br>|236<br><br>|
|**d__Bacteria;p_**<br><br>|**_Proteobacteria**<br>76060<br>~~PO~~<br>|148862<br><br>|
|**d__Bacteria;p_**<br>|**_Gemmatimonadota**<br>2289<br>~~PT~~|912<br>|
|**d__Bacteria;__**<br><br>|2797<br>~~a~~<br>|873<br><br>|
|**d__Bacteria;p_**<br>|**_Firmicutes**<br>2402<br>~~PT~~|23134<br>|
|**d__Bacteria;p_**<br>|**_Verrucomicrobiota**<br>2475<br>~~PT~~|1219<br>|
|**d__Bacteria;p_**<br><br>|**_Acidobacteriota**<br>10469<br>~~PT~~<br>|2602<br><br>|
|**d__Bacteria;p_**<br><br>|**_Planctomycetota**<br>3412<br>~~a~~<br>|980<br><br>|
|**d__Bacteria;p_**<br><br>|**_SAR324_clade(Marine_group_B)**<br>5026<br>~~pT~~<br>|191<br><br>|
|**d__Bacteria;p_**<br><br>|**_Campilobacterota**<br>273<br>~~pT~~<br>|3763<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospirota**<br>1268<br>~~a~~<br>|205<br><br>|
|**d__Bacteria;p_**<br><br>|**_Myxococcota**<br>1994<br>~~a~~<br>|649<br><br>|
|**d__Bacteria;p_**<br><br>|**_Methylomirabilota**<br>172<br>~~PT~~<br>|20<br><br>|
|**d__Bacteria;p_**<br>|**_Desulfobacterota**<br>1994<br>~~po~~|373<br>|
|**d__Bacteria;p_**<br><br>|**_Spirochaetota**<br>25<br>~~Pf~~<br>|2<br><br>|
|**d__Archaea;p_**<br><br>|**_Crenarchaeota**<br>16850<br>~~pT~~<br>|1391<br><br>|
|**d__Bacteria;p_**<br><br>|**_NB1-j**<br>5272<br>~~a~~<br>|563<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospinota**<br>838<br>~~PO~~<br>|156<br><br>|
|**d__Bacteria;p_**<br><br>|**_Cyanobacteria**<br>525<br>~~PT~~<br>|467<br><br>|
|**d__Bacteria;p_**<br><br>|**_Chloroflexi**<br>1662<br>~~a~~<br>|1061<br><br>|
|**d__Bacteria;p_**<br><br>|**_MBNT15**<br>350<br>~~PT~~<br>|61<br><br>|
|**d__Archaea;p_**<br>|**_Aenigmarchaeota**<br>3<br>~~PT~~|0<br>|
|**d__Archaea;p_**<br><br>|**_Thermoplasmatota**<br>11160<br>~~PT~~<br>|148<br><br>|
|**d__Bacteria;p_**<br><br>|**_Dependentiae**<br>798<br>~~a~~<br>|84<br><br>|
|**d__Bacteria;p_**<br><br>|**_Patescibacteria**<br>1170<br>~~pT~~<br>|161<br><br>|
|**d__Bacteria;p_**<br><br>|**_Latescibacterota**<br>790<br>~~pT~~<br>|314<br><br>|
|**d__Bacteria;p_**<br><br>|**_Sumerlaeota**<br>253<br>~~a~~<br>|10<br><br>|
|**d__Archaea;p_**<br><br>|**_Nanoarchaeota**<br>881<br>~~a~~<br>|25<br><br>|
|**d__Bacteria;p_**<br><br>|**_Entotheonellaeota**<br>185<br>~~PT~~<br>|65<br><br>|
|**d__Bacteria;p_**<br>|**_Dadabacteria**<br>696<br>~~po~~|215<br>|
|**d__Archaea;__**<br><br>|95<br>~~Pf~~<br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Deinococcota**<br>168<br>~~pT~~<br>|53<br><br>|
|**d__Bacteria;p_**<br>|**_Calditrichota**<br>250<br>~~a~~|5<br>|
|**d__Bacteria;p_**<br><br>|**_Hydrogenedentes**<br>362<br><br>~~PO~~|30<br><br>|
|**d__Bacteria;p_**<br><br>|**_PAUC34f**<br>14<br><br>~~PT~~|0<br><br>|
|**dBacteria;p**<br>|**Armatimonadota**<br>485<br>~~a~~|3<br>|
|**___**<br>**d__Bacteria;p_**<br><br>|**_WPS-2**<br>212<br><br>~~PT~~|0<br><br>|
|**d__Bacteria;p_**<br>|**RCP2-54**<br>40<br>~~PT~~|19<br>|
|**d__Bacteria;p_**<br><br>|**_Margulisbacteria**<br>26<br><br>~~PT~~|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Elusimicrobiota**<br>136<br>~~a~~<br>|7<br><br>|
|**d__Bacteria;p_**<br><br>|**_Acetothermia**<br>16<br>~~pT~~<br>|14<br><br>|
|**d__Bacteria;p_**<br>|**_AncK6**<br>7<br>~~PT~~|0<br>|



Unigenome | Confidential 

13 

Restricted use only 

|Lab Facility: 2A,3A,3B PASL -House,<br>Gujarat P<br>|Beside Sahjanand college, Opposite Kamdenu Comp<br>h+91-79-49006800 | WhatsApp: 6356005900 | Email:i<br><br>&<br>_s<br>Y|lex, Panjar<br>nfo@unige<br><br>UN<br>Leadin|apole, Ambawadi, Ahmedabad-380015,<br>nome.in | Website: www.unigenome.in<br>NGS-260176 | Date: 06-07-26<br><br>La<br>~~—~~<br>IGENOM=:<br>g Genomic Innovations<br>A Division of USLL|
|---|---|---|---|
|**d__Bacteria;p_**|**_Fibrobacterota**|20|6|
|**d__Bacteria;p_**|**_FCPU426**|38|0|
|**d__Bacteria;p_**|**_Schekmanbacteria**|17|0|
|**d__Bacteria;p_**|**_GAL15**|24|0|
|**d__Archaea;p_**|**_Euryarchaeota**|0|5|
|**d__Bacteria;p_**|**_Sva0485**|6|0|
|**d__Bacteria;p_**|**_Zixibacteria**|9|78|
|**d__Bacteria;p_**|**_Fusobacteriota**|9|0|
|**d__Bacteria;p_**|**_Deferrisomatota**|2|0|



**<mark>Note</mark> :** **<mark>Compiled pylum, class, order, family, genus, species count is provided in data deliverables excel file: level-2_taxa, level-3_taxa, level-4_taxa, level-5_taxa, level-6_taxa, level-7_taxa corresponding to phylum, class, order, family, genus, species respectively in folder "</mark>** **_<mark>05_Taxonomy_barplot</mark>_ ”.** 

**Table 5: Relative abundance at Phylum level** 

||**Phylum**|**C8**|**C1**|
|---|---|---|---|
|**d__Bacteria;p_**<br>|**_Bacteroidota**<br>|7.7748<br>|9.2086<br>|
|**d__Bacteria;p_**<br><br>|**_Actinobacteriota**<br><br>|5.1273<br><br>|8.1352<br><br>|
|**d__Bacteria;p_**<br>|**_Bdellovibrionota**<br>|1.5916<br>|0.1032<br>|
|**d__Bacteria;p_**<br><br>|**_Proteobacteria**<br><br>|42.224<br>4<br><br>|65.1156<br><br>|
|**d__Bacteria;p_**<br><br>|**_Gemmatimonadota**<br><br>|1.2707<br><br>|0.3989<br><br>|
|**d__Bacteria;__**<br><br>|~~p~~<br>|1.5527<br><br>|0.3819<br><br>|
|**d__Bacteria;p_**<br><br>|**_Firmicutes**<br><br>|1.3335<br><br>|10.1193<br><br>|
|**d__Bacteria;p_**<br><br>|**_Verrucomicrobiota**<br><br>|1.374<br><br>|0.5332<br><br>|
|**d__Bacteria;p_**<br><br>|**_Acidobacteriota**<br><br>|5.8118<br><br>|1.1382<br><br>|
|**d__Bacteria;p_**<br><br>|**_Planctomycetota**<br><br>|1.8942<br><br>|0.4287<br><br>|
|**d__Bacteria;p_**<br><br>|**_SAR324_clade(Marine_group_B)**<br><br>|2.7902<br><br>|0.0835<br><br>|
|**d__Bacteria;p_**<br><br>|**_Campilobacterota**<br><br>|0.1516<br><br>|1.646<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospirota**<br><br>|0.7039<br><br>|0.0897<br><br>|
|**d__Bacteria;p_**<br><br>|**_Myxococcota**<br>~~p~~<br>|1.107<br><br>|0.2839<br><br>|
|**d__Bacteria;p_**<br><br>|**_Methylomirabilota**<br>~~P~~<br>|0.0955<br><br>|0.0087<br><br>|
|**d__Bacteria;p_**<br><br>|**_Desulfobacterota**<br>~~p~~<br>|1.107<br><br>|0.1632<br><br>|
|**d__Bacteria;p_**<br><br>|**_Spirochaetota**<br><br>|0.0139<br><br>|0.0009<br><br>|
|**d__Archaea;p_**<br><br>|**_Crenarchaeota**<br><br>|9.3542<br><br>|0.6085<br><br>|
|**d__Bacteria;p_**<br><br>|**_NB1-j**<br>~~p~~<br>|2.9267<br><br>|0.2463<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospinota**<br>~~p~~<br>|0.4652<br><br>|0.0682<br><br>|
|**d__Bacteria;p_**<br><br>|**_Cyanobacteria**<br>~~p~~<br>|0.2915<br><br>|0.2043<br><br>|
|**d__Bacteria;p_**<br>|**_Chloroflexi**<br>|0.9227<br>|0.4641<br>|



Unigenome | Confidential 

14 

Restricted use only 

|Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite<br>|Kamdenu Complex, Panja<br> <br>&<br>_sU<br>Y<br>Leadi|rapole, Ambawadi, Ahmedabad-380015,<br> <br>La<br>~~—~~<br>IGENOM=:<br>ng Genomic Innovations<br>A Division of USLL|
|---|---|---|
|Gujarat Ph+91-79-49006800 | WhatsApp: 6356<br>|005900 | Email:info@unig<br><br>|enome.in | Website: www.unigenome.in<br>NGS-260176 | Date: 06-07-26<br> <br>|
|**d__Bacteria;p__MBNT15**<br>~~a~~<br>|0.1943<br><br>|0.0267<br><br>|
|**d__Archaea;p__Aenigmarchaeota**<br>~~p~~<br>|0.0017<br>~~o~~<br>|0<br><br>|
|**d__Archaea;p__Thermoplasmatota**<br>~~a~~<br>|6.1954<br><br>|0.0647<br><br>|
|**d__Bacteria;p__Dependentiae**<br>~~p~~<br>|0.443<br>~~o~~<br>|0.0367<br><br>|
|**d__Bacteria;p__Patescibacteria**<br><br>|0.6495<br><br>|0.0704<br><br>|
|**d__Bacteria;p__Latescibacterota**<br>~~p~~|0.4386<br>~~o~~|0.1374<br>|
|**d__Bacteria;p__Sumerlaeota**<br>~~a~~<br>|0.1405<br><br>|0.0044<br><br>|
|**d__Archaea;p__Nanoarchaeota**<br>~~p~~<br>|0.4891<br><br>|0.0109<br><br>|
|**d__Bacteria;p__Entotheonellaeota**<br>~~p~~<br>|0.1027<br>~~o~~<br>|0.0284<br><br>|
|**d__Bacteria;p__Dadabacteria**<br>~~a~~<br>|0.3864<br><br>|0.094<br><br>|
|**d__Archaea;__**<br>~~a~~<br>|0.0527<br><br>|0<br><br>|
|**d__Bacteria;p__Deinococcota**<br>~~p~~<br>|0.0933<br><br>|0.0232<br><br>|
|**d__Bacteria;p__Calditrichota**<br>~~G~~<br>|0.1388<br>~~O~~<br>|0.0022<br><br>|
|**d__Bacteria;p__Hydrogenedentes**<br>~~a~~<br>|0.201<br><br>|0.0131<br><br>|
|**d__Bacteria;p__PAUC34f**<br>~~p~~<br>|0.0078<br>~~O~~<br>|0<br><br>|
|**d__Bacteria;p__Armatimonadota**<br>~~p~~<br>|0.2692<br>~~o~~<br>|0.0013<br><br>|
|**d__Bacteria;p__WPS-2**<br>~~p~~<br>|0.1177<br><br>|0<br><br>|
|**d__Bacteria;p__RCP2-54**<br>~~p~~|0.0222<br>~~o~~|0.0083<br>|
|**d__Bacteria;p__Margulisbacteria**<br>~~p~~<br>|0.0144<br>~~o~~<br>|0<br><br>|
|**d__Bacteria;p__Elusimicrobiota**<br>~~a~~|0.0755<br>|0.0031<br>|
|**d__Bacteria;p__Acetothermia**<br>~~p~~<br>|0.0089<br>~~O~~<br>|0.0061<br><br>|
|**d__Bacteria;p__AncK6**<br>~~a~~<br>|0.0039<br><br>|0<br><br>|
|**d__Bacteria;p__Fibrobacterota**<br>~~p~~<br>|0.0111<br>~~o~~<br>|0.0026<br><br>|
|**d__Bacteria;p__FCPU426**<br>~~a~~<br>|0.0211<br><br>|0<br><br>|
|**d__Bacteria;p__Schekmanbacteria**<br>~~p~~<br>|0.0094<br>~~o~~<br>|0<br><br>|
|**d__Bacteria;p__GAL15**<br>~~a~~|0.0133<br>|0<br>|
|**d__Archaea;p__Euryarchaeota**<br><br>~~a~~|0<br><br>|0.0022<br><br>|
|**d__Bacteria;p__Sva0485**<br><br>~~p~~<br>|0.0033<br><br>~~T~~<br>|0<br><br><br>|
|**d__Bacteria;p__Zixibacteria**<br>~~a~~<br>|0.005<br><br>|0.0341<br><br>|
|**d__Bacteria;p__Fusobacteriota**<br>~~p~~<br>|0.005<br>~~T~~<br>|0<br><br>|
|**d__Bacteria;p__Deferrisomatota**<br>~~a~~|0.0011<br>~~C~~|0<br>|



**<mark>Note</mark> :** **<mark>Compiled relative abundance of phylum, class, order, family, genus, species count is provided</mark>** 

**<mark>in data deliverables excel file: level-1_relative_abundance, level-2_relative_abundance, level-3_relative_abundance, level-4_relative_abundance, level-5_relative_abundance,level-6_relative_abundance, level-7_relative_abundance, level-8_relative_abundance corresponding to phylum, class, order, family, genus, species respectively in folder "</mark>** **_<mark>05_Taxonomy_barplot</mark>_ ”.** 

Unigenome | Confidential 

15 

Restricted use only 

NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
& —=<br>LY¢- UN IG=NO<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

##### **8.3 Feature/OTU heatmap:** 

<mark>Feature-table plugging having heatmap module was used for generation of feature heatmap. For this, feature table was first collapsed at genus level. Heatmap representation of a feature table with clustering on features and samples axes was done after normalizing the feature table by adding a pseudo count of 1 and then taking the log10 of the table. Feature heatmap at different sequence cutoff is provided in data deliverables entitled</mark> **_<mark>"06_Feature_heatmap".</mark>_** **<mark>However, one heatmap of OTUs having minimum 3000 sequence is provided in figure below for visualization purpose:</mark>** 



<!-- Start of picture text -->
a<br>2(ELELEEREEPEPSEEIIEEEEDESP EEPLTETEEEEETECELOLEL JesegsBsgs/es ISBSSS I IBLSSHRPSREEG UCEEREIERBRBSS geetJ IESE<br>sees TIES KERR case eg IZEETETERAEERUCTELLETIVE ES SS<br>eeeEQ eeidaseee degeS Sseseso eesues s iss ssI e shessegedREET gsssesssEEE AS<br>JESESLEL ESS IZEST Eset IES ELE SERS IIE<br>PUREPPPSERESESeS OTOOCCCECCE ESSSEBEELELELICPLEITELESLELSSE ISRSe ELRERERTSHFU OCECSESCECOOICESS E S S TIS ESTPES EREEEEL E RER LIGIESEEERE LICEELESEEESE<br>PSSAETE SESS ee Iss Se ee Ree Sg EE EEE<br>PreSEUELEPE RESSSSTECEESCT PESTELTECEESECOSLLIELEEET CE<br>Peeeee e  ETesseseezedsssssfFPESTLELEJoegsICLOPPOT OTECFESR E LECeECELETP eggsEFLisgeses I E ESLELTECE2B<br>BesegegsseetPseB {tensyessges eevsssSgsesuses sesFsFFF 5sezeatlehsezeisseesCee as reseise sistisizJSsseRE<br>AEPESEELLESS6EePrdeiePGhediae?adPETTSLILETLshee seasOTL slidesCEE E PIELEETELLLTFseATELEIssLOMEMR TTLLEPes elrireg es ELyess<br>Pegeeeeseggsocdae Sikiqiaa bogegaiga<br>seegteriesetyesss gajgeyee SEseigeiy<br>Eege ps2 bsgts) gai deises<br>Seisgd4ygee 222988asigedEegege Eafsg2 §g§ seedeseeGasehushgltb dese geasesegeesagteshe gagaeges<br>eae 2328 8 g 3 gens Je Jf ge.<br>ge Fo Ey z Je ee gs S23 S33<br>g° ol ga 24 a £ Fy gage Eo ba<br>2! ges ° 2 28 fai a Je .<br>3 a8 . er ge 4s<br>a 2 aol ay ><br>3 ol 3 ao¥<br>H<br>E-355<br>a<br>q<br>g 205><br>é<br>ol as8<br><!-- End of picture text -->

Unigenome | Confidential Restricted use only 

16 



<!-- Start of picture text -->
_ss UNIU NIGGE NOMENO M=<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 

##### **Figure 4 : OTU/feature heatmap** 

##### **8.4   α-Diversity** 

<mark>α-Diversity or within-sample diversity is calculated using a feature table which gives idea about species richness. Alpha diversity summarizes the diversity of organisms in a sample with a single number using different metrics in a habitat/sample. The below table summarizes the α-Diversity, where the columns correspond to alpha diversity metrics and the rows correspond to samples and their calculated diversity measurements. Data Deliverables for the same are provided entitled</mark> 

**_<mark>"08_Alpha_diversity"</mark> ._** 

**Table 6: Alpha-diversity** 

|**SampleID**|**chao1**|**shannon_entropy**|**observed_features**|**ACE**|**simpson_e**|
|---|---|---|---|---|---|
|**C1**|1920.18352<br>9|5.948092411|1920|1924.838209|0.005670209|
|**C8**|9267.00942|9.570007182|9267|9270.825174|0.012457286|





<!-- Start of picture text -->
| eee eee<br>e e e e e<br>8000 ‘8000 8000 ° 011<br>F oxo 6000 6000 L<br>a 0.009<br>S<br>a<<br>4000 4000 4000 Li<br>0.007<br>2000 e 2000 e 2000 e 6 e e<br>o & S & S e& o e ey &<br><!-- End of picture text -->

**Figure 5 : Alpha-diversity** 

Unigenome | Confidential Restricted use only 

17 



<!-- Start of picture text -->
gs& UN IG — SENOM =E<br>mS) | al<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in NGS-260176 | Date: 06-07-26 **<mark>Note: Beta diversity analysis could not be performed for the 16S metagenomic data, as it requires a minimum of three samples and only two samples were available.</mark>** 

##### **8.5 Rarefaction plot** 

<mark>Rarefaction allows the calculation of species richness for a given number of individual samples, based on the construction of so-called rarefaction curves. This curve is a plot of the number of species as a function of the number of samples. On the left, the steep slope indicates that a large fraction of the species diversity remains to be discovered. The vertical axis displays the diversity of the community, while the horizontal axis displays the number of sequences considered in the diversity calculation. HTML file for rarefaction analysis is provided in data deliverables folder entitled</mark> **<mark>"</mark>** **_<mark>09_Rarefaction_curve".</mark>_** **<mark>Below provided graph is generated by selecting “Description” in dropdown menu of sample metadata column and “observed_Features” in metric.</mark>** 



<!-- Start of picture text -->
10.000 mec:<br>SOc<br>3.000<br>000<br>7,000<br>8 0000<br>Hi5000<br>g<br>2 so.<br>3,00<br>2.000<br>1000<br>“ot00 i 20000 0000 20000 20000 ‘0000 120000 140000 60000 | 180000 700000<br>Sequencing Depth<br><!-- End of picture text -->

**Figure 6 : Rarefaction plot** 

Unigenome | Confidential Restricted use only 

18 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

##### **8.6 Krona graph** 

<mark>Krona is an interactive visualization tool for exploring the composition of metagenomes within a Web browser. Krona allows hierarchical metagenome data to be explored with zooming, multilayered pie charts. Krona graph was generated from feature table and taxonomy assigned by qiime2.</mark> **<mark>Krona for one of the samples is given in figure below for species taxonomy. However, krona for all samples is provided as a part of data deliverables folder</mark>** **_<mark>“11_Krona_graph/index.html”.</mark>_** **<mark>The taxa level can be changed using “Max_depth” column for phylum (max depth: 2) to species (max depth: 7).</mark>** 

Unigenome | Confidential 

19 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOME : NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
Kf<br>% py<br>wy ”<br>s,<br>Sie A ot<br>cn ©}<br>oy<br>ee<br>LF of<br>ra 7 / ’<br>fof ay \<br><!-- End of picture text -->

**Figure 7: Krona graph for sample “C8”** 

**<mark>Group 2: C1, C2 and C5 Analysis</mark>** 

##### **8.7 Taxonomy Analysis** 

##### **8.7.1 Feature summary** 

**Table 7: Feature summary** 

|**Sample**<br>**ID**|**PE seq**|**Joined**<br>**filtered reads**|**denoised**<br>**sequenced**<br>**(belonging to**<br>**OTUs)**|**Filtered sequences***<br>**(belonging to OTUs)**|**Filtered**<br>**feature**<br>**count/OTUs**|
|---|---|---|---|---|---|



Unigenome | Confidential 

20 

Restricted use only 

||||_sUNI<br>Y<br>Leading Gen<br>A Divi|ENOM=:<br>omic Innovations<br>sion of USLL|
|---|---|---|---|---|
|Lab Fa|cility: 2A,3A,3B PASL -<br>Gujarat|House, Beside Sahjan<br> Ph+91-79-49006|and college, Opposite Kamdenu Complex, Panjarapole, Am<br>800 | WhatsApp: 6356005900 | Email:info@unigenome.in |<br>|bawadi, Ahmedabad-380015,<br>Website: www.unigenome.in<br>|
|||||NGS-260176|Date: 06-07-26<br>|
|**C1**|397611|377553|233516<br>228618|1926|
|**C2**|447895|425961|269815<br>269131|1278|
|**C5**|489249|464515|279585<br>277371|1961|



<mark>*Filtered sequences: Total sequences belonging to features remained after removing features consisting of single sequences as well as having mitochondrial hits.</mark> 

<mark>*Filtered feature count: Number of features remained after removing features consisting of single sequences as well as having mitochondrial hits.</mark> 

**<mark>Further detail of above stats obtained can be found in data deliverables folders:</mark>** **_<mark>01 Cutadapt trimmed 02 PE Joined and filtered 03 Deblur denoised feature 04 deblur filter contam</mark>_** 

##### **8.7.2 Taxonomy Distribution:** 

<mark>Taxonomy distribution has been shown just of phylum level in the below mentioned graph and the table. However, complete taxonomy distribution at Phylum, Class, Order, Family, genus, species has been provided in data deliverables folder “</mark> **_<mark>05_Taxonomy_barplot</mark>_** ”. 

Unigenome | Confidential Restricted use only 

21 



<!-- Start of picture text -->
s& UNI GS — ENOM<br>AS —<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
100% [BB «__Bacteria;p Proteobacteria [BB ¢_Bacteriaip_Latescibacterota<br>(Ol «_Bacteraip_Fimicutes [BB «__sacterai_sumeriacota<br>90% [Hl «_Bocteraip_Actnobacterota [lll «_pacteriap_Patescbacteria<br>TE 4_Bacteria;p__Bacteroidota «_Bacteap_campiobacerta 17) 4_Bactetinp__Denococcota¢_Bacterajp_Acetothermia<br>BE ¢- bacteria _syrococeota BB c_pactenai_ntospincta<br>0% BEB _bacteaip_Acidobactrot BBE c_bactea_enaeonelaccta<br>BB c_sacteria__ BBB c__sacterajp_Hydrogenedentes<br>[Bl ¢_Bexerap_Pancomyeetta [Bh 6 _becerinp_zobocera<br>(BB) ¢_Bacteiaip_chortex [Bl c_Acnacap_Nanoarehaeota<br>70% [7 4_Archaeaip_crenarchaeota [DF c_Bacteriaip_MBNT1S<br>[BB 4_Bacteiasp_Nerucomieobita (00) 4_eacteiaip_wes-2<br>TB ¢_b2cerap_Genmatinoncta Bl 6socienap_ncr2se<br>ors ¢_secteriaip_no14 d_Bacteria;p_Methylomirabilota<br>> BBB ¢-Bocteraip_esuitobacerta BBE c_pacteia_evismirobioa<br>A BEB ¢_2cteraip_sdetovivionota I c_sacteiny_spiochactta<br>z [il ¢Arctacap_Thermoplamatota Bo ctaea:_<br>150% 1) c__Bacteriaip_Dadabacteria [BB «_Bacteria;p_Fibrobacterota<br>g 7) «__Bacteria:p cyanobacteria [BB «_actenap_FoPusas<br>3 4__Bacterajp_SAR324_clade(Marine_group_B) [| d_Archacaip_Euryarchaeota<br>4 [BB c__Bacteria;p_Catditichota d_Bacteria;p_Synergistota<br>“or Tl &_Becera:p_Niospota Bl «_s2cteraip_Amatimonadoa<br>[EB c_secteria;p_Dependentiae BBB _sacteriaip_catcisericota<br>30%<br>20%<br>. mo<br>0% —| ==<br>3 8 8<br>Sample<br><!-- End of picture text -->

**Figure 8: Comparative taxonomy at phylum level** 

**<mark>Note: Images of other taxonomies (i.e from phylum level to species level) can be visualized from "</mark>** **_<mark>05_Taxonomy_barplot/index.html</mark>_** **<mark>". For changing the taxonomy level, change the level tab in the index.html.</mark>** 

**Table 8: Taxonomy distribution at Phylum level** 

||**Phylum**|**C1**|**C2**|**C5**|
|---|---|---|---|---|
|**d__Bacteria;p_**|**_Bacteroidota**|21054|24226|21457|
|**d__Bacteria;p_**|**_Proteobacteria**|148866|174921|139555|



Unigenome | Confidential 

22 

Restricted use only 

& <mark>La</mark> ~~—~~ Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in <u>_sUNIGENOM= :</u> 

NGS-260176 | Date: 06-07-26 

|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Planctomycetota**<br><br>|980<br><br>|211<br><br>|2303<br><br>|
|---|---|---|---|---|---|
|**d_**<br>|**_Bacteria;p_**<br>|**_Firmicutes**<br>|23136<br>|32425<br>|46910<br>|
|**d_**<br><br><br>|**_Bacteria;p_**<br><br><br>|**_Verrucomicrobiota**<br><br><br>|1219<br><br><br>|77<br><br><br>|715<br><br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Actinobacteriota**<br>|18599<br>|26118<br>|32745<br>|
|**d_**<br><br><br>|**_Bacteria;p_**<br><br><br>|**_Chloroflexi**<br><br><br>|1061<br><br><br>|168<br><br><br>|1794<br><br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Acidobacteriota**<br>|2602<br>|972<br>|2638<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Myxococcota**<br><br>|647<br><br>|81<br><br>|7714<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Patescibacteria**<br><br>|161<br><br>|168<br><br>|14<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Entotheonellaeota**<br>|65<br>|5<br>|39<br>|
|**d_**<br><br><br>|**_Bacteria;p_**<br><br><br>|**_Desulfobacterota**<br><br><br>|373<br><br><br>|183<br><br><br>|697<br><br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Gemmatimonadota**<br>|912<br>|61<br>|325<br>|
|**d_**<br><br><br>|**_Bacteria;__**<br><br><br>||873<br><br><br>|22<br><br><br>|3441<br><br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Campilobacterota**<br>|3763<br>|7226<br>|9875<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Dadabacteria**<br><br>|215<br><br>|53<br><br>|813<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Bdellovibrionota**<br>|236<br>|497<br>|405<br>|
|**d_**|**_Archaea;p_**|**_Thermoplasmatota**|148|16|958|
|**d_**<br>**_B**<br>|**_Bacteria;p_**<br>**)**<br>|**_SAR324_clade(Marine_group**<br>|191<br>|246<br>|562<br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Deinococcota**<br>|53<br>|32<br>|191<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Sumerlaeota**<br><br>|10<br><br>|416<br><br>|23<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_NB1-j**<br>|562<br>|164<br>|877<br>|
|**d_**<br><br>|**_Archaea;p_**<br><br>|**_Crenarchaeota**<br><br>|1391<br><br>|336<br><br>|1037<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Cyanobacteria**<br><br>|467<br><br>|193<br><br>|383<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Latescibacterota**<br>|314<br>|83<br>|97<br>|
|**d_**<br><br><br>|**_Bacteria;p_**<br><br><br>|**_MBNT15**<br><br><br>|61<br><br><br>|2<br><br><br>|3<br><br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Caldisericota**<br>|0<br>|0<br>|2<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Hydrogenedentes**<br><br>|30<br><br>|0<br><br>|70<br><br>|
|**d_**<br><br>|**_Archaea;p_**<br><br>|**_Nanoarchaeota**<br><br>|25<br><br>|0<br><br>|47<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Dependentiae**<br>|84<br>|73<br>|353<br>|
|**d_**<br><br><br>|**_Archaea;p_**<br><br><br>|**_Euryarchaeota**<br><br><br>|5<br><br><br>|0<br><br><br>|0<br><br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Nitrospirota**<br>|205<br>|99<br>|231<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Nitrospinota**<br><br>|156<br><br>|0<br><br>|56<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Elusimicrobiota**<br>|7<br>|3<br>|0<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Acetothermia**<br><br>|14<br><br>|0<br><br>|274<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Armatimonadota**<br><br>|3<br><br>|0<br><br>|0<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Methylomirabilota**<br>|20<br>|3<br>|28<br>|
|**d_**<br><br><br>|**_Bacteria;p_**<br><br><br>|**_Calditrichota**<br><br><br>|5<br><br><br>|51<br><br><br>|660<br><br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Spirochaetota**<br>|2<br>|0<br>|7<br>|
|**d_**<br><br><br>|**_Bacteria;p_**<br><br><br>|**_WPS-2**<br><br><br>|0<br><br><br>|0<br><br><br>|55<br><br><br>|
|**d_**<br>|**_Archaea;__**<br>||0<br>|0<br>|8<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_RCP2-54**<br><br>|19<br><br>|0<br><br>|0<br><br>|



Unigenome | Confidential 

23 

Restricted use only 



<!-- Start of picture text -->
_s UN IG ENOM<br><!-- End of picture text -->



Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 

|**d__Bacteria;p_**|**_FCPU426**|0|0|6|
|---|---|---|---|---|
|**d__Bacteria;p_**|**_Fibrobacterota**|6|0|0|
|**d__Bacteria;p_**|**_Synergistota**|0|0|3|
|**d__Bacteria;p_**|**_Zixibacteria**|78|0|0|



**<mark>Note</mark> :** **<mark>Compiled pylum, class, order, family, genus, species count is provided in data deliverables excel file: level-2_taxa, level-3_taxa, level-4_taxa, level-5_taxa, level-6_taxa, level-7_taxa corresponding to phylum, class, order, family, genus, species respectively in folder "</mark>** **_<mark>05_Taxonomy_barplot</mark>_ ”.** 

**Table 9: Relative abundance at Phylum level** 

|||**Phylum**|**C1**|**C2**|**C5**|
|---|---|---|---|---|---|
|**d_**<br>|**_Bacteria;p_**<br>|**_Bacteroidota**<br>|9.2092<br><br>|9.0016<br><br>|7.7358<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Proteobacteria**<br>~~e~~<br>|65.115<br>6<br><br>~~ee~~<br>|64.994<br>7<br><br><br>|50.313<br>5<br><br>~~e~~<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Planctomycetota**<br><br>|0.4287<br><br><br><br>|0.0784<br><br><br><br>|0.8303<br><br><br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Firmicutes**<br>~~e~~<br>|10.119<br>9<br><br>~~ee~~<br>|12.048<br><br><br>|16.912<br>4<br><br>~~e~~<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Verrucomicrobiota**<br><br>|0.5332<br><br><br><br>|0.0286<br><br><br><br>|0.2578<br><br><br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Actinobacteriota**<br>~~e~~|8.1354<br><br>~~ee~~|9.7046<br><br>|11.805<br>5<br><br>~~e~~|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Chloroflexi**<br><br>|0.4641<br><br><br>|0.0624<br><br><br>|0.6468<br><br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Acidobacteriota**<br><br>|1.1381<br><br>|0.3612<br><br>|0.9511<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Myxococcota**<br>~~p~~<br>|0.283<br><br>|0.0301<br><br>|2.7811<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Patescibacteria**<br><br>|0.0704<br><br>|0.0624<br><br>|0.005<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Entotheonellaeota**<br><br>|0.0284<br><br>|0.0019<br><br>|0.0141<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Desulfobacterota**<br>~~p~~<br>|0.1632<br><br>|0.068<br><br>|0.2513<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Gemmatimonadota**<br><br>|0.3989<br><br>|0.0227<br><br>|0.1172<br><br>|
|**d_**<br><br>|**_Bacteria;__**<br><br>||0.3819<br><br>|0.0082<br><br>|1.2406<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Campilobacterota**<br><br>|1.646<br><br>|2.6849<br><br>|3.5602<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Dadabacteria**<br>~~p~~<br>|0.094<br><br>|0.0197<br><br>|0.2931<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Bdellovibrionota**<br><br>|0.1032<br><br>|0.1847<br><br>|0.146<br><br>|
|**d_**<br><br>|**_Archaea;p_**<br><br>|**_Thermoplasmatota**<br><br>|0.0647<br><br>|0.0059<br><br>|0.3454<br><br>|
|**d_**<br>**_B**<br><br>|**_Bacteria;p_**<br>**)**<br><br>|**_SAR324_clade(Marine_group**<br>~~p~~<br>|0.0835<br><br>|0.0914<br><br>|0.2026<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Deinococcota**<br><br>|0.0232<br><br>|0.0119<br><br>|0.0689<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Sumerlaeota**<br>~~P~~|0.0044<br>|0.1546<br>|0.0083<br>|



Unigenome | Confidential 

24 

Restricted use only 

|Lab Facility: 2A,3A,3B PASL -House,<br>Gujarat P<br>|Beside Sahjanand college, Oppo<br>h+91-79-49006800 | WhatsApp: 63<br>|site Kamdenu Comp<br>56005900 | Email:i<br>_s<br>Y<br>|lex, Panjara<br>nfo@unigen<br><br>UN<br>Leadin<br>|pole, Ambawadi, Ahmedabad-380015,<br>ome.in | Website: www.unigenome.in<br>NGS-260176 | Date: 06-07-26<br>~~—~~<br>~~—_~~<br>IGENOM=:<br>g Genomic Innovations<br>A Division of USLL<br>|
|---|---|---|---|---|
|**d__Bacteria;p_**<br><br>|**_NB1-j**<br><br>|0.2458<br><br>|0.0609<br><br>|0.3162<br><br>|
|**d__Archaea;p_**<br><br>|**_Crenarchaeota**<br><br>|0.6084<br><br>|0.1248<br><br>|0.3739<br><br>|
|**d__Bacteria;p_**<br><br>|**_Cyanobacteria**<br>~~p~~<br>|0.2043<br><br>|0.0717<br><br>|0.1381<br><br>|
|**d__Bacteria;p_**<br><br>|**_Latescibacterota**<br>~~p~~<br>|0.1373<br><br>|0.0308<br><br>|0.035<br><br>|
|**d__Bacteria;p_**<br><br>|**_MBNT15**<br><br>|0.0267<br><br>|0.0007<br><br>|0.0011<br><br>|
|**d__Bacteria;p_**<br><br>|**_Caldisericota**<br><br>|0<br><br>|0<br><br>|0.0007<br><br>|
|**d__Bacteria;p_**<br><br>|**_Hydrogenedentes**<br><br>|0.0131<br><br>|0<br><br>|0.0252<br><br>|
|**d__Archaea;p_**<br><br>|**_Nanoarchaeota**<br><br>|0.0109<br><br>|0<br><br>|0.0169<br><br>|
|**d__Bacteria;p_**<br><br>|**_Dependentiae**<br><br>|0.0367<br><br>|0.0271<br><br>|0.1273<br><br>|
|**d__Archaea;p_**<br><br>|**_Euryarchaeota**<br><br>|0.0022<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospirota**<br><br>|0.0897<br><br>|0.0368<br><br>|0.0833<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospinota**<br><br>|0.0682<br><br>|0<br><br>|0.0202<br><br>|
|**d__Bacteria;p_**<br><br>|**_Elusimicrobiota**<br><br>|0.0031<br><br>|0.0011<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Acetothermia**<br>~~p~~<br>|0.0061<br><br>|0<br><br>|0.0988<br><br>|
|**d__Bacteria;p_**<br><br>|**_Armatimonadota**<br><br>|0.0013<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Methylomirabilota**<br><br>|0.0087<br><br>|0.0011<br><br>|0.0101<br><br>|
|**d__Bacteria;p_**<br><br>|**_Calditrichota**<br>~~p~~<br>|0.0022<br><br>|0.0189<br><br>|0.2379<br><br>|
|**d__Bacteria;p_**<br><br>|**_Spirochaetota**<br><br>|0.0009<br><br>|0<br><br>|0.0025<br><br>|
|**d__Bacteria;p_**<br>|**_WPS-2**<br>|0<br>|0<br>|0.0198<br>|
|**d__Archaea;__**<br>||0<br>|0<br>|0.0029<br>|
|**d__Bacteria;p_**<br>|**_RCP2-54**<br>~~p~~|0.0083<br>|0<br>|0<br>|
|**d__Bacteria;p_**<br>|**_FCPU426**<br>|0<br>|0<br>|0.0022<br>|
|**d__Bacteria;p_**<br><br>|**_Fibrobacterota**<br><br>|0.0026<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Synergistota**<br><br>|0<br><br>|0<br><br>|0.0011<br><br>|
|**d__Bacteria;p_**<br>|**_Zixibacteria**<br>|0.0341<br>|0<br>|0<br>|



**<mark>Note</mark> :** **<mark>Compiled relative abundance of phylum, class, order, family, genus, species count is provided</mark>** 

**<mark>in data deliverables excel file: level-1_relative_abundance, level-2_relative_abundance, level-3_relative_abundance, level-4_relative_abundance, level-5_relative_abundance, level-6_relative_abundance, level-7_relative_abundance, level-8_relative_abundance corresponding to phylum, class, order, family, genus, species respectively in folder "</mark>** **_<mark>05_Taxonomy_barplot</mark>_ ”.** 

Unigenome | Confidential 

25 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

##### **8.8 Feature/OTU heatmap:** 

<mark>Feature-table plugging having heatmap module was used for generation of feature heatmap. For this, feature table was first collapsed at genus level. Heatmap representation of a feature table with clustering on features and samples axes was done after normalizing the feature table by adding a pseudo count of 1 and then taking the log10 of the table. Feature heatmap at different sequence cutoff is provided in data deliverables entitled</mark> **_<mark>"06_Feature_heatmap".</mark>_** **<mark>However, one heatmap of OTUs having minimum 3000 sequence is provided in figure below for visualization purpose:</mark>** 

Unigenome | Confidential 

26 

Restricted use only 



<!-- Start of picture text -->
‘Sa = M<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
a<br>c<br>a a 2<br>g338HEELERS22TASTELESSl8 ESR ES SETS ECEELEEERSSHRSERLYSRSSETITLE CELE ETEIEEE RSE<br>ESS TSSSSeESS ses assesses gs esesr El sPsseseeses<br>SERBSSSSB20 1SESTSESER2Z2RR SSSSESERE AEATEs esHsessS IPRS EREge SESISSRSSUEEoZ ESE EREESSES<br>SeeOeSPSSSESEAge hosee185%ELIRR8eseIe SELESTFs5sed agesIsasesSIEETETE RAPTIHRsessbeedeSesezsetGEA Seeti secesIELTHESESsessZTeesSEESeeatEERstegsreBGAEES|Ieg T<br>eee REESE ESS TEP ES EEE SES ELT ESSE ETT Se oe EES<br>REE STEEL SESS S ES EES ESE EE ES Shee EES eee Ss<br>ESTERS RPE SESE SSE ES IS ESE REE EEL EE EEE ES<br>PEEaveSOS&B2525ge SSEESELCCEPTSEPECELEEeeSeegesz&eesISPRMILECLEEPee8p ESROUSEBePRSEEERECsessseserasceseIsSssstsssyHESCELTESease essePORTECELE eseusesIECELEeesEPteasPICT EERLESTIECE sgtssteATFSeszsisZET RTTEEE ELEC2S%S 38essees<br>af2o EGEPee2soR S E RS EESESISSES ESSUSS S  EETst SEIESEts SEs  SELLEB yiy Eig sab222s Es<br>1g gd SESSce eezsseay2REE ESESESEPes eesTERSsesRE IEGi222ELSeseesia EGER SES<br>SEPess PEGBERFeEP ISEeyEIEEIsEeas Se Pee eA cee sigs<br>Wbgee RAT E ESEAPIEPITLELEEPISELEee eecP Ssese tes JSP eSZEESRITE TL PIITIEEIS S44 8 5 E<br>22 JE TZRYSEESRERR E SESES Sse sasessscres ss<br>Boe$2oo25aag8618 Seb82aPSSTgiaSEEBESLSSig S29SUSPRESEERRUESesodisbegeEESEIEES5 cessescbSESSRRose aTeeeseveHEEFEseeSOEseeegesgeETSae  POSESESBPSPSEgeJsPLESTe ssbsisaeseyey IITs ESELEREeee EREBessePeesSG4eses SSEFETEsesseeEEEEsigeCRESS SESS: EasrIEEE TS EBAg sasgeo<br>BSPgesff g2eee8state$8FegagseehesJsseverB ew gee€Igig e 4eivegisResle PESeetsgS5PePESEv2658BECeesE TESayeveEedeb asaigeIssgse 885<br>18 & ee" eegeuve2 Fsgey etssSssestesyyesSES Jee se e  Easegy<br>wf 1 83 8 ages 8 Is ee 5s CS ESSERE ERB<br>vg iSassee 22 UeEes Ege Je Tee e RS Ee EEE SR a><br>£:é ga5Ptke8 o¢| &&202 3 TESTgdGeJee S85EPsPsseseEssage “ats1 pe28glegrgagJ eaeesae 332g<br>. i gi o¢8 8 f 288 Je dees ge § egg a<br>re ee eee 288 ae 2 gas 2¢<br>&% Gol a ot fo pe 4 ve 8 go J °<br>18 § ol at s —° zg 8 2 =<br>ye a 3 a ° 78<br>z 7 8 i<br>ol 2 o<br><!-- End of picture text -->

**Figure 9 : OTU/feature heatmap** 

##### **8.9 α-Diversity** 

<mark>α-Diversity or within-sample diversity is calculated using a feature table which gives idea about species richness. Alpha diversity summarizes the diversity of organisms in a sample with a single number using different metrics in a habitat/sample. The below table summarizes the α-Diversity, where the columns correspond to alpha diversity metrics and the rows correspond to samples and their calculated diversity measurements. Data Deliverables for the same are provided entitled</mark> 

Unigenome | Confidential 

27 

Restricted use only 



<!-- Start of picture text -->
& —<br>s UN IG = SENO ME<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 

##### **_<mark>"08_Alpha_diversity".</mark>_** 

**Table 10: Alpha-diversity** 

|**SampleID**|**chao1**|**shannon_entrop**<br>**y**|**observed_features**|**ACE**|**simpson_e**|
|---|---|---|---|---|---|
|**C1**|1926.402353|5.94844|1926.00|1933.19|0.01|
|**C2**|1278.484419|5.65978|1278.00|1285.62|0.01|
|**C5**|1961.325095|7.41827|1961.00|1968.53|0.02|





<!-- Start of picture text -->
sooo OE bs<br>e e e e e<br>e e e<br>1800 1800 1800 7.0 0.015<br>2<br>5<br>®<br>£ 1600 1600 1600 65 e<br><<br>0.010<br>1400 1400 1400 69) »<br>e | e e e e<br>oc & Sc & oc & oc & & oc + &<br><!-- End of picture text -->



<!-- Start of picture text -->
Figure 10 : Alpha-diversity<br><!-- End of picture text -->

##### **8.10   Rarefaction plot** 

<mark>Rarefaction allows the calculation of species richness for a given number of individual samples, based on the construction of so-called rarefaction curves. This curve is a plot of the number of species as a function of the number of samples. On the left, the steep slope indicates that a large</mark> 

Unigenome | Confidential 

28 

Restricted use only 



<!-- Start of picture text -->
gs& UN IG — SENO M=<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in NGS-260176 | Date: 06-07-26 <mark>fraction of the species diversity remains to be discovered. The vertical axis displays the diversity of the community, while the horizontal axis displays the number of sequences considered in the diversity calculation. HTML file for rarefaction analysis is provided in data deliverables folder entitled</mark> **<mark>"</mark>** **_<mark>09_Rarefaction_curve". Below provided graph is generated by selecting “Description” in dropdown menu of sample metadata column and “observed_Features” in metric.</mark>_** 



<!-- Start of picture text -->
200<br>_ sen<br>a soe<br>ba 1,000: a J<br>i}<br>400 j<br>200: r<br>Sotco 3 zoo aaleo—wolo0~—~—sobto—~othoo —alooo~—~—adonn”~—~C~CGo—~C«OO—~—~COD—~—Cd ~~“<br>Sequencing Depth<br><!-- End of picture text -->

**Figure 11 : Rarefaction plot** 

##### **8.11   Beta Diversity** 

Beta diversity represents the explicit comparison of microbial communities based on their 

Unigenome | Confidential 

29 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

composition Beta-diversity metrics thus assess the differences between microbial communities. The fundamental output of these comparisons is a square distance matrix where a “distance” or dissimilarity is calculated between every pair of community samples, reflecting the difference in microbial composition between those samples. Beta diversity can be calculated through different statistical methods. The non-phylogenetic based metrics used in for analysis were **bray curtis** and **jaccard** whereas phylogenetic based matrix used were **non-weighted** and **unweighted. Results obtained from all metrics is provided data deliverables folder** **_“10_Beta_diversity”_** . However, result obtained for bray curtis is shown in table and figure below: 

**Table 11: Bray Curtis Distance matrix** 

||**C1**|**C2**|**C5**|
|---|---|---|---|
|**C1**|0|0.755942|0.777892|
|**C2**|0.755942|0|0.728429|
|**C5**|0.777892|0.728429|0|



Unigenome | Confidential Restricted use only 

30 



<!-- Start of picture text -->
Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
.<br>Axis 2 (46.21 %) 4<br>Axis 3 ( %<br>xi 3.79 %)<br><!-- End of picture text -->

**Figure 12: Principal Coordinates plot for samples. The first three principal axes are shown. Principal coordinate analysis is based on bray Curtis distance matrix for different samples** 

**Note: Emperor plot visualization can be switched by changing the option “scatter” from color tab provided on right-hand side bar. Result for all 4 matrix namely, bray curtis, jaccard, non-weighted and unweighted are provided in data deliverables folder** 

Unigenome | Confidential 

31 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

**“** **_10_Beta_diversity_ ”.** 

##### **8.12  Krona graph** 

<mark>Krona is an interactive visualization tool for exploring the composition of metagenomes within a Web browser. Krona allows hierarchical metagenome data to be explored with zooming, multilayered pie charts. Krona graph was generated from feature table and taxonomy assigned by qiime2.</mark> **<mark>Krona for one of the sample is given in figure below for species taxonomy. However, krona for all samples is provided as a part of data deliverables folder</mark>** **_<mark>“11_Krona_graph/index.html”.</mark>_** **<mark>The taxa level can be changed using “Max_depth” column for phylum (max depth: 2) to species (max depth: 7).</mark>** 

Unigenome | Confidential 

32 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _sUNIGENOME : NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
f 3<br>Wil a /<br>Py<br>oom<br>.<br>yia :<br>a! 4<br><!-- End of picture text -->

**Figure 13: Krona graph for sample “C5”** 

**<mark>Group 3: C1, C2, C3 and C4 Analysis</mark>** 

##### **8.13 Taxonomy Analysis** 

##### **8.13.1 Feature summary** 

**Table 12: Feature summary** 

|**Sample**<br>**ID**|**PE seq**|**Joined**<br>**filtered reads**|**denoised**<br>**sequenced**<br>**(belonging to**|**Filtered sequences***<br>**(belonging to OTUs)**|**Filtered**<br>**feature**<br>**count/OTUs**|
|---|---|---|---|---|---|



Unigenome | Confidential 

33 

Restricted use only 

|||||_sUNI<br>Y<br>Leading Gen<br>A Divi|ENOM=:<br>omic Innovations<br>sion of USLL|
|---|---|---|---|---|---|
|Lab Fa|cility: 2A,3A,3B PASL -<br>Gujarat|House, Beside Sahjan<br> Ph+91-79-49006|and college, Opposite Ka<br>800 | WhatsApp: 6356005|mdenu Complex, Panjarapole, Am<br>900 | Email:info@unigenome.in |<br>|bawadi, Ahmedabad-380015,<br>Website: www.unigenome.in<br>NGS-260176|Date: 06-07-26<br>|
||||**OTUs)**|||
|**C1**|397611|377553|233516|228623|1931|
|**C2**|447895|425961|269815|269140|1287|
|**C3**|330732|313964|198651|197650|1241|
|**C4**|437832|418108|277391|276536|1295|



<mark>*Filtered sequences: Total sequences belonging to features remained after removing features consisting of single sequences as well as having mitochondrial hits.</mark> 

<mark>*Filtered feature count: Number of features remained after removing features consisting of single sequences as well as having mitochondrial hits.</mark> 

**<mark>Further detail of above stats obtained can be found in data deliverables folders:</mark>** **_<mark>01 Cutadapt trimmed 02 PE Joined and filtered 03 Deblur denoised feature 04 deblur filter contam</mark>_** 

##### **8.13.2 Taxonomy Distribution:** 

<mark>Taxonomy distribution has been shown just of phylum level in the below mentioned graph and the table. However, complete taxonomy distribution at Phylum, Class, Order, Family, genus, species has been provided in data deliverables folder “</mark> **_<mark>05_Taxonomy_barplot</mark>_** ”. 

Unigenome | Confidential Restricted use only 

34 



<!-- Start of picture text -->
_s& UN IG — ENOM<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
100% [Bl «_sacteriaip_Proteobacteria [BB «_sacteria;p_Deinococcota<br>{7} 4__Bacteria;_Firmicutes EB c_sacteriaip_zixibacteria<br>0% |) 4_Becteriajp_Bacteroidota [BB «_Bacteriasp_entotheonetiacota<br>[Bl _Bacteriagp__Actinobacteriota [BB ¢_Bactevia;p_menris<br>20% [Bl «¢ _sacte riaip_campilobacterotariap_Acidobacterota ( 09 )  c¢ _Bacter ia;p_catditrichotaia;p_Fusobacteriota<br>[BB s_Archaea:p_Crenarchaeota (7) o_Bactena;p avis<br>Bl ¢_secteriap_chiorotex d_Archaea;p__Nanoarchaeota<br>70% [I «_acteria;p_verrucomicrobiota [BB ¢_Bacteriarp_Methylomirabiiota<br>[7 4_Bacteria;p_cyanobacteria [BB ¢_Becteiap_rcr2s4<br>60% [7 d4 _ _Bacteria;pBacteria;_ _ Planctomycetota [ BE B  c¢ _ _Bacteriasp_Marinimicrobia_(SAR406_clade)sacteria;p_Acetothermia<br>B [BB ¢_Bacteriaip_Gemmatimonadota (0) c._Bacter;p_wPs2<br>5 Bl «_secterap_sactowtroncta 4 pactesaip_Aratinonadata<br>Boom [El «__sacteraip_Myxococcota 1) c_Bacteria;p_Fibrobacterota<br>g LB c_Bacteria:p_Desutfobacterota d_Archaea:p_Euryarchaeota<br>s [0 «_Bacteriaip_et [BB c_Bacteriasp_spirochaetota<br>a |) 4_Bacteria:p__Elusimicrobiota<br>40% | 4_Bacteria;p_Sumeriaeota<br>d_Bacteria,p_Patescibacteria<br>sone [BBLB _ Bacteria ;p_sAR324_clad: _tatescibact e rota(Marine_group_B)<br>EB ¢_sacteria:p_Nitrospirota<br>20% [BB10) ¢c _ BacteriArchae a ip:p_thermoplasmatota_Dadabacteria<br>|) 4_Bacteriayp_Hydrogenedentes<br>10% |) d_Bacteriaip_Dependentiae<br>d__Bacteria:p_Nitrospinota<br>om — |_}_|<br>3 8 8 3<br>Sample<br><!-- End of picture text -->

**Figure 14: Comparative taxonomy at phylum level** 

**<mark>Note: Images of other taxonomies (i.e from phylum level to species level) can be visualized from "</mark>** **_<mark>05_Taxonomy_barplot/index.html</mark>_** **<mark>". For changing the taxonomy level, change the level tab in the index.html.</mark>** 

**Table 13: Taxonomy distribution at Phylum level** 

|**Phylum**|**C4**|**C1**|**C2**|**C3**|
|---|---|---|---|---|
|**d__Bacteria;p__Bacteroidota**|31621|21054|24225|33066|



Unigenome | Confidential 

35 

Restricted use only 

& <mark>La</mark> ~~—~~ Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in <u>_sUNIGENOM= :</u> 

|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Proteobacteria**<br><br>|157182<br><br><br><br>|148864<br><br><br><br>|174930<br><br><br><br>|NGS-260176 | Date: 06-07-26<br>130719<br> <br><br>|
|---|---|---|---|---|---|---|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Firmicutes**<br><br>|47259<br><br><br>|23141<br><br>~~O~~<br>|32425<br><br><br>|17393<br><br>|
|**d_**<br>|**_Bacteria;__**<br>||102<br><br><br>|873<br><br><br>|22<br><br>|266<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Acidobacteriota**<br><br>|232<br><br>~~G~~<br>|2602<br><br>~~O~~<br>|972<br><br>|294<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Planctomycetota**<br><br>|345<br><br><br><br>|980<br><br><br><br>|211<br><br>|425<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Deinococcota**<br>|8<br><br>~~C~~|53<br><br>~~O~~|32<br>|0<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Actinobacteriota**<br>~~p~~<br>|28797<br><br><br><br>|18601<br><br><br><br>|26119<br><br>|9891<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Spirochaetota**<br>|0<br><br>~~G~~|2<br><br>~~O~~|0<br>|0<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Sumerlaeota**<br><br>|47<br><br><br><br>|10<br><br><br><br>|416<br><br>|13<br><br>|
|**d_**<br><br><br>|**_Bacteria;p_**<br><br><br>|**_Verrucomicrobiota**<br><br><br>|708<br><br><br>~~C~~<br><br>|1219<br><br><br>~~O~~<br><br>|77<br><br><br>|31<br><br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Cyanobacteria**<br>|1017<br><br><br>~~G~~<br>|467<br><br><br>~~O~~<br>|193<br>|305<br>|
|**d_**<br><br><br>|**_Archaea;p_**<br><br><br>|**_Crenarchaeota**<br><br><br>|404<br><br><br><br>~~G~~<br><br>|1391<br><br><br><br>~~O~~<br><br>|336<br><br><br>|89<br><br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Nitrospinota**<br>|0<br><br><br>~~G~~<br>|156<br><br><br>~~O~~<br>|0<br>|0<br>|
|**d_**<br><br><br>|**_Bacteria;p_**<br><br><br>|**_Desulfobacterota**<br><br><br>|24<br><br><br><br>~~G~~<br><br>|373<br><br><br><br>~~O~~<br><br>|183<br><br><br>|189<br><br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Campilobacterota**<br><br>|7111<br><br><br>~~G~~<br><br>|3763<br><br><br>~~O~~<br><br>|7226<br><br>|3843<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Chloroflexi**<br><br>|558<br><br><br>~~G~~<br>|1061<br><br><br>~~O~~<br>|168<br><br>|421<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Latescibacterota**<br><br>|0<br><br><br><br>|314<br><br><br><br>|83<br><br>|4<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Myxococcota**<br>|7<br><br>~~G~~|647<br><br>~~O~~|81<br>|67<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Dependentiae**<br>~~p~~<br>|0<br><br><br><br>|84<br><br><br><br>|73<br><br>|0<br><br>|
|**d_**<br><br>|**_Archaea;p_**<br><br>|**_Thermoplasmatota**<br><br>|0<br><br>~~O~~<br><br>|148<br><br>~~e~~<br><br>|16<br><br>|33<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Bdellovibrionota**<br>|290<br><br><br>~~G~~|236<br><br><br>~~O~~|497<br>|100<br>|
|**d_**<br><br><br>|**_Bacteria;p_**<br><br><br>|**_Patescibacteria**<br><br><br>|15<br><br><br><br><br>|161<br><br><br><br><br>|168<br><br><br><br>|131<br><br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Elusimicrobiota**<br><br>|531<br><br><br>|7<br><br>~~O~~<br>|3<br><br><br>|4<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Gemmatimonadota**<br>|10<br><br>|912<br><br>|61<br><br>|177<br>|
|**d_**|**_Bacteria;p_**|**_Dadabacteria**|41|215|53|24|
|**d_**<br>**_B**|**_Bacteria;p_**<br>**)**|**_SAR324_clade(Marine_group**|0<br>|191<br>|246|30|
|**d_**<br>|**_Bacteria;p_**<br>|**_Zixibacteria**<br>|0<br><br>~~G~~<br>|78<br><br>~~O~~<br>|0<br>|0<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Nitrospirota**<br><br>|9<br><br><br>~~G~~<br><br>|205<br><br><br>~~O~~<br><br>|99<br><br>|69<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_NB1-j**<br>|4<br><br><br>~~G~~|562<br><br><br>~~O~~|164<br>|35<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Calditrichota**<br><br>|0<br><br><br><br>|5<br><br><br><br>|51<br><br>|0<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Hydrogenedentes**<br><br>|152<br><br>~~G~~<br>|30<br><br>~~O~~<br>|0<br><br>|0<br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_MBNT15**<br>~~p~~|0<br><br><br>|61<br><br><br>|2<br>|2<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_RCP2-54**<br><br>|0<br><br><br>~~O~~<br>|19<br><br><br>~~e~~<br>|0<br><br>|0<br><br>|
|**d_**<br><br>|**_Archaea;p_**<br><br>|**_Euryarchaeota**<br><br>|0<br><br><br>~~G~~<br>|5<br><br><br>~~O~~<br>|0<br><br>|0<br><br>|
|**d_**<br>|**_Archaea;p_**<br>|**_Nanoarchaeota**<br>|0<br><br><br>|25<br><br><br>|0<br><br>|0<br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Methylomirabilota**<br><br>|0<br><br><br>|20<br><br><br>~~O~~|3<br><br><br>|0<br><br>|
|**d_**<br><br>|**_Bacteria;p_**<br><br>|**_Fusobacteriota**<br><br>|15<br><br><br><br>|0<br><br><br><br>|0<br><br><br>|15<br><br>|
|**d_**<br><br><br>|**_Bacteria;p_**<br><br><br>|**_GAL15**<br><br><br>|28<br><br><br>~~G~~<br>|0<br><br><br>~~O~~<br>|0<br><br><br>|0<br><br><br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Entotheonellaeota**<br>|0<br><br>|65<br><br>|5<br>|0<br>|
|**d_**<br>|**_Bacteria;p_**<br>|**_Acetothermia**<br>|4<br>|14<br>|0<br>|0<br>|



Unigenome | Confidential 

36 

Restricted use only 

|Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite<br>Gujarat Ph+91-79-49006800 | WhatsApp: 6356<br>|Kamden<br>005900 ||u Complex, Pa<br>Email:info@u<br>_sU<br>Y<br>Lea|njarapole, A<br>nigenome.in<br>NI<br>ding Ge<br>A Di|mbawadi, Ahmedabad-380015,<br>| Website: www.unigenome.in<br>NGS-260176 | Date: 06-07-26<br>GENOM=:<br>nomic Innovations<br>vision of USLL|
|---|---|---|---|---|
|**d__Bacteria;p__Marinimicrobia_(SAR406_cla**<br>**de)**|15|0|0|0|
|**d__Bacteria;p__WPS-2**|0|0|0|10|
|**d__Bacteria;p__Armatimonadota**|0|3|0|4|
|**d__Bacteria;p__Fibrobacterota**|0|6|0|0|



**<mark>Note</mark> :** **<mark>Compiled pylum, class, order, family, genus, species count is provided in data deliverables excel file: level-2_taxa, level-3_taxa, level-4_taxa, level-5_taxa, level-6_taxa, level-7_taxa corresponding to phylum, class, order, family, genus, species respectively in folder "</mark>** **_<mark>05_Taxonomy_barplot</mark>_ ”.** 

**Table 14: Relative abundance at Phylum level** 

||**Phylum**|**C4**|**C1**|**C2**|**C3**|
|---|---|---|---|---|---|
|**d__Bacteria;p_**<br>|**_Bacteroidota**<br>|11.434<br>7<br>|9.209<br>|9.0009<br>|16.729<br>6<br>|
|**d__Bacteria;p_**<br><br>|**_Proteobacteria**<br>~~e~~<br>|56.839<br>6<br><br>|65.113<br>3<br><br>|64.995<br>9<br><br>|66.136<br>6<br><br>|
|**d__Bacteria;p_**<br><br>|**_Firmicutes**<br>~~e~~<br>|17.089<br>6<br><br>|10.121<br>9<br><br>|12.047<br>6<br><br>|8.7999<br><br>|
|**d__Bacteria;__**<br><br>||0.0369<br><br>|0.3819<br><br>|0.0082<br><br>|0.1346<br><br>|
|**d__Bacteria;p_**<br>~~a~~|**_Acidobacteriota**<br>|0.0839<br>|1.1381<br>|0.3612<br>|0.1487<br>|
|**d__Bacteria;p_**<br><br>|**_Planctomycetota**<br>~~P~~<br>|0.1248<br><br>|0.4287<br><br>|0.0784<br><br>|0.215<br><br>|
|**d__Bacteria;p_**<br><br>|**_Deinococcota**<br><br>|0.0029<br><br>|0.0232<br><br>|0.0119<br><br>|0<br><br>|
|**d__Bacteria;p_**<br>|**_Actinobacteriota**<br>~~p~~|10.413<br>5<br>|8.1361<br>|9.7046<br>|5.0043<br>|
|**d__Bacteria;p_**<br><br><br>|**_Spirochaetota**<br><br>~~P~~<br>|0<br><br><br>|0.0009<br><br><br>|0<br><br><br>|0<br><br><br>|
|**d__Bacteria;p_**<br><br>|**_Sumerlaeota**<br><br>|0.017<br><br>|0.0044<br><br>|0.1546<br><br>|0.0066<br><br>|
|**d__Bacteria;p_**<br>**~~a~~**|**_Verrucomicrobiota**<br>|0.256<br>|0.5332<br>|0.0286<br>|0.0157<br>|
|**d__Bacteria;p_**<br>|**_Cyanobacteria**<br>|0.3678<br>|0.2043<br>|0.0717<br>|0.1543<br>|
|**d__Archaea;p_**<br><br>|**_Crenarchaeota**<br>~~P~~<br>|0.1461<br><br>|0.6084<br><br>|0.1248<br><br>|0.045<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospinota**<br><br>|0<br><br>|0.0682<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Desulfobacterota**<br><br>|0.0087<br><br>|0.1632<br><br>|0.068<br><br>|0.0956<br><br>|
|**d__Bacteria;p_**<br>**~~a~~**|**_Campilobacterota**<br>|2.5715<br>|1.6459<br>|2.6848<br>|1.9443<br>|
|**d__Bacteria;p_**<br>|**_Chloroflexi**<br>|0.2018<br>|0.4641<br>|0.0624<br>|0.213<br>|
|**d__Bacteria;p_**<br><br>|**_Latescibacterota**<br><br>|0<br><br>|0.1373<br><br>|0.0308<br><br>|0.002<br><br>|
|**d__Bacteria;p_**<br>|**_Myxococcota**<br>|0.0025<br>|0.283<br>|0.0301<br>|0.0339<br>|



Unigenome | Confidential 

37 

Restricted use only 

|Lab Facility: 2A,3A,3B PASL -<br>Gujarat <br>|House, Beside Sahjanand college, Oppos<br> Ph+91-79-49006800 | WhatsApp: 63<br>|ite Kamdenu<br>56005900 |<br><br>|Complex, P<br>Email:info@u<br>_s<br>U<br>Y<br>Lea<br>|anjarapole, A<br>nigenome.in<br>NI<br>ding Ge<br>A Di<br>|mbawadi, Ahmedabad-380015,<br>| Website: www.unigenome.in<br>NGS-260176 | Date: 06-07-26<br>~~—~~<br>~~—~~<br>GSNOME:<br>nomic Innovations<br>vision of USLL<br>|
|---|---|---|---|---|---|
|**d__Bacteria;p_**<br><br>|**_Dependentiae**<br><br>|0<br><br>|0.0367<br><br>|0.0271<br><br>|0<br><br>|
|**d__Archaea;p_**<br><br>|**_Thermoplasmatota**<br><br>|0<br><br><br>|0.0647<br><br>|0.0059<br><br>|0.0167<br><br>|
|**d__Bacteria;p_**<br><br>|**_Bdellovibrionota**<br><br>|0.1049<br><br>~~es~~<br>|0.1032<br><br>|0.1847<br><br>|0.0506<br><br>|
|**d__Bacteria;p_**<br><br>|**_Patescibacteria**<br><br>|0.0054<br><br><br>|0.0704<br><br>|0.0624<br><br>|0.0663<br><br>|
|**d__Bacteria;p_**<br><br>|**_Elusimicrobiota**<br><br>|0.192<br><br>|0.0031<br><br>|0.0011<br><br>|0.002<br><br>|
|**d__Bacteria;p_**<br>|**_Gemmatimonadota**<br>|0.0036<br>|0.3989<br>|0.0227<br>|0.0896<br>|
|**d__Bacteria;p_**<br>|**_Dadabacteria**<br>|0.0148<br>|0.094<br>|0.0197<br>|0.0121<br>|
|**d__Bacteria;p_**<br>**_B)**<br><br>|**_SAR324_clade(Marine_group**<br>~~P~~<br>|0<br><br>|0.0835<br><br>|0.0914<br><br>|0.0152<br><br>|
|**d__Bacteria;p_**<br>|**_Zixibacteria**<br>|0<br>|0.0341<br>|0<br>|0<br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospirota**<br><br>|0.0033<br><br>|0.0897<br><br>|0.0368<br><br>|0.0349<br><br>|
|**d__Bacteria;p_**<br>|**_NB1-j**<br>|0.0014<br>|0.2458<br>|0.0609<br>|0.0177<br>|
|**d__Bacteria;p_**<br><br>|**_Calditrichota**<br><br>|0<br><br>|0.0022<br><br>|0.0189<br><br>|0<br><br>|
|**d__Bacteria;p_**<br>|**_Hydrogenedentes**<br>|0.055<br>|0.0131<br>|0<br>|0<br>|
|**d__Bacteria;p_**<br>|**_MBNT15**<br>|0<br><br>|0.0267<br><br>|0.0007<br><br>|0.001<br>|
|**d__Bacteria;p_**<br>|**_RCP2-54**<br>|0<br><br>~~es~~|0.0083<br><br>~~e~~|0<br><br>~~e~~|0<br>|
|**d__Archaea;p_**<br><br>|**_Euryarchaeota**<br>~~p~~<br>|0<br> <br><br>|0.0022<br> <br><br>|0<br><br><br>|0<br><br>|
|**d__Archaea;p_**<br><br>|**_Nanoarchaeota**<br><br>|0<br><br>|0.0109<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br>|**_Methylomirabilota**<br>|0<br>|0.0087<br>|0.0011<br>|0<br>|
|**d__Bacteria;p_**<br>|**_Fusobacteriota**<br>|0.0054<br>|0<br>|0<br>|0.0076<br>|
|**d__Bacteria;p_**<br><br>|**_GAL15**<br><br>|0.0101<br><br>|0<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br>|**_Entotheonellaeota**<br>|0<br>|0.0284<br>|0.0019<br>|0<br>|
|**d__Bacteria;p_**<br>|**_Acetothermia**<br>|0.0014<br>|0.0061<br>|0<br>|0<br>|
|**d__Bacteria;p_**<br>**de)**|**_Marinimicrobia_(SAR406_cla**|0.0054|0|0|0|
|**d__Bacteria;p_**<br><br>|**_WPS-2**<br>~~p~~<br>|0<br><br>|0<br><br>|0<br><br>|0.0051<br><br>|
|**d__Bacteria;p_**<br><br>|**_Armatimonadota**<br><br>|0<br><br>|0.0013<br><br>|0<br><br>|0.002<br><br>|
|**d__Bacteria;p_**<br>|**_Fibrobacterota**<br>~~P~~|0<br>|0.0026<br>|0<br>|0<br>|



**<mark>Note</mark> :** **<mark>Compiled relative abundance of phylum, class, order, family, genus, species count is provided</mark>** 

**<mark>in data deliverables excel file: level-1_relative_abundance, level-2_relative_abundance, level-3_relative_abundance, level-4_relative_abundance, level-5_relative_abundance, level-6_relative_abundance, level-7_relative_abundance, level-8_relative_abundance corresponding to phylum, class, order, family, genus, species respectively in folder</mark>** 

Unigenome | Confidential 

38 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

**<mark>"</mark>** **_<mark>05_Taxonomy_barplot</mark>_ ”.** 

##### **8.14 Feature/OTU heatmap:** 

<mark>Feature-table plugging having heatmap module was used for generation of feature heatmap. For this, feature table was first collapsed at genus level. Heatmap representation of a feature table with clustering on features and samples axes was done after normalizing the feature table by adding a pseudo count of 1 and then taking the log10 of the table. Feature heatmap at different sequence cutoff is provided in data deliverables entitled</mark> **_<mark>"06_Feature_heatmap".</mark>_** **<mark>However, one heatmap of OTUs having minimum 4000 sequence is provided in figure below for visualization purpose:</mark>** 

Unigenome | Confidential 

39 

Restricted use only 



<!-- Start of picture text -->
gs& UN = IG SNOM<br>AS<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
a<br>Da<br>e@<br>_ e<br>PEREZ SSEREE JESSEERSESSERER<br>PEPPESBEERS TEIPSZEERE SEEPSSSR ESESREELSPTRELESEREERE RE SEEIS JERE EES<br>rere Eri eee PhP eLetter Lee he<br>PEI TERE PE PITECEIEEECUrEireren<br>Eggi esage gs sees eee ese Ise PP e ses<br>2SS4 2288 EF eR Se Iee SIE S2E ERs ees h RE<br>ECEsePESERSZ PEEIESSILCROECOCCOLTOOES Reg E S EEEPOTECHESCSUST EET E S EETE E E A<br>PLALFECLISELPILOILLLELICSLIPebesst Se isteRResSESSs e stesrev eg irseto ysgrLita es e ysses<br>EREQL a SPECS eee ERE I EE EE SEE SEES Re<br>STEGER E EERSTE EEE EIS ETE LER EEE EER ES ol<br>aoeBe ieeeSF FoUZES Ss15838IEEE IESeleseSJ23<238ESR Gees1@238EEE28<br>PECTEDSESSgeegeedeeeeeSESesas§ RSSe"ELESgoersJERSageTESEEEJeess OLEEESELeeesee2%83geeESEes EOE ageSee CECLEa ag3338ERSge<br>SEPSER SES ES 2 eeS PS ER ERI URES EEEEX<br>geoPSEEEEESESees esse8 Fee asieeeSEER zsysesses SERREtg ugJeJs GEEREELSSzeegse<seesEaaTE Y<br>Seggdlleosee ER IER SS<br>scree ge galag seg<br>ELeeh§ehided P hgsghveiteig:Sie Egfigeigaid<br>SEeEeidg > ShesUsd IeE282ESE es eseISTEaR 28SedIE FaeEEESERREesgiIZ ReeseIIS EE gays as ><br>EERE E 2 og £7 ge 3 FE  F get oe<br>sea a8 eo 4 a8 pg 8 bE g<br>oFg5 ataf3 ga,a Fe wv 3Baa Ea)a? vo aeae | 30%S<br>8 ol J ae<br>~ 20<br><!-- End of picture text -->

**Figure 15 : OTU/feature heatmap** 

##### **8.15 α-Diversity** 

<mark>α-Diversity or within-sample diversity is calculated using a feature table which gives idea about species richness. Alpha diversity summarizes the diversity of organisms in a sample with a single number using different metrics in a habitat/sample. The below table summarizes the α-Diversity, where the columns correspond to alpha diversity metrics and the rows correspond to samples and their calculated diversity measurements. Data Deliverables for the same are provided entitled</mark> 

Unigenome | Confidential 

40 

Restricted use only 



<!-- Start of picture text -->
gs& UN IG — SENO M=<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 

**_<mark>"08_Alpha_diversity".</mark>_** 

**Table 15: Alpha-diversity** 

|**SampleID**|**chao1**|**shannon_entrop**<br>**y**|**observed_features**|**ACE**|**simpson_e**|
|---|---|---|---|---|---|
|**C1**|1931.649412|5.948732194|1931|1940.212916|0.005638451|
|**C2**|1288.070822|5.660242475|1287|1298.599417|0.010937866|
|**C3**|1241.243968|5.480993653|1241|1246.626948|0.010519469|
|**C4**|1295.820707|6.230096171|1295|1305.495025|0.019901798|





<!-- Start of picture text -->
e e e @ | 0.020 e<br>41800 1800 . 62 |<br>| 60<br>0.015<br>8 oo 1600 1600<br>S<br>58<br>s<br>e<br>0.010<br>| e<br>1400 1400 1400 e<br>| 56<br>eeceeee<br>e<br>e | e e 0.005 e<br>SH PS SH PS SH PS SAPS SH OS<br><!-- End of picture text -->

**Figure 16 : Alpha-diversity** 

##### **8.16   Rarefaction plot** 

<mark>Rarefaction allows the calculation of species richness for a given number of individual samples, based on the construction of so-called rarefaction curves. This curve is a plot of the number of species as a function of the number of samples. On the left, the steep slope indicates that a large</mark> 

Unigenome | Confidential 

41 

Restricted use only 



<!-- Start of picture text -->
_ss UNIGUN IGE SENO ME<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in NGS-260176 | Date: 06-07-26 <mark>fraction of the species diversity remains to be discovered. The vertical axis displays the diversity of the community, while the horizontal axis displays the number of sequences considered in the diversity calculation. HTML file for rarefaction analysis is provided in data deliverables folder entitled</mark> **<mark>"</mark>** **_<mark>09_Rarefaction_curve". Below provided graph is generated by selecting “Description” in dropdown menu of sample metadata column and “observed_Features” in metric.</mark>_** 



<!-- Start of picture text -->
2.000<br>cence? mec<br>1200 mec<br>eee men<br>2 — =Ocu<br>5 4,000: id ; ee a<br>if<br>200. |<br>‘00 3 720800 00 ob00 0500 ‘omc 120000 ~~—adoo0~—~—~—«edo00”~«S CD00 —~—~C«D~*«C OO<br>Sequencing Depth<br><!-- End of picture text -->

**Figure 17 : Rarefaction plot** 

##### **8.17   Beta Diversity** 

Beta diversity represents the explicit comparison of microbial communities based on their 

Unigenome | Confidential Restricted use only 

42 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : NGS-260176 | Date: 06-07-26 

composition Beta-diversity metrics thus assess the differences between microbial communities. The fundamental output of these comparisons is a square distance matrix where a “distance” or dissimilarity is calculated between every pair of community samples, reflecting the difference in microbial composition between those samples. Beta diversity can be calculated through different statistical methods. The non-phylogenetic based metrics used in for analysis were **bray curtis** and **jaccard** whereas phylogenetic based matrix used were **non-weighted** and **unweighted. Results obtained from all metrics is provided data deliverables folder** **_“10_Beta_diversity”_** . However, result obtained for bray curtis is shown in table and figure below: 

**Table 16: Bray Curtis Distance matrix** 

||**C4**|**C1**|**C2**|**C3**|
|---|---|---|---|---|
|**C4**|0|0.726026|0.592133|0.633934|
|**C1**|0.726026|0|0.756271|0.794156|
|**C2**|0.592133|0.756271|0|0.553488|
|**C3**|0.633934|0.794156|0.553488|0|



Unigenome | Confidential Restricted use only 

43 



<!-- Start of picture text -->
Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
Axis 2 (27.98 %) 4<br>/ 0.67 %)<br>J<br>Axis 3 (21°35 %)<br><!-- End of picture text -->

##### **Figure 18: Principal Coordinates plot for samples. The first three principal axes are shown. Principal coordinate analysis is based on bray Curtis distance matrix for different samples** 

**Note: Emperor plot visualization can be switched by changing the option “scatter” from color tab provided on right-hand side bar. Result for all 4 matrix namely, bray curtis, jaccard, non-weighted and unweighted are provided in data deliverables folder “** **_10_Beta_diversity_ ”.** 

Unigenome | Confidential 

44 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

##### **8.18  Krona graph** 

<mark>Krona is an interactive visualization tool for exploring the composition of metagenomes within a Web browser. Krona allows hierarchical metagenome data to be explored with zooming, multilayered pie charts. Krona graph was generated from feature table and taxonomy assigned by qiime2.</mark> **<mark>Krona for one of the sample is given in figure below for species taxonomy. However, krona for all samples is provided as a part of data deliverables folder</mark>** **_<mark>“11_Krona_graph/index.html”.</mark>_** **<mark>The taxa level can be changed using “Max_depth” column for phylum (max depth: 2) to species (max depth: 7).</mark>** 

Unigenome | Confidential 

45 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in “ UNIGENOM= : NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
ff,<br>ee<br>“ny ce<br>ee<br>sao?<br>0 mang<br>"my<br>“sy<br>. 4 %,<br><!-- End of picture text -->

**Figure 19: Krona graph for sample “C2”** 

**<mark>Group 4: C1, C5, C6 and C7 Analysis</mark>** 

##### **8.19 Taxonomy Analysis** 

##### **8.19.1 Feature summary** 

**Table 17: Feature summary** 

|**Sample**<br>**ID**|**PE seq**|**Joined**<br>**filtered reads**|**denoised**<br>**sequenced**<br>**(belonging to**<br>**OTUs)**|**Filtered sequences***<br>**(belonging to OTUs)**|**Filtered**<br>**feature**<br>**count/OTUs**|
|---|---|---|---|---|---|



Unigenome | Confidential 

46 

Restricted use only 

|||||_sUNI<br>Y<br>Leading Gen<br>A Divi|ENOM=:<br>omic Innovations<br>sion of USLL|
|---|---|---|---|---|---|
|Lab Fa|cility: 2A,3A,3B PASL -<br>Gujarat|House, Beside Sahjan<br> Ph+91-79-49006|and college, Opposite Kamde<br>800 | WhatsApp: 6356005900|nu Complex, Panjarapole, Am<br>| Email:info@unigenome.in |<br>|bawadi, Ahmedabad-380015,<br>Website: www.unigenome.in<br>NGS-260176|Date: 06-07-26<br>|
|**C1**|397611|377553|233516|228622|1930|
|**C5**|489249|464515|279585|277367|1957|
|**C6**|617262|588566|327807|327277|1388|
|**C7**|456479|432950|267845|267155|1139|



<mark>*Filtered sequences: Total sequences belonging to features remained after removing features consisting of single sequences as well as having mitochondrial hits.</mark> 

<mark>*Filtered feature count: Number of features remained after removing features consisting of single sequences as well as having mitochondrial hits.</mark> 

**<mark>Further detail of above stats obtained can be found in data deliverables folders:</mark>** **_<mark>01 Cutadapt trimmed 02 PE Joined and filtered 03 Deblur denoised feature 04 deblur filter contam</mark>_** 

##### **8.19.2 Taxonomy Distribution:** 

<mark>Taxonomy distribution has been shown just of phylum level in the below mentioned graph and the table. However, complete taxonomy distribution at Phylum, Class, Order, Family, genus, species has been provided in data deliverables folder “</mark> **_<mark>05_Taxonomy_barplot</mark>_** ”. 

Unigenome | Confidential Restricted use only 

47 



<!-- Start of picture text -->
isaSS}& — —=<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
100% Bl <_Becininp Proteobacteria [Bl 6__Bacteiap_Latesciacteota<br>17) c_Bacteriaip_Bacteroidota (10) a Bacteiap_Acetthermia<br>90% 17) 4__Bacteriaip_Firmicutes 4 Bacteriap _Deinococeota<br>Tl d_Bacteria;p__Actinobacteriota | Bacteriap_N ota<br>Ble c_sacerap_campicracecasocterap_spocaccota nanBl vtcccstemnece<br>on Io seep sconce Tiosnore<br>Bil 6secieia_Plancomyeetoa Bi ectocwarn<br>Bi _pecteria_ (00) &_Archaea.p_Holobacterota<br>70% Ti «sce cht Wi conmer oes<br>(10) «_Bacteraip_cyanobacteria d_Archaea;p_Nanoarchaeota<br>Bl @_Archaeaip_Crenarchacota TB c_Bacteriaip_entis<br>60% Bl c6 _ 22ctsec e ni ap _verucomerobita_noty B BBB 6« _s ea cteria p_methylomirablotan_sumeriaeota<br>* [Bl ¢_Sacerinp_Cemmatinonadota Bi cctewcs terse<br>2A TE <sc.rap_remenasnaca meaSAR ce<br>150%@ 1)7) «_Bacteria;p_Desuifobacterota4Bacteriain_wes-2 [BB«Achaea c__Bacteiap_spicchaetota|_Archaea,__<br>2 (1) «_Bectenain_Dadabactena d_Bacteria;p_Elusimicrobiota<br>3 4_Bacteria:p_Bdellovibrionota<br>10% [Bl c__Bacteria;p_SAR324_clade(Marine_group_8) BilBh emacsc_octerap_FoPu‘zsun<br>I< ecwne_neoin Be stones spose<br>30% Bii[1 c_soctep_cotstctota&-exceuy_PasconcesBacteria _Dependentiae Tlenc_s2xera;p_Amatimonadota<br>20%<br>~ ma<br>a __ |__| |<br>+A<br>38 8 5<br>Sample<br><!-- End of picture text -->

**Figure 20: Comparative taxonomy at phylum level** 

**<mark>Note: Images of other taxonomies (i.e from phylum level to species level) can be visualized from "</mark>** **_<mark>05_Taxonomy_barplot/index.html</mark>_** **<mark>". For changing the taxonomy level, change the level tab in the index.html.</mark>** 

##### **Table 18: Taxonomy distribution at Phylum level** 



<!-- Start of picture text -->
C C C C<br>Phylum<br>5 1 6 7<br><!-- End of picture text -->

Unigenome | Confidential 

48 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in <u>_s UNIGENOM= :</u> NGS-260176 | Date: 06-07-26 

||2<br>|2<br>|3<br>|9<br>|
|---|---|---|---|---|
|**d__Bacteria;p__**<br>|**Bac**<br>1<br>4|1<br>0|2<br>8|0<br>1|
|**teroidota**|5|5|9|0|
||6|6|6|6|
||1|1|2|1|
||3|4|4|3|
|**d__Bacteria;p__**|**Pro**<br>9|8|5|8|
|**teobacteria**|5|8|9|6|
||5|6|5|4|
||5|3|2|0|
|**d__Bacteria;p__**<br>|**Acti**<br>3<br>2<br>7|1<br>8<br>6|1<br>6<br>3|1<br>0<br>7|
|**nobacteriota**|4|0|0|9|
||4|2|4|2|
|**d__Bacteria;p__**<br>|**Fir**<br>4<br>6<br>9|2<br>3<br>1|2<br>3<br>2|2<br>0<br>4|
|**micutes**|0|3|6|2|
||8|9|1|3|
|**d__Bacteria;p__**<br>|**Bde**<br>4<br>0|2<br>3|1<br>2|2<br>2|
|**llovibrionota**|5|6|5|4|
|**d__Bacteria;__**|3<br>4<br>4|8<br>7|1<br>1|5<br>8|
||1|3|5||
|**d__Bacteria;p__**|**Pla**<br>2<br>3|9<br>7|1<br>0|2<br>1|
|**nctomycetota**|0<br>3|9|6<br>1|8|
|**d__Archaea;p__**<br>|**The**<br>9<br>5|1<br>4|1<br>7|1<br>|
|**rmoplasmatota**|8|8|7|2|
|**d__Bacteria;p__**|**Aci**<br>2<br>6|2<br>6|9<br>2|1<br>4|
|**dobacteriota**|3<br>8|0<br>2|0|7|
|**d__Bacteria;p__**<br>|**Cya**<br>3<br>8|4<br>6|1<br>1<br>|1<br>1|
|**nobacteria**|3|7|6<br>8|7<br>4|
|**d__Bacteria;p__**<br>|**NB**<br>8<br>7|5<br>6|1<br>6|1<br>|
|**1-j**|7|2|5|2|



Unigenome | Confidential 

49 

Restricted use only 

|Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opp<br>Gujarat Ph+91-79-49006800 | WhatsApp:|osite<br>63560<br>7|Kam<br>0590<br>|denu<br>0 | E<br><br>_<br>Y|Com<br>mail:<br><br>s<br>|plex, Panjarapole, Ambawadi, Ahmedabad-380015,<br>info@unigenome.in | Website: www.unigenome.in<br>NGS-260176 | Date: 06-07-26<br>UNIGENOM=:<br>Leading Genomic Innovations<br>A Division of USLL|
|---|---|---|---|---|---|
|**d__Bacteria;p__My**<br>**xococcota**|7<br>1<br>4|6<br>4<br>7|2<br>2<br>1|2<br>3<br>0||
|**d__Bacteria;p__Chl**<br>**oroflexi**|1<br>7<br>9<br>4|1<br>0<br>6<br>1|1<br>0<br>5<br>1|2<br>5<br>8||
|**d__Bacteria;p__Ver**<br>**rucomicrobiota**|7<br>1<br>5|1<br>2<br>1<br>9|2<br>6<br>0|1<br>5||
|**d__Bacteria;p__Dep**<br>**endentiae**|3<br>5<br>3|8<br>4|0|2||
|**d__Bacteria;p__Ca**<br>**mpilobacterota**|9<br>8<br>7<br>5|3<br>7<br>6<br>3|2<br>0<br>6<br>8|3<br>6<br>6<br>3||
|**d__Bacteria;p__Ent**<br>**otheonellaeota**<br>**d__Bacteria;p__MB**<br>**NT15**|3<br>9<br>3<br>|6<br>5<br>6<br>1<br>|0<br>0|6<br>2<br>0||
|**d__Archaea;p__Cre**<br>**narchaeota**|1<br>0<br>3<br>7|1<br>3<br>9<br>1|9|3<br>0||
|**d__Bacteria;p__Pat**<br>**escibacteria**|1<br>4|1<br>6<br>1|2<br>9<br>8|1<br>3||
|**d__Bacteria;p__Ge**<br>**mmatimonadota**|3<br>2<br>5|9<br>1<br>2|8<br>7|2<br>2<br>9||
|**d__Bacteria;p__WP**<br>**S-2**|5<br>5|0|5<br>6<br>7|4<br>9<br>8||
|**d__Bacteria;p__Lat**<br>**escibacterota**|9<br>7|3<br>1<br>4|3|0||
|**d__Bacteria;p__Des**<br>**ulfobacterota**|6<br>9<br>7|3<br>7<br>3|4<br>2|6<br>5||
|**d__Bacteria;p__Ar**<br>**matimonadota**|0|3|0|0||
|**d__Bacteria;p__Syn**<br>**ergistota**|3|0|0|0||



Unigenome | Confidential 

50 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in <u>_s UNIGENOM= :</u> NGS-260176 | Date: 06-07-26 

|**d__Bacteria;p__Nitr**<br>**ospirota**|2<br>3<br>1|2<br>0<br>5|2<br>2<br>6|2<br>4|
|---|---|---|---|---|
|**d__Bacteria;p__Cal**<br>**ditrichota**|6<br>6<br>0|5|0|0|
|**d__Bacteria;p__SA**|5|1|||
|**R324_clade(Marine**<br>**_group_B)**|6<br>2|9<br>1|3|0|
|**d__Archaea;p__Eur**<br>**yarchaeota**|0|5|0|2|
|**d__Bacteria;p__Dad**<br>**abacteria**|8<br>1<br>3|2<br>1<br>5|3|4|
|**d__Bacteria;p__Nitr**<br>**ospinota**|5<br>6|1<br>5<br>6|0|0|
|**d__Archaea;p__Hal**<br>**obacterota**|0|0|1<br>0<br>0|0|
|**d__Bacteria;p__Fus**<br>**obacteriota**|0|0|4|1<br>5<br>4|
|**d__Bacteria;p__Cal**<br>**disericota**|2|0|0|0|
|**d__Bacteria;p__Su**<br>**merlaeota**|2<br>3|1<br>0|0|0|
|**d__Bacteria;p__Elu**<br>**simicrobiota**|0|7|0|0|
|**d__Archaea;p__Nan**<br>**oarchaeota**|4<br>7|2<br>5|5|0|
|**d__Bacteria;p__Fib**<br>**robacterota**|0|6|1<br>1<br>2|0|
|**d__Bacteria;p__Hy**|7|3|2|2|
|**drogenedentes**|0|0||6|
|**d__Bacteria;p__Met**<br>**hylomirabilota**|2<br>8|2<br>0|0|0|
|**d__Bacteria;p__Dei**|1<br>9|5|1|5|
|**nococcota**|1|3|1|1|
|**d__Bacteria;p__FC**<br>**PU426**|6|0|0|0|
|**d__Bacteria;p__Ace**<br>**tothermia**|2<br>7<br>4|1<br>4|4<br>6|2<br>3|



Unigenome | Confidential 

51 

Restricted use only 

& <mark>— —</mark> Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in <u>_sUNIGENOME :</u> NGS-260176 | Date: 06-07-26 

|**d__Bacteria;p__Zixi**<br>**bacteria**|0|7<br>8|0|0|
|---|---|---|---|---|
|**d__Bacteria;p__Spi**<br>**rochaetota**|7|2|0|0|
|**d__Bacteria;p__Ma**|||1||
|**rinimicrobia_(SAR4**<br>**06_clade)**|0|0|5|0|
|**d__Bacteria;p__RC**<br>**P2-54**|0|1<br>9|0|0|
|**d__Archaea;__**|8|0|0|0|



**<mark>Note</mark> :** **<mark>Compiled pylum, class, order, family, genus, species count is provided in data deliverables excel file: level-2_taxa, level-3_taxa, level-4_taxa, level-5_taxa, level-6_taxa, level-7_taxa corresponding to phylum, class, order, family, genus, species respectively in folder "</mark>** **_<mark>05_Taxonomy_barplot</mark>_ ”.** 

##### **Table 19: Relative abundance at Phylum level** 

||**Phylum**|**C5**|**C1**|**C6**|**C7**|
|---|---|---|---|---|---|
|**d__Bacteria;p_**|**_Bacteroidota**|7.7356|9.21|10.0514|33.728|
|**d__Bacteria;p_**|**_Proteobacteria**|50.314<br>2|65.1132|75.151|51.895|
|**d__Bacteria;p_**|**_Actinobacteriota**|11.805<br>3|8.1366|4.9817|4.0396|
|**d__Bacteria;p_**<br>|**_Firmicutes**<br>|16.911<br>9<br>|10.1211<br>|7.1074<br>|7.6446<br>|
|**d__Bacteria;p_**<br><br>|**_Bdellovibrionota**<br><br>|0.146<br><br>|0.1032<br><br>|0.0382<br><br>|0.0838<br><br>|
|**d__Bacteria;__**<br><br>||1.2406<br><br>|0.3819<br><br>|0.0351<br><br>|0.0217<br><br>|
|**d__Bacteria;p_**<br><br>|**_Planctomycetota**<br><br>|0.8303<br><br>|0.4282<br><br>|0.3242<br><br>|0.0816<br><br>|
|**d__Archaea;p_**<br><br>|**_Thermoplasmatota**<br><br>|0.3454<br><br>|0.0647<br><br>|0.0541<br><br>|0.0045<br><br>|
|**d__Bacteria;p_**<br><br>|**_Acidobacteriota**<br><br>|0.9511<br><br>|1.1381<br><br>|0.2811<br><br>|0.055<br><br>|
|**d__Bacteria;p_**<br><br>|**_Cyanobacteria**<br><br>|0.1381<br><br><br>|0.2043<br><br>|0.3569<br><br>|0.4394<br><br>|
|**d__Bacteria;p_**<br><br>|**_NB1-j**<br><br>|0.3162<br><br>~~G~~<br>|0.2458<br><br>|0.0504<br><br>|0.0045<br><br>|
|**d__Bacteria;p_**<br><br>|**_Myxococcota**<br><br>|2.7812<br><br><br>|0.283<br><br>|0.0675<br><br>|0.0861<br><br>|
|**d__Bacteria;p_**<br><br>|**_Chloroflexi**<br>~~a~~<br>|0.6468<br><br>|0.4641<br><br>|0.3211<br><br>|0.0966<br><br>|
|**d__Bacteria;p_**<br><br>|**_Verrucomicrobiota**<br><br>|0.2578<br><br>|0.5332<br><br>|0.0794<br><br>|0.0056<br><br>|
|**d__Bacteria;p_**<br><br>|**_Dependentiae**<br><br>|0.1273<br><br>|0.0367<br><br>|0<br><br>|0.0007<br><br>|
|**d__Bacteria;p_**<br><br>|**_Campilobacterota**<br><br>|3.5603<br><br>|1.6459<br><br>|0.6319<br><br>|1.3711<br><br>|
|**d__Bacteria;p_**<br><br>|**_Entotheonellaeota**<br><br>|0.0141<br><br>|0.0284<br><br>|0<br><br>|0.0232<br><br>|
|**d__Bacteria;p_**<br>|**_MBNT15**<br>|0.0011<br>|0.0267<br>|0<br>|0<br>|



Unigenome | Confidential 

52 

Restricted use only 

& <mark>La</mark> ~~—~~ Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in <u>_sUNIGENOM= :</u> 

|**d__Archaea;p_**<br><br>|**_Crenarchaeota**<br><br>|0.3739<br><br><br>|0.6084<br><br><br>|0.0027<br><br><br>|NGS-260176 | Date: 06-07-26<br>0.0112<br> <br><br>|
|---|---|---|---|---|---|
|**d__Bacteria;p_**<br><br>|**_Patescibacteria**<br>~~p~~<br>|0.005<br><br>|0.0704<br><br>|0.0911<br><br>|0.0049<br><br>|
|**d__Bacteria;p_**<br><br>|**_Gemmatimonadota**<br><br>|0.1172<br><br>|0.3989<br><br>|0.0266<br><br>|0.0857<br><br>|
|**d__Bacteria;p_**<br><br>|**_WPS-2**<br><br>|0.0198<br><br>|0<br><br>|0.1732<br><br>|0.1864<br><br>|
|**d__Bacteria;p_**<br><br>|**_Latescibacterota**<br><br>|0.035<br><br>|0.1373<br><br>|0.0009<br><br>|0<br><br>|
|**d__Bacteria;p_**<br>|**_Desulfobacterota**<br>~~p~~|0.2513<br>|0.1632<br>|0.0128<br>|0.0243<br>|
|**d__Bacteria;p_**<br><br>|**_Armatimonadota**<br><br>|0<br><br>|0.0013<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Synergistota**<br><br>|0.0011<br><br>|0<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospirota**<br><br>|0.0833<br><br>|0.0897<br><br>|0.0691<br><br>|0.009<br><br>|
|**d__Bacteria;p_**<br><br>|**_Calditrichota**<br><br>|0.238<br><br>|0.0022<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_SAR324_clade(Marine_group_B)**<br><br>|0.2026<br><br>|0.0835<br><br>|0.0009<br><br>|0<br><br>|
|**d__Archaea;p_**<br>|**_Euryarchaeota**<br>|0<br>|0.0022<br>|0<br>|0.0007<br>|
|**d__Bacteria;p_**<br><br>|**_Dadabacteria**<br><br>|0.2931<br><br>|0.094<br><br>|0.0009<br><br>|0.0015<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospinota**<br><br>|0.0202<br><br>|0.0682<br><br>|0<br><br>|0<br><br>|
|**d__Archaea;p_**<br><br>|**_Halobacterota**<br><br>|0<br><br>|0<br><br>|0.0306<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Fusobacteriota**<br><br>|0<br><br>|0<br><br>|0.0012<br><br>|0.0576<br><br>|
|**d__Bacteria;p_**<br><br>|**_Caldisericota**<br><br>|0.0007<br><br>|0<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Sumerlaeota**<br><br>|0.0083<br><br>|0.0044<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Elusimicrobiota**<br><br>|0<br><br>|0.0031<br><br>|0<br><br>|0<br><br>|
|**d__Archaea;p_**<br>|**_Nanoarchaeota**<br>|0.0169<br>|0.0109<br>|0.0015<br>|0<br>|
|**d__Bacteria;p_**<br><br>|**_Fibrobacterota**<br><br>|0<br><br>|0.0026<br><br>|0.0342<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Hydrogenedentes**<br><br>|0.0252<br><br>|0.0131<br><br>|0.0006<br><br>|0.0097<br><br>|
|**d__Bacteria;p_**<br><br>|**_Methylomirabilota**<br><br>|0.0101<br><br>|0.0087<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Deinococcota**<br><br>|0.0689<br><br>|0.0232<br><br>|0.0034<br><br>|0.0191<br><br>|
|**d__Bacteria;p_**<br><br>|**_FCPU426**<br><br>|0.0022<br><br>|0<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Acetothermia**<br><br>|0.0988<br><br>|0.0061<br><br>|0.0141<br><br>|0.0086<br><br>|
|**d__Bacteria;p_**<br>|**_Zixibacteria**<br>|0<br>|0.0341<br>|0<br>|0<br>|
|**d__Bacteria;p_**<br>|**_Spirochaetota**<br>~~C~~|0.0025<br>|0.0009<br>|0<br>|0<br>|
|**d__Bacteria;p_**<br>|**_Marinimicrobia_(SAR406_clade)**<br>|0<br>|0<br>|0.0046<br>|0<br>|
|**d__Bacteria;p_**<br><br>|**_RCP2-54**<br><br>|0<br><br>|0.0083<br><br>|0<br><br>|0<br><br>|
|**d__Archaea;__**<br>||0.0029<br>|0<br>|0<br>|0<br>|



**<mark>Note</mark> :** **<mark>Compiled relative abundance of phylum, class, order, family, genus, species count is provided</mark>** 

**<mark>in data deliverables excel file: level-1_relative_abundance, level-2_relative_abundance, level-3_relative_abundance, level-4_relative_abundance, level-5_relative_abundance, level-6_relative_abundance, level-7_relative_abundance, level-8_relative_abundance corresponding to phylum, class, order, family, genus, species respectively in folder</mark>** 

Unigenome | Confidential 

53 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

**<mark>"</mark>** **_<mark>05_Taxonomy_barplot</mark>_ ”.** 

##### **8.20 Feature/OTU heatmap:** 

<mark>Feature-table plugging having heatmap module was used for generation of feature heatmap. For this, feature table was first collapsed at genus level. Heatmap representation of a feature table with clustering on features and samples axes was done after normalizing the feature table by adding a pseudo count of 1 and then taking the log10 of the table. Feature heatmap at different sequence cutoff is provided in data deliverables entitled</mark> **_<mark>"06_Feature_heatmap".</mark>_** **<mark>However, one heatmap of OTUs having minimum 3000 sequence is provided in figure below for visualization purpose:</mark>** 

Unigenome | Confidential 

54 

Restricted use only 



<!-- Start of picture text -->
s& UN IGE — N<br>yy Leading Genomic —_ Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
os<br>-o<br>ae oocs<br>SERERSESEEREETESeEseEssERLEJESUS\8S4RELEERESESSEE¥ ELE LEEgs 48TSSwsEERE LLL ERETi eeite38<br>eCESSE E SESC CESSS ESE MESTOELSEEREEG I E SERIECEPIELELTELESeee RSE TESS<br>SEISESUreeugese5é  ESSLere8 8CeePercegEeeesieseaegeisS ESE MeerSET SETttre rerIETSheeGretePRE isosIIS<br>4 8 | & g 8 4<br>eSa ESTATE CPT RETEPELELEAP<br>PELTSELS LESBeesELECTS eESEdssRESse egEEEeeSERSsegsEEgsE<br>EEEPPPEPELSeceessG5 SESLEELESESCUTEP IES E L E LELISLETAEE ee gee LEEsear tase<br>si= 3 geesigeeeteoss F<br>bud isbayiaggieeg<br>Weee i leiabayegydiga ba?<br>eS Lt PEELLELes PPP ESTEESS GEERPEETEE GT EELL E LESEE EAE gel2a3<br>PiG;liSESEREPE82238segs8 adeSEReSseeeeseesecgaedaiUGSyee yseiggeasey= LEEaaisiaegacaeseeeysSesbee esdgis eesFasa8F<br>PETELLesee eZeePALETTETe AESE LEEELITNESE FosseET SBREL ReELE,sess le SolzoBe &<br>EEPPPLLOIIER<br>PERS 2 PEELS TierSESS EGtitiiriiiiaenLIES EE EE IS e365<br>PEPeelsCDIELELESEOEILPTITPITESIEESTI OLE<br>ELPAgigiegeezegsigaieé LELOICLTSOLEISLECLELTLE ere seer datos PsP Fests seesCTL LS<br>LER EGTETAETEECESTELILETELLESEShe RS" 8 88 ss g EesSs<br>LUPETAPELLTIECTIT LEE MELT an<br>OPE GTUCEE CEES Prete teeter<br>SOE CEPILIE APR ET LPI T Sages aaa<br>biilgdiaig @:gehsiaci PPEbSeo Gas<br>PeheetbSies Eee etee ls seggetie Fes<br>PELE QEa2 See-dibees paggeg) 4c<br>Erg erted seeé arezal Elewep adydB EIEReEE2 138 8 sal@ apif<br>df $8253 2 23 Bree 2 gdhae Hy g<br>pe Eerge ge gi 7 dipe g gecae i 33<br>oe ag € £855 & 28 al a! g<br>apo SEl OB Og i} £ej ag gaged3 cs oJ 848ow 5s 6o<br>é ~| =) 8= oo 1 od 1 gE25 v if3 13a<br>ol = 83 sl 2<br>ah 5<br><!-- End of picture text -->

**Figure 21 : OTU/feature heatmap** 

##### **8.21 α-Diversity** 

<mark>α-Diversity or within-sample diversity is calculated using a feature table which gives idea about species richness. Alpha diversity summarizes the diversity of organisms in a sample with a single number using different metrics in a habitat/sample. The below table summarizes the α-Diversity, where the columns correspond to alpha diversity metrics and the rows correspond to samples and their calculated diversity measurements. Data Deliverables for the same are provided entitled</mark> **_<mark>"08_Alpha_diversity".</mark>_** 

Unigenome | Confidential 

55 

Restricted use only 



<!-- Start of picture text -->
s UNI GS ENOM<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 

**Table 20: Alpha-diversity** 

|**SampleID**|**chao1**|**shannon_entrop**<br>**y**|**observed_features**|**ACE**|**simpson_e**|
|---|---|---|---|---|---|
|**C1**|1930.595294|5.948674034|1930|1938.804577|0.005641323|
|**C5**|1957.19962|7.418096996|1957|1962.884789|0.017921006|
|**C6**|1388.649351|5.403649801|1388|1398.885458|0.011383448|
|**C7**|1139.988732|4.429663811|1139|1150.637904|0.00503298|





<!-- Start of picture text -->
e e e @ | 0.020 e<br>41800 1800 | 62 |<br>| | 60 0.015<br>8 oo 1600 1600<br>S<br>58<br>s<br>| e e<br>1400 1400 1400 | e 0.010<br>| | 56<br>°ye°ee<br>e<br>e | | e e 0.005 e<br>SH PS OAH Pe SH PS SAPS SH OS<br><!-- End of picture text -->

**Figure 22 : Alpha-diversity** 

##### **8.22 Rarefaction plot** 

<mark>Rarefaction allows the calculation of species richness for a given number of individual samples, based on the construction of so-called rarefaction curves. This curve is a plot of the number of species as a function of the number of samples. On the left, the steep slope indicates that a large fraction of the species diversity remains to be discovered. The vertical axis displays the diversity</mark> 

Unigenome | Confidential 

56 

Restricted use only 



<!-- Start of picture text -->
_sws UNI GE= NOM<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in NGS-260176 | Date: 06-07-26 <mark>of the community, while the horizontal axis displays the number of sequences considered in the diversity calculation. HTML file for rarefaction analysis is provided in data deliverables folder entitled</mark> **<mark>"</mark>** **_<mark>09_Rarefaction_curve". Below provided graph is generated by selecting “Description” in dropdown menu of sample metadata column and “observed_Features” in metric.</mark>_** 



<!-- Start of picture text -->
2,000<br>Sime<br>ee Soc<br>— ae =O<br>piper Soc<br>600 - a Z<br>400: f<br>.<br>S000 3 7050 40000 ~~ ~—~«CG~C«oOO —anooo —~—va0000~—~—~—~edO00~—~=~«edOo0~—~=«—~CaCO—~—~CaOO<br>‘Sequencing Depth<br><!-- End of picture text -->

**Figure 23 : Rarefaction plot** 

##### **8.23  Beta Diversity** 

Beta diversity represents the explicit comparison of microbial communities based on their composition Beta-diversity metrics thus assess the differences between microbial communities. 

Unigenome | Confidential Restricted use only 

57 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : NGS-260176 | Date: 06-07-26 

The fundamental output of these comparisons is a square distance matrix where a “distance” or dissimilarity is calculated between every pair of community samples, reflecting the difference in microbial composition between those samples. Beta diversity can be calculated through different statistical methods. The non-phylogenetic based metrics used in for analysis were **bray curtis** and **jaccard** whereas phylogenetic based matrix used were **non-weighted** and **unweighted. Results obtained from all metrics is provided data deliverables folder** **_“10_Beta_diversity”_** . However, result obtained for bray curtis is shown in table and figure below: 

**Table 21: Bray Curtis Distance matrix** 

||**C5**|**C1**|**C6**|**C7**|
|---|---|---|---|---|
|**C5**|0|0.7782<br>89|0.8118<br>03|0.8437<br>77|
|**C1**|0.7782<br>89|0|0.7818<br>54|0.8032<br>08|
|**C6**|0.8118<br>03|0.7818<br>54|0|0.7316<br>09|
|**C7**|0.8437<br>77|0.8032<br>08|0.7316<br>09|0|



Unigenome | Confidential Restricted use only 

58 



<!-- Start of picture text -->
Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
Axis 2 (31.56 %) i] c<br>| | cs<br>a cé<br>Oo 7<br>°<br>YOy 0.28 %)<br>a<br>A<br>Axis 3 (28.16 %)<br><!-- End of picture text -->

##### **Figure 24: Principal Coordinates plot for samples. The first three principal axes are shown. Principal coordinate analysis is based on bray Curtis distance matrix for different samples** 

**Note: Emperor plot visualization can be switched by changing the option “scatter” from color tab provided on right-hand side bar. Result for all 4 matrix namely, bray curtis, jaccard, non-weighted and unweighted are provided in data deliverables folder “** **_10_Beta_diversity_ ”.** 

Unigenome | Confidential 

59 

Restricted use only 



<!-- Start of picture text -->
_s& UN IG — ENOM<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in NGS-260176 | Date: 06-07-26 

##### **8.24  Krona graph** 

<mark>Krona is an interactive visualization tool for exploring the composition of metagenomes within a Web browser. Krona allows hierarchical metagenome data to be explored with zooming, multilayered pie charts. Krona graph was generated from feature table and taxonomy assigned by qiime2.</mark> **<mark>Krona for one of the sample is given in figure below for species taxonomy. However, krona for all samples is provided as a part of data deliverables folder</mark>** **_<mark>“11_Krona_graph/index.html”.</mark>_** **<mark>The taxa level can be changed using “Max_depth” column for phylum (max depth: 2) to species (max depth: 7).</mark>** 



<!-- Start of picture text -->
oe ee a<br>% \ we<br>na, ie<br>ca a<br>ae<br>SSetgg<br>roo<br>gee cee See,<br>we<br>tN<br>“ms<br>a<br>i<br><!-- End of picture text -->

Unigenome | Confidential 

60 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

##### **Figure 25: Krona graph for sample “C5”** 

#### **<mark>Group 5: C1, C4 and C7 Analysis</mark>** 

##### **8.25 Taxonomy Analysis** 

##### **8.25.1 Feature summary** 

**Table 22: Feature summary** 

|**Sample**<br>**ID**|**PE seq**|**Joined**<br>**filtered reads**|**denoised**<br>**sequenced**<br>**(belonging to**<br>**OTUs)**|**Filtered sequences***<br>**(belonging to OTUs)**|**Filtered**<br>**feature**<br>**count/OTUs**|
|---|---|---|---|---|---|
|**C1**|397611|377553|233516|228622|1930|
|**C5**|489249|464515|279585|277367|1957|
|**C6**|617262|588566|327807|327277|1388|



<mark>*Filtered sequences: Total sequences belonging to features remained after removing features consisting of single sequences as well as having mitochondrial hits.</mark> 

<mark>*Filtered feature count: Number of features remained after removing features consisting of single sequences as well as having mitochondrial hits.</mark> 

**<mark>Further detail of above stats obtained can be found in data deliverables folders:</mark>** **_<mark>01 Cutadapt trimmed 02 PE Joined and filtered 03 Deblur denoised feature 04 deblur filter contam</mark>_** 

Unigenome | Confidential Restricted use only 

61 

NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
SSSS}& — —=<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

##### **8.25.2 Taxonomy Distribution:** 

<mark>Taxonomy distribution has been shown just of phylum level in the below mentioned graph and the table. However, complete taxonomy distribution at Phylum, Class, Order, Family, genus, species has been provided in data deliverables folder “</mark> **_<mark>05_Taxonomy_barplot</mark>_** ”. 



<!-- Start of picture text -->
100% IB __Bactora;p_Proteobacteria [EB c__Bacteriaip<br>a _SAR324 clade(Marine_group_B)<br>90% | ¢_Bactoriaip_Bacterldota4_Baciria:p_Fisrleutes ; [BB(0) c_Bacteriap_Patescibacteria¢_Bacteria;p_Fusobacteriota<br>| 4_Bacteria;p__Actinobacteriota () ¢_Archaea:p_Thermoplasmatota<br>BE ¢_Bactoria;p_Camplabecterota«_Bocioriaip_Aciobacterita [BE é_Bacteria;p_Nitrospinota¢__Bacteriap_Entotheonciacota<br>20% | 4_Bacteray P__Cyanatbacteria [EB c__Bacteriap_Deinococcota<br>Bil ¢_Bacerip_vervcomirobins [EB <_Bacteriap_Dependentiae<br>1B _ Bactoriap_chiorotexs [EB c_Bacteriap_Ziivacteria<br>70% 11)a +_Archacaip_Crenarchaeota¢_Bacteriaip_Planctomyestola [017) ¢_Bacteriap_menttsc_Bacterip_Sumeriacota<br>Hl 4_Bacioriaip_Gemmatimonadota 1) c_Bacteria;p_Acetothermia<br>60% a ¢_Bacteria;p_Myrococeata¢_bacera,_ [BB ¢_Acchaoa:p_Nanoarchaeotad_Bacteriap_GALIS<br>= : | 4_Bactrep_Béotovbionata i irabilota<br>5 Bl c_bectiap_nory [EB c_secteriap_rep2-se<br>Fd a ¢_Bactoria;p_Elusnlerobota [BB ¢__ecteriip_Marnimicrobia_(SAR406_clade)<br>Es0% a 4_Bocerion WPS2 [BB 6_Archaoa:p_Euryarchaeota<br>g 17) 4_Bactoriaip_Desuiobacterota 1 ¢_Bacteriap_Fibrobacterota<br>€3 d_Bacteria;p_Latescibacterota. ; Bl &_becniap4_Bactariap_Calitvichotacaus<br>a“wn aHs4_Boctrio_Davebacterstsoer_tronn gS‘d_Bacteriaip_Armatimonadotaerateh ta<br>[BB c__Bacteriaip_Hydrogenedentes<br>30%<br>20%<br>10%<br>= {_]<br>0%<br>3 3 S<br>Sample<br><!-- End of picture text -->

**Figure 26: Comparative taxonomy at phylum level** 

**<mark>Note: Images of other taxonomies (i.e from phylum level to species level) can be visualized from "</mark>** **_<mark>05_Taxonomy_barplot/index.html</mark>_** **<mark>". For changing the taxonomy level, change the level tab in</mark>** 

Unigenome | Confidential 

62 

Restricted use only 

& <mark>La</mark> ~~—~~ Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _sUNIGENOM= : NGS-260176 | Date: 06-07-26 

##### **<mark>the index.html.</mark>** 

**Table 23: Taxonomy distribution at Phylum level** 

||**Phylum**|**C4**|**C1**|**C7**|
|---|---|---|---|---|
|**d__Bacteria;p_**|**_Firmicutes**|47255<br>|23138<br>|20423<br>|
|**d__Bacteria;p_**<br>|**_Proteobacteria**<br>|15718<br>2<br>|14886<br>0<br>|13863<br>7<br>|
|**d__Bacteria;p_**<br><br>|**_Actinobacteriota**<br><br>|28795<br><br>|18603<br><br>|10790<br><br>|
|**d__Bacteria;p_**<br><br>|**_Acidobacteriota**<br><br>|232<br><br>|2602<br><br>|147<br><br>|
|**d__Bacteria;p_**<br>|**_Chloroflexi**<br>|558<br>|1061<br>|258<br>|
|**d__Archaea;p_**<br><br>|**_Thermoplasmatota**<br><br>|0<br><br>|148<br><br>|12<br><br>|
|**d__Bacteria;p_**<br><br>|**_Planctomycetota**<br><br>|345<br><br>|979<br><br>|218<br><br>|
|**d__Bacteria;p_**<br>|**_Bacteroidota**<br>|31622<br>|21054<br>|90104<br>|
|**d__Bacteria;p_**<br><br><br>|**_Campilobacterota**<br><br><br>|7112<br><br><br>|3763<br><br><br>|3663<br><br><br>|
|**d__Bacteria;p_**<br><br>|**_Myxococcota**<br><br>|7<br><br>|647<br><br>|230<br><br>|
|**d__Bacteria;p_**<br>|**_Desulfobacterota**<br>|24<br>|373<br>|64<br>|
|**d__Bacteria;p_**<br><br>|**_Verrucomicrobiota**<br><br>|708<br><br>|1219<br><br>|15<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospirota**<br><br>|9<br><br>|205<br><br>|24<br><br>|
|**d__Bacteria;p_**<br><br>|**_Bdellovibrionota**<br><br>|290<br><br>|236<br><br>|224<br><br>|
|**d__Archaea;p_**<br>|**_Crenarchaeota**<br>|404<br>|1391<br>|30<br>|
|**d__Bacteria;p_**<br><br>|**_NB1-j**<br><br>|4<br><br>|562<br><br>|12<br><br>|
|**d__Bacteria;__**<br><br>||102<br><br>|873<br><br>|58<br><br>|
|**d__Bacteria;p_**<br><br>|**_Cyanobacteria**<br><br>|1017<br><br>|467<br><br>|1174<br><br>|
|**d__Bacteria;p_**<br><br>|**_Entotheonellaeota**<br><br>|0<br><br>|65<br><br>|62<br><br>|
|**d__Bacteria;p_**<br><br>|**_Dependentiae**<br><br>|0<br><br>|84<br><br>|2<br><br>|
|**d__Bacteria;p_**<br>|**_Elusimicrobiota**<br>|531<br>|7<br>|0<br>|
|**d__Bacteria;p_**<br><br>|**_Gemmatimonadota**<br><br>|10<br><br>|912<br><br>|229<br><br>|
|**d__Bacteria;p_**<br><br>|**_Latescibacterota**<br><br>|0<br><br>|314<br><br>|0<br><br>|
|**d__Bacteria;p_**<br>|**_Fusobacteriota**<br>|15<br>|0<br>|154<br>|
|**d__Bacteria;p_**<br>**up_B)**<br>|**_SAR324_clade(Marine_gro**<br>|0<br>|191<br>|0<br>|
|**d__Bacteria;p_**|**_Patescibacteria**|15|161|13|
|**d__Bacteria;p_**<br>**clade)**|**_Marinimicrobia_(SAR406_**|15|0|0|
|**d__Bacteria;p_**<br>|**_MBNT15**<br>|0<br>|61<br>|0<br>|
|**d__Bacteria;p_**<br><br><br>|**_Acetothermia**<br><br><br>|4<br><br><br>|14<br><br><br>|23<br><br><br>|
|**d__Bacteria;p_**<br>|**_Calditrichota**<br>|0<br>|5<br>|0<br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospinota**<br><br>|0<br><br>|156<br><br>|0<br><br>|
|**d__Bacteria;p_**<br>|**_Hydrogenedentes**<br>|152<br>|30<br>|26<br>|
|**d__Bacteria;p_**<br>|**_Dadabacteria**<br>|41<br>|215<br>|4<br>|



Unigenome | Confidential 

63 

Restricted use only 

|Lab Facility: 2A,3A,3B PASL -House,<br>|Beside Sahjanand college, Opposite<br>|Kamdenu Comp<br> <br>&<br>_s<br>Y|lex, Panjara<br> <br>UN<br>Leadin|pole, Ambawadi, Ahmedabad-380015,<br> <br>La<br>~~—~~<br>IGENOM=:<br>g Genomic Innovations<br>A Division of USLL|
|---|---|---|---|---|
|Gujarat Ph<br><br>|+91-79-49006800 | WhatsApp: 63560<br><br>|05900 | Email:in<br><br><br>|fo@unigen<br><br><br>|ome.in | Website: www.unigenome.in<br>NGS-260176 | Date: 06-07-26<br><br> <br>|
|**d__Bacteria;p_**<br><br>|**_Deinococcota**<br><br>|8<br><br>|53<br><br>|51<br><br>|
|**d__Bacteria;p_**<br><br>|**_RCP2-54**<br><br>|0<br><br>|19<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Fibrobacterota**<br><br>|0<br><br>|6<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_WPS-2**<br><br>|0<br><br>|0<br><br>|498<br><br>|
|**d__Archaea;p_**<br><br>|**_Nanoarchaeota**<br><br>|0<br><br>|25<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Spirochaetota**<br><br>|0<br><br>|2<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Sumerlaeota**<br><br>|47<br><br>|10<br><br>|0<br><br>|
|**d__Archaea;p_**<br><br>|**_Euryarchaeota**<br><br>|0<br><br>|5<br><br>|2<br><br>|
|**d__Bacteria;p_**<br><br>|**_GAL15**<br><br>|28<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Zixibacteria**<br><br>|0<br><br>|78<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Armatimonadota**<br><br>|0<br><br>|3<br><br>|0<br><br>|
|**d__Bacteria;p_**<br>|**_Methylomirabilota**<br>|0<br>|20<br>|0<br>|



**<mark>Note</mark> :** **<mark>Compiled pylum, class, order, family, genus, species count is provided in data deliverables excel file: level-2_taxa, level-3_taxa, level-4_taxa, level-5_taxa, level-6_taxa, level-7_taxa corresponding to phylum, class, order, family, genus, species respectively in folder "</mark>** **_<mark>05_Taxonomy_barplot</mark>_ ”.** 

**Table 24: Relative abundance at Phylum level** 

||**Phylum**|**C4**|**C1**|**C7**|
|---|---|---|---|---|
|**d__Bacteria;p_**|**_Firmicutes**|17.0884|10.120<br>9|7.6449|
|**d__Bacteria;p_**<br>|**_Proteobacteria**<br>|56.8404<br>|65.113<br>3<br>|51.8954<br>|
|**d__Bacteria;p_**<br><br>|**_Actinobacteriota**<br><br>|10.4129<br><br>|8.1372<br><br>|4.039<br><br>|
|**d__Bacteria;p_**<br><br>|**_Acidobacteriota**<br><br>|0.0839<br><br>|1.1381<br><br>|0.055<br><br>|
|**d__Bacteria;p_**<br><br>|**_Chloroflexi**<br><br>|0.2018<br><br>|0.4641<br><br>|0.0966<br><br>|
|**d__Archaea;p_**<br><br>|**_Thermoplasmatota**<br><br>|0<br><br>|0.0647<br><br>|0.0045<br><br>|
|**d__Bacteria;p_**<br><br>|**_Planctomycetota**<br><br>|0.1248<br><br>|0.4282<br><br>|0.0816<br><br>|
|**d__Bacteria;p_**<br><br>|**_Bacteroidota**<br>~~p~~<br>|11.4352<br><br>|9.2093<br><br>|33.7282<br><br>|
|**d__Bacteria;p_**<br><br>|**_Campilobacterota**<br><br>|2.5719<br><br>|1.646<br><br>|1.3712<br><br>|
|**d__Bacteria;p_**<br><br>|**_Myxococcota**<br>~~p~~<br>|0.0025<br><br>|0.283<br><br>|0.0861<br><br>|
|**d__Bacteria;p_**<br><br>|**_Desulfobacterota**<br><br>|0.0087<br><br>|0.1632<br><br>|0.024<br><br>|
|**d__Bacteria;p_**<br><br>|**_Verrucomicrobiota**<br><br>|0.256<br><br>|0.5332<br><br>|0.0056<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospirota**<br><br>|0.0033<br><br>|0.0897<br><br>|0.009<br><br>|
|**d__Bacteria;p_**<br><br>|**_Bdellovibrionota**<br>~~p~~<br>|0.1049<br><br>|0.1032<br><br>|0.0838<br><br>|
|**d__Archaea;p_**<br>|**_Crenarchaeota**<br>|0.1461<br>|0.6084<br>|0.0112<br>|



Unigenome | Confidential 

64 

Restricted use only 

|Lab Facility: 2A,3A,3B PASL -H<br>Gujarat <br>|ouse, Beside Sahjanand college, Opposite Kamde<br> Ph+91-79-49006800 | WhatsApp: 6356005900<br>|nu Complex,<br>| Email:info<br>&<br>_s<br>Y<br>L<br>|Panjarapole,<br>@unigenome.i<br>UNI<br>eading Ge<br>A D<br>|Ambawadi, Ahmedabad-380015,<br>n | Website: www.unigenome.in<br>NGS-260176 | Date: 06-07-26<br>—<br>—<br>GENOME:<br>nomic Innovations<br>ivision of USLL<br>|
|---|---|---|---|---|
|**d__Bacteria;p_**<br><br>|**_NB1-j**<br><br>|0.0014<br><br>|0.2458<br><br>|0.0045<br><br>|
|**d__Bacteria;__**<br><br>||0.0369<br><br>|0.3819<br><br>|0.0217<br><br>|
|**d__Bacteria;p_**<br><br>|**_Cyanobacteria**<br><br>|0.3678<br><br>|0.2043<br><br>|0.4395<br><br>|
|**d__Bacteria;p_**<br><br>|**_Entotheonellaeota**<br><br>|0<br><br>|0.0284<br><br>|0.0232<br><br>|
|**d__Bacteria;p_**<br><br>|**_Dependentiae**<br><br>|0<br><br>|0.0367<br><br>|0.0007<br><br>|
|**d__Bacteria;p_**<br><br>|**_Elusimicrobiota**<br><br>|0.192<br><br>|0.0031<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Gemmatimonadota**<br><br>|0.0036<br><br>|0.3989<br><br>|0.0857<br><br>|
|**d__Bacteria;p_**<br>|**_Latescibacterota**<br>|0<br>|0.1373<br>|0<br>|
|**d__Bacteria;p_**<br>|**_Fusobacteriota**<br>|0.0054<br>|0<br>|0.0576<br>|
|**d__Bacteria;p_**<br>**)**<br>|**_SAR324_clade(Marine_group_B**<br>~~p~~|0<br>|0.0835<br>|0<br>|
|**d__Bacteria;p_**<br><br>|**_Patescibacteria**<br><br>|0.0054<br><br>|0.0704<br><br>|0.0049<br><br>|
|**d__Bacteria;p_**<br><br>|**_Marinimicrobia_(SAR406_clade)**<br><br>|0.0054<br><br>|0<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_MBNT15**<br>~~p~~<br>|0<br><br>|0.0267<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Acetothermia**<br><br>|0.0014<br><br>|0.0061<br><br>|0.0086<br><br>|
|**d__Bacteria;p_**<br><br>|**_Calditrichota**<br><br>|0<br><br>|0.0022<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Nitrospinota**<br><br>|0<br><br>|0.0682<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Hydrogenedentes**<br><br>|0.055<br><br>|0.0131<br><br>|0.0097<br><br>|
|**d__Bacteria;p_**<br><br>|**_Dadabacteria**<br><br>|0.0148<br><br>|0.094<br><br>|0.0015<br><br>|
|**d__Bacteria;p_**<br><br>|**_Deinococcota**<br>~~p~~<br>|0.0029<br><br>|0.0232<br><br>|0.0191<br><br>|
|**d__Bacteria;p_**<br><br>|**_RCP2-54**<br><br>|0<br><br>|0.0083<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Fibrobacterota**<br>~~p~~<br>|0<br><br>|0.0026<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_WPS-2**<br><br>|0<br><br>|0<br><br>|0.1864<br><br>|
|**d__Archaea;p_**<br><br>|**_Nanoarchaeota**<br><br>|0<br><br>|0.0109<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Spirochaetota**<br><br>|0<br><br>|0.0009<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Sumerlaeota**<br>~~p~~<br>|0.017<br><br>|0.0044<br><br>|0<br><br>|
|**d__Archaea;p_**<br>|**_Euryarchaeota**<br>|0<br>|0.0022<br>|0.0007<br>|
|**d__Bacteria;p_**<br><br><br>|**_GAL15**<br><br><br>|0.0101<br><br><br>|0<br><br><br>|0<br><br><br>|
|**d__Bacteria;p_**<br><br>|**_Zixibacteria**<br><br>|0<br><br>|0.0341<br><br>|0<br><br>|
|**d__Bacteria;p_**<br><br>|**_Armatimonadota**<br><br>|0<br><br>|0.0013<br><br>|0<br><br>|
|**d__Bacteria;p_**<br>|**_Methylomirabilota**<br>|0<br>|0.0087<br>|0<br>|



**<mark>Note</mark> :** **<mark>Compiled relative abundance of phylum, class, order, family, genus, species count is provided</mark>** 

**<mark>in data deliverables excel file: level-1_relative_abundance, level-2_relative_abundance, level-3_relative_abundance, level-4_relative_abundance, level-5_relative_abundance, level-6_relative_abundance, level-7_relative_abundance, level-8_relative_abundance corresponding to phylum, class, order, family, genus, species respectively in folder "</mark>** **_<mark>05_Taxonomy_barplot</mark>_ ”.** 

Unigenome | Confidential 

65 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : NGS-260176 | Date: 06-07-26 

##### **8.26 Feature/OTU heatmap:** 

<mark>Feature-table plugging having heatmap module was used for generation of feature heatmap. For this, feature table was first collapsed at genus level. Heatmap representation of a feature table with clustering on features and samples axes was done after normalizing the feature table by adding a pseudo count of 1 and then taking the log10 of the table. Feature heatmap at different sequence cutoff is provided in data deliverables entitled</mark> **_<mark>"06_Feature_heatmap".</mark>_** **<mark>However, one heatmap of OTUs having minimum 3000 sequence is provided in figure below for visualization purpose:</mark>** 

Unigenome | Confidential 

66 

Restricted use only 



<!-- Start of picture text -->
Ss N OM<br>Y LeadiNI I e' G= G= NInn ov: ns<br>nnovation<br><!-- End of picture text -->



<!-- Start of picture text -->
ision. of<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in NGS-260176 | Date: 06-07-26 a eg Be ¥ gial 23 5 LE \ ae Ey UE,WeeHelBrbrig **e** H hiiis<sup>ui</sup> ge<sup>Hitt</sup> Hee£3 PARLE 8 pais gee TEA **T** HGET<sup>de</sup> a aoe8§ a Bs H<sup>Le</sup> §<sup>vii</sup> AH ge é Hbqieé 2s<sup>bay</sup> eeeg 53 **c** cPa eTine **e** 2<sup>wate</sup> gs<sup>payiel</sup> g $2 8 cF AthtEa2 teilgus are ae<sup>aT</sup> TE ga &<sup>gE</sup> TLE<sup>ar</sup> ceJes —fas Hl i 5 § gee 3 cegaa<sup>Mie</sup> 4 feds<sup>**a**ad</sup> AFTg2 g age” 4 a > PEELa8 el2 g¢<sup>lin</sup> a2 al<sup>AEnaa;a eal</sup> TELEg<sup>TELE</sup> “2 £1g8igg °8ol<sup>aE:</sup> FSa3<sup>CA</sup> a3é aagBg8<sup>HGH</sup> icywahHaegd12<sup>UL</sup> 5 33ia8sl _,33520e2 3! a i<sup>Oy</sup> zl& ol gcya) ig **Figure 27 : OTU/feature heatmap 8.27 α-Diversity** <mark>α-Diversity or within-sample diversity is calculated using a feature table which gives idea about species richness. Alpha diversity summarizes the diversity of organisms in a sample with a single number using different metrics in a habitat/sample. The below table summarizes the α-Diversity, where the columns correspond to alpha diversity metrics and the rows correspond to samples and their calculated diversity measurements. Data Deliverables for the same are provided entitled</mark> **_<mark>"08_Alpha_diversity".</mark>_** Unigenome | Confidential 67 Restricted use only ~~—~~ <u><mark>></mark></u> 



<!-- Start of picture text -->
& —<br>gs UN IG = SENOM =E<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 

**Table 25: Alpha-diversity** 

|**SampleID**|**chao1**|**shannon_entrop**<br>**y**|**observed_features**|**ACE**|**simpson_e**|
|---|---|---|---|---|---|
|**C1**|1925.36|5.948383229|1925|1931.794798|0.005655729|
|**C4**|1291.583333|6.229903937|1291|1299.759965|0.019962883|
|**C7**|1131.48169|4.429213412|1131|1138.942296|0.005068277|





<!-- Start of picture text -->
OE aot shannon entopy<br>e e e e 0.020 e<br>60<br>° |<br>1750 1750 1750<br>| 0.015,<br>2 55<br>&<br>Sa8 1500 1500 1500<br><<br>50 0.010<br>1250 e 1250 e || 1250 °<br>e | 45 Cd<br>sami e © — 0.005 e<br>oS i c& & & oc F & Se od & F Ff<br><!-- End of picture text -->

**Figure 28 : Alpha-diversity** 

##### **8.28 Rarefaction plot** 

<mark>Rarefaction allows the calculation of species richness for a given number of individual samples, based on the construction of so-called rarefaction curves. This curve is a plot of the number of species as a function of the number of samples. On the left, the steep slope indicates that a large fraction of the species diversity remains to be discovered. The vertical axis displays the diversity</mark> 

Unigenome | Confidential Restricted use only 

68 



<!-- Start of picture text -->
gs& UN IG — SENO M=<br>Y Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in NGS-260176 | Date: 06-07-26 <mark>of the community, while the horizontal axis displays the number of sequences considered in the diversity calculation. HTML file for rarefaction analysis is provided in data deliverables folder entitled</mark> **<mark>"</mark>** **_<mark>09_Rarefaction_curve". Below provided graph is generated by selecting “Description” in dropdown menu of sample metadata column and “observed_Features” in metric.</mark>_** 



<!-- Start of picture text -->
2.000<br>mec<br>1200 ae secSou<br>ze :é<br>i<br>Bm F<br>600 f<br>00<br>200<br>‘ote0 3 20000 40000 60000 a a ee ne ee es eT)<br>Sequencing Depth<br><!-- End of picture text -->

**Figure 29 : Rarefaction plot** 

##### **8.29  Beta Diversity** 

Beta diversity represents the explicit comparison of microbial communities based on their composition Beta-diversity metrics thus assess the differences between microbial communities. The fundamental output of these comparisons is a square distance matrix where a “distance” or 

Unigenome | Confidential 

69 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : NGS-260176 | Date: 06-07-26 

dissimilarity is calculated between every pair of community samples, reflecting the difference in microbial composition between those samples. Beta diversity can be calculated through different statistical methods. The non-phylogenetic based metrics used in for analysis were **bray curtis** and **jaccard** whereas phylogenetic based matrix used were **non-weighted** and **unweighted. Results obtained from all metrics is provided data deliverables folder** **_“10_Beta_diversity”_** . However, result obtained for bray curtis is shown in table and figure below: 

**Table 26: Bray Curtis Distance matrix** 

||**C4**|**C1**|**C7**|
|---|---|---|---|
|**C4**|0|0.7258<br>47|0.7505<br>08|
|**C1**|0.7258<br>47|0|0.8032<br>91|
|**C7**|0.7505<br>08|0.8032<br>91|0|



Unigenome | Confidential Restricted use only 

70 



<!-- Start of picture text -->
Leading Genomic Innovations<br><!-- End of picture text -->



<!-- Start of picture text -->
A Division of USLL<br><!-- End of picture text -->

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
Axis 2 (43.95 %) |<br>.<br>Axis 3 (@- M,<br>i 6.05 %)<br><!-- End of picture text -->

##### **Figure 30: Principal Coordinates plot for samples. The first three principal axes are shown. Principal coordinate analysis is based on bray Curtis distance matrix for different samples** 

**Note: Emperor plot visualization can be switched by changing the option “scatter” from color tab provided on right-hand side bar. Result for all 4 matrix namely, bray curtis, jaccard, non-weighted and unweighted are provided in data deliverables folder “** **_10_Beta_diversity_ ”.** 

Unigenome | Confidential 

71 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

##### **8.30  Krona graph** 

<mark>Krona is an interactive visualization tool for exploring the composition of metagenomes within a Web browser. Krona allows hierarchical metagenome data to be explored with zooming, multilayered pie charts. Krona graph was generated from feature table and taxonomy assigned by qiime2.</mark> **<mark>Krona for one of the sample is given in figure below for species taxonomy. However, krona for all samples is provided as a part of data deliverables folder</mark>** **_<mark>“11_Krona_graph/index.html”.</mark>_** **<mark>The taxa level can be changed using “Max_depth” column for phylum (max depth: 2) to species (max depth: 7).</mark>** 

Unigenome | Confidential 

72 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in “ UNIGENOM= : NGS-260176 | Date: 06-07-26 



<!-- Start of picture text -->
a rl<br>‘3 98 i<br>i 3 é<br>><br>&<br>%s"hy ae<br>Pexbacersp,<br>ee,<br>a ~~<br>*<br>. & %<br>» 4 1%<br><!-- End of picture text -->

**Figure 31: Krona graph for sample “C4”** 

##### **9.** **<mark>Data Deliverables</mark>** 

- ├── 00_Rawdata 

- │   ├── 260176-C1_S131_R1_001.fastq.gz 

- │   ├── 260176-C1_S131_R2_001.fastq.gz 

- │   ├── 260176-C2_S132_R1_001.fastq.gz 

- │   ├── 260176-C2_S132_R2_001.fastq.gz 

- │   ├── 260176-C3_S133_R1_001.fastq.gz 

Unigenome | Confidential 

73 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : NGS-260176 | Date: 06-07-26 

- │   ├── 260176-C3_S133_R2_001.fastq.gz 

- │   ├── 260176-C4_S134_R1_001.fastq.gz 

- │   ├── 260176-C4_S134_R2_001.fastq.gz 

- │   ├── 260176-C5_S135_R1_001.fastq.gz 

- │   ├── 260176-C5_S135_R2_001.fastq.gz 

- │   ├── 260176-C6_S136_R1_001.fastq.gz 

- │   ├── 260176-C6_S136_R2_001.fastq.gz 

- │   ├── 260176-C7_S137_R1_001.fastq.gz 

- │   ├── 260176-C7_S137_R2_001.fastq.gz 

- │   ├── 260176-C8_S138_R1_001.fastq.gz 

- │   ├── 260176-C8_S138_R2_001.fastq.gz 

- │   ├── data_stats.txt 

- │   └── md5sum.txt 

- ├── 01_Cutadapt_trimmed 

- │   ├── Trimmed_reads 

- │   └── Trimmed_reads_summary 

- ├── 02_PE_Joined_and_filtered 

- │   ├── PE_joined_filtered_reads 

- │   └── PE_joined_filtered_reads_summary 

- ├── 03_Deblur_denoised_feature 

- │   ├── css 

- │   ├── feature-frequencies.pdf 

- │   ├── feature-frequencies.png 

- │   ├── feature-frequency-detail.csv 

- │   ├── feature-frequency-detail.html 

- │   ├── index.html 

- │   ├── js 

- │   ├── licenses 

- │   ├── q2templateassets 

Unigenome | Confidential 

74 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : NGS-260176 | Date: 06-07-26 

- │   ├── sample-frequencies.pdf 

- │   ├── sample-frequencies.png 

- │   ├── sample-frequency-detail.csv 

- │   ├── sample-frequency-detail.html 

- │   └── util.js ├── 04_Deblur_filter_contam │   ├── css │   ├── feature-frequencies.pdf 

- │   ├── feature-frequencies.png 

- │   ├── feature-frequency-detail.csv 

- │   ├── feature-frequency-detail.html 

- │   ├── index.html 

- │   ├── js 

- │   ├── licenses 

- │   ├── q2templateassets 

- │   ├── sample-frequencies.pdf 

- │   ├── sample-frequencies.png 

- │   ├── sample-frequency-detail.csv 

- │   ├── sample-frequency-detail.html 

- │   └── util.js ├── 05_Taxonomy_barplot 

- │   ├── dist │   ├── index.html 

- │   ├── level-1.csv 

- │   ├── level-1.jsonp 

- │   ├── level-1_relative_abundance.csv 

- │   ├── level-1_taxa.csv │   ├── level-2.csv │   ├── level-2.jsonp 

Unigenome | Confidential 

75 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : NGS-260176 | Date: 06-07-26 

- │   ├── level-2_relative_abundance.csv 

- │   ├── level-2_taxa.csv 

- │   ├── level-3.csv 

- │   ├── level-3.jsonp 

- │   ├── level-3_relative_abundance.csv 

- │   ├── level-3_taxa.csv 

- │   ├── level-4.csv 

- │   ├── level-4.jsonp 

- │   ├── level-4_relative_abundance.csv 

- │   ├── level-4_taxa.csv 

- │   ├── level-5.csv 

- │   ├── level-5.jsonp 

- │   ├── level-5_relative_abundance.csv 

- │   ├── level-5_taxa.csv 

- │   ├── level-6.csv 

- │   ├── level-6.jsonp 

- │   ├── level-6_relative_abundance.csv 

- │   ├── level-6_taxa.csv 

- │   ├── level-7.csv 

- │   ├── level-7.jsonp 

- │   ├── level-7_relative_abundance.csv 

- │   ├── level-7_taxa.csv 

- │   └── q2templateassets 

- ├── 06_Feature_heatmap 

- │   ├── heatmap 

- │   ├── heatmap_OTU100 

- │   ├── heatmap_OTU1000 

- │   ├── heatmap_OTU10000 

- │   ├── heatmap_OTU200 

Unigenome | Confidential 

76 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : NGS-260176 | Date: 06-07-26 

- │   ├── heatmap_OTU2000 

- │   ├── heatmap_OTU3000 

- │   ├── heatmap_OTU4000 

- │   ├── heatmap_OTU500 

- │   ├── heatmap_OTU5000 

- │   └── heatmap_OTU8000 ├── 07_Repset_and_biom │   ├── dna-sequences.fasta 

- │   ├── feature-table.biom │   ├── feature-table_w_tax.biom 

- │   └── feature-table_w_tax.txt ├── 08_Alpha_diversity │   ├── ACE │   ├── alpha_diversity_plot.pdf 

- │   ├── chao1 

- │   ├── observed_otus_vector 

- │   ├── shannon_vector 

- │   └── simpson_e ├── 09_Rarefaction_curve │   ├── dist │   ├── faith_pd-BarcodeSequence.jsonp 

- │   ├── faith_pd.csv 

- │   ├── faith_pd-Description.jsonp 

- │   ├── faith_pd-LinkerPrimerSequence.jsonp 

- │   ├── index.html 

- │   ├── observed_features-BarcodeSequence.jsonp 

- │   ├── observed_features.csv 

- │   ├── observed_features-Description.jsonp 

- │   ├── observed_features-LinkerPrimerSequence.jsonp 

Unigenome | Confidential 

77 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : NGS-260176 | Date: 06-07-26 

- │   ├── q2templateassets 

- │   ├── shannon-BarcodeSequence.jsonp 

- │   ├── shannon.csv 

- │   ├── shannon-Description.jsonp 

- │   └── shannon-LinkerPrimerSequence.jsonp ├── 10_Beta_diversity │   ├── bray_curtis_distance_matrix 

- │   ├── bray_curtis_emperor 

- │   ├── bray_curtis_pcoa_results 

- │   ├── jaccard_distance_matrix 

- │   ├── jaccard_emperor 

- │   ├── jaccard_pcoa_results 

- │   ├── unweighted_unifrac_distance_matrix 

- │   ├── unweighted_unifrac_emperor 

- │   ├── unweighted_unifrac_pcoa_results 

- │   ├── weighted_unifrac_distance_matrix 

- │   ├── weighted_unifrac_emperor 

- │   └── weighted_unifrac_pcoa_results ├── 11_Krona_graph │   ├── C1.txt │   ├── C8.txt │   ├── index.html │   └── q2templateassets └── folder_explanation.xlsx └── Readme.txt └──NGS_260176_Final_Report_16S_metagenome_06.07.26.pdf 

Unigenome | Confidential 

78 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in _s UNIGENOM= : 

NGS-260176 | Date: 06-07-26 

##### **10. Reference:** 

<mark>Bolyen, Evan, et al. "Reproducible, interactive, scalable and extensible microbiome data science using QIIME 2." Nature biotechnology 37.8 (2019): 852-857.</mark> 

##### **[END OF REPORT]** 

Unigenome | Confidential 

79 

Restricted use only 

