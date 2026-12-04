Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **NGS_240625** 

## **Final Report of** 

## **Whole Genome Sequencing** 

## **& Analysis on** 

## **Illumina Novaseq X Plus Platform** 

## **Submitted to:** 

## **Sudharson Narayanan** 

## **Symbiont Life Sciences** 

## **India** 

## Submitted by: 

## **Unigenome** 

A life sciences division of Unipath Specialty Laboratory Ltd. 

- 3[rd] Floor, PASL House **|** Beside Sahjanand College **|** Panjara pol, Ambawadi, 

Ahmedabad – 380015 **|** Gujarat, India **|** Tel :- +91-79-66197701 

1 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

genomics@unipath.in **|** www.unigenom  e.in 

2 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **Table of Contents** 

|1.|Project Details:..................................................................................................................................3|Project Details:..................................................................................................................................3|
|---|---|---|
|2.|Sample Details:.................................................................................................................................3||
|3.|Methods:........................................................................................................................................... 3||
||3.1|Extraction and Quantitative analysis of DNA:............................................................................3|
||3.2|Preparation of library:..................................................................................................................3|
||3.3|Quantity and quality check (QC) of library on Agilent Tape Station 4150:................................4|
||3.4|Cluster Generation and Sequencing:............................................................................................4|
|4.|Results:.............................................................................................................................................4||
||4.1|DNA QC.......................................................................................................................................4|
||4.2|Quantification by using Qubit® 4.0 Fluorometer........................................................................5|
|5.|Quantity and quality check (QC) of library on Agilent Tape Station 4150......................................5||
||5.1|TapeStation 4150 profiles of library loaded in Agilent High Sensitivity|
||D1000ScreenTape®:..................................................................................................................................5||
|6.|Wetlab inference:..............................................................................................................................6||
|7.|Bioinformatics Analysis:..................................................................................................................7||
||7.1|Bioinformatics Workflow:...........................................................................................................7|
||7.2|Detail of Software used for analysis............................................................................................8|
||7.3|Data statistics............................................................................................................................... 8|
||7.4|Denovo Assembly........................................................................................................................ 9|
||7.5|Non-coding RNA prediction......................................................................................................11|
||7.6|Coding Gene Prediction.............................................................................................................12|
||7.7|GO Sequence Distribution......................................................................................................... 18|
||7.8|Pathway Analysis.......................................................................................................................21|
||7.9|Comparative Analysis:...............................................................................................................25|
||7.10|AMR (Anti-Microbial Resistance) gene identification analysis................................................26|
|8.|Deliverables:...................................................................................................................................27||



3 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **1. Project Details:** 

|**Project Details:**||
|---|---|
|**Service Type**|**Whole Genome Sequencing**|
|**Platform**|Illumina Novaseq X Plus|
|**Read Length**|2 X 150 PE|
|**Data**|~3 Gb/Sample|



## **2. Sample Details:** 

|**Type of Sample**|**Cell Pellet**|
|---|---|
|**No. of Samples**|2|
|**Sample Name**|CRAB-21 and CRAB-22|
|**Shipping condition**|NA|
|**No. Of libraries prepared**|2|



## **3. Methods:** 

## **3.1  Extraction and Quantitative analysis of DNA:** 

DNA was extracted from Cell pellet sample using Trizol based DNA isolation method. DNA quantity was measured using Qubit® 4.0-fluorometer and DNA was analyzed on 1.0% agarose gel. 

## **3.2  Preparation of library:** 

The paired-end sequencing library was prepared using Twist NGS Library Preparation Kits for Illumina® (CAT No. /ID 104119). The library preparation process was initiated with 50 ng input. Amplified product was enzymatically sheared into smaller fragments by kit protocol and continuous step of end-repair and A-tailing where an ‘A’ is added to the 3’ ends making the DNA fragments ready for adapter ligation. Following this step, illumina specific adapters are ligated to both ends of the DNA fragments. These adapters contain sequences essential for binding barcoded libraries to a flow 

4 

Restricted use only 

Y Leading Genomic Innovations A Division of USLL Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in e ~~al~~ NGS-240625 | Date: 01-12-25 

cell for sequencing, allowing for PCR amplification of adapter-ligated fragments, and binding standard Illumina sequencing primers. To ensure maximum yields from limited amounts of starting material, a high-fidelity amplification step was performed using HiFi PCR Master Mix. 

