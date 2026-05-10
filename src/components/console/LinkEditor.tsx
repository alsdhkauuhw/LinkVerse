import { useState, useEffect } from 'react';
import type { NavLink, LinkCategory, LinkVisibility } from '../../types/link';
import styles from './LinkEditor.module.css';

const categories: LinkCategory[] = ['social', 'dev', 'media', 'tools', 'games', 'art', 'other'];

interface LinkEditorProps {
  editingLink: NavLink | null;
  onSubmit: (data: { title: string; url: string; description: string; category: LinkCategory; emoji: string; visibility: LinkVisibility }) => void;
  onUpdate: (id: string, data: Partial<NavLink>) => void;
  onCancel: () => void;
}

export function LinkEditor({ editingLink, onSubmit, onUpdate, onCancel }: LinkEditorProps) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<LinkCategory>('other');
  const [emoji, setEmoji] = useState('🔗');
  const [visibility, setVisibility] = useState<LinkVisibility>('public');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (editingLink) {
      setTitle(editingLink.title);
      setUrl(editingLink.url);
      setDescription(editingLink.description);
      setCategory(editingLink.category);
      setEmoji(editingLink.emoji);
      setVisibility(editingLink.visibility);
    } else {
      resetForm();
    }
  }, [editingLink]);

  function resetForm() {
    setTitle('');
    setUrl('');
    setDescription('');
    setCategory('other');
    setEmoji('🔗');
    setVisibility('public');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    if (editingLink) {
      onUpdate(editingLink.id, { title, url, description, category, emoji, visibility });
      setMessage('>> NODE UPDATED');
    } else {
      onSubmit({ title, url, description, category, emoji, visibility });
      setMessage('>> NODE COMMITTED');
      resetForm();
    }

    setTimeout(() => setMessage(''), 3000);
  }

  return (
    <form className={styles.editor} onSubmit={handleSubmit}>
      <div className={styles.editorTitle}>
        {editingLink ? '$ EDIT NODE' : '$ NEW NODE'}
      </div>

      <label className={styles.field}>
        <span className={styles.label}>&gt; TITLE</span>
        <input
          className={styles.input}
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Node title..."
          required
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>&gt; URL</span>
        <input
          className={styles.input}
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="https://..."
          type="url"
          required
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>&gt; DESC</span>
        <input
          className={styles.input}
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Brief description..."
        />
      </label>

      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>&gt; CATEGORY</span>
          <select
            className={styles.select}
            value={category}
            onChange={e => setCategory(e.target.value as LinkCategory)}
          >
            {categories.map(c => (
              <option key={c} value={c}>{c.toUpperCase()}</option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span className={styles.label}>&gt; ICON</span>
          <input
            className={`${styles.input} ${styles.emojiInput}`}
            value={emoji}
            onChange={e => setEmoji(e.target.value)}
            maxLength={4}
          />
        </label>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>&gt; VISIBILITY</span>
        <select
          className={styles.select}
          value={visibility}
          onChange={e => setVisibility(e.target.value as LinkVisibility)}
        >
          <option value="public">PUBLIC</option>
          <option value="private">PRIVATE</option>
        </select>
      </label>

      <div className={styles.actions}>
        <button type="submit" className={styles.commitBtn}>
          [ COMMIT ]
        </button>
        {editingLink && (
          <button type="button" className={styles.cancelBtn} onClick={() => { onCancel(); resetForm(); }}>
            [ CANCEL ]
          </button>
        )}
      </div>

      {message && (
        <div className={styles.message}>{message}</div>
      )}
    </form>
  );
}
