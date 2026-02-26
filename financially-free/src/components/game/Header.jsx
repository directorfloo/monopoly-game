import { useDispatch } from 'react-redux';
import { restart } from '../../features/game/gameSlice';
import { TOTAL_ROUNDS } from '../../utils/constants';

export default function Header({ round }) {
  const dispatch = useDispatch();
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
      <div>
        <div style={{ fontSize: '0.65rem', color: '#555', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 4 }}>
          Who Wants to Be Financially Free?
        </div>
        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f0d060' }}>
          Round {round} of {TOTAL_ROUNDS}
          <span style={{ fontSize: '0.75rem', color: '#888', marginLeft: 12, fontWeight: 400 }}>
            ({(round - 1) * 6}–{round * 6} months)
          </span>
        </div>
      </div>
      <button
        onClick={() => dispatch(restart())}
        style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', color: '#666', padding: '8px 16px', fontSize: '0.7rem', cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '0.08em' }}
      >
        ↩ RESTART
      </button>
    </div>
  );
}