## **3.3 Quantity and quality check (QC) of library on Agilent Tape Station 4150:** 

The amplified libraries were analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape® as per manufacturer's instructions. 

## **3.4 Cluster Generation and Sequencing:** 

After obtaining the Qubit concentration for the library and the mean peak size from Tape Station profile, library will be loaded onto illumine Novaseq X Plus for cluster generation and sequencing. Paired-End sequencing allows the template fragments to be sequenced in both the forward and reverse directions. The library molecules will bind to complementary adapter oligos on paired-end flow cell. The adapters are designed to allow selective cleavage of the forward strands after resynthesis of the reverse strand during sequencing. The copied reverse strand is then used to sequence from the opposite end of the fragment. 

## **4. Results:** 

## **4.1  DNA QC** 

|**Lane ID.**|**Sample name**|
|---|---|
|**L**|Lambda Hind III DNA Ladder|
|**1**|CRAB-21|
|**2**|CRAB-22|



5 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **Figure 1: QC on 1.0% agarose gel** 

## **4.2  Quantification by using Qubit® 4.0 Fluorometer** 

|**S.**<br>**N**|**Sample ID**|**Concentration (ng/µl)**|**Volume**<br>**(µl)**|**Yield (µg)**|**Remarks**|
|---|---|---|---|---|---|
|**1**|CRAB-21|3.08|60|0.18|QC PASS|
|**2**|CRAB-22|0.368|60|0.02|QC PASS|



## **5. Quantity and quality check (QC) of library on Agilent Tape Station 4150** 

## **5.1  TapeStation 4150 profiles of library loaded in Agilent High Sensitivity D1000ScreenTape®:** 

**Figure 2: TapeStation 4150 profiles of CRAB-21** 

6 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

**==> picture [104 x 9] intentionally omitted <==**

**----- Start of picture text -----**<br>
NGS-240625 | Date: 01-12-25<br>**----- End of picture text -----**<br>


**Figure 3: TapeStation 4150 profiles of CRAB-22** 

## **6. Wetlab inference:** 

- The libraries were prepared from the samples by Twist NGS Library Preparation Kits for Illumina® (CAT No. /ID 104119). 

- The average size of libraries is 438bp and 421bp for CRAB-21 and CRAB-22. 

- The libraries were sequenced on Illumina NovaseqX Plus platform using 2-x 150 bp chemistry to generate ~3Gb/Sample. 

7 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **7. Bioinformatics Analysis:** 

## **7.1  Bioinformatics Workflow:** 

**Figure** _4_ **: Bioinformatics Analysis Workflow** 

8 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **7.2   Detail of Software used for analysis** 

|**7.2   Detail of Software used for analysis**|**7.2   Detail of Software used for analysis**||
|---|---|---|
|**Software**|**Version**|**Application**|
|SPAdes|3.15.4|Denovo assembly of reads|
|tRNAscan-SE|2.0|tRNA identification|
|Barrnap|0.9|rRNA identification|
|Prodigal|2.6.3|CDS identification|
|Blastp|2.13.0+|Similarity search against NR, Pfam, Uniprot,<br>COG and CARD database|
|Blast2GO|1.5.1|GO mapping and annotation|
|KAAS|Webserver (2.1)|Pathway analysis against KEGG database|
|Abricate|1.0.1|Mass screening of genes for antimicrobial<br>resistance or virulencegenes|



## **7.3 Data statistics** 

The next generation sequencing was performed on the Illumina platform. Statistics of raw data is shown in Table below: 

**Table** 1 **: Raw Data statistics** 

|**Sample**|**Total Reads**<br>**in R1**|**Total Reads in**<br>**R2**|**Total Reads**<br>**(R1+R2)**|**Total Bases**<br>**(R1+R2)**|**Total Data**<br>**(GB)**|
|---|---|---|---|---|---|
|**CRAB-21**|1,32,32,047|1,32,32,047|2,64,64,094|4,207,790,946|4.20|
|**CRAB-22**|1,23,23,589|1,23,23,589|2,46,47,178|3,918,901,302|3.91|



The data has been provided in data deliverables folder entitled _**“01_Raw_Data”.**_ 

**Raw data thus generated was subjected to filtration for removing low quality bases and adapter sequences. Clean high quality (HQ) data thus generated was utilized for downstream analysis.** 

9 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **7.4 Denovo Assembly** 

