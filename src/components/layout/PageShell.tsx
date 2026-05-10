import { type ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LoginModal } from '../auth/LoginModal';
import { SetupModal } from '../auth/SetupModal';
import { ScanlineOverlay } from '../effects/ScanlineOverlay';
import { NoiseOverlay } from '../effects/NoiseOverlay';
import { GridBackground } from '../effects/GridBackground';
import styles from './PageShell.module.css';

interface PageShellProps {
  children: ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  const location = useLocation();
  const isConsole = location.pathname === '/console';
  const { isAuthenticated, isSetupComplete, login, logout, setupPassword } = useAuth();
  const [showLogin, setShowLogin] = useState(false);
  const [showSetup, setShowSetup] = useState(false);

  function handleAuthClick() {
    if (isAuthenticated) {
      logout();
    } else if (!isSetupComplete) {
      setShowSetup(true);
    } else {
      setShowLogin(true);
    }
  }

  return (
    <div className={styles.shell}>
      <GridBackground />
      <ScanlineOverlay />
      <NoiseOverlay />
      <nav className={styles.nav}>
        <Link
          to="/"
          className={`${styles.navLink} ${!isConsole ? styles.active : ''}`}
        >
          <span className={styles.navMarker}>//</span> HOME
        </Link>
        {isAuthenticated && (
          <>
            <Link
              to="/console"
              className={`${styles.navLink} ${isConsole ? styles.active : ''}`}
            >
              <span className={styles.navMarker}>//</span> CONSOLE
            </Link>
          </>
        )}
        <button className={styles.authBtn} onClick={handleAuthClick}>
          <span className={styles.navMarker}>&gt;</span>
          {isAuthenticated ? ' LOGOUT' : ' LOGIN'}
        </button>
      </nav>
      <main className={styles.main}>{children}</main>

      <LoginModal
        open={showLogin}
        onLogin={login}
        onClose={() => setShowLogin(false)}
      />
      <SetupModal
        open={showSetup}
        onSetup={setupPassword}
        onClose={() => setShowSetup(false)}
      />
    </div>
  );
}
