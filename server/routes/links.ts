import { Router, type Request, type Response } from 'express';
import { readJSON, writeJSON } from '../utils.js';

interface NavLink {
  id: string;
  title: string;
  url: string;
  description: string;
  category: string;
  emoji: string;
  createdAt: number;
  order: number;
  visibility: 'public' | 'private';
}

interface LinksState {
  links: NavLink[];
  version: number;
}

const DEFAULT_LINKS: NavLink[] = [
  { id: 'default-01', title: 'GitHub', url: 'https://github.com', description: 'Where the world builds software', category: 'dev', emoji: '🐙', createdAt: Date.now(), order: 0, visibility: 'public' },
  { id: 'default-02', title: 'Twitter / X', url: 'https://x.com', description: 'Real-time social pulse', category: 'social', emoji: '🐦', createdAt: Date.now(), order: 1, visibility: 'public' },
  { id: 'default-03', title: 'YouTube', url: 'https://youtube.com', description: 'Video streaming platform', category: 'media', emoji: '📺', createdAt: Date.now(), order: 2, visibility: 'public' },
  { id: 'default-04', title: 'Pixiv', url: 'https://pixiv.net', description: 'Illustration community for artists', category: 'art', emoji: '🎨', createdAt: Date.now(), order: 3, visibility: 'public' },
  { id: 'default-05', title: 'Figma', url: 'https://figma.com', description: 'Collaborative design tool', category: 'tools', emoji: '✏️', createdAt: Date.now(), order: 4, visibility: 'public' },
  { id: 'default-06', title: 'Steam', url: 'https://store.steampowered.com', description: 'PC gaming platform', category: 'games', emoji: '🎮', createdAt: Date.now(), order: 5, visibility: 'public' },
  { id: 'default-07', title: 'Bilibili', url: 'https://bilibili.com', description: 'ACG video & community', category: 'media', emoji: '📡', createdAt: Date.now(), order: 6, visibility: 'public' },
  { id: 'default-08', title: 'VS Code', url: 'https://code.visualstudio.com', description: 'Code editor redefined', category: 'dev', emoji: '💎', createdAt: Date.now(), order: 7, visibility: 'public' },
  { id: 'default-09', title: 'Notion', url: 'https://notion.so', description: 'All-in-one workspace', category: 'tools', emoji: '📋', createdAt: Date.now(), order: 8, visibility: 'public' },
  { id: 'default-10', title: 'ArtStation', url: 'https://artstation.com', description: 'Showcase for digital art', category: 'art', emoji: '🖼️', createdAt: Date.now(), order: 9, visibility: 'private' },
  { id: 'default-11', title: 'Discord', url: 'https://discord.com', description: 'Voice & text community', category: 'social', emoji: '💬', createdAt: Date.now(), order: 10, visibility: 'public' },
  { id: 'default-12', title: 'Spotify', url: 'https://spotify.com', description: 'Music streaming service', category: 'media', emoji: '🎵', createdAt: Date.now(), order: 11, visibility: 'private' },
];

function getState(): LinksState {
  return readJSON<LinksState>('links.json', { links: DEFAULT_LINKS, version: 1 });
}

function saveState(state: LinksState): void {
  writeJSON('links.json', state);
}

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  const state = getState();
  res.json(state.links);
});

router.post('/', (req: Request, res: Response) => {
  const state = getState();
  const { title, url, description, category, emoji, visibility } = req.body;
  const newLink: NavLink = {
    id: crypto.randomUUID(),
    title,
    url,
    description: description || '',
    category: category || 'other',
    emoji: emoji || '🔗',
    createdAt: Date.now(),
    order: state.links.length,
    visibility: visibility || 'public',
  };
  state.links.push(newLink);
  saveState(state);
  res.status(201).json(newLink);
});

router.put('/:id', (req: Request, res: Response) => {
  const state = getState();
  const idx = state.links.findIndex(l => l.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Link not found' });
    return;
  }
  state.links[idx] = { ...state.links[idx], ...req.body, id: state.links[idx].id };
  saveState(state);
  res.json(state.links[idx]);
});

router.delete('/:id', (req: Request, res: Response) => {
  const state = getState();
  const idx = state.links.findIndex(l => l.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Link not found' });
    return;
  }
  state.links.splice(idx, 1);
  saveState(state);
  res.status(204).end();
});

router.post('/reset', (_req: Request, res: Response) => {
  const state: LinksState = { links: [...DEFAULT_LINKS], version: 1 };
  saveState(state);
  res.json(state.links);
});

export default router;
