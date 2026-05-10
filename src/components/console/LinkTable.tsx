import { motion, AnimatePresence } from 'framer-motion';
import type { NavLink } from '../../types/link';
import styles from './LinkTable.module.css';

interface LinkTableProps {
  links: NavLink[];
  onEdit: (link: NavLink) => void;
  onDelete: (id: string) => void;
}

export function LinkTable({ links, onEdit, onDelete }: LinkTableProps) {
  return (
    <div className={styles.tableWrapper}>
      <div className={styles.tableHeader}>
        <span className={styles.colIdx}>#</span>
        <span className={styles.colEmoji}></span>
        <span className={styles.colTitle}>TITLE</span>
        <span className={styles.colUrl}>URL</span>
        <span className={styles.colCat}>CAT</span>
        <span className={styles.colVis}>VIS</span>
        <span className={styles.colActions}>ACTIONS</span>
      </div>
      <AnimatePresence>
        {links.map((link, i) => (
          <motion.div
            key={link.id}
            className={styles.row}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
          >
            <span className={styles.colIdx}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className={styles.colEmoji}>{link.emoji}</span>
            <span className={styles.colTitle}>{link.title}</span>
            <span className={styles.colUrl} title={link.url}>
              {link.url.replace(/^https?:\/\//, '').substring(0, 28)}
            </span>
            <span className={styles.colCat}>{link.category}</span>
            <span className={styles.colVis}>
              {link.visibility === 'private' ? '🔒' : '🔓'}
            </span>
            <span className={styles.colActions}>
              <button
                className={styles.actionBtn}
                onClick={() => onEdit(link)}
                title="Edit"
              >
                [EDIT]
              </button>
              <button
                className={`${styles.actionBtn} ${styles.deleteBtn}`}
                onClick={() => onDelete(link.id)}
                title="Delete"
              >
                [DEL]
              </button>
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
      {links.length === 0 && (
        <div className={styles.empty}>
          <span className={styles.emptyText}>&gt; NO NODES FOUND. ADD ONE BELOW.</span>
        </div>
      )}
    </div>
  );
}
