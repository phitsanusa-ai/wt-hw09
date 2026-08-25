import 'dotenv/config';
import express from 'express';

const app = express();

const host = process.env.HOST || '127.0.0.1';
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>Hello CT</h1>
    <a href="/about">About Me</a>
  `);
});

app.get('/about', (req, res) => {
  res.send(`
    <h1>About Me</h1>
    <h2>ชื่อ - นามสกุล ของคุณ</h2>
    <img src="https://picsum.photos/300" alt="avatar" />
    <br />
    <a href="/">Home</a>
  `);
});

app.use((req, res) => {
  res.status(404).send('<h1>404 Not Found</h1>');
});

app.listen(port, host, () => {
  console.log(`Server running at http://${host}:${port}/`);
});