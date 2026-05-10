import express from 'express';
import cors from 'cors';
import linksRouter from './routes/links.js';
import authRouter from './routes/auth.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/links', linksRouter);
app.use('/api/auth', authRouter);

app.listen(PORT, () => {
  console.log(`[server] running on http://localhost:${PORT}`);
});