Denovo Assembly of PE reads of sample was accomplished using SPAdes assembler using different Kmers and optimised assembly was obtained at 117kmer and 127kmer for CRAB-21 and CRAB-22 respectively. Assembly elements for final assembly were computed using in-house PERL script which is as follows: 

**Table 2: Assembly stats** 

|**Description**|**CRAB-21**|**CRAB-22**|
|---|---|---|
|Total no. of Scaffolds|137|140|
|Total genome size including gaps (‘Ns’)|4011689|4021874|
|Total genome size without gaps (‘Ns’)|4011589|4021674|
|Scaffolds N50|110191|110240|
|Average scaffold length|29282.4|28727.67|
|Maximum scaffold length|364634|364630|



Further distribution of scaffolds was performed according to its length as mentioned in Table and bar diagram images below: 

**Table 3: Scaffolds length distribution** 

|**Length Range**|**CRAB-21**|**CRAB-22**|
|---|---|---|
|Length < 200|0|0|
|Length >= 200&&<= 300|0|0|
|Length > 300&&<= 400|0|0|
|Length > 400&&<= 500|0|0|
|Length > 500&&<= 600|17|10|
|Length > 600&&<=700|4|8|
|Length >700&&<= 800|5|8|
|Length > 800&&<=900|2|3|
|Length >900&&<= 1000|7|8|
|Length > 1000&&<=5000|42|42|
|Length > 5000&&<= 10000|13|13|
|Length > 10000&&<= 15000|3|4|
|Length > 15000&&<= 20000|6|6|



10 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

**==> picture [298 x 12] intentionally omitted <==**

**----- Start of picture text -----**<br>
Length > 20000 38 38<br>**----- End of picture text -----**<br>


**==> picture [262 x 11] intentionally omitted <==**

**----- Start of picture text -----**<br>
Figure  5 : Scaffold length distribution for CRAB-21<br>**----- End of picture text -----**<br>


## **Figure** _6_ **: Scaffold length distribution for CRAB-22** 

11 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

Scaffold fasta sequences have been provided in data deliverables folder entitled _**“02_Denovo_Assembly”.**_ 

## **7.5 Non-coding RNA prediction** 

## **Identification of tRNAs** 

tRNAscan-SE was used for identification of probable tRNA genes. It allows detection and accurate secondary structure prediction of unusual tRNA species including both prokaryotic and eukaryotic selenocysteine  tRNA genes,  as  well  as  tRNA-derived  repetitive  elements  and  pseudogenes. Standalone version of tRNAscan-SE with bacterial mode and parameters –omf was used for the detection of tRNAs. Detail results are providing in data deliverables entitled _**“03_tRNAs”**_ . Predicted tRNA statistics are shown in table below: 

**Table 4: tRNAs statistics** 

|**tRNA stats**|**CRAB-21**|**CRAB-22**|
|---|---|---|
|tRNAs decoding Standard 20 AA|63|63|
|Selenocysteine tRNAs (TCA)|0|0|
|Possible suppressor tRNAs (CTA, TTA, TCA)|0|0|
|tRNAs with undetermined/unknown isotypes|0|0|
|Predicted pseudogenes|0|0|
|Total tRNAs|63|63|



## **Identification of rRNAs** 

The Barrnap software package to identify rRNAs in the genome of the samples using bacterial mode. Detail of rRNAs identified is provided in data deliverables folder _**“04_rRNAs”**_ . In addition, the same has been listed in table below: 

**Table 5: rRNAs identification** 

|**rRNA type**|**CRAB-21**|**CRAB-22**|
|---|---|---|
|**16S_rRNA**|1|1|
|**23S_rRNA**|1|1|



12 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

|**5S_rRNA**|3|3|
|---|---|---|
|**Total**|5|5|



## **7.6 Coding Gene Prediction** 

The assembled scaffolds from samples were subjected to gene prediction using Prodigal software which resulted in identification of specific gene sequences for each sample. Gene fasta sequences are provided in data deliverables folder entitled **“** _**05_Gene_Sequences**_ **”** . Detail statistics of predicted coding sequences are as follows: 

**Table 6 : Gene stats** 

|**Description**|**CRAB-21**|**CRAB-22**|
|---|---|---|
|Total no. of genes|3877|3911|
|Total gene length in bp|3540168|3550392|
|Average gene length in bp|913.12|907.79|
|Maximum gene length in bp|10359|10359|



Further distribution of genes was performed according to its length as shown in Table below: 

**Table 7 : Gene length distribution** 

