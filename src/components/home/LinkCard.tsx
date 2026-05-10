import { motion } from 'framer-motion';
import type { NavLink } from '../../types/link';
import { useAuth } from '../../hooks/useAuth';
import { GlitchText } from '../effects/GlitchText';
import styles from './LinkCard.module.css';

interface LinkCardProps {
  link: NavLink;
  index: number;
  variant?: 'large' | 'medium' | 'small' | 'wide' | 'tall';
}

export function LinkCard({ link, index, variant = 'medium' }: LinkCardProps) {
  const { isAuthenticated } = useAuth();
  const num = String(index + 1).padStart(2, '0');
  const rotation = ((index * 7 + 3) % 7 - 3) * 0.5;

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.card} ${styles[variant]}`}
      style={{ '--card-rotation': `${rotation}deg` } as React.CSSProperties}
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        delay: (index % 4) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover="hover"
    >
      {/* Glitch displacement layer */}
      <motion.div
        className={styles.glitchDisplace}
        variants={{
          hover: {
            x: [0, -3, 4, -2, 0],
            transition: { duration: 0.3, ease: 'easeInOut' },
          },
        }}
      >
        {/* Number marker - oversized */}
        <span className={styles.number}>{num}</span>

        {/* Category tag */}
        <span className={styles.categoryTag}>{link.category.toUpperCase()}</span>

        {/* Industrial label */}
        <div className={styles.industrialLabel}>
          <span className={styles.labelDot} />
          <span>NODE_{num}</span>
        </div>

        {/* Private lock indicator */}
        {isAuthenticated && link.visibility === 'private' && (
          <span className={styles.lockBadge}>🔒</span>
        )}

        {/* Content */}
        <div className={styles.content}>
          <div className={styles.emoji}>{link.emoji}</div>
          <GlitchText trigger="hover" intensity="medium">
            <h3 className={styles.title}>{link.title}</h3>
          </GlitchText>
          <p className={styles.description}>{link.description}</p>
        </div>

        {/* Bottom info strip — editorial footer */}
        <div className={styles.footer}>
          <span className={styles.urlText}>
            {link.url.replace(/^https?:\/\//, '').split('/')[0]}
          </span>
          <span className={styles.footerPage}>P.{num}</span>
          <span className={styles.arrow}>→</span>
        </div>

        {/* Corner accents */}
        <div className={styles.cornerTL} />
        <div className={styles.cornerBR} />
      </motion.div>

      {/* Hover glow */}
      <div className={styles.hoverGlow} />

      {/* Scan line on hover */}
      <motion.div
        className={styles.scanLine}
        variants={{
          hover: {
            top: ['0%', '100%'],
            transition: { duration: 0.6, ease: 'linear' },
          },
        }}
      />
    </motion.a>
  );
}
