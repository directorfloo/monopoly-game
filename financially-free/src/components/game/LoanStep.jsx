import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { payLoan } from '../../features/game/gameSlice';
import { selectCash, selectLoanBalance } from '../../features/game/gameSelectors';
import { fmt } from '../../utils/formatCurrency';
import { applyLoanInterest } from '../../services/gameEngine';
import Button from '../ui/Button';

export default function LoanStep() {
  const dispatch = useDispatch();
  const cash = useSelector(selectCash);
  const loanBalance = useSelector(selectLoanBalance);
  const maxPayable = Math.min(cash, loanBalance);
  const [payment, setPayment] = useState(0);

  const presets = [...new Set([0, 100_000, 200_000, 500_000, maxPayable])].filter(v => v <= maxPayable);

  return (
    <div>
      <h2 style={{ fontSize: '1.6rem', marginBottom: 8, color: '#f0d060' }}>🏦 Student Loan Payment</h2>
      <p style={{ color: '#888', marginBottom: 8, fontSize: '0.85rem' }}>
        Balance: <strong style={{ color: '#f87171' }}>{fmt(loanBalance)}</strong> · Interest: 10%/round on unpaid balance
      </p>
      <p style={{ color: '#888', marginBottom: 24, fontSize: '0.82rem' }}>
        Available cash: <strong style={{ color: '#4ade80' }}>{fmt(cash)}</strong>
      </p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
        {presets.map((p) => (
          <button key={p} onClick={() => setPayment(p)}
            style={{ padding: '8px 16px', fontSize: '0.75rem', border: `1px solid ${payment === p ? '#c9a84c' : 'rgba(255,255,255,0.15)'}`, background: payment === p ? 'rgba(201,168,76,0.15)' : 'transparent', color: payment === p ? '#c9a84c' : '#888', cursor: 'pointer', fontFamily: 'inherit' }}>
            {p === 0 ? 'Skip' : p === maxPayable ? `Max (${fmt(p)})` : fmt(p)}
          </button>
        ))}
      </div>
      <input type="range" min={0} max={maxPayable} step={50_000} value={payment} onChange={(e) => setPayment(Number(e.target.value))} style={{ width: '100%', accentColor: '#c9a84c' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#555', marginTop: 4, marginBottom: 20 }}>
        <span>₦0</span>
        <span style={{ color: '#c9a84c', fontWeight: 700 }}>{fmt(payment)}</span>
        <span>{fmt(maxPayable)}</span>
      </div>
      {payment === 0 && (
        <div style={{ padding: '12px 16px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', color: '#f87171', fontSize: '0.78rem', marginBottom: 16 }}>
          ⚠️ Skipping adds 10% interest. Next balance: {fmt(applyLoanInterest(loanBalance))}. Credit −20.
        </div>
      )}
      {payment > 0 && (
        <div style={{ padding: '12px 16px', background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.2)', color: '#4ade80', fontSize: '0.78rem', marginBottom: 16 }}>
          ✓ New balance: {fmt(Math.max(0, loanBalance - payment))}. Credit +10.
        </div>
      )}
      <Button onClick={() => dispatch(payLoan(payment))}>Confirm Payment</Button>
    </div>
  );
}