import { describe, it, expect } from 'vitest';
import fs from 'fs-extra';
import path from 'path';
import {
  calculateYield,
  normalizePIName,
  formatQCDate,
  generateExtractionMethodText,
  generateQuantMethodBullets,
  generateConclusionBullets,
  generateNoteText,
  partitionLaneTable
} from '../src/qcRulesEngine.js';
import { checkQCConsistency } from '../src/qcConsistencyChecker.js';
import { QCReport } from '../src/types/qcReport.js';

describe('QC Rules Engine - Core Unit Tests', () => {
  it('calculates yield correctly and handles null/too low', () => {
    // 50.8 ng/µl * 50 µl / 1000 = 2.54 µg
    expect(calculateYield(50.8, 50)).toBe('2.54');
    // 7.8 ng/µl * 60 µl / 1000 = 0.468 -> 0.47 µg
    expect(calculateYield(7.8, 60)).toBe('0.47');
    // 1160 ng/µl * 50 µl / 1000 = 58 µg
    expect(calculateYield(1160, 50)).toBe('58');
    // Too low or null concentration
    expect(calculateYield(null, 50)).toBe('-');
    expect(calculateYield(undefined, 50)).toBe('-');
    expect(calculateYield(0, 50)).toBe('-');
  });

  it('normalizes PI names and titles cleanly', () => {
    expect(normalizePIName('Dr.Gulshan Kumar')).toEqual({
      title: 'Dr.',
      name: 'Gulshan Kumar',
      fullName: 'Dr. Gulshan Kumar'
    });
    expect(normalizePIName('Mr Rohit')).toEqual({
      title: 'Mr.',
      name: 'Rohit',
      fullName: 'Mr. Rohit'
    });
    expect(normalizePIName('Sudharson Narayanan')).toEqual({
      title: 'Dr.',
      name: 'Sudharson Narayanan',
      fullName: 'Dr. Sudharson Narayanan'
    });
  });

  it('normalizes mixed date formats to DD/MM/YYYY', () => {
    expect(formatQCDate('2026-09-02')).toBe('02/09/2026');
    expect(formatQCDate('1/09/2026')).toBe('01/09/2026');
    expect(formatQCDate('31/8/2026')).toBe('31/08/2026');
    expect(formatQCDate('21/05/2026')).toBe('21/05/2026');
  });

  it('partitions lane tables into 1 or 2 columns', () => {
    const samples = Array.from({ length: 12 }, (_, i) => ({
      sn: i + 1,
      laneId: String(i + 1),
      sampleId: `Sample-${i + 1}`,
      concentration: 50,
      volume: 50
    }));
    const pairs = partitionLaneTable(samples, 2);
    expect(pairs.length).toBe(6);
    expect(pairs[0].col1.sampleId).toBe('Sample-1');
    expect(pairs[0].col2?.sampleId).toBe('Sample-7');
  });
});

describe('QC Rules Engine - Reference Fixture Verifications', () => {
  const fixturesDir = path.join(__dirname, 'fixtures', 'qc');

  it('verifies NGS-240307 (Bacterial WGS, All FAIL, Re-sample required)', async () => {
    const report: QCReport = await fs.readJson(path.join(fixturesDir, 'NGS-240307.json'));
    const method = generateExtractionMethodText(report);
    expect(method).toContain('CTAB method');
    expect(method).toContain('attempted twice');

    const bullets = generateConclusionBullets(report);
    expect(bullets[0]).toContain('FAILED QC criteria');

    const note = generateNoteText(report);
    expect(note).toBe('RE-SAMPLE REQUIRED');

    const consistency = checkQCConsistency(report);
    expect(consistency.valid).toBe(true);
  });

  it('verifies NGS-260155 (WGS with 16S BLAST species identification)', async () => {
    const report: QCReport = await fs.readJson(path.join(fixturesDir, 'NGS-260155.json'));
    const bullets = generateConclusionBullets(report);
    expect(bullets.some(b => b.includes('Lactococcus garvieae'))).toBe(true);
    expect(bullets.some(b => b.includes('16s universal primers'))).toBe(true);

    const quant = generateQuantMethodBullets(report);
    expect(quant[0]).toContain('Fluorometer');
    expect(quant[1]).toContain('agarose');

    const consistency = checkQCConsistency(report);
    expect(consistency.valid).toBe(true);
  });

  it('verifies NGS-260150 (Transcriptome with 36 samples, Pool ID, FAIL + Partially Degraded)', async () => {
    const report: QCReport = await fs.readJson(path.join(fixturesDir, 'NGS-260150.json'));
    const bullets = generateConclusionBullets(report);
    expect(bullets[0]).toContain('except sample no. (1,2,3,6,15,16,17,26,34,35,36)');
    expect(bullets.some(b => b.includes('partially degraded sample') && b.includes('4,5,7,11,14,18,30'))).toBe(true);

    const consistency = checkQCConsistency(report);
    expect(consistency.valid).toBe(true);
  });

  it('verifies NGS-260326 (Viral WGS, Received mode, Best-effort disclaimer)', async () => {
    const report: QCReport = await fs.readJson(path.join(fixturesDir, 'NGS-260326.json'));
    const method = generateExtractionMethodText(report);
    expect(method).toBe('RNA samples were received.');

    const bullets = generateConclusionBullets(report);
    expect(bullets[0]).toContain('does not allow an assessment');
    expect(bullets[1]).toContain('best-effort basis');

    const consistency = checkQCConsistency(report);
    expect(consistency.valid).toBe(true);
  });

  it('verifies NGS-260395 (Majority FAIL, minority PASS)', async () => {
    const report: QCReport = await fs.readJson(path.join(fixturesDir, 'NGS-260395.json'));
    const bullets = generateConclusionBullets(report);
    expect(bullets[0]).toContain('All RNA samples FAILED QC, except sample No (4) which is QC PASSED.');

    const consistency = checkQCConsistency(report);
    expect(consistency.valid).toBe(true);
  });
});

