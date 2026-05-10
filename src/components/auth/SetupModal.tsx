import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlitchText } from '../effects/GlitchText';
import styles from './SetupModal.module.css';

interface SetupModalProps {
  open: boolean;
  onSetup: (password: string) => Promise<void>;
  onClose: () => void;
}

export function SetupModal({ open, onSetup, onClose }: SetupModalProps) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!password || password.length < 4) {
      setError('PASSWORD TOO SHORT — MIN 4 CHARACTERS');
      return;
    }
    if (password !== confirm) {
      setError('MISMATCH — PASSWORDS DO NOT MATCH');
      return;
    }
    setLoading(true);
    setError('');
    await onSetup(password);
    setLoading(false);
    setPassword('');
    setConfirm('');
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.header}>
              <GlitchText trigger="periodic" interval={8000} intensity="subtle">
                <span className={styles.title}>INITIAL SETUP</span>
              </GlitchText>
              <span className={styles.subtitle}>// CONFIGURE ADMIN PASSWORD</span>
              <p className={styles.desc}>
                &gt; First-time access detected. Set a password to protect your navigation console.
              </p>
            </div>

            <div className={styles.decoLine} />

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <span className={styles.label}>&gt; NEW_PASSWORD</span>
                <div className={styles.inputWrapper}>
                  <span className={styles.inputPrefix}>$</span>
                  <input
                    type="password"
                    className={styles.input}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoFocus
                    disabled={loading}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <span className={styles.label}>&gt; CONFIRM_PASSWORD</span>
                <div className={styles.inputWrapper}>
                  <span className={styles.inputPrefix}>$</span>
                  <input
                    type="password"
                    className={styles.input}
                    value={confirm}
                    onChange={e => setConfirm(e.target.value)}
                    placeholder="••••••••"
                    disabled={loading}
                  />
                </div>
              </div>

              {error && (
                <motion.div
                  className={styles.error}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <span className={styles.errorIcon}>✖</span>
                  {error}
                </motion.div>
              )}

              <div className={styles.actions}>
                <button type="submit" className={styles.setupBtn} disabled={loading}>
                  {loading ? '[ ENCRYPTING... ]' : '[ SET PASSWORD ]'}
                </button>
                <button type="button" className={styles.cancelBtn} onClick={onClose}>
                  [ SKIP ]
                </button>
              </div>
            </form>

            <div className={styles.footer}>
              <span>STORED_LOCALLY::SHA-256</span>
              <span>NO_BACKEND</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