|**Length Range**|**CRAB-21**|**CRAB-22**|
|---|---|---|
|Length < 200|154|175|
|Length >= 200 && <= 300|250|258|
|Length > 300 && <= 400|315|310|
|Length > 400 && <= 500|333|337|
|Length > 500 && <= 600|324|322|
|Length > 600 && <= 700|311|312|
|Length > 700 && <= 800|305|313|
|Length > 800 && <= 900|298|298|
|Length > 900 && <= 1000|251|251|
|Length > 1000 && <=5000|1331|1330|



13 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

|||||NGS-240625 | Date: 01-12-25|
|---|---|---|---|---|
|Length > 5000 && <= 10000|Length > 5000 && <= 10000|4|4||
|Length > 10000 && <= 15000|Length > 10000 && <= 15000|1|1||
|Length > 15000 && <= 20000|Length > 15000 && <= 20000|0|0||
|Length > 20000|Length > 20000|0|0||



**Figure 7: Gene length distribution for CRAB-21** 

14 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

**Figure 8: Gene length distribution for CRAB-22** 

The predicted genes from samples were subjected to similarity search against NCBI's nonredundant (nr) database using the BLASTP algorithm with an e-value threshold of 1e-5. The statistics of blast annotation are shown in below table. 

**Table 8: Blast statistics against NR database for two Samples** 

|**Sample Name**|**Total protein**|**No. of proteins**<br>**with hits**|**No. of proteins**<br>**with no hits**|
|---|---|---|---|
|**CRAB-21**|3877|3870|7|
|**CRAB-22**|3911|3908|3|



Complete  NR  database  blast  result  is  provided  inside  the  data  deliverables  folder  entitled **"** _**06_Gene_Annotation_NR**_ **".** 

The top-hit species distribution revealed that majority of the hits were found to be against the species _Acinetobacter_ and _Acinetobacter  baumannii  for_ CRAB-21 and  against _Acinetobacter_ and 

15 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## _Acinetobacter baumannii for_ CRAB-22 as depicted in figures below. 

## **Figure** _9_ **: Top-hit species distribution for CRAB-21** 

## **Figure** _**10**_ **: Top-hit species distribution for CRAB-22** 

16 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

The  list  of  annotated  hits  is  provided  as  a  part  of  the  data  deliverables  folder  entitled _**“06_Gene_Annotation_NR”**_ . 

Simultaneously, all the predicted genes from sample were searched for similarity against Pfam, Uniprot and COG database using BLASTP with an e-value threshold of 1e-5. Results for similarity search against all three databases are as follows: 

**Table 9: Blast statistics against Pfam, Uniprot and COG database for CRAB-21** 

|**Database**|**Total proteins**|**No. of proteins**<br>**with hits**|**No. of proteins**<br>**with no hits**|
|---|---|---|---|
|**Pfam**|3877|2313|1564|
|**Uniprot**|3877|2646|1231|
|**COG**|3877|3041|836|



**Table 10: Blast statistics against Pfam, Uniprot and COG database for CRAB-22** 

|**Database**|**Total proteins**|**No. of proteins**<br>**with hits**|**No. of proteins**<br>**with no hits**|
|---|---|---|---|
|**Pfam**|3911|2315|1596|
|**Uniprot**|3911|2646|1265|
|**COG**|3911|3051|860|



Complete  blast  result  for  Uniprot,  Pfam  and  COG  is  provided  in  data  deliverables  folder **“** _**07_Gene_annotation_Uniprot**_ **”** , **“** _**08_Gene_annotation_Pfam**_ **”** and **“** _**09_Gene_annotation_COG**_ **”** respectively. 

The class wise functional distribution counts for COG are shown in figure below. 

17 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **Figure** _11_ **: COG functional classification of CRAB-21** 

## **Figure** _12_ **: COG functional classification of CRAB-22** 

18 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **Top 10 most abundant Pfam domains and there count for all samples is listed below:** 

**Table 11: Pfam domain in genes of CRAB-21             Table 12: Pfam domain in genes of CRAB-22** 

|**Pfam domain**|**Count**|
|---|---|
|**ABC_tran**|30|
|**HTH_1**|29|
|**adh_short**|28|
|**Aldedh**|23|
|**LysR_substrate**|22|
|**AA_permease**|19|
|**Sugar_tr**|17|
|**Response_reg**|16|
|**TonB_dep_Rec**|14|
|**TetR_N**|13|



