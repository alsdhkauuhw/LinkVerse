import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useLinks } from '../hooks/useLinks';
import { ConsoleHeader } from '../components/console/ConsoleHeader';
import { LinkTable } from '../components/console/LinkTable';
import { LinkEditor } from '../components/console/LinkEditor';
import { ThemeEditor } from '../components/console/ThemeEditor';
import { Modal } from '../components/ui/Modal';
import type { NavLink } from '../types/link';
import styles from './ConsolePage.module.css';

export function ConsolePage() {
  const { isAuthenticated } = useAuth();
  const { links, addLink, updateLink, removeLink, resetToDefaults } = useLinks();
  const [editingLink, setEditingLink] = useState<NavLink | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showReset, setShowReset] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleDelete = () => {
    if (deleteId) {
      removeLink(deleteId);
      setDeleteId(null);
    }
  };

  const handleReset = () => {
    resetToDefaults();
    setShowReset(false);
    setEditingLink(null);
  };

  return (
    <div className={styles.console}>
      <ConsoleHeader linkCount={links.length} />

      <div className={styles.toolbar}>
        <span className={styles.toolbarLabel}>$ system.links.list()</span>
        <button
          className={styles.resetBtn}
          onClick={() => setShowReset(true)}
        >
          [ FACTORY RESET ]
        </button>
      </div>

      <div className={styles.body}>
        <div className={styles.tableSection}>
          <LinkTable
            links={links}
            onEdit={setEditingLink}
            onDelete={setDeleteId}
          />
        </div>

        <div className={styles.editorSection}>
          <LinkEditor
            editingLink={editingLink}
            onSubmit={addLink}
            onUpdate={updateLink}
            onCancel={() => setEditingLink(null)}
          />
          <ThemeEditor />
        </div>
      </div>

      <Modal
        open={deleteId !== null}
        title="// CONFIRM REMOVAL"
        message={`Remove node "${links.find(l => l.id === deleteId)?.title || ''}" from navigation? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />

      <Modal
        open={showReset}
        title="// FACTORY RESET"
        message="Restore all navigation nodes to default state? All custom nodes will be permanently removed."
        onConfirm={handleReset}
        onCancel={() => setShowReset(false)}
      />
    </div>
  );
}
