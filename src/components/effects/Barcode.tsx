import { useMemo } from 'react';
import { seededRandom } from '../../utils/random';
import styles from './Barcode.module.css';

interface BarcodeProps {
  seed?: number;
  label?: string;
  className?: string;
}

export function Barcode({ seed = 42, label, className = '' }: BarcodeProps) {
  const bars = useMemo(() => {
    const result: { width: number; gap: number }[] = [];
    for (let i = 0; i < 40; i++) {
      const r = seededRandom(seed + i);
      result.push({
        width: r < 0.3 ? 1 : r < 0.7 ? 2 : 3,
        gap: r < 0.5 ? 1 : 2,
      });
    }
    return result;
  }, [seed]);

  const serialNum = label || `LV-${String(seed).padStart(4, '0')}-${Math.floor(seededRandom(seed) * 9999).toString().padStart(4, '0')}`;

  return (
    <div className={`${styles.barcodeWrapper} ${className}`}>
      <svg className={styles.barcodeSvg} viewBox="0 0 200 40" preserveAspectRatio="none">
        {bars.reduce<{ elements: React.ReactNode[]; x: number }>((acc, bar, i) => {
          acc.elements.push(
            <rect
              key={i}
              x={acc.x}
              y={0}
              width={bar.width}
              height={40}
              fill="currentColor"
            />
          );
          acc.x += bar.width + bar.gap;
          return acc;
        }, { elements: [], x: 0 }).elements}
      </svg>
      <span className={styles.serial}>{serialNum}</span>
    </div>
  );
}
