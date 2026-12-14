// Serves index.html on this computer only. Chrome remembers microphone permission for localhost, not for files.
const http = require('http'), fs = require('fs'), path = require('path');
const page = path.join(__dirname, 'index.html');

http.createServer((req, res) => {
  if (req.url !== '/') return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(fs.readFileSync(page));
})
  .on('error', e => {
    if (e.code === 'EADDRINUSE') process.exit(0); // already running
    throw e;
  })
  .listen(4817, '127.0.0.1', () => console.log('Translator running. Keep this window open while you use it.'));