describe('QC Consistency Checker - Known Historical Defect Detection', () => {
  it('catches sample count mismatch (Total no. of samples !== rows)', () => {
    const invalidReport: any = {
      ngsId: '260001',
      totalSamples: 5,
      samples: [{ sn: 1, laneId: '1', sampleId: 'S1', concentration: 10, volume: 50, verdict: 'PASS' }],
      extraction: { mode: 'received' },
      quant: { instrument: 'Qubit', nanodropIncluded: false },
      gel: { agarosePercent: 1.0, images: [] },
      showRemarksColumn: true,
      extras: {}
    };
    const res = checkQCConsistency(invalidReport);
    expect(res.valid).toBe(false);
    expect(res.errors.some(e => e.includes('Total sample count in Project General Information (5) does not match'))).toBe(true);
  });

  it('catches method text referencing "Tissue" when sample type is "Fish Larvae" (NGS-260213 historical bug)', () => {
    const reportWithMismatch: any = {
      ngsId: '260213',
      totalSamples: 1,
      sampleType: 'Fish Larvae',
      samples: [{ sn: 1, laneId: '1', sampleId: 'FL-1', concentration: 50, volume: 50, verdict: 'PASS' }],
      extraction: {
        mode: 'extracted',
        customMethodText: 'RNA were extracted from Tissue samples using the TRIzol extraction method.'
      },
      quant: { instrument: 'Qubit', nanodropIncluded: false },
      gel: { agarosePercent: 1.0, images: [] },
      showRemarksColumn: true,
      extras: {}
    };
    const res = checkQCConsistency(reportWithMismatch);
    expect(res.valid).toBe(false);
    expect(res.errors.some(e => e.includes('Method text states "Tissue samples" but Project General Information specifies Sample Type as "Fish Larvae"'))).toBe(true);
  });

  it('catches omission of Partially Degraded samples from conclusion (NGS-260150 historical bug)', () => {
    const reportOmittingPartials: any = {
      ngsId: '260150',
      totalSamples: 2,
      samples: [
        { sn: 1, laneId: '1', sampleId: 'S1', concentration: 10, volume: 50, verdict: 'FAIL' },
        { sn: 2, laneId: '2', sampleId: 'S2', concentration: 20, volume: 50, verdict: 'Partially Degraded' }
      ],
      extraction: { mode: 'received' },
      quant: { instrument: 'Qubit', nanodropIncluded: false },
      gel: { agarosePercent: 1.0, images: [] },
      showRemarksColumn: true,
      extras: {
        customConclusionBullets: [
          'All RNA samples PASSED QC criteria except sample no. (1)' // Forgot sample 2!
        ]
      }
    };
    const res = checkQCConsistency(reportOmittingPartials);
    expect(res.valid).toBe(false);
    expect(res.errors.some(e => e.includes('Partially Degraded sample no. (2) are missing from the conclusion text.'))).toBe(true);
  });

  it('catches contradiction between Note and Verdicts (NGS-260395 historical bug)', () => {
    const contradictoryReport: any = {
      ngsId: '260395',
      totalSamples: 2,
      samples: [
        { sn: 1, laneId: '1', sampleId: 'S1', concentration: 10, volume: 50, verdict: 'FAIL' },
        { sn: 2, laneId: '2', sampleId: 'S2', concentration: 50, volume: 50, verdict: 'PASS' }
      ],
      extraction: { mode: 'received' },
      quant: { instrument: 'Qubit', nanodropIncluded: false },
      gel: { agarosePercent: 1.0, images: [] },
      showRemarksColumn: true,
      extras: {
        customNote: 'All the samples are QC Failed due to low concentration.' // Contradicts S2 passing!
      }
    };
    const res = checkQCConsistency(contradictoryReport);
    expect(res.valid).toBe(false);
    expect(res.errors.some(e => e.includes('Note states that all samples failed QC, which contradicts 1 passing sample(s)'))).toBe(true);
  });

  it('catches "Too Low" concentration marked as QC PASS without override', () => {
    const tooLowPassReport: any = {
      ngsId: '260002',
      totalSamples: 1,
      samples: [
        { sn: 1, laneId: '1', sampleId: 'S1', concentration: null, concentrationFlag: 'TOO_LOW', volume: 50, verdict: 'PASS' }
      ],
      extraction: { mode: 'received' },
      quant: { instrument: 'Qubit', nanodropIncluded: false },
      gel: { agarosePercent: 1.0, images: [] },
      showRemarksColumn: true,
      extras: {}
    };
    const res = checkQCConsistency(tooLowPassReport);
    expect(res.valid).toBe(false);
    expect(res.errors.some(e => e.includes('has "Too Low" concentration but is marked "QC PASS"'))).toBe(true);
  });
});

