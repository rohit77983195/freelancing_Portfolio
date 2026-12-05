import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for CORS, caching headers, and body parsing
app.use((_req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  next();
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve favicon.ico from favicon.png to avoid 404s
app.get('/favicon.ico', (_req, res) => {
  const fav = fs.existsSync(path.join(__dirname, 'favicon.png'))
    ? path.join(__dirname, 'favicon.png')
    : path.join(__dirname, 'assets/migrated/favicon.png');
  if (fs.existsSync(fav)) {
    res.setHeader('Content-Type', 'image/png');
    return res.sendFile(fav);
  }
  return res.status(204).end();
});

// SPA alias routes
const spaAliases = ['/home', '/work', '/my-story', '/about'];
for (const alias of spaAliases) {
  app.get(alias, (_req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
  });
}

// Serve static assets with index.html support for subdirectories
app.use(
  express.static(__dirname, {
    extensions: ['html'],
    index: 'index.html',
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.woff2')) {
        res.setHeader('Content-Type', 'font/woff2');
      } else if (filePath.endsWith('.mjs')) {
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      } else if (filePath.endsWith('.webp')) {
        res.setHeader('Content-Type', 'image/webp');
      } else if (filePath.endsWith('.mp4')) {
        res.setHeader('Content-Type', 'video/mp4');
      } else if (filePath.endsWith('.pdf')) {
        res.setHeader('Content-Type', 'application/pdf');
      }
    },
  })
);

// Contact form submission POST endpoint
app.post('*', (_req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.status(200).json({ ok: true, status: 'received' });
});

// Catch-all route: return 404 for missing asset files, index.html for page routes
app.get('*', (req, res) => {
  if (path.extname(req.path)) {
    return res.status(404).send('Not found');
  }
  return res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
