import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import styles from './ThemeEditor.module.css';

export function ThemeEditor() {
  const { accentColor, setAccentColor, resetAccentColor } = useTheme();
  const [r, setR] = useState(accentColor[0]);
  const [g, setG] = useState(accentColor[1]);
  const [b, setB] = useState(accentColor[2]);
  const [message, setMessage] = useState('');

  function handleApply() {
    setAccentColor(
      Math.min(255, Math.max(0, r)),
      Math.min(255, Math.max(0, g)),
      Math.min(255, Math.max(0, b)),
    );
    setMessage('>> THEME APPLIED');
    setTimeout(() => setMessage(''), 3000);
  }

  function handleReset() {
    resetAccentColor();
    setR(107);
    setG(63);
    setB(160);
    setMessage('>> THEME RESET TO DEFAULT');
    setTimeout(() => setMessage(''), 3000);
  }

  const previewColor = `rgb(${r}, ${g}, ${b})`;

  return (
    <div className={styles.editor}>
      <div className={styles.editorTitle}>$ THEME CONFIG</div>

      <div className={styles.colorRow}>
        <div className={styles.preview} style={{ background: previewColor }} />
        <div className={styles.previewHex}>
          {`#${[r, g, b].map(v => Math.min(255, Math.max(0, v)).toString(16).padStart(2, '0')).join('')}`}
        </div>
      </div>

      <div className={styles.rgbRow}>
        <label className={styles.field}>
          <span className={styles.label}>&gt; R</span>
          <input
            className={styles.input}
            type="number"
            min={0}
            max={255}
            value={r}
            onChange={e => setR(Number(e.target.value))}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>&gt; G</span>
          <input
            className={styles.input}
            type="number"
            min={0}
            max={255}
            value={g}
            onChange={e => setG(Number(e.target.value))}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>&gt; B</span>
          <input
            className={styles.input}
            type="number"
            min={0}
            max={255}
            value={b}
            onChange={e => setB(Number(e.target.value))}
          />
        </label>
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.applyBtn} onClick={handleApply}>
          [ APPLY ]
        </button>
        <button type="button" className={styles.resetBtn} onClick={handleReset}>
          [ RESET ]
        </button>
      </div>

      {message && <div className={styles.message}>{message}</div>}
    </div>
  );
}
