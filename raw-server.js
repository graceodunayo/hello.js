//raw-server.js (No NPM needed!)
const http = require('http'); // Built-in module, no need to install

const server = http.createServer((req, res) => {
  // req: incoming request (method, url, headers)
  // res: outgoing response (write, end)
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' }); // Set status and headers
    res.end('My Week 2 API!'); // Send response body and end response
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});