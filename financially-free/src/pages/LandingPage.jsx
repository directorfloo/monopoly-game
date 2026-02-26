import { useDispatch } from 'react-redux';
import { startGame } from '../features/game/gameSlice';
import { fmt } from '../utils/formatCurrency';
import { SALARY_PER_ROUND, INITIAL_LOAN, INITIAL_CREDIT_SCORE, TOTAL_ROUNDS } from '../utils/constants';
import Button from '../components/ui/Button';

const STATS = [
  { icon: '💰', label: fmt(SALARY_PER_ROUND), sub: 'Starting Salary' },
  { icon: '🏦', label: fmt(INITIAL_LOAN),     sub: 'Student Loan' },
  { icon: '⭐', label: INITIAL_CREDIT_SCORE,  sub: 'Credit Score' },
  { icon: '🎲', label: `${TOTAL_ROUNDS} Rounds`, sub: '2 Years of Life' },
];

export default function LandingPage() {
  const dispatch = useDispatch();
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', textAlign: 'center', position: 'relative' }}>
      <div style={{ width: 200, height: 200, borderRadius: '50%', border: '1px solid rgba(201,168,76,0.2)', position: 'absolute', animation: 'pulse 4s infinite' }} />
      <div style={{ position: 'relative' }}>
        <div style={{ fontSize: '3rem', marginBottom: 8 }}>🗝️</div>
        <div style={{ fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 20 }}>
          Semicolon Finance Simulation
        </div>
        <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', fontWeight: 900, lineHeight: 1.05, marginBottom: 16, background: 'linear-gradient(180deg, #f0d060 0%, #c9a84c 50%, #8b6914 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Who Wants to Be<br />Financially Free?
        </h1>
        <p style={{ color: '#888', fontSize: '1rem', maxWidth: 480, margin: '0 auto 48px' }}>
          You've just graduated from Semicolon as a Software Engineer. Manage your salary, loan, housing, and life events over 4 rounds — 2 years of your financial life.
        </p>
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
          {STATS.map((s) => (
            <div key={s.label} style={{ background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.2)', padding: '20px 24px', minWidth: 120, textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem' }}>{s.icon}</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f0d060' }}>{s.label}</div>
              <div style={{ fontSize: '0.65rem', color: '#666', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.sub}</div>
            </div>
          ))}
        </div>
        <Button onClick={() => dispatch(startGame())} size="lg">Begin Your Journey</Button>
      </div>
    </div>
  );
}