|**Pfam domain**|**Count**|
|---|---|
|**ABC_tran**|30|
|**HTH_1**|29|
|**adh_short**|28|
|**Aldedh**|23|
|**LysR_substrate**|22|
|**AA_permease**|19|
|**Sugar_tr**|17|
|**Response_reg**|16|
|**TetR_N**|15|
|**TonB_dep_Rec**|14|



## **7.7 GO Sequence Distribution** 

GO annotation was obtained for NR database annotated proteins using Blast2GO. GO sequence distributions helps in specifying all the annotated nodes comprising of GO functional groups. Gene associated with similar functions are assigned to same GO functional group. The GO sequence distribution was analysed for all the three GO domains _i.e._ Biological Processes, Molecular Function and Cellular Components. One gene can be assigned more than one GO term belonging to different categories. 

List of Genes annotated in each category for the sample has been provided in data deliverables entitled **“** _**10_Gene_ontology_for_NR**_ **”.** Gene distribution in different GO categories is shown in table below. 

19 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

**Table 13: GO classification for the sample** 

|**Sample**|**# seq with GO**|**BP**|**CC**|**MF**|
|---|---|---|---|---|
|**CRAB-21**|1358|942|682|1147|
|**CRAB-22**|1355|941|681|1143|



20 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

**Figure** _**13**_ **: GO distribution at level 2 of CRAB-21** 

21 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in NGS-240625 | Date: 01-12-25 

**Figure** _14_ **: GO distribution at level 2 of CRAB-22** 

22 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **7.8 Pathway Analysis** 

Pathway analysis, ortholog assignment and mapping of genes to the biological pathways were performed using KEGG automatic annotation server (KAAS). All predicted genes sequences from sample were compared against the KEGG database using BLASTP with threshold bit-score value of 60 (default). The mapped proteins represented metabolic pathways of major biomolecules such as carbohydrates, lipids, nucleotides, amino acids, glycans, cofactors, vitamins, terpenoids, polyketides, etc.  The  proteins  also  represented  the  genes  involved  in  genetic  information  processing, environmental information processing and cellular processes. **Detail of the genes following in particular pathway along with the pathway images is given in data deliverables entitled "** _**11_Gene_Pathways**_ **".** Pathway statistics and one representative’s pathway image for one of the samples is provided below: 

**Table 14: Pathway Distribution** 

|**#Level 1**|**#Level 2**|**CRAB-21**|**CRAB-22**|
|---|---|---|---|
|**09100 Metabolism**|09101 Carbohydrate metabolism|273|273|
|**09100 Metabolism**|09102 Energy metabolism|165|165|
|**09100 Metabolism**|09103 Lipid metabolism|100|100|
|**09100 Metabolism**|09104 Nucleotide metabolism|84|84|
|**09100 Metabolism**|09105 Amino acid metabolism|327|327|
|**09100 Metabolism**|09106 Metabolism of other amino<br>acids|75|75|
|**09100 Metabolism**|09107 Glycan biosynthesis and<br>metabolism|70|70|
|**09100 Metabolism**|09108 Metabolism of cofactors<br>and vitamins|176|176|
|**09100 Metabolism**|09109 Metabolism of terpenoids<br>and polyketides|40|40|
|**09100 Metabolism**|09110 Biosynthesis of other<br>secondary metabolites|44|44|
|**09100 Metabolism**|09111 Xenobiotics biodegradation<br>and metabolism|140|140|



23 

Restricted use only 

