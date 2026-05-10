import { motion } from 'framer-motion';
import { GlitchText } from '../effects/GlitchText';
import { Barcode } from '../effects/Barcode';
import styles from './HeroFragment.module.css';

export function HeroFragment() {
  return (
    <motion.div
      className={styles.hero}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
      }}
    >
      {/* Magazine issue badge */}
      <motion.div
        className={styles.issueBadge}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <span className={styles.issueVol}>VOL.</span>
        <span className={styles.issueNum}>02</span>
        <span className={styles.issueSeason}>2026 — SPRING</span>
      </motion.div>

      {/* Massive background numbers */}
      <motion.span
        className={styles.bgNumber}
        style={{ top: '-5%', right: '-2%' }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.04, scale: 1 }}
        transition={{ delay: 0.1, duration: 1.5 }}
      >
        01
      </motion.span>
      <motion.span
        className={`${styles.bgNumber} ${styles.bgNumberAlt}`}
        style={{ bottom: '5%', left: '-5%' }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.03, scale: 1 }}
        transition={{ delay: 0.3, duration: 1.5 }}
      >
        零
      </motion.span>

      {/* Top editorial strip */}
      <motion.div
        className={styles.topStrip}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1, duration: 0.8 }}
      >
        <span className={styles.stripLabel}>NAVIGATION PROTOCOL</span>
        <span className={styles.stripDot}>◆</span>
        <span className={styles.stripLabel}>SYSTEM v2.0</span>
        <span className={styles.stripDot}>◆</span>
        <span className={styles.stripLabel}>断裂・錯位・再構成</span>
      </motion.div>

      {/* Main title block - deconstructed */}
      <div className={styles.titleBlock}>
        <motion.div className={styles.titleLine1}>
          {'LINK'.split('').map((letter, i) => (
            <motion.span
              key={i}
              className={styles.titleChar}
              variants={{
                hidden: { y: 80, opacity: 0, rotateZ: -8 + Math.random() * 16 },
                visible: { y: 0, opacity: 1, rotateZ: i === 1 ? -2 : i === 3 ? 1.5 : 0 },
              }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontStyle: i === 2 ? 'italic' : 'normal' }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>

        <motion.div className={styles.titleLine2}>
          {'VERSE'.split('').map((letter, i) => (
            <motion.span
              key={i}
              className={styles.titleChar2}
              variants={{
                hidden: { y: -80, opacity: 0, rotateZ: 5 - Math.random() * 10 },
                visible: { y: 0, opacity: 1, rotateZ: i === 0 ? 2 : i === 4 ? -1 : 0 },
              }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>

        {/* Overlay accent text */}
        <motion.span
          className={styles.accentJP}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 0.6, x: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          解構導航
        </motion.span>

        <motion.span
          className={styles.accentEN}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          DECONSTRUCT
        </motion.span>
      </div>

      {/* Subtitle with glitch */}
      <motion.div
        className={styles.subtitleBlock}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
      >
        <div className={styles.subtitleLine} />
        <GlitchText trigger="periodic" interval={5000} intensity="medium" className={styles.subtitle}>
          断裂、錯位、重組、非線性、視覺張力
        </GlitchText>
        <div className={styles.subtitleLine} />
      </motion.div>

      {/* Feature list — magazine table of contents style */}
      <motion.div
        className={styles.tocStrip}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.6 }}
      >
        <div className={styles.tocItem}>
          <span className={styles.tocNum}>01</span>
          <span className={styles.tocText}>ナビゲーション</span>
        </div>
        <span className={styles.tocDivider} />
        <div className={styles.tocItem}>
          <span className={styles.tocNum}>02</span>
          <span className={styles.tocText}>デコンストラクト</span>
        </div>
        <span className={styles.tocDivider} />
        <div className={styles.tocItem}>
          <span className={styles.tocNum}>03</span>
          <span className={styles.tocText}>ヴィジュアル</span>
        </div>
      </motion.div>

      {/* Decorative elements */}
      <motion.div
        className={styles.decoStrip}
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 1.1, duration: 0.8, ease: 'easeOut' }}
      />

      <motion.div
        className={styles.infoBar}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.3, duration: 0.5 }}
      >
        <span>FRAGMENT_001</span>
        <span>///PORTAL::ACTIVE</span>
        <span>非線形ナビゲーション</span>
        <Barcode seed={2026} />
        <span>SYS.LINK.INIT</span>
      </motion.div>

      {/* Translucent panel accent */}
      <motion.div
        className={styles.glassPanel}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <span className={styles.glassPanelNum}>02</span>
        <span className={styles.glassPanelText}>PORTAL<br/>SYSTEM</span>
        <span className={styles.glassPanelSub}>ポータル</span>
      </motion.div>

      {/* Geometric line accents */}
      <motion.div
        className={styles.geoLine1}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.7, duration: 1, ease: 'easeOut' }}
      />
      <motion.div
        className={styles.geoLine2}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.9, duration: 0.8, ease: 'easeOut' }}
      />
      <motion.div
        className={styles.geoLine3}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.0, duration: 0.6, ease: 'easeOut' }}
      />
    </motion.div>
  );
}
