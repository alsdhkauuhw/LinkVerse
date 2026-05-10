import { Router, type Request, type Response } from 'express';
import { readJSON, writeJSON } from '../utils.js';

interface AuthState {
  passwordHash: string | null;
  isSetup: boolean;
}

interface Session {
  token: string;
  createdAt: number;
}

const sessions: Map<string, Session> = new Map();

function getAuth(): AuthState {
  return readJSON<AuthState>('auth.json', { passwordHash: null, isSetup: false });
}

function saveAuth(state: AuthState): void {
  writeJSON('auth.json', state);
}

function generateToken(): string {
  return crypto.randomUUID() + '-' + Date.now().toString(36);
}

const router = Router();

router.get('/status', (req: Request, res: Response) => {
  const auth = getAuth();
  const token = req.headers.authorization?.replace('Bearer ', '');
  const isAuthenticated = token ? sessions.has(token) : false;
  res.json({
    isSetup: auth.isSetup,
    isAuthenticated,
  });
});

router.post('/setup', (req: Request, res: Response) => {
  const auth = getAuth();
  if (auth.isSetup) {
    res.status(400).json({ error: 'Already setup' });
    return;
  }
  const { passwordHash } = req.body;
  if (!passwordHash) {
    res.status(400).json({ error: 'Missing passwordHash' });
    return;
  }
  const next: AuthState = { passwordHash, isSetup: true };
  saveAuth(next);
  const token = generateToken();
  sessions.set(token, { token, createdAt: Date.now() });
  res.json({ token });
});

router.post('/login', (req: Request, res: Response) => {
  const auth = getAuth();
  const { passwordHash } = req.body;
  if (passwordHash === auth.passwordHash) {
    const token = generateToken();
    sessions.set(token, { token, createdAt: Date.now() });
    res.json({ token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

router.post('/logout', (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (token) sessions.delete(token);
  res.json({ ok: true });
});

router.post('/change-password', (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token || !sessions.has(token)) {
    res.status(401).json({ error: 'Not authenticated' });
    return;
  }
  const auth = getAuth();
  const { oldHash, newHash } = req.body;
  if (oldHash !== auth.passwordHash) {
    res.status(400).json({ error: 'Old password mismatch' });
    return;
  }
  saveAuth({ passwordHash: newHash, isSetup: true });
  res.json({ ok: true });
});

export default router;
