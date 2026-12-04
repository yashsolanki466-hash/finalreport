import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(express.json({ limit: '50mb' }));

  app.post('/api/scan-project', (req, res) => {
    // Mock scan response
    res.json({
      success: true,
      wetLabData: {
        project_id: req.body.projectPath?.split(/[\\/]/).pop() || 'NGS-DEMO',
        submitted_to: 'Dr. Jane Smith',
        institution: 'Genomics Research Center',
      },
      metadata: {},
      imageFiles: ['mock-gel.jpg', 'mock-tape.jpg'],
      excelFiles: ['qubit.xlsx', 'lanes.xlsx']
    });
  });

  app.post('/api/upload-project', (req, res) => {
    res.json({
      success: true,
      projectPath: '/demo/path',
      scanResult: {
        wetLabData: {
          project_id: 'UPLOAD-DEMO',
        },
        metadata: {},
        imageFiles: [],
        excelFiles: []
      }
    });
  });

  app.post('/api/generate-report', (req, res) => {
    res.json({
      success: true,
      files: [
        { path: 'report.pdf', size: 1024, downloadUrl: '#' },
        { path: 'report.docx', size: 2048, downloadUrl: '#' }
      ]
    });
  });

  app.post('/api/parse-qubit', (req, res) => {
    res.json({
      success: true,
      qubitData: [
        { sample_id: 'S1', conc: '10', vol: '20', yield: '200', remarks: 'Pass' },
        { sample_id: 'S2', conc: '15', vol: '20', yield: '300', remarks: 'Pass' }
      ]
    });
  });
  
  app.post('/api/parse-lane-map', (req, res) => {
    res.json({
      success: true,
      lanes: [
        { lane: '1', sample: 'S1' },
        { lane: '2', sample: 'S2' }
      ]
    });
  });

  app.get('/api/list-dirs', (req, res) => {
    res.json({
      success: true,
      currentPath: req.query.path || '/',
      dirs: ['Sample_Data', 'Raw_Images', 'Reports'],
      parentPath: '/'
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
