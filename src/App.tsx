import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { AuthProvider } from './hooks/useAuth';
import { LinksProvider } from './hooks/useLinks';
import { PageShell } from './components/layout/PageShell';
import { HomePage } from './pages/HomePage';
import { ConsolePage } from './pages/ConsolePage';

export default function App() {
  return (
    <HashRouter>
      <ThemeProvider>
        <AuthProvider>
          <LinksProvider>
            <PageShell>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/console" element={<ConsolePage />} />
              </Routes>
            </PageShell>
          </LinksProvider>
        </AuthProvider>
      </ThemeProvider>
    </HashRouter>
  );
}
