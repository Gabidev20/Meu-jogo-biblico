// Meu Jogo Bíblico — servidor estático mínimo (sem dependências)
// Escuta em 0.0.0.0 para permitir acesso pelo celular/tablet na mesma Wi-Fi.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 4323;
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  try {
    let urlPath = decodeURIComponent(req.url.split('?')[0]);
    if (urlPath === '/') urlPath = '/index.html';

    // Impede path traversal.
    const safePath = path.normalize(path.join(ROOT, urlPath));
    if (!safePath.startsWith(ROOT)) {
      res.writeHead(403);
      return res.end('403 - Acesso negado');
    }

    fs.readFile(safePath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end('<h1>404</h1><p>Página não encontrada.</p>');
      }
      const ext = path.extname(safePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      res.end(data);
    });
  } catch (e) {
    res.writeHead(500);
    res.end('500 - Erro interno');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Meu Jogo Bíblico rodando em http://localhost:${PORT}`);
  console.log(`Na mesma Wi-Fi, acesse pelo celular usando o IP da máquina: http://<SEU-IP>:${PORT}`);
});
