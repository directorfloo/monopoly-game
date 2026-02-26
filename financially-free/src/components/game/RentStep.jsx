import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { chooseRent, confirmRent } from '../../features/game/gameSlice';
import { selectCash, selectRentChoice } from '../../features/game/gameSelectors';
import { RENT_OPTIONS, SURVIVAL_COSTS } from '../../utils/constants';
import { fmt } from '../../utils/formatCurrency';
import Button from '../ui/Button';

export default function RentStep() {
  const dispatch = useDispatch();
  const cash = useSelector(selectCash);
  const savedChoice = useSelector(selectRentChoice);
  const [selected, setSelected] = useState(savedChoice);

  const handleConfirm = () => {
    if (!selected) return;
    dispatch(chooseRent(selected));
    dispatch(confirmRent());
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.6rem', marginBottom: 8, color: '#f0d060' }}>🏠 Choose Your Housing</h2>
      <p style={{ color: '#888', marginBottom: 24, fontSize: '0.85rem' }}>
        Rent is compulsory. Your income per round is {fmt(cash)}. Survival costs (food, transport, data) = ₦700k fixed.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginBottom: 28 }}>
        {RENT_OPTIONS.map((opt) => {
          const isSelected = selected?.id === opt.id;
          return (
            <div
              key={opt.id}
              onClick={() => setSelected(opt)}
              style={{
                padding: '20px',
                border: `2px solid ${isSelected ? opt.color : 'rgba(255,255,255,0.08)'}`,
                background: isSelected ? `${opt.color}12` : 'rgba(255,255,255,0.02)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                position: 'relative',
              }}
            >
              {isSelected && <div style={{ position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: '50%', background: opt.color }} />}
              <div style={{ fontWeight: 700, marginBottom: 6, color: isSelected ? opt.color : '#e8e0d0' }}>{opt.label}</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: opt.color, marginBottom: 6 }}>{fmt(opt.cost)}</div>
              <div style={{ fontSize: '0.7rem', color: '#666' }}>{opt.description}</div>
            </div>
          );
        })}
      </div>
      {selected && (
        <div style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.2)', padding: '16px 20px', marginBottom: 20, fontSize: '0.82rem', color: '#c9a84c' }}>
          After rent ({fmt(selected.cost)}) + survival (₦700k):{' '}
          <strong>{fmt(cash - selected.cost - SURVIVAL_COSTS)}</strong> remaining
        </div>
      )}
      <Button onClick={handleConfirm} disabled={!selected}>Confirm Housing Choice</Button>
    </div>
  );
}