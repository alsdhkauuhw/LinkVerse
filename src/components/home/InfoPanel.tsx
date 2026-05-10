import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GlitchText } from '../effects/GlitchText';
import { useWeather } from '../../hooks/useWeather';
import { useLinks } from '../../hooks/useLinks';
import { formatDateInfo, getCurrentSolarTerm, getUpcomingFestivals } from '../../utils/calendar';
import styles from './InfoPanel.module.css';

export function InfoPanel() {
  const [now, setNow] = useState(new Date());
  const { data: weather, loading: weatherLoading } = useWeather();
  const { links } = useLinks();

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const dateInfo = formatDateInfo(now);
  const solarTerm = getCurrentSolarTerm(now);
  const festivals = getUpcomingFestivals(now, 3);

  return (
    <div className={styles.infoPanel}>
      {/* Panel 1: Time — massive display */}
      <motion.div
        className={styles.timePanel}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.timePanelInner}>
          <span className={styles.timeLabel}>SYSTEM_TIME</span>
          <GlitchText trigger="periodic" interval={8000} intensity="subtle">
            <span className={styles.timeDisplay}>{dateInfo.time}</span>
          </GlitchText>
          <span className={styles.timeZone}>UTC+{-now.getTimezoneOffset() / 60}</span>
        </div>
        <div className={styles.timePanelDeco}>
          <span className={styles.timePanelNum}>T</span>
        </div>
      </motion.div>

      {/* Panel 2: Date — editorial style */}
      <motion.div
        className={styles.datePanel}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.dateBig}>
          <span className={styles.dateDay}>{dateInfo.day}</span>
          <div className={styles.dateRight}>
            <span className={styles.dateMonth}>{dateInfo.monthEN}</span>
            <span className={styles.dateYear}>{dateInfo.year}</span>
          </div>
        </div>
        <div className={styles.dateBottom}>
          <span className={styles.dateWeekday}>{dateInfo.weekdayEN}</span>
          <span className={styles.dateSep}>|</span>
          <span className={styles.dateWeekdayJP}>{dateInfo.weekdayCN}</span>
          <span className={styles.dateSep}>|</span>
          <span className={styles.dateISO}>{dateInfo.iso}</span>
        </div>
      </motion.div>

      {/* Panel 3: Solar term — vertical Japanese style */}
      <motion.div
        className={styles.solarPanel}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className={styles.solarLabel}>二十四節気</span>
        <div className={styles.solarCurrent}>
          <span className={styles.solarKanji}>{solarTerm.current.name}</span>
          <span className={styles.solarKana}>{solarTerm.current.nameJP}</span>
        </div>
        <div className={styles.solarNext}>
          <span className={styles.solarNextLabel}>NEXT &gt;</span>
          <span className={styles.solarNextName}>{solarTerm.next.name}</span>
          <span className={styles.solarNextDays}>{solarTerm.daysToNext}d</span>
        </div>
        <div className={styles.solarDeco} />
      </motion.div>

      {/* Panel 4: Weather */}
      <motion.div
        className={styles.weatherPanel}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {weatherLoading ? (
          <div className={styles.weatherLoading}>
            <span className={styles.weatherLoadingText}>FETCHING_DATA...</span>
            <span className={styles.weatherLoadingDot}>◆</span>
          </div>
        ) : weather ? (
          <>
            <div className={styles.weatherTop}>
              <span className={styles.weatherIcon}>{weather.weatherIcon}</span>
              <span className={styles.weatherTemp}>{weather.temperature}°</span>
            </div>
            <div className={styles.weatherDesc}>{weather.weatherDesc}</div>
            <div className={styles.weatherMeta}>
              <span>💨 {weather.windSpeed} km/h</span>
              <span>💧 {weather.humidity}%</span>
            </div>
            <div className={styles.weatherCity}>
              <span className={styles.weatherCityDot}>◇</span>
              <span>{weather.city}</span>
            </div>
          </>
        ) : (
          <span className={styles.weatherError}>DATA_UNAVAILABLE</span>
        )}
        <span className={styles.weatherLabel}>WEATHER</span>
      </motion.div>

      {/* Panel 5: Status micro-panel */}
      <motion.div
        className={styles.statusPanel}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0, duration: 0.5 }}
      >
        <div className={styles.statusGrid}>
          <div className={styles.statusItem}>
            <span className={styles.statusDot} />
            <span className={styles.statusKey}>SYS</span>
            <span className={styles.statusVal}>ONLINE</span>
          </div>
          <div className={styles.statusItem}>
            <span className={styles.statusDotActive} />
            <span className={styles.statusKey}>NODE</span>
            <span className={styles.statusVal}>{String(links.length).padStart(2, '0')}</span>
          </div>
          <div className={styles.statusItem}>
            <span className={styles.statusDot} />
            <span className={styles.statusKey}>VER</span>
            <span className={styles.statusVal}>2.0</span>
          </div>
        </div>
        <span className={styles.statusLabel}>STATUS</span>
      </motion.div>

      {/* Panel 6: Festivals */}
      <motion.div
        className={styles.festivalPanel}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className={styles.festivalLabel}>UPCOMING_EVENTS</span>
        <div className={styles.festivalList}>
          {festivals.map((f, i) => (
            <div key={i} className={styles.festivalItem}>
              <span className={styles.festivalDays}>
                {f.daysUntil === 0 ? 'TODAY' : `${f.daysUntil}d`}
              </span>
              <div className={styles.festivalInfo}>
                <span className={styles.festivalName}>{f.name}</span>
                <span className={styles.festivalNameEN}>{f.nameEN}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Connecting lines between panels */}
      <motion.div
        className={styles.connectLine1}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
      />
      <motion.div
        className={styles.connectLine2}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
      />
    </div>
  );
}
