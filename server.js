/**
 * Moodim — Simple Native Node.js Static Server
 * Runs offline with zero external package dependencies.
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// Zero-dependency proxy helper for bypass routing
function proxyRequest(targetUrl, req, res) {
  const parsedUrl = new URL(targetUrl);
  
  const headers = { ...req.headers };
  headers['host'] = parsedUrl.host;
  
  // Remove connection headers to avoid transfer encoding/keep-alive mismatch issues
  delete headers['connection'];
  delete headers['content-length'];

  const options = {
    hostname: parsedUrl.hostname,
    port: 443,
    path: parsedUrl.pathname + parsedUrl.search,
    method: req.method,
    headers: headers,
    rejectUnauthorized: false
  };

  const proxy = https.request(options, (targetRes) => {
    res.writeHead(targetRes.statusCode, targetRes.headers);
    targetRes.pipe(res, { end: true });
  });

  proxy.on('error', (err) => {
    console.error(`Local proxy error for ${targetUrl}:`, err.message);
    res.writeHead(502, { 'Content-Type': 'text/plain' });
    res.end(`502 Proxy Error: ${err.message}`);
  });

  req.pipe(proxy, { end: true });
}

const server = http.createServer((req, res) => {
  // Intercept TMDb API proxy requests
  if (req.url.startsWith('/api-tmdb/')) {
    const targetPath = req.url.substring(10);
    const targetUrl = `https://api.themoviedb.org/${targetPath}`;
    proxyRequest(targetUrl, req, res);
    return;
  }

  // Intercept TMDb Image proxy requests
  if (req.url.startsWith('/image-tmdb/')) {
    const targetPath = req.url.substring(12);
    const targetUrl = `https://image.tmdb.org/t/p/${targetPath}`;
    proxyRequest(targetUrl, req, res);
    return;
  }

  // Decode URL (to handle spaces in filenames like "night logo.png.png")
  let decodedUrl = '';
  try {
    decodedUrl = decodeURIComponent(req.url);
  } catch (e) {
    decodedUrl = req.url;
  }

  // Set index.html as fallback
  let relativePath = decodedUrl === '/' ? 'index.html' : decodedUrl;
  let filePath = path.join(__dirname, relativePath);

  // Prevent directory traversal attacks
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 File Not Found');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end(`500 Server Error: ${err.code}`);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`  Moodim cinematic server is active.`);
  console.log(`  Access your platform at: http://localhost:${PORT}/`);
  console.log(`==================================================\n`);
});