|**09120 Genetic Information Processing**<br>~~ee~~|09121 Transcription<br>~~ee~~|4|4|
|---|---|---|---|
|**09120 Genetic Information Processing**<br>~~ee~~<br>~~ee~~|09122 Translation<br>~~ee~~<br>~~ee~~|82<br>~~ee~~|82|
|**09120 Genetic Information Processing**<br>~~ee~~|09123 Folding, sorting and<br>degradation<br>~~ee~~|42<br>~~ee~~|42|
|**09120 Genetic Information Processing**<br>~~ee ~~<br>~~a~~|09124 Replication and repair<br> ~~ee~~|70<br>~~ee~~|70|
|**09120 Genetic Information Processing**<br>~~a~~|09125 Information processing in<br>viruses|1|1|
|**09130 Environmental Information**<br>**Processing**|09131 Membrane transport|103|103|
|**09130 Environmental Information**<br>**Processing**|09132 Signal transduction|110|110|
|**09140 Cellular Processes**<br>~~a~~|09141 Transport and catabolism|14|14|
|**09140 Cellular Processes**<br>~~ee~~|09142 Cell motility<br>~~ee~~|3<br>~~ee~~|3<br>~~ee~~|
|**09140 Cellular Processes**<br>~~ee~~|09143 Cell growth and death<br>~~ee~~|19<br>~~ee~~|19|
|**09140 Cellular Processes**<br>~~ee~~|09145 Cellular community -<br>prokaryotes<br>~~ee~~|103<br>~~ee~~|103|
|**09150 Organismal Systems**<br>~~ee ~~<br>~~a~~|09149 Aging<br> ~~ee~~<br>~~a~~|32<br>~~ee~~<br>~~a~~|32<br>~~a~~|
|**09150 Organismal Systems**<br>~~a~~|09151 Immune system<br>~~a~~|6<br>~~a~~|6<br>~~a~~|
|**09150 Organismal Systems**<br>~~ee~~|09152 Endocrine system<br>~~ee~~|23<br>~~ee~~|23<br>~~ee~~|
|**09150 Organismal Systems**<br>~~a~~|09154 Digestive system<br>~~a~~|13<br>~~a~~|13<br>~~a~~|
|**09150 Organismal Systems**<br>~~a~~|09155 Excretory system<br>~~a~~|3<br>~~a~~|3<br>~~a~~|
|**09150 Organismal Systems**<br>~~a~~<br>~~ee ee~~|09156 Nervous system<br>~~a~~<br>~~ee~~|4<br>~~a~~<br>~~ee~~|4<br>~~a~~|
|**09150 Organismal Systems**<br>~~ee ee~~<br>~~ee~~|09158 Development and<br>regeneration<br>~~ee~~<br>~~ee~~|1<br>~~ee~~|1|
|**09150 Organismal Systems**<br>~~ee ee~~<br>~~ee~~|09159 Environmental adaptation<br>~~ee ~~<br>~~ee~~|7<br> ~~ee~~|7|
|**09160 Human Diseases**<br>~~ee~~<br>~~a~~|09161 Cancer: overview<br>~~ee~~<br>~~a~~|55<br>~~a~~|55<br>~~a~~|
|**09160 Human Diseases**<br>~~a~~<br>~~a~~|09162 Cancer: specific types<br>~~a~~<br>~~a~~|12<br>~~a~~<br>~~a~~|12<br>~~a~~<br>~~a~~|
|**09160 Human Diseases**<br>~~a~~<br>~~a~~<br>~~ee~~|09163 Immune disease<br>~~a~~<br>~~a~~<br>~~ee~~|2<br>~~a~~<br>~~a~~|2<br>~~a~~<br>~~a~~|
|**09160 Human Diseases**<br>~~ee~~|09164 Neurodegenerative disease<br>~~ee~~|23|23|
|**09160 Human Diseases**<br>~~ee ~~<br>~~a~~|09166 Cardiovascular disease<br> ~~ee~~|20|20|
|**09160 Human Diseases**<br>~~a~~|09167 Endocrine and metabolic<br>disease|12|12|



24 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

|**09160 Human Diseases**|09171 Infectious disease: bacterial|31|31|
|---|---|---|---|
|**09160 Human Diseases**|09175 Drug resistance:<br>antimicrobial|42|42|
|**09160 Human Diseases**|09176 Drug resistance:<br>antineoplastic|14|14|
|**09180 Brite Hierarchies**|09181 Protein families:<br>metabolism|201|201|
|**09180 Brite Hierarchies**|09182 Protein families: genetic<br>information processing|567|567|
|**09180 Brite Hierarchies**|09183 Protein families: signaling<br>and cellular processes|621|621|
|**09190 Not Included in Pathway or Brite**|09191 Unclassified: metabolism|105|105|
|**09190 Not Included in Pathway or Brite**|09192 Unclassified: genetic<br>information processing|36|36|
|**09190 Not Included in Pathway or Brite**|09193 Unclassified: signaling and<br>cellular processes|35|35|
|**09190 Not Included in Pathway or Brite**|09194 Poorly characterized|113|113|



## **Note:** 

- **(a) Non-specific organism KEGG pathway hits are obtained in pathway results due to lenient threshold (bit score: 60) applied in KAAS webserver.** 

- **(b) Pathway stats and related images for have been provided in data deliverables folder** 

   - **11_Gene_Pathways/kegg_pathway_images.** 

