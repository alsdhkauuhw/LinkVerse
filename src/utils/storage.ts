import type { NavLink, LinkCategory, LinkVisibility } from '../types/link';

const API_BASE = '/api';

export async function fetchLinks(): Promise<NavLink[]> {
  const res = await fetch(`${API_BASE}/links`);
  if (!res.ok) throw new Error('Failed to fetch links');
  return res.json();
}

export async function createLink(data: {
  title: string;
  url: string;
  description: string;
  category: LinkCategory;
  emoji: string;
  visibility: LinkVisibility;
}): Promise<NavLink> {
  const res = await fetch(`${API_BASE}/links`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create link');
  return res.json();
}

export async function updateLinkAPI(id: string, updates: Partial<NavLink>): Promise<NavLink> {
  const res = await fetch(`${API_BASE}/links/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error('Failed to update link');
  return res.json();
}

export async function deleteLinkAPI(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/links/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete link');
}

export async function resetLinksAPI(): Promise<NavLink[]> {
  const res = await fetch(`${API_BASE}/links/reset`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to reset links');
  return res.json();
}
