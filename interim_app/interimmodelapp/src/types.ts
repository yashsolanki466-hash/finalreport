export interface QubitRow {
  sample_id: string;
  conc: string;
  vol: string;
  yield: string;
  remarks: string;
  qc_status: 'PASS' | 'FAIL' | 'WARN';
}

export interface LaneRow {
  lane: string;
  sample: string;
}

export interface TapeStationImage {
  sample_id: string;
  src: string;
}

export interface CustomPage {
  id: string;
  title: string;
  content: string;
}

export interface ReportPage {
  id: string;
  title: string;
  hidden: boolean;
  type: 'cover' | 'project' | 'samples' | 'gel' | 'tapestation' | 'conclusions' | 'custom';
  customId?: string;
}

export interface StaticContentTemplate {
  id: string;
  name: string;
  description: string;
  diffExplanation: string;
  rnaExtractionHeader: string;
  rnaExtractionContent: string;
  libraryPrepHeader: string;
  libraryPrepContent: string;
  sequencingHeader: string;
  sequencingContent: string;
  qcDescriptionHeader: string;
  qcDescriptionContent: string;
  conclusionHeader: string;
  conclusionContent: string;
}

export const STATIC_TEMPLATES: StaticContentTemplate[] = [
  {
    id: 'kapa',
    name: 'KAPA mRNA HyperPrep Kit',
    description: 'Standard mRNA enrichment workflow utilizing the KAPA mRNA HyperPrep Kit (CAT #KK8581) with In-house RNA isolation method.',
    diffExplanation: 'Uses KAPA mRNA HyperPrep Kit (500-1000 ng input), In-house RNA isolation, and Novaseq X Plus sequencing (~8-10GB/sample). No separate Cluster Gen section.',
    rnaExtractionHeader: 'Isolation and Quantitative analysis of RNA:',
    rnaExtractionContent: 'RNA were isolated from given samples by RNA isolation using In-house method. RNA quantity was measured using Qubit® 4.0 fluorometer and quality were analyzed by using 1% agarose gel.',
    libraryPrepHeader: 'Preparation of library:',
    libraryPrepContent: 'The paired-end sequencing library was prepared using KAPA mRNA HyperPrep Kit for Illumina. (CAT #KK8581). The library preparation process was initiated with 500-1000 ng input. mRNA enrichment was performed as per user manual and mRNA was subjected to fragmentation, first & second-strand cDNA synthesis, end-repair, 3´ adenylating, adapter ligation, selective enrichment of adapter-ligated DNA fragments through PCR amplification, followed by validation of Library on Agilent 4150 tape station. The final library was pooled with other samples, denatured & loaded on to flow cell. On the flow cell, cluster generation & sequencing was performed using Illumina Novaseq X Plus platform to generate 2×150bp paired-end (PE) read',
    sequencingHeader: 'Cluster Generation and Sequencing:',
    sequencingContent: 'After obtaining the Qubit concentration for the library and the mean peak size from Tape Station profile, library will be loaded onto Illumina Novaseq X Plus for cluster generation and sequencing. Paired-End sequencing allows the template fragments to be sequenced in both the forward and reverse directions. The library molecules will bind to complementary adapter oligos on flow cell. The adapters are designed to allow selective cleavage of the forward strands after re-synthesis of the reverse strand during sequencing. The copied reverse strand is then used to sequence from the opposite end of the fragment.',
    qcDescriptionHeader: 'Quantity and quality check (QC) of library on Agilent Tape Station 4150:',
    qcDescriptionContent: 'The amplified libraries were analyzed on TapeStation 4150 (Agilent Technologies) using HSD100 ScreenTape® as per manufacturer\'s instructions.',
    conclusionHeader: 'Conclusions:',
    conclusionContent: '- The libraries were prepared from the samples by KAPA mRNA HyperPrep Kit for Illumina (CAT #KK8581).\n- The average size of libraries is 465bp, 491bp, 424bp, 443bp, 368bp, 441bp and 436bp respectively for samples S1, S2, F1, F2, SF2, C1 and C2.\n- The libraries were sequenced on Illumina Novaseq X Plus platform (2 x 150 bp chemistry) to generate ~8-10GB data/Sample.'
  },
  {
    id: 'bacteria',
    name: 'NGS_RNA-Ribo-Bacteria',
    description: 'Bacterial ribodepletion workflow using the NEBNext® Ultra™ RNA Kit (NEB #E7770) combined with bacterial-specific ribodepletion (Cat.no. NEB #E7850X).',
    diffExplanation: 'Uses NEBNext Ultra RNA Kit (1000 ng input) with bacterial ribodepletion (NEB #E7850X), Trizol RNA isolation, and Novaseq X Plus sequencing (~6-8GB/sample). Has separate Cluster Gen section.',
    rnaExtractionHeader: 'Isolation and Quantitative analysis of RNA:',
    rnaExtractionContent: 'RNA was extracted from all given sample using Trizol RNA isolation method. RNA quantity was measured using Qubit® 4.0 fluorometer and quality were analyzed by using 1% agarose gel.',
    libraryPrepHeader: 'Preparation of library:',
    libraryPrepContent: 'The paired-end sequencing library was prepared using NEBNext® Ultra™ RNA Library Prep Kit for Illumina. (NEB #E7770) The library preparation process was initiated with 1000 ng input. Ribosomal RNA was removed using depletion was carried out using bacterial specific ribodepletion kit (Cat.no. NEB #E7850X) as per user manual. Ribo-depleted RNA was subjected to fragmentation, first & second-strand cDNA synthesis, end-repair, 3´ adapter ligation, selective enrichment of adapter-ligated DNA fragments through PCR amplification, followed by validation of Library on Agilent 4150 tape station. The final library was pooled with other samples, denatured & loaded on to flow cell. On the flowcell, cluster generation & sequencing was performed using Illumina Novaseq X Plus platform to generate 2×150bp pairedend (PE) reads.',
    sequencingHeader: 'Cluster Generation and Sequencing:',
    sequencingContent: 'After obtaining the Qubit concentration for the library and the mean peak size from Tape Station profile, library will be loaded onto Illumina Novaseq X Plus for cluster generation and sequencing. Paired-End sequencing allows the template fragments to be sequenced in both the forward and reverse directions. The library molecules will bind to complementary adapter oligos on paired-end flow cell. The adapters are designed to allow selective cleavage of the forward strands after re-synthesis of the reverse strand during sequencing. The copied reverse strand is then used to sequence from the opposite end of the fragment.',
    qcDescriptionHeader: 'Quantity and quality check (QC) of library on Agilent Tape Station 4150:',
    qcDescriptionContent: 'The amplified libraries were analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape® as per manufacturer\'s instructions.',
    conclusionHeader: 'Conclusions:',
    conclusionContent: '- The libraries were prepared from the samples by NEBNext® Ultra™ RNA Library Prep Kit for Illumina. (NEB #E7770).\n- The average size of libraries is 479bp, 503bp, 487bp, 539bp, 377bp, 424bp, 469bp, 456bp, 413bp and 405bp for 01460HNTB, 01462HNTB, 01464HNTB, 01469HNTB, 01470HNTB, 01471HNTB, 01473HNTB and 01474HNTB.\n- The libraries were sequenced on Illumina Novaseq X Plus platform using 2-x 150 bp chemistry to generate ~08-9GB/Sample.'
  },
  {
    id: 'hmr',
    name: 'KAPA RNA HyperPrep with RiboErase (HMR)',
    description: 'Bacterial/Human/Mouse/Rat (HMR) ribodepletion workflow using the KAPA RNA HyperPrep Kit with RiboErase (HMR) (Cat no: KK8561) and QIAGEN RNeasy isolation.',
    diffExplanation: 'Uses KAPA RNA HyperPrep Kit with RiboErase (HMR) (100 ng input), QIAGEN RNeasy isolation, and Novaseq X Plus sequencing. Has separate Cluster Gen section.',
    rnaExtractionHeader: 'Isolation and Quantitative analysis of RNA:',
    rnaExtractionContent: 'RNA sample was extracted from tissue sample using QIAGEN RNeasy mini kit (CAT.NO:74106). RNA quantity was measured using Qubit® 4.0 fluorometer and quality were analyzed by using 1% agarose gel.',
    libraryPrepHeader: 'Preparation of library:',
    libraryPrepContent: 'The paired-end sequencing library was prepared using NEBNext® Ultra™ RNA Library Prep Kit for Illumina. (NEB #E7770). The library preparation process was initiated with 100 ng input. Ribosomal RNA was removed using depletion was carried out using ribodepletion kit KAPA RNA HyperPrep Kit with RiboErase (HMR), Cat no: KK8561) as per user manual. Ribo-depleted RNA was subjected to fragmentation, first & second-strand cDNA synthesis, end-repair, 3´ adapter ligation, selective enrichment of adapter-ligated DNA fragments through PCR amplification, followed by validation of Library on Agilent 4150 tape station. The final library was pooled with other samples, denatured & loaded on to flow cell. On the flowcell, cluster generation & sequencing was performed using Illumina Novaseq X plus platform to generate 2×150bp paired-end (PE) reads.',
    sequencingHeader: 'Cluster Generation and Sequencing:',
    sequencingContent: 'After obtaining the Qubit concentration for the library and the mean peak size from Tape Station profile, library will be loaded onto Illumina Novaseq X Plus for cluster generation and sequencing. Paired-End sequencing allows the template fragments to be sequenced in both the forward and reverse directions. The library molecules will bind to complementary adapter oligos on paired-end flow cell. The adapters are designed to allow selective cleavage of the forward strands after re-synthesis of the reverse strand during sequencing. The copied reverse strand is then used to sequence from the opposite end of the fragment.',
    qcDescriptionHeader: 'Quantity and quality check (QC) of library on Agilent Tape Station 4150:',
    qcDescriptionContent: 'The amplified library analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape® as per manufacturer\'s instructions.',
    conclusionHeader: 'Conclusions:',
    conclusionContent: '- The library was prepared from the samples using KAPA RNA HyperPrep Kit with RiboErase (HMR), Cat no: KK8561.\n- The average size of library is 342bp.\n- The library will be sequenced on Illumina Novaseq X plus platform using 2x150 bp PE chemistry.'
  },
  {
    id: '16s',
    name: '16s V3-V4 Metagenome',
    description: '16s V3-V4 Metagenome Sequencing & Analysis on Illumina Platform.',
    diffExplanation: 'Uses Nextera XT Indices kit, Alexgen Soil DNA Kit, and PE300 kit on Miseq platform.',
    rnaExtractionHeader: 'Isolation and Quantitative analysis of DNA:',
    rnaExtractionContent: 'DNA was extracted from Soil Samples using Alexgen Soil DNA Kit. (Cat. No. 1008). DNA quantity was measured using Qubit® 4.0 fluorometer and DNA sample was amplified using 16s primer set and analyzed by gel electrophoresis.',
    libraryPrepHeader: 'Preparation of library:',
    libraryPrepContent: 'The V3-V4 (Product size ~459bp) region of 16s RNA gene was amplified using specific primers. PCR amplified product will be re-amplified using specific V3-F and V4-R primers with overhang adapter via PCR.\n\nV3-F =16S Amplicon PCR Forward Primer \nTCGTCGGCAGCGTCAGATGTGTATAAGAGACAGCCTACGGGNGGCWGCAG\n\nV4-R =16S Amplicon PCR Reverse Primer \nGTCTCGTGGGCTCGGAGATGTGTATAAGAGACAGGACTACHVGGGTATCTAATCC. \n\nAfterwards, PCR products were purified by using Ampure XP beads. The purified amplicons were subjected to index PCR using Nextera XT indices kit. The resulting indexed amplicons were purified using AmPure XP beads and checked on Agilent tapestation. Libraries were quantified using Qubit HS and qPCR mix pooled together for sequencing',
    sequencingHeader: 'Cluster Generation and Sequencing:',
    sequencingContent: 'The pooled PCR products (library) were loaded on sequencer for cluster generation by hybridization onto the oligonucleotide-coated surface of the flowcell. Immobilized DNA template copies were amplified by bridge amplification to generate clonal DNA clusters. Sequencing was performed using PE300 kit for sequencing of 16S sequencing on Miseq platform.',
    qcDescriptionHeader: 'Quantity and quality check (QC) of library on Agilent Tape Station 4150:',
    qcDescriptionContent: 'The amplified library analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape® as per manufacturer\'s instructions.',
    conclusionHeader: 'Conclusions:',
    conclusionContent: '- The library was prepared from the samples by using Nextera XT Indices kit.\n- The average size of library is 617bp.\n- The library was sequenced on Illumina Miseq platform (2 x 300 bp chemistry) to generate ~0.1 M reads /sample.'
  },
  {
    id: 'its',
    name: 'ITS Metagenome & Analysis',
    description: 'ITS Meta Genome & Analysis on Illumina platform (PE300 on MiSeq platform).',
    diffExplanation: 'Uses Alexgen Soil DNA Kit, Nextera XT Index Kit (ITS1/ITS4, ITS2 hyper-variable region), TapeStation 4150 HSD1000, and Miseq PE300 platform (~60,000-1,00,000 reads/sample).',
    rnaExtractionHeader: 'Isolation and Quantitative analysis of DNA:',
    rnaExtractionContent: 'DNA samples were extracted from soil using Alexgen Soil DNA Kit. (Cat. No. 1008). DNA quantity was measured using Qubit® 4.0 fluorometer and quality. Isolated DNA were amplified with ITS Specific Primer (ITS1 and ITS4) amplicon were analyzed by gel electrophoresis.',
    libraryPrepHeader: 'Preparation of library:',
    libraryPrepContent: 'The amplicon library was prepared using Nextera XT Index Kit (Illumina Inc.) as per the 16S Metagenomic Sequencing Library preparation protocol Primers for the amplification of the ITS2 hyper-variable region we are using following primers.\n\nITS2-Forward PCR Forward Primer\nTCGTCGGCAGCGTCAGATGTGTATAAGAGACAGGCATCGATGAAGAACGCAGC\n\nITS2-Reverse PCR Reverse Primer\nGTCTCGTGGGCTCGGAGATGTGTATAAGAGACAGTCCTCCGCTTATTGATATGC\n\nAfterwards, PCR products were purified by using Ampure XP beads. The purified amplicons were subjected to index PCR using Nextera XT indices kit. The resulting indexed amplicons were purified using AmPure XP beads and checked on Agilent tapestation. Libraries were quantified Qubit Fluorometer 4.0 using Qubit 1xdsDNA HS Assay kit (Invitrogen Technologies).',
    sequencingHeader: 'Cluster Generation and Sequencing:',
    sequencingContent: 'The pooled PCR products (library) were loaded on sequencer for cluster generation by hybridization onto the oligonucleotide-coated surface of the flowcell. Immobilized DNA template copies were amplified by bridge amplification to generate clonal DNA clusters. Sequencing was performed using PE300 kit for sequencing of ITS sequencing on Miseq platform.',
    qcDescriptionHeader: 'Quantity and quality check (QC) of library on Agilent Tape Station 4150:',
    qcDescriptionContent: 'The amplified libraries were analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape® as per manufacturer\'s instructions.',
    conclusionHeader: 'Conclusions:',
    conclusionContent: '- The library prepared from the sample using Nextera XT Indices kit.\n- The average size of libraries is 544bp respectively for samples Pool-1\n- The library will be sequenced on Illumina Miseq platform (2 x 300 bp chemistry) to generate ~60,000 reads/sample.'
  },
  {
    id: 'wgs',
    name: 'Whole Genome Sequencing (Twist)',
    description: 'Whole Genome Sequencing & Analysis on Illumina Novaseq X Plus Platform.',
    diffExplanation: 'Uses Qiagen DNA Blood extraction kit, Twist NGS Library Prep Kit (50 ng input), Illumina Novaseq X Plus Platform (~10GB/Sample).',
    rnaExtractionHeader: 'Extraction and Quantitative analysis of DNA:',
    rnaExtractionContent: 'DNA were extracted from Blood samples using Qiagen DNA Blood extraction kit. (Cat No: 51306). DNA was quantified by Qubit® 4.0 Flourometer and DNA sample was analysed on 1.0 % agarose gel.',
    libraryPrepHeader: 'Preparation of library:',
    libraryPrepContent: 'The paired-end sequencing library was prepared using Twist NGS Library Preparation Kits for Illumina® (CAT No. /ID 104119). The library preparation process was initiated with 50 ng input. DNA was enzymatically sheared into smaller fragments by kit protocol and continuous step of end-repair and A-tailing where an ‘A’ is added to the 3’ ends making the DNA fragments ready for adapter ligation. Following this step, illumina specific adapters are ligated to both ends of the DNA fragments. These adapters contain sequences essential for binding barcoded libraries to a flow cell for sequencing, allowing for PCR amplification of adapter-ligated fragments, and binding standard Illumina sequencing primers. To ensure maximum yields from limited amounts of starting material, a high-fidelity amplification step was performed using HiFi PCR Master Mix.',
    sequencingHeader: 'Cluster Generation and Sequencing:',
    sequencingContent: 'After obtaining the Qubit concentration for the library and the mean peak size from Tape Station profile, library will be loaded onto Illumina Novaseq X Plus for cluster generation and sequencing. Paired-End sequencing allows the template fragments to be sequenced in both the forward and reverse directions. The library molecules will bind to complementary adapter oligos on paired-end flow cell. The adapters are designed to allow selective cleavage of the forward strands after re-synthesis of the reverse strand during sequencing. The copied reverse strand is then used to sequence from the opposite end of the fragment.',
    qcDescriptionHeader: 'Quantity and quality check (QC) of library on Agilent Tape Station 4150:',
    qcDescriptionContent: 'The amplified libraries were analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape® as per manufacturer\'s instructions.',
    conclusionHeader: 'Conclusions:',
    conclusionContent: '- The libraries were prepared from the samples by Twist NGS Library Preparation Kits for Illumina® (CAT No. /ID 104119).\n- The average size of libraries is 416bp, 424BP, 427bp, 425bp, 442bp, 380bp and 415bp for M1, M2, 4, 8, 11, 19 and 62.\n- The libraries were sequenced on Illumina NovaseqX Plus platform using 2-x 150 bp chemistry to generate ~10GB/Sample.'
  },
  {
    id: 'wes',
    name: 'Whole Exome Sequencing (WES)',
    description: 'Whole Exome Sequencing & Analysis on Illumina Novaseq X Plus Platform using Twist Bioscience kit.',
    diffExplanation: 'Uses Twist Bioscience 2.0 (CAT# 104207) for exome capture (50ng input), DNeasy Blood & Tissue Kit, ~10-12GB/Sample data throughput on Novaseq X Plus.',
    rnaExtractionHeader: 'Quantitative analysis of DNA:',
    rnaExtractionContent: 'DNA was extracted from tissue sample using DNeasy Blood & Tissue Kit (Cat no. / ID. 69504). DNA sample was quantified by Qubit® 4.0 Flourometer and DNA sample was analysed on 1.0% agarose gel.',
    libraryPrepHeader: 'Preparation of library:',
    libraryPrepContent: 'The exome libraries were prepared using Twist Bioscience 2.0 (CAT# 104207) Briefly, 50ng of high quality genomic DNA of each sample was taken as input material for library preparation. DNA was enzymatically sheared into smaller fragments followed by continuous step of end-repair and A-tailing where an ‘A’ is added to the 3’ ends making the DNA fragments ready for adapter ligation. Following this step, Illumina specific adapters are ligated to both ends of the DNA fragments. These adapters contain sequences essential for binding barcoded libraries to a flow cell for sequencing, allowing for PCR amplification of adapter-ligated fragments, and binding standard Illumina sequencing primers. Eight samples were pooled together to perform exome capture using Twist Bioscience probe kit which spans a target region of the human genome with design size of only 50 Mb. Final amplification reaction is performed for enriching the exonic region followed by quality check using tape station',
    sequencingHeader: 'Cluster Generation and Sequencing:',
    sequencingContent: 'After obtaining the Qubit concentration for the library and the mean peak size from Tape Station profile, library will be loaded onto Illumina Novaseq X Plus for cluster generation and sequencing. Paired-End sequencing allows the template fragments to be sequenced in both the forward and reverse directions. The library molecules will bind to complementary adapter oligos on paired-end flow cell. The adapters are designed to allow selective cleavage of the forward strands after re-synthesis of the reverse strand during sequencing. The copied reverse strand is then used to sequence from the opposite end of the fragment.',
    qcDescriptionHeader: 'Quantity and quality check (QC) of library on Agilent Tape Station 4150:',
    qcDescriptionContent: 'The amplified libraries were analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape® as per manufacturer\'s instructions.',
    conclusionHeader: 'Conclusions:',
    conclusionContent: '- The library was prepared from the samples by Twist Bioscience 2.0 (CAT# 104207)\n- The average library size ranged from 421bp for samples Twist-Pool.\n- The library was sequenced on Illumina NovaseqX Plus platform using 2-x 150 bp chemistry to generate ~10-12GB/Sample.'
  },
  {
    id: 'shotgun_metagenomics',
    name: 'Shotgun Metagenomics Sequencing',
    description: 'Shotgun Metagenomics Sequencing & Analysis on Illumina Novaseq X Plus Platform.',
    diffExplanation: 'Uses CTAB DNA isolation method, Twist NGS Library Prep Kit (50 ng input), and Illumina Novaseq X Plus Platform (~5-6GB/Sample).',
    rnaExtractionHeader: 'Extraction and Quantitative analysis of DNA:',
    rnaExtractionContent: 'DNA was extracted from Cell pallet using CTAB DNA isolation method. DNA was quantified by Qubit® 4.0 Flourometer and DNA sample was analysed on 1.0 % agarose gel.',
    libraryPrepHeader: 'Preparation of library:',
    libraryPrepContent: 'The paired-end sequencing library was prepared using Twist NGS Library Preparation Kits for Illumina® (CAT No. /ID 104119). The library preparation process was initiated with 50 ng input. DNA was enzymatically sheared into smaller fragments by kit protocol and continuous step of end-repair and A-tailing where an ‘A’ is added to the 3’ ends making the DNA fragments ready for adapter ligation. Following this step, illumina specific adapters are ligated to both ends of the DNA fragments. These adapters contain sequences essential for binding barcoded libraries to a flow cell for sequencing, allowing for PCR amplification of adapter-ligated fragments, and binding standard Illumina sequencing primers. To ensure maximum yields from limited amounts of starting material, a high-fidelity amplification step was performed using HiFi PCR Master Mix.',
    sequencingHeader: 'Cluster Generation and Sequencing:',
    sequencingContent: 'After obtaining the Qubit concentration for the library and the mean peak size from Tape Station profile, library will be loaded onto Illumina Novaseq X Plus for cluster generation and sequencing. Paired-End sequencing allows the template fragments to be sequenced in both the forward and reverse directions. The library molecules will bind to complementary adapter oligos on paired-end flow cell. The adapters are designed to allow selective cleavage of the forward strands after re-synthesis of the reverse strand during sequencing. The copied reverse strand is then used to sequence from the opposite end of the fragment.',
    qcDescriptionHeader: 'Quantity and quality check (QC) of library on Agilent Tape Station 4150:',
    qcDescriptionContent: 'The amplified libraries were analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape® as per manufacturer\'s instructions.',
    conclusionHeader: 'Conclusions:',
    conclusionContent: '- The library was prepared from the samples by Twist NGS Library Preparation Kits for Illumina® (CAT No. /ID 104119).\n- The average size of libraries is 451bp for R6T1.\n- The library was sequenced on Illumina NovaseqX Plus platform using 2-x 150 bp chemistry to generate ~05-6GB/Sample.'
  }
];
