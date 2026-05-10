import { useLinks } from '../../hooks/useLinks';
import { useAuth } from '../../hooks/useAuth';
import { LinkCard } from './LinkCard';
import styles from './LinkGrid.module.css';

type CardVariant = 'large' | 'medium' | 'small' | 'wide' | 'tall';

const variantPattern: CardVariant[] = [
  'large', 'small', 'small',
  'wide', 'tall', 'medium',
  'medium', 'small', 'wide',
  'medium', 'medium', 'large',
];

function getVariant(index: number, total: number): CardVariant {
  const remaining = total - index;
  const base = variantPattern[index % variantPattern.length];
  if (remaining <= 4 && base === 'large') return 'wide';
  if (remaining <= 1 && (base === 'wide' || base === 'tall')) return 'medium';
  return base;
}

export function LinkGrid() {
  const { links } = useLinks();
  const { isAuthenticated } = useAuth();

  const visibleLinks = isAuthenticated
    ? links
    : links.filter(l => l.visibility === 'public');

  return (
    <div className={styles.gridWrapper}>
      {/* Section label — magazine chapter style */}
      <div className={styles.sectionHeader}>
        <div className={styles.sectionLeft}>
          <span className={styles.sectionNum}>§01</span>
          <div className={styles.sectionTitleBlock}>
            <span className={styles.sectionTitle}>NAVIGATION NODES</span>
            <span className={styles.sectionSubtitle}>ナビゲーション・ノード</span>
          </div>
        </div>
        <div className={styles.sectionLine} />
        <span className={styles.sectionCount}>{String(visibleLinks.length).padStart(2, '0')} ENTRIES</span>
        <span className={styles.sectionPage}>P.01</span>
      </div>

      {/* Bento grid */}
      <div className={styles.grid}>
        {visibleLinks.map((link, i) => (
          <LinkCard
            key={link.id}
            link={link}
            index={i}
            variant={getVariant(i, visibleLinks.length)}
          />
        ))}
      </div>

      {/* Bottom deco */}
      <div className={styles.bottomDeco}>
        <span className={styles.bottomLabel}>END_OF_TRANSMISSION</span>
        <div className={styles.bottomLine} />
        <span className={styles.bottomLabel}>ノード一覧・終了</span>
      </div>

      {/* Colophon — magazine footer */}
      <div className={styles.colophon}>
        <div className={styles.colophonLeft}>
          <span className={styles.colophonTitle}>LINKVERSE</span>
          <span className={styles.colophonSub}>リンクヴァース — デコンストラクト・ナビゲーション</span>
        </div>
        <div className={styles.colophonRight}>
          <span className={styles.colophonMeta}>VOL.02 — ISSUE 001</span>
          <span className={styles.colophonMeta}>2026 SPRING EDITION</span>
          <span className={styles.colophonMeta}>ALL RIGHTS RESERVED</span>
        </div>
      </div>
    </div>
  );
}
