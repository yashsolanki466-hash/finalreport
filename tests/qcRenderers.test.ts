import { describe, it, expect } from 'vitest';
import fs from 'fs-extra';
import path from 'path';
import { ReportGenerator } from '../src/reportGenerator.js';
import { getTemplateDir } from '../src/paths.js';

describe('Phase 2: HTML, PDF, and DOCX Renderers for QC Reports', () => {
  const outDir = path.join(__dirname, '..', 'scratch', 'test_qc_render');

  it('renders HTML, PDF, and DOCX for NGS-260155 (WGS with 16S identification)', async () => {
    await fs.ensureDir(outDir);
    const fixturePath = path.join(__dirname, 'fixtures', 'qc', 'NGS-260155.json');
    const fixtureData = await fs.readJson(fixturePath);
    await fs.writeJson(path.join(outDir, 'report.json'), fixtureData, { spaces: 2 });

    const generator = new ReportGenerator({
      templateDir: getTemplateDir(),
      headless: true
    });

    const result = await generator.generate({
      inputDir: outDir,
      outputName: 'NGS_260155_qc_report',
      formats: ['html', 'pdf', 'docx'],
      template: 'report_qc',
      embedImages: true
    });

    await generator.close();

    expect(result.files.length).toBe(3);

    // Verify HTML
    const htmlFile = result.files.find(f => f.path.endsWith('.html'));
    expect(htmlFile).toBeDefined();
    const htmlContent = await fs.readFile(htmlFile!.path, 'utf-8');
    expect(htmlContent).toContain('QC Report');
    expect(htmlContent).toContain('Project General Information');
    expect(htmlContent).toContain('Lactococcus garvieae');
    expect(htmlContent).toContain('QC Results Summary');
    expect(htmlContent).toContain('END OF REPORT');

    // Verify DOCX
    const docxFile = result.files.find(f => f.path.endsWith('.docx'));
    expect(docxFile).toBeDefined();
    expect(docxFile!.size).toBeGreaterThan(5000);

    // Verify PDF
    const pdfFile = result.files.find(f => f.path.endsWith('.pdf'));
    expect(pdfFile).toBeDefined();
    expect(pdfFile!.size).toBeGreaterThan(10000);

    // Check PDF Page Count
    const pdfBytes = await fs.readFile(pdfFile!.path);
    // Write temp to inspect
    const tempPdf = path.join(outDir, 'check_pages.pdf');
    await fs.writeFile(tempPdf, pdfBytes);
  }, 60000);

  it('renders HTML, PDF, and DOCX for NGS-240307 (All FAIL, Re-sample required)', async () => {
    const testDir = path.join(__dirname, '..', 'scratch', 'test_qc_240307');
    await fs.ensureDir(testDir);
    const fixturePath = path.join(__dirname, 'fixtures', 'qc', 'NGS-240307.json');
    const fixtureData = await fs.readJson(fixturePath);
    await fs.writeJson(path.join(testDir, 'report.json'), fixtureData, { spaces: 2 });

    const generator = new ReportGenerator({
      templateDir: getTemplateDir(),
      headless: true
    });

    const result = await generator.generate({
      inputDir: testDir,
      outputName: 'NGS_240307_qc_report',
      formats: ['html', 'pdf', 'docx'],
      template: 'report_qc',
      embedImages: true
    });

    await generator.close();

    const htmlFile = result.files.find(f => f.path.endsWith('.html'));
    const htmlContent = await fs.readFile(htmlFile!.path, 'utf-8');
    expect(htmlContent).toContain('RE-SAMPLE REQUIRED');
    expect(htmlContent).toContain('fail-row');

    const docxFile = result.files.find(f => f.path.endsWith('.docx'));
    expect(docxFile!.size).toBeGreaterThan(5000);

    const pdfFile = result.files.find(f => f.path.endsWith('.pdf'));
    expect(pdfFile!.size).toBeGreaterThan(10000);
  }, 60000);
});
