import { useState, useEffect, type ReactNode } from 'react';
import styles from './GlitchText.module.css';

interface GlitchTextProps {
  children: ReactNode;
  trigger?: 'hover' | 'periodic' | 'always';
  interval?: number;
  intensity?: 'subtle' | 'medium' | 'heavy';
  className?: string;
}

export function GlitchText({
  children,
  trigger = 'hover',
  interval = 4000,
  intensity = 'medium',
  className = '',
}: GlitchTextProps) {
  const [active, setActive] = useState(trigger === 'always');

  useEffect(() => {
    if (trigger !== 'periodic') return;
    const tick = () => {
      setActive(true);
      setTimeout(() => setActive(false), 200 + Math.random() * 300);
    };
    const id = setInterval(tick, interval + Math.random() * 3000);
    setTimeout(tick, 800 + Math.random() * 1500);
    return () => clearInterval(id);
  }, [trigger, interval]);

  const wrapperClass = [
    styles.glitchWrapper,
    trigger === 'hover' ? styles.hoverTrigger : '',
    active ? styles.active : '',
    styles[intensity],
    className,
  ].filter(Boolean).join(' ');

  return (
    <span className={wrapperClass} data-text={typeof children === 'string' ? children : undefined}>
      <span className={styles.glitchBase}>{children}</span>
      <span className={`${styles.glitchLayer} ${styles.layerR}`} aria-hidden="true">{children}</span>
      <span className={`${styles.glitchLayer} ${styles.layerB}`} aria-hidden="true">{children}</span>
      <span className={`${styles.glitchLayer} ${styles.layerV}`} aria-hidden="true">{children}</span>
    </span>
  );
}
