import { useDispatch, useSelector } from 'react-redux';
import { restart } from '../features/game/gameSlice';
import { selectCash, selectLoanBalance, selectCreditScore, selectNetWorth, selectHistory } from '../features/game/gameSelectors';
import StatCard from '../components/ui/StatCard';
import Button from '../components/ui/Button';
import { fmt } from '../utils/formatCurrency';

const getVerdict = (netWorth) => {
  if (netWorth > 5_000_000) return { label: 'Financial Freedom!',  icon: '🏆', color: '#f0d060' };
  if (netWorth > 2_000_000) return { label: 'Financially Stable',  icon: '✅', color: '#4ade80' };
  if (netWorth > 0)         return { label: 'Getting There',       icon: '📈', color: '#3b82f6' };
  if (netWorth > -500_000)  return { label: 'Struggling',          icon: '⚠️', color: '#f59e0b' };
  return                           { label: 'Financial Distress',  icon: '🚨', color: '#f87171' };
};

export default function ResultsPage() {
  const dispatch = useDispatch();
  const cash = useSelector(selectCash);
  const loanBalance = useSelector(selectLoanBalance);
  const creditScore = useSelector(selectCreditScore);
  const netWorth = useSelector(selectNetWorth);
  const history = useSelector(selectHistory);
  const verdict = getVerdict(netWorth);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '60px 20px', textAlign: 'center' }}>
      <div style={{ fontSize: '4rem', marginBottom: 16 }}>{verdict.icon}</div>
      <div style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 8 }}>2 Years Later — Final Result</div>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: verdict.color, marginBottom: 8 }}>{verdict.label}</h1>
      <div style={{ fontSize: '3rem', fontWeight: 900, color: netWorth >= 0 ? '#4ade80' : '#f87171', marginBottom: 48 }}>{fmt(netWorth)}</div>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
        <StatCard label="Final Cash" value={fmt(cash)} accent="#4ade80" />
        <StatCard label="Loan Remaining" value={fmt(loanBalance)} accent={loanBalance === 0 ? '#4ade80' : '#f87171'} sub={loanBalance === 0 ? '✓ Cleared!' : undefined} />
        <StatCard label="Credit Score" value={creditScore} accent={creditScore >= 600 ? '#4ade80' : '#f87171'} />
      </div>
      <div style={{ marginBottom: 40 }}>
        <div style={{ fontSize: '0.65rem', color: '#555', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>Net Worth Progression</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {history.map((h) => (
            <div key={h.round} style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ fontSize: '0.65rem', color: '#555', marginBottom: 6 }}>Round {h.round}</div>
              <div style={{ fontWeight: 700, color: h.netWorth >= 0 ? '#4ade80' : '#f87171', fontSize: '0.9rem' }}>{fmt(h.netWorth)}</div>
            </div>
          ))}
        </div>
      </div>
      <Button onClick={() => dispatch(restart())} size="lg">Play Again</Button>
    </div>
  );
}