25 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

**Figure** _**15**_ **: Representative Glycolysis pathway for CRAB-21. Purple color entry has been assigned to at least one gene entry whereas a pink color entry corresponds to an ortholog table** 

26 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **entry, which corresponds to a gene that is a part of a functional unit on the pathway.** 

## **7.9 Comparative Analysis:** 

Comparative analysis of genes annotation in different databases was represented in Venn diagram and respective data is provided in data deliverables folder **“** _**12_Comparative_Annotations**_ **”.** 

**Figure** _16_ **: Venn diagram for CRAB-21 gene annotation** 

27 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **Figure** _17_ **: Venn diagram for CRAB-22 gene annotation** 

## **7.10 AMR (Anti-Microbial Resistance) gene identification analysis** 

AMR and virulence genes in genome were identified using ABRicate. It is a bioinformatics tool designed for rapid and efficient screening of nucleotide sequences (such as bacterial genomes or metagenomic datasets) against databases of antimicrobial resistance (AMR) genes, virulence factors, plasmids, and other genetic elements. For abricate analysis, gene nucleotide sequences obtained using prodigal were provided as input to search against argannot, card, ecoh, ecoli_vf, megares, ncbi, plasmidfinder, resfinder and vfdb (virulence factors)  databases. **By default, abricate considers criteria of “Minimum DNA %identity” of 80% and “Minimum DNA %coverage” of 80%.** Result stats obtained for all the databases is provided below, as seen from the table no hits were obtained against any of the databases and thus empty files were generated. 

**Table 15: Abricate results summary** 

|**Sample**|**argannot**|**card**|**ecoh**|**ecoli_vf**|**megares**|**NCBI**|**plasmidfinde**<br>**r**|**resfinder**|**vfdb**|
|---|---|---|---|---|---|---|---|---|---|
|**CRAB-21**|19|34|0|0|39|17|0|14|0|
|**CRAB-22**|19|34|0|0|39|17|0|14|0|



28 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

The  list  of  annotated  hits  is  provided  as  a  part  of  the  data  deliverables  folder  entitled **“** _**13_AMR_Annotation**_ **.** 

## **8. Deliverables:** 

├── 01_Raw_data │   ├── CRAB-21_S61_L004_R1_001.fastq.gz │   ├── CRAB-21_S61_L004_R2_001.fastq.gz 

│   ├── CRAB-22_S62_L004_R1_001.fastq.gz │   ├── CRAB-22_S62_L004_R2_001.fastq.gz 

│   ├── data_stats.txt 

│   └── md5sum.txt 

├── 02_Denovo_Assembly 

│   ├── CRAB-21_assembly_final.fasta 

│   └── CRAB-22_assembly_final.fasta ├── 03_tRNAs │   ├── CRAB-21_tRNAscanSE_out.txt │   ├── CRAB-21_tRNAscanSE_stat.txt 

│   ├── CRAB-21_tRNAscanSE_Structures.txt 

│   ├── CRAB-22_tRNAscanSE_out.txt │   ├── CRAB-22_tRNAscanSE_stat.txt │   └── CRAB-22_tRNAscanSE_Structures.txt ├── 04_rRNAs │   ├── CRAB-21_output_rRNA.txt │   ├── CRAB-21_rRNA.fasta 

29 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

