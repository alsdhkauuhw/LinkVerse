import express from 'express';
import cors from 'cors';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import linksRouter from './routes/links.js';
import authRouter from './routes/auth.js';
import themeRouter from './routes/theme.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/links', linksRouter);
app.use('/api/auth', authRouter);
app.use('/api/theme', themeRouter);

app.use(express.static(join(__dirname, '../dist')));

app.get('{*path}', (_req, res) => {
  res.sendFile(join(__dirname, '../dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[server] running on http://localhost:${PORT}`);
});
