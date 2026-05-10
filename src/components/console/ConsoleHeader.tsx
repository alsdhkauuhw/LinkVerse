import { useState, useEffect } from 'react';
import styles from './ConsoleHeader.module.css';

export function ConsoleHeader({ linkCount }: { linkCount: number }) {
  const [time, setTime] = useState(formatTime());

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <span className={styles.title}>LINKVERSE</span>
        <span className={styles.separator}>//</span>
        <span className={styles.sub}>CONSOLE</span>
      </div>
      <div className={styles.right}>
        <span className={styles.stat}>ACTIVE NODES: {linkCount}</span>
        <span className={styles.separator}>|</span>
        <span className={styles.time}>{time}</span>
        <span className={styles.cursor}>▮</span>
      </div>
    </div>
  );
}

function formatTime(): string {
  const d = new Date();
  return [d.getHours(), d.getMinutes(), d.getSeconds()]
    .map(n => String(n).padStart(2, '0'))
    .join(':');
}
