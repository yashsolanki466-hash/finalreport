import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseGtfStats, getFastaGenomeStats, countFastaSequences } from './gtfParser.js';
import fs from 'fs-extra';
import os from 'os';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixtureGtf = path.join(__dirname, '..', 'fixtures', 'minimal_project', '02_reference_genome_and_gff', 'reference.gtf');

describe('gtfParser', () => {
  it('counts genes from GTF', async () => {
    const stats = await parseGtfStats(fixtureGtf);
    assert.ok(stats.geneCount >= 2);
  });

  it('bypasses calculation for hardcoded Human and Mouse genomes', async () => {
    const humanStats = await getFastaGenomeStats('/path/to/GRCh38.fa', 'Homo sapiens');
    assert.equal(humanStats.total, 705);
    assert.equal(humanStats.length, 3298430636);

    const mouseStats = await getFastaGenomeStats('/path/to/GRCm39.fa', 'Mus musculus');
    assert.equal(mouseStats.total, 61);
    assert.equal(mouseStats.length, 2728222451);
  });

  it('scans and calculates accurate genome stats for non-hardcoded FASTA files without size limits', async () => {
    const tmpFasta = path.join(os.tmpdir(), `test_genome_${Date.now()}.fna`);
    const fastaData = `>scaffold_1 first sequence
ACGTACGTACGT
ACGT
>scaffold_2 second sequence
NNNNACGT
>scaffold_3 third
AA
`;
    await fs.writeFile(tmpFasta, fastaData, 'utf8');

    try {
      const stats = await getFastaGenomeStats(tmpFasta, 'Oryctolagus cuniculus');
      // scaffold_1: 16 bp
      // scaffold_2: 8 bp
      // scaffold_3: 2 bp
      // total: 3, length: 26, max: 16, mean: Math.round(26/3) = 9
      assert.equal(stats.total, 3);
      assert.equal(stats.length, 26);
      assert.equal(stats.max, 16);
      assert.equal(stats.mean, 9);

      const count = await countFastaSequences(tmpFasta);
      assert.equal(count, 3);
    } finally {
      await fs.remove(tmpFasta);
    }
  });
});
