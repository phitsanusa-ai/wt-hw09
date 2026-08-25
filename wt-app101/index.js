import { createServer } from 'http';

const host = process.env.HOST || '127.0.0.1';
const port = process.env.PORT || 3000;

const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  switch (req.url) {
    case '/':
      res.writeHead(200);
      res.end('<h1>Hello CT</h1>');
      break;

    case '/about':
      res.writeHead(200);
      res.end(`
        <h1>About Me</h1>
        <h2>ชื่อ - นามสกุล ของคุณ</h2>
        <img src="https://i.pravatar.cc/300" alt="avatar" />
      `);
      break;

    default:
      res.writeHead(404);
      res.end('<h1>404 Not Found</h1>');
  }
});

server.listen(port, host, () => {
  console.log(`Server running at http://${host}:${port}/`);
});