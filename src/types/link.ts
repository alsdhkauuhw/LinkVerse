export type LinkCategory =
  | 'social'
  | 'dev'
  | 'media'
  | 'tools'
  | 'games'
  | 'art'
  | 'other';

export type LinkVisibility = 'public' | 'private';

export interface NavLink {
  id: string;
  title: string;
  url: string;
  description: string;
  category: LinkCategory;
  emoji: string;
  createdAt: number;
  order: number;
  visibility: LinkVisibility;
}

export interface LinksState {
  links: NavLink[];
  version: number;
}

export const CATEGORY_LABELS: Record<LinkCategory, string> = {
  social: 'SOCIAL',
  dev: 'DEV',
  media: 'MEDIA',
  tools: 'TOOLS',
  games: 'GAMES',
  art: 'ART',
  other: 'OTHER',
};
