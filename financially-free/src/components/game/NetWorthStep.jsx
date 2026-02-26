import { useDispatch, useSelector } from 'react-redux';
import { nextRound } from '../../features/game/gameSlice';
import { selectCash, selectLoanBalance, selectCreditScore, selectNetWorth, selectRound, selectSkipSalary } from '../../features/game/gameSelectors';
import { TOTAL_ROUNDS, SALARY_PER_ROUND } from '../../utils/constants';
import { fmt } from '../../utils/formatCurrency';
import { applyLoanInterest } from '../../services/gameEngine';
import StatCard from '../ui/StatCard';
import Button from '../ui/Button';

export default function NetWorthStep() {
  const dispatch = useDispatch();
  const cash = useSelector(selectCash);
  const loanBalance = useSelector(selectLoanBalance);
  const creditScore = useSelector(selectCreditScore);
  const netWorth = useSelector(selectNetWorth);
  const round = useSelector(selectRound);
  const skipSalary = useSelector(selectSkipSalary);
  const isPositive = netWorth >= 0;

  return (
    <div style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: '1.6rem', marginBottom: 8, color: '#f0d060' }}>📊 Round {round} Summary</h2>
      <p style={{ color: '#888', marginBottom: 32, fontSize: '0.85rem' }}>Net Worth = Available Cash − Loan Balance</p>
      <div style={{ fontSize: '3.5rem', fontWeight: 900, color: isPositive ? '#4ade80' : '#f87171', marginBottom: 8 }}>{fmt(netWorth)}</div>
      <div style={{ fontSize: '0.75rem', color: '#555', marginBottom: 40, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Net Worth after Round {round}</div>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
        <StatCard label="Cash Available" value={fmt(cash)} accent="#4ade80" />
        <StatCard label="Loan Balance" value={fmt(loanBalance)} accent="#f87171" />
        <StatCard label="Credit Score" value={creditScore} accent="#c9a84c" />
      </div>
      {round < TOTAL_ROUNDS && (
        <div style={{ fontSize: '0.8rem', color: '#666', marginBottom: 24 }}>
          Next round salary:{' '}
          <strong style={{ color: skipSalary ? '#f87171' : '#4ade80' }}>
            {skipSalary ? '₦0 (Job Loss!)' : fmt(SALARY_PER_ROUND)}
          </strong>
          {loanBalance > 0 && <span> · Loan after interest: {fmt(applyLoanInterest(loanBalance))}</span>}
        </div>
      )}
      <Button onClick={() => dispatch(nextRound())} size="lg">
        {round >= TOTAL_ROUNDS ? '🏁 See Final Results' : `▶ Start Round ${round + 1}`}
      </Button>
    </div>
  );
}