import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';

const app = express();

const host = process.env.HOST || '127.0.0.1';
const port = process.env.PORT || 3002;

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Hello CT' });
});

app.get('/about', (req: Request, res: Response) => {
  res.json({
    name: 'ชื่อ - นามสกุล ของคุณ',
    bio: 'This is the About Me page',
    avatar: 'https://picsum.photos/300'
  });
});

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Not Found' });
});

app.listen(Number(port), host, () => {
  console.log(`Server running at http://${host}:${port}/`);
});