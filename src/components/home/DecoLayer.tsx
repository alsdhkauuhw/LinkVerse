import { motion } from 'framer-motion';
import { useMouseParallax } from '../../hooks/useMouseParallax';
import { decorativeKanji, decorativeFragments } from '../../data/decorativeText';
import { Barcode } from '../effects/Barcode';
import styles from './DecoLayer.module.css';

export function DecoLayer() {
  const p = useMouseParallax(30);

  return (
    <div className={styles.layer}>
      {/* Crop marks — magazine print registration */}
      <div className={`${styles.cropMark} ${styles.cropTL}`} />
      <div className={`${styles.cropMark} ${styles.cropTR}`} />
      <div className={`${styles.cropMark} ${styles.cropBL}`} />
      <div className={`${styles.cropMark} ${styles.cropBR}`} />

      {/* Registration marks */}
      <div className={`${styles.regMark} ${styles.regTop}`}>⊕</div>
      <div className={`${styles.regMark} ${styles.regBottom}`}>⊕</div>
      <div className={`${styles.regMark} ${styles.regLeft}`}>⊕</div>
      <div className={`${styles.regMark} ${styles.regRight}`}>⊕</div>

      {/* Margin annotations — editorial metadata */}
      <motion.div
        className={styles.marginNote}
        style={{ top: '8%', left: '16px', writingMode: 'vertical-rl' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        VOL.02 — 2026
      </motion.div>
      <motion.div
        className={styles.marginNote}
        style={{ top: '35%', right: '16px', writingMode: 'vertical-rl' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ delay: 1.7, duration: 0.8 }}
      >
        リンクヴァース — 解構導航系統
      </motion.div>
      <motion.div
        className={styles.marginNote}
        style={{ top: '62%', left: '16px', writingMode: 'vertical-rl' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.18 }}
        transition={{ delay: 1.9, duration: 0.8 }}
      >
        ISSUE NO. 001 — 非線形
      </motion.div>
      <motion.div
        className={styles.marginNote}
        style={{ bottom: '12%', right: '16px', writingMode: 'vertical-rl' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: 2.0, duration: 0.8 }}
      >
        特集・ナビゲーション
      </motion.div>

      {/* Page number indicators — magazine pagination */}
      <motion.span
        className={styles.pageNum}
        style={{ bottom: '3%', right: '40px' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ delay: 2.2, duration: 0.5 }}
      >
        P.01
      </motion.span>

      {/* Fold line indicator */}
      <motion.div
        className={styles.foldLine}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 1.8, duration: 1.2, ease: 'easeOut' }}
      />

      {/* Massive kanji background characters */}
      {[
        { char: decorativeKanji[0], top: '2%', left: '70%', rot: -15, size: '35vw', delay: 0.2, pf: 0.3 },
        { char: decorativeKanji[1], top: '40%', left: '-8%', rot: 10, size: '40vw', delay: 0.4, pf: 0.5 },
        { char: decorativeKanji[2], top: '65%', left: '50%', rot: -8, size: '25vw', delay: 0.6, pf: 0.4 },
        { char: decorativeKanji[3], top: '20%', left: '25%', rot: 20, size: '20vw', delay: 0.5, pf: 0.6 },
      ].map((k, i) => (
        <motion.span
          key={`k-${i}`}
          className={styles.kanji}
          style={{
            top: k.top,
            left: k.left,
            fontSize: k.size,
            transform: `rotate(${k.rot}deg) translate(${p.x * k.pf}px, ${p.y * k.pf}px)`,
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.03 }}
          transition={{ delay: k.delay, duration: 1.5 }}
        >
          {k.char}
        </motion.span>
      ))}

      {/* Huge serif decorative text */}
      <motion.span
        className={styles.hugeText}
        style={{
          top: '15%',
          left: '5%',
          transform: `rotate(-5deg) translate(${p.x * 0.2}px, ${p.y * 0.2}px)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.03 }}
        transition={{ delay: 0.8, duration: 1.5 }}
      >
        OBLIVIONIS
      </motion.span>

      <motion.span
        className={styles.hugeText}
        style={{
          bottom: '10%',
          right: '-5%',
          transform: `rotate(3deg) translate(${p.x * 0.15}px, ${p.y * 0.15}px)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.025 }}
        transition={{ delay: 1.0, duration: 1.5 }}
      >
        MUJICA
      </motion.span>

      {/* Geometric lines - horizontal */}
      {[
        { top: '22%', w: '60%', left: '0', delay: 0.6, rot: 0 },
        { top: '48%', w: '45%', left: '55%', delay: 0.8, rot: -1 },
        { top: '73%', w: '35%', left: '10%', delay: 1.0, rot: 0.5 },
      ].map((l, i) => (
        <motion.div
          key={`hl-${i}`}
          className={styles.hLine}
          style={{ top: l.top, left: l.left, width: l.w, transform: `rotate(${l.rot}deg)` }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: l.delay, duration: 1, ease: 'easeOut' }}
        />
      ))}

      {/* Geometric lines - vertical */}
      {[
        { left: '20%', h: '40%', top: '15%', delay: 0.7 },
        { left: '65%', h: '55%', top: '25%', delay: 0.9 },
        { left: '85%', h: '30%', top: '50%', delay: 1.1 },
      ].map((l, i) => (
        <motion.div
          key={`vl-${i}`}
          className={styles.vLine}
          style={{ left: l.left, top: l.top, height: l.h }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: l.delay, duration: 0.8, ease: 'easeOut' }}
        />
      ))}

      {/* Translucent rectangles / panels */}
      {[
        { top: '28%', left: '75%', w: 140, h: 80, rot: -3, delay: 0.9 },
        { top: '55%', left: '8%', w: 100, h: 120, rot: 2, delay: 1.1 },
        { top: '70%', left: '60%', w: 180, h: 60, rot: -1, delay: 1.3 },
      ].map((r, i) => (
        <motion.div
          key={`rect-${i}`}
          className={styles.transRect}
          style={{
            top: r.top,
            left: r.left,
            width: r.w,
            height: r.h,
            transform: `rotate(${r.rot}deg)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: r.delay, duration: 0.6 }}
        />
      ))}

      {/* Text fragments */}
      {decorativeFragments.slice(0, 6).map((text, i) => (
        <motion.span
          key={`frag-${i}`}
          className={styles.fragment}
          style={{
            top: `${12 + i * 15}%`,
            left: i % 2 === 0 ? `${75 + (i % 3) * 6}%` : `${3 + (i % 4) * 5}%`,
            transform: `rotate(${(i - 3) * 4}deg) translate(${p.x * 0.15}px, ${p.y * 0.15}px)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{ delay: 1.2 + i * 0.08, duration: 0.5 }}
        >
          {text}
        </motion.span>
      ))}

      {/* Barcodes */}
      <motion.div
        className={styles.barcodePos}
        style={{ bottom: '12%', left: '6%' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <Barcode seed={510} label="LV-2026-0510" />
      </motion.div>

      <motion.div
        className={styles.barcodePos}
        style={{ top: '8%', right: '8%' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.5 }}
      >
        <Barcode seed={49} label="AM-49-CAST" />
      </motion.div>

      {/* Cross / star markers */}
      {[
        { top: '18%', left: '45%', char: '✦', size: '1rem', delay: 1.0 },
        { top: '38%', left: '90%', char: '◇', size: '0.8rem', delay: 1.2 },
        { top: '62%', left: '35%', char: '✧', size: '0.7rem', delay: 1.3 },
        { top: '80%', left: '78%', char: '◆', size: '0.5rem', delay: 1.4 },
        { top: '45%', left: '12%', char: '✦', size: '0.6rem', delay: 1.5 },
      ].map((m, i) => (
        <motion.span
          key={`mark-${i}`}
          className={styles.marker}
          style={{ top: m.top, left: m.left, fontSize: m.size }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.3, scale: 1 }}
          transition={{ delay: m.delay, duration: 0.3 }}
        >
          {m.char}
        </motion.span>
      ))}

      {/* Diagonal tear line */}
      <motion.div
        className={styles.tearLine}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.2, duration: 1, ease: 'easeOut' }}
      />
    </div>
  );
}
