
const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '5mb' }));

// --- Simple API routes ---
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'heartbox-mvp' });
});

// TODO: Replace with real storage later
app.post('/api/upload', (req, res) => {
  // For MVP stub: accept payload but don't store
  const { type = 'audio', filename = 'file', size = 0 } = req.body || {};
  res.json({ ok: true, message: 'Upload stub accepted (not stored).', type, filename, size });
});

// --- Serve the built frontend ---
const clientDist = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(clientDist));

// Fallback to index.html for SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[HeartBox] Server running on http://localhost:${PORT}`);
});
