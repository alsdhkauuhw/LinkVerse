import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlitchText } from '../effects/GlitchText';
import styles from './LoginModal.module.css';

interface LoginModalProps {
  open: boolean;
  onLogin: (password: string) => Promise<boolean>;
  onClose: () => void;
  onSwitchToSetup?: () => void;
}

export function LoginModal({ open, onLogin, onClose }: LoginModalProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!password) return;
    setLoading(true);
    setError('');
    const ok = await onLogin(password);
    setLoading(false);
    if (ok) {
      setPassword('');
      onClose();
    } else {
      setError('ACCESS DENIED — INVALID CREDENTIALS');
      setPassword('');
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            onClick={e => e.stopPropagation()}
          >
            <div className={styles.header}>
              <GlitchText trigger="periodic" interval={6000} intensity="subtle">
                <span className={styles.title}>AUTHENTICATION</span>
              </GlitchText>
              <span className={styles.subtitle}>// SYSTEM ACCESS CONTROL</span>
            </div>

            <div className={styles.decoLine} />

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.prompt}>
                <span className={styles.promptChar}>&gt;</span>
                <span className={styles.promptLabel}>ENTER_PASSWORD</span>
              </div>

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
                <span className={styles.cursor}>▮</span>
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
                <button type="submit" className={styles.loginBtn} disabled={loading}>
                  {loading ? '[ VERIFYING... ]' : '[ LOGIN ]'}
                </button>
                <button type="button" className={styles.cancelBtn} onClick={onClose}>
                  [ CANCEL ]
                </button>
              </div>
            </form>

            <div className={styles.footer}>
              <span>LINKVERSE::AUTH_v2.0</span>
              <span>SHA-256</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
