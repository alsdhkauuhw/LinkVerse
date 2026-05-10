import { Router, type Request, type Response } from 'express';
import { readJSON, writeJSON } from '../utils.js';

interface ThemeConfig {
  accentR: number;
  accentG: number;
  accentB: number;
}

const DEFAULT_THEME: ThemeConfig = { accentR: 107, accentG: 63, accentB: 160 };

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  const theme = readJSON<ThemeConfig>('theme.json', DEFAULT_THEME);
  res.json(theme);
});

router.put('/', (req: Request, res: Response) => {
  const { accentR, accentG, accentB } = req.body;
  if (typeof accentR !== 'number' || typeof accentG !== 'number' || typeof accentB !== 'number') {
    res.status(400).json({ error: 'accentR, accentG, accentB are required numbers' });
    return;
  }
  const theme: ThemeConfig = {
    accentR: Math.round(Math.min(255, Math.max(0, accentR))),
    accentG: Math.round(Math.min(255, Math.max(0, accentG))),
    accentB: Math.round(Math.min(255, Math.max(0, accentB))),
  };
  writeJSON('theme.json', theme);
  res.json(theme);
});

router.delete('/', (_req: Request, res: Response) => {
  writeJSON('theme.json', DEFAULT_THEME);
  res.json(DEFAULT_THEME);
});

export default router;
