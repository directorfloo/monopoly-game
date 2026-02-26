import { useSelector } from 'react-redux';
import { selectRound, selectCash, selectLoanBalance, selectCreditScore, selectNetWorth, selectStep, selectLog } from '../features/game/gameSelectors';
import Header from '../components/game/Header';
import StepIndicator from '../components/ui/StepIndicator';
import StatCard from '../components/ui/StatCard';
import ActivityLog from '../components/game/ActivityLog';
import RentStep from '../components/game/RentStep';
import LoanStep from '../components/game/LoanStep';
import DiceStep from '../components/game/DiceStep';
import NetWorthStep from '../components/game/NetWorthStep';
import { fmt } from '../utils/formatCurrency';

export default function GamePage() {
  const round = useSelector(selectRound);
  const cash = useSelector(selectCash);
  const loanBalance = useSelector(selectLoanBalance);
  const creditScore = useSelector(selectCreditScore);
  const netWorth = useSelector(selectNetWorth);
  const step = useSelector(selectStep);
  const log = useSelector(selectLog);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 20px' }}>
      <Header round={round} />
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32 }}>
        <StatCard label="Cash" value={fmt(cash)} accent="#4ade80" />
        <StatCard label="Loan" value={fmt(loanBalance)} accent="#f87171" />
        <StatCard label="Net Worth" value={fmt(netWorth)} accent={netWorth >= 0 ? '#4ade80' : '#f87171'} />
        <StatCard label="Credit" value={creditScore} accent="#c9a84c" />
      </div>
      <StepIndicator step={step} />
      <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)', padding: '32px' }}>
        {step === 'rent' && <RentStep />}
        {step === 'loan' && <LoanStep />}
        {step === 'dice' && <DiceStep />}
        {step === 'networth' && <NetWorthStep />}
      </div>
      <ActivityLog log={log} />
    </div>
  );
}