import { useSelector } from 'react-redux';
import { selectPhase } from './features/game/gameSelectors';
import LandingPage from './pages/LandingPage';
import GamePage from './pages/GamePage';
import ResultsPage from './pages/ResultsPage';

const appStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #0a0a0f 0%, #0f1520 50%, #0a0f1a 100%)',
  fontFamily: "'Georgia', 'Times New Roman', serif",
  color: '#e8e0d0',
  position: 'relative',
};

const grainStyle = {
  position: 'fixed',
  inset: 0,
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
  pointerEvents: 'none',
  zIndex: 0,
  opacity: 0.5,
};

export default function App() {
  const phase = useSelector(selectPhase);
  return (
    <div style={appStyle}>
      <div style={grainStyle} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {phase === 'landing'  && <LandingPage />}
        {phase === 'playing'  && <GamePage />}
        {phase === 'results'  && <ResultsPage />}
      </div>
    </div>
  );
}