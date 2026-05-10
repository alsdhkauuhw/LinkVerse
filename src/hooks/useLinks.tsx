import { useState, useCallback, useEffect, createContext, useContext, type ReactNode } from 'react';
import type { NavLink, LinkCategory, LinkVisibility } from '../types/link';
import { fetchLinks, createLink, updateLinkAPI, deleteLinkAPI, resetLinksAPI } from '../utils/storage';

interface LinksContextValue {
  links: NavLink[];
  loading: boolean;
  addLink: (link: { title: string; url: string; description: string; category: LinkCategory; emoji: string; visibility: LinkVisibility }) => void;
  updateLink: (id: string, updates: Partial<NavLink>) => void;
  removeLink: (id: string) => void;
  resetToDefaults: () => void;
}

const LinksContext = createContext<LinksContextValue | null>(null);

export function LinksProvider({ children }: { children: ReactNode }) {
  const [links, setLinks] = useState<NavLink[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLinks()
      .then(setLinks)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const addLink = useCallback((input: { title: string; url: string; description: string; category: LinkCategory; emoji: string; visibility: LinkVisibility }) => {
    createLink(input)
      .then(newLink => setLinks(prev => [...prev, newLink]))
      .catch(console.error);
  }, []);

  const updateLink = useCallback((id: string, updates: Partial<NavLink>) => {
    setLinks(prev => prev.map(l => (l.id === id ? { ...l, ...updates } : l)));
    updateLinkAPI(id, updates).catch(console.error);
  }, []);

  const removeLink = useCallback((id: string) => {
    setLinks(prev => prev.filter(l => l.id !== id));
    deleteLinkAPI(id).catch(console.error);
  }, []);

  const resetToDefaults = useCallback(() => {
    resetLinksAPI()
      .then(setLinks)
      .catch(console.error);
  }, []);

  return (
    <LinksContext.Provider value={{ links, loading, addLink, updateLink, removeLink, resetToDefaults }}>
      {children}
    </LinksContext.Provider>
  );
}

export function useLinks(): LinksContextValue {
  const ctx = useContext(LinksContext);
  if (!ctx) throw new Error('useLinks must be used within LinksProvider');
  return ctx;
}