- │   ├── CRAB-22_output_rRNA.txt │   └── CRAB-22_rRNA.fasta ├── 05_Gene_Sequences │   ├── CRAB-21_gene_Nucleotide.fasta │   ├── CRAB-21_gene_Protein.fasta │   ├── CRAB-22_gene_Nucleotide.fasta │   └── CRAB-22_gene_Protein.fasta ├── 06_Gene_Annotation_NR │   ├── CRAB-21_gene_Protein_vs_NR_Annotation.txt │   ├── CRAB-21_tophit_species_distribution.txt │   ├── CRAB-22_gene_Protein_vs_NR_Annotation.txt │   └── CRAB-22_tophit_species_distribution.txt ├── 07_Gene_Annotation_Uniprot │   ├── CRAB-21_gene_Protein_vs_Uniprot_Annotation.txt │   └── CRAB-22_gene_Protein_vs_Uniprot_Annotation.txt ├── 08_Gene_Annotation_Pfam │   ├── CRAB-21_gene_Protein_vs_Pfam_Annotation.txt │   ├── CRAB-21_Pfam_domain_distribution_top10.txt │   ├── CRAB-21_Pfam_domain_distribution.txt │   ├── CRAB-22_gene_Protein_vs_Pfam_Annotation.txt │   ├── CRAB-22_Pfam_domain_distribution_top10.txt │   └── CRAB-22_Pfam_domain_distribution.txt ├── 09_Gene_Annotation_COG │   ├── CRAB-21_COG_Annotation_ClassCounts.txt │   ├── CRAB-21_COG_Class_plot.png │   ├── CRAB-21_gene_Protein_vs_COG_Annotation_IDs.txt │   ├── CRAB-21_gene_Protein_vs_COG_Annotation.txt │   ├── CRAB-21_gene_Protein_vs_COG_Annotation.xlsx │   ├── CRAB-22_COG_Annotation_ClassCounts.txt │   ├── CRAB-22_COG_Class_plot.png │   ├── CRAB-22_gene_Protein_vs_COG_Annotation_IDs.txt │   ├── CRAB-22_gene_Protein_vs_COG_Annotation.txt │   └── CRAB-22_gene_Protein_vs_COG_Annotation.xlsx ├── 10_Gene_ontology_for_NR │   ├── CRAB-21_B2G_blast2go_annotation_table.txt │   ├── CRAB-21_B2G_blast2go_annotation_table.xlsx │   ├── CRAB-21_B2G_blast2go_GO.txt 

- │   ├── CRAB-21_B2G_blast2go_GO.xlsx 

- │   ├── CRAB-21_B2G_blast2go_seqtable.txt 

- │   ├── CRAB-21_B2G_blast2go_seqtable.xlsx 

30 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

│   ├── CRAB_21_GO_Distribution_byLevel2_Top20.png │   ├── CRAB_21_GO_Distribution_byLevel2_Top20.txt │   ├── CRAB-22_B2G_blast2go_annotation_table.txt │   ├── CRAB-22_B2G_blast2go_annotation_table.xlsx │   ├── CRAB-22_B2G_blast2go_GO.txt │   ├── CRAB-22_B2G_blast2go_GO.xlsx │   ├── CRAB-22_B2G_blast2go_seqtable.txt │   ├── CRAB-22_B2G_blast2go_seqtable.xlsx │   ├── CRAB_22_GO_Distribution_byLevel2_Top20.png │   └── CRAB_22_GO_Distribution_byLevel2_Top20.txt ├── 11_Gene_Pathways │   ├── CRAB_21_kegg_pathway_images │   ├── CRAB_21_KEGG_Results.xlsx │   ├── CRAB_22_kegg_pathway_images │   └── CRAB_22_KEGG_Results.xlsx ├── 12_Comparative_Annotations │   ├── Venn_4.CRAB-21_venn.png │   └── Venn_4.CRAB-22_venn.png ├── 13_AMR_Annotations │   ├── CRAB-21_abricate_argannot.txt │   ├── CRAB-21_abricate_card.txt │   ├── CRAB-21_abricate_ecoh.txt │   ├── CRAB-21_abricate_ecoli_vf.txt │   ├── CRAB-21_abricate_megares.txt │   ├── CRAB-21_abricate_ncbi.txt │   ├── CRAB-21_abricate_plasmidfinder.txt │   ├── CRAB-21_abricate_resfinder.txt │   ├── CRAB-21_abricate_vfdb.txt │   ├── CRAB-22_abricate_argannot.txt │   ├── CRAB-22_abricate_card.txt │   ├── CRAB-22_abricate_ecoh.txt │   ├── CRAB-22_abricate_ecoli_vf.txt │   ├── CRAB-22_abricate_megares.txt │   ├── CRAB-22_abricate_ncbi.txt │   ├── CRAB-22_abricate_plasmidfinder.txt │   ├── CRAB-22_abricate_resfinder.txt │   └── CRAB-22_abricate_vfdb.txt └── Readme.txt └──NGS_240625_final_report_WGS_01.12.25.pdf 

31 

Restricted use only 

Lab Facility: 2A,3A,3B PASL -House, Beside Sahjanand college, Opposite Kamdenu Complex, Panjarapole, Ambawadi, Ahmedabad-380015, Gujarat Ph+91-79-49006800 | WhatsApp: 6356005900 | Email:info@unigenome.in | Website: www.unigenome.in 

NGS-240625 | Date: 01-12-25 

## **[END OF REPORT]** 

32 

Restricted use only 

